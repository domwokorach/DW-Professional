'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';

export type PlayerStatus = 'idle' | 'playing' | 'paused' | 'done';
export const SPEEDS = [0.5, 1, 2] as const;

/**
 * Tick-based player shared by every preview. Components derive their whole visual state from `tick`, so replay,
 * pause and reset are one number. The clock starts when the preview scrolls into view and stops when it leaves,
 * when the tab is hidden, or when the visitor pauses it. Reduced motion jumps to the final frame and never runs.
 */
export function usePreviewPlayer(total: number, tickMs: number) {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [wanted, setWanted] = useState(true); // the visitor has not paused
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [seen, setSeen] = useState(false); // first time on screen: gates loading the preview's chunk

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); setSeen(true); return; }
    const io = new IntersectionObserver(([entry]) => { setVisible(entry.isIntersecting); if (entry.isIntersecting) setSeen(true); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    onChange();
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  const frame = reduced ? total : tick;
  const running = !reduced && wanted && visible && !hidden && tick < total;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => Math.min(total, t + 1)), tickMs / speed);
    return () => window.clearInterval(id);
  }, [running, speed, tickMs, total]);

  const status: PlayerStatus = frame >= total ? 'done' : running ? 'playing' : wanted && tick === 0 ? 'idle' : 'paused';
  const play = useCallback(() => { setWanted(true); setTick((t) => (t >= total ? 0 : t)); }, [total]);
  const pause = useCallback(() => setWanted(false), []);
  const replay = useCallback(() => { setTick(0); setWanted(true); }, []);
  const reset = useCallback(() => { setTick(0); setWanted(false); }, []);
  const seek = useCallback((to: number) => { setTick(Math.max(0, Math.min(total, to))); setWanted(true); }, [total]);

  return { ref, seen, tick: frame, total, status, speed, setSpeed, play, pause, replay, reset, seek, reduced };
}

export type Player = ReturnType<typeof usePreviewPlayer>;
