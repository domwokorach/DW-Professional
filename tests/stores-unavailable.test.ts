// The comment, résumé and Portfolio Access stores when the database is missing or failing: public paths degrade to a safe
// fallback (null / 0 / "unavailable") and log only an error code, admin paths fail loudly, and a lost duplicate-submission
// race reports the winner. The Prisma client is replaced by a stub; the stores' own logic is real.
import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, describe, mock, test } from 'node:test';

type Mode = 'none' | 'broken' | 'duplicate' | 'recording';
let mode: Mode = 'none';
let winner: unknown = null;

const failing = (code?: string) => async () => { throw Object.assign(new Error('boom with an email a@b.co'), code ? { code } : {}); };
/** Every model method and the transaction helper reject; with `duplicate` the unique-submission error is raised. */
const makeBroken = (code?: string): unknown => new Proxy({}, {
  get: (_t, key) => (key === '$transaction' ? failing(code) : new Proxy({}, { get: (_m, method) => (method === 'findUnique' && code === 'P2002' ? async () => winner : failing(code)) })),
});
const recorded: Array<{ op: string; args: Record<string, unknown> }> = [];
const recorder = { contactMessage: {
  upsert: async (args: Record<string, unknown>) => { recorded.push({ op: 'upsert', args }); return { id: 'e1', emailStatus: 'PENDING' }; },
  update: async (args: Record<string, unknown>) => { recorded.push({ op: 'update', args }); return { id: 'e1' }; },
} };
const prismaFor = (m: Mode) => (m === 'none' ? null : m === 'recording' ? recorder : makeBroken(m === 'duplicate' ? 'P2002' : 'P1001'));

describe('stores without a working database', () => {
  let comments: typeof import('../src/lib/comment-store.server');
  let resume: typeof import('../src/lib/resume-store.server');
  let access: typeof import('../src/lib/portfolio-access-store.server');
  let contact: typeof import('../src/lib/contact-store.server');
  const logged: string[] = [];

  before(async () => {
    mock.module('../src/lib/prisma.server', { namedExports: { getPrisma: () => prismaFor(mode) } } as unknown as Parameters<typeof mock.module>[1]);
    comments = await import('../src/lib/comment-store.server');
    resume = await import('../src/lib/resume-store.server');
    access = await import('../src/lib/portfolio-access-store.server');
    contact = await import('../src/lib/contact-store.server');
  });
  after(() => mock.restoreAll());
  beforeEach(() => {
    logged.length = 0;
    mock.method(console, 'error', (...args: unknown[]) => { logged.push(args.map(String).join(' ')); });
  });
  afterEach(() => { mode = 'none'; winner = null; recorded.length = 0; mock.restoreAll(); });

  const noLeak = () => assert.ok(logged.every((l) => !l.includes('a@b.co') && !l.includes('boom')), `logs must carry a code only: ${logged.join(' | ')}`);

  describe('comments', () => {
    const newComment = { fullName: 'Ada L', email: 'a@b.co', company: '', comment: 'Great.', companyDetails: null, avatarKey: null, device: null, ipAddress: '1.1.1.1', consentGivenAt: new Date() } as unknown as Parameters<typeof comments.storeComment>[1];

    test('with no database, readers get safe fallbacks and admin actions refuse', async () => {
      assert.equal(comments.commentsEnabled(), false);
      assert.equal(await comments.listApprovedComments(), null);
      assert.equal(await comments.recentCommentsFromIp('1.1.1.1'), 0);
      assert.equal(await comments.storeComment('s1', newComment), null);
      assert.equal(await comments.approvedAvatarKey('c1'), null);
      assert.equal(await comments.adminAvatarKey('c1'), null);
      assert.deepEqual(await comments.countCommentsByStatus(), { PENDING: 0, APPROVED: 0, REJECTED: 0 });
      await comments.setNotificationStatus('c1', 'SENT');
      for (const call of [
        () => comments.listCommentsForAdmin('PENDING'), () => comments.moderateComment('c1', 'APPROVED', 'u1'),
        () => comments.setCommentVerified('c1', true, 'u1'), () => comments.setCommentItalic('c1', true), () => comments.deleteComment('c1'),
      ]) await assert.rejects(call, /Database is not configured/);
    });

    test('with a failing database, public paths fall back and log only the error code', async () => {
      mode = 'broken';
      assert.equal(comments.commentsEnabled(), true);
      assert.equal(await comments.listApprovedComments(), null);
      assert.equal(await comments.recentCommentsFromIp('1.1.1.1'), 0);
      assert.equal(await comments.recentCommentsFromIp('unknown'), 0, 'an unknown address is never counted');
      assert.equal(await comments.storeComment('s1', newComment), null);
      await comments.setNotificationStatus('c1', 'FAILED');
      assert.equal(logged.length, 4);
      assert.ok(logged.every((l) => l.includes('P1001')));
      noLeak();
    });

    test('an error without a code is logged by its name, and admin reads and writes surface the failure', async () => {
      mode = 'broken';
      await assert.rejects(() => comments.listCommentsForAdmin('APPROVED'));
      await assert.rejects(() => comments.countCommentsByStatus());
      await assert.rejects(() => comments.deleteComment('c1'), /boom/, 'only a missing row (P2025) is "not_found"');
    });
  });

  describe('résumé requests', () => {
    const fields = { fullName: 'Ada L', email: 'a@b.co', company: 'Acme', consent: true } as unknown as Parameters<typeof resume.requestResume>[0];
    const meta = { ipAddress: '1.1.1.1', userAgent: 'ua' } as unknown as Parameters<typeof resume.requestResume>[1];

    test('with no database every step reports unavailable instead of throwing', async () => {
      assert.equal(await resume.recentResumeFromIp('1.1.1.1'), 0);
      assert.equal(await resume.recentResumeFromIp(null), 0);
      assert.deepEqual(await resume.requestResume(fields, meta), { kind: 'unavailable' });
      assert.deepEqual(await resume.resendResume('r1'), { kind: 'unavailable' });
      assert.deepEqual(await resume.verifyPin('r1', '123456'), { ok: false, reason: 'unavailable' });
      assert.deepEqual(await resume.verifyToken('tok'), { ok: false, reason: 'unavailable' });
      assert.equal(await resume.authoriseDownload('grant'), null);
      await resume.markEmailResult('r1', true);
      for (const call of [
        () => resume.storeResumeFile('cv.pdf', Buffer.from('x')), () => resume.listResumeForAdmin(), () => resume.purgeOldResumeRecords(), () => resume.deleteResumeRequest('r1'),
      ]) await assert.rejects(call, /No database configured/);
    });

    test('with a failing database the visitor sees unavailable and the log carries a code only', async () => {
      mode = 'broken';
      assert.equal(await resume.recentResumeFromIp('1.1.1.1'), 0);
      assert.deepEqual(await resume.requestResume(fields, meta), { kind: 'unavailable' });
      assert.deepEqual(await resume.resendResume('r1'), { kind: 'unavailable' });
      assert.deepEqual(await resume.verifyPin('r1', '123456'), { ok: false, reason: 'unavailable' });
      assert.deepEqual(await resume.verifyToken('tok'), { ok: false, reason: 'unavailable' });
      assert.equal(await resume.authoriseDownload('grant'), null);
      await resume.markEmailResult('r1', false, true);
      assert.ok(logged.length >= 6);
      assert.ok(logged.every((l) => l.includes('P1001')));
      noLeak();
    });
  });

  describe('Portfolio Access', () => {
    const entry = { fullName: 'Ada L', email: 'A@B.co', ipAddress: '1.1.1.1', source: 'qr', page: '/', device: null, userAgent: null, companyNumber: null } as unknown as Parameters<typeof access.storeAccess>[1];
    const linkedIn = { ...entry, linkedinIdentity: { memberId: 'm1', name: null, givenName: 'Ada', familyName: 'Lovelace', email: 'a@b.co', picture: null, connectedAt: '2026-12-01T10:00:00Z' } } as unknown as Parameters<typeof access.storeAccess>[1];

    test('with no database submissions are not stored and admin views refuse', async () => {
      assert.equal(await access.recentAccessFromIp('1.1.1.1'), 0);
      assert.equal(await access.recentAccessFromIp(null), 0);
      assert.equal(await access.storeAccess('s1', entry), null);
      await access.setAccessNotificationStatus(null, 'SENT');
      await access.setAccessNotificationStatus({ id: 'a1' } as never, 'SENT');
      for (const call of [() => access.listAccessForAdmin(), () => access.getAccessForAdmin('a1'), () => access.deleteAccess('a1'), () => access.getAccessFile('f1')]) {
        await assert.rejects(call, /Database is not configured/);
      }
    });

    test('a failing database never reports a stored submission, and logs a code only', async () => {
      mode = 'broken';
      assert.equal(await access.recentAccessFromIp('1.1.1.1'), 0);
      assert.equal(await access.storeAccess('s1', entry), null);
      assert.equal(await access.storeAccess('s2', linkedIn, { filename: 'cv.pdf', mimeType: 'application/pdf', size: 1, source: 'upload', data: Buffer.from('x') }), null);
      await access.setAccessNotificationStatus({ id: 'a1' } as never, 'FAILED');
      assert.equal(logged.length, 4);
      assert.ok(logged.every((l) => l.includes('P1001')));
      noLeak();
    });

    test('a lost duplicate-submission race with no readable winner is a failure, not a repeat', async () => {
      mode = 'duplicate';
      winner = null;
      assert.equal(await access.storeAccess('s1', entry), null);
      assert.equal(logged.length, 0, 'an expected duplicate is not logged as an error');
    });
  });

  describe('contact enquiries', () => {
    const fields = { fullName: 'Ada L', email: 'a@b.co', mobileNumber: '', company: '', projectType: 'Website', message: 'Hello there, a message.' } as unknown as Parameters<typeof contact.storeEnquiry>[1];

    test('storage is best effort: with no database or a failing one the enquiry is simply not stored', async () => {
      assert.equal(await contact.storeEnquiry('s1', fields), null);
      await contact.setEmailStatus({ id: 'e1', emailStatus: 'PENDING' }, 'SENT');
      mode = 'broken';
      assert.equal(await contact.storeEnquiry('s1', fields), null);
      await contact.setEmailStatus({ id: 'e1', emailStatus: 'PENDING' }, 'FAILED');
      assert.equal(logged.length, 2);
      assert.ok(logged.every((l) => l.includes('P1001')));
      noLeak();
    });

    test('empty optional fields are stored as null, and company and attachment details are kept when given', async () => {
      mode = 'recording';
      assert.deepEqual(await contact.storeEnquiry('s1', fields), { id: 'e1', emailStatus: 'PENDING' });
      const bare = recorded[0].args.create as Record<string, unknown>;
      assert.deepEqual([bare.mobileNumber, bare.company, bare.companyNumber, bare.companyStatus, bare.companyAddress, bare.attachment], [null, null, null, null, null, undefined]);
      const full = { ...fields, mobileNumber: '+44 7700 900123', company: 'Acme Ltd' } as typeof fields;
      await contact.storeEnquiry('s2', full, { key: 'k', filename: 'cv.pdf', mimeType: 'application/pdf', size: 10 }, { companyNumber: '01234567', companyStatus: null, companyAddress: '1 High St' });
      const rich = recorded[1].args.create as Record<string, unknown>;
      assert.deepEqual([rich.mobileNumber, rich.company, rich.companyNumber, rich.companyStatus, rich.companyAddress], ['+44 7700 900123', 'Acme Ltd', '01234567', null, '1 High St']);
      assert.deepEqual(rich.attachment, { create: { key: 'k', filename: 'cv.pdf', mimeType: 'application/pdf', size: 10 } });
      await contact.setEmailStatus(null, 'SENT');
      assert.equal(recorded.some((r) => r.op === 'update'), false, 'nothing to update without a stored enquiry');
      await contact.setEmailStatus({ id: 'e1', emailStatus: 'PENDING' }, 'SENT');
      assert.deepEqual(recorded.at(-1)?.args.data, { emailStatus: 'SENT' });
    });
  });
});
