import type { FpsRange } from "@/lib/estimation/types";
import type { FpsPerformanceLevelId } from "@/lib/fps-performance-level";
import { getAverageFpsPerformanceLevel } from "@/lib/fps-performance-level";

const levelStyles: Record<FpsPerformanceLevelId, string> = {
  low: "bg-rose-500/20 text-rose-100 ring-2 ring-rose-400/40 shadow-[0_0_28px_-6px_rgba(244,63,94,0.5)]",
  playable:
    "bg-amber-500/20 text-amber-100 ring-2 ring-amber-400/40 shadow-[0_0_28px_-6px_rgba(245,158,11,0.45)]",
  smooth:
    "bg-emerald-500/20 text-emerald-100 ring-2 ring-emerald-400/40 shadow-[0_0_28px_-6px_rgba(52,211,153,0.45)]",
  competitive:
    "bg-cyan-500/25 text-cyan-50 ring-2 ring-cyan-400/50 shadow-[0_0_36px_-4px_rgba(34,211,238,0.55)]",
};

type Props = {
  averageFps: FpsRange;
  /** `lg` for primary results; `sm` for comparison snapshots. */
  size?: "lg" | "md" | "sm";
};

export function FpsPerformanceBadge({ averageFps, size = "md" }: Props) {
  const { id, label } = getAverageFpsPerformanceLevel(averageFps);
  const sizeClass =
    size === "sm"
      ? "px-2 py-0.5 text-[11px] font-semibold tracking-wide rounded-lg"
      : size === "lg"
        ? "px-5 py-2.5 text-sm font-bold tracking-wide rounded-2xl sm:px-6 sm:py-3 sm:text-base"
        : "px-2.5 py-1 text-xs font-semibold tracking-wide rounded-lg";

  return (
    <span
      className={`inline-flex shrink-0 items-center ${sizeClass} ${levelStyles[id]}`}
      title="Heuristic level from average FPS midpoint"
    >
      {label}
    </span>
  );
}
