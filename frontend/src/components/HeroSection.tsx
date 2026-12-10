import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Layers, Sparkles, Target } from "lucide-react";

interface HeroSectionProps {
  initialGoal: string;
  onContinue: (careerGoal: string) => void;
}

const EXAMPLE_CAREERS = [
  "AI Engineer",
  "Full-Stack Developer",
  "Data Scientist",
  "Cloud Solutions Architect",
  "Cybersecurity Analyst",
  "DevOps Engineer",
];

export function HeroSection({ initialGoal, onContinue }: HeroSectionProps) {
  const [goal, setGoal] = useState(initialGoal);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = goal.trim();
    if (trimmed.length < 2) {
      setError("Please enter your target career goal (at least 2 characters).");
      return;
    }
    setError(null);
    onContinue(trimmed);
  };

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-violet-600/20 to-indigo-600/10 blur-3xl animate-pulse-glow" />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>CAREERNEXUS AI — Personalized Career Architect</span>
        </div>

        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Where do you want your{" "}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
            career
          </span>{" "}
          to take you?
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Your Career. Your Roadmap. Your Future. Enter your dream role and get a
          structured, step-by-step AI learning path tailored to your background,
          schedule, and goals.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl">
          <div className="glass-panel rounded-2xl p-2 shadow-2xl shadow-blue-950/50 transition focus-within:border-blue-500/60 focus-within:ring-2 focus-within:ring-blue-500/20">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Target className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => {
                    setGoal(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="I want to become an AI Engineer..."
                  aria-label="Dream career goal"
                  maxLength={200}
                  className="w-full rounded-xl bg-transparent py-3.5 pl-11 pr-4 text-base text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-violet-500 active:scale-[0.99] sm:whitespace-nowrap"
              >
                <span>Generate My Roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-2.5 text-left text-sm font-medium text-rose-400">
              {error}
            </p>
          )}
        </form>

        <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-medium text-slate-400">Try:</span>
          {EXAMPLE_CAREERS.map((career) => (
            <button
              key={career}
              type="button"
              onClick={() => {
                setGoal(career);
                setError(null);
              }}
              className="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-violet-500/50 hover:bg-slate-800 hover:text-white"
            >
              {career}
            </button>
          ))}
        </div>

        {/* Minimalist feature highlights */}
        <div className="mx-auto mt-14 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-4">
            <div className="mb-2.5 inline-flex rounded-lg bg-blue-500/15 p-2 text-blue-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-white">Tailored to You</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Adapts to your education, current skills, experience level, and daily study time.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-4">
            <div className="mb-2.5 inline-flex rounded-lg bg-violet-500/15 p-2 text-violet-400">
              <Layers className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-white">Structured Phases</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Clear topics, technologies, hands-on tasks, projects, and curated resources.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-4">
            <div className="mb-2.5 inline-flex rounded-lg bg-emerald-500/15 p-2 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-white">Live Progress Tracker</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Check off milestones as you learn with automatic LocalStorage persistence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
