from fastapi import APIRouter

router = APIRouter()

@router.post("/register")
def register():
    return {"message": "Coming soon (Simple registration flow)"}

@router.post("/login")
def login():
    return {"message": "Coming soon (JWT auth flow)"}

@router.get("/me")
def get_me():
    return {"message": "Current user status"}
