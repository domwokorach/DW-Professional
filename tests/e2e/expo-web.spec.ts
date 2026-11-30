import { expect, test } from '@playwright/test';

// Expo Web (react-native-web) served by `expo start --web` or a static `expo export`. Set EXPO_WEB_URL (normally http://localhost:8081).
// This exercises the web build in a browser; it is NOT native iOS/Android testing (Expo Go on a device or simulator is manual, see docs/BROWSER_TESTING.md).
const EXPO = process.env.EXPO_WEB_URL;
test.skip(!EXPO, 'EXPO_WEB_URL is not set; Expo Web server not available');

test('Expo Web loads without page errors or failed bundle requests', async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 300)));
  page.on('response', (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  const response = await page.goto(EXPO!);
  expect(response?.ok()).toBe(true);
  await page.waitForLoadState('load');
  await expect(page.locator('#root, #__next, body > div').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/Unable to resolve module|Uncaught Error|Cannot read properties/);
  expect(errors).toEqual([]);
  expect(failed.filter((f) => !/favicon/.test(f))).toEqual([]);
});

test('Expo Web has no horizontal overflow on a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(EXPO!);
  await page.waitForLoadState('load');
  const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(scroll).toBeLessThanOrEqual(client + 1);
});
