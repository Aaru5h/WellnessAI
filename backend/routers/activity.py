from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..schemas import activity as schemas
from ..services import activity_service as service
from ..database import get_db

router = APIRouter(
    prefix="/activity",
    tags=["activity"],
)

@router.post("/", response_model=schemas.Activity)
def log_activity(activity: schemas.ActivityCreate, db: Session = Depends(get_db)):
    return service.create_activity(db, activity)

@router.get("/{user_id}", response_model=list[schemas.Activity])
def get_activity_log(user_id: int, db: Session = Depends(get_db)):
    return service.get_activities(db, user_id)

@router.get("/{user_id}/stats", response_model=dict)
def get_daily_stats(user_id: int, db: Session = Depends(get_db)):
    return service.get_daily_stats(db, user_id)
