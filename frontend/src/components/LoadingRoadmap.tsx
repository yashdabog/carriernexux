import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

interface LoadingRoadmapProps {
  careerGoal: string;
}

const LOADING_STEPS = [
  "Analyzing your background & daily schedule",
  "Mapping required technical skills & tools",
  "Structuring progressive learning phases",
  "Designing practical projects & career prep steps",
];

export function LoadingRoadmap({ careerGoal }: LoadingRoadmapProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 1600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/30 to-violet-600/30 ring-1 ring-blue-400/40 animate-float-slow">
        <Loader2 className="h-9 w-9 animate-spin text-blue-400" />
        <Sparkles className="absolute -right-2 -top-2 h-5 w-5 text-violet-400" />
      </div>

      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        Crafting your{" "}
        <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
          {careerGoal}
        </span>{" "}
        roadmap
      </h2>
      <p className="mt-2.5 text-sm text-slate-400">
        Our AI is building your personalized phases, milestones, and projects...
      </p>

      <div className="glass-panel mt-8 w-full max-w-md space-y-3 rounded-2xl p-5 text-left">
        {LOADING_STEPS.map((step, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <div key={step} className="flex items-center gap-3 text-sm">
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : isCurrent ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-400" />
              ) : (
                <div className="h-4 w-4 shrink-0 rounded-full border border-slate-700" />
              )}
              <span
                className={
                  isDone
                    ? "text-slate-300"
                    : isCurrent
                    ? "font-medium text-white"
                    : "text-slate-500"
                }
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
