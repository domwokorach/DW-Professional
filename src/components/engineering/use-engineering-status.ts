'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { EngineeringStatus } from '@/lib/engineering/types';

export type StatusState = { phase: 'loading' } | { phase: 'ready'; data: EngineeringStatus } | { phase: 'error' };

/** Minimum gap between manual refreshes. The route is cached (s-maxage) and rate limited, so faster clicks gain nothing. */
export const REFRESH_COOLDOWN_MS = 30_000;

export interface EngineeringStatusHook {
  state: StatusState;
  refreshing: boolean;
  /** False while a request is in flight or during the cooldown. */
  canRefresh: boolean;
  refresh: () => void;
}

/** One read of the cached status route. No cache-busting: refreshes reuse the same CDN and server caching. */
const fetchStatus = (origin: string, signal: AbortSignal) =>
  fetch(`${origin}/api/engineering/status`, { signal })
    .then((res) => (res.ok ? (res.json() as Promise<EngineeringStatus>) : Promise.reject(new Error('status'))));

/**
 * Reads the server-side status route. `origin` is '' on the website and the site origin in the Expo web build.
 * A failed manual refresh keeps the last good answer on screen rather than blanking the dashboard.
 */
export function useEngineeringStatus(origin = ''): EngineeringStatusHook {
  const [state, setState] = useState<StatusState>({ phase: 'loading' });
  const [refreshing, setRefreshing] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const cooldown = useRef<ReturnType<typeof setTimeout> | null>(null);

  const aborted = (error: unknown) => error instanceof DOMException && error.name === 'AbortError';

  useEffect(() => {
    const c = new AbortController();
    controller.current = c;
    fetchStatus(origin, c.signal)
      .then((data) => setState({ phase: 'ready', data }))
      .catch((error: unknown) => { if (!aborted(error)) setState({ phase: 'error' }); });
    return () => {
      c.abort();
      if (cooldown.current) clearTimeout(cooldown.current);
    };
  }, [origin]);

  const refresh = useCallback(() => {
    if (refreshing || coolingDown) return;
    controller.current?.abort();
    const c = new AbortController();
    controller.current = c;
    setRefreshing(true);
    setCoolingDown(true);
    cooldown.current = setTimeout(() => setCoolingDown(false), REFRESH_COOLDOWN_MS);
    fetchStatus(origin, c.signal)
      .then((data) => setState({ phase: 'ready', data }))
      .catch((error: unknown) => { if (!aborted(error)) setState((prev) => (prev.phase === 'ready' ? prev : { phase: 'error' })); })
      .finally(() => { if (controller.current === c) setRefreshing(false); });
  }, [origin, refreshing, coolingDown]);

  return { state, refreshing, canRefresh: !refreshing && !coolingDown && state.phase !== 'loading', refresh };
}
