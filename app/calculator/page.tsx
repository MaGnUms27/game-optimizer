import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { FpsCalculatorClient } from "@/components/calculator/FpsCalculatorClient";
import type { CalculatorUrlQuery } from "@/lib/calculator-url-params";
import { calculatorPageMetadata } from "@/lib/seo";

export const metadata = calculatorPageMetadata;

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function pickParam(raw: Record<string, string | string[] | undefined>, key: string): string | undefined {
  const v = raw[key];
  return typeof v === "string" ? v : undefined;
}

export default async function CalculatorPage({ searchParams }: Props) {
  const sp = await searchParams;
  const initialQuery: CalculatorUrlQuery = {
    game: pickParam(sp, "game"),
    gpu: pickParam(sp, "gpu"),
    cpu: pickParam(sp, "cpu"),
    ram: pickParam(sp, "ram"),
    res: pickParam(sp, "res"),
    preset: pickParam(sp, "preset"),
  };

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">FPS calculator</h1>
        <p className="mt-2 text-sm text-zinc-400">Quick calculated FPS ranges from your game and PC picks.</p>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={<p className="text-sm text-zinc-500">Loading calculator…</p>}
        >
          <FpsCalculatorClient initialQuery={initialQuery} />
        </Suspense>
      </div>
    </Container>
  );
}
