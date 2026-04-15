from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from beanie import PydanticObjectId

import models
import schemas
from middleware import deps

router = APIRouter()

@router.get("/", response_model=List[schemas.Task])
async def read_tasks(
    skip: int = 0,
    limit: int = 100,
    completed: Optional[bool] = None,
    sort_by: str = "id",
    sort_order: str = "asc",
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve tasks.
    """
    # Filtering: Only show owner's tasks unless admin
    if not current_user.is_superuser:
        query = models.Task.find(models.Task.owner.id == current_user.id, fetch_links=True)
    else:
        query = models.Task.find_all(fetch_links=True)
    
    if completed is not None:
        query = query.find(models.Task.completed == completed)
    
    # Sorting
    if sort_by == "id":
        sort_by = "_id"
    sort_str = f"+{sort_by}" if sort_order == "asc" else f"-{sort_by}"
    
    tasks = await query.sort(sort_str).skip(skip).limit(limit).to_list()
    return tasks

@router.post("/", response_model=schemas.Task)
async def create_task(
    *,
    task_in: schemas.TaskCreate,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new task.
    """
    db_obj = models.Task(
        title=task_in.title,
        description=task_in.description,
        completed=task_in.completed,
        owner=current_user
    )
    await db_obj.insert()
    return db_obj

@router.put("/{id}", response_model=schemas.Task)
async def update_task(
    *,
    id: PydanticObjectId,
    task_in: schemas.TaskUpdate,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a task.
    """
    task = await models.Task.get(id, fetch_links=True)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if not current_user.is_superuser and (task.owner.id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    
    update_data = task_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)
        
    await task.save()
    return task

@router.get("/{id}", response_model=schemas.Task)
async def read_task(
    *,
    id: PydanticObjectId,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get task by ID.
    """
    task = await models.Task.get(id, fetch_links=True)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if not current_user.is_superuser and (task.owner.id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    return task

@router.delete("/{id}", response_model=schemas.Task)
async def delete_task(
    *,
    id: PydanticObjectId,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Delete a task.
    """
    task = await models.Task.get(id, fetch_links=True)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if not current_user.is_superuser and (task.owner.id != current_user.id):
        raise HTTPException(status_code=400, detail="Not enough permissions")
    await task.delete()
    return task
