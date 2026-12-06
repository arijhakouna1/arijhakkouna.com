import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes } from './routes';

for (const route of routes) {
  test(`${route.name}: layout, a11y and screenshot`, async ({ page }, testInfo) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto(route.path);
    await page.evaluate(() => document.fonts.ready);

    // Exactly one H1 per page
    await expect(page.locator('h1')).toHaveCount(1);

    // One visible header, the other one hidden
    await expect(page.locator('header:visible')).toHaveCount(1);

    // No horizontal scroll
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

    // Skip link is the first focusable element and targets <main>
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveAttribute('href', '#main');
    await expect(focused).toBeVisible();

    // EN/FR switch is not rendered in V1
    await expect(page.getByText('EN · FR')).toHaveCount(0);

    // axe-core: zero serious / critical violations
    const axe = await new AxeBuilder({ page }).analyze();
    const blocking = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);

    expect(consoleErrors).toEqual([]);

    await page.keyboard.press('Shift+Tab'); // drop focus ring from the screenshot
    await page.locator('body').click({ position: { x: 1, y: 1 } }).catch(() => {});
    await page.screenshot({
      path: `test-results/screens/${testInfo.project.name}/${route.name}.png`,
      fullPage: true,
    });
  });
}

test('mobile: active nav pill is scrolled into view', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-390', 'mobile only');
  await page.goto('/contact');
  const active = page.locator('.mheader [aria-current="page"]');
  await expect(active).toBeInViewport({ ratio: 1 });
});

test('nav marks the current page', async ({ page }) => {
  await page.goto('/labs');
  await expect(page.locator('header:visible [aria-current="page"]').first()).toHaveText('Labs');
});
