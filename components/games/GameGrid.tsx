"use client";

import { useMemo, useState } from "react";
import { games } from "@/data/index";
import { GameCard } from "./GameCard";

export function GameGrid() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return games;
    return games.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Search games</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, genre, or keyword…"
          autoComplete="off"
          className="w-full max-w-md rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition focus:border-cyan-500/35 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        />
      </label>

      {filtered.length === 0 ? (
        <p className="text-sm text-zinc-500">No games match your search.</p>
      ) : (
        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => (
            <li key={game.id} className="min-w-0">
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
