'use client';

import { useEffect, useState } from 'react';
import { setPreferences } from '@/hooks/use-accessibility-preferences';
import { announce } from './live-announcer';

const supported = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

/** Splits text into short utterances: some engines stop on long ones. */
export function speechChunks(text: string, max = 220): string[] {
  const out: string[] = [];
  for (const sentence of text.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]*\s*/g) ?? []) {
    let rest = sentence.trim();
    while (rest.length > max) {
      const cut = rest.lastIndexOf(' ', max);
      out.push(rest.slice(0, cut > 0 ? cut : max));
      rest = rest.slice(cut > 0 ? cut : max).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

/** Read-aloud controls using the browser's own speech synthesis. Reads the selected text, or the main content if nothing is selected. */
export default function TextToSpeech() {
  const [state, setState] = useState<'idle' | 'speaking' | 'paused'>('idle');
  const ok = supported();

  useEffect(() => () => { if (supported()) window.speechSynthesis.cancel(); }, []);

  const read = () => {
    if (!ok) return;
    const selected = window.getSelection()?.toString().trim();
    const text = selected || document.getElementById('main-content')?.innerText || '';
    const chunks = speechChunks(text);
    if (!chunks.length) return announce('There is no text to read.');
    window.speechSynthesis.cancel();
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = document.documentElement.lang || 'en-GB';
      if (i === chunks.length - 1) u.onend = () => setState('idle');
      u.onerror = () => setState('idle');
      window.speechSynthesis.speak(u);
    });
    setState('speaking');
    announce(selected ? 'Reading the selected text.' : 'Reading the page.');
  };
  const pauseOrResume = () => {
    if (state === 'speaking') { window.speechSynthesis.pause(); setState('paused'); }
    else if (state === 'paused') { window.speechSynthesis.resume(); setState('speaking'); }
  };
  const stop = () => { window.speechSynthesis.cancel(); setState('idle'); announce('Stopped reading.'); };

  return (
    <section className="a11y-speech" aria-label="Read aloud">
      {ok ? (
        <>
          <button type="button" onClick={read}>Read selection or page</button>
          <button type="button" onClick={pauseOrResume} disabled={state === 'idle'}>{state === 'paused' ? 'Resume' : 'Pause'}</button>
          <button type="button" onClick={stop} disabled={state === 'idle'}>Stop</button>
        </>
      ) : (
        <span>Your browser does not provide speech synthesis. Use your screen reader or operating-system read-aloud feature instead.</span>
      )}
      <button type="button" onClick={() => { if (ok) window.speechSynthesis.cancel(); setPreferences({ speech: false }); }}>Close</button>
    </section>
  );
}
