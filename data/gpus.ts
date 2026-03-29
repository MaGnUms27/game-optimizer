import type { Gpu } from "@/lib/estimation/types";

/**
 * Desktop discrete GPUs only (tower / typical PC builds). No laptop (Max-Q, Mobile) parts.
 * Organized by vendor → series → model. `performanceScore` is a unitless gaming-weighted index vs nominal 100.
 */

type GpuCore = Omit<Gpu, "vendor" | "series">;

function nvidia(series: string, rows: GpuCore[]): Gpu[] {
  return rows.map((r) => ({ ...r, vendor: "NVIDIA" as const, series }));
}

function amd(series: string, rows: GpuCore[]): Gpu[] {
  return rows.map((r) => ({ ...r, vendor: "AMD" as const, series }));
}

function intel(series: string, rows: GpuCore[]): Gpu[] {
  return rows.map((r) => ({ ...r, vendor: "Intel" as const, series }));
}

/* ─── NVIDIA — GeForce RTX 20 Series (Turing) — desktop ─── */
const nvidiaRtx20 = nvidia("GeForce RTX 20 Series", [
  { id: "rtx-2060", name: "NVIDIA GeForce RTX 2060", performanceScore: 56 },
  { id: "rtx-2060-super", name: "NVIDIA GeForce RTX 2060 Super", performanceScore: 64 },
  { id: "rtx-2070", name: "NVIDIA GeForce RTX 2070", performanceScore: 72 },
  { id: "rtx-2070-super", name: "NVIDIA GeForce RTX 2070 Super", performanceScore: 80 },
  { id: "rtx-2080", name: "NVIDIA GeForce RTX 2080", performanceScore: 86 },
  { id: "rtx-2080-super", name: "NVIDIA GeForce RTX 2080 Super", performanceScore: 92 },
  { id: "rtx-2080-ti", name: "NVIDIA GeForce RTX 2080 Ti", performanceScore: 102 },
]);

/* ─── NVIDIA — GeForce RTX 30 Series (Ampere) — desktop ─── */
const nvidiaRtx30 = nvidia("GeForce RTX 30 Series", [
  { id: "rtx-3050", name: "NVIDIA GeForce RTX 3050", performanceScore: 52 },
  { id: "rtx-3060", name: "NVIDIA GeForce RTX 3060", performanceScore: 74 },
  { id: "rtx-3060-ti", name: "NVIDIA GeForce RTX 3060 Ti", performanceScore: 84 },
  { id: "rtx-3070", name: "NVIDIA GeForce RTX 3070", performanceScore: 92 },
  { id: "rtx-3070-ti", name: "NVIDIA GeForce RTX 3070 Ti", performanceScore: 98 },
  { id: "rtx-3080", name: "NVIDIA GeForce RTX 3080", performanceScore: 110 },
  { id: "rtx-3080-ti", name: "NVIDIA GeForce RTX 3080 Ti", performanceScore: 118 },
  { id: "rtx-3090", name: "NVIDIA GeForce RTX 3090", performanceScore: 126 },
  { id: "rtx-3090-ti", name: "NVIDIA GeForce RTX 3090 Ti", performanceScore: 134 },
]);

/* ─── NVIDIA — GeForce RTX 40 Series (Ada Lovelace) — desktop ─── */
const nvidiaRtx40 = nvidia("GeForce RTX 40 Series", [
  { id: "rtx-4060", name: "NVIDIA GeForce RTX 4060", performanceScore: 92 },
  { id: "rtx-4060-ti", name: "NVIDIA GeForce RTX 4060 Ti", performanceScore: 100 },
  { id: "rtx-4070", name: "NVIDIA GeForce RTX 4070", performanceScore: 118 },
  { id: "rtx-4070-super", name: "NVIDIA GeForce RTX 4070 Super", performanceScore: 124 },
  { id: "rtx-4070-ti", name: "NVIDIA GeForce RTX 4070 Ti", performanceScore: 128 },
  { id: "rtx-4070-ti-super", name: "NVIDIA GeForce RTX 4070 Ti Super", performanceScore: 134 },
  { id: "rtx-4080", name: "NVIDIA GeForce RTX 4080", performanceScore: 158 },
  { id: "rtx-4080-super", name: "NVIDIA GeForce RTX 4080 Super", performanceScore: 166 },
  { id: "rtx-4090", name: "NVIDIA GeForce RTX 4090", performanceScore: 195 },
]);

/* ─── NVIDIA — GeForce RTX 50 Series (Blackwell) — desktop ─── */
const nvidiaRtx50 = nvidia("GeForce RTX 50 Series", [
  { id: "rtx-5060", name: "NVIDIA GeForce RTX 5060", performanceScore: 96 },
  { id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti", performanceScore: 108 },
  { id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", performanceScore: 126 },
  { id: "rtx-5070-ti", name: "NVIDIA GeForce RTX 5070 Ti", performanceScore: 140 },
  { id: "rtx-5080", name: "NVIDIA GeForce RTX 5080", performanceScore: 174 },
  { id: "rtx-5090", name: "NVIDIA GeForce RTX 5090", performanceScore: 212 },
]);

/* ─── AMD — Radeon RX 5000 Series (RDNA 1) — desktop ─── */
const amdRx5000 = amd("Radeon RX 5000 Series", [
  { id: "rx-5500-xt", name: "AMD Radeon RX 5500 XT", performanceScore: 46 },
  { id: "rx-5600-xt", name: "AMD Radeon RX 5600 XT", performanceScore: 62 },
  { id: "rx-5700", name: "AMD Radeon RX 5700", performanceScore: 72 },
  { id: "rx-5700-xt", name: "AMD Radeon RX 5700 XT", performanceScore: 80 },
  { id: "rx-5900-xt", name: "AMD Radeon RX 5900 XT", performanceScore: 102 },
]);

/* ─── AMD — Radeon RX 6000 Series (RDNA 2) — desktop ─── */
const amdRx6000 = amd("Radeon RX 6000 Series", [
  { id: "rx-6500-xt", name: "AMD Radeon RX 6500 XT", performanceScore: 44 },
  { id: "rx-6600", name: "AMD Radeon RX 6600", performanceScore: 62 },
  { id: "rx-6600-xt", name: "AMD Radeon RX 6600 XT", performanceScore: 70 },
  { id: "rx-6700-xt", name: "AMD Radeon RX 6700 XT", performanceScore: 88 },
  { id: "rx-6750-xt", name: "AMD Radeon RX 6750 XT", performanceScore: 94 },
  { id: "rx-6800", name: "AMD Radeon RX 6800", performanceScore: 104 },
  { id: "rx-6800-xt", name: "AMD Radeon RX 6800 XT", performanceScore: 114 },
  { id: "rx-6900-xt", name: "AMD Radeon RX 6900 XT", performanceScore: 126 },
  { id: "rx-6950-xt", name: "AMD Radeon RX 6950 XT", performanceScore: 134 },
]);

/* ─── AMD — Radeon RX 7000 Series (RDNA 3) — desktop ─── */
const amdRx7000 = amd("Radeon RX 7000 Series", [
  { id: "rx-7600", name: "AMD Radeon RX 7600", performanceScore: 78 },
  { id: "rx-7700-xt", name: "AMD Radeon RX 7700 XT", performanceScore: 98 },
  { id: "rx-7800-xt", name: "AMD Radeon RX 7800 XT", performanceScore: 122 },
  { id: "rx-7900-gre", name: "AMD Radeon RX 7900 GRE", performanceScore: 142 },
  { id: "rx-7900-xt", name: "AMD Radeon RX 7900 XT", performanceScore: 152 },
  { id: "rx-7900-xtx", name: "AMD Radeon RX 7900 XTX", performanceScore: 168 },
]);

/* ─── Intel — Arc (desktop) ─── */
const intelArcA = intel("Arc A-Series", [
  { id: "arc-a750", name: "Intel Arc A750", performanceScore: 78 },
  { id: "arc-a770", name: "Intel Arc A770", performanceScore: 84 },
]);

const intelArcB = intel("Arc B-Series", [
  { id: "arc-b580", name: "Intel Arc B580", performanceScore: 92 },
]);

const gpusOrdered: Gpu[] = [
  ...nvidiaRtx20,
  ...nvidiaRtx30,
  ...nvidiaRtx40,
  ...nvidiaRtx50,
  ...amdRx5000,
  ...amdRx6000,
  ...amdRx7000,
  ...intelArcA,
  ...intelArcB,
];

/** Default calculator pick first (mid-range; stable default when list order changes). */
const defaultFirstGpuId = "rtx-4060";

export const gpus: Gpu[] = (() => {
  const preferred = gpusOrdered.find((g) => g.id === defaultFirstGpuId);
  if (!preferred) return gpusOrdered;
  return [preferred, ...gpusOrdered.filter((g) => g.id !== defaultFirstGpuId)];
})();
