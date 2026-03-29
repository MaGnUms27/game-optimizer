type Props = {
  message?: string | null;
};

export function UpgradeSuggestion({ message }: Props) {
  const text = message?.trim();
  if (!text) return null;

  return (
    <div
      className="rounded-xl border border-white/10 bg-zinc-950/50 px-4 py-3 text-sm font-medium leading-snug text-zinc-200 ring-1 ring-white/[0.04]"
      role="note"
    >
      {text}
    </div>
  );
}