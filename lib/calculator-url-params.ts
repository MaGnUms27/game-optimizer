import { cpus, games, gpus, presets, ramOptions, resolutions } from "@/data/index";
import type { CalculateInput } from "@/lib/estimation/types";

/** Query keys used in `/calculator` URLs. */
export type CalculatorUrlQuery = Partial<{
  game: string;
  gpu: string;
  cpu: string;
  ram: string;
  res: string;
  preset: string;
}>;

const GAME_ALIASES: Record<string, string> = {
  cs2: "counter-strike-2",
};

function normalizeGameId(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const lower = raw.trim().toLowerCase();
  const aliased = GAME_ALIASES[lower] ?? lower;
  return games.some((g) => g.id === aliased) ? aliased : undefined;
}

function resolveRamId(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  if (ramOptions.some((r) => r.id === trimmed)) return trimmed;
  const n = parseInt(trimmed, 10);
  if (!Number.isNaN(n)) {
    return ramOptions.find((r) => r.capacityGb === n)?.id;
  }
  return undefined;
}

/** Apply URL query fields onto `base` (unknown ids are ignored). */
export function mergeCalculatorUrlQuery(q: CalculatorUrlQuery, base: CalculateInput): CalculateInput {
  const next: CalculateInput = { ...base };

  const gameId = normalizeGameId(q.game);
  if (gameId) next.gameId = gameId;

  if (q.gpu && gpus.some((g) => g.id === q.gpu)) next.gpuId = q.gpu;
  if (q.cpu && cpus.some((c) => c.id === q.cpu)) next.cpuId = q.cpu;

  const ramId = resolveRamId(q.ram);
  if (ramId) next.ramId = ramId;

  if (q.res && resolutions.some((r) => r.id === q.res)) next.resolutionId = q.res;
  if (q.preset && presets.some((p) => p.id === q.preset)) next.presetId = q.preset;

  return next;
}

export function mergeCalculatorSearchParams(sp: URLSearchParams, base: CalculateInput): CalculateInput {
  return mergeCalculatorUrlQuery(
    {
      game: sp.get("game") ?? undefined,
      gpu: sp.get("gpu") ?? undefined,
      cpu: sp.get("cpu") ?? undefined,
      ram: sp.get("ram") ?? undefined,
      res: sp.get("res") ?? undefined,
      preset: sp.get("preset") ?? undefined,
    },
    base,
  );
}

function canonicalCalculatorQueryString(input: CalculateInput): string {
  const ram = ramOptions.find((r) => r.id === input.ramId);
  const params = new URLSearchParams();
  params.set("game", input.gameId);
  params.set("gpu", input.gpuId);
  params.set("cpu", input.cpuId);
  params.set("ram", String(ram?.capacityGb ?? input.ramId));
  params.set("res", input.resolutionId);
  params.set("preset", input.presetId);
  return params.toString();
}

export function calculatorInputMatchesUrl(input: CalculateInput, sp: URLSearchParams): boolean {
  return canonicalCalculatorQueryString(input) === sp.toString();
}

export function serializeCalculatorInput(input: CalculateInput): string {
  return canonicalCalculatorQueryString(input);
}
