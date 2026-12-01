'use client';

import { Timer } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { formatDuration, leafStages, longestIds, stagesForView, type DurationView } from '@/lib/engineering/dashboard';
import { STATUS_LABELS, type JenkinsStage } from '@/lib/engineering/types';

const VIEWS: { key: DurationView; label: string }[] = [
  { key: 'order', label: 'Execution order' },
  { key: 'longest', label: 'Longest' },
  { key: 'passed', label: 'Passed' },
  { key: 'failed', label: 'Failed' },
  { key: 'skipped', label: 'Skipped' },
];

/** Horizontal bars of each stage's own duration (seconds). Parallel stages overlap, so the bars are never summed. */
export default function PipelineDurationChart({ stages, totalMs }: { stages: JenkinsStage[]; totalMs: number | null }) {
  const reduced = useReducedMotion();
  const [view, setView] = useState<DurationView>('order');
  const all = leafStages(stages);
  const rows = stagesForView(all, view);
  const max = Math.max(1, ...all.map((s) => s.durationMs ?? 0));
  const top = longestIds(all);
  const total = formatDuration(totalMs);

  return (
    <div className="eng-dur">
      <div className="eng-dur__head">
        <p className="eng-dur__total">
          <Timer size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>Pipeline total <strong>{total ?? 'not published'}</strong></span>
        </p>
        <div className="eng-seg" role="group" aria-label="Show stages">
          {VIEWS.map((v) => (
            <button key={v.key} type="button" className="eng-seg__btn" aria-pressed={view === v.key} onClick={() => setView(v.key)}>{v.label}</button>
          ))}
        </div>
      </div>
      <p className="eng-dur__note">Each bar is one stage&apos;s own run time. Quality gates run in parallel, so the bars overlap in time and do not add up to the total, which is Jenkins&apos; own measurement.</p>

      {rows.length === 0 ? (
        <p className="eng-muted eng-dur__empty">No {view === 'failed' ? 'failed or unstable' : view} stages in this build.</p>
      ) : (
        <table className="eng-dur__table">
          <caption className="sr-only">Stage durations, {VIEWS.find((v) => v.key === view)?.label.toLowerCase()}</caption>
          <thead className="sr-only"><tr><th scope="col">Stage</th><th scope="col">Duration</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {rows.map((s, i) => {
              const secs = s.durationMs === null ? null : Math.round(s.durationMs / 1000);
              return (
                <tr key={`${view}-${s.id}`} className={`eng-dur__row eng-dur__row--${s.state}${top.has(s.id) ? ' is-top' : ''}`}>
                  <th scope="row" className="eng-dur__name">{s.label}{s.group && <span className="eng-dur__group"> · {s.group}</span>}</th>
                  <td className="eng-dur__barcell"><div className="eng-dur__barwrap">
                    <span className="eng-dur__track" aria-hidden="true">
                      <motion.span
                        className="eng-dur__bar"
                        {...(reduced
                          ? { style: { scaleX: (s.durationMs ?? 0) / max } }
                          : { initial: { scaleX: 0 }, animate: { scaleX: (s.durationMs ?? 0) / max }, transition: { duration: 0.5, delay: Math.min(i, 12) * 0.025, ease: [0.22, 1, 0.36, 1] as const } })}
                      />
                    </span>
                    <span className="eng-dur__time" title={secs === null ? undefined : `${secs} seconds`}>{formatDuration(s.durationMs) ?? 'Not published'}</span>
                  </div></td>
                  <td className="eng-dur__state">{STATUS_LABELS[s.state]}{top.has(s.id) && <span className="eng-dur__flag"> · longest</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
