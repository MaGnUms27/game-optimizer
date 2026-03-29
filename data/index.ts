export { games } from "./games";
export { gpus } from "./gpus";
export { cpus } from "./cpus";
export { ramOptions } from "./ram";
export { resolutions } from "./resolutions";
export { presets } from "./presets";

import { games } from "./games";
import { gpus } from "./gpus";
import { cpus } from "./cpus";
import { ramOptions } from "./ram";
import { resolutions } from "./resolutions";
import { presets } from "./presets";

export function getGameById(id: string) {
  return games.find((g) => g.id === id);
}

export function getGameBySlug(slug: string) {
  return games.find((g) => g.slug === slug);
}

export function getGpuById(id: string) {
  return gpus.find((g) => g.id === id);
}

export function getCpuById(id: string) {
  return cpus.find((c) => c.id === id);
}

export function getRamById(id: string) {
  return ramOptions.find((r) => r.id === id);
}

export function getResolutionById(id: string) {
  return resolutions.find((r) => r.id === id);
}

export function getPresetById(id: string) {
  return presets.find((p) => p.id === id);
}
