"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

const QUERY = `SELECT * FROM developers\nWHERE name = 'Shashwat Shukla';`;

const RESULT_LINES = [
  `{ "role": "Software Developer & Data Analyst",`,
  `  "stack": ["Java", "Python", "SQL", "JS", "Power BI"],`,
  `  "location": "Lucknow, India",`,
  `  "status": "open_to_work",`,
  `  "focus": "code + data \u2192 decisions" }`,
];

function TerminalPanel() {
  const [typed, setTyped] = useState("");
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    let i = 0;
    const typeInterval = setInterval(() => {
      i++;
      setTyped(QUERY.slice(0, i));
      if (i >= QUERY.length) {
        clearInterval(typeInterval);
        setTimeout(() => setShowResult(true), 400);
      }
    }, 28);
    return () => clearInterval(typeInterval);
  }, []);

  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[11px] text-ink-faint">query.sql</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        <p className="whitespace-pre-wrap text-ink">
          <span className="text-accent">&gt;</span> {typed}
          {!showResult && <span className="ml-0.5 inline-block h-4 w-2 animate-blink bg-accent align-middle" />}
        </p>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-3 border-t border-border-muted pt-3 text-ink-muted"
          >
            {RESULT_LINES.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.12 }}
              >
                {line}
              </motion.p>
            ))}
            <p className="mt-3 text-[11px] text-ink-faint">
              1 row returned <span className="text-amber">·</span> 12ms
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const spotX = useSpring(mouseX, { damping: 30, stiffness: 90 });
  const spotY = useSpring(mouseY, { damping: 30, stiffness: 90 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-border pt-16 lg:pt-0"
    >
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" style={{ backgroundSize: "44px 44px" }} />
      <motion.div
        className="pointer-events-none absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[90px]"
        style={{ left: spotX, top: spotY }}
      />
      <div className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-amber/10 blur-[100px]" />

      <div className="container relative grid gap-14 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:py-0">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs text-ink-muted">{profile.availability}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-3 font-display text-xl font-medium text-gradient sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg">
              <a href="#projects">
                View Work <ArrowDown className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={profile.resumeUrl} download>
                <Download className="h-4 w-4" /> Resume
              </a>
            </Button>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 font-mono text-sm text-ink-muted transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" /> Say hello
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center lg:justify-end"
        >
          <TerminalPanel />
        </motion.div>
      </div>
    </section>
  );
}
