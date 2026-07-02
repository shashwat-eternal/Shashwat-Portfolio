import { GraduationCap, Award, Trophy } from "lucide-react";
import { education, certifications, achievements } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/layout/section-heading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-b border-border py-24 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="05 / Foundation" title="Education, Certifications & Achievements" />

        <div className="mt-12 space-y-4">
          {education.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-start">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-ink-faint">{item.period}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{item.degree}</h3>
                  <p className="mt-0.5 font-mono text-sm text-accent">{item.org}</p>
                  <p className="mt-2 text-sm text-ink-muted">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <CertificationsAndAchievements />
      </div>
    </section>
  );
}

function CertificationsAndAchievements() {
  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-2">
      <div>
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Certifications
          </h3>
        </Reveal>
        <div className="mt-5 space-y-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.06}>
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <div>
                    <h4 className="font-display text-base font-semibold text-ink">{cert.title}</h4>
                    <p className="mt-0.5 font-mono text-xs text-ink-faint">
                      {cert.issuer} · {cert.period}
                    </p>
                    <p className="mt-2 text-sm text-ink-muted">{cert.detail}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Achievements
          </h3>
        </Reveal>
        <div className="mt-5 space-y-4">
          {achievements.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-start gap-3">
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <h4 className="font-display text-base font-semibold text-ink">{item.title}</h4>
                    <p className="mt-2 text-sm text-ink-muted">{item.detail}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
