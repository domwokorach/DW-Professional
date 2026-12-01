// Admin sign-in, sessions, CSRF and the whole comment lifecycle: public submission, moderation, verification,
// italics and deletion, through the real route handlers and a real (throwaway) Postgres.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { jar, req, skipNoDb, useCookieJar } from './helpers/db-env';

type Json = Record<string, any>;
const PASSWORD = 'correct horse battery staple';
const idParams = (id: string) => ({ params: Promise.resolve({ id }) });

describe('admin sign-in, sessions and comment moderation', { skip: skipNoDb }, () => {
  let prisma: NonNullable<ReturnType<typeof import('../src/lib/prisma.server')['getPrisma']>>;
  let login: typeof import('../src/app/api/admin/login/route');
  let logout: typeof import('../src/app/api/admin/logout/route');
  let session: typeof import('../src/lib/admin/session.server');
  let publicRoute: typeof import('../src/app/api/comments/route');
  let list: typeof import('../src/app/api/admin/comments/route');
  let del: typeof import('../src/app/api/admin/comments/[id]/route');
  let acts: Record<string, typeof import('../src/app/api/admin/comments/[id]/approve/route')>;
  let adminId = '';

  before(async () => {
    useCookieJar();
    delete process.env.RESEND_API_KEY;
    prisma = (await import('../src/lib/prisma.server')).getPrisma()!;
    session = await import('../src/lib/admin/session.server');
    login = await import('../src/app/api/admin/login/route');
    logout = await import('../src/app/api/admin/logout/route');
    publicRoute = await import('../src/app/api/comments/route');
    list = await import('../src/app/api/admin/comments/route');
    del = await import('../src/app/api/admin/comments/[id]/route');
    acts = {
      approve: await import('../src/app/api/admin/comments/[id]/approve/route'),
      reject: await import('../src/app/api/admin/comments/[id]/reject/route'),
      verify: await import('../src/app/api/admin/comments/[id]/verify/route'),
      unverify: await import('../src/app/api/admin/comments/[id]/unverify/route'),
      italic: await import('../src/app/api/admin/comments/[id]/italic/route'),
      unitalic: await import('../src/app/api/admin/comments/[id]/unitalic/route'),
    };
    const { hashPassword } = await import('../src/lib/admin/password.server');
    await prisma.adminAuditLog.deleteMany();
    await prisma.adminSession.deleteMany();
    await prisma.adminLoginAttempt.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@test.invalid' } } });
    adminId = (await prisma.adminUser.create({ data: { email: 'admin@test.invalid', passwordHash: await hashPassword(PASSWORD) } })).id;
  });
  after(async () => {
    await prisma.adminAuditLog.deleteMany();
    await prisma.adminSession.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@test.invalid' } } });
    await prisma.$disconnect();
  });
  beforeEach(async () => { jar.clear(); await prisma.adminLoginAttempt.deleteMany(); });

  const signIn = (email = 'admin@test.invalid', password = PASSWORD, extra: Json = {}) =>
    login.POST(req('/api/admin/login', { body: { email, password, ...extra }, headers: { 'x-real-ip': '192.0.2.77' } }));
  const csrf = async () => { const s = await session.getAdminSession(); assert.ok(s.ok); return s.ok ? s.csrfToken : ''; };
  const act = async (name: string, id: string, withCsrf = true) =>
    acts[name].PATCH(req(`/api/admin/comments/${id}/${name}`, { method: 'PATCH', headers: withCsrf ? { 'x-csrf-token': await csrf() } : {} }), idParams(id));
  const submit = async (n: number, extra: Json = {}) => {
    const res = await publicRoute.POST(req('/api/comments', { body: { fullName: `Visitor ${n}`, email: `v${n}@test.invalid`, company: '', comment: `A thoughtful comment number ${n}.`, consent: true, ...extra } }));
    return { res, body: (await res.json()) as Json };
  };
  const pendingId = async (n: number) => {
    assert.equal((await submit(n)).res.status, 200);
    return (await prisma.comment.findFirstOrThrow({ where: { email: `v${n}@test.invalid` } })).id;
  };

  describe('sign-in', () => {
    test('rejects cross-site posts, bad JSON and missing credentials', async () => {
      assert.equal((await login.POST(req('/api/admin/login', { body: {}, headers: { origin: 'https://evil.example' } }))).status, 403);
      const bad = new Request('https://www.dominicwokorach.me/api/admin/login', { method: 'POST', headers: { origin: 'https://www.dominicwokorach.me', host: 'www.dominicwokorach.me' }, body: '{nope' });
      assert.equal((await login.POST(bad)).status, 400);
      assert.equal((await signIn('', '')).status, 401);
    });
    test('a wrong password and an unknown email get the same answer and no cookie', async () => {
      const wrong = await signIn('admin@test.invalid', 'wrong password!!');
      const unknown = await signIn('nobody@test.invalid', PASSWORD);
      assert.equal(wrong.status, 401);
      assert.deepEqual(await wrong.json(), await unknown.json());
      assert.equal(jar.size, 0);
    });
    test('the right password starts a session and returns a safe redirect', async () => {
      const res = await signIn(' ADMIN@test.invalid ', PASSWORD, { next: '/admin/sessions' });
      assert.equal(res.status, 200);
      assert.deepEqual(await res.json(), { ok: true, redirect: '/admin/sessions' });
      assert.equal(jar.size, 1);
      const s = await session.getAdminSession();
      assert.ok(s.ok && s.admin.email === 'admin@test.invalid');
      assert.equal((await signIn('admin@test.invalid', PASSWORD, { next: 'https://evil.example' }).then((r) => r.json())).redirect, '/admin/comments');
    });
    test('signing in again revokes the previous session (no fixation)', async () => {
      await signIn();
      const first = [...jar.values()][0];
      await signIn();
      assert.notEqual([...jar.values()][0], first);
      assert.equal(await prisma.adminSession.count({ where: { revokedAt: { not: null } } }) >= 1, true);
    });
    test('repeated failures are throttled with a Retry-After header, and the attempt is audited', async () => {
      for (let i = 0; i < 5; i++) assert.equal((await signIn('admin@test.invalid', `bad password ${i}`)).status, 401);
      const res = await signIn('admin@test.invalid', PASSWORD);
      assert.equal(res.status, 429);
      assert.ok(Number(res.headers.get('retry-after')) > 0);
      assert.ok(await prisma.adminAuditLog.count({ where: { event: 'LOGIN_THROTTLED' } }) >= 1);
    });
    test('a deactivated admin cannot sign in or keep a session', async () => {
      await signIn();
      await prisma.adminUser.update({ where: { id: adminId }, data: { isActive: false } });
      const s = await session.getAdminSession();
      assert.deepEqual(s, { ok: false, reason: 'invalid' });
      assert.equal((await signIn()).status, 401);
      await prisma.adminUser.update({ where: { id: adminId }, data: { isActive: true } });
    });
  });

  describe('session rules', () => {
    test('no cookie, a malformed cookie and an unknown token are all refused', async () => {
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'missing' });
      const { SESSION_COOKIE } = await import('../src/lib/admin/constants');
      jar.set(SESSION_COOKIE, 'short');
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'missing' });
      jar.set(SESSION_COOKIE, 'A'.repeat(43));
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'invalid' });
    });
    test('an idle, expired or revoked session is refused as expired', async () => {
      await signIn();
      const row = await prisma.adminSession.findFirstOrThrow({ where: { revokedAt: null }, orderBy: { createdAt: 'desc' } });
      await prisma.adminSession.update({ where: { id: row.id }, data: { lastActivityAt: new Date(Date.now() - session.SESSION_IDLE_MS - 1000) } });
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'expired' });
      await prisma.adminSession.update({ where: { id: row.id }, data: { lastActivityAt: new Date(), expiresAt: new Date(Date.now() - 1000) } });
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'expired' });
      await prisma.adminSession.update({ where: { id: row.id }, data: { expiresAt: new Date(Date.now() + 60_000), revokedAt: new Date() } });
      assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'expired' });
    });
    test('activity older than a minute renews the idle timer', async () => {
      await signIn();
      const row = await prisma.adminSession.findFirstOrThrow({ where: { revokedAt: null }, orderBy: { createdAt: 'desc' } });
      const old = new Date(Date.now() - 5 * 60_000);
      await prisma.adminSession.update({ where: { id: row.id }, data: { lastActivityAt: old } });
      assert.ok((await session.getAdminSession()).ok);
      assert.ok((await prisma.adminSession.findUniqueOrThrow({ where: { id: row.id } })).lastActivityAt > old);
    });
    test('a non-admin role is forbidden', async () => {
      await signIn();
      const spy = await import('../src/lib/prisma.server');
      const real = spy.getPrisma()!;
      const original = real.adminSession.findUnique.bind(real.adminSession);
      (real.adminSession as any).findUnique = async (args: unknown) => { const r: any = await original(args as never); return r && { ...r, adminUser: { ...r.adminUser, role: 'VIEWER' } }; };
      try {
        assert.deepEqual(await session.getAdminSession(), { ok: false, reason: 'forbidden' });
        const res = await session.requireAdminSession(req('/x'));
        assert.equal((res as Response).status, 403);
      } finally { (real.adminSession as any).findUnique = original; }
    });
    test('requireAdminSession: 401 without a session; with CSRF it needs the token and a same-site origin', async () => {
      assert.equal(((await session.requireAdminSession(req('/x'))) as Response).status, 401);
      await signIn();
      assert.ok(!(await session.requireAdminSession(req('/x'))  instanceof Response));
      assert.equal(((await session.requireAdminSession(req('/x'), { csrf: true })) as Response).status, 403);
      const token = await csrf();
      assert.equal(((await session.requireAdminSession(req('/x', { headers: { 'x-csrf-token': 'nope' } }), { csrf: true })) as Response).status, 403);
      assert.equal(((await session.requireAdminSession(req('/x', { headers: { 'x-csrf-token': token, origin: 'https://evil.example' } }), { csrf: true })) as Response).status, 403);
      assert.ok(!(await session.requireAdminSession(req('/x', { headers: { 'x-csrf-token': token } }), { csrf: true }) instanceof Response));
    });
    test('logout revokes the session on the server and clears the cookie; revokeAllSessions ends the rest', async () => {
      await signIn();
      const token = await csrf();
      const res = await logout.POST(req('/api/admin/logout', { headers: { 'x-csrf-token': token } }));
      assert.ok([200, 204, 303].includes(res.status), String(res.status));
      assert.equal(jar.size, 0);
      await signIn();
      assert.ok(await session.revokeAllSessions(adminId) >= 1);
      assert.equal((await session.getAdminSession()).ok, false);
    });
  });

  describe('public comment submission', () => {
    test('GET returns only approved comments with public fields', async () => {
      const id = await pendingId(1);
      let body = await (await publicRoute.GET()).json() as Json;
      assert.deepEqual(body.comments, []);
      await prisma.comment.update({ where: { id }, data: { status: 'APPROVED' } });
      body = await (await publicRoute.GET()).json() as Json;
      assert.equal(body.comments.length, 1);
      assert.deepEqual(Object.keys(body.comments[0]).sort(), ['avatarUrl', 'company', 'comment', 'createdAt', 'fullName', 'id', 'isItalic', 'isVerified'].sort());
    });
    test('a valid comment is stored as PENDING and unverified with the consent and device recorded', async () => {
      const id = await pendingId(2);
      const row = await prisma.comment.findUniqueOrThrow({ where: { id } });
      assert.equal(row.status, 'PENDING');
      assert.equal(row.isVerified, false);
      assert.equal(row.consentGiven, true);
      assert.match(row.device ?? '', /macOS/);
      assert.equal(row.notificationStatus, 'FAILED', 'no RESEND_API_KEY: saved, flagged for the dashboard');
    });
    test('a visitor cannot choose status or verification', async () => {
      const { body } = await submit(3, { status: 'APPROVED', isVerified: true, isItalic: true });
      assert.equal(body.ok, true);
      const row = await prisma.comment.findFirstOrThrow({ where: { email: 'v3@test.invalid' } });
      assert.deepEqual([row.status, row.isVerified, row.isItalic], ['PENDING', false, false]);
    });
    test('validation errors, honeypot, wrong content type, oversized and non-object bodies are rejected', async () => {
      const invalid = await publicRoute.POST(req('/api/comments', { body: { fullName: 'A', email: 'nope', comment: 'short', consent: false } }));
      assert.equal(invalid.status, 400);
      assert.ok(Object.keys(((await invalid.json()) as Json).errors).length >= 3);
      assert.equal((await submit(4, { website: 'http://spam.example' })).res.status, 400);
      assert.equal((await publicRoute.POST(req('/api/comments', { headers: { 'content-type': 'text/plain' } }))).status, 400);
      assert.equal((await publicRoute.POST(req('/api/comments', { body: {}, headers: { 'content-length': '99999' } }))).status, 413);
      assert.equal((await publicRoute.POST(req('/api/comments', { body: [1, 2] }))).status, 400);
      assert.equal(await prisma.comment.count({ where: { email: { in: ['v4@test.invalid'] } } }), 0);
    });
    test('an avatar key is refused while uploads are not configured', async () => {
      const { res, body } = await submit(5, { avatarKey: 'comments/avatars/x.png' });
      assert.equal(res.status, 400);
      assert.ok(body.errors.avatar);
    });
    test('a double click or retry stores one row; the same text again counts as a repeat', async () => {
      const id = randomId();
      await submit(6, { submissionId: id });
      await submit(6, { submissionId: id });
      await submit(6, { submissionId: randomId() });
      assert.equal(await prisma.comment.count({ where: { email: 'v6@test.invalid' } }), 1);
    });
    test('a database-wide cap of five comments per hour per IP', async () => {
      const headers = { 'x-real-ip': '203.0.113.200' };
      const post = (n: number) => publicRoute.POST(req('/api/comments', { headers, body: { fullName: `Cap ${n}`, email: `cap${n}@test.invalid`, comment: `Distinct comment text ${n} here.`, consent: true } }));
      for (let n = 0; n < 5; n++) assert.equal((await post(n)).status, 200);
      assert.equal((await post(99)).status, 429);
    });
  });

  describe('moderation', () => {
    test('every moderation endpoint needs a session and CSRF', async () => {
      const id = await pendingId(10);
      for (const name of Object.keys(acts)) {
        assert.equal((await acts[name].PATCH(req(`/x/${name}`, { method: 'PATCH' }), idParams(id))).status, 401, `${name} signed out`);
      }
      assert.equal((await list.GET(req('/api/admin/comments', { method: 'GET' }))).status, 401);
      assert.equal((await del.DELETE(req('/x', { method: 'DELETE' }), idParams(id))).status, 401);
      await signIn();
      for (const name of Object.keys(acts)) assert.equal((await act(name, id, false)).status, 403, `${name} without CSRF`);
      assert.equal((await del.DELETE(req('/x', { method: 'DELETE' }), idParams(id))).status, 403);
    });
    test('approve → verify → italic → reject clears verification; invalid transitions are 409', async () => {
      const id = await pendingId(11);
      await signIn();
      assert.equal((await act('verify', id)).status, 409, 'a pending comment cannot be verified');
      assert.equal((await act('approve', id)).status, 200);
      assert.equal((await act('approve', id)).status, 409);
      assert.equal((await act('verify', id)).status, 200);
      assert.equal((await act('verify', id)).status, 409);
      assert.equal((await act('italic', id)).status, 200);
      assert.equal((await act('italic', id)).status, 409);
      const live = await prisma.comment.findUniqueOrThrow({ where: { id } });
      assert.deepEqual([live.status, live.isVerified, live.isItalic, live.moderatedById, live.verifiedById], ['APPROVED', true, true, adminId, adminId]);
      assert.equal((await act('reject', id)).status, 200);
      const rejected = await prisma.comment.findUniqueOrThrow({ where: { id } });
      assert.deepEqual([rejected.status, rejected.isVerified, rejected.verifiedById], ['REJECTED', false, null]);
      assert.equal((await act('reject', id)).status, 409);
      assert.equal((await act('approve', id)).status, 200, 'a rejected comment can be re-approved');
      assert.equal((await act('unverify', id)).status, 409, 'but the badge does not come back by itself');
      assert.equal((await act('unitalic', id)).status, 200);
      const events = (await prisma.adminAuditLog.findMany({ where: { commentId: id } })).map((e) => e.event);
      for (const e of ['COMMENT_APPROVED', 'COMMENT_VERIFIED', 'COMMENT_ITALIC_ON', 'COMMENT_REJECTED', 'COMMENT_ITALIC_OFF']) assert.ok(events.includes(e as never), e);
    });
    test('unverify works on a verified comment', async () => {
      const id = await pendingId(12);
      await signIn();
      await act('approve', id); await act('verify', id);
      assert.equal((await act('unverify', id)).status, 200);
      assert.equal((await prisma.comment.findUniqueOrThrow({ where: { id } })).isVerified, false);
    });
    test('malformed and unknown ids are 404', async () => {
      await signIn();
      assert.equal((await act('approve', 'not-an-id')).status, 404);
      assert.equal((await act('approve', 'c' + 'x'.repeat(24))).status, 404);
      assert.equal((await act('italic', 'c' + 'x'.repeat(24))).status, 404);
      assert.equal((await act('verify', 'c' + 'x'.repeat(24))).status, 404);
    });
    test('the admin list filters by status, returns counts and private fields, and rejects a bad filter', async () => {
      await signIn();
      const get = (q: string) => list.GET(req(`/api/admin/comments${q}`, { method: 'GET' }));
      const pending = (await (await get('')).json()) as Json;
      assert.ok(pending.comments.every((c: Json) => c.status === 'PENDING'));
      assert.ok('email' in pending.comments[0] && 'ipAddress' in pending.comments[0]);
      assert.ok(pending.counts.PENDING >= 1);
      const approved = (await (await get('?status=approved')).json()) as Json;
      assert.ok(approved.comments.every((c: Json) => c.status === 'APPROVED'));
      assert.equal((await get('?status=bogus')).status, 400);
      assert.equal((await get('?status=rejected')).status, 200);
    });
    test('delete removes the comment and audits it; a second delete is 404', async () => {
      const id = await pendingId(13);
      await signIn();
      const call = async () => del.DELETE(req('/x', { method: 'DELETE', headers: { 'x-csrf-token': await csrf() } }), idParams(id));
      assert.equal((await call()).status, 200);
      assert.equal(await prisma.comment.count({ where: { id } }), 0);
      assert.equal((await call()).status, 404);
      assert.equal(await prisma.adminAuditLog.count({ where: { commentId: id, event: 'COMMENT_DELETED' } }), 1);
    });
  });
});

const randomId = () => crypto.randomUUID();
