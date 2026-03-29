import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { games, getGameBySlug } from "@/data/index";
import { optimizationTipsForGame } from "@/lib/game-detail";
import { buildGamePageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

function PresetSettingsCard({
  title,
  toneClass,
  bullets,
}: {
  title: string;
  toneClass: string;
  bullets: string[];
}) {
  return (
    <Card className="border-white/10 bg-zinc-900/20 p-4">
      <h3 className={`text-sm font-semibold ${toneClass}`}>{title}</h3>
      <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
        {bullets.map((line, index) => (
          <li key={index} className="pl-1">
            {line}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    return {
      title: { absolute: "Game not found" },
      robots: { index: false, follow: false },
    };
  }
  return buildGamePageMetadata(game);
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const calculatorHref = `/calculator?game=${encodeURIComponent(game.id)}`;
  const tips = optimizationTipsForGame(game);

  return (
    <Container className="py-12 sm:py-16">
      <nav className="text-sm text-zinc-500" aria-label="Breadcrumb">
        <Link href="/games" className="hover:text-zinc-300">
          Games
        </Link>
        <span className="mx-2 text-zinc-600">/</span>
        <span className="text-zinc-400">{game.name}</span>
      </nav>

      <article className="mt-6 max-w-3xl">
        <header>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">{game.name}</h1>
            <Badge tone="violet">{game.genre}</Badge>
          </div>
          {game.engine ? (
            <p className="mt-2 text-sm text-zinc-500">{game.engine}</p>
          ) : null}
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">{game.description}</p>
        </header>

        <section className="mt-12" aria-labelledby="best-settings-heading">
          <h2 id="best-settings-heading" className="text-xl font-semibold tracking-tight text-zinc-100">
            Best settings for
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Starting points for{" "}
            <span className="text-zinc-400">best settings</span> and a quick{" "}
            <span className="text-zinc-400">FPS boost</span>—tune in-game to match your monitor and rig.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <PresetSettingsCard
              title="Competitive"
              toneClass="text-cyan-300"
              bullets={game.bestSettings.competitive}
            />
            <PresetSettingsCard title="Balanced" toneClass="text-zinc-200" bullets={game.bestSettings.balanced} />
            <PresetSettingsCard title="Quality" toneClass="text-violet-300" bullets={game.bestSettings.quality} />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="optimization-heading">
          <h2 id="optimization-heading" className="text-xl font-semibold tracking-tight text-zinc-100">
            FPS optimization tips
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Simple tweaks—results vary with patches, drivers, and what’s running in the background.
          </p>
          <ul className="mt-5 list-inside list-disc space-y-2 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
            {tips.map((tip, index) => (
              <li key={index} className="pl-1">
                {tip}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="issues-heading">
          <h2 id="issues-heading" className="text-xl font-semibold tracking-tight text-zinc-100">
            Common FPS issues and fixes
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Quick <span className="text-zinc-400">low FPS fix</span> ideas—try one change at a time and retest.
          </p>
          <ul className="mt-5 list-inside list-disc space-y-2 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
            {game.fpsIssuesAndFixes.map((line, index) => (
              <li key={index} className="pl-1">
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="calculator-heading">
          <h2 id="calculator-heading" className="text-xl font-semibold tracking-tight text-zinc-100">
            Calculate FPS for your PC
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Opens the calculator with <span className="text-zinc-400">{game.name}</span> selected—add your GPU,
            CPU, RAM, resolution, and preset to see average and 1% low ranges.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={calculatorHref} variant="primary">
              Calculate your FPS for this game
            </Button>
            <Button href="/games" variant="secondary">
              All games
            </Button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-600">
            Heuristic model—not a lab benchmark. Use alongside in-game testing for real{" "}
            <span className="text-zinc-500">FPS boost</span> validation.
          </p>
        </section>
      </article>
    </Container>
  );
}
