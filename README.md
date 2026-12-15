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

Hero → About → Experience → Projects → Skills → Education → Contact.

One card, one accent per section, and entrances that play as you scroll: the content still carries the page. Projects only list work whose source code is public; every claim is checked against the linked repository. The AnalyseImpacte internship (Capgemini Engineering) is summarised inside its Experience entry.

## Project structure

```
src/
├── app/                  # layout (SEO metadata), page (JSON-LD), OG image, icon, robots, sitemap
├── components/
│   ├── sections/         # One component per page section
│   ├── projects/         # Project card
│   ├── contact/          # Contact form (Formspree / mailto fallback) — client component
│   ├── layout/           # Navbar, Footer
│   └── ui/               # Section, ButtonLink, TechIcon sprite, RevealObserver, NewTabHint + icons
├── data/                 # All site content — edit text here, not in components
└── lib/                  # Types, site config, button styles, tech icon mapping, helpers
```

## Design system

Tokens live in `src/app/globals.css` (`@theme static` — `static` keeps the pastels that are only
referenced through inline `var()` values from being tree-shaken away):

| Token | Usage |
| --- | --- |
| `paper` / `card` | Page background and card surface |
| `line` / `line-strong` | Borders |
| `ink` / `body` / `muted` | Headings / body text / secondary text |
| `wine` / `teal` / `clay` / `violet` / `sage` / `amber` | The six accents: section washes, dots, chips, card shadows |
| `accent` / `accent-dark` / `accent-soft` | Buttons, links and the focus ring (wine) |

Each section owns one accent: `<Section tint="teal">` sets `--tint`, and the `.tinted` class derives
`--tint-deep` from it (`color-mix` with ink) for text that has to stay readable on paper.

Component classes: `.card` (every panel), `.chip` (every small label), `.tinted` (derives
`--tint-deep`), `.section-wash` (the accent gradient behind a section), `.glow` (the drifting washes
behind the hero), `.orbit-pill` / `.orbit-link` (the labels flying in around the portrait).

### Motion

| Where | How |
| --- | --- |
| Hero | `[data-enter]` plays a staggered rise on load; the focus-area labels fly in around the portrait (`.orbit-pill`, ≥1024px) and then drift |
| Everything below | `[data-reveal]` rises as it scrolls in, driven by `RevealObserver` |
| Stagger | `--d` on an element delays it by `--d × 90ms` |
| Always on | The hero colour washes drifting (`.glow`), the orbit labels floating, the availability dot |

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
