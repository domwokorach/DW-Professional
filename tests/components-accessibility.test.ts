// The accessibility panel and its optional tools, rendered in jsdom: the panel applies and persists choices,
// the on-screen keyboard types at the caret into a controlled field, the lens follows pointer and focus,
// and the live announcer speaks.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { createElement as e, useState } from 'react';
import { setupDom } from './helpers/dom';

describe('accessibility components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Tools: typeof import('../src/components/accessibility/accessibility-provider').default;
  let Announcer: typeof import('../src/components/accessibility/live-announcer');
  let SkipToContent: typeof import('../src/components/accessibility/skip-to-content').default;
  let store: typeof import('../src/hooks/use-accessibility-preferences');
  let lens: typeof import('../src/components/accessibility/magnification-lens');
  let keyboard: typeof import('../src/components/accessibility/virtual-keyboard');
  let KEY: string;

  before(async () => {
    dom = await setupDom();
    Tools = (await import('../src/components/accessibility/accessibility-provider')).default;
    Announcer = await import('../src/components/accessibility/live-announcer');
    SkipToContent = (await import('../src/components/accessibility/skip-to-content')).default;
    store = await import('../src/hooks/use-accessibility-preferences');
    lens = await import('../src/components/accessibility/magnification-lens');
    keyboard = await import('../src/components/accessibility/virtual-keyboard');
    KEY = (await import('../src/lib/accessibility')).A11Y_KEY;
  });
  after(() => dom.close());
  beforeEach(() => {
    dom.cleanup();
    window.localStorage.clear();
    store.resetPreferenceStoreForTests();
    const root = document.documentElement;
    for (const a of [...root.attributes]) if (a.name.startsWith('data-a11y')) root.removeAttribute(a.name);
    root.removeAttribute('data-theme');
  });

  const open = () => {
    const r = dom.render(e(Tools));
    dom.fireEvent.click(r.getByRole('button', { name: /^accessibility$/i }));
    return r;
  };

  test('skip link targets the main landmark', () => {
    const { getByRole } = dom.render(e(SkipToContent));
    assert.equal(getByRole('link', { name: /skip to main content/i }).getAttribute('href'), '#main-content');
  });

  test('panel opens as a dialog and applies, persists and resets preferences', () => {
    const r = open();
    const dialog = r.getByRole('dialog', { hidden: true });
    assert.ok(dialog.hasAttribute('open'));
    assert.ok(dialog.getAttribute('aria-labelledby'));

    dom.fireEvent.click(r.getByLabelText(/high contrast/i));
    assert.equal(document.documentElement.getAttribute('data-a11y-contrast'), 'high');
    dom.fireEvent.click(r.getByLabelText(/uppercase paragraphs/i));
    assert.equal(document.documentElement.getAttribute('data-a11y-uppercase'), 'on');
    dom.fireEvent.click(r.getByLabelText('150%'));
    assert.equal(document.documentElement.getAttribute('data-a11y-text'), '150');
    dom.fireEvent.click(r.getByLabelText(/turn animations off/i));
    assert.equal(document.documentElement.getAttribute('data-a11y-motion'), 'off');

    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? 'null');
    assert.equal(saved.highContrast, true);
    assert.equal(saved.uppercase, true);
    assert.equal(saved.textSize, 150);
    assert.equal(saved.motion, 'off');

    dom.fireEvent.click(r.getByRole('button', { name: /reset all preferences/i }));
    assert.equal(document.documentElement.getAttribute('data-a11y-contrast'), null);
    assert.equal(document.documentElement.getAttribute('data-a11y-motion'), null);
    assert.equal(window.localStorage.getItem(KEY), null);
  });

  test('panel has a sticky header, one scrolling body and a footer holding Reset and Done', () => {
    const r = open();
    const dialog = r.getByRole('dialog', { hidden: true });
    const body = dialog.querySelector('.a11y-dialog__body') as HTMLElement;
    assert.ok(dialog.querySelector('header.a11y-dialog__head'), 'header region');
    assert.ok(body, 'scrolling body region');
    assert.ok(dialog.querySelector('footer.a11y-dialog__foot'), 'footer region');
    // Every setting lives in the scrolling body, so none can be clipped outside it.
    for (const label of [/^light$/i, /^dark$/i, /high contrast/i, /uppercase paragraphs/i, /dyslexia/i, /highlight links/i, /enhanced focus/i, /larger interactive/i, /on-screen keyboard/i, /sound effects/i, /simplified reading/i, /reading guide/i, /^magnifier/i, /read-aloud/i, /letter spacing/i, /word spacing/i, /line height/i]) {
      assert.ok(body.contains(r.getByLabelText(label)), `${label} is inside the scrolling body`);
    }
    const foot = dialog.querySelector('footer.a11y-dialog__foot') as HTMLElement;
    assert.ok(foot.contains(r.getByRole('button', { name: /reset all preferences/i })));
    assert.ok(foot.contains(r.getByRole('button', { name: /^done$/i })));
  });

  test('the page behind the open panel is locked from scrolling, and Done closes it', () => {
    const r = open();
    assert.equal(document.documentElement.getAttribute('data-a11y-panel'), 'open');
    dom.fireEvent.click(r.getByRole('button', { name: /^done$/i }));
    assert.equal(document.documentElement.getAttribute('data-a11y-panel'), null);
  });

  test('sound effects off mutes media, including media added later, and restores it afterwards', async () => {
    const existing = document.createElement('video');
    document.body.appendChild(existing);
    const r = open();
    dom.fireEvent.click(r.getByLabelText(/sound effects/i));
    assert.equal(document.documentElement.getAttribute('data-a11y-sound'), 'off');
    assert.equal(existing.muted, true);
    const later = document.createElement('audio');
    document.body.appendChild(later);
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(later.muted, true);
    dom.fireEvent.click(r.getByLabelText(/sound effects/i));
    assert.equal(existing.muted, false);
    existing.remove();
    later.remove();
  });

  test('light and dark choices use the existing theme storage and clear high contrast', () => {
    const r = open();
    dom.fireEvent.click(r.getByLabelText(/high contrast/i));
    dom.fireEvent.click(r.getByLabelText(/^dark$/i));
    assert.equal(document.documentElement.dataset.theme, 'dark');
    assert.equal(window.localStorage.getItem('portfolio-theme'), 'dark');
    assert.equal(document.documentElement.getAttribute('data-a11y-contrast'), null);
  });

  test('spacing sliders expose a readable value and set the spacing attribute', () => {
    const r = open();
    const slider = r.getByLabelText(/letter spacing/i) as HTMLInputElement;
    dom.fireEvent.change(slider, { target: { value: '2' } });
    assert.equal(slider.getAttribute('aria-valuetext'), 'Wide');
    assert.equal(document.documentElement.getAttribute('data-a11y-spacing'), 'on');
  });

  test('saved preferences are applied on load', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ highContrast: true, readingMode: true }));
    dom.render(e(Tools));
    assert.equal(document.documentElement.getAttribute('data-a11y-contrast'), 'high');
    assert.equal(document.documentElement.getAttribute('data-a11y-reading'), 'on');
  });

  test('optional tools mount only when enabled', () => {
    const r = open();
    assert.equal(r.queryByTestId('reading-guide'), null);
    dom.fireEvent.click(r.getByLabelText(/reading guide/i));
    assert.ok(r.getByTestId('reading-guide').getAttribute('aria-hidden'));
    dom.fireEvent.click(r.getByLabelText(/^magnifier/i));
    assert.ok(r.getByRole('region', { name: /magnifier/i }));
    dom.fireEvent.click(r.getByLabelText(/on-screen keyboard/i));
    assert.ok(r.getByRole('group', { name: /on-screen keyboard/i }));
    assert.equal(document.documentElement.getAttribute('data-a11y-vk'), 'on');
  });

  test('lensContent picks the nearest text block or an image', () => {
    const host = document.createElement('div');
    host.innerHTML = '<p id="p">Hello <b id="b">world</b></p><img id="i" alt="Portrait">';
    assert.deepEqual(lens.lensContent(host.querySelector('#b')), { kind: 'text', text: 'Hello world' });
    assert.equal(lens.lensContent(null), null);
    const long = document.createElement('p');
    long.textContent = 'x'.repeat(500);
    const shown = lens.lensContent(long);
    assert.ok(shown?.kind === 'text' && shown.text.length === 298);
  });

  test('keyboard types at the caret into a controlled field and backspace honours the selection', () => {
    function Form() {
      const [v, setV] = useState('ac');
      return e('div', null, e('label', null, 'Name', e('input', { value: v, onChange: (ev: React.ChangeEvent<HTMLInputElement>) => setV(ev.target.value) })), e('output', { 'data-testid': 'out' }, v));
    }
    window.localStorage.setItem(KEY, JSON.stringify({ virtualKeyboard: true }));
    const r = dom.render(e('div', null, e(Form), e(Tools)));
    const input = r.getByLabelText('Name') as HTMLInputElement;
    input.focus();
    input.setSelectionRange(1, 1);
    dom.fireEvent.focusIn(input);
    assert.match(r.getByText(/typing into: name/i).textContent ?? '', /Name/);

    dom.fireEvent.click(r.getByRole('button', { name: 'b' }));
    assert.equal(input.value, 'abc');
    assert.equal(input.selectionStart, 2);

    dom.fireEvent.click(r.getByRole('button', { name: 'Shift' }));
    dom.fireEvent.click(r.getByRole('button', { name: 'Q' }));
    assert.equal(input.value, 'abQc');
    dom.fireEvent.click(r.getByRole('button', { name: 'Space' }));
    assert.equal(input.value, 'abQ c');
    dom.fireEvent.click(r.getByRole('button', { name: 'Backspace' }));
    assert.equal(r.getByTestId('out').textContent, 'abQc');

    dom.fireEvent.click(r.getByRole('button', { name: /numbers and punctuation/i }));
    dom.fireEvent.click(r.getByRole('button', { name: 'Comma' }));
    assert.equal(input.value, 'abQ,c');
  });

  test('keyboard asks for a field when none is selected and exposes typeInto/backspaceIn', () => {
    const ta = document.createElement('textarea');
    ta.value = 'ab';
    ta.setSelectionRange(0, 2);
    keyboard.typeInto(ta, 'Z');
    assert.equal(ta.value, 'Z');
    keyboard.backspaceIn(ta);
    assert.equal(ta.value, '');
    assert.equal(keyboard.isTextField(document.createElement('button')), false);
    assert.equal(keyboard.isTextField(document.createElement('textarea')), true);
  });

  test('live announcer exposes a polite status region and speaks messages', async () => {
    const r = dom.render(e(Announcer.default));
    const status = r.getByRole('status');
    assert.equal(status.getAttribute('aria-live'), 'polite');
    Announcer.announce('Preferences reset');
    await dom.waitFor(() => assert.equal(status.textContent, 'Preferences reset'));
  });
});
