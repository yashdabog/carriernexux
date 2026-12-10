import json
import os
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from pydantic import ValidationError

from demo_data import build_demo_roadmap
from schemas import CareerRoadmap, RoadmapRequest

load_dotenv()

app = FastAPI(
    title="CAREERNEXUS AI API",
    description="AI-powered personalized career roadmap generator backend.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _get_gemini_config() -> tuple[str, str]:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"
    return api_key, model


def _build_prompt(payload: RoadmapRequest) -> str:
    skills_str = ", ".join(payload.current_skills) if payload.current_skills else "None specified"
    return f"""
You are an expert career architect and technical curriculum designer for CAREERNEXUS AI.
Create a realistic, personalized, step-by-step career learning roadmap tailored to this user's profile:

- Target Career Goal: {payload.career_goal}
- Current Education Level: {payload.education_level}
- Current Technical Skills: {skills_str}
- Experience Level: {payload.experience_level}
- Available Learning Time Per Day: {payload.daily_learning_time}

Requirements:
1. Tailor the starting point, pacing, and estimated_duration to their experience level, existing skills (skip or accelerate basics they already know), and daily_learning_time.
2. Provide 4 to 6 progressive learning_phases with sequential phase_number (1, 2, 3...) and unique ids ("phase-1", "phase-2", ...).
3. For each phase, include:
   - Realistic duration (e.g., "Weeks 1–3" or "Month 2")
   - milestone_summary describing weekly or monthly milestones
   - 3–5 concrete topics_to_learn
   - 3–6 technologies_to_master
   - 3–5 actionable practical_tasks, each with a unique id (e.g. "p1-t1", "p1-t2"), concise title, and clear description
   - 1–2 project_suggestions with title, description, and skills_applied
4. Include 3–4 portfolio-worthy practical_projects overall.
5. Include 4–6 high-quality, real learning_resources (official docs, well-known courses, books) with accurate URLs.
6. Include 4–6 actionable final_career_preparation_steps (portfolio, interview prep, networking, job search).
7. Set is_demo to false and demo_notice to null.
""".strip()


@app.get("/api/health")
def health_check() -> dict:
    api_key, model = _get_gemini_config()
    return {
        "status": "ok",
        "ai_configured": bool(api_key),
        "model": model if api_key else None,
    }


@app.post("/api/roadmap/generate", response_model=CareerRoadmap)
def generate_roadmap(payload: RoadmapRequest) -> CareerRoadmap:
    api_key, model = _get_gemini_config()

    if not api_key:
        return build_demo_roadmap(payload)

    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model=model,
            contents=_build_prompt(payload),
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=CareerRoadmap,
                temperature=0.4,
            ),
        )

        raw_text: Optional[str] = getattr(response, "text", None)
        if not raw_text:
            raise ValueError("Empty response received from Gemini API.")

        data = json.loads(raw_text)
        roadmap = CareerRoadmap.model_validate(data)
        roadmap.is_demo = False
        roadmap.demo_notice = None
        return roadmap

    except (ValidationError, json.JSONDecodeError) as exc:
        raise HTTPException(
            status_code=502,
            detail=f"AI response format error: {str(exc)}",
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Failed to generate roadmap via Gemini API: {str(exc)}",
        ) from exc
