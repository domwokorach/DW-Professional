'use client';

import { Activity, Clock, ExternalLink, RefreshCw, Workflow } from 'lucide-react';
import { capabilities, engineeringLinks, repoUrl } from '@/data/engineering';
import { checkFor, formatWhen, isStale, publicStatus } from '@/lib/engineering/format';
import { useEngineeringStatus } from './use-engineering-status';
import BrandMark from './BrandMark';
import EngineeringIcon from './EngineeringIcon';
import JenkinsPanel from './JenkinsPanel';
import ToolsDashboard from './ToolsDashboard';
import StatusPill from './StatusPill';
import CiCdPanel from './CiCdPanel';
import RestGraphQlPanel from './RestGraphQlPanel';
import RestApiPanel from './RestApiPanel';
import ApiHealthPanel from './ApiHealthPanel';
import DesignSystemPanel from './DesignSystemPanel';
import { reveal } from '@/components/animations/Reveal';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

export default function EngineeringCards({ origin = '' }: { origin?: string }) {
  const { state, refreshing, canRefresh, refresh, refreshFailed } = useEngineeringStatus(origin);
  // GitHub Actions evidence is public; publicStatus only removes the restricted account text GitHub attaches to blocked runs.
  const status = publicStatus(state.phase === 'ready' ? state.data : null);
  const stale = status ? isStale(status) : false;
  const visible = capabilities;

  return (
    <>
      <ol className="eng-grid">
        {visible.map((c, i) => {
          const check = state.phase === 'loading' ? null : checkFor(status, c.statusKey);
          return (
            <li key={c.id} className="eng-card" {...reveal()}>
              <div className="eng-card__top">
                <span className="eng-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <EngineeringIcon name={c.icon} />
              </div>
              <h3 className="eng-card__title"><span className="sr-only">{String(i + 1).padStart(2, '0')}. </span>{c.title}</h3>
              <p className="eng-card__text">{c.description}</p>
              <div className="eng-card__foot">
                {c.statusKey && (
                  <p className="eng-card__status">
                    <StatusPill state={check ? check.state : 'checking'} stale={stale} label={check?.label} />
                    {check?.detail && <span className="eng-card__detail">{check.detail}</span>}
                  </p>
                )}
                <a className="eng-link" href={repoUrl(c.link)} target="_blank" rel="noopener noreferrer">
                  {c.link.label}<ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />{NEW_TAB}
                </a>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="eng-live" aria-labelledby="eng-live-heading" aria-busy={state.phase === 'loading' || refreshing}>
        <div className="eng-live__bar">
          <h3 id="eng-live-heading" className="eng-live__title"><Activity size={15} strokeWidth={1.7} aria-hidden="true" />Live engineering status</h3>
          <button type="button" className="eng-refresh" onClick={refresh} disabled={!canRefresh} aria-describedby="eng-live-note">
            <RefreshCw size={14} strokeWidth={1.8} aria-hidden="true" className={refreshing ? 'is-spinning' : undefined} />
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
        <p className="eng-live__source">Real-time engineering quality, automated testing, security and performance results, verified through <strong>GitHub Actions</strong>, <strong>Jenkins CI/CD</strong> and <strong>Vercel</strong>. Every result is associated with the commit, workflow, deployment or quality report that produced it.</p>
        <ToolsDashboard status={status} loading={state.phase === 'loading'} stale={stale} />
        {status && (
          <details className="eng-jenkins-details">
            <summary><BrandMark name="jenkins" fallback={Workflow} size={15} />Jenkins CI/CD · independent evidence</summary>
            <div className="eng-jenkins-details__body">
              <JenkinsPanel status={status} />
            </div>
          </details>
        )}
        <p id="eng-live-note" className="eng-live__note" role="status">
          <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
          {state.phase === 'loading' && 'Checking live status…'}
          {state.phase === 'error' && 'Live status is unavailable right now. Nothing on this page is guessed.'}
          {refreshFailed && status && ' The last refresh failed, so the previous answer is shown.'}
          {status && (stale ? `Showing stale data. Last verified ${formatWhen(status.fetchedAt)}.` : `Last verified ${formatWhen(status.fetchedAt)}.`)}
          {status && !canRefresh && !refreshing && ' Results are cached; refresh is available again shortly.'}
        </p>
      </section>

      <CiCdPanel status={status} loading={state.phase === 'loading'} stale={stale} />
      <RestGraphQlPanel status={status} />
      <RestApiPanel origin={origin} />
      <ApiHealthPanel origin={origin} />
      <DesignSystemPanel />

      <nav className="eng-actions" aria-label="Engineering links">
        <ul>
          {engineeringLinks.map((l) => (
            <li key={l.label}>
              <a className="eng-cta" href={l.href ?? repoUrl(l)} target="_blank" rel="noopener noreferrer">
                {l.label}<ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />{NEW_TAB}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
