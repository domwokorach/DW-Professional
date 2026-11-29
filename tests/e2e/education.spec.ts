import { expect, test } from '@playwright/test';

test.describe('education', () => {
  test('professional journey is gone; education keeps its numbered slot', async ({ page }) => {
    await page.goto('/en-gb');
    await expect(page.getByRole('heading', { name: 'My professional journey.' })).toHaveCount(0);
    await expect(page.locator('#experience')).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Career timeline' })).toHaveCount(0);
    const section = page.locator('#education');
    await expect(section.locator('.section-tag')).toContainText('06');
    await expect(section.getByRole('heading', { level: 2, name: 'Education & qualifications.' })).toBeVisible();
    await expect(section.getByRole('heading', { level: 3, name: 'Ealing, Hammersmith & West London College' })).toBeVisible();
    await expect(section.getByRole('list', { name: 'Qualifications' }).getByRole('listitem')).toHaveCount(3);
  });
});
