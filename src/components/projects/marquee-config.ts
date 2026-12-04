import type { Project } from '@/types';

/**
 * Animation configuration for the website's Projects 3D marquee. Values mirror the brief's design tokens.
 */
export const marqueeConfig = {
  columns: 4,
  /** The brief's 1000px is not applied: the standard component is a flat isometric projection, and perspective on a 1720px plane pushes the tiles out of frame. */
  perspectivePx: 1000,
  /** Seconds for one half-cycle (alternate direction), so a full out-and-back loop is 24 s / 32 s. */
  durations: { even: 12, odd: 16 },
  travelPx: 100,
  tilt: { rotateX: 55, rotateZ: -45 },
  tiltMobile: { rotateX: 40, rotateZ: -30 },
} as const;

export type MarqueeTile = { key: string; projectId: string; title: string; src: string; width: number; height: number; /** First tile of its project in reading order: the only one exposed to assistive technology. */ primary: boolean };

/**
 * Fills the columns with the real screenshots of projects that have one, cycling when there are fewer
 * screenshots than slots. Screenshots are never invented: projects without an image contribute nothing.
 * Each column starts one image further along, so neighbouring columns do not repeat the same picture.
 */
export function buildMarqueeColumns(projects: Project[], columns: number = marqueeConfig.columns, perColumn = 10): MarqueeTile[][] {
  const shots = projects.filter((p): p is Project & { image: NonNullable<Project['image']> } => !!p.image);
  if (!shots.length) return [];
  const seen = new Set<string>();
  return Array.from({ length: columns }, (_, c) =>
    Array.from({ length: perColumn }, (_, r) => {
      const p = shots[(c + r * 2) % shots.length];
      const primary = !seen.has(p.id);
      seen.add(p.id);
      return { key: `${c}-${r}-${p.id}`, projectId: p.id, title: p.title, src: p.image.src, width: p.image.width, height: p.image.height, primary };
    }),
  );
}

/**
 * The current intersection state from an IntersectionObserver callback. A slow device can deliver several queued
 * entries in one call, oldest first; only the newest describes where the element is now, so reading the first entry
 * can leave the state stuck on a stale "not visible".
 */
export function latestIntersecting(entries: ReadonlyArray<{ isIntersecting: boolean }>): boolean | null {
  return entries.length ? entries[entries.length - 1].isIntersecting : null;
}
