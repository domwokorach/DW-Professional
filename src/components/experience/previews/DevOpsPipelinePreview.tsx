'use client';

import { useState } from 'react';
import { pipelineCode, pipelineStages, PIPELINE_STAGE_TICKS as S } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

type Status = 'pending' | 'running' | 'success' | 'failed';
const FAIL_AT = 3; // the "Tests" stage in the failure scenario
const KEYWORDS = /\b(from|import|def|return)\b/;

/** One highlighted Python line, split into keyword / string / decorator / plain spans. */
function Code({ line }: { line: string }) {
  return <>{line.split(/(\bfrom\b|\bimport\b|\bdef\b|\breturn\b|"[^"]*"|@\w+)/).map((p, i) => (
    <span key={i} className={KEYWORDS.test(p) ? 'tk-kw' : p.startsWith('"') ? 'tk-str' : p.startsWith('@') ? 'tk-dec' : undefined}>{p}</span>
  ))}</>;
}

/** Illustrative CI/CD flow: Python to AWS. Each stage's state is a pure function of the player's tick. */
export default function DevOpsPipelinePreview({ player }: { player: Player }) {
  const [fail, setFail] = useState(false);
  const stageAt = Math.min(pipelineStages.length, Math.floor(player.tick / S));
  const statusOf = (i: number): Status => {
    if (fail && i > FAIL_AT) return 'pending';
    if (fail && i === FAIL_AT && i < stageAt) return 'failed';
    return i < stageAt ? 'success' : i === stageAt && player.tick < player.total ? 'running' : 'pending';
  };
  const reached = (id: string) => pipelineStages.findIndex((s) => s.id === id) < stageAt && !(fail && pipelineStages.findIndex((s) => s.id === id) >= FAIL_AT);
  const log = pipelineStages.slice(0, Math.min(stageAt + 1, fail ? FAIL_AT + 1 : 9)).map((s, i) => `${statusOf(i) === 'failed' ? '✗' : statusOf(i) === 'success' ? '✓' : '…'} ${s.detail}`);
  const done = !fail && stageAt >= pipelineStages.length;

  return (
    <div className="pv-pipe">
      <ol className="pv-pipe__stages" aria-label="Pipeline stages">
        {pipelineStages.map((s, i) => (
          <li key={s.id} className={`pv-stage is-${statusOf(i)}`}>
            <span className="pv-stage__dot" aria-hidden="true">{statusOf(i) === 'success' ? '✓' : statusOf(i) === 'failed' ? '✗' : i + 1}</span>
            <span className="pv-stage__label">{s.label}</span>
            <span className="sr-only">: {statusOf(i)}</span>
          </li>
        ))}
      </ol>
      <div className="pv-pipe__bar" role="progressbar" aria-label="Pipeline progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((Math.min(player.tick, player.total) / player.total) * 100)}>
        <span style={{ transform: `scaleX(${Math.min(player.tick, player.total) / player.total})` }} className={fail && stageAt > FAIL_AT ? 'is-failed' : undefined} />
      </div>
      <div className="pv-pipe__grid">
        <pre className="pv-code" aria-label="Python code preview">{pipelineCode.map((l, i) => <div key={i}><Code line={l} /></div>)}</pre>
        <div className="pv-pipe__log" aria-label="Pipeline log">{log.map((l, i) => <div key={i} className={l.startsWith('✗') ? 'is-failed' : l.startsWith('✓') ? 'is-ok' : ''}>{l}</div>)}</div>
        <div className="pv-pipe__infra" aria-hidden="true">
          <div className="pv-infra__row">{reached('docker') && [0, 1, 2].map((n) => <span key={n} className="pv-container" style={{ animationDelay: `${n * 120}ms` }}>🐳</span>)}</div>
          <div className="pv-infra__row">{reached('k8s') && [0, 1, 2, 3].map((n) => <span key={n} className="pv-pod" style={{ animationDelay: `${n * 120}ms` }} />)}</div>
          <div className={`pv-cloud${reached('aws') ? ' is-on' : ''}`}>AWS{done && <b> · healthy</b>}</div>
        </div>
      </div>
      <label className="pv-toggle"><input type="checkbox" checked={fail} onChange={(e) => { setFail(e.target.checked); player.replay(); }} /> Simulate a failing test run</label>
    </div>
  );
}
