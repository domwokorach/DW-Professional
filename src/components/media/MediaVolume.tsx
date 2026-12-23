'use client';

import { useId, type CSSProperties } from 'react';
import { Volume1, Volume2, VolumeX } from 'lucide-react';
import MediaButton from './MediaButton';

export interface MediaVolumeProps {
  muted: boolean;
  /** 0 to 1. */
  volume: number;
  onMutedChange: (muted: boolean) => void;
  onVolumeChange: (volume: number) => void;
}

/**
 * Mute button with a volume slider in a small pill above it. The pill floats over the picture, so opening it never
 * moves the other controls. It opens on hover and whenever the button or the slider has focus (never hover-only), and is
 * always in the tab order.
 */
export default function MediaVolume({ muted, volume, onMutedChange, onVolumeChange }: MediaVolumeProps) {
  const id = useId();
  const percent = Math.round((muted ? 0 : volume) * 100);
  const Icon = muted || percent === 0 ? VolumeX : percent < 50 ? Volume1 : Volume2;
  return (
    <div className="mp-volume">
      <MediaButton label="Mute" aria-pressed={muted} onClick={() => onMutedChange(!muted)}>
        <Icon size={20} aria-hidden="true" />
      </MediaButton>
      <div className="mp-volume__slider">
        <div className="mp-volume__pill" style={{ '--mp-fill': `${percent}%` } as CSSProperties}>
          <label htmlFor={id} className="sr-only">Volume</label>
          <input id={id} type="range" min={0} max={100} step={5} value={percent} onChange={(e) => onVolumeChange(Number(e.target.value) / 100)} aria-valuetext={`${percent}%`} />
        </div>
      </div>
    </div>
  );
}
