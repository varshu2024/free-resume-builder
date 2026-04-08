from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from ..utils.pdf_extractor import extract_text_from_pdf
from ..services import ai_service
import json

router = APIRouter()

@router.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: Optional[str] = Form(None)
):
    """
    Analyzes an uploaded PDF resume and returns an ATS score with suggestions.
    """
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    # 1. Read File Content
    content = await file.read()
    
    # 2. Extract Text
    text = extract_text_from_pdf(content)
    if not text:
        raise HTTPException(status_code=400, detail="Could not extract text from PDF. Ensure it's not a scanned image.")
    
    # 3. AI Analysis
    try:
        analysis = ai_service.analyze_resume_ats(text, job_description)
        
        # Log response for debugging
        with open("ai_response_log.txt", "w", encoding="utf-8") as f:
            f.write(str(analysis))
            
        # Parse analysis if it's a string from AI
        if isinstance(analysis, str):
            analysis = json.loads(analysis)
        return analysis
    except Exception as e:
        # Log error
        with open("ai_error_log.txt", "w", encoding="utf-8") as f:
            f.write(str(e))
        raise HTTPException(status_code=500, detail=f"AI Analysis failed: {str(e)}")

@router.get("/score")
def get_mock_score():
    return {"score": 85, "match": "High"}
