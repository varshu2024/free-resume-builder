import google.generativeai as genai
import os
import json
from ..db.database import settings

# Configure Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)

def improve_resume_text(text: str, target_role: str):
    """
    Improves resume text using Gemini for professional impact and ATS keywords.
    """
    model = genai.GenerativeModel('gemini-1.5-flash')
    prompt = f"Improve the following resume text for a {target_role} position. Focus on action verbs, metrics, and professional tone:\n\n{text}"
    
    response = model.generate_content(prompt)
    return response.text

def generate_summary(role: str, years: int, industry: str, skills: str, tone: str = "professional"):
    """
    Generates a professional resume summary.
    """
    model = genai.GenerativeModel('gemini-1.5-flash')
    prompt = f"Write a {tone} resume summary for a {role} with {years} years of experience in {industry}. Key skills: {skills}. Keep it under 50 words."
    
    response = model.generate_content(prompt)
    return response.text

def analyze_resume_ats(text: str, job_description: str = None):
    """
    Performs a deep recruiter-grade ATS analysis of a resume with section-based feedback.
    """
    model = genai.GenerativeModel('gemini-1.5-flash', generation_config={"response_mime_type": "application/json"})
    
    system_prompt = "You are a senior technical recruiter at a FAANG company and an ATS algorithm expert. Analyze the resume text and provide a professional, structured score report in JSON format."
    
    user_prompt = f"""
    Analyze the following resume text and provide a professional, structured score report, and extract the complete resume data.
    
    Output exactly this JSON structure:
    {{
      "score": integer (0-100),
      "keyword_match": integer (0-100),
      "overall_feedback": "string (high-level summary)",
      "sections": [
        {{
          "name": "string (e.g., 'Summary', 'Experience', 'Skills', 'Formatting')",
          "score": integer (0-100),
          "status": "string ('good', 'warning', 'critical')",
          "improvements": ["list", "of", "strings"]
        }}
      ],
      "tips": ["list", "of", "3-5", "extra", "recruiter-grade", "pro-tips"],
      "extracted_data": {{
          "personalInfo": {{
              "firstName": "string",
              "lastName": "string",
              "title": "string",
              "email": "string",
              "phone": "string",
              "location": "string",
              "linkedin": "string",
              "website": "string"
          }},
          "summary": "string",
          "experience": [
              {{ "role": "string", "company": "string", "start": "string", "end": "string", "bullets": ["list", "of", "strings"] }}
          ],
          "education": [
              {{ "degree": "string", "school": "string", "year": "string" }}
          ],
          "skills": {{
              "tech": ["list"],
              "soft": ["list"]
          }},
          "projects": [
              {{ "title": "string", "description": "string", "link": "string", "github": "string" }}
          ]
      }}
    }}
    """
    
    if job_description:
        user_prompt += f"\n\nMatch against this Job Description:\n{job_description}"
    
    user_prompt += f"\n\nResume Text:\n{text}"

    # Gemini doesn't have an explicit 'system' role in the same way, but we can prepend it or use the system_instruction feature
    # For simplicity and compatibility, we'll use a combined prompt if system_instruction is not supported in this version's constructor
    # Newer versions of the SDK support system_instruction in GenerativeModel constructor
    
    try:
        model = genai.GenerativeModel(
            model_name='gemini-1.5-flash',
            system_instruction=system_prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        response = model.generate_content(user_prompt)
        return response.text
    except Exception as e:
        # Fallback for SDK versions that might not support system_instruction yet
        model = genai.GenerativeModel('gemini-1.5-flash', generation_config={"response_mime_type": "application/json"})
        response = model.generate_content(f"{system_prompt}\n\n{user_prompt}")
        return response.text
