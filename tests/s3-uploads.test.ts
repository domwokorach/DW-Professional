// Direct-to-S3 uploads: the presign routes (contact attachments and comment avatars), the stored-object checks
// (existence, size, signature, a real image decode) and the helpers behind them. The bucket is an in-memory fake on
// the shared S3 client; presigning is real but offline, with throwaway credentials.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import sharp from 'sharp';

type Stored = { bytes: Buffer; length?: number };
const bucket = new Map<string, Stored>();
const sent: string[] = [];
let failWith: string | null = null;

const png = () => sharp({ create: { width: 8, height: 8, channels: 3, background: '#cc3300' } }).png().toBuffer();
const jpeg = () => sharp({ create: { width: 8, height: 8, channels: 3, background: '#cc3300' } }).jpeg().toBuffer();
const KEY = (ext = '.png') => `uploads/avatars/0b8f7f1e-8c1d-4f6e-9a77-1f2f3a4b5c6d${ext}`;
const UPLOAD_KEY = (ext = '.pdf') => `uploads/contact/0b8f7f1e-8c1d-4f6e-9a77-1f2f3a4b5c6d${ext}`;
const PDF = Buffer.from('%PDF-1.4\n% brief\n%%EOF\n');

describe('S3 uploads', () => {
  let s3: typeof import('../src/lib/s3.server');
  let avatars: typeof import('../src/lib/avatar-store.server');
  let upload: typeof import('../src/app/api/upload/route');
  let avatarUpload: typeof import('../src/app/api/comments/avatar-upload/route');
  let contact: typeof import('../src/lib/contact');
  let comments: typeof import('../src/lib/comments');
  const saved = { ...process.env };
  const errors = console.error;

  before(async () => {
    Object.assign(process.env, { AWS_REGION: 'eu-west-2', AWS_S3_BUCKET_NAME: 'test-bucket', AWS_ACCESS_KEY_ID: 'AKIAFAKEFAKEFAKEFAKE', AWS_SECRET_ACCESS_KEY: 'fake-secret', TRUST_PROXY_HEADERS: 'true' });
    s3 = await import('../src/lib/s3.server');
    avatars = await import('../src/lib/avatar-store.server');
    upload = await import('../src/app/api/upload/route');
    avatarUpload = await import('../src/app/api/comments/avatar-upload/route');
    contact = await import('../src/lib/contact');
    comments = await import('../src/lib/comments');
    console.error = () => {};
    // The in-memory bucket.
    (s3.s3Client() as unknown as { send: (c: { constructor: { name: string }; input: Record<string, any> }) => Promise<unknown> }).send = async (command) => {
      const name = command.constructor.name;
      sent.push(name);
      if (failWith) throw Object.assign(new Error(failWith), { name: failWith });
      const object = bucket.get(command.input.Key);
      if (name === 'DeleteObjectCommand') { bucket.delete(command.input.Key); return {}; }
      if (!object) throw Object.assign(new Error('NotFound'), { name: 'NotFound' });
      if (name === 'HeadObjectCommand') return { ContentLength: object.length ?? object.bytes.length };
      if (name === 'GetObjectCommand') {
        const range = /bytes=0-(\d+)/.exec(command.input.Range ?? '');
        const body = range ? object.bytes.subarray(0, Number(range[1]) + 1) : object.bytes;
        return { ContentLength: body.length, Body: { transformToByteArray: async () => new Uint8Array(body), transformToWebStream: () => new Blob([new Uint8Array(body)]).stream() } };
      }
      throw new Error(`unexpected ${name}`);
    };
  });
  after(() => { console.error = errors; for (const k of ['AWS_REGION', 'AWS_S3_BUCKET_NAME', 'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'TRUST_PROXY_HEADERS']) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; } });
  beforeEach(() => { bucket.clear(); sent.length = 0; failWith = null; });

  let ip = 0;
  const post = (handler: (r: Request) => Promise<Response>, body: unknown, headers: Record<string, string> = {}, raw?: string) =>
    handler(new Request('https://www.dominicwokorach.me/api/x', { method: 'POST', body: raw ?? JSON.stringify(body), headers: { 'content-type': 'application/json', 'x-forwarded-for': `198.51.100.${(ip++ % 200) + 1}`, 'x-real-ip': `198.51.100.${(ip % 200) + 1}`, ...headers } }));
  const withoutS3 = async <T>(fn: () => Promise<T>) => { const b = process.env.AWS_S3_BUCKET_NAME; delete process.env.AWS_S3_BUCKET_NAME; try { return await fn(); } finally { process.env.AWS_S3_BUCKET_NAME = b; } };

  describe('contact attachment presign route', () => {
    test('returns a short-lived presigned PUT for exactly that key, type and size', async () => {
      const res = await post(upload.POST, { filename: 'Brief.PDF', size: 2048 });
      assert.equal(res.status, 200);
      const body = (await res.json()) as Record<string, any>;
      assert.match(body.key, /^uploads\/contact\/[0-9a-f-]{36}\.pdf$/);
      assert.equal(body.contentType, 'application/pdf');
      assert.equal(body.expiresIn, 300);
      const url = new URL(body.uploadUrl);
      assert.equal(url.hostname, 'test-bucket.s3.eu-west-2.amazonaws.com');
      assert.equal(url.searchParams.get('X-Amz-Expires'), '300');
      assert.match(url.searchParams.get('X-Amz-SignedHeaders') ?? '', /content-length/);
      assert.match(url.searchParams.get('X-Amz-SignedHeaders') ?? '', /content-type/);
      assert.equal(sent.length, 0, 'presigning never touches the bucket');
    });
    test('is unavailable without S3, and rejects bad JSON, wrong shapes, wrong types and oversized files', async () => {
      assert.equal((await withoutS3(() => post(upload.POST, { filename: 'a.pdf', size: 1 }))).status, 503);
      assert.equal((await post(upload.POST, null, {}, '{nope')).status, 400);
      for (const body of [{}, { filename: 'a.pdf' }, { filename: 5, size: 1 }, { filename: 'a.pdf', size: 1.5 }, { filename: 'a.pdf', size: '5' }, { filename: `${'a'.repeat(300)}.pdf`, size: 1 }]) {
        assert.equal((await post(upload.POST, body)).status, 400, JSON.stringify(body));
      }
      for (const body of [{ filename: 'run.exe', size: 10 }, { filename: 'big.pdf', size: contact.MAX_UPLOAD_BYTES + 1 }, { filename: 'empty.pdf', size: 0 }]) {
        const res = await post(upload.POST, body);
        assert.equal(res.status, 400, JSON.stringify(body));
        assert.ok(((await res.json()) as Record<string, any>).errors.file);
      }
    });
    test('is rate limited per address', async () => {
      const headers = { 'x-forwarded-for': '203.0.113.200' };
      for (let i = 0; i < 10; i++) assert.equal((await post(upload.POST, { filename: 'a.pdf', size: 1 }, headers)).status, 200);
      assert.equal((await post(upload.POST, { filename: 'a.pdf', size: 1 }, headers)).status, 429);
    });
  });

  describe('avatar presign route', () => {
    test('issues a presigned PUT under the private avatars prefix', async () => {
      const res = await post(avatarUpload.POST, { filename: 'me.PNG', size: 4096 });
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'no-store');
      const body = (await res.json()) as Record<string, any>;
      assert.match(body.key, /^uploads\/avatars\/[0-9a-f-]{36}\.png$/);
      assert.equal(body.contentType, 'image/png');
      assert.ok(avatars.isAvatarKey(body.key));
    });
    test('is unavailable without S3 and refuses malformed requests, other file types and oversized images', async () => {
      assert.equal((await withoutS3(() => post(avatarUpload.POST, { filename: 'a.png', size: 1 }))).status, 503);
      assert.equal((await post(avatarUpload.POST, null, {}, '{nope')).status, 400);
      assert.equal((await post(avatarUpload.POST, { filename: 'a.png', size: 1.5 })).status, 400);
      for (const body of [{ filename: 'cv.pdf', size: 10 }, { filename: 'big.png', size: comments.AVATAR_MAX_BYTES + 1 }]) {
        const res = await post(avatarUpload.POST, body);
        assert.equal(res.status, 400);
        assert.ok(((await res.json()) as Record<string, any>).errors.avatar);
      }
    });
    test('is rate limited per address', async () => {
      const headers = { 'x-real-ip': '203.0.113.201', 'x-forwarded-for': '203.0.113.201' };
      for (let i = 0; i < 10; i++) assert.equal((await post(avatarUpload.POST, { filename: 'a.png', size: 1 }, headers)).status, 200);
      assert.equal((await post(avatarUpload.POST, { filename: 'a.png', size: 1 }, headers)).status, 429);
    });
  });

  describe('checking a stored avatar', () => {
    test('a real PNG, JPEG and WebP-signed image pass; the key format is strict', async () => {
      bucket.set(KEY('.png'), { bytes: await png() });
      bucket.set(KEY('.jpg'), { bytes: await jpeg() });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'ok');
      assert.equal(await avatars.checkAvatar(KEY('.jpg')), 'ok');
      assert.equal(await avatars.verifyAvatar(KEY('.png')), true);
      for (const bad of ['uploads/avatars/x.png', 'uploads/avatars/../../etc.png', `${KEY('.png')}/x`, KEY('.gif'), 'other/0b8f7f1e-8c1d-4f6e-9a77-1f2f3a4b5c6d.png']) {
        assert.equal(avatars.isAvatarKey(bad), false, bad);
        assert.equal(await avatars.checkAvatar(bad), 'invalid');
      }
    });
    test('missing, empty, oversized, wrong-signature, disguised and wrong-format objects are refused', async () => {
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid', 'does not exist');
      bucket.set(KEY('.png'), { bytes: Buffer.alloc(0) });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid', 'empty');
      bucket.set(KEY('.png'), { bytes: await png(), length: comments.AVATAR_MAX_BYTES + 1 });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'too_large', 'header says too big');
      bucket.set(KEY('.png'), { bytes: Buffer.alloc(comments.AVATAR_MAX_BYTES + 10, 1), length: 100 });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'too_large', 'body is too big');
      bucket.set(KEY('.png'), { bytes: Buffer.from('<html>not an image</html>') });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid', 'wrong signature');
      const good = await png();
      bucket.set(KEY('.png'), { bytes: Buffer.concat([good.subarray(0, 40), Buffer.alloc(20, 7)]) });
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid', 'right signature, corrupt image');
      bucket.set(KEY('.jpg'), { bytes: good });
      assert.equal(await avatars.checkAvatar(KEY('.jpg')), 'invalid', 'PNG data named .jpg');
    });
    test('a storage error is reported as invalid, never thrown', async () => {
      failWith = 'AccessDenied';
      assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid');
    });
    test('without S3 nothing is enabled or readable', async () => {
      await withoutS3(async () => {
        assert.equal(avatars.avatarsEnabled(), false);
        assert.equal(await avatars.checkAvatar(KEY('.png')), 'invalid');
        assert.equal(await avatars.readAvatar(KEY('.png')), null);
        await assert.rejects(avatars.presignAvatarUpload('a.png', 1), /not configured/);
        await avatars.deleteAvatar(KEY('.png'));
      });
      assert.equal(sent.length, 0);
    });
  });

  describe('reading and deleting avatars', () => {
    test('readAvatar streams the bytes with the right content type and size, and is null for unknown or invalid keys', async () => {
      const bytes = await png();
      bucket.set(KEY('.png'), { bytes });
      const avatar = (await avatars.readAvatar(KEY('.png')))!;
      assert.equal(avatar.contentType, 'image/png');
      assert.equal(avatar.size, bytes.length);
      assert.deepEqual(Buffer.from(await new Response(avatar.body).arrayBuffer()), bytes);
      assert.equal(await avatars.readAvatar(KEY('.webp')), null);
      assert.equal(await avatars.readAvatar('uploads/avatars/bad.png'), null);
    });
    test('deleteAvatar removes only well-formed avatar keys and swallows storage errors', async () => {
      bucket.set(KEY('.png'), { bytes: await png() });
      await avatars.deleteAvatar('uploads/not-an-avatar.png');
      assert.ok(bucket.has(KEY('.png')) && sent.length === 0);
      await avatars.deleteAvatar(KEY('.png'));
      assert.ok(!bucket.has(KEY('.png')));
      failWith = 'InternalError';
      await avatars.deleteAvatar(KEY('.png'));
    });
  });

  describe('contact attachment helpers', () => {
    test('verifyUpload accepts a real file and returns its size', async () => {
      bucket.set(UPLOAD_KEY('.pdf'), { bytes: PDF });
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), PDF.length);
    });
    test('verifyUpload refuses missing, empty, oversized, mislabelled and foreign keys, and storage errors', async () => {
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), null);
      bucket.set(UPLOAD_KEY('.pdf'), { bytes: Buffer.alloc(0) });
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), null);
      bucket.set(UPLOAD_KEY('.pdf'), { bytes: PDF, length: contact.MAX_UPLOAD_BYTES + 1 });
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), null);
      bucket.set(UPLOAD_KEY('.pdf'), { bytes: Buffer.from('<html>fake</html>') });
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), null);
      assert.equal(await s3.verifyUpload('uploads/contact/../secret.pdf'), null);
      failWith = 'AccessDenied';
      assert.equal(await s3.verifyUpload(UPLOAD_KEY('.pdf')), null);
    });
    test('presignDownload saves under the sanitised original name, and isUploadKey is strict', async () => {
      const url = new URL(await s3.presignDownload(UPLOAD_KEY('.pdf'), 'My "CV".pdf'));
      assert.equal(url.searchParams.get('response-content-disposition'), 'attachment; filename="My CV.pdf"');
      assert.equal(url.searchParams.get('X-Amz-Expires'), String(7 * 24 * 60 * 60));
      assert.ok(s3.isUploadKey(UPLOAD_KEY('.pdf')) && !s3.isUploadKey('uploads/contact/a.pdf') && !s3.isUploadKey(`${UPLOAD_KEY('.pdf')}.exe`));
    });
    test('deleteUpload removes only keys this app generated', async () => {
      bucket.set(UPLOAD_KEY('.pdf'), { bytes: PDF });
      await s3.deleteUpload('uploads/contact/someone-elses-file.pdf');
      assert.ok(bucket.has(UPLOAD_KEY('.pdf')));
      await s3.deleteUpload(UPLOAD_KEY('.pdf'));
      assert.ok(!bucket.has(UPLOAD_KEY('.pdf')));
    });
  });
});
