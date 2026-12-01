// src/lib/certifications.server.ts: the bundled manifest wins; otherwise certificates are discovered in S3 with
// presigned links, and every failure degrades to an empty list with a safe message.
import assert from 'node:assert/strict';
import { afterEach, before, beforeEach, describe, mock, test } from 'node:test';

type Item = Record<string, unknown>;
const manifest: Item[] = [];

describe('certifications.server', () => {
  let getCertifications: typeof import('../src/lib/certifications.server').getCertifications;
  let sent: string[] = [];
  let heads: Record<string, Record<string, string> | Error> = {};
  let objects: Array<{ Key: string; LastModified?: Date }> = [];
  let client: { send: (command: { constructor: { name: string }; input: Record<string, string> }) => Promise<unknown> } | null = null;
  const env = { bucket: process.env.CERTIFICATIONS_S3_BUCKET };
  const warn = mock.method(console, 'warn', () => {});
  const error = mock.method(console, 'error', () => {});

  before(async () => {
    const m = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);
    m('server-only', {});
    m('next/cache', { unstable_cache: (fn: unknown) => fn });
    m('@aws-sdk/s3-request-presigner', { getSignedUrl: async (_c: unknown, command: { input: { Key: string } }) => `https://signed.example/${encodeURIComponent(command.input.Key)}` });
    m('../src/lib/s3.server', { s3Client: () => client });
    m('../src/data/certifications.generated.json', { default: manifest });
    ({ getCertifications } = await import('../src/lib/certifications.server'));
  });

  beforeEach(() => {
    manifest.length = 0;
    sent = [];
    heads = {};
    objects = [];
    process.env.CERTIFICATIONS_S3_BUCKET = 'certs';
    client = {
      async send(command) {
        const name = command.constructor.name;
        sent.push(name);
        if (name === 'ListObjectsV2Command') return { Contents: objects, IsTruncated: false };
        const head = heads[command.input.Key] ?? {};
        if (head instanceof Error) throw head;
        return { Metadata: head };
      },
    };
    warn.mock.resetCalls();
    error.mock.resetCalls();
  });
  afterEach(() => { process.env.CERTIFICATIONS_S3_BUCKET = env.bucket; });

  test('the bundled manifest is used when present: de-duplicated, newest first, numbered, never touching S3', async () => {
    manifest.push(
      { id: 'a', name: 'Beta', objectKey: 'b.pdf', url: '/c/b.webp', issuedAt: '2025-01-01' },
      { id: 'b', name: 'Alpha', objectKey: 'a.pdf', url: '/c/a.webp', issuedAt: '2025-01-01' },
      { id: 'c', name: 'Newest', objectKey: 'n.pdf', url: '/c/n.webp', issuedAt: '2026-05-05' },
      { id: 'a', name: 'Duplicate id', objectKey: 'd.pdf', url: '/c/d.webp' },
      { id: '', name: 'No id', objectKey: 'x.pdf', url: '/c/x.webp' },
      { id: 'e', name: 'No url', objectKey: 'y.pdf', url: '' },
      { id: 'f', name: 'Undated', objectKey: 'u.pdf', url: '/c/u.webp' },
    );
    const { certifications, error: err } = await getCertifications();
    assert.equal(err, undefined);
    assert.deepEqual(certifications.map((c) => c.name), ['Newest', 'Alpha', 'Beta', 'Undated']);
    assert.deepEqual(certifications.map((c) => c.number), ['01', '02', '03', '04']);
    assert.ok(certifications.every((c) => c.fileType === 'image'));
    assert.deepEqual(sent, []);
  });

  test('without a manifest, certificates come from S3 with presigned links and object metadata', async () => {
    objects = [
      { Key: 'old.pdf', LastModified: new Date('2024-01-01') },
      { Key: 'new.pdf', LastModified: new Date('2026-01-01') },
      { Key: 'notes.txt', LastModified: new Date('2026-02-01') },
    ];
    heads['new.pdf'] = { issuer: 'Acme' };
    heads['old.pdf'] = new Error('forbidden');
    const { certifications, error: err } = await getCertifications();
    assert.equal(err, undefined);
    assert.equal(certifications.length, 2, 'unsupported file types are dropped');
    assert.ok(certifications[0].url.startsWith('https://signed.example/'));
    assert.match(String(certifications[0].url), /new\.pdf/, 'newest object first');
    assert.equal(warn.mock.callCount(), 1, 'a failed HEAD only warns');
    assert.match(String(warn.mock.calls[0].arguments[1]), /old\.pdf/);
  });

  test('objects modified at the same moment are ordered by key', async () => {
    const when = new Date('2026-01-01');
    objects = [{ Key: 'b.pdf', LastModified: when }, { Key: 'a.pdf', LastModified: when }, { Key: 'c.pdf' }];
    const { certifications } = await getCertifications();
    assert.match(certifications[0].url, /a\.pdf/);
    assert.match(certifications[1].url, /b\.pdf/);
  });

  test('missing configuration degrades quietly to an empty list', async () => {
    delete process.env.CERTIFICATIONS_S3_BUCKET;
    const noBucket = await getCertifications();
    assert.deepEqual(noBucket, { certifications: [], error: 'Certificates are temporarily unavailable.' });

    process.env.CERTIFICATIONS_S3_BUCKET = 'certs';
    client = null;
    const noClient = await getCertifications();
    assert.deepEqual(noClient.certifications, []);
    assert.equal(error.mock.callCount(), 0, 'expected misconfiguration is not logged as an error');
  });

  test('credential errors are quiet, any other failure is logged by name only', async () => {
    client = { send: async () => { throw Object.assign(new Error('secret detail'), { name: 'InvalidAccessKeyId' }); } };
    assert.deepEqual((await getCertifications()).certifications, []);
    assert.equal(error.mock.callCount(), 0);

    client = { send: async () => { throw Object.assign(new Error('secret detail'), { name: 'SlowDown' }); } };
    const result = await getCertifications();
    assert.equal(result.error, 'Certificates are temporarily unavailable.');
    assert.equal(error.mock.callCount(), 1);
    assert.ok(!JSON.stringify(error.mock.calls[0].arguments).includes('secret detail'), 'the error message is not logged');
  });
});
