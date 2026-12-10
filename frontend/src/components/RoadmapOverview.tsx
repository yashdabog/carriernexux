import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { CareerRoadmap, RoadmapRequest } from "../types/roadmap";

interface RoadmapOverviewProps {
  roadmap: CareerRoadmap;
  profile: RoadmapRequest | null;
  totalTasks: number;
  completedCount: number;
  onResetProgress: () => void;
  onEditProfile: () => void;
}

export function RoadmapOverview({
  roadmap,
  profile,
  totalTasks,
  completedCount,
  onResetProgress,
  onEditProfile,
}: RoadmapOverviewProps) {
  const remainingCount = Math.max(totalTasks - completedCount, 0);
  const percentage =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      {roadmap.is_demo && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <span className="font-semibold text-amber-300">Sample Demo Roadmap: </span>
            {roadmap.demo_notice ||
              "No Gemini API key is configured on the backend. This is demonstration data."}
          </div>
        </div>
      )}

      {/* Header + Progress Tracker */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass-panel rounded-3xl p-6 lg:col-span-2 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Personalized AI Roadmap</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
              <span>Est. {roadmap.estimated_duration}</span>
            </div>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {roadmap.career_goal}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {roadmap.career_overview}
          </p>

          {profile && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <span className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-slate-300">
                {profile.experience_level}
              </span>
              <span className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-slate-300">
                {profile.education_level}
              </span>
              <span className="rounded-lg bg-slate-900/80 px-2.5 py-1 text-slate-300">
                {profile.daily_learning_time}
              </span>
              <button
                type="button"
                onClick={onEditProfile}
                className="ml-auto text-xs font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Adjust profile & regenerate
              </button>
            </div>
          )}
        </div>

        {/* Progress Tracker Card */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                Progress Tracker
              </h2>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                {percentage}%
              </span>
            </div>

            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Completed</span>
                </div>
                <div className="mt-1 text-xl font-bold text-white">
                  {completedCount}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-blue-400" />
                  <span>Remaining</span>
                </div>
                <div className="mt-1 text-xl font-bold text-white">
                  {remainingCount}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetProgress}
            disabled={completedCount === 0}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>

      {/* Required Skills & Recommended Tools */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Cpu className="h-4 w-4 text-blue-400" />
            <span>Required Technical Skills</span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {roadmap.required_technical_skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Wrench className="h-4 w-4 text-violet-400" />
            <span>Recommended Technologies & Tools</span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {roadmap.recommended_technologies_and_tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
