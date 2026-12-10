import { useEffect, useMemo, useState } from "react";
import { generateCareerRoadmap } from "./api/roadmap";
import { HeroSection } from "./components/HeroSection";
import { LoadingRoadmap } from "./components/LoadingRoadmap";
import { Navbar } from "./components/Navbar";
import { PersonalizationStep } from "./components/PersonalizationStep";
import { ResourcesAndPrep } from "./components/ResourcesAndPrep";
import { RoadmapOverview } from "./components/RoadmapOverview";
import { RoadmapTimeline } from "./components/RoadmapTimeline";
import type {
  CareerRoadmap,
  LearningPhase,
  RoadmapRequest,
} from "./types/roadmap";
import { clearSavedState, loadSavedState, saveState } from "./utils/storage";

type ViewStep = "home" | "personalize" | "loading" | "roadmap";

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);

  const [step, setStep] = useState<ViewStep>(() =>
    saved?.roadmap ? "roadmap" : "home"
  );
  const [careerGoal, setCareerGoal] = useState<string>(
    () => saved?.profile?.career_goal ?? saved?.roadmap?.career_goal ?? ""
  );
  const [profile, setProfile] = useState<RoadmapRequest | null>(
    () => saved?.profile ?? null
  );
  const [roadmap, setRoadmap] = useState<CareerRoadmap | null>(
    () => saved?.roadmap ?? null
  );
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(
    () => saved?.completedTaskIds ?? []
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (roadmap) {
      saveState(roadmap, profile, completedTaskIds);
    }
  }, [roadmap, profile, completedTaskIds]);

  const totalTasks = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.learning_phases.reduce(
      (sum, phase) => sum + phase.practical_tasks.length,
      0
    );
  }, [roadmap]);

  const handleHeroContinue = (goal: string) => {
    setCareerGoal(goal);
    setErrorMessage(null);
    setStep("personalize");
  };

  const handleGenerateRoadmap = async (payload: RoadmapRequest) => {
    setProfile(payload);
    setErrorMessage(null);
    setStep("loading");

    try {
      const generated = await generateCareerRoadmap(payload);
      setRoadmap(generated);
      setCompletedTaskIds([]);
      saveState(generated, payload, []);
      setStep("roadmap");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to generate roadmap. Please try again.";
      setErrorMessage(message);
      setStep("personalize");
    }
  };

  const handleToggleTask = (taskId: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handleTogglePhase = (phase: LearningPhase, markComplete: boolean) => {
    const phaseTaskIds = phase.practical_tasks.map((t) => t.id);
    setCompletedTaskIds((prev) => {
      if (markComplete) {
        const merged = new Set([...prev, ...phaseTaskIds]);
        return Array.from(merged);
      }
      return prev.filter((id) => !phaseTaskIds.includes(id));
    });
  };

  const handleResetProgress = () => {
    setCompletedTaskIds([]);
  };

  const handleResetToHome = () => {
    clearSavedState();
    setRoadmap(null);
    setCompletedTaskIds([]);
    setErrorMessage(null);
    setStep("home");
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-slate-100 flex flex-col">
      <Navbar hasRoadmap={step === "roadmap"} onResetToHome={handleResetToHome} />

      <main className="flex-1">
        {step === "home" && (
          <HeroSection
            initialGoal={careerGoal}
            onContinue={handleHeroContinue}
          />
        )}

        {step === "personalize" && (
          <PersonalizationStep
            careerGoal={careerGoal}
            initialProfile={profile}
            errorMessage={errorMessage}
            onBack={() => setStep("home")}
            onGenerate={handleGenerateRoadmap}
          />
        )}

        {step === "loading" && <LoadingRoadmap careerGoal={careerGoal} />}

        {step === "roadmap" && roadmap && (
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
            <RoadmapOverview
              roadmap={roadmap}
              profile={profile}
              totalTasks={totalTasks}
              completedCount={completedTaskIds.length}
              onResetProgress={handleResetProgress}
              onEditProfile={() => setStep("personalize")}
            />
            <RoadmapTimeline
              phases={roadmap.learning_phases}
              completedTaskIds={completedTaskIds}
              onToggleTask={handleToggleTask}
              onTogglePhase={handleTogglePhase}
            />
            <ResourcesAndPrep roadmap={roadmap} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/70 py-6 text-center text-xs text-slate-500">
        CAREERNEXUS AI — Your Career. Your Roadmap. Your Future.
      </footer>
    </div>
  );
}
