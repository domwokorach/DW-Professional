import { expect, test } from '@playwright/test';
import { openPanel, seed } from './helpers';

// Keyboard operation of the skip link, the preferences dialog, the on-screen keyboard and the panel's scrolling body.

test('skip link is the first Tab stop and moves focus to the main content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard focus order is covered on desktop');
  await page.goto('/en-gb');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

test('the panel opens by keyboard, traps focus, closes with Escape and returns focus', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard behaviour is covered on desktop');
  await page.goto('/accessibility');
  const open = page.getByRole('button', { name: 'Accessibility', exact: true });
  await expect(async () => {
    await open.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Accessibility preferences' })).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15_000 });
  const dialog = page.getByRole('dialog', { name: 'Accessibility preferences' });
  await expect(dialog).toBeVisible();
  // Tab never reaches the page behind the modal: focus is inside the dialog, or has left the page for the browser's own UI.
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => { const a = document.activeElement; return !a || a === document.body || !!a.closest('dialog'); })).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test('on-screen keyboard types at the caret in the contact form', async ({ page }) => {
  await seed(page, { virtualKeyboard: true });
  await page.goto('/en-gb');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  const name = page.locator('#contact input[name="fullName"]');
  await expect(name).toBeVisible({ timeout: 20_000 });
  await name.click();
  const kb = page.getByRole('group', { name: 'On-screen keyboard' });
  await expect(kb).toBeVisible();
  await kb.getByRole('button', { name: 'a', exact: true }).click();
  await kb.getByRole('button', { name: 'c', exact: true }).click();
  await name.evaluate((el: HTMLInputElement) => el.setSelectionRange(1, 1));
  await kb.getByRole('button', { name: 'b', exact: true }).click();
  await expect(name).toHaveValue('abc');
  await kb.getByRole('button', { name: 'Backspace' }).click();
  await expect(name).toHaveValue('ac');
});

// Scrolling, overflow and reachability of the panel at phone, tablet (both orientations) and desktop sizes.
const PANEL_VIEWPORTS = [
  { name: 'phone 320x568', width: 320, height: 568 },
  { name: 'phone 390x844', width: 390, height: 844 },
  { name: 'phone landscape 844x390', width: 844, height: 390 },
  { name: 'tablet portrait 768x1024', width: 768, height: 1024 },
  { name: 'tablet landscape 1024x768', width: 1024, height: 768 },
  { name: 'desktop 1280x800', width: 1280, height: 800 },
];

for (const vp of PANEL_VIEWPORTS) {
  test.describe(`panel scrolling: ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('the last setting is reachable, header and footer stay in view, nothing overflows sideways', async ({ page }) => {
      await page.goto('/accessibility');
      await openPanel(page);
      const dialog = page.getByRole('dialog', { name: 'Accessibility preferences' });
      const body = dialog.locator('.a11y-dialog__body');
      const header = dialog.locator('.a11y-dialog__head');
      const footer = dialog.locator('.a11y-dialog__foot');

      // The page behind does not scroll while the panel is open.
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
      // The body is the only scroller and never scrolls sideways.
      expect(await body.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);

      // Tab to the last control in the body: it scrolls into view and is not covered by the header or footer.
      const last = dialog.getByLabel('Read-aloud controls');
      await last.focus();
      await expect(last).toBeInViewport();
      const [lb, hb, fb] = await Promise.all([last.boundingBox(), header.boundingBox(), footer.boundingBox()]);
      expect(lb && hb && fb).toBeTruthy();
      expect(lb!.y).toBeGreaterThanOrEqual(hb!.y + hb!.height - 1);
      expect(lb!.y + lb!.height).toBeLessThanOrEqual(fb!.y + 1);

      // Header, footer, Reset and Done remain visible after scrolling to the end.
      await expect(dialog.getByRole('heading', { name: 'Accessibility preferences' })).toBeInViewport();
      await expect(dialog.getByRole('button', { name: 'Reset all preferences' })).toBeInViewport();
      await expect(dialog.getByRole('button', { name: 'Done' })).toBeInViewport();
      expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);

      await dialog.getByRole('button', { name: 'Done' }).click();
      await expect(dialog).toBeHidden();
      await expect(page.locator('html')).not.toHaveAttribute('data-a11y-panel', /.*/);
    });
  });
}

test('at 200% text size the panel still scrolls to its last control (SC 1.4.4)', async ({ page }) => {
  await seed(page, { textSize: 200 });
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto('/accessibility');
  await openPanel(page);
  const dialog = page.getByRole('dialog', { name: 'Accessibility preferences' });
  await dialog.getByLabel('Read-aloud controls').focus();
  await expect(dialog.getByLabel('Read-aloud controls')).toBeInViewport();
  await dialog.getByRole('button', { name: 'Done' }).focus();
  await expect(dialog.getByRole('button', { name: 'Done' })).toBeInViewport();
});
