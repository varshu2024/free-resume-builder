# ✨ AI Resume Builder & ATS Optimizer

A powerful, full-stack application designed to help job seekers build professional, ATS-optimized resumes in seconds using Google Gemini AI.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-emerald)
![AI](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-violet)

## 🚀 Key Features

- **📄 AI Resume Auto-Fill**: Upload your old PDF resume, and the AI will automatically extract your work history, skills, and details to populate the builder.
- **🔍 ATS Optimization Dashboard**: Real-time scoring of your resume based on industry standards with section-level improvement suggestions.
- **✨ AI Content Generation**: Generate professional summaries, rewrite experience bullets, and match your resume against specific job descriptions.
- **🎨 112+ Premium Templates**: A massive library of professional, modern, and creative templates to choose from.
- **👁️ Live Preview**: See your changes in real-time with a perfectly rendered PDF-style preview.
- **🔒 Privacy First**: Your data stays local until you choose to utilize AI features.

## 🛠️ Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** (Build Tool)
- **Tailwind CSS** (Styling)
- **Zustand** (State Management)
- **Lucide React** (Icons)
- **Axios** (API Requests)

### Backend
- **FastAPI** (Python High-Performance Framework)
- **Google Gemini API** (AI Intelligence)
- **SQLAlchemy** (ORM)
- **SQLite** (Database)
- **PyPDF** (PDF Extraction)

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- A Google Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### 1. Backend Setup
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in the `backend/` folder:
```env
GEMINI_API_KEY="your_actual_api_key_here"
```

Start the server:
```bash
uvicorn app.main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`.

## 📈 How it Works

1. **Import**: Upload an existing PDF or start from scratch.
2. **AI Analysis**: Click "AI Analyzer" to see your ATS score and get tips on how to improve your wording.
3. **Customize**: Swap templates, change colors, and adjust font sizes with one click.
4. **Download**: Export your high-resolution, recruiter-ready PDF.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for new templates or AI features, feel free to open an issue or submit a pull request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ for job seekers everywhere.
