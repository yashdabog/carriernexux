import type { CareerRoadmap, RoadmapRequest, SavedProgressState } from "../types/roadmap";

const STORAGE_KEY = "careernexus_ai_progress_v1";

export function loadSavedState(): SavedProgressState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedProgressState;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      roadmap: parsed.roadmap ?? null,
      profile: parsed.profile ?? null,
      completedTaskIds: Array.isArray(parsed.completedTaskIds)
        ? parsed.completedTaskIds
        : [],
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveState(
  roadmap: CareerRoadmap | null,
  profile: RoadmapRequest | null,
  completedTaskIds: string[]
): void {
  try {
    const payload: SavedProgressState = {
      roadmap,
      profile,
      completedTaskIds,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSavedState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
