import { Container } from "@/components/layout/Container";
import { GameGrid } from "@/components/games/GameGrid";
import { gamesIndexMetadata } from "@/lib/seo";

export const metadata = gamesIndexMetadata;

export default function GamesPage() {
  return (
    <Container className="py-12 sm:py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">Games</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Browse titles, read quick setup context, then open a detail page or the FPS calculator.
        </p>
      </header>
      <div className="mt-8">
        <GameGrid />
      </div>
    </Container>
  );
}
