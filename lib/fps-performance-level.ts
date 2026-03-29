import type { FpsRange } from "@/lib/estimation/types";

export type FpsPerformanceLevelId = "low" | "playable" | "smooth" | "competitive";

export type FpsPerformanceLevel = {
  id: FpsPerformanceLevelId;
  label: string;
};

/**
 * Maps average FPS band to a coarse experience tier using the band midpoint.
 * Thresholds are heuristic labels for the UI, not industry standards.
 */
export function getAverageFpsPerformanceLevel(range: FpsRange): FpsPerformanceLevel {
  const mid = (range.min + range.max) / 2;

  if (mid < 45) {
    return { id: "low", label: "Low" };
  }
  if (mid < 75) {
    return { id: "playable", label: "Playable" };
  }
  if (mid < 144) {
    return { id: "smooth", label: "Smooth" };
  }
  return { id: "competitive", label: "Competitive" };
}
