export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";

export interface RoadmapRequest {
  career_goal: string;
  education_level: string;
  current_skills: string[];
  experience_level: ExperienceLevel;
  daily_learning_time: string;
}

export interface PracticalTask {
  id: string;
  title: string;
  description: string;
}

export interface ProjectSuggestion {
  title: string;
  description: string;
  skills_applied: string[];
}

export interface LearningPhase {
  id: string;
  phase_number: number;
  title: string;
  duration: string;
  milestone_summary: string;
  topics_to_learn: string[];
  technologies_to_master: string[];
  practical_tasks: PracticalTask[];
  project_suggestions: ProjectSuggestion[];
}

export interface LearningResource {
  title: string;
  resource_type: string;
  provider: string;
  description: string;
  url: string;
}

export interface CareerRoadmap {
  career_goal: string;
  career_overview: string;
  estimated_duration: string;
  required_technical_skills: string[];
  recommended_technologies_and_tools: string[];
  learning_phases: LearningPhase[];
  practical_projects: ProjectSuggestion[];
  learning_resources: LearningResource[];
  final_career_preparation_steps: string[];
  is_demo: boolean;
  demo_notice: string | null;
}

export interface SavedProgressState {
  roadmap: CareerRoadmap | null;
  profile: RoadmapRequest | null;
  completedTaskIds: string[];
  updatedAt: string;
}
