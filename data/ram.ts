import type { RamOption } from "@/lib/estimation/types";

export const ramOptions: RamOption[] = [
  { id: "8gb", label: "8 GB", capacityGb: 8, performanceFactor: 0.94 },
  { id: "16gb", label: "16 GB", capacityGb: 16, performanceFactor: 1.0 },
  { id: "32gb", label: "32 GB", capacityGb: 32, performanceFactor: 1.03 },
  { id: "64gb", label: "64 GB", capacityGb: 64, performanceFactor: 1.04 },
];
