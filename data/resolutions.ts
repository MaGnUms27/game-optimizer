import type { ResolutionOption } from "@/lib/estimation/types";

/**
 * Heuristic FPS scaling vs 1080p (same game, Balanced, same hardware scores).
 * Not pixel-accurate—tunable multipliers for a simple, explainable model.
 */
export const resolutions: ResolutionOption[] = [
  { id: "1080p", label: "1920 × 1080 (1080p)", shortLabel: "1080p", fpsScale: 1.0 },
  { id: "1440p", label: "2560 × 1440 (1440p)", shortLabel: "1440p", fpsScale: 0.75 },
  { id: "4k", label: "3840 × 2160 (4K)", shortLabel: "4K", fpsScale: 0.55 },
];
