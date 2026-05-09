# Pepe's Peri Peri Quant

The official-ish website for Pepe's Peri Peri Quant. Quant vibes, peri-peri energy, surprisingly clickable.

## Stack

- React 19 + TypeScript
- Vite
- TailwindCSS (custom Pepe's red/yellow/cream theme)
- React Router v7
- lucide-react icons
- shadcn-style UI primitives (cva + tailwind-merge)

## Get going

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build (runs `tsc -b` first)
- `npm run preview` — preview the production build
- `npm run lint` — run eslint

## Project layout

```
src/
  assets/          logo + team photos
  components/
    ui/            Button, Card, Section, Badge, link buttons
    layout/        Header, Footer, PageLayout
    discord-button shared "Join the Discord" CTA
  config/site.ts   site name, tagline, Discord URL, nav links
  content/         team, jobs, faqs (plain TS objects)
  pages/           home, about, team, careers, contact, faq, legal-ish, not-found
  App.tsx          routes
  main.tsx         BrowserRouter + entry
```

## Changing the Discord invite

Edit `src/config/site.ts` — `discordUrl` is the single source of truth and is used by every CTA.

## Adding a team member

Drop their photo into `src/assets/`, then add a new entry to `src/content/team.ts`.

## Adding a job

Add a new entry to `src/content/jobs.ts`. The Careers page renders them automatically.

## Vibe philosophy

Build fast. Ship loud. Keep the button big and red.
