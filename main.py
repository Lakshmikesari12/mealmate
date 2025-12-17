from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import engine, SessionLocal, Base
import models, schemas

Base.metadata.create_all(bind=engine)
app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/users/", response_model=schemas.UserResponse)
def create_user(u: schemas.UserCreate, db: Session = Depends(get_db)):
    user = models.User(**u.dict())
    db.add(user); db.commit(); db.refresh(user)
    return user

@app.post("/plans/", response_model=schemas.PlanResponse)
def create_plan(plan: schemas.PlanCreate, user_id: int, db: Session = Depends(get_db)):
    if not db.query(models.User).get(user_id):
        raise HTTPException(404, "User not found")
    p = models.Plan(**plan.dict(), user_id=user_id)
    db.add(p); db.commit(); db.refresh(p)
    return p

@app.get("/plans/{user_id}", response_model=[schemas.PlanResponse])
def get_plans(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.Plan).filter(models.Plan.user_id == user_id).all()

@app.post("/feedback/", response_model=schemas.FeedbackResponse)
def add_feedback(fb: schemas.FeedbackCreate, user_id: int, db: Session = Depends(get_db)):
    if not db.query(models.User).get(user_id):
        raise HTTPException(404, "User not found")
    feedback = models.Feedback(text=fb.text, user_id=user_id)
    db.add(feedback); db.commit(); db.refresh(feedback)
    return feedback

@app.get("/feedback/{user_id}", response_model=[schemas.FeedbackResponse])
def get_feedback(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.Feedback).filter(models.Feedback.user_id == user_id).all()
