# CAREERNEXUS AI

**Your Career. Your Roadmap. Your Future.**

CAREERNEXUS AI is an AI-powered career roadmap generator built with **React + TypeScript + Vite + Tailwind CSS** on the frontend and **Python FastAPI + Gemini API** on the backend.

## Features
- **Personalized Roadmaps**: Tailored to your target career, education level, current technical skills, experience level, and daily learning time.
- **Structured AI Output**: Generates career overview, required skills, estimated duration, learning phases, weekly/monthly milestones, technologies, practical projects, learning resources, and final career preparation steps.
- **Interactive Vertical Timeline**: Expandable learning phases with topics, technologies, project suggestions, and milestone checkboxes.
- **Progress Tracker**: Real-time completion percentage, completed vs. remaining milestone counts, and automatic `LocalStorage` persistence.
- **Demo Mode Fallback**: If `GEMINI_API_KEY` is not configured in `backend/.env`, the backend serves a clearly labeled sample demonstration roadmap.

## Setup & Running Locally

### 1. Backend (FastAPI + Gemini API)
```powershell
cd backend
copy .env.example .env
# Edit backend/.env and add your GEMINI_API_KEY
.\.venv\Scripts\uvicorn.exe main:app --reload --port 8000
```

### 2. Frontend (React + Vite + Tailwind CSS)
```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
