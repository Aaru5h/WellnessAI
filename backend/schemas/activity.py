from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ActivityBase(BaseModel):
    type: str
    duration_minutes: int
    calories_burned: float
    notes: Optional[str] = None

class ActivityCreate(ActivityBase):
    user_id: int

class Activity(ActivityBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        orm_mode = True
