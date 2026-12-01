// Captures real desktop and mobile screenshots of the featured live projects into public/experience-projects/.
// A site that fails to load cleanly (HTTP error, blocked assets, blank page) is reported and skipped, never faked.
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const sites = {
  payflow: 'https://pay-flow-acceptance-solution.vercel.app/',
  'hr-connect': 'https://hr-connect-delta.vercel.app/',
  'detection-monitor': 'https://detection-monitor.vercel.app/',
};
const views = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
mkdirSync('public/experience-projects', { recursive: true });
const browser = await chromium.launch();
let failed = 0;
for (const [id, url] of Object.entries(sites)) {
  for (const [kind, opts] of Object.entries(views)) {
    const page = await (await browser.newContext(opts)).newPage();
    const broken = [];
    page.on('response', (r) => { if (r.status() >= 400 && ['script', 'stylesheet'].includes(r.request().resourceType())) broken.push(r.url()); });
    try {
      const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 });
      await page.waitForTimeout(1500);
      const text = (await page.evaluate(() => document.body.innerText)).trim();
      if (!res || res.status() >= 400 || broken.length || text.length < 20) throw new Error(`status ${res?.status()}, ${broken.length} failed assets, ${text.length} chars of text`);
      const png = await page.screenshot();
      await sharp(png).webp({ quality: 82 }).toFile(`public/experience-projects/${id}-${kind}.webp`);
      console.log(`ok   ${id} ${kind}`);
    } catch (e) { failed++; console.warn(`SKIP ${id} ${kind}: ${e.message}`); }
    await page.context().close();
  }
}
await browser.close();
process.exitCode = failed ? 1 : 0;
