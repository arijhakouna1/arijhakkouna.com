# arijhakkouna.com

Professional portfolio of Arij Hakkouna, DevOps Engineer in Tunis (AH Services).
Static site built with [Astro](https://astro.build), TypeScript strict, plain CSS. No UI framework.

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
npm run lighthouse       # Lighthouse CI, mobile, 3 runs per page: Performance ≥ 95, other categories 100
npm run lighthouse:release  # build + Lighthouse at ≥ 95: run it before every production release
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

## Environment

| Name | Kind | Where | Notes |
|---|---|---|---|
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | variable | GitHub Environments `preview` and `production` | Web3Forms access key, public by design (it is in the HTML). Without it the form shows the error message. |
| `SITE_URL` | variable (optional) | GitHub Environment `production` | Public address for canonical URLs, sitemap, robots.txt and the social image. Empty = `https://arijhakkouna.com`. Temporary value until the domain exists: the `pages.dev` address. |
| `CLOUDFLARE_API_TOKEN` | secret | GitHub Environments `preview` and `production` | Custom token: Account → Cloudflare Pages → Edit, this account only. |
| `CLOUDFLARE_ACCOUNT_ID` | secret | GitHub Environments `preview` and `production` | Cloudflare account ID. |

The site is built in GitHub Actions and uploaded to Cloudflare Pages (Direct Upload): Cloudflare does not build it.
For a local build with a working form, put the key in `.env` (git-ignored), see `.env.example`.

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
.github/             CI, deploy, Dependabot, CODEOWNERS, PR template
scripts/             generate-brand-assets.mjs
tests/               Playwright + axe-core
reference/           mockups, diagrams, terminal spec, logo (inputs, not shipped)
```

## Git workflow

`feature/<name>` → pull request into `develop` (preview) → pull request into `main` (production, after approval).
No direct commits to `main` or `develop`. Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `test:`).

## Deploy

Cloudflare Pages project `arijhakkouna`, deployed by GitHub Actions (`.github/workflows/`):

| Workflow | When | What |
|---|---|---|
| `ci.yml` | pull request into `develop` or `main` | jobs `quality` (check, build + content check, HTML, links, `npm audit`), `e2e` (Playwright + axe), `lighthouse`, `secret-scan` (gitleaks, full history) |
| `deploy.yml` | push to `develop` | preview deploy, environment `preview` |
| `deploy.yml` | push to `main` | production deploy, environment `production`, waits for Arij's approval |

In CI, Lighthouse Performance must be ≥ 90 (GitHub runners vary); locally, `npm run lighthouse:release` keeps ≥ 95.
Secrets are stored in GitHub (Settings → Environments) only, never in this repository.
