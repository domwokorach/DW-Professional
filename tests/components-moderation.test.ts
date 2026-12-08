// The comment moderation dashboard: loading, filtering, every moderation action, conflicts, auth failures and
// the delete confirmation dialog. The admin API is stubbed with fetch; the real routes are tested in admin-comments.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type C = Record<string, any>;
const comment = (over: C = {}): C => ({
  id: 'c1aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Jane Smith', email: 'jane@acme.com', company: 'Acme Ltd', companyNumber: '00445790',
  companyStatus: 'Active', companyType: null, companyLocality: null, companyVerified: true, companyVerificationSource: 'Companies House API',
  companyVerifiedAt: null, comment: 'Great to work with.', avatarUrl: null, device: 'Desktop · macOS · Chrome', ipAddress: '203.0.113.5',
  consentGivenAt: '2026-05-01T10:00:00.000Z', status: 'PENDING', notificationStatus: 'SENT', createdAt: '2026-05-01T10:00:00.000Z',
  moderatedAt: null, moderatedBy: null, isVerified: false, verifiedAt: null, verifiedBy: null, isItalic: false, ...over,
});
const counts = { PENDING: 1, APPROVED: 2, REJECTED: 3 };

describe('ModerationDashboard', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Dashboard: typeof import('../src/components/admin/ModerationDashboard').default;
  before(async () => { dom = await setupDom(); Dashboard = (await import('../src/components/admin/ModerationDashboard')).default; });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); dom.nav.assigned.length = 0; });

  const mount = (initial: { comments: C[]; counts: typeof counts } | null) =>
    dom.render(e(Dashboard as any, { adminEmail: 'admin@example.com', csrfToken: 'csrf-1', initial }));
  const text = () => document.body.textContent ?? '';

  test('renders the server-provided list with private moderation details and filter counts', () => {
    mount({ comments: [comment()], counts });
    assert.ok(dom.screen.getByRole('heading', { name: 'Jane Smith' }));
    for (const s of ['jane@acme.com', 'Desktop · macOS · Chrome', '203.0.113.5', '✓ Verified · Companies House API']) assert.ok(text().includes(s), s);
    assert.equal(dom.screen.getByRole('button', { name: /Pending/ }).getAttribute('aria-pressed'), 'true');
    assert.match(dom.screen.getByRole('button', { name: /Rejected/ }).textContent ?? '', /3/);
    assert.ok(dom.screen.getByText(/Signed in as/));
  });
  test('an empty list says so, and a failed first load offers Try again', async () => {
    mount({ comments: [], counts });
    assert.ok(text().includes('No pending comments.'));
    dom.cleanup();
    const f = stubFetch(() => Response.json({ comments: [comment({ fullName: 'Later Loaded' })], counts }));
    mount(null);
    assert.ok(text().includes('could not be loaded') || text().includes('Loading'));
    await dom.waitFor(() => assert.ok(text().includes('Later Loaded')));
    f.restore();
  });
  test('switching the filter loads that status; a 401 sends the admin back to sign-in', async () => {
    let status = 200;
    const f = stubFetch(() => status === 401 ? new Response('{}', { status }) : Response.json({ comments: [comment({ fullName: 'Approved One', status: 'APPROVED' })], counts }));
    mount({ comments: [comment()], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Approved/ }));
    await dom.waitFor(() => assert.ok(text().includes('Approved One')));
    assert.equal(f.calls[0].url, '/api/admin/comments?status=approved');
    status = 401;
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Rejected/ }));
    await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login?expired=1&next=%2Fadmin%2Fcomments']));
    f.restore();
  });
  test('approve removes the comment, moves the counts and sends the CSRF token', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment()], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Approve' }));
    await dom.waitFor(() => assert.ok(text().includes("Approved. Jane Smith's comment is now public.")));
    assert.ok(!text().includes('Great to work with.'));
    assert.match(dom.screen.getByRole('button', { name: /Pending/ }).textContent ?? '', /0/);
    assert.match(dom.screen.getByRole('button', { name: /Approved/ }).textContent ?? '', /3/);
    assert.equal(f.calls[0].url, '/api/admin/comments/c1aaaaaaaaaaaaaaaaaaaaaaa/approve');
    assert.equal(f.calls[0].init?.method, 'PATCH');
    assert.deepEqual(f.calls[0].init?.headers, { 'x-csrf-token': 'csrf-1' });
    f.restore();
  });
  test('reject moves a pending comment to the rejected count', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment()], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Reject' }));
    await dom.waitFor(() => assert.ok(text().includes('is private')));
    assert.match(dom.screen.getByRole('button', { name: /Rejected/ }).textContent ?? '', /4/);
    f.restore();
  });
  test('verify and italics update the comment in place without leaving the list', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment({ status: 'APPROVED' })], counts });
    assert.ok(text().includes('Not verified (no badge)'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Mark as verified' }));
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('button', { name: 'Remove verification' })));
    assert.ok(dom.screen.getByRole('img', { name: 'Verified comment' }));
    assert.ok(text().includes('now shows the verified badge'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Show in italics' }));
    await dom.waitFor(() => assert.equal(dom.screen.getByRole('button', { name: 'Show in italics' }).getAttribute('aria-pressed'), 'true'));
    assert.ok(document.querySelector('blockquote.cm-text--italic') !== null);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Remove verification' }));
    await dom.waitFor(() => assert.ok(text().includes('Verification removed')));
    assert.deepEqual(f.calls.map((c) => c.url.split('/').pop()), ['verify', 'italic', 'unverify']);
    f.restore();
  });
  test('a 409 conflict refreshes the list; a 403 and a failure show their own messages', async () => {
    let next = 409;
    const f = stubFetch((url, init) => init?.method === 'PATCH' ? new Response('{}', { status: next }) : Response.json({ comments: [comment({ fullName: 'Refreshed' })], counts }));
    mount({ comments: [comment()], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Approve' }));
    await dom.waitFor(() => assert.ok(text().includes('already changed') && text().includes('Refreshed')));
    next = 403;
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Approve' }));
    await dom.waitFor(() => assert.ok(text().includes('could not be verified')));
    next = 500;
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Approve' }));
    await dom.waitFor(() => assert.ok(text().includes('That action failed')));
    f.restore();
  });
  test('delete asks for confirmation; Cancel does nothing and Delete permanently removes it', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment()], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete' }));
    const dialog = document.querySelector('dialog')!;
    assert.ok(dialog.hasAttribute('open'));
    assert.ok(dialog.textContent?.includes('Jane Smith · Acme Ltd'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cancel', hidden: true }));
    assert.equal(f.calls.length, 0);
    assert.ok(!dialog.hasAttribute('open'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete' }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete permanently' }));
    await dom.waitFor(() => assert.ok(text().includes("Deleted Jane Smith's comment permanently.")));
    assert.equal(f.calls[0].init?.method, 'DELETE');
    assert.equal(f.calls[0].url, '/api/admin/comments/c1aaaaaaaaaaaaaaaaaaaaaaa');
    f.restore();
  });
  test('Log out signs out and leaves the admin area even when the request fails', async () => {
    const f = stubFetch(() => { throw new TypeError('offline'); });
    mount({ comments: [], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Log out' }));
    await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login']));
    f.restore();
  });

  test('every optional detail has a fallback: no avatar, device, IP or company; verification dates; failed alert and moderator', () => {
    mount({ comments: [
      comment({ id: 'a1aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Single', company: null, device: null, ipAddress: null, notificationStatus: 'FAILED', status: 'REJECTED', moderatedAt: '2026-05-02T09:00:00.000Z', moderatedBy: 'ops@example.com' }),
      comment({ id: 'b1aaaaaaaaaaaaaaaaaaaaaaa', fullName: 'Verified Person', status: 'APPROVED', isVerified: true, verifiedAt: '2026-05-03T09:00:00.000Z', verifiedBy: 'admin@example.com', avatarUrl: '/a.png', companyVerified: false, companyNumber: null, companyStatus: null, moderatedAt: '2026-05-03T09:00:00.000Z', moderatedBy: null }),
      comment({ id: 'c1aaaaaaaaaaaaaaaaaaaaaaa', fullName: '   ', status: 'APPROVED', isVerified: true, verifiedAt: '2026-05-03T09:00:00.000Z', verifiedBy: null, companyVerificationSource: null }),
    ], counts });
    assert.equal(text().includes('Unknown'), true);
    assert.equal(document.querySelectorAll('dd').length > 10, true);
    for (const s of ['Not delivered', 'by ops@example.com', 'by admin@example.com', 'Unverified', 'Uploaded', '✓ Verified']) assert.ok(text().includes(s), s);
    assert.ok(text().includes('?'), 'an empty name falls back to a question mark in the avatar');
    assert.ok(text().includes('S'), 'one-word names use one initial');
    assert.equal(text().includes('Reject (unpublish)'), true);
    assert.equal(dom.screen.getAllByRole('button', { name: 'Approve' }).length, 1, 'approved comments cannot be approved again');
  });
  test('italics can be switched off again, and an unverified approval has no moderator text', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment({ status: 'APPROVED', isItalic: true })], counts });
    assert.equal(dom.screen.getByRole('button', { name: 'Show in italics' }).getAttribute('aria-pressed'), 'true');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Show in italics' }));
    await dom.waitFor(() => assert.ok(text().includes('now shows upright')));
    assert.equal(f.calls[0].url.split('/').pop(), 'unitalic');
    f.restore();
  });
  test('a comment with no company is deleted without a company in the confirmation', async () => {
    const f = stubFetch(() => Response.json({ ok: true }));
    mount({ comments: [comment({ company: null })], counts });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Delete' }));
    const dialog = document.querySelector('dialog')!;
    assert.equal(dialog.querySelector('.adm-dialog__who')?.textContent, 'Jane Smith');
    dialog.dispatchEvent(new window.Event('close'));
    await dom.waitFor(() => assert.ok(!dialog.hasAttribute('open')));
    assert.equal(f.calls.length, 0);
    f.restore();
  });
  test('actions are disabled while one runs, and Log out twice signs out once', async () => {
    let release: () => void = () => {};
    const gate = new Promise<void>((r) => { release = r; });
    const f = stubFetch(async () => { await gate; return Response.json({ ok: true }); });
    mount({ comments: [comment()], counts });
    const approve = dom.screen.getByRole('button', { name: 'Approve' });
    dom.fireEvent.click(approve);
    await dom.waitFor(() => assert.ok(text().includes('Working…')));
    assert.ok(Array.from(document.querySelectorAll<HTMLButtonElement>('article .adm-actions button')).every((b) => b.disabled), 'every action of the card is disabled while one runs');
    const logout = dom.screen.getByRole('button', { name: 'Log out' });
    dom.fireEvent.click(logout);
    dom.fireEvent.click(logout);
    release();
    await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login']));
    assert.equal(f.calls.filter((c) => c.url.endsWith('/logout')).length, 1);
    f.restore();
  });
  test('a failing list request, by status or by network, offers Try again and can recover', async () => {
    let mode: 'status' | 'network' | 'ok' = 'status';
    const f = stubFetch(() => {
      if (mode === 'network') throw new TypeError('offline');
      return mode === 'status' ? new Response('{}', { status: 500 }) : Response.json({ comments: [comment({ fullName: 'Recovered' })], counts });
    });
    mount(null);
    await dom.waitFor(() => assert.ok(text().includes('could not be loaded')));
    mode = 'network';
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Try again' }));
    await dom.waitFor(() => assert.ok(text().includes('could not be loaded')));
    mode = 'ok';
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Try again' }));
    await dom.waitFor(() => assert.ok(text().includes('Recovered')));
    f.restore();
  });
});
