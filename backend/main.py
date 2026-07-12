<<<<<<< HEAD
from database import engine, SessionLocal
import models

from fastapi import FastAPI, Depends, HTTPException, Header
from pydantic import BaseModel
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from auth import hash_password, verify_password, create_token, decode_token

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


# 404 — not found (task not found, user not found)
# 400 — bad request (duplicate task, username taken)
# 401 — unauthorized (wrong password)

# .first() — returns one row
# .all() — returns all matching rows as a list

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


=======
from database import engine, SessionLocal
import models

from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from auth import hash_password, verify_password, create_token, decode_token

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


# 404 — not found (task not found, user not found)
# 400 — bad request (duplicate task, username taken)
# 401 — unauthorized (wrong password)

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

@app.get('/tasks')
def get_tasks(db: Session = Depends(get_db)):
    return db.query(models.Task).all()

@app.get('/tasks/{id}')
def get_task_by_id(id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == id).first()
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found!")
    return task

@app.post('/tasks')
def create_task(task: Task, db: Session = Depends(get_db)):
    duplicate = db.query(models.Task).filter(
        models.Task.text == task.text,
        models.Task.status != 'deleted'
    ).first()

    if duplicate:
        raise HTTPException(status_code=400, detail="Task already exists!")
    
    new_task = models.Task(text = task.text, status = task.status, priority = task.priority, dueDate = task.dueDate)

    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task

@app.put('/tasks/{id}')
def update_task(id: int, task_update: Task, db: Session = Depends(get_db)):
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
def delete_task(id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == id).first()
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found!")
    
    db.delete(task)
    db.commit()
    return {'message': 'Task deleted'}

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
>>>>>>> 1ddf7ea319013a8a43f9841e753f0dae3e7a4089
