from typing import Optional
from datetime import datetime, timezone
from pydantic import Field
from beanie import Document, Link
from .user import User

class Task(Document):
    title: str
    description: Optional[str] = None
    completed: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    owner: Link[User]

    class Settings:
        name = "tasks"
