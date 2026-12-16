# Malak Ben Hassine — Portfolio

Personal portfolio of **Malak Ben Hassine**, Software Engineer (Full-Stack, Applied AI & DevOps).

Built with **Next.js 15 (App Router)**, **TypeScript (strict)**, **Tailwind CSS v4** and **Simple Icons** (tree-shaken, server-rendered). No client-side animation library: the page is static HTML apart from the contact form.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Page structure

Hero → Engineering impact → Behind the architecture → My journey → Beyond the code → From concept
to production → Experience → Skills → Projects → Education → Credentials → Contact.

The page is built to answer a recruiter in a few scrolls: what was delivered and what it changed,
how the systems are actually put together, how the work is done, and only then the lists. Every
claim is checked against the linked repository or the CV; work without public code (the
AnalyseImpacte internship at Capgemini Engineering) carries no repository link.

## Project structure

```
src/
├── app/                  # layout (SEO metadata), page (JSON-LD), OG image, icon, robots, sitemap
├── components/
│   ├── sections/         # One component per page section
│   ├── architecture/     # Interactive system diagrams — client components
│   ├── projects/         # Project card, grid with filters, architecture preview
│   ├── contact/          # Contact form (Formspree / mailto fallback) — client component
│   ├── layout/           # Navbar, Footer
│   └── ui/               # Section, ButtonLink, TechIcon sprite, RevealObserver, NewTabHint + icons
├── data/                 # All site content — edit text here, not in components
└── lib/                  # Types, site config, button styles, tech icon mapping, helpers
```

## Design system

Tokens live in `src/app/globals.css` (`@theme static` — `static` keeps the accents that are only
referenced through inline `var()` values from being tree-shaken away). Six colours, and nothing else:

| Token | Usage |
| --- | --- |
| `paper` #F6F3F0 / `card` #FFFFFF | Page background and card surface |
| `primary` #873F57 / `secondary` #C99A8A | The two accents: section washes, dots, chips, card shadows |
| `soft` #E9DDE0 | The washes behind the hero |
| `ink` #29272C / `body` / `muted` | Headings / body text / secondary text (ink thinned into paper) |
| `line` / `line-strong` | Hairlines (ink thinned into paper) |
| `accent` / `accent-dark` / `accent-soft` | Buttons, links and the focus ring (primary) |

Each section owns one accent: `<Section tint="primary">` sets `--tint`, and the `.tinted` class
derives `--tint-deep` from it (`color-mix` with ink) for text that has to stay readable on paper.

Typography: Geist Sans for text, Geist Mono for labels and dates, and Instrument Serif
(`font-display`) for the name and the statement that open the page.

Component classes: `.card` (every panel), `.chip` (every small label), `.tinted` (derives
`--tint-deep`), `.section-wash` (the accent gradient behind a section), `.glow` (the drifting washes
behind the hero), `.connector` (an SVG line that draws itself when its section arrives),
`.diagram-node` (a box in an architecture diagram), `.accordion` (the experience cards).

### Motion

| Where | How |
| --- | --- |
| Hero | The signature: `[data-sig]` elements rise, `[data-sig="name"]` lifts from behind its baseline, `[data-sig="mask"]` reveals the portrait through its arch. It plays on the first page of a browsing session only — an inline script in the layout marks `data-intro="seen"` on `<html>` before the first paint, and the CSS is gated on its absence |
| Everything below | `[data-reveal]` rises as it scrolls in, driven by `RevealObserver` |
| Connectors | SVG lines carry `pathLength="1"` and draw themselves when their section arrives; drawn by default, so they are never missing without JavaScript |
| Accordions | `<details>` with `interpolate-size: allow-keywords`, so the height animates where the browser supports it and snaps where it does not |
| Stagger | `--d` on an element delays it by `--d × 80ms` |
| Always on | The hero colour washes drifting (`.glow`) and the availability dot |

`RevealObserver` marks elements in an effect, after hydration, and the hidden start state lives
behind the `reveal-ready` class it adds to `<html>` — so without JavaScript nothing is ever hidden.
It does nothing at all under `prefers-reduced-motion: reduce`.

## Configuration

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical, Open Graph and sitemap (falls back to the Vercel production URL). |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID. If empty, the contact form opens the visitor's email app instead. |

## Content

- **CV**: `public/cv/Malak-Ben-Hassine-CV.pdf`.
- **Portrait**: `public/images/malak-profile.webp` (referenced in `src/data/profile.ts` and imported in `src/components/sections/Hero.tsx`). To replace it, keep the same file name, or update both.
- **Project links**: add a `{ kind: "demo" }` link in `src/data/projects.ts` to show a live demo next to the source code.
- **Technology logos**: map a technology name to a Simple Icons export in `src/lib/techIcons.ts` (a neutral glyph with no text is shown otherwise). Logos are drawn once in a page sprite (`TechIconSprite`) and referenced with `<use>`.
