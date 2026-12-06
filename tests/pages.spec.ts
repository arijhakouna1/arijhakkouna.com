import { expect, test } from '@playwright/test';
import { isMobile } from './helpers';

const slugs = ['migration', 'storage', 'release', 'appliance', 'network'] as const;

test.describe('challenge cards', () => {
  test('home shows cards 01–03, each card is a single link with no nested interactive element', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('a[data-story]');
    await expect(cards).toHaveCount(3);
    await expect(cards.nth(0)).toHaveAttribute('href', '/challenges/migration');
    await expect(cards.nth(2)).toHaveAttribute('href', '/challenges/release');
    await expect(page.locator('a[data-story] :is(a, button, input, select, textarea)')).toHaveCount(0);
  });

  test('/challenges shows all 5 cards', async ({ page }) => {
    await page.goto('/challenges');
    await expect(page.locator('a[data-story]')).toHaveCount(5);
  });
});

for (const slug of slugs) {
  test(`story ${slug}: exactly one visible diagram with a name, ids not duplicated`, async ({ page }, testInfo) => {
    await page.goto(`/challenges/${slug}`);
    const visible = page.locator('figure svg[role="img"]:visible');
    await expect(visible).toHaveCount(1);
    await expect(visible).toHaveAttribute('aria-label', /.+/);

    // Desktop file from 768 px up, mobile file below
    const mobile = isMobile(testInfo);
    const viewBox = await visible.getAttribute('viewBox');
    const [, , w, h] = (viewBox ?? '').split(' ').map(Number);
    expect(mobile ? h! > w! : w! > h!, `viewBox ${viewBox}`).toBe(true);

    const dupes = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
      return ids.filter((id, i) => ids.indexOf(id) !== i);
    });
    expect(dupes).toEqual([]);

    // Arrow markers resolve to an existing element
    const broken = await page.evaluate(() =>
      [...document.querySelectorAll('figure [marker-end], figure [marker-start]')]
        .map((el) => (el.getAttribute('marker-end') ?? el.getAttribute('marker-start') ?? '').match(/#([^)]+)/)?.[1])
        .filter((id) => id && !document.getElementById(id)),
    );
    expect(broken).toEqual([]);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByText('Simplified diagram · no real company data').first()).toBeVisible();
  });
}

test('network story has a Fix section, others do not', async ({ page }) => {
  await page.goto('/challenges/network');
  await expect(page.getByRole('heading', { name: 'Fix', exact: true })).toHaveCount(1);
  await page.goto('/challenges/storage');
  await expect(page.getByRole('heading', { name: 'Fix', exact: true })).toHaveCount(0);
});

test('experience: every "→ story" links to its challenge page', async ({ page }) => {
  await page.goto('/experience');
  const links = page.getByRole('link', { name: '→ story' });
  await expect(links).toHaveCount(5);
  const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(hrefs.sort()).toEqual(slugs.map((s) => `/challenges/${s}`).sort());
});

test('about: club links open in a new tab safely', async ({ page }) => {
  await page.goto('/about');
  for (const name of ['Instagram ↗', 'Facebook ↗']) {
    const link = page.getByRole('link', { name });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('photo: AVIF + WebP sources, explicit size, alt text', async ({ page }) => {
  await page.goto('/');
  const picture = page.locator('picture').first();
  await expect(picture.locator('source[type="image/avif"]')).toHaveCount(1);
  await expect(picture.locator('source[type="image/webp"]')).toHaveCount(1);
  const img = picture.locator('img');
  await expect(img).toHaveAttribute('alt', 'Arij Hakkouna, DevOps engineer in Tunis');
  await expect(img).toHaveAttribute('width', /\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
});

test('404: noindex and link home', async ({ page }) => {
  const res = await page.goto('/this-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
});

test('contact form markup: required fields and labels', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByLabel('Name')).toHaveAttribute('required', '');
  await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('type', 'email');
  await expect(page.getByLabel('What do you need?')).toHaveAttribute('required', '');
  await expect(page.getByLabel('Send me your resume (PDF)')).not.toBeChecked();
});
