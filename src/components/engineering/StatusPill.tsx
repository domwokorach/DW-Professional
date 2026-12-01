import { STATUS_LABELS, type CheckState } from '@/lib/engineering/types';

/** State is conveyed by text as well as colour (and the dot shape), never by colour alone. */
export default function StatusPill({ state, stale = false, label: wording }: { state: CheckState | 'checking'; stale?: boolean; /** Exact wording that replaces the generic state label (e.g. "Incomplete report"). */ label?: string }) {
  const label = state === 'checking' ? 'Checking' : wording ?? STATUS_LABELS[state];
  return (
    <span className={`eng-pill eng-pill--${state}`}>
      <span className="eng-pill__dot" aria-hidden="true" />
      {label}
      {stale && state !== 'checking' && <span className="eng-pill__stale"> · Stale data</span>}
    </span>
  );
}
