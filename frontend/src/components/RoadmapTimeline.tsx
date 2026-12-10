import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  FolderGit2,
  ListChecks,
} from "lucide-react";
import type { LearningPhase } from "../types/roadmap";

interface RoadmapTimelineProps {
  phases: LearningPhase[];
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onTogglePhase: (phase: LearningPhase, markComplete: boolean) => void;
}

export function RoadmapTimeline({
  phases,
  completedTaskIds,
  onToggleTask,
  onTogglePhase,
}: RoadmapTimelineProps) {
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      phases.forEach((p, index) => {
        initial[p.id] = index === 0 || index === 1;
      });
      return initial;
    }
  );

  const toggleExpand = (phaseId: string) => {
    setExpandedPhases((prev) => ({ ...prev, [phaseId]: !prev[phaseId] }));
  };

  return (
    <section className="mt-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Interactive Learning Timeline
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Check off practical milestones or complete an entire phase as you progress.
          </p>
        </div>
      </div>

      <div className="relative space-y-6 pl-4 sm:pl-8">
        {/* Vertical timeline rail */}
        <div className="pointer-events-none absolute bottom-4 left-[19px] top-4 w-0.5 bg-gradient-to-b from-blue-500/70 via-violet-500/60 to-slate-800 sm:left-[35px]" />

        {phases.map((phase) => {
          const totalPhaseTasks = phase.practical_tasks.length;
          const donePhaseTasks = phase.practical_tasks.filter((t) =>
            completedTaskIds.includes(t.id)
          ).length;
          const isPhaseComplete =
            totalPhaseTasks > 0 && donePhaseTasks === totalPhaseTasks;
          const isExpanded = expandedPhases[phase.id] ?? true;

          return (
            <div key={phase.id} className="relative pl-8 sm:pl-10">
              {/* Timeline node */}
              <div
                className={`absolute left-0 top-6 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                  isPhaseComplete
                    ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/20"
                    : donePhaseTasks > 0
                    ? "border-blue-400 bg-blue-500/20 text-blue-200 shadow-lg shadow-blue-500/20"
                    : "border-slate-700 bg-[#0A1124] text-slate-300"
                }`}
              >
                {isPhaseComplete ? (
                  <Check className="h-4 w-4" />
                ) : (
                  phase.phase_number
                )}
              </div>

              <div
                className={`glass-panel rounded-2xl transition-all duration-200 ${
                  isPhaseComplete
                    ? "border-emerald-500/35"
                    : "hover:border-blue-500/30"
                }`}
              >
                {/* Phase Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-blue-500/15 px-2.5 py-0.5 text-xs font-semibold text-blue-300">
                        Phase {phase.phase_number}
                      </span>
                      <span className="rounded-md bg-slate-800/90 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                        {phase.duration}
                      </span>
                      <span className="text-xs text-slate-400">
                        {donePhaseTasks}/{totalPhaseTasks} milestones done
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                      {phase.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      {phase.milestone_summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50">
                      <input
                        type="checkbox"
                        checked={isPhaseComplete}
                        onChange={() => onTogglePhase(phase, !isPhaseComplete)}
                        className="h-4 w-4 rounded border-slate-600 bg-slate-800 accent-violet-500"
                      />
                      <span>Phase Done</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => toggleExpand(phase.id)}
                      aria-label={isExpanded ? "Collapse phase" : "Expand phase"}
                      className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-2 text-slate-300 transition hover:border-slate-600 hover:text-white"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phase Body */}
                {isExpanded && (
                  <div className="space-y-6 border-t border-slate-800/80 p-5 sm:p-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Topics to learn */}
                      <div>
                        <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Topics to Learn</span>
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {phase.topics_to_learn.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-sm text-slate-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies to master */}
                      <div>
                        <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                          <Code2 className="h-3.5 w-3.5" />
                          <span>Technologies to Master</span>
                        </h4>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {phase.technologies_to_master.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Practical Tasks (Checkboxes) */}
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        <ListChecks className="h-3.5 w-3.5" />
                        <span>Practical Tasks & Milestones</span>
                      </h4>
                      <div className="mt-3 space-y-2.5">
                        {phase.practical_tasks.map((task) => {
                          const checked = completedTaskIds.includes(task.id);
                          return (
                            <label
                              key={task.id}
                              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                                checked
                                  ? "border-emerald-500/35 bg-emerald-500/10"
                                  : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleTask(task.id)}
                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-600 bg-slate-800 accent-emerald-500"
                              />
                              <div className="min-w-0">
                                <div
                                  className={`text-sm font-semibold ${
                                    checked
                                      ? "text-emerald-200 line-through decoration-emerald-400/60"
                                      : "text-white"
                                  }`}
                                >
                                  {task.title}
                                </div>
                                <div className="mt-0.5 text-xs leading-relaxed text-slate-400">
                                  {task.description}
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Project Suggestions */}
                    {phase.project_suggestions.length > 0 && (
                      <div>
                        <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>Phase Project Suggestions</span>
                        </h4>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {phase.project_suggestions.map((proj) => (
                            <div
                              key={proj.title}
                              className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3.5"
                            >
                              <div className="text-sm font-semibold text-white">
                                {proj.title}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                {proj.description}
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {proj.skills_applied.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-md bg-slate-900/80 px-2 py-0.5 text-[11px] text-indigo-200"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
