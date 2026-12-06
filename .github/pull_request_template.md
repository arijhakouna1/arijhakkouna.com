## What changes

<!-- One or two sentences. Link the phase or topic. -->

## Screenshots

<!-- 390 / 768 / 1440 if the change is visible. CI uploads them as the "playwright" artifact. -->

## Definition of done (CLAUDE.md §5)

- [ ] All visible text comes from `CONTENT.md`, verbatim; nothing invented
- [ ] No secret, token, account ID, internal hostname or company detail in code, commits or this description
- [ ] `npm run check` and `npm run build`: zero errors, zero new warnings
- [ ] Playwright passes on 390×844, 768×1024 and 1440×900 (Chromium + WebKit), no horizontal scroll
- [ ] axe-core: zero serious / critical violations
- [ ] Keyboard: everything reachable, visible focus, dialogs trap focus and close with Esc
- [ ] Lighthouse mobile: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100
- [ ] No console errors, no broken links (`npm run check:links`), valid HTML (`npm run check:html`)
- [ ] `prefers-reduced-motion: reduce` disables every animation
- [ ] Any new third-party script is approved and listed in the CSP (`public/_headers`)
- [ ] Any new dependency is pinned and justified below

## Dependencies added (if any)

<!-- name@version — why -->
