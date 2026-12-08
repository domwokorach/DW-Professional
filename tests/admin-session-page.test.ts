// The admin "one candidate" page, rendered on the server with the store replaced by a stub: a full record, a minimal one
// (every optional detail missing), a storage failure and a missing session.
import assert from 'node:assert/strict';
import { after, before, describe, mock, test } from 'node:test';
import { createElement as e, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

type Session = Record<string, unknown> | null;
let session: Session = null;
let failure: (Error & { code?: string }) | null = null;

const base = {
  id: 'testsession01234567890', fullName: 'Ada Lovelace', email: 'ada@example.com', mobile: '07700 900123', company: null, companyNumber: null,
  linkedinUrl: null, companyWebsite: null, portfolioUrl: null, ipAddress: null, device: null, userAgent: null, source: 'qr', page: '/', notificationStatus: 'PENDING',
  submissionCount: 2, createdAt: '2026-10-06T10:45:00.000Z', lastSubmittedAt: '2026-10-07T11:00:00.000Z', linkedinMemberId: null, linkedinName: null,
  linkedinEmail: null, linkedinAvatarUrl: null, linkedinConnectedAt: null, attachments: [],
};

describe('admin session page', () => {
  let Page: (p: { params: Promise<{ id: string }> }) => Promise<ReactNode>;
  const mod = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);
  const render = async (id = 'testsession01234567890') => renderToStaticMarkup(e('div', null, await Page({ params: Promise.resolve({ id }) })));

  before(async () => {
    mod('next/link', { default: ({ href, children, className }: Record<string, unknown>) => e('a', { href: href as string, className: className as string }, children as ReactNode) });
    mod('next/navigation', { notFound: () => { throw Object.assign(new Error('NOT_FOUND'), { digest: 'NEXT_NOT_FOUND' }); } });
    mod('@/lib/admin/session.server', { requireAdminPage: async () => ({ admin: { email: 'admin@example.com' }, csrfToken: 'csrf' }) });
    mod('@/lib/portfolio-access-store.server', {
      ADMIN_PORTFOLIO_ACCESS_PATH: '/admin/sessions',
      adminSessionPath: (id: string) => `/admin/sessions/${id}`,
      getAccessForAdmin: async () => { if (failure) throw failure; return session; },
    });
    mod('@/components/admin', {
      AdminAutoRefresh: () => null, AdminLogoutButton: () => null, AdminSections: () => null,
      LinkedInAvatar: ({ name }: { name: string | null }) => e('span', { 'data-avatar': name ?? '' }),
      SessionFiles: ({ files }: { files: unknown[] }) => e('span', { 'data-files': files.length }),
    });
    mod('@/components/layout', { ThemeToggle: () => null });
    Page = (await import('../src/app/admin/sessions/[id]/page')).default as typeof Page;
  });
  after(() => mock.restoreAll());

  test('a full record shows the candidate, company, links, status and LinkedIn details', async () => {
    session = {
      ...base, company: 'Acme Ltd', companyNumber: '00445790', linkedinUrl: 'https://www.linkedin.com/in/ada/', companyWebsite: 'https://acme.example/', portfolioUrl: 'https://ada.example',
      ipAddress: '203.0.113.5', device: 'Desktop · macOS', userAgent: 'Mozilla/5.0', notificationStatus: 'FAILED', mobile: '+44 7700 900123',
      linkedinMemberId: 'abc123', linkedinName: 'Ada L', linkedinEmail: 'ada@li.example', linkedinConnectedAt: '2026-10-06T10:40:00.000Z', attachments: [{ id: 'f1' }],
    };
    const html = await render();
    for (const s of ['Ada Lovelace', 'Company no. 00445790', 'linkedin.com/in/ada', 'View LinkedIn profile', 'acme.example', 'ada.example', 'Notification email not sent', 'adm-pill--warn', '203.0.113.5', 'Desktop · macOS', 'Mozilla/5.0',
      'LinkedIn connected', 'ada@li.example', 'abc123', 'data-files="1"', 'href="tel:+447700900123"', 'Signed in as']) {
      assert.ok(html.includes(s), s);
    }
    assert.ok(!html.includes('Not connected'));
  });

  test('a minimal record says what is missing instead of leaving gaps', async () => {
    session = { ...base };
    const html = await render();
    for (const s of ['Not available', 'Unknown', 'Notification pending', 'Not connected', 'href="tel:07700900123"']) assert.ok(html.includes(s), s);
    assert.ok(!html.includes('Company no.'));
    assert.ok(!html.includes('adm-pill--warn'));
    assert.ok(html.includes('adm-muted'));
  });

  test('a connected LinkedIn account with nothing shared is shown as such', async () => {
    session = { ...base, notificationStatus: 'SENT', company: 'Solo', companyNumber: null, linkedinMemberId: 'm1' };
    const html = await render();
    assert.ok(html.includes('Notification sent'));
    assert.ok(html.includes('Not shared'));
    assert.ok(!html.includes('Company no.'));
  });

  test('a storage failure keeps the page up with a retry link, and logs only the error name and code', async () => {
    failure = Object.assign(new Error('connection refused to db.internal'), { code: 'P1001' });
    const logged: string[] = [];
    mock.method(console, 'error', (...args: unknown[]) => { logged.push(args.map(String).join(' ')); });
    try {
      const html = await render();
      assert.ok(html.includes('could not be loaded'));
      assert.ok(html.includes('Try again'));
      assert.ok(html.includes('<h1 class="adm-title">Session</h1>'));
      assert.ok(logged.every((l) => !l.includes('db.internal')));
    } finally { failure = null; mock.restoreAll(); }
  });

  test('an unknown session, or a malformed id, is a 404', async () => {
    session = null;
    await assert.rejects(render(), (err: Error) => err.message === 'NOT_FOUND');
    await assert.rejects(render('bad'), (err: Error) => err.message === 'NOT_FOUND');
    await assert.rejects(render('UPPERCASE-NOT-ALLOWED-12345'), (err: Error) => err.message === 'NOT_FOUND');
  });
});
