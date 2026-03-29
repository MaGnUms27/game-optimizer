import type { Game } from "@/lib/estimation/types";

/** Split catalog `presetScalingNotes` when it follows Competitive; Balanced; Quality. */
export function splitPresetRecommendations(
  notes: string,
): { competitive: string; balanced: string; quality: string } | null {
  const parts = notes
    .split(/;\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 3) return null;

  const strip = (s: string, label: string) =>
    s.replace(new RegExp(`^${label}\\s+`, "i"), "").trim() || s;

  return {
    competitive: strip(parts[0], "Competitive"),
    balanced: strip(parts[1], "Balanced"),
    quality: strip(parts[2], "Quality"),
  };
}

/** Turn optimization copy into short bullets (sentence-based). */
export function optimizationTipsFromNotes(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

/** Prefer structured tips; fall back to parsing `optimizationNotes` if empty. */
export function optimizationTipsForGame(game: Game): string[] {
  if (game.fpsOptimizationTips.length > 0) return game.fpsOptimizationTips;
  return optimizationTipsFromNotes(game.optimizationNotes);
}
