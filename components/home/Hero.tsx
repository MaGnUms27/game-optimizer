import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.25), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(139,92,246,0.15), transparent)",
        }}
      />
      <div className="mx-auto max-w-3xl text-center">
        <Badge tone="cyan">Performance planning · not a lab benchmark</Badge>
        <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
          Calculate FPS ranges before you tweak settings
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
          Pick a game, your GPU and CPU, memory, resolution, and a preset. Game Optimizer returns{" "}
          <span className="text-zinc-200">average and 1% low FPS bands</span>, plain notes, and a
          settings summary—transparently heuristic.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Button href="/calculator" variant="primary">
            Open FPS calculator
          </Button>
          <Button href="/games" variant="secondary">
            Browse games
          </Button>
        </div>
        <p className="mt-6 text-xs text-zinc-500">
          No accounts. Runs great on{" "}
          <Link className="text-cyan-400/90 underline-offset-2 hover:underline" href="https://vercel.com">
            Vercel
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
