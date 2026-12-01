// Admin → Sessions table: rows, links, empty state, and the confirm-then-delete flow with its failure modes.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type R = Record<string, any>;
const row = (over: R = {}): R => ({
  id: 'r1aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Jane Smith', email: 'jane@acme.com', mobile: '+44 7700 900123', company: 'Acme Ltd',
  companyNumber: '00445790', linkedinUrl: 'https://www.linkedin.com/in/jane', companyWebsite: null, portfolioUrl: null, ipAddress: '203.0.113.5',
  device: 'Desktop', notificationStatus: 'SENT', submissionCount: 1, createdAt: '2026-05-01T10:00:00.000Z', lastSubmittedAt: '2026-05-02T10:00:00.000Z',
  linkedinMemberId: null, attachments: [], ...over,
});

describe('PortfolioAccessTable', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Table: typeof import('../src/components/admin/PortfolioAccessTable').default;
  before(async () => { dom = await setupDom(); Table = (await import('../src/components/admin/PortfolioAccessTable')).default; });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); dom.nav.assigned.length = 0; });

  const mount = (rows: R[], total = rows.length) => dom.render(e(Table as any, { initialRows: rows, initialTotal: total, csrfToken: 'csrf-9' }));
  const text = () => document.body.textContent ?? '';

  test('shows an empty state with no rows', () => {
    mount([]);
    assert.ok(text().includes('No sessions yet.'));
    assert.ok(text().includes('0 sessions'));
  });
  test('renders one row per candidate with contact links, badges, file thumbnail and submission count', () => {
    mount([
      row({ linkedinMemberId: 'm1', notificationStatus: 'FAILED', submissionCount: 3, attachments: [{ id: 'f1aaaaaaaaaaaaaaaaaaaaaaa', filename: 'me.png', mimeType: 'image/png', size: 1, source: 'camera', createdAt: 'x' }, { id: 'f2', filename: 'cv.pdf', mimeType: 'application/pdf', size: 1, source: 'upload', createdAt: 'x' }] }),
      row({ id: 'r2aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Sam Jones', email: 'sam@x.com', mobile: '07700 900999', company: null, linkedinUrl: null, ipAddress: null }),
    ], 5);
    assert.ok(text().includes('5 sessions') && text().includes('showing the latest 2'));
    assert.equal(dom.screen.getAllByRole('row').length, 3);
    assert.equal(dom.screen.getByRole('link', { name: 'jane@acme.com' }).getAttribute('href'), 'mailto:jane@acme.com');
    assert.equal(dom.screen.getByRole('link', { name: '+44 7700 900123' }).getAttribute('href'), 'tel:+447700900123');
    assert.equal(dom.screen.getByRole('link', { name: '07700 900999' }).getAttribute('href'), 'tel:07700900999');
    assert.equal(dom.screen.getByRole('link', { name: /LinkedIn \(opens in a new tab\)/ }).getAttribute('rel'), 'noopener noreferrer');
    assert.ok(text().includes('Email not sent') && text().includes('3 submissions') && text().includes('Company no. 00445790'));
    assert.ok(text().includes('Not available'));
    assert.equal(dom.screen.getByRole('link', { name: /files: 2/ }).getAttribute('href'), '/admin/sessions/r1aaaaaaaaaaaaaaaaaaaaaaa#files');
    assert.equal(document.querySelector('img.adm-files-link__thumb')?.getAttribute('src'), '/api/admin/portfolio-access/files/f1aaaaaaaaaaaaaaaaaaaaaaa?inline=1');
    assert.equal(dom.screen.getByRole('link', { name: "Open Jane Smith's session" }).getAttribute('href'), '/admin/sessions/r1aaaaaaaaaaaaaaaaaaaaaaa');
  });
  test('the server sending new rows replaces what is shown', () => {
    const view = mount([row()]);
    view.rerender(e(Table as any, { initialRows: [row({ fullName: 'Brand New' })], initialTotal: 1, csrfToken: 'x' }));
    assert.ok(text().includes('Brand New') && !text().includes('Jane Smith'));
  });
  test('Delete asks first; Cancel closes without a request', () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount([row()]);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: "Delete Jane Smith's session" }));
    const dialog = document.querySelector('dialog')!;
    assert.ok(dialog.hasAttribute('open') && dialog.textContent?.includes('Jane Smith · jane@acme.com'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cancel', hidden: true }));
    assert.ok(!dialog.hasAttribute('open'));
    assert.equal(f.calls.length, 0);
    f.restore();
  });
  test('confirming deletes with the CSRF token and removes the row only after the server agrees', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount([row(), row({ id: 'r2aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Sam Jones' })]);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: "Delete Jane Smith's session" }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete permanently', hidden: true }));
    await dom.waitFor(() => assert.ok(text().includes("Deleted Jane Smith's session and files permanently.")));
    assert.ok(text().includes('1 session') && !text().includes('2 sessions'));
    assert.equal(f.calls[0].url, '/api/admin/portfolio-access/r1aaaaaaaaaaaaaaaaaaaaaaa');
    assert.equal(f.calls[0].init?.method, 'DELETE');
    assert.deepEqual(f.calls[0].init?.headers, { 'x-csrf-token': 'csrf-9' });
    assert.ok(text().includes('Sam Jones'));
    f.restore();
  });
  test('404 removes the row as already deleted; 403, 500 and network errors keep it and say why; 401 goes to sign-in', async () => {
    const outcomes: Array<[number | 'network', RegExp]> = [[404, /already been deleted/], [403, /could not be verified/], [500, /could not be deleted/], ['network', /could not be deleted/]];
    for (const [outcome, message] of outcomes) {
      const f = stubFetch(() => { if (outcome === 'network') throw new TypeError('offline'); return new Response('{}', { status: outcome }); });
      mount([row()]);
      dom.fireEvent.click(dom.screen.getByRole('button', { name: "Delete Jane Smith's session" }));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete permanently', hidden: true }));
      await dom.waitFor(() => assert.match(text(), message));
      assert.equal(document.querySelector('tbody tr') !== null, outcome !== 404, `row still listed for ${outcome}`);
      f.restore(); dom.cleanup();
    }
    const f = stubFetch(() => new Response('{}', { status: 401 }));
    mount([row()]);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: "Delete Jane Smith's session" }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete permanently', hidden: true }));
    await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login?expired=1&next=%2Fadmin%2Fsessions']));
    f.restore();
  });
});
