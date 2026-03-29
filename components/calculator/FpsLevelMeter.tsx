import type { FpsRange } from "@/lib/estimation/types";
import type { FpsPerformanceLevelId } from "@/lib/fps-performance-level";
import { getAverageFpsPerformanceLevel } from "@/lib/fps-performance-level";

const fillByLevel: Record<FpsPerformanceLevelId, string> = {
  low: "bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_28px_-6px_rgba(244,63,94,0.45)]",
  playable:
    "bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_28px_-6px_rgba(245,158,11,0.4)]",
  smooth:
    "bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_28px_-6px_rgba(52,211,153,0.4)]",
  competitive:
    "bg-gradient-to-r from-cyan-600 to-cyan-300 shadow-[0_0_32px_-4px_rgba(34,211,238,0.5)]",
};

/** Heuristic 0–200+ FPS scale for the meter (midpoint of the band). */
const METER_CAP = 200;

type Props = {
  range: FpsRange;
};

export function FpsLevelMeter({ range }: Props) {
  const mid = (range.min + range.max) / 2;
  const pct = Math.min(100, Math.max(0, (mid / METER_CAP) * 100));
  const { id } = getAverageFpsPerformanceLevel(range);
  const widthPct = Math.max(mid > 0 ? 6 : 0, pct);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
          FPS level
        </span>
        <span className="text-[11px] tabular-nums text-zinc-500">
          Mid ~<span className="font-medium text-zinc-400">{Math.round(mid)}</span>
        </span>
      </div>
      <div
        className="relative h-3 overflow-hidden rounded-full bg-zinc-950/90 ring-1 ring-white/10"
        role="presentation"
        aria-hidden
      >
        <div
          className={`h-full rounded-full transition-[width] duration-700 ease-out ${fillByLevel[id]}`}
          style={{ width: `${widthPct}%` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-zinc-600">
        <span>0</span>
        <span>100</span>
        <span>200+</span>
      </div>
    </div>
  );
}
