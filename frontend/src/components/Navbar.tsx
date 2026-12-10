import { Compass, RotateCcw, Sparkles } from "lucide-react";

interface NavbarProps {
  hasRoadmap: boolean;
  onResetToHome: () => void;
}

export function Navbar({ hasRoadmap, onResetToHome }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#060B19]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onResetToHome}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20 transition-transform duration-200 group-hover:scale-105">
            <Compass className="h-5 w-5 text-white" />
            <Sparkles className="absolute -right-1 -top-1 h-3.5 w-3.5 text-violet-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-white sm:text-lg">
                CAREERNEXUS <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">AI</span>
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Your Career. Your Roadmap. Your Future.
            </p>
          </div>
        </button>

        {hasRoadmap && (
          <button
            type="button"
            onClick={onResetToHome}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:bg-slate-800 hover:text-white sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 text-blue-400" />
            <span>New Roadmap</span>
          </button>
        )}
      </div>
    </header>
  );
}
