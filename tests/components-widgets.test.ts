// Small self-contained widgets: the London analogue clock, the encrypted-text reveal, the QR scan notice,
// the testimonials marquee and the weather quick fact.
import assert from 'node:assert/strict';
import { after, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType, type ReactElement } from 'react';
import { setupDom } from './helpers/dom';

type Weather = import('../src/lib/weather/types').Weather;
type Testimonial = import('../src/data/testimonials').Testimonial;

describe('widgets', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let RolexClock: ComponentType;
  let EncryptedText: ComponentType<{ text: string; delay?: number; duration?: number; tick?: number; render?: (v: string) => React.ReactNode; onDone?: () => void }>;
  let ScanConfirmation: ComponentType;
  let TestimonialsMarquee: ComponentType<{ items: Testimonial[] }>;
  let WeatherQuickFact: () => Promise<ReactElement>;
  let WeatherQuickFactSkeleton: ComponentType;
  let CONTACT_EMAIL: string;

  let reduced = false;
  let weather: Weather | null = null;

  before(async () => {
    dom = await setupDom();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => ({
      get matches() { return /reduced-motion/.test(query) ? reduced : false; },
      media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    });
    (globalThis as Record<string, unknown>).matchMedia = (window as unknown as { matchMedia: unknown }).matchMedia;
    const m = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);
    m('server-only', {});
    m('../src/lib/weather/get-weather.server', { getWeather: async () => weather });

    RolexClock = (await import('../src/components/rolex-clock/RolexClock')).default;
    EncryptedText = (await import('../src/components/animations/EncryptedText')).default;
    ScanConfirmation = (await import('../src/components/developer-id/ScanConfirmation')).default;
    TestimonialsMarquee = (await import('../src/components/comments/TestimonialsMarquee')).default;
    ({ default: WeatherQuickFact, WeatherQuickFactSkeleton } = await import('../src/components/developer-id/WeatherQuickFact'));
    ({ CONTACT_EMAIL } = await import('../src/config'));
  });
  after(() => dom.close());

  test('RolexClock labels itself with London time, sets the hands and date, and re-renders when the tab becomes visible', () => {
    const r = dom.render(e(RolexClock));
    const figure = r.container.querySelector('figure')!;
    assert.match(figure.getAttribute('aria-label')!, /^Current time in London: /);
    // The dial comes first, then the hour, minute and second hands (their files load only once the clock is near the viewport).
    const hands = [...r.container.querySelectorAll('figure img')].slice(1) as HTMLElement[];
    assert.equal(hands.length, 3);
    for (const hand of hands) assert.match(hand.style.transform, /^rotate\(.+deg\)$/);
    assert.match(r.container.querySelector('text')!.textContent ?? '', /^\d{2}$/, 'the date window shows a two-digit day');
    assert.ok(/^[A-Z][a-z]+$/.test((r.container.querySelector('figcaption span:last-child')!.textContent ?? '').trim()), 'month name in the caption');
    assert.match(r.container.querySelector('figcaption .sr-only')!.textContent ?? '', /dive-watch style analogue clock/);

    dom.act(() => { document.dispatchEvent(new window.Event('visibilitychange')); });
    assert.match(hands[2].style.transform, /^rotate\(/);
    r.unmount();
  });

  test('RolexClock with reduced motion jumps the second hand without a sweep', () => {
    reduced = true;
    try {
      const r = dom.render(e(RolexClock));
      const second = r.container.querySelectorAll('figure img')[3] as HTMLElement;
      assert.equal(second.style.transition, '', 'transition is restored after the jump');
      assert.match(second.style.transform, /^rotate\(/);
      r.unmount();
    } finally { reduced = false; }
  });

  test('EncryptedText scrambles then resolves to the real text, announces it to screen readers and reports done once', async () => {
    let done = 0;
    const r = dom.render(e(EncryptedText, { text: 'Hello world', duration: 80, tick: 5, onDone: () => { done++; } }));
    assert.equal(r.container.querySelector('.sr-only')!.textContent, 'Hello world');
    const first = r.container.querySelector('.encrypted-text__live')!.textContent!;
    assert.notEqual(first, 'Hello world');
    assert.equal(first[5], ' ', 'spaces are kept in place');
    await dom.waitFor(() => assert.ok(r.container.querySelector('.encrypted-text') === null), { timeout: 3000 });
    assert.equal(r.container.textContent, 'Hello world');
    assert.equal(done, 1);
    r.unmount();
  });

  test('EncryptedText keeps custom markup while scrambling and resolves at once for reduced motion', async () => {
    const wrap = (v: string) => e('b', null, v);
    const r = dom.render(e(EncryptedText, { text: 'Hi there', duration: 40, tick: 5, delay: 10, render: wrap }));
    assert.ok(r.container.querySelector('.encrypted-text__live b'));
    await dom.waitFor(() => assert.equal(r.container.querySelector('b')?.textContent, 'Hi there'), { timeout: 3000 });
    r.unmount();

    reduced = true;
    try {
      let done = 0;
      const still = dom.render(e(EncryptedText, { text: 'Calm', onDone: () => { done++; } }));
      await dom.waitFor(() => assert.equal(still.container.textContent, 'Calm'), { timeout: 2000 });
      assert.equal(done, 1);
      still.unmount();
    } finally { reduced = false; }
  });

  test('ScanConfirmation focuses the email action, vibrates once per view, and closes with the button or Escape', () => {
    const vibrations: number[] = [];
    Object.defineProperty(window.navigator, 'vibrate', { configurable: true, value: (ms: number) => { vibrations.push(ms); return true; } });
    const r = dom.render(e(ScanConfirmation));
    const dialog = r.getByRole('dialog');
    assert.equal(dialog.getAttribute('aria-labelledby'), 'scan-pop-title');
    const email = r.getByRole('link', { name: 'Email Dominic' });
    assert.equal(email.getAttribute('href'), `mailto:${CONTACT_EMAIL}`);
    assert.ok(document.activeElement === email, 'the action takes focus');

    email.addEventListener('click', (ev) => ev.preventDefault());
    dom.act(() => dom.fireEvent.click(email));
    dom.act(() => dom.fireEvent.click(email));
    assert.deepEqual(vibrations, [60], 'one pulse however many taps');

    dom.act(() => dom.fireEvent.click(r.getByRole('button', { name: 'Close' })));
    assert.ok(r.container.querySelector('[role="dialog"]') === null);
    r.unmount();

    const again = dom.render(e(ScanConfirmation));
    dom.act(() => { window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'a' })); });
    assert.ok(again.getByRole('dialog'), 'other keys do nothing');
    dom.act(() => { window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' })); });
    assert.ok(again.container.querySelector('[role="dialog"]') === null);
    again.unmount();

    Object.defineProperty(window.navigator, 'vibrate', { configurable: true, value: undefined });
    const quiet = dom.render(e(ScanConfirmation));
    const quietLink = quiet.getByRole('link', { name: 'Email Dominic' });
    quietLink.addEventListener('click', (ev) => ev.preventDefault());
    assert.doesNotThrow(() => dom.act(() => dom.fireEvent.click(quietLink)));
    quiet.unmount();
  });

  const items: Testimonial[] = [
    { id: 1, organisation: 'Acme Community', company: 'Acme Ltd', quote: 'Great to work with.', attribution: 'A. Person', date: '1 May 2026', dateTime: '2026-05-01' },
    { id: 2, organisation: 'Beta Group', company: 'Beta plc', avatarUrl: '/b.png', quote: 'Reliable and fast.', attribution: 'B. Person', date: '2 May 2026', dateTime: '2026-05-02' },
  ];

  test('TestimonialsMarquee renders nothing without items', () => {
    const r = dom.render(e(TestimonialsMarquee, { items: [] }));
    assert.equal(r.container.innerHTML, '');
    r.unmount();
  });

  test('TestimonialsMarquee exposes one real set of cards, hides the looping copies, and can be paused', () => {
    const r = dom.render(e(TestimonialsMarquee, { items }));
    const groups = [...r.container.querySelectorAll('.t19-group')];
    assert.equal(groups.length, 2);
    assert.equal(groups[1].getAttribute('aria-hidden'), 'true');
    const real = groups[0].querySelectorAll('article:not([aria-hidden])');
    assert.equal(real.length, items.length, 'only the first pass of real records is exposed');
    assert.equal(groups[0].querySelectorAll('article').length, 3, 'padded to three visual copies');
    assert.ok(r.container.querySelector('img[src="/b.png"]'), 'avatar image when supplied');
    assert.equal(r.container.querySelector('.t19-avatar span[aria-hidden="true"]')!.textContent, 'AC', 'initials otherwise');

    const toggle = r.getByRole('button', { name: /Pause automatic testimonial scrolling/ });
    assert.equal(toggle.getAttribute('aria-pressed'), 'false');
    dom.act(() => dom.fireEvent.click(toggle));
    assert.equal(toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(toggle.getAttribute('aria-label'), 'Resume automatic testimonial scrolling');
    assert.equal(r.container.querySelector('.t19-viewport')!.getAttribute('data-paused'), 'true');
    dom.act(() => dom.fireEvent.click(toggle));
    assert.ok(r.container.querySelector('.t19-viewport')!.getAttribute('data-paused') === null);
    r.unmount();
  });

  test('TestimonialsMarquee pauses while pressed: a mouse resumes on release, touch after a short delay', async () => {
    const r = dom.render(e(TestimonialsMarquee, { items }));
    const viewport = r.container.querySelector('.t19-viewport') as HTMLElement;
    const paused = () => viewport.getAttribute('data-paused') === 'true';
    const pointer = (type: string, pointerType: string) => dom.act(() => { viewport.dispatchEvent(Object.assign(new window.Event(type, { bubbles: true }), { pointerType })); });

    pointer('pointerdown', 'mouse');
    assert.ok(paused());
    pointer('pointerup', 'mouse');
    assert.ok(!paused());

    pointer('pointerdown', 'touch');
    pointer('pointerup', 'touch');
    assert.ok(paused(), 'touch keeps the row paused briefly');
    await dom.waitFor(() => assert.ok(!paused()), { timeout: 3000 });

    pointer('pointerdown', 'touch');
    pointer('pointercancel', 'touch');
    pointer('pointerdown', 'touch'); // a new press cancels the pending resume
    assert.ok(paused());
    r.unmount();
  });

  const reading: Weather = {
    temperature: 14, feelsLike: 12, condition: 'Light rain', location: 'London',
    iconSrc: '/weather/rain.svg', staticIconSrc: '/weather/rain.png',
  } as unknown as Weather;

  test('WeatherQuickFact shows the reading with its static icon for reduced motion, or an unavailable note', async () => {
    weather = reading;
    const ok = dom.render(await WeatherQuickFact());
    assert.match(ok.container.textContent!, /14°C/);
    assert.match(ok.container.textContent!, /Light rain/);
    assert.match(ok.container.textContent!, /Feels like 12°C/);
    assert.equal(ok.container.querySelector('source')!.getAttribute('srcset'), '/weather/rain.png');
    assert.equal(ok.container.querySelector('img')!.getAttribute('alt'), '');
    ok.unmount();

    weather = { ...reading, staticIconSrc: undefined } as Weather;
    const plain = dom.render(await WeatherQuickFact());
    assert.ok(plain.container.querySelector('source') === null);
    plain.unmount();

    weather = null;
    const none = dom.render(await WeatherQuickFact());
    assert.match(none.container.textContent!, /Currently unavailable/);
    none.unmount();
  });

  test('WeatherQuickFactSkeleton is busy and announces loading', () => {
    const r = dom.render(e(WeatherQuickFactSkeleton));
    assert.equal(r.container.firstElementChild!.getAttribute('aria-busy'), 'true');
    assert.match(r.container.textContent!, /Loading weather/);
    r.unmount();
  });
});
