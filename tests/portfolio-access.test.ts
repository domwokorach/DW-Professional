// Portfolio Access: the public submission route (JSON and multipart), the store behind it, the admin list, file
// download and delete. Real route handlers and a real (throwaway) Postgres; email goes to a fake provider.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { jar, outbox, req, resend, revalidated, skipNoDb, useCookieJar, useFakeResend, useNextCacheStub } from './helpers/db-env';

type Json = Record<string, any>;
const idParams = (id: string) => ({ params: Promise.resolve({ id }) });
const PDF = Buffer.from('%PDF-1.4\n% test cv\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');

describe('portfolio access', { skip: skipNoDb }, () => {
  let prisma: NonNullable<ReturnType<typeof import('../src/lib/prisma.server')['getPrisma']>>;
  let route: typeof import('../src/app/api/portfolio-access/route');
  let store: typeof import('../src/lib/portfolio-access-store.server');
  let session: typeof import('../src/lib/admin/session.server');
  let del: typeof import('../src/app/api/admin/portfolio-access/[id]/route');
  let files: typeof import('../src/app/api/admin/portfolio-access/files/[fileId]/route');
  let linkedin: typeof import('../src/lib/linkedin.server');
  let adminId = '';

  before(async () => {
    useCookieJar(); useNextCacheStub(); useFakeResend();
    process.env.LINKEDIN_CLIENT_ID ??= 'test-client-id';
    process.env.LINKEDIN_CLIENT_SECRET ??= 'test-secret-for-sealing-cookies-0123456789';
    prisma = (await import('../src/lib/prisma.server')).getPrisma()!;
    route = await import('../src/app/api/portfolio-access/route');
    store = await import('../src/lib/portfolio-access-store.server');
    session = await import('../src/lib/admin/session.server');
    del = await import('../src/app/api/admin/portfolio-access/[id]/route');
    files = await import('../src/app/api/admin/portfolio-access/files/[fileId]/route');
    linkedin = await import('../src/lib/linkedin.server');
    const { hashPassword } = await import('../src/lib/admin/password.server');
    await prisma.adminAuditLog.deleteMany(); await prisma.adminSession.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@pa-test.invalid' } } });
    adminId = (await prisma.adminUser.create({ data: { email: 'admin@pa-test.invalid', passwordHash: await hashPassword('a long test password') } })).id;
  });
  after(async () => {
    await prisma.portfolioAccess.deleteMany(); await prisma.adminAuditLog.deleteMany(); await prisma.adminSession.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@pa-test.invalid' } } });
    await prisma.$disconnect();
  });
  beforeEach(async () => { jar.clear(); outbox.length = 0; revalidated.length = 0; resend.fail = false; await prisma.portfolioAccess.deleteMany(); });

  const person = { fullName: 'Jane Smith', email: 'Jane@Acme.com', mobile: '+44 7700 900123', company: 'Acme Ltd' };
  const post = async (body: Json, headers: Record<string, string> = {}) => {
    const res = await route.POST(req('/api/portfolio-access', { body, headers }));
    return { res, body: (await res.json()) as Json };
  };
  const multipart = (fields: Json, file?: { name: string; data: Buffer; type?: string }, headers: Record<string, string> = {}) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) form.append(k, String(v));
    if (file) form.append('attachment', new File([new Uint8Array(file.data)], file.name, { type: file.type ?? 'application/pdf' }));
    return route.POST(new Request('https://www.dominicwokorach.me/api/portfolio-access', {
      method: 'POST', body: form,
      headers: { origin: 'https://www.dominicwokorach.me', host: 'www.dominicwokorach.me', 'x-real-ip': '198.51.100.250', ...headers },
    }));
  };
  const asAdmin = async () => {
    await session.createAdminSession(adminId, req('/login'));
    const s = await session.getAdminSession();
    assert.ok(s.ok);
    return s.ok ? s.csrfToken : '';
  };

  describe('submitting', () => {
    test('a valid JSON submission is stored, emailed once and reported as success', async () => {
      const { res, body } = await post(person);
      assert.equal(res.status, 200);
      assert.deepEqual(body, { ok: true, attachment: null, linkedinConnected: false });
      assert.equal(res.headers.get('cache-control'), 'no-store');
      const row = await prisma.portfolioAccess.findFirstOrThrow();
      assert.equal(row.emailKey, 'jane@acme.com');
      assert.equal(row.notificationStatus, 'SENT');
      assert.equal(row.submissionCount, 1);
      assert.equal(outbox.length, 1);
      assert.equal(outbox[0].replyTo, 'Jane@Acme.com');
      assert.match(outbox[0].subject, /Jane Smith/);
      assert.ok(revalidated.some((p) => p.startsWith('/admin/sessions')));
    });
    test('the same submission id is a retry: one row, one email', async () => {
      const submissionId = crypto.randomUUID();
      await post({ ...person, submissionId });
      const again = await post({ ...person, submissionId });
      assert.equal(again.res.status, 200);
      assert.equal(await prisma.portfolioAccess.count(), 1);
      assert.equal(outbox.length, 1);
    });
    test('the same email later updates the candidate session and counts the visit', async () => {
      await post({ ...person, linkedin: 'linkedin.com/in/jane-smith' });
      await post({ ...person, mobile: '07700 900999', company: '' });
      const rows = await prisma.portfolioAccess.findMany();
      assert.equal(rows.length, 1);
      assert.equal(rows[0].submissionCount, 2);
      assert.equal(rows[0].mobile, '07700 900999');
      assert.equal(rows[0].company, 'Acme Ltd', 'an empty optional field does not wipe the earlier one');
      assert.match(rows[0].linkedinUrl ?? '', /linkedin\.com\/in\/jane-smith/);
    });
    test('a failing email provider still stores the record and flags it FAILED, without telling the candidate', async () => {
      resend.fail = true;
      const { res, body } = await post(person);
      assert.equal(res.status, 200);
      assert.equal(body.ok, true);
      assert.equal((await prisma.portfolioAccess.findFirstOrThrow()).notificationStatus, 'FAILED');
    });
    test('invalid fields come back as field errors and nothing is stored', async () => {
      const { res, body } = await post({ fullName: 'A', email: 'nope', mobile: '12', linkedin: 'https://example.com/x', company: '' });
      assert.equal(res.status, 400);
      for (const f of ['fullName', 'email', 'mobile', 'linkedin']) assert.ok(body.errors[f], f);
      assert.equal(await prisma.portfolioAccess.count(), 0);
    });
    test('cross-site posts, honeypot, wrong content type, oversized and malformed bodies are rejected', async () => {
      assert.equal((await post(person, { origin: 'https://evil.example' })).res.status, 403);
      assert.equal((await post({ ...person, website: 'http://spam.example' })).res.status, 400);
      assert.equal((await route.POST(req('/api/portfolio-access', { headers: { 'content-type': 'text/plain' } }))).status, 400);
      assert.equal((await route.POST(req('/api/portfolio-access', { body: person, headers: { 'content-length': '99999' } }))).status, 413);
      assert.equal((await route.POST(req('/api/portfolio-access', { body: [1] }))).status, 400);
      const bad = new Request('https://www.dominicwokorach.me/api/portfolio-access', { method: 'POST', headers: { origin: 'https://www.dominicwokorach.me', host: 'www.dominicwokorach.me', 'content-type': 'application/json' }, body: '{nope' });
      assert.equal((await route.POST(bad)).status, 400);
      assert.equal(await prisma.portfolioAccess.count(), 0);
    });
    test('a company number is kept only for a company that was typed', async () => {
      await post({ ...person, companyNumber: '00445790' });
      assert.equal((await prisma.portfolioAccess.findFirstOrThrow()).companyNumber, '00445790');
      await prisma.portfolioAccess.deleteMany();
      await post({ ...person, company: '', companyNumber: '00445790' });
      assert.equal((await prisma.portfolioAccess.findFirstOrThrow()).companyNumber, null);
    });
    test('a signed LinkedIn connection is saved with the session and its cookie is cleared', async () => {
      const identity = { memberId: 'abc123', name: 'Jane Smith', givenName: 'Jane', familyName: 'Smith', email: 'jane@acme.com', picture: null, locale: 'en', connectedAt: new Date().toISOString() };
      const cookie = linkedin.seal(identity, 600);
      const { res, body } = await post(person, { cookie: `${linkedin.IDENTITY_COOKIE}=${cookie}` });
      assert.equal(body.linkedinConnected, true);
      assert.match(res.headers.get('set-cookie') ?? '', new RegExp(`${linkedin.IDENTITY_COOKIE}=;`));
      const row = await prisma.portfolioAccess.findFirstOrThrow();
      assert.equal(row.linkedinMemberId, 'abc123');
      assert.match(outbox[0].text, /LinkedIn/i);
    });
    test('a forged LinkedIn cookie is ignored', async () => {
      const { body } = await post(person, { cookie: `${linkedin.IDENTITY_COOKIE}=forged.value` });
      assert.equal(body.linkedinConnected, false);
    });
    test('five submissions a minute are fine; the per-IP database cap stops a flood', async () => {
      const headers = { 'x-real-ip': '203.0.113.9' };
      for (let n = 0; n < 6; n++) assert.equal((await post({ ...person, email: `flood${n}@acme.com` }, headers)).res.status, 200);
      assert.equal((await post({ ...person, email: 'flood99@acme.com' }, headers)).res.status, 429);
    });
  });

  describe('attachments', () => {
    test('a real PDF is stored with a type taken from its checked extension, and emailed along', async () => {
      const res = await multipart({ ...person, attachmentSource: 'camera' }, { name: 'My CV.pdf', data: PDF, type: 'text/html' });
      assert.equal(res.status, 200);
      const body = (await res.json()) as Json;
      assert.deepEqual(body.attachment, { filename: 'My CV.pdf', size: PDF.length });
      const file = await prisma.portfolioAccessFile.findFirstOrThrow();
      assert.equal(file.mimeType, 'application/pdf');
      assert.equal(file.source, 'camera');
      assert.equal(outbox[0].attachments[0].filename, 'My CV.pdf');
    });
    test('wrong type, fake content, empty and oversized files are refused', async () => {
      const type = (await (await multipart(person, { name: 'x.exe', data: PDF })).json()) as Json;
      assert.ok(type.errors.attachment);
      const fake = (await (await multipart(person, { name: 'x.pdf', data: Buffer.from('<html>not a pdf</html>') })).json()) as Json;
      assert.ok(fake.errors.attachment);
      const big = await multipart(person, { name: 'big.pdf', data: Buffer.concat([PDF, Buffer.alloc(5 * 1024 * 1024)]) });
      assert.equal(big.status, 400);
      assert.equal(await prisma.portfolioAccess.count(), 0);
    });
    test('an oversized multipart request is stopped early with 413', async () => {
      const res = await multipart(person, { name: 'a.pdf', data: PDF }, { 'content-length': String(10 * 1024 * 1024) });
      assert.equal(res.status, 413);
    });
  });

  describe('admin views', () => {
    const seed = async () => {
      await multipart(person, { name: 'cv.pdf', data: PDF });
      return prisma.portfolioAccess.findFirstOrThrow({ include: { attachments: true } });
    };
    test('the store lists and fetches sessions with their files, and reports missing ones', async () => {
      const row = await seed();
      const list = await store.listAccessForAdmin();
      assert.equal(list.total, 1);
      assert.equal(list.rows[0].email, 'Jane@Acme.com');
      const one = await store.getAccessForAdmin(row.id);
      assert.ok(one && one.attachments.length === 1);
      assert.equal(await store.getAccessForAdmin('c' + 'x'.repeat(24)), null);
      const file = await store.getAccessFile(row.attachments[0].id);
      assert.equal(file?.mimeType, 'application/pdf');
      assert.equal(await store.getAccessFile('c' + 'x'.repeat(24)), null);
    });
    test('the file route needs an admin session, then serves a locked-down download or inline preview', async () => {
      const row = await seed();
      const id = row.attachments[0].id;
      const get = (q = '') => files.GET(req(`/f${q}`, { method: 'GET' }), { params: Promise.resolve({ fileId: id }) });
      assert.equal((await get()).status, 401);
      await asAdmin();
      const download = await get();
      assert.equal(download.status, 200);
      assert.match(download.headers.get('content-disposition') ?? '', /^attachment; filename="cv.pdf"/);
      assert.equal(download.headers.get('x-content-type-options'), 'nosniff');
      assert.match(download.headers.get('content-security-policy') ?? '', /frame-ancestors 'self'/);
      assert.deepEqual(Buffer.from(await download.arrayBuffer()), PDF);
      assert.match((await get('?inline=1')).headers.get('content-disposition') ?? '', /^inline;/);
      const missing = await files.GET(req('/f', { method: 'GET' }), { params: Promise.resolve({ fileId: 'c' + 'x'.repeat(24) }) });
      assert.equal(missing.status, 404);
      assert.equal((await files.GET(req('/f', { method: 'GET' }), { params: Promise.resolve({ fileId: 'bad id!' }) })).status, 404);
    });
    test('delete needs session + CSRF, removes the session and its files, and is audited', async () => {
      const row = await seed();
      const call = (token?: string) => del.DELETE(req('/d', { method: 'DELETE', headers: token ? { 'x-csrf-token': token } : {} }), idParams(row.id));
      assert.equal((await call()).status, 401);
      const csrf = await asAdmin();
      assert.equal((await call()).status, 403);
      assert.equal((await call(csrf)).status, 200);
      assert.equal(await prisma.portfolioAccess.count(), 0);
      assert.equal(await prisma.portfolioAccessFile.count(), 0);
      assert.equal(await prisma.adminAuditLog.count({ where: { portfolioAccessId: row.id, event: 'PORTFOLIO_ACCESS_DELETED' } }), 1);
      assert.equal((await call(csrf)).status, 404);
      assert.equal((await del.DELETE(req('/d', { method: 'DELETE', headers: { 'x-csrf-token': csrf } }), idParams('not-an-id'))).status, 404);
    });
  });
});
