'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { EngineeringStatus } from '@/lib/engineering/types';

/** Silent background revalidation interval; matches the server cache (REVALIDATE_SECONDS) so it never asks sooner than data can change. */
export const REVALIDATE_INTERVAL_MS = 5 * 60_000;

export type StatusState = { phase: 'loading' } | { phase: 'ready'; data: EngineeringStatus } | { phase: 'error' };

/** Minimum gap between manual refreshes. The route is cached (s-maxage) and rate limited, so faster clicks gain nothing. */
export const REFRESH_COOLDOWN_MS = 30_000;

export interface EngineeringStatusHook {
  state: StatusState;
  refreshing: boolean;
  /** False while a request is in flight or during the cooldown. */
  canRefresh: boolean;
  refresh: () => void;
  /** True when the last refresh failed and the data shown is the previous answer. */
  refreshFailed: boolean;
}

/** One read of the cached status route. No cache-busting: refreshes reuse the same CDN and server caching. */
const fetchStatus = (origin: string, signal: AbortSignal) =>
  fetch(`${origin}/api/engineering/status`, { signal })
    .then((res) => (res.ok ? (res.json() as Promise<EngineeringStatus>) : Promise.reject(new Error('status'))));

/**
 * Reads the server-side status route from the website origin.
 * A failed manual refresh keeps the last good answer on screen rather than blanking the dashboard.
 * While `enabled` is false nothing is read (the dashboard shows its loading state); the section enables it as it nears the viewport.
 */
export function useEngineeringStatus(origin = '', enabled = true): EngineeringStatusHook {
  const [state, setState] = useState<StatusState>({ phase: 'loading' });
  const [refreshing, setRefreshing] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const cooldown = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [refreshFailed, setRefreshFailed] = useState(false);

  // Name check rather than `instanceof DOMException` keeps the check portable across browser runtimes.
  const aborted = (error: unknown) => (error as { name?: string } | null)?.name === 'AbortError';

  useEffect(() => {
    if (!enabled) return;
    const c = new AbortController();
    controller.current = c;
    fetchStatus(origin, c.signal)
      .then((data) => setState({ phase: 'ready', data }))
      .catch((error: unknown) => { if (!aborted(error)) setState({ phase: 'error' }); });

    // Automatic revalidation: keep whatever is on screen if a background read fails, and never read more often than the cache changes.
    const revalidate = () => {
      const r = new AbortController();
      fetchStatus(origin, r.signal)
        .then((data) => { setState({ phase: 'ready', data }); setRefreshFailed(false); })
        .catch(() => setRefreshFailed(true));
    };
    const timer = setInterval(revalidate, REVALIDATE_INTERVAL_MS);
    let lastSeen = Date.now();
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastSeen >= REVALIDATE_INTERVAL_MS) { lastSeen = Date.now(); revalidate(); }
    };
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('visibilitychange', onVisible);
    return () => {
      c.abort();
      clearInterval(timer);
      if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') document.removeEventListener('visibilitychange', onVisible);
      if (cooldown.current) clearTimeout(cooldown.current);
    };
  }, [origin, enabled]);

  const refresh = useCallback(() => {
    if (refreshing || coolingDown) return;
    controller.current?.abort();
    const c = new AbortController();
    controller.current = c;
    setRefreshing(true);
    setCoolingDown(true);
    cooldown.current = setTimeout(() => setCoolingDown(false), REFRESH_COOLDOWN_MS);
    setRefreshFailed(false);
    fetchStatus(origin, c.signal)
      .then((data) => setState({ phase: 'ready', data }))
      .catch((error: unknown) => { if (!aborted(error)) { setRefreshFailed(true); setState((prev) => (prev.phase === 'ready' ? prev : { phase: 'error' })); } })
      .finally(() => { if (controller.current === c) setRefreshing(false); });
  }, [origin, refreshing, coolingDown]);

  return { state, refreshing, canRefresh: !refreshing && !coolingDown && state.phase !== 'loading', refresh, refreshFailed };
}
