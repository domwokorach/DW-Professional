'use client';

import { useEffect, useRef } from 'react';
import { terminalFrame, terminalScript } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

/**
 * Simulated terminal. Visual reference: Aceternity UI Terminal (window chrome, typed commands, cursor), hand-ported to
 * plain CSS without its keystroke audio. Nothing is executed: every line is text from `terminalScript`.
 */
export default function EngineeringTerminal({ player }: { player: Player }) {
  const body = useRef<HTMLDivElement>(null);
  const frame = terminalFrame(player.tick);
  const lastIndex = frame.length - 1;
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [frame.length, player.tick]);

  return (
    <div className="pv-term">
      <div className="pv-term__bar" aria-hidden="true"><i /><i /><i /><span>~/ui-components — simulated</span></div>
      <div className="pv-term__body" ref={body} aria-hidden="true">
        {frame.map(({ line, text, typing, percent }, i) => (
          <div key={i} className={`pv-term__line pv-term__line--${line.kind}${line.kind === 'out' && line.tone ? ` is-${line.tone}` : ''}`}>
            {line.kind === 'cmd' && <><span className="pv-term__prompt">$</span> <span className="pv-term__cmd">{text.split(' ').map((w, j) => <span key={j} className={j === 0 ? 'tk-bin' : w.startsWith('-') ? 'tk-flag' : 'tk-arg'}>{w} </span>)}</span>{typing && i === lastIndex && <span className="pv-term__cursor" />}</>}
            {line.kind === 'out' && <>{line.tone === 'ok' && <b>✓ </b>}{line.tone === 'warn' && <b>⚠ </b>}{text}</>}
            {line.kind === 'progress' && <><span>{text}</span><span className="pv-term__bar-track"><span style={{ width: `${percent}%` }} /></span><span>{percent}%</span></>}
          </div>
        ))}
        {frame.length > 0 && frame[lastIndex].line.kind !== 'cmd' && player.status !== 'done' && <span className="pv-term__cursor" />}
      </div>
      {/* Accessible static fallback: the complete transcript, always available to assistive technology. */}
      <pre className="sr-only">{terminalScript.map((l) => (l.kind === 'cmd' ? `$ ${l.text}` : l.text)).join('\n')}</pre>
    </div>
  );
}
