// Two things that need the database: serving a comment's avatar (public only once approved, admin-only before) and
// the admin résumé-request delete. Real handlers and Postgres; the avatar bytes come from an in-memory bucket.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import sharp from 'sharp';
import { jar, req, skipNoDb, useCookieJar } from './helpers/db-env';

const KEY = 'uploads/avatars/0b8f7f1e-8c1d-4f6e-9a77-1f2f3a4b5c6d.png';
const idParams = (id: string) => ({ params: Promise.resolve({ id }) });

describe('comment avatars and admin résumé delete', { skip: skipNoDb }, () => {
  let prisma: NonNullable<ReturnType<typeof import('../src/lib/prisma.server')['getPrisma']>>;
  let avatar: typeof import('../src/app/api/comments/[id]/avatar/route');
  let resumeDelete: typeof import('../src/app/api/admin/resume/[id]/route');
  let session: typeof import('../src/lib/admin/session.server');
  let adminId = '';
  let image: Buffer;
  const errors = console.error;
  const env = { ...process.env };

  before(async () => {
    useCookieJar();
    Object.assign(process.env, { AWS_REGION: 'eu-west-2', AWS_S3_BUCKET_NAME: 'test-bucket', AWS_ACCESS_KEY_ID: 'AKIAFAKEFAKEFAKEFAKE', AWS_SECRET_ACCESS_KEY: 'fake' });
    console.error = () => {};
    image = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#336699' } }).png().toBuffer();
    const s3 = await import('../src/lib/s3.server');
    (s3.s3Client() as unknown as { send: (c: { input: Record<string, any> }) => Promise<unknown> }).send = async (c) => {
      if (c.input.Key !== KEY) throw Object.assign(new Error('NotFound'), { name: 'NotFound' });
      return { ContentLength: image.length, Body: { transformToWebStream: () => new Blob([new Uint8Array(image)]).stream() } };
    };
    prisma = (await import('../src/lib/prisma.server')).getPrisma()!;
    session = await import('../src/lib/admin/session.server');
    avatar = await import('../src/app/api/comments/[id]/avatar/route');
    resumeDelete = await import('../src/app/api/admin/resume/[id]/route');
    const { hashPassword } = await import('../src/lib/admin/password.server');
    await prisma.adminAuditLog.deleteMany(); await prisma.adminSession.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@av-test.invalid' } } });
    adminId = (await prisma.adminUser.create({ data: { email: 'admin@av-test.invalid', passwordHash: await hashPassword('a long test password') } })).id;
  });
  after(async () => {
    console.error = errors; Object.assign(process.env, env);
    await prisma.comment.deleteMany(); await prisma.resumeAccess.deleteMany(); await prisma.adminSession.deleteMany();
    await prisma.adminUser.deleteMany({ where: { email: { endsWith: '@av-test.invalid' } } });
    await prisma.$disconnect();
  });
  beforeEach(async () => { jar.clear(); await prisma.comment.deleteMany(); await prisma.resumeAccess.deleteMany(); });

  const comment = (status: 'PENDING' | 'APPROVED' | 'REJECTED', avatarKey: string | null = KEY) => prisma.comment.create({
    data: { submissionId: crypto.randomUUID(), fullName: 'Jane', email: 'jane@x.test', comment: 'Lovely work indeed.', consentGiven: true, consentGivenAt: new Date(), status, avatarKey },
  });
  const signIn = async () => { await session.createAdminSession(adminId, req('/login')); const s = await session.getAdminSession(); return s.ok ? s.csrfToken : ''; };
  const fetchAvatar = (id: string) => avatar.GET(req('/a', { method: 'GET' }), idParams(id));

  describe('avatar route', () => {
    test('an approved comment\'s avatar is public, cacheable and served with locked-down headers', async () => {
      const c = await comment('APPROVED');
      const res = await fetchAvatar(c.id);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('content-type'), 'image/png');
      assert.equal(res.headers.get('cache-control'), 'public, max-age=300, s-maxage=300');
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(res.headers.get('content-security-policy'), "default-src 'none'; sandbox");
      assert.equal(res.headers.get('content-length'), String(image.length));
      assert.deepEqual(Buffer.from(await res.arrayBuffer()), image);
    });
    test('a pending or rejected comment\'s avatar is hidden from the public as a plain 404', async () => {
      for (const status of ['PENDING', 'REJECTED'] as const) {
        const c = await comment(status);
        const res = await fetchAvatar(c.id);
        assert.equal(res.status, 404, status);
        assert.equal(res.headers.get('cache-control'), 'no-store');
      }
    });
    test('a signed-in admin can see a pending avatar, uncached', async () => {
      const c = await comment('PENDING');
      await signIn();
      const res = await fetchAvatar(c.id);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'private, no-store');
    });
    test('malformed ids, unknown comments, comments without an avatar and a missing object are all 404', async () => {
      await signIn();
      assert.equal((await fetchAvatar('not-an-id')).status, 404);
      assert.equal((await fetchAvatar('c' + 'x'.repeat(24))).status, 404);
      assert.equal((await fetchAvatar((await comment('APPROVED', null)).id)).status, 404);
      assert.equal((await fetchAvatar((await comment('APPROVED', 'uploads/avatars/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa.png')).id)).status, 404);
    });
  });

  describe('admin résumé delete', () => {
    const resume = () => prisma.resumeAccess.create({ data: { fullName: 'Jane', email: 'jane@x.test', emailKey: `${crypto.randomUUID()}@x.test`, company: 'Acme', events: { create: [{ type: 'REQUESTED' }] } } });
    test('needs a session and CSRF, then deletes the request with its events; a repeat is 404', async () => {
      const row = await resume();
      const call = (token?: string, id = row.id) => resumeDelete.DELETE(req('/d', { method: 'DELETE', headers: token ? { 'x-csrf-token': token } : {} }), idParams(id));
      assert.equal((await call()).status, 401);
      const csrf = await signIn();
      assert.equal((await call()).status, 403);
      assert.equal((await call(csrf)).status, 200);
      assert.equal(await prisma.resumeAccess.count(), 0);
      assert.equal(await prisma.resumeEvent.count(), 0);
      assert.equal((await call(csrf)).status, 404);
      assert.equal((await call(csrf, 'bad id')).status, 404);
    });
  });
});
