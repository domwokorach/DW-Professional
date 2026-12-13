// Pure logic behind the accessibility panel: validation of stored values, the mapping onto <html>, the pre-paint
// script and the speech chunking.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import vm from 'node:vm';
import {
  ACCESSIBILITY_INIT_SCRIPT, A11Y_KEY, DEFAULT_PREFERENCES, isDefault, sanitisePreferences, toRootState,
} from '../src/lib/accessibility';
import { REVEAL_INIT_SCRIPT } from '../src/lib/reveal-init';
import { speechChunks } from '../src/components/accessibility/text-to-speech';

/** Runs an inline <head> script against a minimal fake document and returns the attributes it set. */
function runInline(script: string, stored: string | null, reducedMotion = false, preset: Record<string, string> = {}) {
  const attrs: Record<string, string> = { ...preset };
  const style: Record<string, string> = {};
  const timers: Array<() => void> = [];
  const context = {
    document: { documentElement: { setAttribute: (k: string, v: string) => { attrs[k] = v; }, getAttribute: (k: string) => attrs[k] ?? null, style: { setProperty: (k: string, v: string) => { style[k] = v; } } } },
    localStorage: { getItem: (k: string) => (k === A11Y_KEY ? stored : null) },
    matchMedia: () => ({ matches: reducedMotion }),
    setTimeout: (fn: () => void) => { timers.push(fn); return 0; },
  };
  vm.runInNewContext(script, context);
  return { attrs, style };
}

describe('accessibility preferences', () => {
  test('defaults are all off and report as default', () => {
    assert.equal(isDefault(DEFAULT_PREFERENCES), true);
    assert.equal(DEFAULT_PREFERENCES.motion, 'system');
    assert.equal(DEFAULT_PREFERENCES.highContrast, false);
  });

  test('sanitise rejects junk and clamps out-of-range values', () => {
    assert.deepEqual(sanitisePreferences(null), DEFAULT_PREFERENCES);
    assert.deepEqual(sanitisePreferences('nope'), DEFAULT_PREFERENCES);
    const p = sanitisePreferences({ textSize: 999, letterSpacing: 99, wordSpacing: -4, lineHeight: 'x', motion: 'sideways', uppercase: 'yes', lensLevel: 7, highContrast: true });
    assert.equal(p.textSize, 100);
    assert.equal(p.letterSpacing, 3);
    assert.equal(p.wordSpacing, 0);
    assert.equal(p.lineHeight, 0);
    assert.equal(p.motion, 'system');
    assert.equal(p.uppercase, false);
    assert.equal(p.lensLevel, 2);
    assert.equal(p.highContrast, true);
  });

  test('valid values survive a round trip', () => {
    const wanted = { ...DEFAULT_PREFERENCES, textSize: 150, motion: 'off' as const, uppercase: true, lensLevel: 3, virtualKeyboard: true };
    assert.deepEqual(sanitisePreferences(JSON.parse(JSON.stringify(wanted))), wanted);
  });

  test('sound off is a validated boolean that maps to data-a11y-sound', () => {
    assert.equal(DEFAULT_PREFERENCES.soundOff, false);
    assert.equal(sanitisePreferences({ soundOff: 'yes' }).soundOff, false);
    assert.equal(sanitisePreferences({ soundOff: true }).soundOff, true);
    assert.equal(toRootState({ ...DEFAULT_PREFERENCES, soundOff: true }).attrs['data-a11y-sound'], 'off');
    assert.equal(toRootState(DEFAULT_PREFERENCES).attrs['data-a11y-sound'], null);
  });

  test('toRootState maps preferences to attributes and removes defaults', () => {
    const off = toRootState(DEFAULT_PREFERENCES);
    assert.ok(Object.values(off.attrs).every((v) => v === null));
    const on = toRootState({ ...DEFAULT_PREFERENCES, highContrast: true, textSize: 200, uppercase: true, motion: 'reduced', letterSpacing: 1 });
    assert.equal(on.attrs['data-a11y-contrast'], 'high');
    assert.equal(on.attrs['data-a11y-text'], '200');
    assert.equal(on.attrs['data-a11y-uppercase'], 'on');
    assert.equal(on.attrs['data-a11y-motion'], 'reduced');
    assert.equal(on.attrs['data-a11y-spacing'], 'on');
    assert.equal(on.vars['--a11y-zoom'], '2');
  });

  test('the spacing variables never fall below the WCAG 1.4.12 text-spacing line height', () => {
    assert.ok(Number(toRootState(DEFAULT_PREFERENCES).vars['--a11y-line']) >= 1.5);
  });

  test('init script applies saved choices before paint and tolerates bad storage', () => {
    const { attrs, style } = runInline(ACCESSIBILITY_INIT_SCRIPT, JSON.stringify({ highContrast: true, motion: 'off', textSize: 125, uppercase: true }));
    assert.equal(attrs['data-a11y-contrast'], 'high');
    assert.equal(attrs['data-a11y-motion'], 'off');
    assert.equal(attrs['data-a11y-text'], '125');
    assert.equal(style['--a11y-zoom'], '1.25');
    assert.deepEqual(runInline(ACCESSIBILITY_INIT_SCRIPT, '{not json').attrs, {});
    assert.deepEqual(runInline(ACCESSIBILITY_INIT_SCRIPT, null).attrs, {});
  });

  test('scroll-reveal does not arm when the visitor turned animations off, nor for the system setting', () => {
    assert.equal(runInline(REVEAL_INIT_SCRIPT, null).attrs['data-reveal'], 'armed');
    assert.equal(runInline(REVEAL_INIT_SCRIPT, null, true).attrs['data-reveal'], undefined);
    assert.equal(runInline(REVEAL_INIT_SCRIPT, null, false, { 'data-a11y-motion': 'off' }).attrs['data-reveal'], undefined);
  });

  test('speechChunks splits long text into short utterances without losing words', () => {
    const text = `${'word '.repeat(120)}end. Next sentence! Last one?`;
    const chunks = speechChunks(text);
    assert.ok(chunks.every((c) => c.length <= 220));
    assert.equal(chunks.join(' ').replace(/\s+/g, ' '), text.replace(/\s+/g, ' ').trim());
    assert.deepEqual(speechChunks('   '), []);
  });
});
