# FastAPI + SQLAlchemy Cheatsheet

## Imports (copy every project)
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import engine, SessionLocal
import models

## Create tables (boilerplate)
models.Base.metadata.create_all(bind=engine)

## Database session (boilerplate)
def get_db():
    db = SessionLocal()  # open connection
    try:
        yield db         # give to route
    finally:
        db.close()       # always close

## GET all tasks
db.query(models.Task).all()

## GET one task by id
db.query(models.Task).filter(models.Task.id == id).first()

## POST (create)
new_task = models.Task(text=task.text, status=task.status)
db.add(new_task)      # stage
db.commit()           # save
db.refresh(new_task)  # get updated data back (like auto id)

## PUT (update)
task = db.query(models.Task).filter(models.Task.id == id).first()
task.status = "completed"
db.commit()

## DELETE
task = db.query(models.Task).filter(models.Task.id == id).first()
db.delete(task)
db.commit()

## Route parameter
@app.put('/tasks/{id}')
def update_task(id: int, ...):