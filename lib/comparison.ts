import type { CalculateInput, FpsRange } from "@/lib/estimation/types";

/** Midpoint of an FPS band (for percentage math). */
export function fpsBandMid(range: FpsRange): number {
  return (range.min + range.max) / 2;
}

/**
 * Difference band: alternative minus baseline (positive = alternative is faster).
 * Uses overlap math so the interval reflects uncertainty between the two ranges.
 */
export function deltaFpsRange(alt: FpsRange, base: FpsRange): FpsRange {
  return {
    min: Math.round(alt.min - base.max),
    max: Math.round(alt.max - base.min),
  };
}

/** Format signed delta band, e.g. "+4–+22 FPS" or "−15–+2 FPS". */
export function formatSignedDeltaRange(range: FpsRange): string {
  const fmt = (n: number) => (n > 0 ? `+${n}` : `${n}`);
  return `${fmt(range.min)}–${fmt(range.max)} FPS`;
}

/** Percent change from baseline midpoint to alternative midpoint (one number for display). */
export function percentChangeMidpoint(alt: FpsRange, base: FpsRange): number {
  const b = fpsBandMid(base);
  if (b <= 0) return 0;
  return ((fpsBandMid(alt) - b) / b) * 100;
}

export function formatPercentChange(pct: number): string {
  const rounded = Math.round(pct * 10) / 10;
  if (rounded === 0 || Math.abs(rounded) < 0.05) return "~0%";
  const sign = rounded > 0 ? "+" : "";
  return `${sign}${rounded}%`;
}

export function buildAltInput(base: CalculateInput, altGpuId: string, altCpuId: string): CalculateInput {
  return { ...base, gpuId: altGpuId, cpuId: altCpuId };
}

const SIGNIFICANT_PCT = 8;

/**
 * One-line recommendation for the "Upgrade impact" callout (calculator output only).
 */
export function comparisonImpactRecommendation(
  base: CalculateInput,
  alt: CalculateInput,
  avgDeltaMid: number,
  pctAvg: number,
): string {
  const gpuChanged = base.gpuId !== alt.gpuId;
  const cpuChanged = base.cpuId !== alt.cpuId;

  if (!gpuChanged && !cpuChanged) {
    return "Choose a different GPU or CPU in comparison hardware to see modeled upgrade impact.";
  }

  if (Math.abs(avgDeltaMid) < 1) {
    return "Modeled impact is minimal—try a larger tier step to separate the two builds in this model.";
  }

  const up = avgDeltaMid > 0;
  const big = Math.abs(pctAvg) >= SIGNIFICANT_PCT;

  if (gpuChanged && !cpuChanged) {
    if (up && big) return "GPU upgrade suggests significant modeled FPS gains with your current CPU.";
    if (up) return "GPU upgrade shows a modest modeled FPS lift.";
    if (big) return "This GPU models a meaningful FPS loss versus your current pick.";
    return "This GPU swap models lower average FPS—double-check before upgrading.";
  }

  if (cpuChanged && !gpuChanged) {
    if (up && big) return "CPU upgrade suggests significant gains when the game is CPU-limited.";
    if (up) return "CPU upgrade shows a modest modeled uplift with the same GPU.";
    if (big) return "This CPU models a noticeable FPS drop on average.";
    return "This CPU swap models slightly lower FPS—often a sidegrade for raw frames.";
  }

  if (up && big) {
    return "Changing both GPU and CPU models strong combined gains—real splits vary by scene.";
  }
  if (up) {
    return "Both parts change and model higher FPS—GPU- vs CPU-heavy moments will split the win.";
  }
  if (big) {
    return "This combo models a clear FPS regression versus your current setup.";
  }
  return "Both hardware picks differ but modeled FPS is close or slightly down—validate in-game.";
}

