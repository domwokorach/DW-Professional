'use client';

import { ChevronDown, type LucideIcon } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { relationLabel } from '@/lib/engineering/actions';
import type { WorkflowEvidence } from '@/lib/engineering/types';
import StatusCard, { EvidenceLink } from './StatusCard';
import StatusPill from './StatusPill';

interface Props {
  evidence: WorkflowEvidence | null;
  icon: LucideIcon;
  title: string;
  /** What this workflow proves, in a sentence. */
  summary: string;
  loading: boolean;
  stale: boolean;
  index: number;
  /** Extra facts under the result (for example the axe checks that run inside CI). */
  children?: ReactNode;
  /** Name of the list shown when expanded ("Jobs and steps"). */
  checksLabel?: string;
}

/** One GitHub Actions workflow: real state, the commit it tested, the URL it targeted and its jobs, expandable. */
export default function WorkflowCard({ evidence, icon, title, summary, loading, stale, index, children, checksLabel = 'Jobs and steps' }: Props) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const state = loading ? 'checking' : evidence?.check.state ?? 'unavailable';
  const checks = evidence?.checks ?? [];

  return (
    <StatusCard
      index={index}
      icon={icon}
      brand="githubActions"
      title={title}
      state={state}
      stale={stale}
      when={evidence?.updatedAt}
      whenLabel="Last run"
      evidence={evidence?.runUrl ? { href: evidence.runUrl, label: 'Workflow run' } : null}
    >
      <p className="eng-stat__note">{summary}</p>
      {loading ? null : !evidence ? (
        <p className="eng-stat__muted">GitHub did not return this workflow. Nothing is guessed.</p>
      ) : (
        <>
          {evidence.check.detail && <p className="eng-stat__meta">{evidence.check.detail}</p>}
          {evidence.sha && <p className="eng-stat__meta">Commit <code>{evidence.shortSha}</code>{evidence.branch && <> on <code>{evidence.branch}</code></>}{evidence.event && <> · {evidence.event.replace(/_/g, ' ')}</>}</p>}
          <p className="eng-stat__note">{relationLabel(evidence)}</p>
          {evidence.target && <p className="eng-stat__meta">Target <code>{evidence.target}</code></p>}
          {children}
          {checks.length > 0 && (
            <>
              <button type="button" className="eng-testing__toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
                <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" className={open ? 'is-open' : undefined} />
                {open ? 'Hide' : 'Show'} {checksLabel.toLowerCase()} ({checks.length})
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={panelId}
                    key="checks"
                    className="eng-testing__panel"
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ul className="eng-checks" aria-label={checksLabel}>
                      {checks.map((c) => (
                        <li key={c.id} className="eng-check">
                          <span className="eng-check__label">{c.label}</span>
                          <StatusPill state={c.state} />
                          {c.note && <span className="eng-check__note">{c.note}</span>}
                        </li>
                      ))}
                    </ul>
                    <EvidenceLink href={evidence.workflowUrl}>All runs of this workflow</EvidenceLink>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
          {checks.length === 0 && evidence.runUrl && <p className="eng-stat__muted">Individual jobs were not reported for this run.</p>}
        </>
      )}
    </StatusCard>
  );
}
