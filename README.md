# Portfolio — Pablo Bermejo

[![Live site](https://img.shields.io/badge/Live%20site-dimetuuna.github.io-111111?style=for-the-badge&logo=github&logoColor=white)](https://dimetuuna.github.io/portfolio/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)
[![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?style=flat-square&logo=playwright&logoColor=white)](https://playwright.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)

A bilingual (EN/ES) personal portfolio built with Next.js 16, React 19, Tailwind CSS v4 and TypeScript. The layout is editorial rather than templated: oversized display type, a paper-white ground and a full-bleed animated portrait.

![The portfolio homepage on desktop](docs/site-desktop.png)

**Live site → https://dimetuuna.github.io/portfolio/**

## What it is

- **Two languages, two routes** — `/en` and `/es` with locale-aware routing, a language switcher that keeps the current path and hash, and correct `hreflang` metadata.
- **Selected work** — project cards with covers, filters and a detail page per project, each linking to the live demo and the source.
- **Experience** — professional background and education, summarised from the CV.
- **Contact** — an email link, with no backend and no form.
- **Static output** — the whole site is exported at build time and served from GitHub Pages.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop view](docs/site-desktop.png) | ![Mobile view](docs/site-mobile.png) |


## Projects

Every project below is a real, running application with a live demo and its source in the open. The short version of the same list lives in my [GitHub profile README](https://github.com/dimetuuna/dimetuuna).

| Project | What it does | Stack | Live |
| --- | --- | --- | --- |
| [REST Countries API](https://github.com/dimetuuna/rest-countries-api) | Country explorer with search, region filter, detail pages and border navigation | React 19, TypeScript, Vite | [Live site](https://rest-countries-api-fawn-delta.vercel.app) |
| [Weather App](https://github.com/dimetuuna/weather-app) | Live forecasts with unit switching, browser geolocation and IP fallback | Vite, vanilla JavaScript | [Live site](https://weather-app-dimetuuna-gmailcoms-projects.vercel.app) |
| [Interactive Card Details Form](https://github.com/dimetuuna/interactive-card-details-form) | Card form with a live preview and per-field validation, no build step | Vanilla HTML, CSS, JavaScript | [Live site](https://live-preview-panel.vercel.app) |
| [Multi-step Form](https://github.com/dimetuuna/multi-step-form) | Four-step subscription flow with validation, add-ons and an order summary | Vite, TypeScript, Vitest | [Live site](https://multi-step-form-phi.vercel.app) |
| [Intro Section with Dropdown Navigation](https://github.com/dimetuuna/intro-section-dropdown-navigation) | Dropdown navigation that collapses into an accessible mobile menu | Semantic HTML, modern CSS, vanilla JavaScript | [Live site](https://intro-deploy-ten.vercel.app) |
| [Blog Preview Card](https://github.com/dimetuuna/blog-preview-card) | Blog card with hover and focus states, fluid typography and semantic HTML | Semantic HTML, modern CSS | [Live site](https://blogpreviewcard-dimetuuna.netlify.app/) |
| [Rock, Paper, Scissors](https://github.com/dimetuuna/rock-paper-scissors-game) | Game against the computer with a score that survives a refresh | React 19, Vite, Vitest | [Live site](https://rock-paper-scissors-master-peach.vercel.app) |

## Tech stack

- [Next.js 16](https://nextjs.org) with a static export (`output: 'export'`)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com) for unit and component tests
- [Playwright](https://playwright.dev) for end-to-end tests and axe accessibility scans

## Getting started

Requires Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev        # dev server
npm run build      # production build
npm run start      # serve the build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # unit tests (Vitest)
npm run test:e2e   # end-to-end tests (Playwright)
```

The root URL redirects to `/en`. For the end-to-end suite, install the browser once:

```bash
npx playwright install chromium
```

## Content

Everything the site says lives in `content/`, away from the components:

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, email, location, site URL, GitHub and social links. |
| `content/dictionaries/en.ts` | English copy. |
| `content/dictionaries/es.ts` | Spanish copy. |
| `content/projects.ts` | The seven projects: summaries, services, context, tools, covers and demo/repo links. |
| `content/experience.ts` | Professional experience and education. |
| `content/stack.ts` | Languages, frameworks, tools, testing and spoken languages. |

The copy is real, based on the CV and on the public repositories at `github.com/dimetuuna`. The covers are screenshots of the deployed demos. The public URL is set with `NEXT_PUBLIC_SITE_URL`; the deploy workflow sets it automatically.

### Changing the name and identity

1. Edit `content/site.ts` (`firstName`, `lastName`, `displayName`, `fullName`, `email`, `location`, `url`, `github`, `socials`).
2. Update `content/dictionaries/*` (role, tagline, meta title and description, contact copy).
3. Replace `public/videos/portrait.mp4` with your own animated portrait (square, no audio). The hero loops it and pauses it under `prefers-reduced-motion`. The old `public/images/portrait.webp` is kept as the static fallback.
4. Update `app/icon.svg` and the text in `app/[locale]/opengraph-image.tsx` if you want your own social image.

### Adding or changing a project

1. Add an entry in `content/projects.ts` with a unique `slug`.
2. Put the cover in `public/images/work/{slug}.webp` (1600×1000).
3. Add `summary` and `services` in both languages, plus `liveUrl` (demo) and `repoUrl` (GitHub).
4. If the image is missing, a fallback artwork is shown — the layout never breaks.

A weekly workflow checks that every public repository tagged `portfolio` has a card in `content/projects.ts`, and opens an issue when one is missing.

## Languages

- Static routes `/{locale}` and `/{locale}/work/{slug}` with `en` and `es`.
- The language switcher keeps the path and the hash.
- `<html lang>` follows the locale and the metadata carries `hreflang`.
- The dictionaries are shape-checked in `content/content.test.ts`.

## Motion and accessibility

- Every animation uses `transform`, `opacity` or `clip-path`.
- `prefers-reduced-motion` is honoured through a dedicated hook (`lib/useReducedMotion.ts`) and a media query.
- The content stays visible with JavaScript disabled — the animated wrappers reset in a `<noscript>` block.
- Visible focus, a skip link, a mobile menu with a focus trap, an accordion with `aria-expanded` and filters with `aria-pressed`.
- axe runs against `/en`, `/es` and a project detail page.

## SEO

- `app/sitemap.ts` generates the home page and every project detail in both languages.
- `app/robots.ts` points at the sitemap.
- Open Graph images are generated per locale in `app/[locale]/opengraph-image.tsx`.
- JSON-LD `ProfilePage` and `Person` in the layout.

## Deploy

The site is published to GitHub Pages by `.github/workflows/deploy-pages.yml` on every push to `master`. The workflow runs lint, typecheck, tests and a static Next.js export.

**https://dimetuuna.github.io/portfolio/**

For the deploy to run, set GitHub Pages to use **GitHub Actions** as the source. There are no required environment variables outside the workflow.

## Content checklist

Before publishing, go through `docs/content-checklist.md`.

## Legal note

The design is inspired by a public Dribbble shot, but the code, the copy, the portrait and the covers are Pablo Bermejo's own. No name, photo or case study from the original author is reused.

## Author

Built by [Pablo Bermejo](https://github.com/dimetuuna).
