import {
  Award,
  BookMarked,
  ExternalLink,
  FolderKanban,
  Rocket,
} from "lucide-react";
import type { CareerRoadmap } from "../types/roadmap";

interface ResourcesAndPrepProps {
  roadmap: CareerRoadmap;
}

export function ResourcesAndPrep({ roadmap }: ResourcesAndPrepProps) {
  return (
    <div className="mt-12 space-y-10">
      {/* Portfolio Practical Projects */}
      {roadmap.practical_projects.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-white">
            <FolderKanban className="h-5 w-5 text-blue-400" />
            <span>Capstone Practical Projects</span>
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Build these portfolio projects to prove your skills to hiring managers.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {roadmap.practical_projects.map((project) => (
              <div
                key={project.title}
                className="glass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.skills_applied.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Learning Resources & Final Career Preparation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass-panel rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <BookMarked className="h-5 w-5 text-violet-400" />
            <span>Curated Learning Resources</span>
          </h2>
          <div className="mt-4 space-y-3">
            {roadmap.learning_resources.map((resource) => (
              <a
                key={resource.title}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-violet-500/40 hover:bg-slate-900/80"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[11px] font-semibold text-violet-300">
                        {resource.resource_type}
                      </span>
                      <span className="text-xs text-slate-400">
                        {resource.provider}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-white group-hover:text-violet-300">
                      {resource.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {resource.description}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-violet-300" />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Rocket className="h-5 w-5 text-emerald-400" />
            <span>Final Career Preparation Steps</span>
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Transition from learning to landing your target role.
          </p>
          <ol className="mt-4 space-y-3">
            {roadmap.final_career_preparation_steps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-300">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed text-slate-200">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-3.5 text-xs text-blue-200">
            <Award className="h-4 w-4 shrink-0 text-blue-400" />
            <span>
              Your milestone progress is saved automatically in your browser.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
