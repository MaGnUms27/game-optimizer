import type { Cpu } from "@/lib/estimation/types";

/**
 * Desktop CPUs only (socketed / typical tower builds). No laptop, H/U/P series, or HS parts.
 * Organized by vendor → architecture generation → tier (i3/R3 → i9/R7 cap for AMD per product scope).
 * `performanceScore` is a unitless gaming-weighted index vs a nominal 100 reference (same scale as before).
 */

type CpuCore = Omit<Cpu, "brand" | "series">;

function intel(series: string, rows: CpuCore[]): Cpu[] {
  return rows.map((r) => ({ ...r, brand: "Intel" as const, series }));
}

function amd(series: string, rows: CpuCore[]): Cpu[] {
  return rows.map((r) => ({ ...r, brand: "AMD" as const, series }));
}

/* ─── Intel — 10th Gen Core (Comet Lake-S) — desktop ─── */
const intelGen10 = intel("10th Gen Core", [
  { id: "i3-10100", name: "Intel Core i3-10100", performanceScore: 64 },
  { id: "i3-10100f", name: "Intel Core i3-10100F", performanceScore: 64 },
  { id: "i3-10300", name: "Intel Core i3-10300", performanceScore: 66 },
  { id: "i3-10320", name: "Intel Core i3-10320", performanceScore: 67 },
  { id: "i5-10400", name: "Intel Core i5-10400", performanceScore: 72 },
  { id: "i5-10400f", name: "Intel Core i5-10400F", performanceScore: 72 },
  { id: "i5-10500", name: "Intel Core i5-10500", performanceScore: 74 },
  { id: "i5-10600", name: "Intel Core i5-10600", performanceScore: 77 },
  { id: "i5-10600k", name: "Intel Core i5-10600K", performanceScore: 78 },
  { id: "i5-10600kf", name: "Intel Core i5-10600KF", performanceScore: 78 },
  { id: "i7-10700", name: "Intel Core i7-10700", performanceScore: 84 },
  { id: "i7-10700f", name: "Intel Core i7-10700F", performanceScore: 84 },
  { id: "i7-10700k", name: "Intel Core i7-10700K", performanceScore: 86 },
  { id: "i7-10700kf", name: "Intel Core i7-10700KF", performanceScore: 86 },
  { id: "i9-10900", name: "Intel Core i9-10900", performanceScore: 91 },
  { id: "i9-10900f", name: "Intel Core i9-10900F", performanceScore: 91 },
  { id: "i9-10850k", name: "Intel Core i9-10850K", performanceScore: 93 },
  { id: "i9-10900k", name: "Intel Core i9-10900K", performanceScore: 95 },
  { id: "i9-10900kf", name: "Intel Core i9-10900KF", performanceScore: 95 },
]);

/* ─── Intel — 11th Gen Core (Rocket Lake-S) — desktop ─── */
const intelGen11 = intel("11th Gen Core", [
  { id: "i5-11400", name: "Intel Core i5-11400", performanceScore: 76 },
  { id: "i5-11400f", name: "Intel Core i5-11400F", performanceScore: 76 },
  { id: "i5-11500", name: "Intel Core i5-11500", performanceScore: 78 },
  { id: "i5-11600", name: "Intel Core i5-11600", performanceScore: 82 },
  { id: "i5-11600k", name: "Intel Core i5-11600K", performanceScore: 84 },
  { id: "i5-11600kf", name: "Intel Core i5-11600KF", performanceScore: 84 },
  { id: "i7-11700", name: "Intel Core i7-11700", performanceScore: 90 },
  { id: "i7-11700f", name: "Intel Core i7-11700F", performanceScore: 90 },
  { id: "i7-11700k", name: "Intel Core i7-11700K", performanceScore: 92 },
  { id: "i7-11700kf", name: "Intel Core i7-11700KF", performanceScore: 92 },
  { id: "i9-11900k", name: "Intel Core i9-11900K", performanceScore: 100 },
  { id: "i9-11900kf", name: "Intel Core i9-11900KF", performanceScore: 100 },
]);

/* ─── Intel — 12th Gen Core (Alder Lake-S) — desktop ─── */
const intelGen12 = intel("12th Gen Core", [
  { id: "i3-12100", name: "Intel Core i3-12100", performanceScore: 80 },
  { id: "i3-12100f", name: "Intel Core i3-12100F", performanceScore: 80 },
  { id: "i5-12400", name: "Intel Core i5-12400", performanceScore: 88 },
  { id: "i5-12400f", name: "Intel Core i5-12400F", performanceScore: 88 },
  { id: "i5-12500", name: "Intel Core i5-12500", performanceScore: 90 },
  { id: "i5-12600", name: "Intel Core i5-12600", performanceScore: 86 },
  { id: "i5-12600k", name: "Intel Core i5-12600K", performanceScore: 92 },
  { id: "i5-12600kf", name: "Intel Core i5-12600KF", performanceScore: 92 },
  { id: "i7-12700", name: "Intel Core i7-12700", performanceScore: 98 },
  { id: "i7-12700f", name: "Intel Core i7-12700F", performanceScore: 98 },
  { id: "i7-12700k", name: "Intel Core i7-12700K", performanceScore: 100 },
  { id: "i7-12700kf", name: "Intel Core i7-12700KF", performanceScore: 100 },
  { id: "i9-12900", name: "Intel Core i9-12900", performanceScore: 104 },
  { id: "i9-12900f", name: "Intel Core i9-12900F", performanceScore: 104 },
  { id: "i9-12900k", name: "Intel Core i9-12900K", performanceScore: 108 },
  { id: "i9-12900kf", name: "Intel Core i9-12900KF", performanceScore: 108 },
]);

/* ─── Intel — 13th Gen Core (Raptor Lake-S) — desktop ─── */
const intelGen13 = intel("13th Gen Core", [
  { id: "i3-13100", name: "Intel Core i3-13100", performanceScore: 82 },
  { id: "i3-13100f", name: "Intel Core i3-13100F", performanceScore: 82 },
  { id: "i5-13400", name: "Intel Core i5-13400", performanceScore: 90 },
  { id: "i5-13400f", name: "Intel Core i5-13400F", performanceScore: 90 },
  { id: "i5-13500", name: "Intel Core i5-13500", performanceScore: 94 },
  { id: "i5-13600k", name: "Intel Core i5-13600K", performanceScore: 98 },
  { id: "i5-13600kf", name: "Intel Core i5-13600KF", performanceScore: 98 },
  { id: "i7-13700", name: "Intel Core i7-13700", performanceScore: 104 },
  { id: "i7-13700f", name: "Intel Core i7-13700F", performanceScore: 104 },
  { id: "i7-13700k", name: "Intel Core i7-13700K", performanceScore: 106 },
  { id: "i7-13700kf", name: "Intel Core i7-13700KF", performanceScore: 106 },
  { id: "i9-13900", name: "Intel Core i9-13900", performanceScore: 110 },
  { id: "i9-13900f", name: "Intel Core i9-13900F", performanceScore: 110 },
  { id: "i9-13900k", name: "Intel Core i9-13900K", performanceScore: 114 },
  { id: "i9-13900kf", name: "Intel Core i9-13900KF", performanceScore: 114 },
]);

/* ─── Intel — 14th Gen Core (Raptor Lake Refresh) — desktop ─── */
const intelGen14 = intel("14th Gen Core", [
  { id: "i3-14100", name: "Intel Core i3-14100", performanceScore: 84 },
  { id: "i3-14100f", name: "Intel Core i3-14100F", performanceScore: 84 },
  { id: "i5-14400", name: "Intel Core i5-14400", performanceScore: 92 },
  { id: "i5-14400f", name: "Intel Core i5-14400F", performanceScore: 92 },
  { id: "i5-14500", name: "Intel Core i5-14500", performanceScore: 96 },
  { id: "i5-14600k", name: "Intel Core i5-14600K", performanceScore: 102 },
  { id: "i5-14600kf", name: "Intel Core i5-14600KF", performanceScore: 102 },
  { id: "i7-14700", name: "Intel Core i7-14700", performanceScore: 110 },
  { id: "i7-14700f", name: "Intel Core i7-14700F", performanceScore: 110 },
  { id: "i7-14700k", name: "Intel Core i7-14700K", performanceScore: 112 },
  { id: "i7-14700kf", name: "Intel Core i7-14700KF", performanceScore: 112 },
  { id: "i9-14900", name: "Intel Core i9-14900", performanceScore: 116 },
  { id: "i9-14900f", name: "Intel Core i9-14900F", performanceScore: 116 },
  { id: "i9-14900k", name: "Intel Core i9-14900K", performanceScore: 122 },
  { id: "i9-14900kf", name: "Intel Core i9-14900KF", performanceScore: 122 },
]);

/* ─── AMD — Ryzen 3000 (Zen 2, Matisse) — desktop ─── */
const amdRyzen3000 = amd("Ryzen 3000", [
  { id: "r3-3100", name: "AMD Ryzen 3 3100", performanceScore: 58 },
  { id: "r3-3300x", name: "AMD Ryzen 3 3300X", performanceScore: 62 },
  { id: "r5-3500x", name: "AMD Ryzen 5 3500X", performanceScore: 70 },
  { id: "r5-3600", name: "AMD Ryzen 5 3600", performanceScore: 74 },
  { id: "r5-3600x", name: "AMD Ryzen 5 3600X", performanceScore: 76 },
  { id: "r5-3600xt", name: "AMD Ryzen 5 3600XT", performanceScore: 77 },
  { id: "r7-3700x", name: "AMD Ryzen 7 3700X", performanceScore: 82 },
  { id: "r7-3800x", name: "AMD Ryzen 7 3800X", performanceScore: 84 },
]);

/* ─── AMD — Ryzen 5000 (Zen 3, Vermeer) — desktop ─── */
const amdRyzen5000 = amd("Ryzen 5000", [
  { id: "r3-4100", name: "AMD Ryzen 3 4100", performanceScore: 58 },
  { id: "r5-5200", name: "AMD Ryzen 5 5200", performanceScore: 72 },
  { id: "r5-5300g", name: "AMD Ryzen 5 5300G", performanceScore: 74 },
  { id: "r5-5500", name: "AMD Ryzen 5 5500", performanceScore: 76 },
  { id: "r5-5600", name: "AMD Ryzen 5 5600", performanceScore: 82 },
  { id: "r5-5600g", name: "AMD Ryzen 5 5600G", performanceScore: 78 },
  { id: "r5-5600x", name: "AMD Ryzen 5 5600X", performanceScore: 84 },
  { id: "r7-5700g", name: "AMD Ryzen 7 5700G", performanceScore: 86 },
  { id: "r7-5700x", name: "AMD Ryzen 7 5700X", performanceScore: 88 },
  { id: "r7-5800x", name: "AMD Ryzen 7 5800X", performanceScore: 92 },
  { id: "r7-5800x3d", name: "AMD Ryzen 7 5800X3D", performanceScore: 108 },
]);

/* ─── AMD — Ryzen 7000 (Zen 4, Raphael) — desktop ─── */
const amdRyzen7000 = amd("Ryzen 7000", [
  { id: "r3-7300x", name: "AMD Ryzen 3 7300X", performanceScore: 72 },
  { id: "r5-7400f", name: "AMD Ryzen 5 7400F", performanceScore: 86 },
  { id: "r5-7500f", name: "AMD Ryzen 5 7500F", performanceScore: 88 },
  { id: "r5-7600", name: "AMD Ryzen 5 7600", performanceScore: 94 },
  { id: "r5-7600x", name: "AMD Ryzen 5 7600X", performanceScore: 96 },
  { id: "r7-7700", name: "AMD Ryzen 7 7700", performanceScore: 100 },
  { id: "r7-7700x", name: "AMD Ryzen 7 7700X", performanceScore: 102 },
  { id: "r7-7800x3d", name: "AMD Ryzen 7 7800X3D", performanceScore: 118 },
]);

const cpusByGeneration: Cpu[] = [
  ...intelGen10,
  ...intelGen11,
  ...intelGen12,
  ...intelGen13,
  ...intelGen14,
  ...amdRyzen3000,
  ...amdRyzen5000,
  ...amdRyzen7000,
];

/** Default calculator pick first in the list (mid-tier; avoids weak i3 as implicit default). */
const defaultFirstId = "i5-13400f";

export const cpus: Cpu[] = (() => {
  const preferred = cpusByGeneration.find((c) => c.id === defaultFirstId);
  if (!preferred) return cpusByGeneration;
  return [preferred, ...cpusByGeneration.filter((c) => c.id !== defaultFirstId)];
})();
