# Arshad K — AI Engineer Portfolio

A premium, light-themed personal portfolio for an AI Engineer specializing in
Agentic AI, GenAI systems, and enterprise automation. Built with Next.js 14
(App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Highlights

- **Glassmorphic, light UI** with subtle gradients and a refined accent palette
- **Animated hero** with a live "agent orchestrator" diagram
- **Storytelling experience cards** (problem → built → impact) for every project
- **Flagship project showcase** with architecture diagram and live impact metrics
- **Sticky glass navbar** with active-section highlighting
- **Scroll progress bar**, reveal-on-scroll animations, and `prefers-reduced-motion` support
- **Mobile-first responsive** down to 360px
- **SEO-ready** metadata and OpenGraph tags

## Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) — icons
- Inter, Sora, and JetBrains Mono via `next/font/google`

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css         # Theme, glass utilities, scrollbar
│   ├── layout.tsx          # Fonts, metadata
│   └── page.tsx            # Single-page composition
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Awards.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Reveal.tsx          # Scroll-reveal wrapper
│   ├── SectionHeader.tsx
│   └── ScrollProgress.tsx
├── lib/
│   └── data.ts             # All copy lives here — single source of truth
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start the dev server
- `npm run build` — Production build
- `npm run start` — Run the production build
- `npm run lint` — ESLint via `next/core-web-vitals`

## Editing Content

All copy (headlines, projects, experience, skills, awards, contact info) lives
in `lib/data.ts`. Tweak there and the UI updates everywhere.

## Deploy

This is a standard Next.js app. Deploy on
[Vercel](https://vercel.com) with one click — no extra configuration needed.

---

Designed and engineered with care.
