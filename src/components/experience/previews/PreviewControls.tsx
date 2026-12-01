'use client';

import { Pause, Play, RotateCcw, RotateCw, Maximize2, Minimize2 } from 'lucide-react';
import { SPEEDS, type Player } from './use-preview-player';

/** Play, pause, replay, reset, speed and expand: the same control row under every preview. */
export default function PreviewControls({ player, expanded, onToggleExpand, label }: { player: Player; expanded: boolean; onToggleExpand: () => void; label: string }) {
  const playing = player.status === 'playing';
  const toggle = playing ? player.pause : player.play;
  return (
    <div className="pv-controls" role="group" aria-label={`${label} controls`}>
      <button type="button" className="pv-btn" onClick={toggle} disabled={player.reduced} aria-label={playing ? 'Pause' : 'Play'}>
        {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}<span>{playing ? 'Pause' : 'Play'}</span>
      </button>
      <button type="button" className="pv-btn" onClick={player.replay} disabled={player.reduced} aria-label="Replay"><RotateCw size={14} aria-hidden="true" /><span>Replay</span></button>
      <button type="button" className="pv-btn" onClick={player.reset} disabled={player.reduced} aria-label="Reset"><RotateCcw size={14} aria-hidden="true" /><span>Reset</span></button>
      <div className="pv-speed" role="radiogroup" aria-label="Animation speed">
        {SPEEDS.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={player.speed === s} className="pv-btn pv-btn--chip" onClick={() => player.setSpeed(s)} disabled={player.reduced}>{s}×</button>
        ))}
      </div>
      <button type="button" className="pv-btn pv-expand" onClick={onToggleExpand} aria-expanded={expanded} aria-label={expanded ? 'Collapse preview' : 'Expand preview'}>
        {expanded ? <Minimize2 size={14} aria-hidden="true" /> : <Maximize2 size={14} aria-hidden="true" />}<span>{expanded ? 'Collapse' : 'Expand'}</span>
      </button>
    </div>
  );
}
