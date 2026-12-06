# Audit report — Phase 5 (tests and audits)

Date: 6 December 2026 · Branch: `feature/tests-audits` · Build: Astro 7.4.14, static output, 13 pages.
To run every check again: `npm run audit`.

## Summary

| Check | Tool | Result |
|---|---|---|
| Types and Astro diagnostics | `astro check` + `tsc --noEmit` | 0 errors · 0 warnings · 0 hints |
| Content guard on `dist/` | `scripts/check-content.mjs` (runs with every build) | clean: no `PFE`, `GitLab CI`, `Lorem`, `TODO`, `undefined`, `NaN`, `[object Object]` |
| End-to-end tests | Playwright, Chromium + WebKit × 390×844 / 768×1024 / 1440×900 | **494 passed** · 10 skipped (by design, see below) · 0 failed |
| Accessibility | `@axe-core/playwright`, every page + story dialog, terminal and form open | 0 serious / critical violations |
| Lighthouse (mobile) | Lighthouse CI 0.16.1, 3 runs per page, median | all thresholds met (table below) |
| HTML validation | `html-validate` 11.23.0, recommended preset | 0 errors (2 rules off, see below) |
| Links | `scripts/check-links.mjs` | 627 internal references OK · 3 external OK · LinkedIn = 999 (blocks robots, checked by hand) |
| Security headers | `tests/headers.spec.ts` with the real `public/_headers` | 0 CSP violations on all pages and interactions |
| Dependencies | `npm audit` | production: 0 vulnerabilities · dev only: 4 moderate (see below) |
| JavaScript weight | gzip of `dist/_astro/*.js` | 7.2 KB total (budget 40 KB) |

## What the Playwright suite covers

Every test runs in Chromium and WebKit (Safari's engine) at the three sizes.

- **Every route** (13): loads, exactly one `h1`, no console errors, no horizontal overflow
  (`scrollWidth <= clientWidth`), skip link first, axe clean, full-page screenshot.
- **Navigation**: every header link (desktop nav or mobile pills) reaches its page; logo goes home;
  "Next stage" chains Services → Contact; current page marked with `aria-current`.
- **Story dialog**: opens from cards (Home, /challenges) and "→ story" links (/experience); URL becomes
  `/challenges/<slug>`; closes with ✕, Esc, backdrop and browser Back; focus returns to the card;
  Previous / Next wrap around on /challenges only; direct visit renders the full page; works as a plain link
  without JavaScript.
- **Terminal**: tab (desktop/tablet) or round button (mobile) and the About button; `help`, `services`
  (+ link), `challenges` (+ link), `date`, `vibe-check`, unknown command, `clear`, history ↑/↓,
  case-insensitive, 200-character limit, typed HTML shown as text; Esc closes and returns focus.
- **Quiz**: score and every verdict (incomplete, 5, 3–4, 0–2), toggling an answer off.
- **Contact form** (network mocked, nothing is sent): inline errors and focus on the first invalid field,
  `?resume=1` pre-checks the resume box, both checkboxes sent as yes/no, button disabled while sending,
  success and error messages, network failure, honeypot.
- **SEO**: title, description, canonical, Open Graph / Twitter card, favicons, heading order without skipped
  levels, `robots.txt`, sitemap (all pages, no 404).
- **Motion**: stage dots light up on scroll; nothing animates with `prefers-reduced-motion: reduce`.

Skipped on purpose (10): mobile-only checks on tablet/desktop projects (active pill), desktop-only checks on
mobile (backdrop click, sticky tab, stage-dot reveal).

## Lighthouse (mobile, median of 3 runs)

Thresholds (CLAUDE.md §5): Performance ≥ 95 · Accessibility 100 · Best Practices 100 · SEO 100.

| Page | Performance | Accessibility | Best Practices | SEO | LCP |
|---|---|---|---|---|---|
| / | 96 | 100 | 100 | 100 | 2.6 s |
| /services | 99 | 100 | 100 | 100 | 0.8 s |
| /challenges | 100 | 100 | 100 | 100 | 0.8 s |
| /challenges/migration | 100 | 100 | 100 | 100 | 0.8 s |
| /challenges/storage | 99 | 100 | 100 | 100 | 0.8 s |
| /challenges/release | 100 | 100 | 100 | 100 | 0.8 s |
| /challenges/appliance | 99 | 100 | 100 | 100 | 0.8 s |
| /challenges/network | 99 | 100 | 100 | 100 | 0.8 s |
| /experience | 100 | 100 | 100 | 100 | 0.8 s |
| /labs | 100 | 100 | 100 | 100 | 0.8 s |
| /about | 97 | 100 | 100 | 100 | 2.6 s |
| /contact | 100 | 100 | 100 | 100 | 0.8 s |
| /404 | 100 | 100 | 100 | 66 (*) | 0.8 s |

(*) The 404 page is `noindex` on purpose, so the "page is crawlable" SEO audit cannot pass there; SEO is
not asserted on that page only.

Home and About are the two pages with the photo: it is their largest element (LCP). Fixed during this
phase:
- the About photo was lazy-loaded although it is at the top of the page → now loaded with high priority;
- CSS was split into 5–8 small render-blocking files per page → one shared stylesheet (10 KB gzipped).

## HTML validation

Fixed: an `h3` inside a `span` (About › education), `autocomplete` on the honeypot checkbox, and the
terminal form without a submit button (a hidden one is now present; Enter still runs the command).

Two rules are turned off in `.htmlvalidate.json`, on purpose:
- `unique-landmark`: the desktop and mobile headers are both in the HTML, but only one is displayed at a
  time (the other is `display: none`, so screen readers never see both). html-validate cannot read CSS;
  axe, which runs in the browser, reports no landmark problem.
- `no-redundant-role`: `role="list"` on styled lists is deliberate: Safari/VoiceOver drops the list
  semantics of `<ul>`/`<ol>` when bullets are removed.

## Links

- Internal: 627 `href` / `src` / `srcset` references and `#anchors` in 13 pages (story templates included).
- External: GitHub profile, DevOps club Instagram and Facebook → 200.
- LinkedIn answers `999` to any automated request: reported as a warning. The profile URL is the one in
  CONTENT.md.

## Dependencies added in this phase (dev only)

| Package | Version | Why |
|---|---|---|
| `@lhci/cli` | 0.16.1 | Lighthouse CI: runs Lighthouse on `dist/` and enforces the thresholds |
| `html-validate` | 11.23.0 | offline HTML validator for `dist/` (version from 26 Nov 2026, not the one published hours before) |

Link check and content check are small scripts in `scripts/`, with no dependency.
WebKit for Playwright was downloaded into the user cache (`npx playwright install webkit`).

`npm audit` reports 4 moderate advisories, all in `@lhci/cli`'s dev tooling (an old `glob` through
`chrome-launcher` → `rimraf`). Not shipped to the site; the only "fix" npm offers is downgrading `@lhci/cli`
to 0.3.3. To watch when a new `@lhci/cli` is released.

## Notes on WebKit

- WebKit applies `upgrade-insecure-requests` to `http://localhost` (Chromium does not), which breaks the
  local http preview. The CSP test drops that directive for WebKit only; production is https.
- Playwright's WebKit on Windows does not move focus to links with Tab (like Safari's default). For WebKit
  the skip-link test checks that it is the first focusable element in the page; Chromium uses the real Tab key.

## Screenshots

`test-results/screens/<browser>-<width>/` (git-ignored, regenerated by `npm test`):
`chromium-390`, `chromium-768`, `chromium-1440`, `webkit-390`, `webkit-768`, `webkit-1440`.
Each folder has one full-page screenshot per route and `interaction-*.png` (story dialog, terminal, quiz,
form errors, form success).
