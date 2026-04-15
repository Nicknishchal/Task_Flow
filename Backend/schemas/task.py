from typing import Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict, computed_field
from beanie import PydanticObjectId
from .user import User

class TaskBase(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = False

class TaskCreate(TaskBase):
    title: str

class TaskUpdate(TaskBase):
    pass

class Task(TaskBase):
    id: Optional[PydanticObjectId] = None
    created_at: Optional[datetime] = None
    owner: Optional[User] = None

    @computed_field
    def owner_id(self) -> Optional[PydanticObjectId]:
        if self.owner:
            return self.owner.id
        return None

    model_config = ConfigDict(from_attributes=True)
