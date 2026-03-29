import type { BottleneckHintLabel } from "@/lib/estimation/explain";
import type { CalculateResult, FpsRange } from "@/lib/estimation/types";
import { Card } from "@/components/ui/Card";
import { FpsLevelMeter } from "./FpsLevelMeter";
import { FpsPerformanceBadge } from "./FpsPerformanceBadge";

type Props = {
  result: CalculateResult;
  bottleneckHint: BottleneckHintLabel;
  /** When true, hide entirely (comparison mode shows FPS in the panel instead). */
  hidePrimaryMetrics?: boolean;
};

function FpsRangeHighlight({ range, variant }: { range: FpsRange; variant: "average" | "low" }) {
  const isAvg = variant === "average";
  const numClass = isAvg
    ? "text-cyan-100 drop-shadow-[0_0_40px_rgba(34,211,238,0.22)]"
    : "text-violet-100 drop-shadow-[0_0_36px_rgba(167,139,250,0.2)]";
  const dashClass = isAvg ? "text-cyan-500/50" : "text-violet-500/50";
  const suffixClass = isAvg ? "text-cyan-400/80" : "text-violet-400/80";

  return (
    <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0">
      <span
        className={`text-4xl font-bold tracking-tight tabular-nums sm:text-5xl lg:text-[3.25rem] ${numClass}`}
      >
        {range.min}
      </span>
      <span className={`select-none text-2xl font-light sm:text-3xl ${dashClass}`} aria-hidden>
        –
      </span>
      <span
        className={`text-4xl font-bold tracking-tight tabular-nums sm:text-5xl lg:text-[3.25rem] ${numClass}`}
      >
        {range.max}
      </span>
      <span
        className={`ml-2 text-base font-semibold uppercase tracking-wider sm:text-lg ${suffixClass}`}
      >
        FPS
      </span>
    </div>
  );
}

export function CalculationResults({ result, bottleneckHint, hidePrimaryMetrics = false }: Props) {
  if (hidePrimaryMetrics) return null;

  return (
    <Card className="border-white/10 bg-gradient-to-b from-zinc-900/50 to-zinc-950/40 p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] sm:p-9">
      <p className="mb-8 border-b border-white/10 pb-5 text-xs leading-relaxed text-zinc-500">
        <span className="font-semibold text-zinc-300">{bottleneckHint}</span>
        <span className="text-zinc-600"> — catalog scores vs resolution (heuristic).</span>
      </p>

      <div className="space-y-10">
        <section aria-labelledby="avg-fps-label">
          <p
            id="avg-fps-label"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
          >
            Average FPS
          </p>
          <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <FpsRangeHighlight range={result.averageFps} variant="average" />
            <FpsPerformanceBadge averageFps={result.averageFps} size="lg" />
          </div>
          <div className="mt-8 max-w-xl">
            <FpsLevelMeter range={result.averageFps} />
          </div>
        </section>

        <section
          className="border-t border-white/10 pt-10"
          aria-labelledby="low-fps-label"
        >
          <p
            id="low-fps-label"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
          >
            1% low FPS
          </p>
          <div className="mt-6">
            <FpsRangeHighlight range={result.onePercentLowFps} variant="low" />
          </div>
        </section>
      </div>
    </Card>
  );
}
