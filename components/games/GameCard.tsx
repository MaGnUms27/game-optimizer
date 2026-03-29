import Link from "next/link";
import type { Game } from "@/lib/estimation/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type Props = {
  game: Game;
};

export function GameCard({ game }: Props) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400/70"
    >
      <Card
        padding="sm"
        className="h-full border-white/10 bg-zinc-900/35 transition group-hover:border-cyan-400/20 group-hover:bg-zinc-900/55"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 gap-x-3">
          <h2 className="min-w-0 flex-1 text-base font-semibold leading-snug text-zinc-100 group-hover:text-white">
            {game.name}
          </h2>
          <Badge tone="violet">{game.genre}</Badge>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-500 group-hover:text-zinc-400">
          {game.description}
        </p>
      </Card>
    </Link>
  );
}
