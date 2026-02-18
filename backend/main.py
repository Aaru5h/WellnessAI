from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import user, chat, activity

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Wellness Coach API")

origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user.router)
app.include_router(chat.router)
app.include_router(activity.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Wellness Coach API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

