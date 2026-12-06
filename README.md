# Riwas Law Firm — Arabic Corporate Website

A cinematic, fully Arabic (RTL) corporate website for a fictional Saudi law firm, **رِوَاس (Riwas)**.
It features a full-screen video hero, scroll-driven GSAP animation, a seven-service catalogue with detail pages, an articles section, and a working contact form backed by Supabase.

> This is a portfolio/design project. The firm, its lawyers, statistics, phone number and address are fictional.

**Tagline:** «نصنع للحق طريقاً ونمنح الثقة أساساً» — *"We build a path for justice and lay trust as its foundation."*

---

## Features

- **Cinematic intro** — a logo curtain reveal followed by a full-screen architectural video hero (plays once per browser session).
- **GSAP + ScrollTrigger** — staggered text reveals, parallax sections, slow video zoom on scroll.
- **Arabic-first, RTL** throughout, with Amiri (headings) and Tajawal (body) typography.
- **Content-driven pages** — all copy lives in a single typed file (`src/data/content.ts`).
- **Contact form** saving messages to Supabase with Row Level Security (insert-only for visitors).
- **SEO** — Arabic meta tags, Open Graph tags and `LegalService` JSON-LD structured data.
- **Accessibility & performance** — respects `prefers-reduced-motion`, lazy-loaded routes (code splitting), lazy images, compressed videos with a poster frame.
- **Graceful degradation** — if Supabase is not configured, the site still runs and the form shows an error message instead of crashing.

## Pages

| Route | Description |
|---|---|
| `/` | Home: video hero, manifesto, stats, city interlude, services, latest articles, CTA |
| `/about` | Firm story, values, 25-year timeline |
| `/services` and `/services/:slug` | Seven legal services, each with its own detail page |
| `/team` | Lawyer profiles |
| `/sectors` | Six business sectors served |
| `/insights` and `/insights/:slug` | Six full legal articles |
| `/contact` | Contact form, contact details, embedded map |
| `*` | Custom 404 page |

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · GSAP · React Router · Supabase · lucide-react

**Brand palette:** charcoal `#12100C` · champagne gold `#C9B37E` · ivory `#F6F1E7`

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure the contact form
cp .env.example .env      # then fill in your Supabase URL and anon key

# 3. Start the dev server
npm run dev

# 4. Type-check, lint and build for production
npm run typecheck
npm run lint
npm run build
```

### Supabase setup (for the contact form)

1. Create a free project at [supabase.com](https://supabase.com).
2. Run the SQL in [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates the `contact_messages` table and enables Row Level Security so visitors can **insert only** (they cannot read, edit or delete messages).
3. Put your project URL and anon (public) key in `.env`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Read the received messages from the Supabase dashboard (Table Editor).

## Deploying to GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Push the project to a GitHub repository (default branch `main`).
2. In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. (Optional) Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Settings → Secrets and variables → Actions** so the contact form works on the live site.
4. Push to `main` — the site is built and published automatically.

The workflow builds with `VITE_BASE=/<repository-name>/`, and `npm run build` also writes a `404.html` copy of `index.html` so deep links (e.g. `/services/labor`) keep working on refresh. For Netlify or Cloudflare Pages, no extra setup is needed (`public/_redirects` is included); build with the default base `/`.

## Project structure

```
├── index.html                # RTL, Arabic SEO, JSON-LD
├── public/
│   ├── favicon.svg
│   ├── _redirects            # SPA fallback for Netlify / Cloudflare Pages
│   └── videos/               # hero + city videos, hero poster
├── supabase/schema.sql       # contact_messages table + RLS policy
├── .github/workflows/        # GitHub Pages deployment
└── src/
    ├── App.tsx               # routing, lazy loading, 404
    ├── index.css             # brand styles and animations
    ├── components/           # Header, Footer, IntroCurtain
    ├── data/content.ts       # all site content
    ├── lib/                  # gsap setup, scroll reveal, navigation, intro state, supabase client
    └── pages/                # Home, About, Services, Team, Sectors, Insights, Contact
```

## Media credits

- Hero video: Pexels (video 6265682), Pexels License.
- City video: Mixkit (video 30544), Mixkit License.
- Photography: Pexels, Pexels License.

Both licences allow free commercial use without attribution; credits are listed here as a courtesy. Videos were re-encoded to a smaller size for faster loading.

---

Made by **LAMIA ALSHAMMARI**
