"use client";

import { useMemo } from "react";
import type { Gpu } from "@/lib/estimation/types";
import {
  gpuSeriesForVendor,
  gpuVendorsInCatalog,
  gpusInVendorSeries,
} from "@/lib/hardware-grouping";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";

type Props = {
  gpus: Gpu[];
  gpuId: string;
  onGpuIdChange: (id: string) => void;
  /** Prefix for field ids (avoid duplicates when two pickers are on the page). */
  idPrefix?: string;
  variant?: "primary" | "comparison";
};

export function GroupedGpuFields({
  gpus,
  gpuId,
  onGpuIdChange,
  idPrefix = "gpu",
  variant = "primary",
}: Props) {
  const current = useMemo(() => gpus.find((g) => g.id === gpuId) ?? gpus[0], [gpus, gpuId]);

  const vendors = useMemo(() => gpuVendorsInCatalog(gpus), [gpus]);
  const vendor = current?.vendor ?? vendors[0] ?? "NVIDIA";

  const seriesList = useMemo(() => gpuSeriesForVendor(gpus, vendor), [gpus, vendor]);
  const series = current && current.vendor === vendor ? current.series : seriesList[0] ?? "";

  const models = useMemo(
    () => (series ? gpusInVendorSeries(gpus, vendor, series) : []),
    [gpus, vendor, series],
  );

  const vendorOptions: SelectOption[] = vendors.map((v) => ({ value: v, label: v }));
  const seriesOptions: SelectOption[] = seriesList.map((s) => ({ value: s, label: s }));
  const modelOptions: SelectOption[] = models.map((g) => ({ value: g.id, label: g.name.replace(/^NVIDIA |^AMD |^Intel /, "") }));

  function onVendorChange(nextVendor: string) {
    const v = nextVendor as Gpu["vendor"];
    const nextSeries = gpuSeriesForVendor(gpus, v)[0];
    if (!nextSeries) return;
    const first = gpusInVendorSeries(gpus, v, nextSeries)[0];
    if (first) onGpuIdChange(first.id);
  }

  function onSeriesChange(nextSeries: string) {
    const first = gpusInVendorSeries(gpus, vendor, nextSeries)[0];
    if (first) onGpuIdChange(first.id);
  }

  const shell =
    variant === "comparison"
      ? "rounded-xl border border-zinc-600/25 bg-gradient-to-b from-zinc-500/[0.05] to-transparent p-4 sm:col-span-2"
      : "rounded-xl border border-cyan-500/15 bg-gradient-to-b from-cyan-500/[0.06] to-transparent p-4 sm:col-span-2";
  const titleClass =
    variant === "comparison"
      ? "text-xs font-medium uppercase tracking-wide text-zinc-400"
      : "text-xs font-medium uppercase tracking-wide text-cyan-400/90";
  const title = variant === "comparison" ? "Comparison GPU" : "Graphics card";

  return (
    <div className={shell}>
      <p className={titleClass}>{title}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <SelectField
          id={`${idPrefix}-brand`}
          label="Brand"
          value={vendor}
          options={vendorOptions}
          onChange={onVendorChange}
        />
        <SelectField
          id={`${idPrefix}-series`}
          label="Series"
          value={seriesList.includes(series) ? series : seriesList[0] ?? ""}
          options={seriesOptions}
          onChange={onSeriesChange}
          disabled={seriesOptions.length === 0}
        />
        <SelectField
          id={`${idPrefix}-model`}
          label="Model"
          value={models.some((g) => g.id === gpuId) ? gpuId : models[0]?.id ?? ""}
          options={modelOptions}
          onChange={onGpuIdChange}
          disabled={modelOptions.length === 0}
        />
      </div>
    </div>
  );
}
