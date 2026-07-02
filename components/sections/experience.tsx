import { experience } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/layout/section-heading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-border py-24 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="03 / Log" title="Experience" />

        <div className="mt-12 space-y-0">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <div className="relative border-l border-border pb-10 pl-8 last:pb-0">
                <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg" />
                <p className="font-mono text-xs text-ink-faint">{item.period}</p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                  {item.role}
                </h3>
                <p className="mt-0.5 font-mono text-sm text-accent">{item.org}</p>
                <p className="mt-1 text-sm text-ink-faint">{item.summary}</p>
                <ul className="mt-4 space-y-2">
                  {item.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
