/**
 * Core domain types for Game Optimizer catalogs and the FPS calculator.
 * All FPS outputs are expressed as ranges, not single numbers.
 */

/** A selectable game title with a baseline used by the FPS calculation model. */
export type Game = {
  id: string;
  slug: string;
  /** Display name (title). */
  name: string;
  genre: string;
  /** Short marketing / context blurb for detail pages. */
  description: string;
  /**
   * Heuristic average FPS at 1080p + Balanced preset + nominal GPU/CPU scores of 100.
   * All other paths multiply from this anchor (not a measured benchmark).
   */
  baseAverageFps: number;
  /** Game engine or major tech stack when useful for context (desktop). */
  engine?: string;
  /**
   * Plain-language assumptions behind `baseAverageFps` (fictional normalized anchor, not a lab run).
   */
  baselineAssumptions: string;
  /** How the three presets roughly map to visual load in this title. */
  presetScalingNotes: string;
  /** Detail page: best settings ideas per preset (Competitive / Balanced / Quality). */
  bestSettings: {
    competitive: string[];
    balanced: string[];
    quality: string[];
  };
  /** Short, general optimization guidance (catalog / transparency). */
  optimizationNotes: string;
  /** Detail page: FPS optimization bullet list. */
  fpsOptimizationTips: string[];
  /** Detail-page bullets: common FPS problem → practical fix (player-facing). */
  fpsIssuesAndFixes: string[];
};

/** Graphics card option with a relative performance score (higher = faster). */
export type Gpu = {
  id: string;
  name: string;
  vendor: "NVIDIA" | "AMD" | "Intel";
  /** Product line for grouping (e.g. GeForce RTX 40 Series). */
  series: string;
  /** Relative performance vs a nominal score of 100 (mid-range reference). */
  performanceScore: number;
};

/** CPU option with a relative performance score. */
export type Cpu = {
  id: string;
  name: string;
  brand: "Intel" | "AMD";
  /** Generation / line for grouping (e.g. 13th Gen Core, Ryzen 5000). */
  series: string;
  /** Relative performance vs a nominal score of 100 (mid-range reference). */
  performanceScore: number;
};

/** Memory configuration; small modifier for very low vs comfortable capacity. */
export type RamOption = {
  id: string;
  label: string;
  /** Capacity in GB for display logic and light scaling. */
  capacityGb: number;
  /** Multiplier applied after GPU/CPU resolution (typically ~0.92–1.04). */
  performanceFactor: number;
};

/** Display resolution with heuristic FPS scaling vs 1080p at the same settings. */
export type ResolutionOption = {
  id: string;
  label: string;
  shortLabel: string;
  /** FPS multiplier vs 1080p (1.0 = baseline). Lower = fewer frames at this resolution. */
  fpsScale: number;
};

/** Quality preset: adjusts visual load vs the Balanced baseline. */
export type Preset = {
  id: string;
  name: string;
  /** Short copy for recommendations panel. */
  summary: string;
  /**
   * Multiplier on effective FPS vs Balanced at the same resolution.
   * Competitive > 1, Quality < 1.
   */
  fpsMultiplier: number;
};

/** Min/max FPS band shown in the UI. */
export type FpsRange = {
  min: number;
  max: number;
};

/** User selections passed to the FPS calculation model. */
export type CalculateInput = {
  gameId: string;
  gpuId: string;
  cpuId: string;
  ramId: string;
  resolutionId: string;
  presetId: string;
};

/** Structured result: ranges only, plus notes and transparency strings. */
export type CalculateResult = {
  averageFps: FpsRange;
  onePercentLowFps: FpsRange;
  performanceNotes: string[];
  recommendedSettingsSummary: string;
  /** Plain-language explanation of which factors moved the calculated bands. */
  transparencyFactors: string[];
};
