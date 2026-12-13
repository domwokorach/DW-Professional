'use client';

import { useEffect, useRef, useState } from 'react';
import { setPreferences } from '@/hooks/use-accessibility-preferences';
import { announce } from './live-announcer';

type Field = HTMLInputElement | HTMLTextAreaElement;
const TEXT_TYPES = new Set(['text', 'search', 'email', 'tel', 'url', 'password', 'number', '']);

export const isTextField = (el: EventTarget | null): el is Field =>
  (el instanceof HTMLInputElement && TEXT_TYPES.has(el.type)) || el instanceof HTMLTextAreaElement;

/** Sets a value the way the browser does, so React-controlled fields see an ordinary `input` event. */
function setValue(el: Field, value: string) {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Caret range; some input types (email, number) do not expose one, so fall back to the end of the value. */
function caret(el: Field): [number, number] {
  try {
    if (el.selectionStart !== null && el.selectionEnd !== null) return [el.selectionStart, el.selectionEnd];
  } catch {
    /* not selectable */
  }
  return [el.value.length, el.value.length];
}

function setCaret(el: Field, pos: number) {
  try {
    el.setSelectionRange(pos, pos);
  } catch {
    /* not selectable */
  }
}

export function typeInto(el: Field, text: string) {
  const [start, end] = caret(el);
  setValue(el, el.value.slice(0, start) + text + el.value.slice(end));
  setCaret(el, start + text.length);
}

export function backspaceIn(el: Field) {
  const [start, end] = caret(el);
  if (start !== end) {
    setValue(el, el.value.slice(0, start) + el.value.slice(end));
    setCaret(el, start);
  } else if (start > 0) {
    setValue(el, el.value.slice(0, start - 1) + el.value.slice(end));
    setCaret(el, start - 1);
  }
}

const LETTERS = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['z', 'x', 'c', 'v', 'b', 'n', 'm']];
const SYMBOLS = [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['-', '/', ':', ';', '(', ')', '£', '&', '@', '"'], ['.', ',', '?', '!', "'", '#', '+', '=', '%']];
const NAMES: Record<string, string> = {
  '-': 'Hyphen', '/': 'Slash', ':': 'Colon', ';': 'Semicolon', '(': 'Open bracket', ')': 'Close bracket', '£': 'Pound sign',
  '&': 'Ampersand', '@': 'At sign', '"': 'Double quote', '.': 'Full stop', ',': 'Comma', '?': 'Question mark',
  '!': 'Exclamation mark', "'": 'Apostrophe', '#': 'Hash', '+': 'Plus', '=': 'Equals', '%': 'Percent',
};

/**
 * Optional on-screen keyboard (adapted from the Aceternity Keyboard idea, in plain CSS). It types into the
 * last focused text field at the caret, works with mouse, touch and keyboard, keeps focus in the field when
 * pressed with a pointer, makes no sound, and listens to no global key presses, so browser and OS shortcuts
 * and assistive technology are untouched.
 */
export default function VirtualKeyboard() {
  const fieldRef = useRef<Field | null>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [symbols, setSymbols] = useState(false);
  const [shift, setShift] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-a11y-vk', 'on');
    const onFocus = (e: FocusEvent) => {
      if (!isTextField(e.target) || rootRef.current?.contains(e.target)) return;
      fieldRef.current = e.target;
      setTarget(e.target.labels?.[0]?.textContent?.trim() || e.target.getAttribute('aria-label') || e.target.name || 'text field');
    };
    document.addEventListener('focusin', onFocus);
    return () => {
      document.documentElement.removeAttribute('data-a11y-vk');
      document.removeEventListener('focusin', onFocus);
    };
  }, []);

  const withField = (fn: (el: Field) => void) => {
    const el = fieldRef.current;
    if (!el || !el.isConnected) return announce('Select a text field first, then use the on-screen keyboard.');
    fn(el);
  };
  const press = (key: string) => {
    withField((el) => typeInto(el, shift && !symbols ? key.toUpperCase() : key));
    if (shift) setShift(false);
  };
  // A pointer press must not move focus out of the field (that would lose the caret).
  const keep = (e: React.PointerEvent | React.MouseEvent) => e.preventDefault();

  const rows = symbols ? SYMBOLS : LETTERS;
  const label = (k: string) => NAMES[k] ?? (shift && !symbols ? k.toUpperCase() : k);
  const keyButton = (k: string) => (
    <button key={k} type="button" className="a11y-key" aria-label={label(k)} onPointerDown={keep} onMouseDown={keep} onClick={() => press(k)}>
      {shift && !symbols ? k.toUpperCase() : k}
    </button>
  );

  return (
    <div ref={rootRef} className="a11y-vk" role="group" aria-label="On-screen keyboard" data-testid="virtual-keyboard">
      <div className="a11y-vk__head">
        <span aria-live="polite">{target ? `Typing into: ${target}` : 'Select a text field to type into.'}</span>
        <button type="button" className="a11y-vk__close" onClick={() => setPreferences({ virtualKeyboard: false })}>Close keyboard</button>
      </div>
      {rows.map((row, i) => (
        <div className="a11y-vk__row" key={i}>
          {i === 2 && !symbols && (
            <button type="button" className="a11y-key a11y-key--wide" aria-pressed={shift} onPointerDown={keep} onMouseDown={keep} onClick={() => setShift((s) => !s)}>Shift</button>
          )}
          {row.map(keyButton)}
          {i === 2 && (
            <button type="button" className="a11y-key a11y-key--wide" aria-label="Backspace" onPointerDown={keep} onMouseDown={keep} onClick={() => withField(backspaceIn)}>⌫</button>
          )}
        </div>
      ))}
      <div className="a11y-vk__row">
        <button type="button" className="a11y-key a11y-key--wide" aria-pressed={symbols} aria-label={symbols ? 'Letters' : 'Numbers and punctuation'} onPointerDown={keep} onMouseDown={keep} onClick={() => setSymbols((s) => !s)}>{symbols ? 'ABC' : '123'}</button>
        <button type="button" className="a11y-key a11y-key--space" aria-label="Space" onPointerDown={keep} onMouseDown={keep} onClick={() => press(' ')}>Space</button>
        <button
          type="button"
          className="a11y-key a11y-key--wide"
          aria-label="Enter"
          onPointerDown={keep}
          onMouseDown={keep}
          onClick={() => withField((el) => (el instanceof HTMLTextAreaElement ? typeInto(el, '\n') : el.form?.requestSubmit()))}
        >
          Enter
        </button>
      </div>
    </div>
  );
}
