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
npx playwright install chromium webkit   # once: test browsers, downloaded into your user cache
npm test                 # Playwright: Chromium + WebKit × 390×844, 768×1024, 1440×900
npm run check:html       # html-validate on dist/ (config: .htmlvalidate.json)
npm run check:links      # internal links + anchors, external links (LinkedIn blocks robots: warning only)
npm run lighthouse       # Lighthouse CI, mobile, 3 runs per page, CLAUDE.md §5 thresholds
npm run audit            # everything above, in order (check, build, html, links, tests, Lighthouse)
```

`npm run build` also runs `scripts/check-content.mjs`: the build fails if `dist/` contains `PFE`,
`GitLab CI`, `Lorem`, `TODO`, `undefined`, `NaN` or `[object Object]`.
Lighthouse reports are written to `.lighthouseci/reports/` (git-ignored, never uploaded).

The suite builds the site, then checks every route at the three viewports, in Chromium and WebKit: one `<h1>`, no horizontal
scroll, skip link first in the tab order, zero serious/critical axe-core violations, no console errors.
Screenshots are written to `test-results/screens/<browser>-<width>/<page>.png` (git-ignored).
Other suites: interactions (story dialog, terminal, quiz, form with a mocked Web3Forms), SEO (meta,
canonical, social card, heading order, sitemap, robots) and security headers: `tests/headers.spec.ts`
applies `public/_headers` to the preview server and fails on any CSP violation.

## Brand images

`public/og.png` (1200×630 social card, no photo), `public/favicon-32.png` and `public/apple-touch-icon.png`
are generated from the logo mark and the self-hosted fonts:

```bash
npm run brand:assets
```

## Security headers

`public/_headers` (Cloudflare Pages) sets a strict CSP: `script-src` and `style-src` are `'self'` only, so
the build never inlines scripts or styles (`astro.config.mjs`: `inlineStylesheets: 'never'`,
`assetsInlineLimit: 0`) and components never use `style="…"` (accent colours are classes, `.bg-*`).
Allowed third parties: Web3Forms (`api.web3forms.com`, form) and Cloudflare Web Analytics
(`static.cloudflareinsights.com`, `cloudflareinsights.com`). Adding any other one means updating the CSP.
`Permissions-Policy` keeps `interest-cohort=()` as specified; Chrome logs a harmless warning for it.

## Environment

| Name | Where | Notes |
|---|---|---|
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | Cloudflare Pages build env | Web3Forms access key, public by design. Without it the form shows the error message. |

Cloudflare Web Analytics is enabled in the Cloudflare dashboard (automatic setup for Pages): no token in this repo.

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
public/              favicons, og.png, robots.txt, _headers
scripts/             generate-brand-assets.mjs
tests/               Playwright + axe-core
reference/           mockups, diagrams, terminal spec, logo (inputs, not shipped)
```

## Git workflow

`feature/<name>` → pull request into `develop` (preview) → pull request into `main` (production, after approval).
No direct commits to `main` or `develop`. Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`).

## Deploy

Cloudflare Pages project `arijhakkouna`, deployed by GitHub Actions. Set up in Phase 6 (`DEPLOY.md`).
Secrets are stored in GitHub (Settings → Environments) and Cloudflare only, never in this repository.
