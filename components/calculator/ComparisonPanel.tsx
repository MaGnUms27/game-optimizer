"use client";

import type { CalculateResult } from "@/lib/estimation/types";
import { formatPercentChange, percentChangeMidpoint } from "@/lib/comparison";
import { formatFpsRange } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { FpsPerformanceBadge } from "./FpsPerformanceBadge";

type Props = {
  baseResult: CalculateResult;
  altResult: CalculateResult;
};

function Snapshot({
  title,
  result,
  accent,
}: {
  title: string;
  result: CalculateResult;
  accent: "cyan" | "amber";
}) {
  const border = accent === "cyan" ? "border-l-cyan-500/45" : "border-l-amber-500/45";
  const avgC = accent === "cyan" ? "text-cyan-300" : "text-amber-200";
  const lowC = accent === "cyan" ? "text-violet-300" : "text-orange-200/90";

  return (
    <Card className={`border border-white/10 ${border} border-l-2 bg-zinc-900/25 p-4`}>
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{title}</h3>
      <div className="mt-3 space-y-2.5">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-zinc-600">Average FPS</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <span className={`text-lg font-bold tabular-nums ${avgC}`}>{formatFpsRange(result.averageFps)}</span>
            <FpsPerformanceBadge averageFps={result.averageFps} size="sm" />
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wide text-zinc-600">1% low</p>
          <p className={`text-base font-semibold tabular-nums ${lowC}`}>{formatFpsRange(result.onePercentLowFps)}</p>
        </div>
      </div>
    </Card>
  );
}

export function ComparisonPanel({ baseResult, altResult }: Props) {
  const pctAvg = percentChangeMidpoint(altResult.averageFps, baseResult.averageFps);
  const gain = pctAvg > 0.5;
  const loss = pctAvg < -0.5;
  const bandClass = gain
    ? "border-emerald-500/30 bg-emerald-500/[0.06]"
    : loss
      ? "border-rose-500/30 bg-rose-500/[0.06]"
      : "border-white/10 bg-zinc-900/20";
  const pctClass = gain ? "text-emerald-300" : loss ? "text-rose-300" : "text-zinc-200";

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Snapshot title="Current setup" result={baseResult} accent="cyan" />
        <Snapshot title="Alternative setup" result={altResult} accent="amber" />
      </div>
      <div className={`rounded-lg border px-3 py-3 text-center ${bandClass}`}>
        <p className="text-[10px] uppercase tracking-wide text-zinc-500">Avg FPS change</p>
        <p className={`mt-0.5 text-2xl font-bold tabular-nums ${pctClass}`}>{formatPercentChange(pctAvg)}</p>
      </div>
    </div>
  );
}
