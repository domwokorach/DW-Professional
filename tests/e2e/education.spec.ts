import { expect, test } from '@playwright/test';

test.describe('education', () => {
  test('education keeps its numbered slot after the experience timeline', async ({ page }) => {
    await page.goto('/en-gb');
    await expect(page.locator('#experience .section-tag')).toContainText('05');
    const section = page.locator('#education');
    await expect(section.locator('.section-tag')).toContainText('06');
    await expect(section.getByRole('heading', { level: 2, name: 'Education & qualifications.' })).toBeVisible();
    await expect(section.getByRole('heading', { level: 3, name: 'Hammersmith & West London College' })).toBeVisible();
    await expect(section.getByRole('list', { name: 'Qualifications' }).getByRole('listitem')).toHaveCount(3);
  });
});
