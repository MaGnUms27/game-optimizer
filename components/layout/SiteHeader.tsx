import Link from "next/link";
import { Container } from "./Container";

const nav = [
  { href: "/", label: "Home" },
  { href: "/calculator", label: "Calculator" },
  { href: "/games", label: "Games" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090e]/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-violet-500/25 ring-1 ring-cyan-400/30">
            <span className="text-sm font-bold text-cyan-300">GO</span>
          </span>
          <span className="text-zinc-100 transition group-hover:text-white">
            Game Optimizer
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
