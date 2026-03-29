import type {
  Cpu,
  CalculateResult,
  Game,
  Gpu,
  Preset,
  ResolutionOption,
} from "@/lib/estimation/types";
import { formatFpsRange } from "@/lib/utils";

type Lookup = {
  game: Game;
  gpu: Gpu;
  cpu: Cpu;
  resolution: ResolutionOption;
  preset: Preset;
};

/** One-line summary for sharing / clipboard (matches on-screen ranges). */
export function buildResultCopySummary(result: CalculateResult, ctx: Lookup): string {
  const avg = formatFpsRange(result.averageFps);
  const low = `${result.onePercentLowFps.min}–${result.onePercentLowFps.max}`;
  return `${ctx.game.name} | ${ctx.gpu.name} + ${ctx.cpu.name} @${ctx.resolution.shortLabel} ${ctx.preset.name} → ${avg} (1% low: ${low})`;
}
