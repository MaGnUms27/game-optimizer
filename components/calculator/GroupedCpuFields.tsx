"use client";

import { useMemo } from "react";
import type { Cpu } from "@/lib/estimation/types";
import {
  cpuBrandsInCatalog,
  cpuSeriesForBrand,
  cpusInBrandSeries,
} from "@/lib/hardware-grouping";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";

type Props = {
  cpus: Cpu[];
  cpuId: string;
  onCpuIdChange: (id: string) => void;
  idPrefix?: string;
  variant?: "primary" | "comparison";
};

export function GroupedCpuFields({
  cpus,
  cpuId,
  onCpuIdChange,
  idPrefix = "cpu",
  variant = "primary",
}: Props) {
  const current = useMemo(() => cpus.find((c) => c.id === cpuId) ?? cpus[0], [cpus, cpuId]);

  const brands = useMemo(() => cpuBrandsInCatalog(cpus), [cpus]);
  const brand = current?.brand ?? brands[0] ?? "Intel";

  const seriesList = useMemo(() => cpuSeriesForBrand(cpus, brand), [cpus, brand]);
  const series = current && current.brand === brand ? current.series : seriesList[0] ?? "";

  const models = useMemo(
    () => (series ? cpusInBrandSeries(cpus, brand, series) : []),
    [cpus, brand, series],
  );

  const brandOptions: SelectOption[] = brands.map((b) => ({ value: b, label: b }));
  const seriesOptions: SelectOption[] = seriesList.map((s) => ({ value: s, label: s }));
  const modelOptions: SelectOption[] = models.map((c) => ({
    value: c.id,
    label: c.name.replace(/^Intel |^AMD /, ""),
  }));

  function onBrandChange(nextBrand: string) {
    const b = nextBrand as Cpu["brand"];
    const nextSeries = cpuSeriesForBrand(cpus, b)[0];
    if (!nextSeries) return;
    const first = cpusInBrandSeries(cpus, b, nextSeries)[0];
    if (first) onCpuIdChange(first.id);
  }

  function onSeriesChange(nextSeries: string) {
    const first = cpusInBrandSeries(cpus, brand, nextSeries)[0];
    if (first) onCpuIdChange(first.id);
  }

  const shell =
    variant === "comparison"
      ? "rounded-xl border border-zinc-600/25 bg-gradient-to-b from-zinc-500/[0.05] to-transparent p-4 sm:col-span-2"
      : "rounded-xl border border-violet-500/15 bg-gradient-to-b from-violet-500/[0.06] to-transparent p-4 sm:col-span-2";
  const titleClass =
    variant === "comparison"
      ? "text-xs font-medium uppercase tracking-wide text-zinc-400"
      : "text-xs font-medium uppercase tracking-wide text-violet-300/90";
  const title = variant === "comparison" ? "Comparison CPU" : "Processor (CPU)";

  return (
    <div className={shell}>
      <p className={titleClass}>{title}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <SelectField
          id={`${idPrefix}-brand`}
          label="Brand"
          value={brand}
          options={brandOptions}
          onChange={onBrandChange}
        />
        <SelectField
          id={`${idPrefix}-series`}
          label="Generation / series"
          value={seriesList.includes(series) ? series : seriesList[0] ?? ""}
          options={seriesOptions}
          onChange={onSeriesChange}
          disabled={seriesOptions.length === 0}
        />
        <SelectField
          id={`${idPrefix}-model`}
          label="Model"
          value={models.some((c) => c.id === cpuId) ? cpuId : models[0]?.id ?? ""}
          options={modelOptions}
          onChange={onCpuIdChange}
          disabled={modelOptions.length === 0}
        />
      </div>
    </div>
  );
}
