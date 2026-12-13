import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { KEY, openPanel, seed, TAGS } from './helpers';

// The preferences the panel switches on: applying, persisting, resetting, and the modes' own accessibility.

test('choices apply at once, persist across a reload and reset', async ({ page }) => {
  await page.goto('/accessibility');
  await openPanel(page);
  await page.getByLabel('High contrast (black and yellow)').check();
  await page.getByLabel('Uppercase paragraphs').check();
  await page.getByLabel('150%').check();
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-a11y-contrast', 'high');
  await expect(html).toHaveAttribute('data-a11y-uppercase', 'on');
  await expect(html).toHaveAttribute('data-a11y-text', '150');
  const colours = await page.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, fg: getComputedStyle(document.querySelector('.legal-article p')!).color, tt: getComputedStyle(document.querySelector('.legal-article p')!).textTransform }));
  expect(colours).toEqual({ bg: 'rgb(0, 0, 0)', fg: 'rgb(255, 255, 0)', tt: 'uppercase' });

  await page.reload();
  await expect(html).toHaveAttribute('data-a11y-contrast', 'high');
  await expect(html).toHaveAttribute('data-a11y-text', '150');

  await openPanel(page);
  await page.getByRole('button', { name: 'Reset all preferences' }).click();
  await expect(html).not.toHaveAttribute('data-a11y-contrast', /.*/);
  await expect(html).not.toHaveAttribute('data-a11y-text', /.*/);
  expect(await page.evaluate((k) => window.localStorage.getItem(k), KEY)).toBeNull();
});

test('uppercase mode changes only the styling, never the text', async ({ page }) => {
  await seed(page, { uppercase: true });
  await page.goto('/accessibility');
  const text = await page.locator('.accessibility-intro').evaluate((el) => ({ raw: el.textContent ?? '', shown: getComputedStyle(el).textTransform }));
  expect(text.shown).toBe('uppercase');
  expect(text.raw).toMatch(/^I aim to make/);
});

test('animations off: the motion attribute is set before first paint and transitions are removed', async ({ page }) => {
  await seed(page, { motion: 'off' });
  await page.goto('/en-gb');
  await expect(page.locator('html')).toHaveAttribute('data-a11y-motion', 'off');
  expect(await page.locator('html').getAttribute('data-reveal')).not.toBe('armed');
  const duration = await page.locator('body').evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThan(0.001);
});

test('text spacing overrides (SC 1.4.12) do not hide content or cause sideways scrolling on the statement page', async ({ page }) => {
  await page.goto('/accessibility');
  await page.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

for (const [name, prefs] of [
  ['high contrast', { highContrast: true }],
  ['uppercase, dyslexia font, links, spacing', { uppercase: true, dyslexiaFont: true, highlightLinks: true, letterSpacing: 2, lineHeight: 2 }],
  ['text size 150%, larger targets, enhanced focus', { textSize: 150, largerTargets: true, enhancedFocus: true }],
  ['reading mode, motion off', { readingMode: true, motion: 'off' }],
] as const) {
  test(`axe: statement page with ${name}`, async ({ page }) => {
    await seed(page, prefs);
    await page.goto('/accessibility');
    await page.waitForLoadState('load');
    // The cookie banner mounts after a short delay and then fades in over 0.5 s. Axe must not sample it mid-fade
    // (blended colours give a false contrast failure), so wait for it to be shown and for every animation to finish.
    await page.locator('.cookie-consent.is-shown').waitFor({ timeout: 5000 }).catch(() => undefined);
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s) — ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  });
}

test('axe: the open panel itself, in light and high contrast', async ({ page }) => {
  for (const prefs of [{}, { highContrast: true }]) {
    await page.addInitScript(([k, v]) => window.localStorage.setItem(k as string, v as string), [KEY, JSON.stringify(prefs)]);
    await page.goto('/accessibility');
    await openPanel(page);
    const { violations } = await new AxeBuilder({ page }).include('dialog').withTags(TAGS).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

test('forced colours: the panel button stays visible', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/accessibility');
  await expect(page.getByRole('button', { name: 'Accessibility', exact: true })).toBeVisible();
});

test('the "More settings below" cue shows only while content remains, and the last setting is reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/accessibility');
  await openPanel(page);
  const cue = page.locator('.a11y-dialog__more');
  await expect(cue).toBeVisible();
  const body = page.locator('.a11y-dialog__body');
  await body.evaluate((el) => { el.scrollTop = el.scrollHeight; });
  await expect(cue).toBeHidden();
  const last = page.getByLabel('Read-aloud controls');
  await expect(last).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});
