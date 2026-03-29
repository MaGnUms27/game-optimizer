import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  tone?: "default" | "cyan" | "violet";
};

const tones = {
  default: "bg-white/5 text-zinc-300 ring-1 ring-white/10",
  cyan: "bg-cyan-500/10 text-cyan-200 ring-1 ring-cyan-400/25",
  violet: "bg-violet-500/10 text-violet-200 ring-1 ring-violet-400/25",
};

export function Badge({ children, tone = "default" }: Props) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
