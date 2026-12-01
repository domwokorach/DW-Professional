import { expect, test, type Page } from '@playwright/test';

// Screenshot regression. Baselines live in tests/e2e/visual.spec.ts-snapshots/, one set per project (engine/device) and OS.
// Baselines are NEVER updated by CI. Update them locally with `npm run test:visual:update`, then review the image diff in the PR.
const THEMES = ['light', 'dark'] as const;
const PAGES = [
  { name: 'home', path: '/en-gb' },
  { name: 'privacy', path: '/privacy' },
  { name: 'accessibility', path: '/accessibility' },
];

async function prepare(page: Page, theme: (typeof THEMES)[number]) {
  await page.addInitScript((t) => {
    window.localStorage.setItem('portfolio-theme', t);
  }, theme);
  await page.emulateMedia({ reducedMotion: 'reduce' });
}

async function settle(page: Page) {
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined))));
  // Time- and data-dependent regions would make every run differ; they are masked below rather than frozen.
  // The cookie banner appears after a variable delay and fades in; it is covered by the a11y and consent tests, so it is hidden here.
  await page.addStyleTag({ content: '*,*::before,*::after{caret-color:transparent!important}.cookie-consent{display:none!important}' });
}

// Regions whose content depends on the current time, weather, network or GitHub data.
const dynamic = (page: Page) => [
  page.locator('[data-visual-mask], time, .gh-calendar, .gh-cell, [aria-label*="weather" i], [aria-label*="clock" i], video, canvas'),
];

for (const theme of THEMES) {
  for (const p of PAGES) {
    test(`${p.name} (${theme})`, async ({ page }) => {
      await prepare(page, theme);
      await page.goto(p.path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await settle(page);
      await expect(page).toHaveScreenshot(`${p.name}-${theme}.png`, { mask: dynamic(page).flat(), fullPage: p.name !== 'home' });
    });
  }
}
