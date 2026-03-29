import type { Game } from "@/lib/estimation/types";
import type { Metadata } from "next";

export const SEO_YEAR = 2026;
export const SITE_NAME = "Game Optimizer";

const DEFAULT_DESCRIPTION =
  "Calculate FPS ranges from your hardware and game settings. Best settings guides, FPS boost tips, and transparent heuristic bands—not lab benchmarks.";

/** Set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://yoursite.com) for correct canonical and Open Graph URLs. */
export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

/** Shorter names for SEO titles where players search acronyms (e.g. CS2). */
const GAME_SEO_LABEL: Record<string, string> = {
  "counter-strike-2": "CS2",
  "gta-v": "GTA V",
  "pubg": "PUBG",
};

export function gameSeoLabel(game: Game): string {
  return GAME_SEO_LABEL[game.slug] ?? game.name;
}

/** Root layout: shared defaults, template for pages that use a short `title` string. */
export const rootLayoutMetadata: Metadata = {
  metadataBase,
  title: {
    default: `PC FPS Calculator & Best Settings (${SEO_YEAR}) · ${SITE_NAME}`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    title: `PC FPS Calculator & Best Settings (${SEO_YEAR})`,
    description: DEFAULT_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `PC FPS Calculator & Best Settings (${SEO_YEAR})`,
    description: DEFAULT_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const homePageMetadata: Metadata = {
  title: {
    absolute: `PC FPS Calculator & Best Settings Guide (${SEO_YEAR}) – FPS Boost & Optimization`,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `PC FPS Calculator & Best Settings Guide (${SEO_YEAR})`,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `PC FPS Calculator & Best Settings Guide (${SEO_YEAR})`,
    description: DEFAULT_DESCRIPTION,
  },
};

export const gamesIndexMetadata: Metadata = {
  title: {
    absolute: `Best PC Game Settings & FPS Guides (${SEO_YEAR}) – FPS Boost Tips · ${SITE_NAME}`,
  },
  description:
    "Browse supported games: best settings, FPS optimization, and quick links to the FPS calculator. Find your title and calculate FPS for your PC.",
  alternates: { canonical: "/games" },
  openGraph: {
    title: `Best PC Game Settings & FPS Guides (${SEO_YEAR})`,
    description:
      "Browse games for best settings ideas, FPS boost tips, and a free calculator for your hardware.",
    url: "/games",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `Best PC Game Settings & FPS Guides (${SEO_YEAR})`,
    description:
      "Browse games for best settings, FPS optimization, and calculate FPS ranges for your rig.",
  },
};

export const calculatorPageMetadata: Metadata = {
  title: {
    absolute: `PC FPS Calculator (${SEO_YEAR}) – Calculate FPS & Best Settings · ${SITE_NAME}`,
  },
  description:
    "Pick your game, GPU, CPU, RAM, resolution, and quality preset. Get calculated average and 1% low FPS ranges—best settings context for a FPS boost on your PC.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    title: `PC FPS Calculator (${SEO_YEAR}) – Best Settings & FPS Ranges`,
    description:
      "Free FPS calculator: game + hardware picks, Competitive/Balanced/Quality presets, calculated FPS bands.",
    url: "/calculator",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `PC FPS Calculator (${SEO_YEAR})`,
    description:
      "Calculate FPS ranges from your game and PC. Best settings presets and heuristic performance bands.",
  },
};

export function buildGamePageMetadata(game: Game): Metadata {
  const label = gameSeoLabel(game);
  const title = `${label} Best Settings & FPS Boost (${SEO_YEAR}) – Low FPS Fix Guide`;
  const description = `${game.name} best settings (Competitive, Balanced, Quality), FPS boost tips, and low FPS fixes. Free FPS calculator for your PC—estimate performance from your GPU, CPU, and resolution.`;
  const path = `/games/${game.slug}`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      game.name,
      label,
      `${game.name} best settings`,
      `${game.name} FPS boost`,
      `${game.name} low FPS fix`,
      `${game.name} optimization`,
      "FPS boost",
      "low FPS fix",
      "best settings",
      "PC gaming optimization",
      game.genre,
    ],
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
