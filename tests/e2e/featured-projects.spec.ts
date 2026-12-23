import { expect, test } from '@playwright/test';

const gallery = (page: import('@playwright/test').Page) => page.locator('.fp');

test.describe('Featured project previews', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await gallery(page).scrollIntoViewIfNeeded();
  });

  test('lists the four projects with exact external links', async ({ page }) => {
    const cards = gallery(page).locator('.fp-card');
    const links = cards.getByRole('link', { name: /^Live demo/ });
    await expect(links).toHaveCount(4);
    // Source code appears only where a public repository exists, and no card has a separate Preview button.
    await expect(cards.getByRole('link', { name: /^Source code/ })).toHaveCount(2);
    await expect(cards.locator('.fp-actions button')).toHaveCount(0);
    const hrefs = await links.evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
    expect(hrefs).toEqual([
      'https://pay-flow-acceptance-solution.vercel.app/',
      'https://hr-connect-delta.vercel.app/',
      'https://detection-monitor.vercel.app/',
      'https://media-streaming-data-platform.vercel.app/',
    ]);
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
    }
  });

  test('opens, navigates by keyboard and closes, restoring focus', async ({ page }) => {
    const opener = gallery(page).getByRole('button', { name: /^Preview PayFlow/ });
    await opener.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: /^Close/ })).toBeFocused();
    await expect(dialog.getByRole('heading', { name: 'PayFlow Acceptance Solution' })).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByRole('heading', { name: 'HR Connect' })).toBeVisible();
    await page.keyboard.press('ArrowLeft');
    await expect(dialog.getByRole('heading', { name: 'PayFlow Acceptance Solution' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test('previews Media Streaming Data Platform with its real desktop and mobile captures', async ({ page }) => {
    await gallery(page).getByRole('button', { name: /^Preview Media Streaming/ }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'Media Streaming Data Platform' })).toBeVisible();
    await expect(dialog.locator('img').first()).toBeVisible();
    await expect(dialog.locator('.fp-missing')).toHaveCount(0);
    await dialog.getByRole('button', { name: 'Mobile' }).click();
    await expect(dialog.locator('img').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('traps focus, switches device and closes from the Close button', async ({ page }) => {
    await gallery(page).getByRole('button', { name: /^Preview Detection/ }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Mobile' }).click();
    await expect(dialog.getByRole('button', { name: 'Mobile' })).toHaveAttribute('aria-pressed', 'true');
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true);
    await dialog.getByRole('button', { name: /^Close/ }).click();
    await expect(dialog).toBeHidden();
  });
});
