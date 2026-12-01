'use client';

import { useState } from 'react';
import { LEARNING_SCENE_TICKS, learningPhases, learningSceneAt, learningScenes, typedLines, type LearningScene } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

const DB_TABLES = [
  { name: 'courses', cols: ['id', 'title'] },
  { name: 'lessons', cols: ['id', 'course_id', 'title'] },
];

/** One of the four demonstrations. Earlier scenes are complete, later ones empty, so the whole stage is a function of the tick. */
function Scene({ scene, state, local }: { scene: LearningScene; state: 'past' | 'active' | 'next'; local: number }) {
  const p = state === 'past' ? { source: 1, result: 1, command: 1, output: 1 } : state === 'next' ? { source: 0, result: 0, command: 0, output: 0 } : learningPhases(local);
  const code = typedLines(scene.source.lines, p.source);
  const result = typedLines(scene.result.lines, p.result);
  const late = state === 'past' || local >= LEARNING_SCENE_TICKS * 0.8;
  const typing = state === 'active' && p.source > 0 && p.source < 1;
  return (
    <div className={`pv-lw__scene is-${state}`}>
      <div className="pv-lw__pane pv-lw__source">
        <p className="pv-lw__file">{scene.source.file}</p>
        <pre>{code.map((line, i) => <span key={i}>{line}{typing && i === code.findLastIndex(Boolean) && <i className="pv-term__cursor" />}{'\n'}</span>)}</pre>
      </div>
      <div className="pv-lw__pane pv-lw__result">
        <p className="pv-lw__file">{scene.result.title}</p>
        {scene.id === 'frontend' && (
          <div className={`pv-lw__site${late ? ' is-narrow' : ''}`}>
            <b className={p.result > 0 ? 'is-on' : ''}>{scene.result.lines[0]}</b>
            <div className={`pv-lw__card${p.result > 0.4 ? ' is-on' : ''}`}><h5>{scene.result.lines[1]}</h5><span className={`pv-lw__btn${p.result > 0.8 ? ' is-on' : ''}`}>{scene.result.lines[2]}</span></div>
          </div>
        )}
        {scene.id === 'api' && <pre className="pv-lw__json">{result.map((line, i) => <span key={i} className={i === 0 ? 'is-ok' : ''}>{line}{'\n'}</span>)}</pre>}
        {scene.id === 'database' && (
          <>
            <div className={`pv-lw__tables${p.source > 0.3 ? ' is-on' : ''}`}>
              {DB_TABLES.map((t, i) => (
                <div key={t.name} className="pv-lw__table">{i > 0 && <span className="pv-lw__rel" aria-hidden="true">1 ─ ∞</span>}<b>{t.name}</b><small>{t.cols.join(' · ')}</small></div>
              ))}
            </div>
            <pre className="pv-lw__json">{result.map((line, i) => <span key={i} className={i === 0 ? 'is-head' : ''}>{line}{'\n'}</span>)}</pre>
          </>
        )}
        {scene.id === 'testing' && (
          <ul className="pv-lw__tests">
            {scene.result.lines.map((line, i) => <li key={line} className={p.result > (i + 0.5) / scene.result.lines.length ? 'is-on' : ''}><b aria-hidden="true">✓</b> {line}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * Developer-workspace preview for the Professional Development entry: source typing into a result, over a simulated
 * terminal, cycling through frontend, API, database and testing. All content is sample text from `learningScenes`;
 * nothing runs and the test counts are illustrative, not results.
 */
export default function LearningWorkspacePreview({ player }: { player: Player }) {
  const [picked, setPicked] = useState<number | null>(null);
  const scene = player.reduced ? picked ?? learningScenes.length - 1 : learningSceneAt(player.tick);
  const local = player.reduced ? LEARNING_SCENE_TICKS : player.tick - scene * LEARNING_SCENE_TICKS;
  const current = learningScenes[scene];
  const p = learningPhases(local);
  const done = !player.reduced && player.tick >= learningScenes.length * LEARNING_SCENE_TICKS;

  const choose = (i: number) => { setPicked(i); player.seek?.(i * LEARNING_SCENE_TICKS); };

  return (
    <div className="pv-lw">
      <div role="radiogroup" aria-label="Topic" className="pv-seg">
        {learningScenes.map((s, i) => <button key={s.id} type="button" role="radio" aria-checked={scene === i} onClick={() => choose(i)}>{s.label}</button>)}
      </div>
      <div className="pv-lw__stage" aria-hidden="true">
        {learningScenes.map((s, i) => <Scene key={s.id} scene={s} state={i < scene ? 'past' : i > scene ? 'next' : 'active'} local={done ? LEARNING_SCENE_TICKS : local} />)}
      </div>
      <div className="pv-term pv-lw__term" aria-hidden="true">
        <div className="pv-term__bar"><i /><i /><i /><span>~/course-project — simulated</span></div>
        <div className="pv-term__body">
          <div className="pv-term__line"><span className="pv-term__prompt">$</span> <span className="tk-bin">{current.command.slice(0, Math.ceil(current.command.length * p.command))}</span>{p.command < 1 && <span className="pv-term__cursor" />}</div>
          {current.output.map((o, i) => p.output > i / current.output.length && <div key={o.text} className={`pv-term__line is-${o.tone}`}>{o.tone === 'ok' && <b>✓ </b>}{o.text}</div>)}
        </div>
      </div>
      {/* Static text equivalent of the animation for assistive technology. */}
      <ul className="sr-only">
        {learningScenes.map((s) => <li key={s.id}>{s.label}: {s.source.file}, then {s.result.title.toLowerCase()}. Sample output only.</li>)}
      </ul>
    </div>
  );
}
