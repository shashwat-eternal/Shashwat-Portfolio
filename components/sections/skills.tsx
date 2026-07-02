"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/layout/section-heading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-border bg-bg-elevated py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="02 / Stack"
          title="Skills"
          description="Grouped the way I'd query them — by domain, not just a tag cloud."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.08}>
              <div className="h-full rounded-xl border border-border bg-surface p-6">
                <p className="font-mono text-[11px] text-ink-faint">{group.query}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {group.category}
                </h3>
                <div className="mt-5 space-y-4">
                  {group.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-ink">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-faint">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: si * 0.06, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
