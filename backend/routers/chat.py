from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..schemas import chat as schemas
from ..services import chat_service as service
from ..database import get_db

router = APIRouter(
    prefix="/chat",
    tags=["chat"],
)

@router.post("/", response_model=schemas.ChatResponse)
def chat(request: schemas.ChatRequest, db: Session = Depends(get_db)):
    response_text = service.get_chat_response(db, request.user_id, request.message)
    return schemas.ChatResponse(response=response_text)
