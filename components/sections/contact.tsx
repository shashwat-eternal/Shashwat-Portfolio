import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/[^0-9+]/g, "")}` },
  { icon: MapPin, label: profile.location, href: undefined },
  { icon: Github, label: "github.com/shashwat-eternal", href: profile.github },
  { icon: Linkedin, label: "linkedin.com/in/shashwat-shukla", href: profile.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" style={{ backgroundSize: "44px 44px" }} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">06 / Connect</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Let&apos;s build something worth measuring.
            </h2>
            <p className="mt-4 text-ink-muted sm:text-lg">
              Open to Software Developer, Python Developer, Data Analyst, and BI roles. If you
              have a system that needs building, or a dataset that needs a story — I&apos;d like to
              hear about it.
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" /> Send an email
                </a>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
            {contactLinks.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/40">
                  <Icon className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate font-mono text-sm text-ink-muted">{item.label}</span>
                </div>
              );
              return item.href ? (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
