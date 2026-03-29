import type { Cpu, Gpu } from "@/lib/estimation/types";

const GPU_VENDOR_ORDER: Gpu["vendor"][] = ["NVIDIA", "AMD", "Intel"];

const CPU_BRAND_ORDER: Cpu["brand"][] = ["Intel", "AMD"];

export function gpuVendorsInCatalog(gpus: Gpu[]): Gpu["vendor"][] {
  const present = new Set(gpus.map((g) => g.vendor));
  return GPU_VENDOR_ORDER.filter((v) => present.has(v));
}

export function gpuSeriesForVendor(gpus: Gpu[], vendor: Gpu["vendor"]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const g of gpus) {
    if (g.vendor === vendor && !seen.has(g.series)) {
      seen.add(g.series);
      out.push(g.series);
    }
  }
  return out;
}

export function gpusInVendorSeries(gpus: Gpu[], vendor: Gpu["vendor"], series: string): Gpu[] {
  return gpus.filter((g) => g.vendor === vendor && g.series === series);
}

export function cpuBrandsInCatalog(cpus: Cpu[]): Cpu["brand"][] {
  const present = new Set(cpus.map((c) => c.brand));
  return CPU_BRAND_ORDER.filter((b) => present.has(b));
}

export function cpuSeriesForBrand(cpus: Cpu[], brand: Cpu["brand"]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const c of cpus) {
    if (c.brand === brand && !seen.has(c.series)) {
      seen.add(c.series);
      out.push(c.series);
    }
  }
  return out;
}

export function cpusInBrandSeries(cpus: Cpu[], brand: Cpu["brand"], series: string): Cpu[] {
  return cpus.filter((c) => c.brand === brand && c.series === series);
}
