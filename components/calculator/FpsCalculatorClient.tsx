"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cpus, games, gpus, presets, ramOptions, resolutions } from "@/data/index";
import { buildAltInput } from "@/lib/comparison";
import { calculatePerformance } from "@/lib/estimation/engine";
import { bottleneckHintLabel, upgradeSuggestionMessage } from "@/lib/estimation/explain";
import type { CalculateInput, CalculateResult } from "@/lib/estimation/types";
import {
  type CalculatorUrlQuery,
  calculatorInputMatchesUrl,
  mergeCalculatorSearchParams,
  mergeCalculatorUrlQuery,
  serializeCalculatorInput,
} from "@/lib/calculator-url-params";
import { buildResultCopySummary } from "@/lib/result-copy-summary";
import { Button } from "@/components/ui/Button";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { Card } from "@/components/ui/Card";
import { ComparisonPanel } from "./ComparisonPanel";
import { Disclaimer } from "./Disclaimer";
import { CalculationResults } from "./CalculationResults";
import { GroupedCpuFields } from "./GroupedCpuFields";
import { GroupedGpuFields } from "./GroupedGpuFields";
import { PresetToggleGroup } from "./PresetToggleGroup";
import { UpgradeSuggestion } from "./UpgradeSuggestion";

function toOptions<T extends { id: string; name?: string; label?: string }>(items: T[]): SelectOption[] {
  return items.map((item) => ({
    value: item.id,
    label: item.name ?? item.label ?? item.id,
  }));
}

const defaultInput: CalculateInput = {
  gameId: games[0]?.id ?? "",
  gpuId: gpus[0]?.id ?? "",
  cpuId: cpus[0]?.id ?? "",
  ramId: ramOptions.find((r) => r.capacityGb === 16)?.id ?? ramOptions[0]?.id ?? "",
  resolutionId: resolutions[0]?.id ?? "",
  presetId: presets.find((p) => p.id === "balanced")?.id ?? presets[0]?.id ?? "",
};

type Props = {
  initialQuery?: CalculatorUrlQuery;
};

export function FpsCalculatorClient({ initialQuery }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const qGame = initialQuery?.game;
  const qGpu = initialQuery?.gpu;
  const qCpu = initialQuery?.cpu;
  const qRam = initialQuery?.ram;
  const qRes = initialQuery?.res;
  const qPreset = initialQuery?.preset;

  const initialInput = useMemo(
    () =>
      mergeCalculatorUrlQuery(
        {
          game: qGame,
          gpu: qGpu,
          cpu: qCpu,
          ram: qRam,
          res: qRes,
          preset: qPreset,
        },
        defaultInput,
      ),
    [qGame, qGpu, qCpu, qRam, qRes, qPreset],
  );

  const [input, setInput] = useState<CalculateInput>(initialInput);
  const [result, setResult] = useState<CalculateResult | null>(() => calculatePerformance(initialInput));
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [altGpuId, setAltGpuId] = useState(initialInput.gpuId);
  const [altCpuId, setAltCpuId] = useState(initialInput.cpuId);
  const [copyToast, setCopyToast] = useState(false);
  const copyToastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const altInput = useMemo(() => buildAltInput(input, altGpuId, altCpuId), [input, altGpuId, altCpuId]);
  const altResult = useMemo(() => calculatePerformance(altInput), [altInput]);

  function patch<K extends keyof CalculateInput>(key: K, value: CalculateInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  useEffect(() => {
    setResult(calculatePerformance(input));
  }, [input]);

  useEffect(() => {
    if (calculatorInputMatchesUrl(input, searchParams)) return;
    const qs = serializeCalculatorInput(input);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [input, pathname, router, searchParams]);

  useEffect(() => {
    const fromUrl = mergeCalculatorSearchParams(searchParams, defaultInput);
    setInput((prev) =>
      serializeCalculatorInput(fromUrl) === serializeCalculatorInput(prev) ? prev : fromUrl,
    );
  }, [searchParams]);

  function resetAll() {
    setInput(defaultInput);
    setCompareEnabled(false);
    setAltGpuId(defaultInput.gpuId);
    setAltCpuId(defaultInput.cpuId);
  }

  const showComparePanel = compareEnabled && result && altResult;
  const hidePrimaryMetrics = Boolean(showComparePanel);

  const copySummary = useMemo(() => {
    if (!result) return null;
    const game = games.find((g) => g.id === input.gameId);
    const gpu = gpus.find((g) => g.id === input.gpuId);
    const cpu = cpus.find((c) => c.id === input.cpuId);
    const resolution = resolutions.find((r) => r.id === input.resolutionId);
    const preset = presets.find((p) => p.id === input.presetId);
    if (!game || !gpu || !cpu || !resolution || !preset) return null;
    return buildResultCopySummary(result, { game, gpu, cpu, resolution, preset });
  }, [input, result]);

  const bottleneckHint = useMemo(() => {
    const gpu = gpus.find((g) => g.id === input.gpuId);
    const cpu = cpus.find((c) => c.id === input.cpuId);
    const resolution = resolutions.find((r) => r.id === input.resolutionId);
    if (!gpu || !cpu || !resolution) return "Balanced" as const;
    return bottleneckHintLabel(gpu.performanceScore, cpu.performanceScore, resolution.fpsScale);
  }, [input.cpuId, input.gpuId, input.resolutionId]);

  const upgradeSuggestion = useMemo(
    () => upgradeSuggestionMessage(bottleneckHint),
    [bottleneckHint],
  );

  useEffect(() => {
    return () => {
      if (copyToastTimer.current) clearTimeout(copyToastTimer.current);
    };
  }, []);

  async function copyResultSummary() {
    if (!copySummary) return;
    try {
      await navigator.clipboard.writeText(copySummary);
      setCopyToast(true);
      if (copyToastTimer.current) clearTimeout(copyToastTimer.current);
      copyToastTimer.current = setTimeout(() => setCopyToast(false), 2200);
    } catch {
      /* ignore — clipboard may be denied */
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:gap-12">
      <Card className="border-white/10 bg-zinc-900/20 p-5 sm:p-6">
        <h2 className="text-base font-semibold text-zinc-100">Your build</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <SelectField
            id="game"
            label="Game"
            value={input.gameId}
            options={toOptions(games)}
            onChange={(v) => patch("gameId", v)}
          />
          <GroupedGpuFields
            gpus={gpus}
            gpuId={input.gpuId}
            onGpuIdChange={(id) => patch("gpuId", id)}
            idPrefix="base-gpu"
          />
          <GroupedCpuFields
            cpus={cpus}
            cpuId={input.cpuId}
            onCpuIdChange={(id) => patch("cpuId", id)}
            idPrefix="base-cpu"
          />
          <SelectField
            id="ram"
            label="RAM"
            value={input.ramId}
            options={toOptions(ramOptions)}
            onChange={(v) => patch("ramId", v)}
          />
          <SelectField
            id="resolution"
            label="Resolution"
            value={input.resolutionId}
            options={resolutions.map((r) => ({ value: r.id, label: r.label }))}
            onChange={(v) => patch("resolutionId", v)}
          />
          <PresetToggleGroup presets={presets} value={input.presetId} onChange={(id) => patch("presetId", id)} />

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-zinc-950/50 px-3 py-3 sm:col-span-2">
            <input
              type="checkbox"
              checked={compareEnabled}
              onChange={(e) => {
                const on = e.target.checked;
                if (on) {
                  setAltGpuId(input.gpuId);
                  setAltCpuId(input.cpuId);
                }
                setCompareEnabled(on);
              }}
              className="size-4 shrink-0 rounded border-white/20 bg-zinc-900 text-cyan-500"
            />
            <span className="text-sm text-zinc-300">Compare another GPU / CPU</span>
          </label>

          {compareEnabled ? (
            <div className="space-y-4 sm:col-span-2">
              <GroupedGpuFields
                gpus={gpus}
                gpuId={altGpuId}
                onGpuIdChange={setAltGpuId}
                idPrefix="alt-gpu"
                variant="comparison"
              />
              <GroupedCpuFields
                cpus={cpus}
                cpuId={altCpuId}
                onCpuIdChange={setAltCpuId}
                idPrefix="alt-cpu"
                variant="comparison"
              />
            </div>
          ) : null}
        </div>
        <div className="mt-5">
          <Button type="button" variant="secondary" onClick={resetAll}>
            Reset
          </Button>
        </div>
      </Card>

      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-zinc-100">Results</h2>
            <p className="mt-1 text-xs text-zinc-500">Ranges update as you change options.</p>
          </div>
          {copySummary ? (
            <button
              type="button"
              onClick={() => void copyResultSummary()}
              className="shrink-0 rounded-lg border border-white/12 bg-zinc-950/60 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/20 hover:bg-zinc-900/80 hover:text-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400/70"
            >
              Copy result
            </button>
          ) : null}
        </div>

        {result ? <UpgradeSuggestion message={upgradeSuggestion} /> : null}

        {showComparePanel ? <ComparisonPanel baseResult={result} altResult={altResult} /> : null}

        {result ? (
          <CalculationResults
            result={result}
            bottleneckHint={bottleneckHint}
            hidePrimaryMetrics={hidePrimaryMetrics}
          />
        ) : (
          <p className="text-sm text-zinc-500">Could not compute.</p>
        )}

        {result ? <Disclaimer /> : null}
      </div>

      {copyToast ? (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-cyan-400/25 bg-zinc-950/95 px-3 py-2 text-xs font-medium text-cyan-100 shadow-lg shadow-cyan-950/40 backdrop-blur-sm"
        >
          Copied to clipboard
        </div>
      ) : null}
    </div>
  );
}
