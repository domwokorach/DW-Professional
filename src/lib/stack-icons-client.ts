import type { StackIconData } from '@/data/stack-icons';

export type StackIcons = Record<string, StackIconData>;

let loaded: StackIcons | null = null;
let pending: Promise<StackIcons> | null = null;

/** The icon set once it has been fetched, else null. */
export const loadedStackIcons = () => loaded;

/**
 * Fetches the generated offline icon set (about 100 kB of SVG path data) as its own chunk, once. Client components use it
 * instead of importing `@/data`, so the set is neither in the initial script nor repeated in the HTML: the logos appear
 * when the row that shows them is about to be seen.
 */
export function loadStackIcons(): Promise<StackIcons> {
  return (pending ??= import('@/data/stack-icons').then((m) => (loaded = m.stackIcons)));
}
