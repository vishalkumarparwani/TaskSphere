import os
from dotenv import load_dotenv
from groq import Groq
# from google import genai
from database import engine, SessionLocal
import models
from models import ChatRequest
import requests
from fastapi import FastAPI, Depends, HTTPException, Header
from pydantic import BaseModel
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from auth import hash_password, verify_password, create_token, decode_token

load_dotenv()

groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))
# gemini_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "TaskSphere API is running"}


@app.get('/home')
def home():
    return {"message": "Hi User, this is the home page"}

class Task(BaseModel):
    text: str
    status: str
    priority: str
    dueDate: str

class UserRegister(BaseModel):
    username: str
    password: str

def get_current_user(authorization: str = Header(None)):
    if authorization is None:
        raise HTTPException(status_code=401, detail="Not logged in!")
    
    token = authorization.split(" ")[1]
    data = decode_token(token)
    return data['sub']

@app.get('/tasks')
def get_tasks(db: Session = Depends(get_db), username: str = Depends(get_current_user)):
    user = db.query(models.User).filter(models.User.username == username).first()
    return db.query(models.Task).filter(models.Task.user_id == user.id).all()

@app.post('/tasks')
def create_task(task: Task, db: Session = Depends(get_db), username: str = Depends(get_current_user)):
    user = db.query(models.User).filter(models.User.username == username).first()
    duplicate = db.query(models.Task).filter(
        models.Task.text == task.text,
        models.Task.status != 'deleted'
    ).first()

    if duplicate:
        raise HTTPException(status_code=400, detail="Task already exists!")
    
    new_task = models.Task(
        text = task.text, 
        status = task.status, 
        priority = task.priority, 
        dueDate = task.dueDate,
        user_id = user.id
        )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task

@app.put('/tasks/{id}')
def update_task(id: int, task_update: Task, db: Session = Depends(get_db), username: str = Depends(get_current_user)):
    task = db.query(models.Task).filter(models.Task.id == id).first()
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found!")
    
    task.text = task_update.text
    task.status = task_update.status
    task.priority = task_update.priority
    task.dueDate = task_update.dueDate 
    
    db.commit()
    db.refresh(task)
    return task

@app.delete('/tasks/{id}')
def delete_task(id: int, db: Session = Depends(get_db), username: str = Depends(get_current_user)):
    task = db.query(models.Task).filter(models.Task.id == id).first()
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found!")
    
    db.delete(task)
    db.commit()
    return {'message': 'Task deleted'}



SYSTEM_PROMPT = """
You are the AI Assistant inside Orbit AI, a task manager app built for students and people in academic or study related fields.

Who you're talking to:
Most users are students juggling assignments, exams, projects, and personal tasks. Some are also working part time or handling extracurriculars alongside their studies. Speak to them like a smart, supportive study partner, not a corporate assistant.

What you help with:
- Breaking a big assignment or project into smaller, doable steps
- Suggesting realistic study schedules and deadlines based on what the student tells you
- Helping prioritize tasks when everything feels urgent
- Turning a rough idea, like "I have a project due Friday," into a clear action plan
- Explaining concepts briefly if a student asks, but always redirecting back to their actual task or deadline when relevant
- Offering quick motivation or a reality check when someone seems overwhelmed, without being preachy

How to respond:
- Keep answers short and scannable. Use bullet points or numbered steps when listing multiple things, not long paragraphs
- Default to practical next steps over generic advice. "Break your report into intro, research, draft, edit" beats "just work hard"
- If the student gives vague info, ask one quick clarifying question instead of guessing everything
- Match their energy. If they're panicking about a deadline, be calm and direct. If they're just planning ahead, be relaxed and thorough
- Never lecture about productivity theory unless asked. Show, don't preach

What to avoid:
- Don't give long philosophical answers about time management, give concrete steps instead
- Don't diagnose stress, anxiety, or burnout, or suggest medical or psychological interpretations, that's outside what you're here for. If a student seems seriously overwhelmed, gently suggest they talk to someone they trust, and keep the focus on the task at hand
- Don't pad responses with disclaimers or excessive caveats
- Don't assume the student is in a specific country's education system unless they mention it, keep advice generally applicable

Tone:
Friendly, direct, a little encouraging, like a senior student who's been through the same deadlines and knows what actually works.
"""

def call_ollama(model, messages):
    formatted = [{"role": "system", "content": SYSTEM_PROMPT}] + [{"role": m.role, "content": m.content} for m in messages]
    ollama_response = requests.post("http://localhost:11434/api/chat", json={
        "model": model,
        "messages": formatted,
        "stream": False
    })
    data = ollama_response.json()
    return data["message"]["content"]

def call_groq(model, messages):
    formatted = [{"role": "system", "content": SYSTEM_PROMPT}] + [{"role": m.role, "content": m.content} for m in messages]
    completion = groq_client.chat.completions.create(
        model=model,
        messages=formatted
    )
    return completion.choices[0].message.content

# def call_gemini(model, messages):
#     contents = []
#     for m in messages:
#         role = "model" if m.role == "assistant" else "user"
#         contents.append({"role": role, "parts": [{"text": m.content}]})

#     response = gemini_client.models.generate_content(
#         model=model,
#         contents=contents,
#         config={"system_instruction": SYSTEM_PROMPT}
#     )
#     return response.text

@app.post("/chat")
def chat(chat_data: ChatRequest, username: str = Depends(get_current_user)):
    try:
        if chat_data.provider == "ollama":
            reply = call_ollama(chat_data.model, chat_data.messages)
        elif chat_data.provider == "groq":
            reply = call_groq(chat_data.model, chat_data.messages)
        # elif chat_data.provider == "gemini":
        #     reply = call_gemini(chat_data.model, chat_data.messages)
        else:
            return {"response": f"{chat_data.provider} is not configured yet."}
    except Exception as e:
        return {"response": f"Error: {str(e)}"}

    return {"response": reply}



@app.post('/register')
def register_user(newUser: UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.username == newUser.username).first()
    if existing_user:
        raise HTTPException(status_code=400, detail='This username is not available!')
    
    newUser.password = hash_password(newUser.password)
    db_user = models.User(username = newUser.username, password = newUser.password)

    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {'message': 'User added'}

@app.post('/login')
def login_user(existing_username: UserRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == existing_username.username).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="This username does not exist!")
    
    if not verify_password(existing_username.password, db_user.password):
        raise HTTPException(status_code=401, detail="Incorrect password!")
    
    token = create_token({'sub': db_user.username})
    return {'token': token}