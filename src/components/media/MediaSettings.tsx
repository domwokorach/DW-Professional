'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Settings2 } from 'lucide-react';
import { useMotionAllowed } from '@/hooks/use-motion-allowed';
import { VIDEO_SPEEDS } from '@/hooks/use-video-player';
import MediaButton from './MediaButton';

export interface MediaSettingsProps {
  rate: number;
  onRateChange: (rate: number) => void;
}

/**
 * Playback speed popover. The button names the current speed; the popover is a native radio group (arrow keys move
 * between speeds), closes on Escape, on a press outside, or when focus leaves, and returns focus to its button.
 */
export default function MediaSettings({ rate, onRateChange }: MediaSettingsProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const animated = useMotionAllowed();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <div
      className="mp-settings"
      ref={rootRef}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); buttonRef.current?.focus(); } }}
      onBlur={(e) => { if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}
    >
      <MediaButton ref={buttonRef} label={`Playback speed: ${rate}×`} text={`${rate}×`} className="mp-btn--speed" aria-expanded={open} aria-controls={open ? `${id}-panel` : undefined} onClick={() => setOpen((o) => !o)}>
        <Settings2 size={18} aria-hidden="true" />
      </MediaButton>
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            id={`${id}-panel`}
            className="mp-popover"
            role="group"
            aria-label="Playback speed"
            initial={animated ? { opacity: 0, y: 6, scale: 0.97 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={animated ? { opacity: 0, y: 6, scale: 0.97 } : { opacity: 0 }}
            transition={{ duration: animated ? 0.16 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {VIDEO_SPEEDS.map((speed) => (
              <label key={speed} className="mp-speed" data-active={speed === rate ? '' : undefined}>
                <input type="radio" name={`${id}-speed`} value={speed} checked={speed === rate} onChange={() => onRateChange(speed)} />
                <span>{speed}×</span>
                {speed === rate ? <Check size={14} aria-hidden="true" /> : null}
              </label>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
