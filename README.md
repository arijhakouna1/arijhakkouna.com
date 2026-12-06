# arijhakkouna.com

Professional portfolio of Arij Hakkouna, DevOps Engineer in Tunis (AH Services).
Static site built with [Astro](https://astro.build), TypeScript strict, plain CSS. No UI framework.

- Rules for contributors (human or AI): [`CLAUDE.md`](CLAUDE.md)
- Every visible text: [`CONTENT.md`](CONTENT.md) → typed copies in `src/content/en/`
- Validated design: `reference/mockups/` (desktop 1440 px, mobile 390 px)

## Requirements

- Node.js LTS ≥ 22.23.4 (Astro 7 minimum) and npm ≥ 10
- git ≥ 2.40

## Run locally

```bash
npm ci            # install the exact versions from package-lock.json
npm run dev       # http://localhost:4321
```

## Check and build

```bash
npm run check     # astro check + tsc --noEmit
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Test

```bash
npx playwright install chromium   # once: downloads the test browser into your user cache
npm test                          # 390×844, 768×1024 and 1440×900
```

The suite builds the site, then checks every route at the three viewports: one `<h1>`, no horizontal
scroll, skip link first in the tab order, zero serious/critical axe-core violations, no console errors.
Screenshots are written to `test-results/screens/<viewport>/<page>.png` (git-ignored).

## Project structure

```
src/
  assets/            Arij's photo (the only photo allowed on the site)
  components/        Astro components, scoped styles
  content/en/        all texts, typed, verbatim from CONTENT.md
  layouts/           BaseLayout: meta, Open Graph, JSON-LD, header, footer
  pages/             one file per route (+ challenges/[slug])
  styles/            tokens.css (design tokens), global.css, fonts.css
  config.ts          SHOW_LANG_SWITCH = false (EN/FR switch hidden in V1)
public/              favicon, robots.txt
tests/               Playwright + axe-core
reference/           mockups, diagrams, terminal spec, logo (inputs, not shipped)
```

## Git workflow

`feature/<name>` → pull request into `develop` (preview) → pull request into `main` (production, after approval).
No direct commits to `main` or `develop`. Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`).

## Deploy

Cloudflare Pages project `arijhakkouna`, deployed by GitHub Actions. Set up in Phase 6 (`DEPLOY.md`).
Secrets are stored in GitHub (Settings → Environments) and Cloudflare only, never in this repository.
