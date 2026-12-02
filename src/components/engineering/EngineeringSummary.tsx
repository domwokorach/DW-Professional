import { summariseTools } from '@/lib/engineering/tools';
import { formatWhen } from '@/lib/engineering/format';
import { type EngineeringStatus, type ToolStatus } from '@/lib/engineering/types';
import { EvidenceLink } from './EvidenceLink';
import StatusPill from './StatusPill';

/**
 * Compact summary above the cards. The latest master commit, the latest successful CI run and the commit production runs are
 * three separate facts and are shown as three separate values; none stands in for another.
 */
export default function EngineeringSummary({ status, tools, loading, stale, total }: { status: EngineeringStatus | null; tools: ToolStatus[]; loading: boolean; stale: boolean; total: number }) {
  const summary = summariseTools(tools);
  const head = status?.actions?.head ?? null;
  const good = status?.lastSuccessfulBuild ?? null;
  const deployed = status?.provenance?.deployed ?? null;
  const dep = status?.deployment;
  const missing = <span className="eng-stat__muted">{loading ? 'Checking…' : 'Not available'}</span>;

  return (
    <dl className="eng-summary" aria-label="Engineering summary">
      <div className="eng-summary__cell">
        <dt>Overall</dt>
        <dd>{loading ? <StatusPill state="checking" /> : tools.length ? <StatusPill state={summary.state} label={summary.label} stale={stale} /> : <StatusPill state="unavailable" />}</dd>
      </div>
      <div className="eng-summary__cell">
        <dt>Verified checks</dt>
        <dd><span className="eng-summary__big">{loading || !tools.length ? '–' : summary.verified}</span> <span className="eng-summary__of">out of {total}</span></dd>
      </div>
      <div className="eng-summary__cell">
        <dt>Latest master commit</dt>
        <dd>{status?.commit ? <EvidenceLink href={status.commit.url}><code>{status.commit.shortSha}</code></EvidenceLink> : missing}</dd>
      </div>
      <div className="eng-summary__cell">
        <dt>Latest successful CI run</dt>
        <dd>
          {good ? <><EvidenceLink href={good.url}><code>{good.sha.slice(0, 7)}</code></EvidenceLink>{head && <span className="eng-summary__sub">{good.sha === head.sha ? 'latest commit' : 'older than master'}</span>}</> : missing}
        </dd>
      </div>
      <div className="eng-summary__cell">
        <dt>Production deployment</dt>
        <dd>
          {loading ? <StatusPill state="checking" /> : dep ? <StatusPill state={dep.state} stale={stale} /> : missing}
          {dep?.url && <EvidenceLink href={dep.url}>Vercel</EvidenceLink>}
          {deployed && <span className="eng-summary__sub">commit <code>{deployed.shortSha}</code>{head && deployed.sha !== head.sha && <> · master at <code>{head.shortSha}</code></>}</span>}
        </dd>
      </div>
      <div className="eng-summary__cell">
        <dt>Last checked</dt>
        <dd><time dateTime={status?.fetchedAt}>{status ? formatWhen(status.fetchedAt) : loading ? 'Checking…' : '—'}</time>{stale && status && <span className="eng-summary__sub">last-known result</span>}</dd>
      </div>
    </dl>
  );
}

