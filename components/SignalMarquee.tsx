"use client";

const signals = [
  "Product Sense",
  "Execution",
  "Metrics",
  "Prioritization",
  "Communication",
  "Leadership",
  "Strategy",
  "User Empathy",
  "Technical Fluency",
  "Stakeholder Management",
];

export function SignalMarquee() {
  const items = [...signals, ...signals];

  return (
    <div className="overflow-hidden border-y border-border bg-navy py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((s, i) => (
          <span key={`${s}-${i}`} className="mx-8 flex items-center gap-8 text-sm font-medium text-white/60">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
