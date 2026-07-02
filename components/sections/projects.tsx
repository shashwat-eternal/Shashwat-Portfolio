import { ArrowUpRight, BarChart3 } from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";

const BAR_HEIGHTS = [40, 65, 50, 85, 60, 95, 70];

function FeaturedVisual() {
  return (
    <div className="mt-6 flex h-28 items-end gap-2 rounded-lg border border-border-muted bg-bg/40 px-4 pb-4 pt-6">
      {BAR_HEIGHTS.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-dim to-accent"
          style={{ height: `${h}%`, opacity: 0.5 + i * 0.07 }}
        />
      ))}
      <BarChart3 className="ml-2 h-5 w-5 shrink-0 text-accent/60" />
    </div>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="scroll-mt-24 border-b border-border bg-bg-elevated py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Records"
          title="Projects"
          description="A few things I've built end to end — from raw data to something usable."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:[grid-auto-flow:dense]">
          {/* Featured spotlight card */}
          <Reveal className="md:col-span-2 md:row-span-2">
            <a
              href={featured.href ?? "#"}
              target={featured.href ? "_blank" : undefined}
              rel={featured.href ? "noopener noreferrer" : undefined}
              className="group flex h-full flex-col rounded-xl border border-accent/25 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_40px_-8px_rgba(0,217,255,0.3)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge className="mb-3">Featured</Badge>
                  <p className="font-mono text-xs text-ink-faint">{featured.period}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-accent sm:text-3xl">
                    {featured.title}
                  </h3>
                </div>
                {featured.href && (
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                )}
              </div>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
                {featured.summary}
              </p>

              <FeaturedVisual />

              <ul className="mt-6 flex-1 space-y-2.5">
                {featured.bullets.map((b, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {featured.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </a>
          </Reveal>

          {/* Remaining projects fill the bento grid */}
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <a
                href={project.href ?? "#"}
                target={project.href ? "_blank" : undefined}
                rel={project.href ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_0_30px_-10px_rgba(0,217,255,0.25)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-ink-faint">{project.period}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                  </div>
                  {project.href && (
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

                <ul className="mt-4 flex-1 space-y-2">
                  {project.bullets.slice(0, 2).map((b, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="muted">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
