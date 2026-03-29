import type { Preset } from "@/lib/estimation/types";

/**
 * FPS multipliers vs Balanced at the same resolution and hardware.
 * Heuristic only—Competitive eases load, Quality adds it.
 */
export const presets: Preset[] = [
  {
    id: "competitive",
    name: "Competitive",
    summary:
      "Lower visual load for higher FPS and clearer motion. Favor reduced effects, medium textures, and anti-aliasing tuned for clarity.",
    fpsMultiplier: 1.2,
  },
  {
    id: "balanced",
    name: "Balanced",
    summary:
      "A practical mix of fidelity and performance. Good default for single-player and casual multiplayer.",
    fpsMultiplier: 1.0,
  },
  {
    id: "quality",
    name: "Quality",
    summary:
      "Higher fidelity with heavier effects and textures. Expect lower FPS but richer image quality.",
    fpsMultiplier: 0.8,
  },
];
