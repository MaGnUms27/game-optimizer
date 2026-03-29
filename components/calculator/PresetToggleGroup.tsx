"use client";

import type { Preset } from "@/lib/estimation/types";

/** Display order for the three preset toggles. */
const PRESET_ORDER = ["competitive", "balanced", "quality"] as const;

type Props = {
  presets: Preset[];
  value: string;
  onChange: (presetId: string) => void;
};

export function PresetToggleGroup({ presets: presetList, value, onChange }: Props) {
  const ordered = PRESET_ORDER.map((id) => presetList.find((p) => p.id === id)).filter(
    (p): p is Preset => p != null,
  );

  return (
    <div className="space-y-1.5 sm:col-span-2">
      <span className="block text-sm font-medium text-zinc-300" id="preset-toggle-label">
        Preset
      </span>
      <div
        className="flex gap-1.5"
        role="radiogroup"
        aria-labelledby="preset-toggle-label"
      >
        {ordered.map((p) => {
          const active = value === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(p.id)}
              className={`min-w-0 flex-1 rounded-lg border px-2 py-2 text-center text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-100 shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)] ring-1 ring-cyan-400/25"
                  : "border-white/10 bg-zinc-950/60 text-zinc-400 hover:border-white/15 hover:bg-zinc-900/80 hover:text-zinc-200"
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
