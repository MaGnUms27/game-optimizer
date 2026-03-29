import type { FpsRange } from "@/lib/estimation/types";

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

/** Rounds a number for FPS display (integer, at least 1 when value > 0). */
export function roundFps(n: number): number {
  if (n <= 0) return 1;
  return Math.round(n);
}

/**
 * Builds a conservative min/max band around a center value.
 * Spreads widen slightly for 1% lows vs averages.
 */
export function toFpsRange(
  center: number,
  spreadLow: number,
  spreadHigh: number,
): FpsRange {
  const min = roundFps(center * (1 - spreadLow));
  const max = roundFps(center * (1 + spreadHigh));
  if (min > max) {
    return { min: max, max: min };
  }
  return { min, max };
}

/** Readable "min – max FPS" for UI. */
export function formatFpsRange(range: FpsRange): string {
  return `${range.min}–${range.max} FPS`;
}
