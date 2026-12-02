'use client';

import { ActivitySquare, AlertTriangle, CheckCircle2, Clock, Database, GitBranch, RefreshCw, XCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { ApiHealthResult, HealthCheck, HealthState } from '@/lib/engineering/types';

function stateIcon(state: HealthState) {
  if (state === 'healthy') return <CheckCircle2 size={16} strokeWidth={1.75} className="health-card__icon health-card__icon--ok" aria-hidden="true" />;
  if (state === 'degraded') return <AlertTriangle size={16} strokeWidth={1.75} className="health-card__icon health-card__icon--warn" aria-hidden="true" />;
  if (state === 'unhealthy') return <XCircle size={16} strokeWidth={1.75} className="health-card__icon health-card__icon--err" aria-hidden="true" />;
  return <Clock size={16} strokeWidth={1.75} className="health-card__icon health-card__icon--neutral" aria-hidden="true" />;
}

function stateLabel(state: HealthState): string {
  const labels: Record<HealthState, string> = {
    healthy: 'Healthy',
    degraded: 'Degraded',
    unhealthy: 'Unhealthy',
    unavailable: 'Unavailable',
    not_configured: 'Not configured',
  };
  return labels[state];
}

function checkIcon(name: string) {
  if (name === 'database') return <Database size={15} strokeWidth={1.7} aria-hidden="true" />;
  if (name.startsWith('github')) return <GitBranch size={15} strokeWidth={1.7} aria-hidden="true" />;
  return <ActivitySquare size={15} strokeWidth={1.7} aria-hidden="true" />;
}

function checkLabel(name: string): string {
  const labels: Record<string, string> = {
    database: 'Database',
    'github-rest': 'GitHub REST API',
    'github-graphql': 'GitHub GraphQL API',
  };
  return labels[name] ?? name;
}

function HealthCard({ check, loading }: { check?: HealthCheck; loading: boolean }) {
  if (loading || !check) {
    return (
      <div className="health-card health-card--loading" aria-hidden="true">
        <div className="eng-skeleton health-card__skel" />
      </div>
    );
  }
  return (
    <div className={`health-card health-card--${check.state}`}>
      <div className="health-card__head">
        {checkIcon(check.name)}
        <span className="health-card__name">{checkLabel(check.name)}</span>
        {stateIcon(check.state)}
      </div>
      <p className="health-card__state">{stateLabel(check.state)}</p>
      {check.responseTimeMs > 0 && check.state !== 'not_configured' && (
        <p className="health-card__meta"><Clock size={11} aria-hidden="true" />{check.responseTimeMs}ms</p>
      )}
    </div>
  );
}

function OverallBanner({ result }: { result: ApiHealthResult }) {
  return (
    <div className={`health-banner health-banner--${result.overall}`}>
      {stateIcon(result.overall)}
      <div className="health-banner__body">
        <strong>Overall: {stateLabel(result.overall)}</strong>
        <span className="health-banner__meta">Checked {new Date(result.checkedAt).toLocaleTimeString('en-GB', { timeZone: 'UTC' })} UTC · {result.responseTimeMs}ms total</span>
      </div>
    </div>
  );
}

export default function ApiHealthPanel({ origin = '' }: { origin?: string }) {
  const [result, setResult] = useState<ApiHealthResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const run = useCallback(() => {
    setLoading(true);
    setError(false);
    fetch(`${origin}/api/health`, { cache: 'no-store' })
      .then(async (r) => {
        const data = await r.json() as ApiHealthResult;
        setResult(data);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [origin]);

  useEffect(() => { run(); }, [run]);

  const checks = result?.checks ?? [];
  const names = ['database', 'github-rest', 'github-graphql'];

  return (
    <section className="eng-panel" aria-labelledby="health-heading">
      <div className="eng-panel__bar">
        <h3 id="health-heading" className="eng-panel__title">API Health</h3>
        <button type="button" className="eng-refresh" onClick={run} disabled={loading} aria-label="Refresh health checks">
          <RefreshCw size={14} strokeWidth={1.8} aria-hidden="true" className={loading ? 'is-spinning' : undefined} />
          {loading ? 'Checking…' : 'Refresh'}
        </button>
      </div>
      <p className="eng-panel__intro">
        Live health checks run on demand: application availability, database connectivity and third-party API reachability. All checks are read-only.
      </p>

      {result && <OverallBanner result={result} />}

      {error && !loading && (
        <p className="eng-callout eng-callout--warn" role="alert">
          <AlertTriangle size={15} aria-hidden="true" />
          Health check endpoint is unavailable. The application may still be running.
        </p>
      )}

      <ul className="health-cards" role="list">
        {names.map((name) => (
          <li key={name}>
            <HealthCard check={checks.find((c) => c.name === name)} loading={loading && !result} />
          </li>
        ))}
      </ul>
    </section>
  );
}
