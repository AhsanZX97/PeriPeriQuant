## Pepes Peri Peri Quant — Architecture (React)

This project is a simple **React** website. Keep it easy to change, easy to add pages, and fast to iterate on.

## Principles

- Prefer clarity over cleverness.
- Ship small changes frequently.
- Pages are mostly static content (copy + simple UI).
- The best feature is a big “Join the Discord” button.

## Suggested structure

If using a standard React app layout:

- `src/pages/`: route-level pages (Home, About, Team, Careers, Contact, FAQ, Legal-ish)
- `src/components/`: reusable UI (Header/Nav, Footer, PageLayout, CTAButton, Card, Section)
- `src/content/`: optional content objects (team members, job posts, FAQs) to keep pages tidy
- `src/assets/`: logos, illustrations, etc.

## Routing

Use one of:

- **React Router** (classic SPA routing), or
- A simple “single page + sections” approach if we want ultra-minimal.

Either way, keep URLs predictable:

- `/` (Home)
- `/about`
- `/team`
- `/careers`
- `/contact`
- `/faq`
- `/legal-ish` (or `/disclaimer`)

## Content model (lightweight)

Recommended: define content in plain JS/TS objects so it’s easy to tweak during vibe coding.

- Team members: name, role, short bio, optional links
- Jobs: title, tagline, “you will probably…”, “nice if…”, how to apply (Discord)
- FAQs: question, answer

## “Join Discord” integration

- Put the Discord invite URL in a single config location (one constant).
- Add CTAs in:
  - Header nav
  - Home hero
  - Careers apply section
  - Footer

## Styling

Any of these are fine:

- CSS Modules
- Tailwind
- Styled-components
- Plain CSS

Pick one and keep it consistent. Favor a modern, clean look with playful copy.

## Deployment

Keep deployment simple (any static hosting works):

- Vercel / Netlify / GitHub Pages (depending on tooling)

## What we intentionally avoid

- Over-engineering
- Heavy docs
- “Enterprise” folder structures for a joke company site
