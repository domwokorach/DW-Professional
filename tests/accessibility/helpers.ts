import { expect, type Page } from '@playwright/test';

// Shared by the accessibility specs. Automated checks find only a subset of issues; see ACCESSIBILITY.md for what
// still needs manual screen-reader and voice-control testing.
export const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
export const KEY = 'portfolio-a11y';

/** Opens the panel; retries the click because a press before hydration does nothing. */
export async function openPanel(page: Page) {
  // The Next.js development indicator sits where the icon-only button is on phones; it does not exist in production.
  await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' });
  await expect(async () => {
    await page.getByRole('button', { name: 'Accessibility', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Accessibility preferences' })).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15_000 });
}

export const seed = (page: Page, prefs: Record<string, unknown>) =>
  page.addInitScript(([k, v]) => window.localStorage.setItem(k as string, v as string), [KEY, JSON.stringify(prefs)]);
