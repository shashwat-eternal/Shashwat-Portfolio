"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SideNav() {
  const [active, setActive] = useState("about");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: fixed side dock */}
      <nav
        aria-label="Section navigation"
        className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 lg:flex"
      >
        <ul className="relative flex flex-col gap-5 pl-5">
          <span className="absolute left-0 top-0 h-full w-px bg-border" />
          <motion.span
            className="absolute left-0 top-0 w-px bg-accent shadow-[0_0_8px_1px_rgba(0,217,255,0.6)]"
            style={{ height: "100%", scaleY: progress, transformOrigin: "top" }}
          />
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="group flex items-center gap-3"
                aria-current={active === link.id ? "true" : undefined}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full border transition-all duration-300",
                    active === link.id
                      ? "scale-125 border-accent bg-accent shadow-[0_0_10px_2px_rgba(0,217,255,0.5)]"
                      : "border-ink-faint bg-transparent group-hover:border-accent"
                  )}
                />
                <span
                  className={cn(
                    "font-mono text-xs uppercase tracking-widest opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-1",
                    active === link.id ? "opacity-100 translate-x-0 text-accent" : "text-ink-muted"
                  )}
                >
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile: top bar */}
      <nav
        aria-label="Section navigation"
        className="fixed inset-x-0 top-0 z-40 flex justify-center border-b border-border bg-bg/85 backdrop-blur lg:hidden"
      >
        <ul className="flex w-full max-w-full gap-1 overflow-x-auto px-3 py-3 text-xs">
          {navLinks.map((link) => (
            <li key={link.id} className="shrink-0">
              <a
                href={`#${link.id}`}
                className={cn(
                  "block whitespace-nowrap rounded-full border px-3 py-1.5 font-mono uppercase tracking-wider transition-colors",
                  active === link.id
                    ? "border-accent/40 bg-accent-soft text-accent"
                    : "border-border text-ink-muted"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
