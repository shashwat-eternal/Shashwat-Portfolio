# Shashwat Shukla — Portfolio

A production-ready developer portfolio for **Shashwat Shukla**, Python Developer & Data Analyst.
Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui-style primitives.

## Design concept

The signature element is the **Live Query Console** in the hero — a terminal panel that "runs"
`SELECT * FROM developers WHERE name = 'Shashwat Shukla'` and streams back a JSON profile record,
grounding the whole visual language in SQL/data work rather than a generic developer template.
That idea carries through the page: skills are grouped as query results, projects read as
records, and experience reads as a commit log.

**Palette:** near-black navy background (`#0A0E14`), electric cyan accent (`#00D9FF`), amber
secondary accent (`#FFB366`) for data-viz contrast.
**Type:** Space Grotesk (display), Inter (body), JetBrains Mono (data/labels/code).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before you deploy

1. **Resume PDF** — drop your resume file into `public/Shashwat_Shukla_Resume.pdf`
   (the Hero "Resume" button links to this path). Update the filename in `lib/data.ts`
   (`profile.resumeUrl`) if you name it differently.
2. **Domain** — replace `https://shashwatshukla.dev` in `app/layout.tsx`, `app/sitemap.ts`,
   and `app/robots.ts` with your real deployed domain once you have one.
3. **Favicon / OG image** — add `public/favicon.ico` and an `public/og-image.png`
   (1200×630) if you want a custom social preview card; then reference it in
   `app/layout.tsx` metadata (`openGraph.images`).
4. **Content** — all copy lives in one file: `lib/data.ts`. Edit projects, skills,
   experience, education, certifications, and contact info there; every section
   re-renders automatically.

## Folder structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata, JSON-LD
  page.tsx           Assembles all sections
  globals.css         Design tokens, base styles
  sitemap.ts / robots.ts
components/
  layout/             SideNav, Footer, SectionHeading
  sections/           Hero, About, Skills, Experience, Projects, Education, Contact
  motion/             Reveal (scroll-triggered animation wrapper)
  ui/                 Button, Badge (shadcn-style primitives)
lib/
  data.ts             All content — single source of truth
  utils.ts            cn() classname helper
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No environment variables required.
4. Deploy — done.

## Accessibility & performance notes

- Respects `prefers-reduced-motion`.
- Visible focus rings on all interactive elements.
- Semantic headings and landmark regions throughout.
- Fonts loaded via `next/font` (self-hosted, no layout shift).
- Fully responsive from 360px up, with a dedicated mobile top nav.
