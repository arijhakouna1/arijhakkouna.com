import { defineConfig } from '@playwright/test';

const PORT = 4321;

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results/artifacts', // screenshots live in test-results/screens (not wiped)
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  // Chromium + WebKit (Safari engine) × 390×844, 768×1024, 1440×900
  projects: (['chromium', 'webkit'] as const).flatMap((browserName) => [
    {
      name: `${browserName}-390`,
      use: { browserName, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
    { name: `${browserName}-768`, use: { browserName, viewport: { width: 768, height: 1024 } } },
    { name: `${browserName}-1440`, use: { browserName, viewport: { width: 1440, height: 900 } } },
  ]),
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Placeholder so the form has a key in tests; the network call is mocked. Not a real key.
    env: { PUBLIC_WEB3FORMS_ACCESS_KEY: 'playwright-placeholder' },
  },
});
