'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import { formatDuration } from '@/lib/engineering/dashboard';
import { STATUS_LABELS, type JenkinsStage } from '@/lib/engineering/types';
import StatusPill from './StatusPill';
import { StageIcon } from './stage-icons';

/**
 * Pipeline Graph View-style rendering of the published stage tree. Structure (sequence vs parallel) comes from the
 * report, not from a hardcoded layout; groups show their rolled-up state but are not counted as extra stages.
 */
export default function PipelineGraph({ stages }: { stages: JenkinsStage[] }) {
  return (
    <ol className="eng-flow" aria-label="Pipeline stages in execution order">
      {stages.map((s) => <Node key={s.id} stage={s} depth={0} />)}
    </ol>
  );
}

function Node({ stage, depth }: { stage: JenkinsStage; depth: number }) {
  if (stage.children?.length) return <Group stage={stage} depth={depth} />;
  const time = formatDuration(stage.durationMs);
  return (
    <li className={`eng-node eng-node--${stage.state}`}>
      <details className="eng-node__card">
        <summary>
          <span className="eng-node__icon" aria-hidden="true"><StageIcon label={stage.label} /></span>
          <span className="eng-node__name">{stage.label}</span>
          <span className="eng-node__time">{time ?? '—'}</span>
          <StatusPill state={stage.state} />
        </summary>
        <dl className="eng-node__details">
          <div><dt>Result</dt><dd>{STATUS_LABELS[stage.state]}</dd></div>
          <div><dt>Duration</dt><dd>{time ?? 'Not published'}</dd></div>
          <div><dt>Stage id</dt><dd><code>{stage.id}</code></dd></div>
        </dl>
      </details>
    </li>
  );
}

function Group({ stage, depth }: { stage: JenkinsStage; depth: number }) {
  const [open, setOpen] = useState(true);
  const reduced = useReducedMotion();
  const id = useId();
  const count = countLeaves(stage);
  return (
    <li className={`eng-group eng-group--${stage.parallel ? 'parallel' : 'seq'} eng-group--d${depth}`}>
      <button type="button" className="eng-group__head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="eng-node__icon" aria-hidden="true"><StageIcon label={stage.label} /></span>
        <span className="eng-group__name">{stage.label}</span>
        <span className="eng-group__meta">{stage.parallel ? 'Parallel' : 'Sequential'} · {count} stage{count === 1 ? '' : 's'}</span>
        <StatusPill state={stage.state} />
        <ChevronDown className="eng-group__chev" size={16} strokeWidth={1.7} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="eng-group__body"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <ol
              className={stage.parallel ? 'eng-lanes' : 'eng-flow eng-flow--nested'}
              aria-label={stage.parallel ? `${stage.label}: branches that ran in parallel` : `${stage.label}: steps in order`}
            >
              {stage.children!.map((c) => <Node key={c.id} stage={c} depth={depth + 1} />)}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

const countLeaves = (s: JenkinsStage): number => (s.children?.length ? s.children.reduce((n, c) => n + countLeaves(c), 0) : 1);
