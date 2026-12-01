'use client';

import { REPO_URL, type EngineeringStatus } from '@/lib/engineering/types';
import { testingStatus } from '@/lib/engineering/format';
import { NEW_TAB } from './StatusCard';
import TestResultsChart from './TestResultsChart';

/**
 * The Automated Testing evidence from the GitHub Actions `engineering/test-report` status: animated donut, counters and the
 * pass rate (passed ÷ executed). No per-suite breakdown is drawn because CI publishes none; Jenkins counts are never added here.
 */
export default function TestingPreview({ status, loading }: { status: EngineeringStatus | null; loading: boolean }) {
  if (loading) return <p className="eng-stat__muted" role="status">Checking test results…</p>;
  if (!status) return <p className="eng-stat__muted" role="alert">Test results could not be retrieved. Nothing is guessed.</p>;

  const t = testingStatus(status);
  const r = t.report;
  const links = [
    r?.runUrl && { label: 'CI run that published the report', href: r.runUrl },
    r?.evidenceUrl && { label: 'Commit tested', href: r.evidenceUrl },
    { label: 'Testing guide', href: `${REPO_URL}/blob/master/docs/TESTING.md` },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <div className="eng-testing" data-kind={t.kind}>
      <p className="eng-stat__note">{t.detail}</p>
      {r && <TestResultsChart tests={r.tests} source="GitHub Actions" />}
      {r && <p className="eng-stat__meta">Commit <code>{r.sha.slice(0, 7)}</code> on <code>master</code> · source <code>{status.actions?.reportContext ?? 'engineering/test-report'}</code></p>}
      <ul className="eng-testing__links" aria-label="Test evidence">
        {links.map((l) => (
          <li key={l.label}><a className="eng-evidence" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}{NEW_TAB}</a></li>
        ))}
      </ul>
    </div>
  );
}
