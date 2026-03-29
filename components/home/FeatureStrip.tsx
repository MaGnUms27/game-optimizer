import { Card } from "@/components/ui/Card";

const items = [
  {
    title: "Range-based results",
    body: "Average and 1% low FPS are shown as min–max bands, not fake exact numbers.",
  },
  {
    title: "Transparent model",
    body: "See how resolution, preset, and a simple GPU/CPU bottleneck shape the calculated bands.",
  },
  {
    title: "Built for planning",
    body: "Use it to compare presets and hardware directionally—then validate in-game.",
  },
];

export function FeatureStrip() {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} className="h-full">
            <h2 className="text-sm font-semibold text-zinc-100">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
