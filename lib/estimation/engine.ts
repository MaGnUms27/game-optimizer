import {
  getCpuById,
  getGameById,
  getGpuById,
  getPresetById,
  getRamById,
  getResolutionById,
} from "@/data/index";
import { clamp, roundFps, toFpsRange } from "@/lib/utils";
import type { CalculateInput, CalculateResult, Cpu, FpsRange, Gpu } from "./types";
import { describeBottleneck } from "./explain";

/** Reference GPU/CPU score in catalog = “mid-tier” for the baseline FPS anchor. */
const REFERENCE_SCORE = 100;

/** Global floor for displayed average FPS (heuristic guardrail). */
const AVG_FPS_FLOOR = 30;
/** Global ceiling for displayed average FPS. */
const AVG_FPS_CEIL = 400;
/**
 * How much of (resolution × preset) deviation from 1.0 is kept — lowers wild swings
 * when jumping presets or resolution (heuristic smoothing).
 */
const SETTINGS_MULTIPLIER_DAMPING = 0.62;
/** Minimum plausible 1% low band edge (sanity floor). */
const ONE_PERCENT_FLOOR = 15;

function dampenSettingsMultiplier(resolutionScale: number, presetScale: number): number {
  const raw = resolutionScale * presetScale;
  return 1 + (raw - 1) * SETTINGS_MULTIPLIER_DAMPING;
}

/** Per-game average cap from baseline anchor (keeps highs believable without a flat 400 for every title). */
function averageFpsCeilingForGame(baseAverageFps: number): number {
  return clamp(Math.round(baseAverageFps * 2.2), 100, AVG_FPS_CEIL);
}

function clampAverageFpsRange(range: FpsRange, lo: number, hi: number): FpsRange {
  let min = clamp(range.min, lo, hi);
  let max = clamp(range.max, lo, hi);
  if (min <= max) {
    return { min, max };
  }
  const mid = clamp(roundFps((range.min + range.max) / 2), lo, hi);
  const spread = Math.max(1, roundFps((range.max - range.min) / 2));
  min = clamp(mid - spread, lo, hi);
  max = clamp(mid + spread, lo, hi);
  if (min > max) {
    return { min: max, max: min };
  }
  return { min, max };
}

/** Keep the entire 1% band strictly under the average band (at least 1 FPS gap). */
function enforceOnePercentBelowAverage(low: FpsRange, avg: FpsRange): FpsRange {
  const ceiling = avg.min - 1;
  let max = Math.min(low.max, ceiling);
  let min = Math.min(low.min, max);
  min = clamp(min, ONE_PERCENT_FLOOR, max);
  if (min > max) {
    min = max;
  }
  return { min, max };
}

/**
 * Heuristic FPS model (no external benchmarks):
 *
 * 1) Each game defines `baseAverageFps` at 1080p, Balanced, with GPU=100 and CPU=100.
 * 2) GPU and CPU each contribute as score/100; the weaker part limits throughput
 *    (CPU bottleneck when CPU < GPU, GPU bottleneck when GPU < CPU — symmetric min()).
 * 3) Resolution multiplies FPS: 1080p 1.0, 1440p 0.75, 4K 0.55.
 * 4) Preset multiplies FPS: Competitive 1.2, Balanced 1.0, Quality 0.8.
 * 5) Light RAM hygiene factor (catalog).
 * 6) Midpoint is expanded into a min–max band (uncertainty), never a single guaranteed FPS.
 */
export function calculatePerformance(input: CalculateInput): CalculateResult | null {
  const game = getGameById(input.gameId);
  const gpu = getGpuById(input.gpuId);
  const cpu = getCpuById(input.cpuId);
  const ram = getRamById(input.ramId);
  const resolution = getResolutionById(input.resolutionId);
  const preset = getPresetById(input.presetId);

  if (!game || !gpu || !cpu || !ram || !resolution || !preset) {
    return null;
  }

  const gpuNorm = gpu.performanceScore / REFERENCE_SCORE;
  const cpuNorm = cpu.performanceScore / REFERENCE_SCORE;
  const bottleneckFactor = Math.min(gpuNorm, cpuNorm);

  const resolutionScale = resolution.fpsScale;
  const presetScale = preset.fpsMultiplier;
  const ramScale = ram.performanceFactor;
  const rawSettingsMultiplier = resolutionScale * presetScale;
  const settingsMultiplier = dampenSettingsMultiplier(resolutionScale, presetScale);

  const center =
    game.baseAverageFps * bottleneckFactor * settingsMultiplier * ramScale;

  const avgCeil = averageFpsCeilingForGame(game.baseAverageFps);
  const safeCenter = clamp(center, AVG_FPS_FLOOR, avgCeil);

  const averageFps = clampAverageFpsRange(
    toFpsRange(safeCenter, 0.11, 0.1),
    AVG_FPS_FLOOR,
    Math.min(avgCeil, AVG_FPS_CEIL),
  );
  const onePercentCenter = safeCenter * 0.68;
  const onePercentLowFps = enforceOnePercentBelowAverage(
    toFpsRange(onePercentCenter, 0.17, 0.15),
    averageFps,
  );

  const performanceNotes = buildPerformanceNotes(
    game,
    gpu,
    cpu,
    ram,
    resolution,
    preset,
    bottleneckFactor,
    gpuNorm,
    cpuNorm,
  );

  const transparencyFactors = buildTransparencySteps({
    gameName: game.name,
    baseFps: game.baseAverageFps,
    gpuScore: gpu.performanceScore,
    cpuScore: cpu.performanceScore,
    gpuNorm,
    cpuNorm,
    bottleneckFactor,
    resolutionLabel: resolution.shortLabel,
    resolutionScale,
    presetName: preset.name,
    presetScale,
    rawSettingsMultiplier,
    settingsMultiplier,
    ramScale,
    safeCenter,
    avgCeil,
    gpu,
    cpu,
  });

  return {
    averageFps,
    onePercentLowFps,
    performanceNotes,
    recommendedSettingsSummary: preset.summary,
    transparencyFactors,
  };
}

function buildTransparencySteps(args: {
  gameName: string;
  baseFps: number;
  gpuScore: number;
  cpuScore: number;
  gpuNorm: number;
  cpuNorm: number;
  bottleneckFactor: number;
  resolutionLabel: string;
  resolutionScale: number;
  presetName: string;
  presetScale: number;
  rawSettingsMultiplier: number;
  settingsMultiplier: number;
  ramScale: number;
  safeCenter: number;
  avgCeil: number;
  gpu: Gpu;
  cpu: Cpu;
}): string[] {
  const {
    gameName,
    baseFps,
    gpuScore,
    cpuScore,
    gpuNorm,
    cpuNorm,
    bottleneckFactor,
    resolutionLabel,
    resolutionScale,
    presetName,
    presetScale,
    rawSettingsMultiplier,
    settingsMultiplier,
    ramScale,
    safeCenter,
    avgCeil,
    gpu,
    cpu,
  } = args;

  const weaker =
    gpuScore < cpuScore ? "GPU" : cpuScore < gpuScore ? "CPU" : "balanced tie (same score)";

  return [
    `① Baseline — "${gameName}": ${baseFps} FPS at 1080p, Balanced, with catalog scores ${REFERENCE_SCORE}/${REFERENCE_SCORE} GPU/CPU (heuristic anchor).`,
    `② GPU × CPU — scores ${gpuScore} and ${cpuScore} → ×${gpuNorm.toFixed(3)} and ×${cpuNorm.toFixed(3)} vs reference. Bottleneck factor ×${bottleneckFactor.toFixed(3)} = min (both); the lower score caps FPS first (${weaker}).`,
    `③ Resolution — ${resolutionLabel}: ×${resolutionScale.toFixed(2)} FPS vs 1080p (1080p=1.0, 1440p=0.75, 4K=0.55 in this model).`,
    `④ Preset — "${presetName}": ×${presetScale.toFixed(2)} vs Balanced (Competitive=1.2, Balanced=1.0, Quality=0.8).`,
    `⑤ Settings combine — raw resolution×preset ×${rawSettingsMultiplier.toFixed(3)} → damped ×${settingsMultiplier.toFixed(3)} (reduces extreme jumps when switching quality or resolution).`,
    `⑥ RAM — light capacity/headroom tweak ×${ramScale.toFixed(2)}.`,
    `⑦ Midpoint after guards ≈ ${roundFps(safeCenter)} FPS (clamped to about ${AVG_FPS_FLOOR}–${avgCeil} for this title, then banded; 1% low forced below the average band).`,
    describeBottleneck(gpu, cpu),
  ];
}

function buildPerformanceNotes(
  game: { name: string; genre: string },
  gpu: { name: string; performanceScore: number },
  cpu: { name: string; performanceScore: number },
  ram: { capacityGb: number; label: string },
  resolution: { shortLabel: string },
  preset: { name: string },
  bottleneckFactor: number,
  gpuNorm: number,
  cpuNorm: number,
): string[] {
  const notes: string[] = [];

  notes.push(
    `${game.name} (${game.genre}): bands come from a simple multiplicative model, not a lab benchmark.`,
  );

  if (bottleneckFactor < 0.92) {
    notes.push(
      "Hardware headroom looks tight in this model—expect more variance with drivers, background apps, and patches.",
    );
  } else if (bottleneckFactor > 1.12) {
    notes.push(
      "Scores sit above the reference; you may hit engine or display limits before the model runs out of headroom.",
    );
  }

  if (gpuNorm < cpuNorm - 0.12) {
    notes.push(
      "GPU is the lower score vs CPU—raising resolution or quality will usually cost more FPS first.",
    );
  } else if (cpuNorm < gpuNorm - 0.12) {
    notes.push(
      "CPU is the lower score vs GPU—crowded simulation and draw submission can cap FPS even if the GPU has spare headroom.",
    );
  } else {
    notes.push("GPU and CPU scores are fairly matched for this model—bottlenecks can still swing by scene.");
  }

  if (ram.capacityGb <= 8) {
    notes.push(
      `${ram.label} can be workable but may increase stutter in memory-heavy titles; 16 GB is a common comfort target on PC.`,
    );
  }

  notes.push(
    `Preset "${preset.name}" at ${resolution.shortLabel}: tune shadows, effects, and AA in-game to land inside the band.`,
  );

  notes.push(`Configuration summarized: ${gpu.name} · ${cpu.name} · ${ram.label}.`);

  return notes;
}
