import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

type Base = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonProps = Base &
  (
    | { href: string; external?: boolean; onClick?: never; type?: never; disabled?: never }
    | { href?: never; external?: never; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean }
  );

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400/80 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-cyan-400 text-zinc-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)] hover:brightness-110",
  secondary:
    "border border-white/15 bg-white/5 text-zinc-100 hover:bg-white/10",
};

export function Button(props: ButtonProps) {
  const { children, className = "", variant = "secondary" } = props;
  const merged = `${baseClass} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const external = props.external;
    if (external) {
      return (
        <a href={props.href} className={merged} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={merged}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={merged}
    >
      {children}
    </button>
  );
}
