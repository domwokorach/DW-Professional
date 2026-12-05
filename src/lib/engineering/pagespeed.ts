export const PAGE_SPEED_URL = 'https://www.dominicwokorach.me/en-gb';
export const PAGE_SPEED_REPORT = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(PAGE_SPEED_URL)}`;
export const PAGE_SPEED_DEVICES = ['mobile', 'desktop'] as const;

export const PAGE_SPEED_CATEGORIES = {
  performance: 'Performance',
  accessibility: 'Accessibility',
  'best-practices': 'Best Practices',
  seo: 'SEO',
} as const;

export const PAGE_SPEED_AUDITS = {
  'largest-contentful-paint': 'Largest Contentful Paint (LCP)',
  'first-contentful-paint': 'First Contentful Paint (FCP)',
  'cumulative-layout-shift': 'Cumulative Layout Shift (CLS)',
  'total-blocking-time': 'Total Blocking Time (TBT)',
  'speed-index': 'Speed Index',
} as const;

export type PageSpeedDevice = typeof PAGE_SPEED_DEVICES[number];
export type PageSpeedRun = {
  analysedAt: string;
  scores: Partial<Record<keyof typeof PAGE_SPEED_CATEGORIES, number>>;
  audits: Partial<Record<keyof typeof PAGE_SPEED_AUDITS, string>>;
};
export type PageSpeedResult =
  | { state: 'fresh' | 'cached' | 'stale'; run: PageSpeedRun }
  | { state: 'unavailable' | 'not_configured'; run: null };
export type PageSpeedReport = Record<PageSpeedDevice, PageSpeedResult>;
