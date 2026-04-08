from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from ..services import ai_service

router = APIRouter()

class ImproveTextRequest(BaseModel):
    text: str
    target_role: str

class SummaryRequest(BaseModel):
    role: str
    years: int
    industry: str
    skills: str
    tone: Optional[str] = "professional"

@router.post("/improve")
def improve_text(request: ImproveTextRequest):
    improved = ai_service.improve_resume_text(request.text, request.target_role)
    return {"improved_text": improved}

@router.post("/summary")
def generate_summary(request: SummaryRequest):
    summary = ai_service.generate_summary(
        request.role, 
        request.years, 
        request.industry, 
        request.skills, 
        request.tone
    )
    return {"summary": summary}
