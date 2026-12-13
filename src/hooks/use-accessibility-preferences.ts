'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  A11Y_KEY,
  DEFAULT_PREFERENCES,
  applyPreferences,
  sanitisePreferences,
  type AccessibilityPreferences,
} from '@/lib/accessibility';

/**
 * One store for the whole page (the panel, the lens, the keyboard and the guide all read it). The server
 * snapshot is the defaults, so hydration matches the server HTML; the saved values arrive straight after.
 */
let state: AccessibilityPreferences = DEFAULT_PREFERENCES;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    state = sanitisePreferences(JSON.parse(window.localStorage.getItem(A11Y_KEY) ?? 'null'));
  } catch {
    state = DEFAULT_PREFERENCES;
  }
  applyPreferences(document.documentElement, state);
  // Another tab changed the preferences: follow it.
  window.addEventListener('storage', (e) => {
    if (e.key !== A11Y_KEY) return;
    try {
      state = sanitisePreferences(JSON.parse(e.newValue ?? 'null'));
    } catch {
      state = DEFAULT_PREFERENCES;
    }
    applyPreferences(document.documentElement, state);
    listeners.forEach((l) => l());
  });
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => {
  load();
  return state;
};

export function setPreferences(next: Partial<AccessibilityPreferences> | null): void {
  load();
  state = next === null ? DEFAULT_PREFERENCES : sanitisePreferences({ ...state, ...next });
  applyPreferences(document.documentElement, state);
  try {
    if (next === null) window.localStorage.removeItem(A11Y_KEY);
    else window.localStorage.setItem(A11Y_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: the choice still applies until the page is closed */
  }
  listeners.forEach((l) => l());
}

/** Test seam: forget the loaded state so the next read re-reads storage. */
export function resetPreferenceStoreForTests(): void {
  state = DEFAULT_PREFERENCES;
  loaded = false;
  listeners.clear();
}

export function useAccessibilityPreferences() {
  const preferences = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_PREFERENCES);
  const update = useCallback((patch: Partial<AccessibilityPreferences>) => setPreferences(patch), []);
  const reset = useCallback(() => setPreferences(null), []);
  return { preferences, update, reset };
}
