'use client';

import { ExternalLink, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ageLabel, formatWhen } from '@/lib/engineering/format';
import type { PageSpeedAudit, PageSpeedProfile, PageSpeedResult } from '@/lib/engineering/pagespeed.server';
import type { ToolStatus } from '@/lib/engineering/types';
import StatusPill from './StatusPill';
import { EvidenceLink } from './EvidenceLink';

/** Configured LHCI quality thresholds from scripts/ci/lighthouse.mjs (defaults). */
const THRESHOLDS = {
  performance: 60,
  accessibility: 95,
  seo: 90,
  bestPractices: 90,
  lcp: 4000,
  tbt: 600,
  fcp: 3000,
  cls: 0.1,
} as const;

type TabId = 'mobile' | 'desktop';

function scoreColor(score: number | null): string {
  if (score === null) return 'lh-gauge--unknown';
  if (score >= 90) return 'lh-gauge--good';
  if (score >= 50) return 'lh-gauge--average';
  return 'lh-gauge--poor';
}

/** Circular SVG gauge. r=36, circumference≈226.2 */
function ScoreGauge({ score, label, reduced }: { score: number | null; label: string; reduced: boolean }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const [mounted, setMounted] = useState(false);
  useEffect(() => { if (!reduced) setMounted(true); }, [reduced]);
  const offset = score === null ? circ : circ * (1 - score / 100);
  const displayOffset = reduced || !mounted ? offset : circ;
  const displayScore = score === null ? '—' : String(score);
  return (
    <div className={`lh-gauge ${scoreColor(score)}`} aria-label={`${label}: ${displayScore}`}>
      <svg viewBox="0 0 100 100" width="80" height="80" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" className="lh-gauge__track" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r} fill="none" className="lh-gauge__arc"
          strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={mounted ? offset : displayOffset}
          transform="rotate(-90 50 50)"
          style={reduced ? undefined : { transition: 'stroke-dashoffset 800ms var(--ease-out)' }}
        />
        <text x="50" y="55" textAnchor="middle" className="lh-gauge__score" fontSize="22" fontWeight="600">{displayScore}</text>
      </svg>
      <span className="lh-gauge__label">{label}</span>
    </div>
  );
}

function AuditRow({ label, audit, threshold, unit }: { label: string; audit: PageSpeedAudit; threshold?: string; unit?: string }) {
  const val = audit.displayValue ?? (audit.numericValue !== null ? `${audit.numericValue}${unit ?? ''}` : '—');
  const passed = audit.score !== null ? audit.score >= 50 : null;
  return (
    <tr>
      <th scope="row">{label}</th>
      <td className="lh-metric__value">{val}</td>
      <td>
        {audit.score !== null
          ? <span className={`lh-metric__dot ${passed ? 'lh-metric__dot--pass' : 'lh-metric__dot--fail'}`} aria-label={passed ? 'Pass' : 'Fail'} />
          : <span className="lh-metric__dot lh-metric__dot--unknown" aria-label="Not reported" />}
      </td>
      <td className="lh-metric__threshold">{threshold ?? '—'}</td>
    </tr>
  );
}

function ProfilePanel({ profile, stale }: { profile: PageSpeedProfile; stale: boolean }) {
  const reduced = useReducedMotion() ?? false;
  return (
    <div className="lh-profile">
      <div className="lh-gauges" role="list" aria-label="Lighthouse category scores">
        {([
          ['Performance', profile.performance, THRESHOLDS.performance] as const,
          ['Accessibility', profile.accessibility, THRESHOLDS.accessibility] as const,
          ['Best Practices', profile.bestPractices, THRESHOLDS.bestPractices] as const,
          ['SEO', profile.seo, THRESHOLDS.seo] as const,
        ]).map(([label, score, threshold]) => (
          <div key={label} role="listitem">
            <ScoreGauge score={score} label={label} reduced={reduced} />
            <span className="lh-gauge__threshold">≥{threshold}</span>
          </div>
        ))}
      </div>
      <div className="lh-metrics-wrap">
        <h5 className="lh-metrics__heading">Core Web Vitals &amp; performance metrics</h5>
        <table className="lh-metrics">
          <caption className="sr-only">Lighthouse performance metrics</caption>
          <thead>
            <tr><th scope="col">Metric</th><th scope="col">Value</th><th scope="col">Score</th><th scope="col">Threshold</th></tr>
          </thead>
          <tbody>
            <AuditRow label="LCP" audit={profile.lcp} threshold={`≤ ${THRESHOLDS.lcp.toLocaleString('en-GB')} ms`} />
            <AuditRow label="TBT" audit={profile.tbt} threshold={`≤ ${THRESHOLDS.tbt.toLocaleString('en-GB')} ms`} />
            <AuditRow label="FCP" audit={profile.fcp} threshold={`≤ ${THRESHOLDS.fcp.toLocaleString('en-GB')} ms`} />
            <AuditRow label="CLS" audit={profile.cls} threshold={`≤ ${THRESHOLDS.cls}`} />
            <AuditRow label="Speed Index" audit={profile.speedIndex} />
          </tbody>
        </table>
      </div>
      {stale && <p className="lh-stale-notice">Stale result — the last successful PSI response is shown.</p>}
      {profile.analysedAt && (
        <p className="lh-analysis-meta">
          Analysed: <code>{profile.analysedUrl ?? 'Unknown URL'}</code>
          {' · '}Lighthouse {profile.lighthouseVersion ?? '?'}
          {' · '}<time dateTime={profile.analysedAt}>{formatWhen(profile.analysedAt)}</time>
        </p>
      )}
    </div>
  );
}

export interface LighthousePanelProps {
  /** Current Lighthouse CI tool status from GitHub Actions. */
  tool: ToolStatus | null;
  stale: boolean;
}

/** PageSpeed Insights panel: mobile / desktop tabs with animated score gauges and Core Web Vitals. */
export default function LighthousePanel({ tool, stale }: LighthousePanelProps) {
  const reduced = useReducedMotion() ?? false;
  const [result, setResult] = useState<PageSpeedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [refreshFailed, setRefreshFailed] = useState(false);
  const [tab, setTab] = useState<TabId>('mobile');
  const cooldownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const controller = useRef<AbortController | null>(null);
  const mobileTabId = useId();
  const desktopTabId = useId();
  const panelId = useId();

  const fetchData = useCallback((refresh = false) => {
    controller.current?.abort();
    const c = new AbortController();
    controller.current = c;
    const url = `/api/engineering/pagespeed${refresh ? '?refresh=1' : ''}`;
    setFetchError(false);
    return fetch(url, { signal: c.signal, cache: refresh ? 'no-store' : 'default' })
      .then((res) => (res.ok ? (res.json() as Promise<PageSpeedResult>) : Promise.reject(new Error('fetch'))))
      .then((r) => { setResult(r); setRefreshFailed(false); })
      .catch((err: unknown) => { if ((err as { name?: string } | null)?.name !== 'AbortError') { setFetchError(true); setRefreshFailed(refresh); } });
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchData().finally(() => setLoading(false));
    return () => { controller.current?.abort(); if (cooldownTimer.current) clearTimeout(cooldownTimer.current); };
  }, [fetchData]);

  const handleRefresh = () => {
    if (refreshing || cooldown) return;
    setRefreshing(true);
    setCooldown(true);
    cooldownTimer.current = setTimeout(() => setCooldown(false), 30_000);
    fetchData(true).finally(() => setRefreshing(false));
  };

  const canRefresh = !refreshing && !cooldown && !loading;
  const profile: PageSpeedProfile | null = tab === 'mobile' ? (result?.mobile ?? null) : (result?.desktop ?? null);
  const psiStale = Boolean(result?.stale);
  const analysedAge = profile?.analysedAt ? ageLabel(profile.analysedAt) : null;

  return (
    <section className="lh-panel" aria-labelledby="lh-panel-heading">
      <header className="lh-panel__header">
        <div className="lh-panel__title-row">
          <div>
            <h4 id="lh-panel-heading" className="lh-panel__title">Lighthouse CI</h4>
            <p className="lh-panel__sub">PageSpeed Insights — independent production evidence</p>
          </div>
          <div className="lh-panel__actions">
            {tool && (
              <div className="lh-panel__ci-status">
                <span className="lh-panel__ci-label">GitHub Actions</span>
                <StatusPill state={tool.state} stale={stale} />
              </div>
            )}
            <button
              type="button"
              className="lh-refresh-btn"
              onClick={handleRefresh}
              disabled={!canRefresh}
              aria-label={refreshing ? 'Refreshing PageSpeed Insights data' : 'Refresh PageSpeed Insights data'}
            >
              <RefreshCw size={14} aria-hidden="true" />{refreshing ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>
        </div>
        {refreshFailed && <p className="lh-panel__notice" role="status">Refresh failed — the last retrieved data remains visible.</p>}
        {psiStale && !fetchError && <p className="lh-panel__notice" role="status">Showing stale data from the last successful request.</p>}
        {fetchError && !result && <p className="lh-panel__notice" role="status">PageSpeed Insights data is unavailable right now.</p>}
        {result?.error && !result.mobile && !result.desktop && (
          <p className="lh-panel__notice" role="status">{result.configured ? result.error : 'PageSpeed Insights is not configured (missing PAGESPEED_API_KEY).'}</p>
        )}
      </header>

      <div className="lh-tabs" role="tablist" aria-label="Device strategy">
        <button
          role="tab"
          id={mobileTabId}
          type="button"
          className={`lh-tab ${tab === 'mobile' ? 'lh-tab--active' : ''}`}
          aria-selected={tab === 'mobile'}
          aria-controls={panelId}
          onClick={() => setTab('mobile')}
        >
          Mobile
          {result?.mobile && analysedAge && tab === 'mobile' && <span className="lh-tab__age">{analysedAge}</span>}
        </button>
        <button
          role="tab"
          id={desktopTabId}
          type="button"
          className={`lh-tab ${tab === 'desktop' ? 'lh-tab--active' : ''}`}
          aria-selected={tab === 'desktop'}
          aria-controls={panelId}
          onClick={() => setTab('desktop')}
        >
          Desktop
          {result?.desktop && tab === 'desktop' && ageLabel(result.desktop.analysedAt) && (
            <span className="lh-tab__age">{ageLabel(result.desktop.analysedAt)}</span>
          )}
        </button>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tab === 'mobile' ? mobileTabId : desktopTabId}
        className="lh-tabpanel"
        aria-busy={loading}
      >
        {loading ? (
          <div className="lh-loading" role="status" aria-label="Loading PageSpeed Insights data">
            <span className="eng-skeleton" aria-hidden="true" style={{ height: 80, width: 80, borderRadius: '50%' }} />
            <span className="eng-skeleton" aria-hidden="true" style={{ height: 80, width: 80, borderRadius: '50%' }} />
            <span className="eng-skeleton" aria-hidden="true" style={{ height: 80, width: 80, borderRadius: '50%' }} />
            <span className="eng-skeleton" aria-hidden="true" style={{ height: 80, width: 80, borderRadius: '50%' }} />
          </div>
        ) : profile ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProfilePanel profile={profile} stale={psiStale} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <p className="lh-panel__empty">No {tab} data available. Run a Lighthouse audit or check that PAGESPEED_API_KEY is configured.</p>
        )}
      </div>

      <footer className="lh-panel__footer">
        <span className="lh-panel__source-label">Reporting sources</span>
        <span className="lh-panel__links">
          {tool?.jobUrl && <EvidenceLink href={tool.jobUrl}>GitHub Actions run</EvidenceLink>}
          {tool?.runUrl && tool.runUrl !== tool.jobUrl && <EvidenceLink href={tool.runUrl}>Workflow</EvidenceLink>}
          <a className="eng-link" href={result?.reportUrls.mobile ?? 'https://pagespeed.web.dev/'} target="_blank" rel="noopener noreferrer">
            PageSpeed Mobile<ExternalLink size={12} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="eng-link" href={result?.reportUrls.desktop ?? 'https://pagespeed.web.dev/'} target="_blank" rel="noopener noreferrer">
            PageSpeed Desktop<ExternalLink size={12} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      </footer>
    </section>
  );
}
