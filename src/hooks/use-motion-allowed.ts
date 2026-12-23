'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', onChange);
  // The accessibility preferences panel sets data-a11y-motion on <html> ("reduced" or "off").
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-a11y-motion'] });
  return () => {
    mql.removeEventListener('change', onChange);
    observer.disconnect();
  };
}

const snapshot = () => !window.matchMedia(QUERY).matches && !document.documentElement.hasAttribute('data-a11y-motion');

/**
 * Whether animation may run: false when the system asks for reduced motion or the visitor chose reduced motion
 * or no motion in the site's accessibility preferences. The server snapshot is `false`, so a server-rendered
 * page is never animated before the client has read the real preference.
 */
export function useMotionAllowed(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
