import type { CareerRoadmap, RoadmapRequest } from "../types/roadmap";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export async function generateCareerRoadmap(
  payload: RoadmapRequest
): Promise<CareerRoadmap> {
  const response = await fetch(`${API_BASE}/api/roadmap/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage =
      response.status >= 500
        ? `Backend server error (status ${response.status}). Make sure the FastAPI backend is running on http://127.0.0.1:8000.`
        : `Request failed with status ${response.status}`;
    try {
      const errorData = await response.json();
      if (typeof errorData?.detail === "string") {
        errorMessage = errorData.detail;
      } else if (Array.isArray(errorData?.detail)) {
        errorMessage = errorData.detail
          .map((item: { msg?: string }) => item.msg ?? "Invalid input")
          .join(", ");
      }
    } catch {
      // Keep fallback message
    }
    throw new Error(errorMessage);
  }

  return (await response.json()) as CareerRoadmap;
}
