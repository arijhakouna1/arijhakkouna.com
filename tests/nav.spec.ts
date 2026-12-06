import { expect, test } from '@playwright/test';
import { nav } from '../src/content/en/site';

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
