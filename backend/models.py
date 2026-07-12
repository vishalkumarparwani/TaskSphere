<<<<<<< HEAD
from database import Base
from sqlalchemy import Column, Integer, String, ForeignKey

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    status = Column(String)
    priority = Column(String)
    dueDate = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True)
=======
from database import Base
from sqlalchemy import Column, Integer, String

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    status = Column(String)
    priority = Column(String)
    dueDate = Column(String)
    user_id = Column(Integer)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True)
>>>>>>> 1ddf7ea319013a8a43f9841e753f0dae3e7a4089
    password = Column(String)