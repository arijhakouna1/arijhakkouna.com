import { expect, test, type Page, type TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const WEB3FORMS = 'https://api.web3forms.com/submit';

const isMobile = (testInfo: TestInfo) => testInfo.project.name === 'mobile-390';

const shot = async (page: Page, testInfo: TestInfo, name: string) => {
  await page.screenshot({ path: `test-results/screens/${testInfo.project.name}/interaction-${name}.png` });
};

const expectNoBlockingAxe = async (page: Page) => {
  const axe = await new AxeBuilder({ page }).analyze();
  const blocking = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
};

const trackErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
};

/* ------------------------------------------------------------------ */
/* Story dialog                                                        */
/* ------------------------------------------------------------------ */
test.describe('story dialog', () => {
  test('opens from a card, updates the URL, closes with Esc and restores focus', async ({ page }, testInfo) => {
    const errors = trackErrors(page);
    await page.goto('/challenges');
    const card = page.locator('a.card[data-story="migration"]');
    await card.click();

    const dialog = page.locator('dialog[data-story-dialog]');
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/\/challenges\/migration$/);
    await expect(dialog.locator('h2.story__title')).toBeVisible();
    await expect(dialog).toHaveAccessibleName(/.+/);
    await expect(dialog.locator('.window__path')).toHaveText('~/challenges/migration');
    await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
    await expect(page.locator('html')).toHaveClass(/is-locked/);
    // One visible diagram, ids unique inside the cloned story
    await expect(dialog.locator('figure svg:visible')).toHaveCount(1);
    await shot(page, testInfo, 'story-dialog');
    await expectNoBlockingAxe(page);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/challenges$/);
    await expect(card).toBeFocused();
    await expect(page.locator('html')).not.toHaveClass(/is-locked/);
    expect(errors).toEqual([]);
  });

  test('✕ button and browser Back close the dialog', async ({ page }) => {
    await page.goto('/challenges');
    const dialog = page.locator('dialog[data-story-dialog]');

    await page.locator('a.card[data-story="storage"]').click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/challenges$/);

    await page.locator('a.card[data-story="release"]').click();
    await expect(page).toHaveURL(/\/challenges\/release$/);
    await page.goBack();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/challenges$/);
  });

  test('backdrop click closes (desktop / tablet)', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), 'full screen on mobile: no backdrop');
    await page.goto('/challenges');
    const dialog = page.locator('dialog[data-story-dialog]');
    await page.locator('a.card[data-story="network"]').click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(8, 20); // the 60px band above the window is backdrop
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/challenges$/);
  });

  test('Previous / Next wrap around on /challenges', async ({ page }) => {
    await page.goto('/challenges');
    const dialog = page.locator('dialog[data-story-dialog]');
    await page.locator('a.card[data-story="network"]').click();
    await dialog.getByRole('button', { name: 'Next challenge →' }).click();
    await expect(page).toHaveURL(/\/challenges\/migration$/);
    await expect(dialog.locator('.window__path')).toHaveText('~/challenges/migration');
    await dialog.getByRole('button', { name: '← Previous' }).click();
    await expect(page).toHaveURL(/\/challenges\/network$/);
    // replaceState: one Back returns to the list
    await page.goBack();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/challenges$/);
  });

  test('Home: cards open the dialog without navigation buttons', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.locator('a.card[data-story="migration"]').click();
    const dialog = page.locator('dialog[data-story-dialog]');
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/\/challenges\/migration$/);
    await expect(dialog.locator('[data-story-step]')).toHaveCount(0);
    await shot(page, testInfo, 'story-dialog-home');
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/\/$/);
  });

  test('Experience: "→ story" links open the dialog without navigation buttons', async ({ page }) => {
    await page.goto('/experience');
    await page.locator('a[data-story="appliance"]').click();
    const dialog = page.locator('dialog[data-story-dialog]');
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/\/challenges\/appliance$/);
    await expect(dialog.locator('[data-story-step]')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/\/experience$/);
  });

  test('direct visit renders the full page, not the dialog', async ({ page }) => {
    await page.goto('/challenges/migration');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('without JS the card is a plain link to the story page', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/challenges');
    await page.locator('a.card[data-story="storage"]').click();
    await expect(page).toHaveURL(/\/challenges\/storage$/);
    await expect(page.locator('h1')).toBeVisible();
    await context.close();
  });
});

/* ------------------------------------------------------------------ */
/* Terminal                                                            */
/* ------------------------------------------------------------------ */
const openTerminal = async (page: Page, testInfo: TestInfo) => {
  const launcher = isMobile(testInfo)
    ? page.locator('button.term-fab')
    : page.locator('button.tab[data-terminal-open]');
  await expect(launcher).toBeVisible();
  await launcher.click();
  const dialog = page.getByRole('dialog', { name: "Arij's terminal" });
  await expect(dialog).toBeVisible();
  return { launcher, dialog };
};

const runCommand = async (page: Page, command: string) => {
  const input = page.locator('[data-terminal-input]');
  await input.fill(command);
  await input.press('Enter');
};

test.describe('terminal', () => {
  test('launcher per breakpoint, open / close with labels and focus', async ({ page }, testInfo) => {
    const errors = trackErrors(page);
    await page.goto('/services');
    if (isMobile(testInfo)) {
      await expect(page.locator('button.tab[data-terminal-open]')).toBeHidden();
    } else {
      await expect(page.locator('button.term-fab')).toBeHidden();
      await expect(page.locator('button.tab [data-terminal-label]')).toHaveText('open my terminal');
    }
    const { launcher, dialog } = await openTerminal(page, testInfo);
    await expect(page.locator('[data-terminal-input]')).toBeFocused();
    await expect(launcher).toHaveAttribute('aria-expanded', 'true');
    if (!isMobile(testInfo)) {
      await expect(page.locator('button.tab [data-terminal-label]')).toHaveText('close terminal');
    }
    await expect(dialog.locator('[data-terminal-out]')).toHaveAttribute('aria-live', 'polite');
    await expect(dialog.getByText('Try a command:')).toBeVisible();
    await expect(dialog.locator('.term__line')).toContainText('arij@tunis:~$');
    await shot(page, testInfo, 'terminal-open');
    await expectNoBlockingAxe(page);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(launcher).toBeFocused();
    await expect(launcher).toHaveAttribute('aria-expanded', 'false');
    expect(errors).toEqual([]);
  });

  test('commands: case-insensitive, links, unknown, clear, history', async ({ page }, testInfo) => {
    await page.goto('/');
    const { dialog } = await openTerminal(page, testInfo);
    const out = dialog.locator('[data-terminal-out]');

    await runCommand(page, '  HELP  ');
    await expect(out).toContainText('arij@tunis:~$ HELP');
    await expect(out).toContainText('Available commands:');

    await dialog.locator('button[data-terminal-cmd="services"]').click();
    await expect(out.locator('a.ln--link', { hasText: '→ see the Services page' })).toHaveAttribute('href', '/services');

    await runCommand(page, 'challenges');
    await expect(out.locator('a.ln--link', { hasText: '→ read the stories' })).toHaveAttribute('href', '/challenges');

    await runCommand(page, 'date');
    await expect(out).toContainText('· Tunis time');

    await runCommand(page, 'vibe-check');
    await expect(out).toContainText('vibe check ✓');

    await runCommand(page, '<b>nope</b>');
    // Rendered as text, never as HTML
    await expect(out).toContainText("command not found: <b>nope</b>\nTry 'help'.");
    await expect(out.locator('b')).toHaveCount(0);
    await shot(page, testInfo, 'terminal-output');

    // History
    const input = page.locator('[data-terminal-input]');
    await input.press('ArrowUp');
    await expect(input).toHaveValue('<b>nope</b>');
    await input.press('ArrowUp');
    await expect(input).toHaveValue('vibe-check');
    await input.press('ArrowDown');
    await expect(input).toHaveValue('<b>nope</b>');

    await runCommand(page, 'clear');
    await expect(out.locator('.ln')).toHaveCount(0);
  });

  test('input is limited to 200 characters', async ({ page }, testInfo) => {
    await page.goto('/');
    await openTerminal(page, testInfo);
    const input = page.locator('[data-terminal-input]');
    await expect(input).toHaveAttribute('maxlength', '200');
    await input.focus();
    await page.keyboard.insertText('x'.repeat(250));
    expect((await input.inputValue()).length).toBe(200);
  });

  test('About: ">_ try my terminal" opens the same terminal', async ({ page }) => {
    await page.goto('/about');
    const button = page.locator('button.teaser__btn');
    await expect(button).toBeVisible();
    await button.click();
    const dialog = page.getByRole('dialog', { name: "Arij's terminal" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  });

  test('Home: the tab sits at the site-map level and stays sticky', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), 'desktop / tablet tab');
    await page.goto('/');
    const tab = page.locator('button.tab[data-terminal-open]');
    const map = page.locator('nav.map');
    const tabBox = (await tab.boundingBox())!;
    const mapBox = (await map.boundingBox())!;
    expect(Math.abs(tabBox.y - mapBox.y)).toBeLessThan(120);
    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect.poll(async () => (await tab.boundingBox())!.y).toBeCloseTo(150, -1);
  });

  test('launchers are not offered without JS', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/about');
    await expect(page.locator('[data-terminal-open]:visible')).toHaveCount(0);
    await context.close();
  });
});

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */
test.describe('quiz', () => {
  test('live score and verdicts', async ({ page }, testInfo) => {
    await page.goto('/');
    const quiz = page.locator('[data-quiz]');
    const score = quiz.locator('[data-quiz-score]');
    const verdict = quiz.locator('[data-quiz-verdict]');
    const yes = (i: number) => quiz.locator(`button[data-q="${i}"][data-answer="yes"]`);
    const no = (i: number) => quiz.locator(`button[data-q="${i}"][data-answer="no"]`);

    await expect(score).toHaveText('0 / 5');
    await expect(verdict).toHaveText('Answer the five questions.');

    for (let i = 0; i < 4; i++) await yes(i).click();
    await expect(score).toHaveText('4 / 5');
    await expect(verdict).toHaveText('Answer the five questions.');

    await yes(4).click();
    await expect(yes(4)).toHaveAttribute('aria-pressed', 'true');
    await expect(score).toHaveText('5 / 5');
    await expect(verdict).toHaveText('Low drama, high availability. Nice.');

    await no(4).click();
    await expect(yes(4)).toHaveAttribute('aria-pressed', 'false');
    await expect(no(4)).toHaveAttribute('aria-pressed', 'true');
    await expect(score).toHaveText('4 / 5');
    await expect(verdict).toHaveText('Solid base, a few gaps worth a look.');

    await no(0).click();
    await no(1).click();
    await expect(verdict).toHaveText("Let's talk: this is exactly what I fix.");

    // Pressing the selected answer again clears it
    await no(1).click();
    await expect(no(1)).toHaveAttribute('aria-pressed', 'false');
    await expect(verdict).toHaveText('Answer the five questions.');

    await quiz.scrollIntoViewIfNeeded();
    await shot(page, testInfo, 'quiz');
  });
});

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */
const fillForm = async (page: Page) => {
  const form = page.locator('form[data-contact-form]');
  await form.locator('input[name="name"]').fill('Test Person');
  await form.locator('input[name="email"]').fill('test@example.com');
  await form.locator('textarea[name="message"]').fill('Hello from the test suite.');
  return form;
};

test.describe('contact form', () => {
  test('native post target without JS', async ({ page }) => {
    await page.goto('/contact');
    const form = page.locator('form[data-contact-form]');
    await expect(form).toHaveAttribute('action', WEB3FORMS);
    await expect(form).toHaveAttribute('method', 'post');
    await expect(form.locator('input[name="botcheck"]')).toBeHidden();
  });

  test('inline errors, nothing sent while invalid', async ({ page }, testInfo) => {
    let calls = 0;
    await page.route(WEB3FORMS, (route) => {
      calls++;
      return route.abort();
    });
    await page.goto('/contact');
    const form = page.locator('form[data-contact-form]');
    await form.getByRole('button', { name: 'Send my request' }).click();
    const name = form.locator('input[name="name"]');
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('#contact-name-error')).not.toBeEmpty();
    await expect(form.locator('#contact-email-error')).not.toBeEmpty();

    await form.locator('input[name="email"]').fill('not-an-email');
    await form.locator('input[name="email"]').blur();
    await expect(form.locator('#contact-email-error')).not.toBeEmpty();
    await form.scrollIntoViewIfNeeded();
    await shot(page, testInfo, 'form-errors');
    expect(calls).toBe(0);
  });

  test('success: JSON sent with both checkboxes, ?resume=1 pre-checks, button disabled while sending', async ({ page }, testInfo) => {
    let body: Record<string, string> | null = null;
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    await page.route(WEB3FORMS, async (route) => {
      body = route.request().postDataJSON();
      await gate;
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true,"body":{"message":"ok"}}' });
    });

    await page.goto('/contact?resume=1');
    const form = await fillForm(page);
    await expect(form.locator('input[name="resume"]')).toBeChecked();
    await expect(form.locator('input[name="reference_letter"]')).not.toBeChecked();

    const submit = form.getByRole('button', { name: 'Send my request' });
    await submit.click();
    await expect(submit).toBeDisabled();
    release();

    const status = form.locator('[data-form-status]');
    await expect(status).toHaveText("✓ Deployed! I'll reply within 48 hours.");
    await expect(submit).toBeEnabled();
    await expect(form.locator('input[name="name"]')).toHaveValue('');
    expect(body).toMatchObject({
      name: 'Test Person',
      email: 'test@example.com',
      message: 'Hello from the test suite.',
      resume: 'yes',
      reference_letter: 'no',
    });
    expect(body!.access_key).toBeTruthy();
    expect(body).not.toHaveProperty('botcheck');
    await form.scrollIntoViewIfNeeded();
    await shot(page, testInfo, 'form-success');
    await expectNoBlockingAxe(page);
  });

  test('error from the service shows the fallback message', async ({ page }) => {
    await page.route(WEB3FORMS, (route) =>
      route.fulfill({ status: 500, contentType: 'application/json', body: '{"statusCode":500,"error":"x"}' }),
    );
    await page.goto('/');
    const form = await fillForm(page);
    await form.getByRole('button', { name: 'Send my request' }).click();
    await expect(form.locator('[data-form-status]')).toHaveText(
      'Something went wrong. Please email me directly at hakkounaarij@gmail.com.',
    );
  });

  test('network failure shows the fallback message', async ({ page }) => {
    await page.route(WEB3FORMS, (route) => route.abort());
    await page.goto('/contact');
    const form = await fillForm(page);
    await form.getByRole('button', { name: 'Send my request' }).click();
    await expect(form.locator('[data-form-status]')).toHaveText(
      'Something went wrong. Please email me directly at hakkounaarij@gmail.com.',
    );
  });

  test('honeypot ticked: nothing is sent', async ({ page }) => {
    let calls = 0;
    await page.route(WEB3FORMS, (route) => {
      calls++;
      return route.abort();
    });
    await page.goto('/contact');
    const form = await fillForm(page);
    await form.locator('input[name="botcheck"]').evaluate((el: HTMLInputElement) => (el.checked = true));
    await form.getByRole('button', { name: 'Send my request' }).click();
    await expect(form.locator('[data-form-status]')).not.toBeEmpty();
    expect(calls).toBe(0);
  });
});

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */
test.describe('motion', () => {
  test('stage dots light up when the bar enters the viewport', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), 'dot bar is desktop / tablet');
    await page.goto('/labs');
    await expect(page.locator('nav.stages__desktop')).toHaveClass(/is-revealed/);
  });

  test('prefers-reduced-motion disables the animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const num = page.locator('.map__num').first();
    await expect(num).toHaveCSS('animation-name', 'none');
    await expect(num).toHaveCSS('scale', 'none');
    const card = page.locator('a.card').first();
    await card.hover();
    await expect(card).toHaveCSS('transform', 'none');
  });
});
