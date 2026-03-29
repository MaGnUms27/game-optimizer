import Link from "next/link";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#050608] py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-200">Game Optimizer</p>
          <p className="mt-1 max-w-md text-sm text-zinc-500">
            Heuristic performance bands for planning settings—not a substitute for real benchmarks on your PC.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/calculator" className="text-cyan-400/90 hover:text-cyan-300">
            Open FPS calculator
          </Link>
          <Link href="/games" className="text-zinc-400 hover:text-zinc-200">
            Browse games
          </Link>
        </div>
      </Container>
    </footer>
  );
}
