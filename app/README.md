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

## CV upload (Discord webhook)

**Important:** the Discord webhook URL must never be exposed to the browser.

**No-key hardening (always on):** honeypot field (`company_site`, must stay empty), timestamp when the modal opens (`cv_form_started_at`) so submits faster than **~2.5s** or older than **1 hour** are rejected, **User-Agent** must look like a real browser (length ≥ 12), **`Content-Length`** cannot wildly exceed the PDF cap, only the **`cv`** file part is accepted, plus existing **PDF magic bytes** and **per-IP daily** limits. Tune with `CV_MIN_SUBMIT_MS` and `CV_MAX_FORM_AGE_MS` in `.env`.

- **Local dev:** `server/cv-server.mjs` handles `POST /api/cv` (same validation + Discord forward as production).
- **Production (Vercel):** `api/cv.ts` is a serverless function at `/api/cv`. You do **not** run `cv-server` on Vercel.

1) Copy env file and set your webhook:

```bash
copy .env.example .env
```

Edit `.env` and set `DISCORD_WEBHOOK_URL`.

2) Run both the Vite app + CV server locally:

```bash
npm run dev:full
```

This uses `concurrently` so **Windows/macOS/Linux** all start both processes. The app calls `/api/cv` and Vite proxies it to `http://localhost:4174`.

### Deploy on Vercel

1. In Vercel: set **Root Directory** to `app` (this repo’s Vite project).
2. Add **Environment Variables** (Production + Preview as you prefer):
   - `DISCORD_WEBHOOK_URL`
   - Optional: `CV_MAX_UPLOADS_PER_DAY`, `CV_MAX_FILE_SIZE_BYTES`, `CV_MIN_SUBMIT_MS`, `CV_MAX_FORM_AGE_MS`
3. Deploy. The SPA rewrite lives in `vercel.json`; `/api/cv` is handled by `api/cv.ts`.

**Limits:** Vercel request body size caps apply (often ~4.5MB on Hobby). If uploads fail with 413, lower `CV_MAX_FILE_SIZE_BYTES` (for example `4194304`) or upgrade plan.

**Rate limiting:** the current per-day limit uses in-memory storage. On Vercel that resets across cold starts and is not reliable at scale. For a serious launch, use something like **Upstash Redis** + a fixed window counter keyed by IP (or by captcha session).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build (runs `tsc -b` first)
- `npm run preview` — preview the production build
- `npm run lint` — run eslint
- `npm run cv:server` — run the CV upload server only
- `npm run dev:full` — run CV server + Vite via `concurrently`

## Project layout

```
api/
  cv.ts          Vercel serverless: POST /api/cv → Discord webhook
server/
  cv-server.mjs  Local Express server for /api/cv (dev proxy target)
src/
  assets/          logo + team photos
  components/
    ui/            Button, Card, Section, Badge, link buttons
    layout/        Header, Footer, PageLayout
    cv/            Send CV modal + upload component
    discord-button legacy (no longer used)
  config/site.ts   site name, tagline, Discord URL, nav links
  content/         team, jobs, faqs (plain TS objects)
  pages/           home, about, team, careers, contact, faq, legal-ish, not-found
  App.tsx          routes
  main.tsx         BrowserRouter + entry
```

## Discord link

The site still keeps a Discord URL in `src/config/site.ts`, but CTAs now use **Send CV** instead of linking directly.

## Adding a team member

Drop their photo into `src/assets/`, then add a new entry to `src/content/team.ts`.

## Adding a job

Add a new entry to `src/content/jobs.ts`. The Careers page renders them automatically.

## Vibe philosophy

Build fast. Ship loud. Keep the button big and red.
