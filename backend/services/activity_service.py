from sqlalchemy.orm import Session
from ..models import activity as models
from ..schemas import activity as schemas
from datetime import datetime, timedelta

def create_activity(db: Session, activity: schemas.ActivityCreate):
    db_activity = models.Activity(
        user_id=activity.user_id,
        type=activity.type,
        duration_minutes=activity.duration_minutes,
        calories_burned=activity.calories_burned,
        notes=activity.notes
    )
    db.add(db_activity)
    db.commit()
    db.refresh(db_activity)
    return db_activity

def get_activities(db: Session, user_id: int, limit: int = 10):
    return db.query(models.Activity).filter(models.Activity.user_id == user_id).order_by(models.Activity.created_at.desc()).limit(limit).all()

def get_daily_stats(db: Session, user_id: int):
    today = datetime.utcnow().date()
    activities = db.query(models.Activity).filter(
        models.Activity.user_id == user_id,
        models.Activity.created_at >= datetime(today.year, today.month, today.day)
    ).all()
    
    total_minutes = sum(a.duration_minutes for a in activities)
    total_calories = sum(a.calories_burned for a in activities)
    
    return {
        "date": today,
        "total_minutes": total_minutes,
        "total_calories": total_calories,
        "activity_count": len(activities)
    }
