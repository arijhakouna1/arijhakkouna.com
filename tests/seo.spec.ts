import { expect, test } from '@playwright/test';
import { routes } from './routes';
import { seo } from '../src/content/en/seo';
import { site } from '../src/content/en/site';

const SITE = process.env.SITE_URL || 'https://arijhakkouna.com';

const expectedTitle: Record<string, string | undefined> = {
  home: seo.home.title,
  services: seo.services.title,
  challenges: seo.challenges.title,
  experience: seo.experience.title,
  labs: seo.labs.title,
  about: seo.about.title,
  contact: seo.contact.title,
};

for (const route of routes) {
  test(`${route.name}: meta, canonical, social card and heading order`, async ({ page }) => {
    await page.goto(route.path);
    const head = page.locator('head');

    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    const expected = expectedTitle[route.name];
    if (expected) expect(title).toBe(expected);

    await expect(head.locator('meta[name="description"]')).toHaveAttribute('content', /.{20,}/);
    const canonicalPath = route.path === '/' ? '/' : route.path;
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${canonicalPath}`);
    await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}${canonicalPath}`);
    await expect(head.locator('meta[property="og:image"]')).toHaveAttribute('content', `${SITE}/og.png`);
    await expect(head.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', site.ogImage.alt);
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(head.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1E3B28');
    await expect(head.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/favicon.svg');
    await expect(head.locator('link[rel="icon"][sizes="32x32"]')).toHaveAttribute('href', '/favicon-32.png');
    await expect(head.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/apple-touch-icon.png');

    // One H1, first heading, and no skipped level going down (h2 → h4 is not allowed).
    const levels = await page.$$eval('h1, h2, h3, h4, h5, h6', (els) => els.map((el) => Number(el.tagName[1])));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    const skips = levels.flatMap((l, i) => (i > 0 && l > levels[i - 1]! + 1 ? [`h${levels[i - 1]} → h${l}`] : []));
    expect(skips).toEqual([]);

    // Email is a plain mailto: link
    await expect(page.locator(`a[href="mailto:${site.email}"]`).first()).toBeAttached();
  });
}

test('robots.txt allows all and links the sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.ok()).toBe(true);
  const text = await res.text();
  expect(text).toContain('User-agent: *');
  expect(text).toContain('Allow: /');
  expect(text).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
});

test('sitemap lists every public page and not the 404', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain(`${SITE}/sitemap-0.xml`);
  const map = await (await request.get('/sitemap-0.xml')).text();
  for (const route of routes.filter((r) => r.name !== '404')) {
    expect(map, route.path).toContain(`<loc>${SITE}${route.path === '/' ? '/' : route.path}</loc>`);
  }
  expect(map).not.toContain('404');
});

test('brand images exist with the right sizes', async ({ page }) => {
  for (const [path, w, h] of [
    ['/og.png', 1200, 630],
    ['/favicon-32.png', 32, 32],
    ['/apple-touch-icon.png', 180, 180],
  ] as const) {
    await page.goto(path);
    const size = await page.locator('img').evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight]);
    expect(size, path).toEqual([w, h]);
  }
  const svg = await page.request.get('/favicon.svg');
  expect(svg.ok()).toBe(true);
});
