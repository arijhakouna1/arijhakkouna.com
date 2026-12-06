// Lighthouse CI on the built site (dist/), mobile (Lighthouse default: Moto G Power, slow 4G, 4× CPU).
// Thresholds = CLAUDE.md §5: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100.
// Reports stay local (.lighthouseci/, git-ignored): nothing is uploaded to public storage.
// Chrome: the Chromium installed for Playwright, so local runs and CI use the same browser.
const { chromium } = require('@playwright/test');

const pages = [
  'index.html', 'services.html', 'challenges.html', 'challenges/migration.html', 'challenges/storage.html',
  'challenges/release.html', 'challenges/appliance.html', 'challenges/network.html', 'experience.html',
  'labs.html', 'about.html', 'contact.html', '404.html',
];

const thresholds = {
  'categories:performance': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
  'categories:accessibility': ['error', { minScore: 1, aggregationMethod: 'median-run' }],
  'categories:best-practices': ['error', { minScore: 1, aggregationMethod: 'median-run' }],
  'categories:seo': ['error', { minScore: 1, aggregationMethod: 'median-run' }],
};

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: pages.map((p) => `http://localhost/${p}`),
      numberOfRuns: 3,
      chromePath: chromium.executablePath(),
      settings: { chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      assertMatrix: [
        { matchingUrlPattern: '^(?!.*404\.html).*$', assertions: thresholds },
        // The 404 page is noindex on purpose, so the SEO "is crawlable" audit cannot pass there.
        {
          matchingUrlPattern: '404\.html$',
          assertions: { ...thresholds, 'categories:seo': 'off' },
        },
      ],
    },
    upload: { target: 'filesystem', outputDir: './.lighthouseci/reports' },
  },
};
