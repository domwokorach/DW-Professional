import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { animationTokens as T, cssEasing } from '../src/lib/animation-tokens';
import { REVEAL_INIT_SCRIPT } from '../src/lib/reveal-init';
import { revealGeometry, visibleHeight } from '../src/lib/reveal-geometry';

const css = readFileSync('src/styles/reveal.css', 'utf8');
/** Last declaration wins in the cascade, and the compact overrides come after the defaults. */
const custom = (name: string, occurrence = 0) => {
  const hits = [...css.matchAll(new RegExp(`--${name}:([^;}]+)`, 'g'))].map((m) => m[1].trim());
  assert.ok(hits.length > occurrence, `reveal.css does not declare --${name} (${occurrence + 1} time(s))`);
  return hits[occurrence];
};

test('reveal.css mirrors the shared animation tokens', () => {
  assert.equal(custom('reveal-dur-in'), `${T.duration.enter}ms`);
  assert.equal(custom('reveal-dur-out'), `${T.duration.exit}ms`);
  assert.equal(custom('reveal-stagger'), `${T.stagger}ms`);
  assert.equal(custom('reveal-exit-scale'), String(T.exitScale).replace(/^0/, ''));
  assert.equal(custom('reveal-ease-in'), cssEasing(T.easing.enter).replace(/0\./g, '.'));
  assert.equal(custom('reveal-ease-out'), cssEasing(T.easing.exit).replace(/0\./g, '.'));
  // Defaults first, then the max-width:720px overrides.
  assert.equal(custom('reveal-y'), `${T.displacement.y}px`);
  assert.equal(custom('reveal-x'), `${T.displacement.x}px`);
  assert.equal(custom('reveal-y', 1), `${T.displacement.compactY}px`);
  assert.equal(custom('reveal-x', 1), `${T.displacement.compactX}px`);
  assert.match(css, new RegExp(`@media\\(max-width:${T.compact}px\\)`));
});

test('token values stay inside the agreed design ranges', () => {
  assert.ok(T.duration.enter >= 600 && T.duration.enter <= 750, 'entrance 600–750ms');
  assert.ok(T.duration.exit >= 350 && T.duration.exit <= 450, 'exit 350–450ms');
  assert.ok(T.displacement.y >= 24 && T.displacement.y <= 40, 'vertical 24–40px');
  assert.ok(T.displacement.x >= 24 && T.displacement.x <= 48, 'horizontal 24–48px');
  assert.ok(T.displacement.compactY >= 16 && T.displacement.compactY <= 24, 'mobile vertical 16–24px');
  assert.ok(T.displacement.compactX >= 16 && T.displacement.compactX <= 24, 'mobile horizontal 16–24px');
  assert.ok(T.stagger >= 60 && T.stagger <= 100, 'child stagger 60–100ms');
  assert.ok(T.threshold >= 0.15 && T.threshold <= 0.25, 'viewport threshold 15–25%');
  assert.deepEqual([...T.easing.enter], [0.22, 1, 0.36, 1]);
  assert.deepEqual([...T.easing.exit], [0.4, 0, 1, 1]);
});

test('the reveal bootstrap opts out of reduced motion and cannot leave content hidden', () => {
  assert.match(REVEAL_INIT_SCRIPT, /prefers-reduced-motion: reduce/);
  assert.match(REVEAL_INIT_SCRIPT, /return/);
  assert.match(REVEAL_INIT_SCRIPT, /'armed'/);
  // The failsafe shows everything again if the orchestrator never mounts.
  assert.match(REVEAL_INIT_SCRIPT, new RegExp(`'off'\\)\\},${T.failsafeMs}\\)`));
  assert.match(REVEAL_INIT_SCRIPT, /^\(function\(\)\{try\{/);
});

test('reduced motion and the un-armed state leave every revealed element visible', () => {
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(css, /opacity:1!important;transform:none!important/);
  // Only "armed" (before hydration) and an explicit "out" hide anything.
  const hiding = css.slice(css.indexOf('html[data-reveal="armed"]'), css.indexOf('html[data-reveal="ready"] [data-reveal]{'));
  assert.match(hiding, /html\[data-reveal="armed"\] \[data-reveal\],/);
  assert.match(hiding, /html\[data-reveal="ready"\] \[data-reveal\]\[data-reveal-state="out"\]/);
  // Only compositor properties are animated, so nothing reflows and nothing shifts.
  assert.match(css, /transition:opacity var\(--rv-dur\)[^;]*,transform var\(--rv-dur\)/);
  assert.ok(!/transition:[^;]*(width|height|margin|padding|top|left)/.test(css), 'no layout property is transitioned');
});

test('the shared viewport rule arrives on a fifth, caps for tall sections, and reads the side geometrically', () => {
  const viewport = 800;
  const card = { top: 600, height: 300 };
  assert.equal(revealGeometry(card, viewport, visibleHeight(card, viewport)).onScreen, true, '200px of 300px is in');
  const barely = { top: 760, height: 300 };
  assert.equal(revealGeometry(barely, viewport, visibleHeight(barely, viewport)).onScreen, false, '40px of 300px is not');

  // A fifth of a 4000px section is never on screen at once, so the cap decides.
  const tall = { top: 650, height: 4000 };
  assert.equal(visibleHeight(tall, viewport), 150);
  assert.equal(revealGeometry(tall, viewport, 150).onScreen, true);
  assert.equal(revealGeometry(tall, viewport, viewport * T.viewportThreshold - 1).onScreen, false);

  // Side follows the element's centre, not a remembered scroll direction.
  assert.equal(revealGeometry({ top: 600, height: 300 }, viewport, 200).from, 'below');
  assert.equal(revealGeometry({ top: -100, height: 300 }, viewport, 200).from, 'above');
  assert.equal(revealGeometry({ top: -320, height: 300 }, viewport, 0).from, 'above');
  assert.equal(revealGeometry({ top: 820, height: 300 }, viewport, 0).from, 'below');
});

test('the shared rule is marked as a worklet, so the native app runs it on the UI thread', () => {
  const source = readFileSync('src/lib/reveal-geometry.ts', 'utf8');
  assert.equal(source.match(/'worklet';/g)?.length, 2);
});
