// Admin résumé requests table: search, status filter, date range, sorting, per-row detail and the delete flow.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type R = Record<string, any>;
const FUTURE = new Date(Date.now() + 3600_000).toISOString();
const row = (over: R = {}): R => ({
  id: 'q1aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Jane Smith', email: 'jane@acme.com', company: 'Acme Ltd', companyNumber: '00445790', companyStatus: 'Active',
  companyLocation: 'London', companySource: 'companies_house', companyVerifiedAt: '2026-05-01T10:00:00.000Z', status: 'DOWNLOADED', expiresAt: FUTURE,
  createdAt: '2026-05-01T10:00:00.000Z', verifiedAt: '2026-05-01T10:05:00.000Z', lastDownloadedAt: '2026-05-01T10:06:00.000Z', lastActivityAt: '2026-05-01T10:06:00.000Z',
  downloadCount: 2, deviceType: 'Desktop', os: 'macOS', browser: 'Chrome', deviceModel: null, ipAddress: '203.0.113.5', source: 'Portfolio', ...over,
});

describe('ResumeRequestsTable', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Table: typeof import('../src/components/admin/ResumeRequestsTable').default;
  before(async () => { dom = await setupDom(); Table = (await import('../src/components/admin/ResumeRequestsTable')).default; });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); dom.nav.assigned.length = 0; });

  const rows = () => [
    row(),
    row({ id: 'q2aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Bob Brown', email: 'bob@zed.com', company: 'Zed Co', companyNumber: null, companySource: 'manual', status: 'EMAIL_SENT', createdAt: '2026-06-01T10:00:00.000Z', lastActivityAt: '2026-06-01T10:00:00.000Z', downloadCount: 0, lastDownloadedAt: null, verifiedAt: null, ipAddress: null, deviceType: null, os: null, browser: null }),
    row({ id: 'q3aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Cara Cole', email: 'cara@mid.com', company: 'Mid Ltd', companyNumber: '1', companySource: 'company_database', status: 'EMAIL_SENT', expiresAt: '2020-01-01T00:00:00.000Z', createdAt: '2026-05-15T10:00:00.000Z', lastActivityAt: '2026-05-15T10:00:00.000Z', downloadCount: 1 }),
  ];
  const mount = (list: R[] = rows(), total = list.length) => dom.render(e(Table as any, { initialRows: list, initialTotal: total, csrfToken: 'csrf-7' }));
  const names = () => [...document.querySelectorAll('tbody th[scope=row]')].map((th) => th.firstChild?.textContent);
  const text = () => document.body.textContent ?? '';
  const set = (label: RegExp | string, value: string) => dom.fireEvent.change(dom.screen.getByLabelText(label), { target: { value } });

  test('shows each request with status, company source and access details', () => {
    mount();
    assert.ok(text().includes('3 of 3 shown'));
    assert.deepEqual(names(), ['Bob Brown', 'Cara Cole', 'Jane Smith'], 'newest activity first');
    for (const s of ['Companies House · Live', 'Entered manually', 'Company database · Cached (not checked live)', 'Desktop · macOS · Chrome', 'IP not available', '2 downloads', '1 download']) assert.ok(text().includes(s), s);
    assert.ok(text().includes('Expired'), 'an old, unverified code is shown as Expired');
  });
  test('empty states differ for no data and no matches', () => {
    mount([]);
    assert.ok(text().includes('No résumé requests yet.'));
    dom.cleanup();
    mount();
    set('Search', 'nobody-like-this');
    assert.ok(text().includes('No requests match these filters.'));
  });
  test('search matches name, email, company, number and IP, ignoring case', () => {
    mount();
    set('Search', 'ZED');
    assert.deepEqual(names(), ['Bob Brown']);
    set('Search', 'cara@mid');
    assert.deepEqual(names(), ['Cara Cole']);
    set('Search', '00445790');
    assert.deepEqual(names(), ['Jane Smith']);
    set('Search', '203.0.113');
    assert.deepEqual(names(), ['Cara Cole', 'Jane Smith']);
  });
  test('status filters show counts and narrow the list', () => {
    mount();
    assert.match(dom.screen.getByRole('button', { name: /^All/ }).textContent ?? '', /3/);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /^Downloaded/ }));
    assert.deepEqual(names(), ['Jane Smith']);
    assert.equal(dom.screen.getByRole('button', { name: /^Downloaded/ }).getAttribute('aria-pressed'), 'true');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /^Expired/ }));
    assert.deepEqual(names(), ['Cara Cole']);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /^Email Sent/ }));
    assert.deepEqual(names(), ['Bob Brown']);
  });
  test('the date range limits by request date', () => {
    mount();
    set('From', '2026-05-10');
    assert.deepEqual(names(), ['Bob Brown', 'Cara Cole']);
    set('To', '2026-05-31');
    assert.deepEqual(names(), ['Cara Cole']);
  });
  test('every sort order works', () => {
    mount();
    const order = (v: string) => { set('Sort by', v); return names(); };
    assert.deepEqual(order('requested'), ['Bob Brown', 'Cara Cole', 'Jane Smith']);
    assert.deepEqual(order('name'), ['Bob Brown', 'Cara Cole', 'Jane Smith']);
    assert.deepEqual(order('company'), ['Jane Smith', 'Cara Cole', 'Bob Brown']);
    assert.deepEqual(order('downloads'), ['Jane Smith', 'Cara Cole', 'Bob Brown']);
    assert.equal(order('status').length, 3);
    assert.equal(order('activity')[0], 'Bob Brown');
  });
  test('deleting asks first, then removes the row with the CSRF token', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete résumé request from Bob Brown' }));
    assert.ok(document.querySelector('dialog')?.textContent?.includes('Bob Brown · Zed Co'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cancel', hidden: true }));
    assert.equal(f.calls.length, 0);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete résumé request from Bob Brown' }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete Request', hidden: true }));
    await dom.waitFor(() => assert.ok(text().includes('Résumé request deleted successfully.')));
    assert.deepEqual(names(), ['Cara Cole', 'Jane Smith']);
    assert.ok(text().includes('2 of 2 shown'));
    assert.equal(f.calls[0].url, '/api/admin/resume/q2aaaaaaaaaaaaaaaaaaaaaaa');
    assert.deepEqual(f.calls[0].init?.headers, { 'x-csrf-token': 'csrf-7' });
    f.restore();
  });
  test('404, 403, 500, network failure and 401 are each handled', async () => {
    const cases: Array<[number | 'network', RegExp, boolean]> = [[404, /already been deleted/, true], [403, /could not be verified/, false], [500, /could not be deleted/, false], ['network', /could not be deleted/, false]];
    for (const [outcome, message, removed] of cases) {
      const f = stubFetch(() => { if (outcome === 'network') throw new TypeError('offline'); return new Response('{}', { status: outcome }); });
      mount();
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete résumé request from Bob Brown' }));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete Request', hidden: true }));
      await dom.waitFor(() => assert.match(text(), message));
      assert.equal(names().includes('Bob Brown'), !removed, String(outcome));
      f.restore(); dom.cleanup();
    }
    const f = stubFetch(() => new Response('{}', { status: 401 }));
    mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete résumé request from Bob Brown' }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete Request', hidden: true }));
    await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login?expired=1&next=%2Fadmin%2Fsessions']));
    f.restore();
  });
});
