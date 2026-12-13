import { formatClock } from '@/lib/video-time';
import type { TranscriptEntry } from '@/data/project-videos';

/**
 * Descriptive transcript: the text alternative for a prerecorded video (SC 1.2.1, 1.2.3). A native disclosure, so it
 * works without scripting, with any assistive technology and with the keyboard (Enter or Space on the summary).
 */
export default function VideoTranscript({ entries, silent }: { entries: TranscriptEntry[]; silent: boolean }) {
  return (
    <details className="vp-transcript">
      <summary>Descriptive transcript{silent ? ' (the video has no sound)' : ''}</summary>
      <ol className="vp-transcript__list">
        {entries.map((entry) => (
          <li key={entry.at}>
            <span className="vp-transcript__time">{formatClock(entry.at)}</span>
            <span>{entry.text}</span>
          </li>
        ))}
      </ol>
    </details>
  );
}
