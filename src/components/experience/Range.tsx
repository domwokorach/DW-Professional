import type { Period } from '@/types';

/** "Jan 2024 – Present" as machine-readable <time> elements, with a spoken "to" for screen readers. */
export default function Range({ start, end }: { start: Period; end?: Period }) {
  return (
    <>
      <time dateTime={start.iso}>{start.label}</time>
      <span aria-hidden="true"> – </span>
      <span className="sr-only"> to </span>
      {end ? <time dateTime={end.iso}>{end.label}</time> : <span>Present</span>}
    </>
  );
}
