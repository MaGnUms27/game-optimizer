import type { Cpu, Game, Gpu, Preset, RamOption, ResolutionOption } from "./types";

/**
 * Plain-language transparency lines: what inputs did and how the model treats them.
 * This is not a benchmark; it mirrors the heuristic rules in the engine.
 */

export function describeBottleneck(gpu: Gpu, cpu: Cpu): string {
  const g = gpu.performanceScore;
  const c = cpu.performanceScore;
  if (Math.abs(g - c) < 8) {
    return `GPU and CPU scores are close (${g} vs ${c}), so neither side dominates strongly in this simplified model.`;
  }
  if (g < c) {
    return `The calculation leans on the lower GPU score (${g}) vs CPU (${c}), so upgrades to graphics power would likely help more.`;
  }
  return `The calculation leans on the lower CPU score (${c}) vs GPU (${g}), so CPU-bound scenarios may cap frame rate more than raw GPU headroom suggests.`;
}

export function describeResolution(resolution: ResolutionOption): string {
  return `Resolution applies FPS scale ×${resolution.fpsScale.toFixed(2)} vs 1080p (1080p=1.0, 1440p=0.75, 4K=0.55 in this catalog).`;
}

export function describePreset(preset: Preset): string {
  return `Preset "${preset.name}" applies an FPS multiplier of ${preset.fpsMultiplier.toFixed(2)}× vs Balanced in this model.`;
}

export function describeRam(ram: RamOption): string {
  return `RAM applies a light system factor of ${ram.performanceFactor.toFixed(2)}× (capacity and headroom heuristic).`;
}

export function describeGameBaseline(game: Game): string {
  return `Baseline for "${game.name}" is ${game.baseAverageFps} FPS at 1080p + Balanced with nominal 100/100 GPU/CPU catalog scores—all other settings multiply from that heuristic anchor.`;
}

export type BottleneckHintLabel = "CPU-bound" | "GPU-bound" | "Balanced";

/**
 * One-word-style hint for UI: catalog scores when they diverge; at similar scores,
 * resolution nudges toward pixel load (4K → GPU) vs driver/CPU limits (1080p → CPU).
 */
export function bottleneckHintLabel(
  gpuScore: number,
  cpuScore: number,
  resolutionFpsScale: number,
): BottleneckHintLabel {
  const g = gpuScore;
  const c = cpuScore;
  const denom = Math.max(g, c, 1);
  const relDiff = Math.abs(g - c) / denom;
  const close = relDiff < 0.11;

  if (!close) {
    return g < c ? "GPU-bound" : "CPU-bound";
  }

  if (resolutionFpsScale <= 0.58) {
    return "GPU-bound";
  }
  if (resolutionFpsScale >= 0.95) {
    return "CPU-bound";
  }
  return "Balanced";
}

/** Short upgrade tip aligned with `bottleneckHintLabel` (same inputs → same hint). */
export function upgradeSuggestionMessage(hint: BottleneckHintLabel): string {
  switch (hint) {
    case "GPU-bound":
      return "Upgrading GPU would give the biggest FPS improvement.";
    case "CPU-bound":
      return "Upgrading CPU would give the biggest FPS improvement.";
    default:
      return "GPU and CPU are closely matched—either upgrade can help.";
  }
}
