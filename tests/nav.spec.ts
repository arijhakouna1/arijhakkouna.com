import { expect, test } from '@playwright/test';
import { nav } from '../src/content/en/site';
import { isMobile } from './helpers';

// Navigation: every main-nav link of the visible header leads to its page, which then marks it as current.
test('header navigation reaches every page', async ({ page }) => {
  await page.goto('/');
  const items = [...nav.items, nav.cta];
  for (const item of items) {
    const link = page.locator('header:visible nav a, header:visible a.pill--cta, header:visible a.cta').filter({
      hasText: item.label,
    });
    await link.first().click();
    await expect(page).toHaveURL(new RegExp(`${item.href.replace('/', '\/')}$`));
    await expect(page.locator('h1')).toBeVisible();
  }
  // Logo / identity goes home
  await page.locator('header:visible a.identity').click();
  await expect(page).toHaveURL(/\/$/);
});

test('"Next stage" card chains the six stages', async ({ page }) => {
  await page.goto('/services');
  const order = ['/challenges', '/experience', '/labs', '/about', '/contact'];
  for (const path of order) {
    await page.locator('section.next a.card').click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  }
});

// Mobile: the fixed ">_" terminal button must not cover the end of the page once scrolled to the bottom.
test('mobile terminal button leaves the end of the page readable', async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo), 'the round terminal button only exists below 768 px');
  for (const path of ['/', '/about', '/contact']) {
    await page.goto(path);
    const fab = page.locator('.term-fab');
    await expect(fab).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const fabBox = await fab.boundingBox();
    expect(fabBox).not.toBeNull();
    const footerContent = page.locator('.footer__brand, .footer__links li');
    for (let i = 0; i < (await footerContent.count()); i++) {
      const box = await footerContent.nth(i).boundingBox();
      if (!box || !fabBox) continue;
      const overlaps =
        box.x < fabBox.x + fabBox.width && fabBox.x < box.x + box.width &&
        box.y < fabBox.y + fabBox.height && fabBox.y < box.y + box.height;
      expect(overlaps, `${path}: terminal button covers footer item ${i}`).toBe(false);
    }
  }
});
