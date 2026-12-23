'use client';

import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { formatClock } from '@/lib/video-time';
import type { TranscriptEntry } from '@/data/project-videos';

export interface MediaTranscriptProps {
  entries: TranscriptEntry[];
  /** True when the video has no sound: the heading says so. */
  silent: boolean;
  /** Shown at the end of the heading row (the direct-link fallback). */
  children?: ReactNode;
}

/**
 * Descriptive transcript: the text alternative for a prerecorded video (SC 1.2.1, 1.2.3). A disclosure button controls a
 * region that stays in the page and expands with a CSS grid transition (disabled by reduced motion). While collapsed
 * the region is `inert`, so it is neither focusable nor read.
 */
export default function MediaTranscript({ entries, silent, children }: MediaTranscriptProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="mp-transcript" data-open={open ? '' : undefined}>
      <div className="mp-transcript__bar">
        <button type="button" className="mp-transcript__toggle" aria-expanded={open} aria-controls={`${id}-body`} onClick={() => setOpen((o) => !o)}>
          <span>Descriptive transcript{silent ? ' (the video has no sound)' : ''}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </button>
        {children}
      </div>
      <div className="mp-transcript__panel">
        <div className="mp-transcript__clip" id={`${id}-body`} role="region" aria-label="Descriptive transcript" inert={!open}>
          <ol className="mp-transcript__list">
            {entries.map((entry) => (
              <li key={entry.at}>
                <span className="mp-transcript__time">{formatClock(entry.at)}</span>
                <span>{entry.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
