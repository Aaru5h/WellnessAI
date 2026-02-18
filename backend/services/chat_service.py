import os
# from openai import OpenAI # Commented out until API key is available
from .user_service import get_user
from sqlalchemy.orm import Session

# client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def get_chat_response(db: Session, user_id: int, message: str):
    user = get_user(db, user_id)
    if not user:
        return "I'm sorry, I couldn't find your profile. Please create one first."

    # Construct system prompt based on user profile
    system_prompt = f"""You are a supportive, knowledgeable wellness coach for a woman named {user.name}.
    Her profile:
    - Age: {user.age}
    - Goal: {user.goal}
    - Activity Level: {user.activity_level}
    
    Provide personalized advice based on her data and cycle phase (if available).
    Be empathetic, encouraging, and science-backed.
    """
    
    # Mock response for prototype
    # In production, call LLM here:
    # response = client.chat.completions.create(...)
    
    mock_responses = {
        "hello": f"Hello {user.name}! How are you feeling today?",
        "workout": f"Since your goal is {user.goal}, I recommend a 30-minute mix of cardio and strength training today.",
        "tired": "I hear you. Listen to your body. Maybe try some gentle yoga or just rest today.",
        "hungry": f"For {user.goal}, try a snack high in protein and fiber, like greek yogurt with berries."
    }
    
    response = mock_responses.get(message.lower(), "That's interesting! Tell me more about how you're feeling.")
    
    if "cycle" in message.lower():
        response = "Tracking your cycle is key. Where are you in your cycle right now?"

    return response
