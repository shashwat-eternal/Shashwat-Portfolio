import { about } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/layout/section-heading";
import { AnimatedAvatar } from "@/components/ui/bitmoji-avatar";
import { CountUp } from "@/components/ui/count-up";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border py-24 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="01 / Profile" title="About" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="flex flex-col items-start gap-6">
              <div className="relative h-40 w-40 overflow-visible rounded-2xl border border-accent/30 bg-surface shadow-[0_0_40px_-8px_rgba(0,217,255,0.35)]">
                <AnimatedAvatar className="h-full w-full" />
                <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-bg bg-accent" />
              </div>
              <div className="grid w-full grid-cols-2 gap-4">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border bg-surface p-4">
                    <p className="font-display text-2xl font-semibold text-ink">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-base leading-relaxed text-ink-muted sm:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
