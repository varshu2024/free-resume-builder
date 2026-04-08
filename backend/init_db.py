import os
import sys
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.db.database import Base, settings, SessionLocal
from app.models.resume import User, Resume

def init_db():
    print("🚀 Initializing the AI Resume Builder Database...")
    
    # Path to SQLite DB if applicable
    db_path = "./resume_builder.db"
    if os.path.exists(db_path):
        print(f"🗑️ Deleting old database at {db_path}")
        os.remove(db_path)
        
    engine = create_engine(settings.DATABASE_URL)
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully!")

    # SEED DATA
    print("🌱 Seeding default resume...")
    db = SessionLocal()
    try:
        default_resume = Resume(
            id=1,
            title="My Professional Resume",
            template_id="classic-indigo",
            content={
                "personalInfo": {
                    "firstName": "Alex",
                    "lastName": "Johnson",
                    "title": "Senior Software Engineer",
                    "email": "alex.johnson@email.com",
                    "phone": "+1 (555) 123-4567",
                    "location": "San Francisco, CA",
                    "linkedin": "linkedin.com/in/alexjohnson",
                    "website": "alexjohnson.dev",
                },
                "summary": "Results-driven Senior Software Engineer with 6+ years of experience...",
                "experience": [],
                "education": [],
                "skills": {"tech": [], "soft": []}
            }
        )
        db.add(default_resume)
        db.commit()
        print("🎉 Seed successful! Resume ID=1 created.")
    except Exception as e:
        print(f"❌ Seeding failed: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
