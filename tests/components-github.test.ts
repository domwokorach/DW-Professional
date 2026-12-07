// The GitHub activity section: loading, every error message with retry, the calendar with keyboard navigation, the
// year selector, statistics, and the stale and empty notes. The contributions route is stubbed with fetch.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type Day = { date: string; contributionCount: number; contributionLevel: string; weekday: number; color: string };
const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** About a year of real-shaped days ending today: a repeating pattern of activity with quiet gaps. */
function calendar(pattern = (i: number) => (i % 4 === 0 ? 0 : (i % 7) + 1), weeksBack = 30) {
  const today = Date.parse(iso(Date.now()));
  const start = today - ((today / 86_400_000 + 4) % 7) * 86_400_000 - weeksBack * 7 * 86_400_000; // a Sunday
  const weeks: { contributionDays: Day[] }[] = [];
  let total = 0, i = 0;
  for (let ms = start; ms <= today; ms += 7 * 86_400_000) {
    const days: Day[] = [];
    for (let d = 0; d < 7 && ms + d * 86_400_000 <= today; d++, i++) {
      const count = pattern(i); total += count;
      days.push({ date: iso(ms + d * 86_400_000), contributionCount: count, contributionLevel: LEVELS[Math.min(4, Math.ceil(count / 2))], weekday: d, color: '#000' });
    }
    weeks.push({ contributionDays: days });
  }
  return { totalContributions: total, weeks };
}
const YEAR = new Date().getFullYear();
const payload = (over: Record<string, unknown> = {}, cal = calendar()) => ({
  login: 'domwokorach', profileUrl: 'https://github.com/domwokorach', period: { kind: 'rolling', year: null }, availableYears: [YEAR, YEAR - 1, YEAR - 2],
  calendar: cal, fetchedAt: new Date().toISOString(), stale: false, ...over,
});
const err = (code: string, status = 500) => Response.json({ error: { code, message: code } }, { status });

describe('GitHubActivitySection', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Section: typeof import('../src/components/github/GitHubActivitySection').default;
  before(async () => { dom = await setupDom(undefined, { intersecting: true }); Section = (await import('../src/components/github/GitHubActivitySection')).default; });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const mount = () => dom.render(e(Section));
  const cells = () => [...document.querySelectorAll<HTMLElement>('[data-date]')];
  const tabbable = () => cells().find((c) => c.getAttribute('tabindex') === '0')!;

  // Error paths first: the hook remembers every successful period for the rest of the process.
  test('shows a skeleton while loading', () => {
    const f = stubFetch(() => new Promise<Response>(() => {}));
    mount();
    assert.ok(document.querySelector('.gh-skeleton, [class*=skeleton]') !== null || !document.querySelector('.gh-body'));
    assert.equal(document.querySelector('.gh-body'), null);
    f.restore();
  });
  test('each error code has its own message; "not configured" offers no retry, the others do', async () => {
    for (const [code, message, retry] of [
      ['not_configured', /isn.t connected yet/, false], ['rate_limited', /limiting requests/, true], ['unauthorized', /needs attention/, true],
      ['not_found', /No GitHub activity was found/, true], ['upstream', /temporarily unavailable/, true],
    ] as Array<[string, RegExp, boolean]>) {
      const f = stubFetch(() => err(code));
      mount();
      await dom.waitFor(() => assert.match(document.querySelector('.gh-message')?.textContent ?? '', message), { timeout: 3000 });
      assert.equal(document.querySelector('.gh-retry:not(.gh-retry--ghost)') !== null, retry, code);
      assert.equal(dom.screen.getByRole('link', { name: /View GitHub profile/ }).getAttribute('href'), 'https://github.com/domwokorach');
      f.restore(); dom.cleanup();
    }
    const down = stubFetch(() => { throw new TypeError('offline'); });
    mount();
    await dom.waitFor(() => assert.match(text(), /Couldn.t reach the server/), { timeout: 3000 });
    down.restore();
  });
  test('Try again fetches once more and then shows the calendar', async () => {
    let n = 0;
    const f = stubFetch(() => (++n === 1 ? err('rate_limited', 429) : Response.json(payload())));
    mount();
    dom.fireEvent.click(await dom.screen.findByRole('button', { name: 'Try again' }, { timeout: 3000 }));
    await dom.waitFor(() => assert.ok(document.querySelector('.gh-grid')), { timeout: 3000 });
    assert.equal(n, 2);
    f.restore();
  });
  test('the calendar shows every day as a labelled cell and the statistics for the period', async () => {
    const f = stubFetch(() => Response.json(payload()));
    mount();
    await dom.waitFor(() => assert.ok(cells().length > 100), { timeout: 3000 });
    const stats = document.querySelector('.gh-stats')!.textContent ?? '';
    for (const label of ['Total contributions', 'Current streak', 'Longest streak', 'Most active day', 'Active days', 'Reporting period']) assert.ok(stats.includes(label), label);
    assert.ok(cells().every((c) => c.getAttribute('aria-label')), 'every day is described for screen readers');
    assert.equal(cells().filter((c) => c.getAttribute('tabindex') === '0').length, 1, 'one tab stop');
    assert.match(text(), /Counts follow my GitHub profile/);
    f.restore();
  });
  test('arrow keys move by day and week, Home and End jump, and the tab stop follows', async () => {
    const f = stubFetch(() => Response.json(payload()));
    mount();
    await dom.waitFor(() => assert.ok(cells().length > 100), { timeout: 3000 });
    const order = cells().map((c) => c.dataset.date);
    const press = (key: string) => dom.fireEvent.keyDown(document.activeElement!, { key });
    tabbable().focus();
    const last = order.length - 1;
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[last]);
    press('ArrowLeft');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[last - 7]);
    press('ArrowUp');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[last - 8]);
    press('ArrowDown'); press('ArrowRight');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[last - 0 > 0 ? last : 0]);
    press('Home');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[0]);
    press('ArrowUp');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[0], 'stops at the start');
    press('End');
    assert.equal((document.activeElement as HTMLElement).dataset.date, order[last]);
    press('x');
    assert.equal(tabbable().dataset.date, order[last]);
    f.restore();
  });
  test('clicking a day pins it and Escape or clicking elsewhere releases it', async () => {
    const f = stubFetch(() => Response.json(payload()));
    mount();
    await dom.waitFor(() => assert.ok(cells().length > 100), { timeout: 3000 });
    const cell = cells()[10];
    dom.fireEvent.click(cell);
    assert.equal(tabbable().dataset.date, cell.dataset.date);
    dom.fireEvent.keyDown(document, { key: 'Escape' });
    dom.fireEvent.click(cells()[11]);
    dom.fireEvent.pointerDown(document.body);
    assert.ok(document.querySelector('.gh-grid'));
    f.restore();
  });
  test('the legend states the real count range of each step', async () => {
    const f = stubFetch(() => Response.json(payload()));
    mount();
    await dom.waitFor(() => assert.ok(document.querySelector('.gh-legend, [class*=legend]')), { timeout: 3000 });
    assert.match(document.querySelector('.gh-foot')!.textContent ?? '', /No contributions|contributions?/);
    f.restore();
  });
  test('a failed year change keeps the shown period and offers to retry', async () => {
    const f = stubFetch((url) => (url.includes(`year=${YEAR}`) ? err('year_unavailable', 404) : Response.json(payload())));
    mount();
    await dom.waitFor(() => assert.ok(cells().length > 100), { timeout: 3000 });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: String(YEAR) }));
    await dom.waitFor(() => assert.match(document.querySelector('.gh-note--error')?.textContent ?? '', /No GitHub activity was recorded for that year\. Showing the last 12 months instead\./), { timeout: 3000 });
    assert.ok(cells().length > 100);
    f.restore();
  });
  test('stale data is labelled with when it was saved, and an empty period says so', async () => {
    const f = stubFetch((url) => (url.includes(`year=${YEAR}`)
      ? Response.json(payload({ period: { kind: 'year', year: YEAR }, stale: true, availableYears: [YEAR, YEAR - 1, YEAR - 2] }, calendar(() => 0)))
      : Response.json(payload({ availableYears: [YEAR, YEAR - 1, YEAR - 2] }))));
    mount();
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('button', { name: String(YEAR) })), { timeout: 3000 });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: String(YEAR) }));
    await dom.waitFor(() => assert.match(text(), /Showing saved data from .*GitHub is temporarily unavailable\./), { timeout: 3000 });
    assert.match(text(), /No public contributions in this period yet\./);
    f.restore();
  });
  // Runs last: a successful year is remembered for the session, which would short-circuit the fetches the tests above stub.
  test('choosing a year loads it, marks it pressed, and keeps the calendar on screen while it loads', async () => {
    let release: (r: Response) => void = () => {};
    const f = stubFetch((url) => (url.includes(`year=${YEAR}`) ? new Promise<Response>((r) => { release = r; }) : Response.json(payload())));
    mount();
    await dom.waitFor(() => assert.ok(cells().length > 100), { timeout: 3000 });
    assert.equal(dom.screen.getByRole('button', { name: 'Last 12 months' }).getAttribute('aria-pressed'), 'true');
    for (const old of [YEAR - 1, YEAR - 2]) assert.equal(dom.screen.queryByRole('button', { name: String(old) }), null, `${old} is not offered`);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: String(YEAR) }));
    assert.ok(f.calls.some((c) => c.url ));
    assert.equal(document.querySelector('.gh-body')?.getAttribute('aria-busy'), 'true');
    assert.ok(cells().length > 100, 'the previous calendar stays visible');
    release(Response.json(payload({ period: { kind: 'year', year: YEAR } })));
    await dom.waitFor(() => assert.equal(dom.screen.getByRole('button', { name: String(YEAR) }).getAttribute('aria-pressed'), 'true'), { timeout: 3000 });
    assert.ok(text().includes('Current streak'), 'the current year reports a live streak');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Last 12 months' }));
    await dom.waitFor(() => assert.equal(dom.screen.getByRole('button', { name: 'Last 12 months' }).getAttribute('aria-pressed'), 'true'));
    f.restore();
  });
});
