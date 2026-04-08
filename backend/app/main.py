from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import resume, auth, ats, ai

app = FastAPI(title="AI Resume Builder API", version="1.0.0")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In development, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(resume.router, prefix="/resumes", tags=["Resumes"])
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(ats.router, prefix="/ats", tags=["ATS"])
app.include_router(ai.router, prefix="/ai", tags=["AI"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Resume Builder API!"}
