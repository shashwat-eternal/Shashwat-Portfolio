const STACK = [
  "Python",
  "Java",
  "SQL",
  "Power BI",
  "JavaScript",
  "HTML / CSS",
  "Pandas",
  "NumPy",
  "Git",
  "REST APIs",
  "DSA",
  "OOP",
];

export function Marquee() {
  const items = [...STACK, ...STACK];

  return (
    <div className="relative overflow-hidden border-b border-border bg-bg-elevated py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg-elevated to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg-elevated to-transparent" />
      <div className="flex w-max animate-marquee gap-10">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] text-ink-faint"
          >
            {item}
            <span className="text-accent/50">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
