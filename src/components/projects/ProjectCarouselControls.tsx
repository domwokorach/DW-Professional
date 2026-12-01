import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { ReactNode } from 'react';

/** Previous / next buttons flanking the pagination dots, plus the marquee's pause / resume toggle. */
export default function ProjectCarouselControls({ onPrev, onNext, paused, onTogglePause, children }: { onPrev: () => void; onNext: () => void; paused: boolean; onTogglePause: () => void; children: ReactNode }) {
  return (
    <div className="pcr__controls">
      <button type="button" className="pcr__arrow" aria-label="Previous project" onClick={onPrev}>
        <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.8} />
      </button>
      {children}
      <button type="button" className="pcr__arrow" aria-label="Next project" onClick={onNext}>
        <ArrowRight aria-hidden="true" size={18} strokeWidth={1.8} />
      </button>
      <button type="button" className="pcr__arrow pcr__pause" aria-label={paused ? 'Resume screenshot animation' : 'Pause screenshot animation'} aria-pressed={paused} onClick={onTogglePause}>
        {paused ? <Play aria-hidden="true" size={16} strokeWidth={1.8} /> : <Pause aria-hidden="true" size={16} strokeWidth={1.8} />}
      </button>
    </div>
  );
}
