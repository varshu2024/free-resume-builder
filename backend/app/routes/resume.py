from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from ..db.database import get_db
from ..models import resume as models
from ..services import pdf_service
from pydantic import BaseModel
from typing import List, Optional, Any
from datetime import datetime

router = APIRouter()

# --- SCHEMAS ---
class ResumeBase(BaseModel):
    title: Optional[str] = "My Resume"
    template_id: Optional[str] = "classic-indigo"
    content: Optional[Any] = {}

class ResumeCreate(ResumeBase):
    pass

class ResumeUpdate(ResumeBase):
    pass

class ResumeResponse(ResumeBase):
    id: int
    user_id: Optional[int]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# --- ROUTES ---

@router.post("/", response_model=ResumeResponse)
def create_resume(resume: ResumeCreate, db: Session = Depends(get_db)):
    db_resume = models.Resume(**resume.dict())
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    return db_resume

@router.get("/{resume_id}", response_model=ResumeResponse)
def read_resume(resume_id: int, db: Session = Depends(get_db)):
    db_resume = db.query(models.Resume).filter(models.Resume.id == resume_id).first()
    if db_resume is None:
        raise HTTPException(status_code=404, detail="Resume not found")
    return db_resume

@router.get("/{resume_id}/pdf")
def download_resume_pdf(resume_id: int, db: Session = Depends(get_db)):
    db_resume = db.query(models.Resume).filter(models.Resume.id == resume_id).first()
    if db_resume is None:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    pdf_content = pdf_service.generate_resume_pdf(db_resume.content, db_resume.template_id)
    return Response(content=pdf_content, media_type="application/pdf", headers={"Content-Disposition": f"attachment; filename=resume_{resume_id}.pdf"})

@router.put("/{resume_id}", response_model=ResumeResponse)
def update_resume(resume_id: int, resume: ResumeUpdate, db: Session = Depends(get_db)):
    db_resume = db.query(models.Resume).filter(models.Resume.id == resume_id).first()
    if db_resume is None:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    update_data = resume.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_resume, key, value)
    
    db_resume.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(db_resume)
    return db_resume

@router.get("/", response_model=List[ResumeResponse])
def list_resumes(db: Session = Depends(get_db)):
    return db.query(models.Resume).all()

@router.delete("/{resume_id}")
def delete_resume(resume_id: int, db: Session = Depends(get_db)):
    db_resume = db.query(models.Resume).filter(models.Resume.id == resume_id).first()
    if db_resume is None:
        raise HTTPException(status_code=404, detail="Resume not found")
    db.delete(db_resume)
    db.commit()
    return {"message": "Resume deleted successfully"}
