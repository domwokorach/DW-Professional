import { expect, test, type Locator } from '@playwright/test';

/** Phones collapse the preview behind a toggle; retry the click until it sticks, since it can land before hydration. */
async function openPanel(preview: Locator) {
  const toggle = preview.locator('button.pv-head--toggle');
  await expect(async () => {
    if ((await toggle.count()) && (await toggle.getAttribute('aria-expanded')) !== 'true') await toggle.click();
    await expect(preview.locator('.pv-panel')).toBeVisible({ timeout: 1000 });
  }).toPass();
}

test.describe('education', () => {
  test('the old professional journey is gone; experience is 05 and education keeps its numbered slot 06', async ({ page }) => {
    await page.goto('/en-gb');
    await expect(page.getByRole('heading', { name: 'My professional journey.' })).toHaveCount(0);
    const experience = page.locator('#experience');
    await expect(experience.locator('.section-tag')).toContainText('05');
    await expect(experience.getByRole('heading', { level: 2, name: 'Professional experience.' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Career timeline' })).toHaveCount(0);
    const section = page.locator('#education');
    await expect(section.locator('.section-tag')).toContainText('06');
    await expect(section.getByRole('heading', { level: 2, name: 'Education & qualifications.' })).toBeVisible();
    await expect(section.getByRole('heading', { level: 3, name: 'Hammersmith & West London College' })).toBeVisible();
    await expect(section.getByRole('list', { name: 'Qualifications' }).getByRole('listitem')).toHaveCount(3);
  });

  test('qualification progression shows exact titles and grades, expands, and replays', async ({ page }) => {
    await page.goto('/en-gb');
    const preview = page.locator('#education .pv[data-kind="education"]');
    await preview.scrollIntoViewIfNeeded();
    await openPanel(preview);
    const list = preview.getByRole('list', { name: 'Qualifications in order of progression' });
    await expect(list.getByRole('button')).toHaveCount(3);
    const buttons = list.getByRole('button');
    await expect(buttons.nth(0)).toContainText('GNVQ');
    await expect(buttons.nth(0)).toContainText('Merit (M)');
    await expect(buttons.nth(1)).toContainText('BTEC First Diploma');
    await expect(buttons.nth(2)).toContainText('BTEC National Diploma');
    await expect(buttons.nth(2)).toContainText('Merit, Merit, Pass (MMP)');
    await buttons.nth(2).click();
    await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true');
    await expect(preview.getByText('Grade: Merit, Merit, Pass.')).toBeVisible();
    await preview.getByRole('button', { name: 'Replay' }).click();
    await expect(list.getByRole('button')).toHaveCount(3);
  });

  test('reduced motion shows the finished progression with replay disabled', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en-gb');
    const preview = page.locator('#education .pv[data-kind="education"]');
    await preview.scrollIntoViewIfNeeded();
    await openPanel(preview);
    await expect(preview.getByRole('button', { name: 'Replay' })).toBeDisabled();
    await expect(preview.locator('.pv-edu__item').nth(2)).toHaveCSS('opacity', '1');
    await expect(preview.locator('.pv-edu__badge').nth(2)).toHaveCSS('opacity', '1');
  });
});
