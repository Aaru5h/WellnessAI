from pydantic import BaseModel
from typing import Optional
from enum import Enum

class GoalEnum(str, Enum):
    weight_loss = "weight_loss"
    muscle_gain = "muscle_gain"
    maintenance = "maintenance"
    stress_reduction = "stress_reduction"

class ActivityLevelEnum(str, Enum):
    sedentary = "sedentary"
    lightly_active = "lightly_active"
    moderately_active = "moderately_active"
    very_active = "very_active"

class UserBase(BaseModel):
    name: str
    age: int
    gender: str
    weight: float
    height: float
    goal: GoalEnum
    activity_level: ActivityLevelEnum

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int

    class Config:
        orm_mode = True
