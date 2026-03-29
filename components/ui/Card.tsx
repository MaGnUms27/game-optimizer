import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
};

const paddingClass = {
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({ children, className = "", padding = "md" }: Props) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-zinc-900/40 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] ${paddingClass[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
