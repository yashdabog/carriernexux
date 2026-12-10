import { useState, type FormEvent, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  Clock,
  GraduationCap,
  Plus,
  Sparkles,
  Wrench,
  X,
  Gauge,
} from "lucide-react";
import type { ExperienceLevel, RoadmapRequest } from "../types/roadmap";

interface PersonalizationStepProps {
  careerGoal: string;
  initialProfile: RoadmapRequest | null;
  errorMessage: string | null;
  onBack: () => void;
  onGenerate: (payload: RoadmapRequest) => void;
}

const EDUCATION_OPTIONS = [
  "High School",
  "Undergraduate Student",
  "Bachelor's Degree",
  "Master's / PhD",
  "Bootcamp / Self-Taught",
  "Working Professional",
];

const EXPERIENCE_LEVELS: {
  value: ExperienceLevel;
  subtitle: string;
}[] = [
  { value: "Beginner", subtitle: "New to the field or building core fundamentals" },
  { value: "Intermediate", subtitle: "Comfortable with basics, ready for real systems" },
  { value: "Advanced", subtitle: "Experienced, targeting specialization & mastery" },
];

const DAILY_TIME_OPTIONS = [
  "30 mins / day",
  "1 hour / day",
  "2 hours / day",
  "3–4 hours / day",
  "5+ hours / day",
];

const QUICK_SKILLS = [
  "Python",
  "JavaScript",
  "TypeScript",
  "HTML & CSS",
  "SQL",
  "Git",
  "React",
  "Linux",
];

export function PersonalizationStep({
  careerGoal,
  initialProfile,
  errorMessage,
  onBack,
  onGenerate,
}: PersonalizationStepProps) {
  const [educationLevel, setEducationLevel] = useState(
    initialProfile?.education_level || "Undergraduate Student"
  );
  const [skills, setSkills] = useState<string[]>(
    initialProfile?.current_skills ?? []
  );
  const [skillInput, setSkillInput] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    initialProfile?.experience_level || "Beginner"
  );
  const [dailyLearningTime, setDailyLearningTime] = useState(
    initialProfile?.daily_learning_time || "1 hour / day"
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const addSkill = (rawSkill: string) => {
    const cleaned = rawSkill.trim();
    if (!cleaned) return;
    if (skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      setSkillInput("");
      return;
    }
    if (skills.length >= 25) {
      setValidationError("You can add up to 25 skills.");
      return;
    }
    setSkills((prev) => [...prev, cleaned]);
    setSkillInput("");
    setValidationError(null);
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(skillInput);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!educationLevel.trim()) {
      setValidationError("Please select your current education level.");
      return;
    }
    if (!dailyLearningTime.trim()) {
      setValidationError("Please select your available learning time per day.");
      return;
    }

    // Include any pending typed skill before submitting
    const pendingSkill = skillInput.trim();
    const finalSkills =
      pendingSkill &&
      !skills.some((s) => s.toLowerCase() === pendingSkill.toLowerCase())
        ? [...skills, pendingSkill]
        : skills;

    setValidationError(null);
    onGenerate({
      career_goal: careerGoal,
      education_level: educationLevel,
      current_skills: finalSkills,
      experience_level: experienceLevel,
      daily_learning_time: dailyLearningTime,
    });
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Change career goal</span>
      </button>

      <div className="glass-panel rounded-3xl p-6 shadow-2xl shadow-blue-950/40 sm:p-8">
        <div className="border-b border-slate-800/80 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Step 2 of 2 — Personalize Your Path
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
            Tailor your roadmap for{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              {careerGoal}
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Tell us where you are starting from so the AI calibrates the pacing,
            depth, and projects for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-7">
          {/* 1. Education Level */}
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <GraduationCap className="h-4 w-4 text-blue-400" />
              <span>Current Education Level</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {EDUCATION_OPTIONS.map((option) => {
                const selected = educationLevel === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setEducationLevel(option)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition sm:text-sm ${
                      selected
                        ? "border-blue-500 bg-blue-500/15 text-white shadow-sm shadow-blue-500/20"
                        : "border-slate-700/70 bg-slate-900/50 text-slate-300 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Current Technical Skills */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Wrench className="h-4 w-4 text-violet-400" />
              <span>Current Technical Skills</span>
              <span className="text-xs font-normal text-slate-400">(optional)</span>
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                placeholder="Type a skill (e.g., Python, SQL) and press Enter..."
                className="flex-1 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => addSkill(skillInput)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-blue-500/50 hover:text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            </div>

            {skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="rounded-full p-0.5 text-violet-300 transition hover:bg-violet-500/30 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-400">Quick add:</span>
              {QUICK_SKILLS.filter(
                (qs) => !skills.some((s) => s.toLowerCase() === qs.toLowerCase())
              ).map((qs) => (
                <button
                  key={qs}
                  type="button"
                  onClick={() => addSkill(qs)}
                  className="rounded-full border border-slate-700/60 bg-slate-900/50 px-2.5 py-0.5 text-xs text-slate-300 transition hover:border-blue-500/50 hover:text-white"
                >
                  + {qs}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Experience Level */}
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Gauge className="h-4 w-4 text-blue-400" />
              <span>Experience Level</span>
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              {EXPERIENCE_LEVELS.map((item) => {
                const selected = experienceLevel === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setExperienceLevel(item.value)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? "border-violet-500 bg-violet-500/15 shadow-sm shadow-violet-500/20"
                        : "border-slate-700/70 bg-slate-900/50 hover:border-slate-600"
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">
                      {item.value}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Available Learning Time Per Day */}
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Clock className="h-4 w-4 text-violet-400" />
              <span>Available Learning Time Per Day</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {DAILY_TIME_OPTIONS.map((timeOption) => {
                const selected = dailyLearningTime === timeOption;
                return (
                  <button
                    key={timeOption}
                    type="button"
                    onClick={() => setDailyLearningTime(timeOption)}
                    className={`rounded-xl border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                      selected
                        ? "border-blue-500 bg-blue-500/15 text-white"
                        : "border-slate-700/70 bg-slate-900/50 text-slate-300 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    {timeOption}
                  </button>
                );
              })}
            </div>
          </div>

          {(validationError || errorMessage) && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
              {validationError || errorMessage}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-800/80 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Back
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-violet-500"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generate My Roadmap</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
