from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status

import models
import schemas
from middleware import deps
from middleware import security

router = APIRouter()

@router.post("/", response_model=schemas.User)
async def create_user(
    *,
    user_in: schemas.UserCreate
) -> Any:
    """
    Create new user.
    """
    user = await models.User.find_one(models.User.email == user_in.email)
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this username already exists in the system.",
        )
    db_obj = models.User(
        email=user_in.email,
        hashed_password=security.get_password_hash(user_in.password),
        full_name=user_in.full_name,
        is_superuser=user_in.is_superuser,
    )
    await db_obj.insert()
    return db_obj

@router.get("/me", response_model=schemas.User)
async def read_user_me(
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get current user.
    """
    return current_user

@router.get("/", response_model=List[schemas.User])
async def read_users(
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(deps.get_current_active_superuser),
) -> Any:
    """
    Retrieve users. Only for superusers.
    """
    users = await models.User.find_all().skip(skip).limit(limit).to_list()
    return users
