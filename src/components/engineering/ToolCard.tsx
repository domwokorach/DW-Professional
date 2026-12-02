'use client';

import { ChevronDown, Clock, GitCommitHorizontal, Timer } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import { ageLabel, formatWhen } from '@/lib/engineering/format';
import { REPO_URL, type ToolMetric, type ToolStatus } from '@/lib/engineering/types';
import BrandMark from './BrandMark';
import { EvidenceLink } from './EvidenceLink';
import StatusPill from './StatusPill';
import type { ToolMeta } from './tool-meta';

/** "4 min 12 s", "38 s": durations come from the job or report, never estimated. */
export function formatDuration(ms: number | null): string | null {
  if (ms === null || !Number.isFinite(ms) || ms < 0) return null;
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
}

const Metrics = ({ metrics, label, className }: { metrics: ToolMetric[]; label: string; className?: string }) => (
  <dl className={`eng-tool__metrics${className ? ` ${className}` : ''}`} aria-label={label}>
    {metrics.map((m) => (
      <div key={m.key} className="eng-tool__metric">
        <dt>{m.label}</dt>
        <dd className={m.value === 'Not published' ? 'is-muted' : undefined}>{m.value}</dd>
      </div>
    ))}
  </dl>
);

interface Props { meta: ToolMeta; tool: ToolStatus | null; loading: boolean; /** Server is showing its last good answer. */ stale: boolean; index: number }

/**
 * One engineering quality tool: its real state as text, the numbers its own evidence published, the commit, time and job that
 * produced them, and an expandable evidence panel. A tool with no evidence says why instead of showing numbers.
 */
export default function ToolCard({ meta, tool, loading, stale, index }: Props) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const headingId = useId();
  const state = loading ? 'checking' : tool?.state ?? 'unavailable';
  const headline = tool ? meta.headline.map((k) => tool.metrics.find((m) => m.key === k)).filter((m): m is ToolMetric => Boolean(m)) : [];
  const duration = formatDuration(tool?.durationMs ?? null);
  const hasDetails = Boolean(tool && (tool.metrics.length > headline.length || tool.items.length || tool.notes.length || tool.reason || tool.target));
  const age = tool?.executedAt ? ageLabel(tool.executedAt) : null;

  return (
    <motion.li
      className={`eng-stat eng-tool eng-stat--${state}`}
      aria-labelledby={headingId}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(index, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      data-tool={meta.id}
    >
      <div className="eng-stat__head">
        <span className="eng-stat__icon" aria-hidden="true"><BrandMark name={meta.brand ?? 'github'} fallback={meta.icon} size={18} /></span>
        <div className="eng-tool__name">
          <h4 id={headingId} className="eng-stat__title">{tool?.name ?? meta.name}</h4>
          <p className="eng-tool__category">{tool?.category ?? meta.category}</p>
        </div>
      </div>

      <div className="eng-tool__state">
        <StatusPill state={state} stale={stale && !loading} label={tool?.label} />
        {tool?.freshness === 'stale' && tool.state !== 'stale' && <span className="eng-tool__flag">Older commit</span>}
      </div>

      <div className="eng-stat__body">
        {loading ? (
          <div role="status" aria-label={`Checking ${meta.name}`}><span className="eng-skeleton" aria-hidden="true" /><span className="eng-skeleton" aria-hidden="true" style={{ width: '60%', marginTop: 8 }} /></div>
        ) : !tool || tool.metrics.length === 0 ? (
          <p className="eng-stat__muted">{tool?.reason ?? 'No result has been published for this tool.'}</p>
        ) : (
          <>
            <Metrics metrics={headline} label={`${tool.name} results`} />
            {tool.reason && <p className="eng-stat__note">{tool.reason}</p>}
          </>
        )}
      </div>

      {tool && (tool.shortSha || tool.executedAt || duration) && (
        <div className="eng-tool__facts">
          {tool.shortSha && (
            <span className="eng-tool__fact" title="Commit this result verifies">
              <GitCommitHorizontal size={13} strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">Commit: </span>
              <a href={`${REPO_URL}/commit/${tool.sha}`} target="_blank" rel="noopener noreferrer"><code>{tool.shortSha}</code><span className="sr-only"> (opens in a new tab)</span></a>
            </span>
          )}
          {tool.executedAt && <span className="eng-tool__fact"><Clock size={13} strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">Last execution: </span>{formatWhen(tool.executedAt)}{age && <span className="eng-tool__age"> · {age}</span>}</span>}
          {duration && <span className="eng-tool__fact"><Timer size={13} strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">Duration: </span>{duration}</span>}
        </div>
      )}

      {tool && (tool.jobUrl || tool.reportUrl || hasDetails) && (
        <div className="eng-stat__foot eng-tool__foot">
          <span className="eng-tool__links">
            {tool.jobUrl && <EvidenceLink href={tool.jobUrl}>{tool.source === 'github-actions' ? 'Job' : 'Source'}</EvidenceLink>}
            {tool.reportUrl && tool.reportUrl !== tool.jobUrl && <EvidenceLink href={tool.reportUrl}>Report</EvidenceLink>}
          </span>
          {hasDetails && (
            <button type="button" className="eng-testing__toggle eng-tool__toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
              <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" className={open ? 'is-open' : undefined} />
              {open ? 'Hide' : 'Show'} details<span className="sr-only"> for {tool.name}</span>
            </button>
          )}
        </div>
      )}

      <AnimatePresence initial={false}>
        {open && tool && (
          <motion.div
            id={panelId}
            key="details"
            className="eng-testing__panel eng-tool__panel"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {tool.metrics.length > headline.length && <Metrics metrics={tool.metrics.filter((m) => !headline.includes(m))} label={`More ${tool.name} results`} className="eng-tool__metrics--more" />}
            <dl className="eng-tool__meta">
              {tool.target && <div><dt>Target</dt><dd>{tool.target}</dd></div>}
              <div><dt>Source</dt><dd>{SOURCE[tool.source]}</dd></div>
              {tool.runId && <div><dt>Workflow run</dt><dd><code>{tool.runId}</code></dd></div>}
              {tool.jobId && <div><dt>Job</dt><dd><code>{tool.jobId}</code></dd></div>}
            </dl>
            {tool.items.length > 0 && (
              <ul className="eng-checks" aria-label={`${tool.name} evidence`}>
                {tool.items.map((it) => (
                  <li key={it.id} className="eng-check">
                    <span className="eng-check__label">{it.url ? <a href={it.url} target="_blank" rel="noopener noreferrer">{it.label}<span className="sr-only"> (opens in a new tab)</span></a> : it.label}</span>
                    <StatusPill state={it.state} />
                    {it.note && <span className="eng-check__note">{it.note}</span>}
                    {it.metrics && <Metrics metrics={it.metrics.slice(0, 8)} label={`${it.label} results`} className="eng-tool__metrics--item" />}
                  </li>
                ))}
              </ul>
            )}
            {tool.notes.map((n) => <p key={n} className="eng-stat__note">{n}</p>)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

const SOURCE: Record<ToolStatus['source'], string> = {
  'github-actions': 'GitHub Actions job and published report',
  'github-status': 'GitHub commit status',
  'github-code-scanning': 'GitHub code scanning',
  'sonarqube-cloud': 'SonarQube Cloud',
  none: 'No evidence found',
};
