'use client';

import { useId, type CSSProperties } from 'react';
import { formatClock } from '@/lib/video-time';

export interface MediaProgressProps {
  time: number;
  duration: number;
  onSeek: (to: number) => void;
}

/**
 * Seek bar. A native range input carries the keyboard and screen-reader behaviour (arrow keys, Home and End in one-second
 * steps, a spoken "0:12 of 0:49"); it is transparent and the rail, fill and thumb behind it are drawn from the exact time,
 * so the thumb moves smoothly between the input's whole-second values.
 */
export default function MediaProgress({ time, duration, onSeek }: MediaProgressProps) {
  const id = useId();
  const end = Math.max(1, Math.floor(duration));
  const ratio = duration > 0 ? Math.min(1, Math.max(0, time / duration)) : 0;
  return (
    <div className="mp-progress" style={{ '--mp-fill': `${ratio * 100}%`, '--mp-ratio': ratio } as CSSProperties}>
      <span className="mp-progress__rail" aria-hidden="true"><span className="mp-progress__fill" /></span>
      <span className="mp-progress__thumb" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">Seek</label>
      <input
        id={id}
        type="range"
        min={0}
        max={end}
        step={1}
        value={Math.min(end, Math.floor(time))}
        onChange={(e) => onSeek(Number(e.target.value))}
        aria-valuetext={`${formatClock(time)} of ${formatClock(duration)}`}
      />
    </div>
  );
}
