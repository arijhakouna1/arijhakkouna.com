// Applies the real headers from public/_headers to every response of the local preview server
// (astro preview ignores _headers), then checks that no Content-Security-Policy violation happens,
// on every page and during the interactions.
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { routes } from './routes';
import { isMobile } from './helpers';

type Rule = { pattern: RegExp; headers: Record<string, string> };

const parseHeaders = (text: string): Rule[] => {
  const rules: Rule[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      const glob = line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      rules.push({ pattern: new RegExp(`^${glob}$`), headers: {} });
    } else {
      const i = line.indexOf(':');
      rules.at(-1)!.headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return rules;
};

const rules = parseHeaders(readFileSync('public/_headers', 'utf8'));
const headersFor = (pathname: string) =>
  Object.assign({}, ...rules.filter((r) => r.pattern.test(pathname)).map((r) => r.headers)) as Record<string, string>;

const csp = headersFor('/')['Content-Security-Policy']!;

// WebKit applies upgrade-insecure-requests to http://localhost (Chromium exempts it), which breaks the
// local http preview. Production is https only, so the directive is dropped for WebKit in this test only.
const localCsp = (browserName: string, value: string) =>
  browserName === 'webkit' ? value.replace(/;\s*upgrade-insecure-requests/, '') : value;

const withHeaders = async (page: Page) => {
  const browserName = page.context().browser()?.browserType().name() ?? 'chromium';
  const violations: string[] = [];
  await page.exposeFunction('__cspViolation', (v: string) => violations.push(v));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      (window as unknown as { __cspViolation: (v: string) => void }).__cspViolation(
        `${e.violatedDirective} blocked ${e.blockedURI || 'inline'} (${e.sourceFile}:${e.lineNumber})`,
      );
    });
  });
  await page.route(/^http:\/\/localhost:\d+\//, async (route) => {
    const response = await route.fetch();
    const { pathname } = new URL(route.request().url());
    const headers = { ...response.headers(), ...headersFor(pathname) };
    if (headers['Content-Security-Policy']) {
      headers['Content-Security-Policy'] = localCsp(browserName, headers['Content-Security-Policy']);
    }
    await route.fulfill({ response, headers });
  });
  return violations;
};

test.describe('security headers', () => {
  test('_headers has the required policies', () => {
    const all = headersFor('/');
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("style-src 'self';");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain('unsafe-inline');
    expect(csp).not.toContain('unsafe-eval');
    expect(all['Strict-Transport-Security']).toBe('max-age=31536000; includeSubDomains; preload');
    expect(all['X-Content-Type-Options']).toBe('nosniff');
    expect(all['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(all['Cross-Origin-Opener-Policy']).toBe('same-origin');
    expect(all['Permissions-Policy']).toContain('camera=()');
    expect(headersFor('/_astro/app.abc123.js')['Cache-Control']).toBe('public, max-age=31536000, immutable');
    expect(headersFor('/about')['Cache-Control']).toBeUndefined();
  });

  for (const route of routes) {
    test(`${route.name}: no CSP violation`, async ({ page, browserName }) => {
      const violations = await withHeaders(page);
      const consoleMessages: string[] = [];
      page.on('console', (msg) => {
        // Chrome warns (not errors) about 'interest-cohort' in Permissions-Policy: kept as requested, see README.
        if (msg.type() === 'error') consoleMessages.push(msg.text());
      });
      const response = await page.goto(route.path);
      expect(response?.headers()['content-security-policy']).toBe(localCsp(browserName, csp));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState('networkidle');
      expect(violations).toEqual([]);
      expect(consoleMessages).toEqual([]);
    });
  }

  test('interactions run under the CSP', async ({ page }, testInfo) => {
    const violations = await withHeaders(page);
    await page.route('https://api.web3forms.com/submit', (r) =>
      r.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }),
    );
    await page.goto('/');

    // Story dialog (diagram SVGs are cloned from a template)
    await page.locator('a.card[data-story="migration"]').click();
    await expect(page.locator('dialog[data-story-dialog]')).toBeVisible();
    await page.keyboard.press('Escape');

    // Terminal
    const launcher =
      isMobile(testInfo) ? page.locator('button.term-fab') : page.locator('button.tab[data-terminal-open]');
    await launcher.click();
    await page.locator('[data-terminal-input]').fill('services');
    await page.locator('[data-terminal-input]').press('Enter');
    await expect(page.locator('a.ln--link')).toBeVisible();
    await page.keyboard.press('Escape');

    // Quiz + form (fetch to Web3Forms must be allowed by connect-src)
    await page.locator('button[data-q="0"][data-answer="yes"]').click();
    const form = page.locator('form[data-contact-form]');
    await form.locator('input[name="name"]').fill('Test');
    await form.locator('input[name="email"]').fill('test@example.com');
    await form.locator('textarea[name="message"]').fill('Hello');
    await form.getByRole('button', { name: 'Send my request' }).click();
    await expect(form.locator('[data-form-status]')).toHaveText("✓ Deployed! I'll reply within 48 hours.");

    expect(violations).toEqual([]);
  });
});
