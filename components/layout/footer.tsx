import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elevated">
      <div className="container flex flex-col items-center gap-4 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold text-ink">{profile.name}</p>
          <p className="font-mono text-xs text-ink-faint">
            © {new Date().getFullYear()} — built with Next.js &amp; Tailwind CSS
          </p>
        </div>
        <div className="flex gap-6 font-mono text-xs uppercase tracking-wider text-ink-muted">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
            LinkedIn
          </a>
          <a href="#about" className="transition-colors hover:text-accent">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
