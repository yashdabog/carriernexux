from typing import List, Literal, Optional
from pydantic import BaseModel, Field, field_validator


class RoadmapRequest(BaseModel):
    career_goal: str = Field(..., min_length=2, max_length=200)
    education_level: str = Field(..., min_length=2, max_length=100)
    current_skills: List[str] = Field(default_factory=list, max_length=30)
    experience_level: Literal["Beginner", "Intermediate", "Advanced"]
    daily_learning_time: str = Field(..., min_length=2, max_length=60)

    @field_validator("career_goal", "education_level", "daily_learning_time")
    @classmethod
    def strip_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty or whitespace.")
        return cleaned

    @field_validator("current_skills")
    @classmethod
    def clean_skills(cls, skills: List[str]) -> List[str]:
        cleaned: List[str] = []
        seen = set()
        for skill in skills:
            s = skill.strip()
            if s and s.lower() not in seen:
                cleaned.append(s[:60])
                seen.add(s.lower())
        return cleaned


class PracticalTask(BaseModel):
    id: str
    title: str
    description: str


class ProjectSuggestion(BaseModel):
    title: str
    description: str
    skills_applied: List[str]


class LearningPhase(BaseModel):
    id: str
    phase_number: int
    title: str
    duration: str
    milestone_summary: str
    topics_to_learn: List[str]
    technologies_to_master: List[str]
    practical_tasks: List[PracticalTask]
    project_suggestions: List[ProjectSuggestion]


class LearningResource(BaseModel):
    title: str
    resource_type: str
    provider: str
    description: str
    url: str


class CareerRoadmap(BaseModel):
    career_goal: str
    career_overview: str
    estimated_duration: str
    required_technical_skills: List[str]
    recommended_technologies_and_tools: List[str]
    learning_phases: List[LearningPhase]
    practical_projects: List[ProjectSuggestion]
    learning_resources: List[LearningResource]
    final_career_preparation_steps: List[str]
    is_demo: bool = False
    demo_notice: Optional[str] = None
