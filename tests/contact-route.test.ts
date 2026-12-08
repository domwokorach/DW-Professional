// The contact form route: validation, spam checks, attachments, the email hand-off and its failure modes.
// Email goes to a fake provider; no database is configured here, which the route supports (the enquiry is still emailed).
import assert from 'node:assert/strict';
import { before, beforeEach, describe, test } from 'node:test';
import { outbox, resend, useFakeResend } from './helpers/db-env';

const PDF = Buffer.from('%PDF-1.4\n% brief\n%%EOF\n');
const valid = { fullName: 'Jane Smith', email: 'jane@acme.com', mobileNumber: '07700 900123', company: 'Acme', projectType: 'Consulting', message: 'We would like to discuss a project with you.' };
let ipCounter = 0;

describe('contact route', () => {
  let route: typeof import('../src/app/api/contact/route');

  before(async () => {
    delete process.env.DATABASE_URL; delete process.env.PORTFOLIO_DATABASE_URL;
    delete process.env.AWS_REGION;
    process.env.CONTACT_TO_EMAIL = 'me@example.com';
    useFakeResend();
    route = await import('../src/app/api/contact/route');
  });
  beforeEach(() => { outbox.length = 0; resend.fail = false; process.env.CONTACT_TO_EMAIL = 'me@example.com'; });

  const send = (fields: Record<string, string> = valid, file?: { name: string; data: Buffer }, headers: Record<string, string> = {}) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) form.append(k, v);
    if (file) form.append('file', new File([new Uint8Array(file.data)], file.name));
    return route.POST(new Request('https://www.dominicwokorach.me/api/contact', { method: 'POST', body: form, headers: { 'x-forwarded-for': `192.0.2.${(ipCounter++ % 250) + 1}`, ...headers } }));
  };

  test('a valid enquiry is emailed to the owner with the visitor as reply-to', async () => {
    const res = await send();
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(outbox.length, 1);
    assert.deepEqual(outbox[0].to, ['me@example.com']);
    assert.equal(outbox[0].replyTo, 'jane@acme.com');
    assert.match(outbox[0].subject, /^New enquiry: Consulting — Jane Smith$/);
    assert.match(outbox[0].options.idempotencyKey, /^contact-/);
  });
  test('line breaks in a name cannot inject email headers into the subject', async () => {
    await send({ ...valid, fullName: 'Jane\r\nBcc: x@evil.example' });
    assert.ok(outbox[0] ? !/[\r\n]/.test(outbox[0].subject) : true);
  });
  test('an attached PDF is sent as a base64 attachment', async () => {
    assert.equal((await send(valid, { name: 'brief.pdf', data: PDF })).status, 200);
    assert.equal(outbox[0].attachments[0].filename, 'brief.pdf');
    assert.deepEqual(Buffer.from(outbox[0].attachments[0].content, 'base64'), PDF);
  });
  test('field errors, a wrong file type and a file whose content does not match its name are refused', async () => {
    const bad = await send({ ...valid, email: 'nope', projectType: 'Nothing', message: 'x' });
    assert.equal(bad.status, 400);
    const errors = ((await bad.json()) as { errors: Record<string, string> }).errors;
    for (const k of ['email', 'projectType', 'message']) assert.ok(errors[k], k);
    assert.ok(((await (await send(valid, { name: 'a.exe', data: PDF })).json()) as any).errors.file);
    assert.ok(((await (await send(valid, { name: 'a.pdf', data: Buffer.from('<html></html>') })).json()) as any).errors.file);
    assert.equal(outbox.length, 0);
  });
  test('a forged or unverifiable uploaded-file key is rejected', async () => {
    const res = await send({ ...valid, fileKey: 'uploads/not-ours.pdf', fileName: 'x.pdf' });
    assert.equal(res.status, 400);
    assert.ok(((await res.json()) as any).errors.file);
  });
  test('honeypot, wrong content type, malformed and oversized requests are rejected', async () => {
    assert.equal((await send({ ...valid, website: 'http://spam.example' })).status, 400);
    assert.equal((await route.POST(new Request('https://x.test/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }))).status, 400);
    assert.equal((await route.POST(new Request('https://x.test/api/contact', { method: 'POST', headers: { 'content-type': 'multipart/form-data; boundary=zz' }, body: 'garbage' }))).status, 400);
    assert.equal((await send(valid, undefined, { 'content-length': String(20 * 1024 * 1024) })).status, 413);
  });
  test('the provider rejecting or throwing is a 502, and missing configuration is a 503', async () => {
    resend.fail = true;
    assert.equal((await send()).status, 502);
    resend.fail = false;
    delete process.env.CONTACT_TO_EMAIL;
    assert.equal((await send()).status, 503);
  });
  test('a company picked from the suggestions is accepted, and an unknown number never blocks the enquiry', async () => {
    const res = await send({ ...valid, company: 'Acme Ltd', companyNumber: '00445790' });
    assert.equal(res.status, 200);
    assert.equal(outbox.length, 1);
    assert.equal((await send({ ...valid, company: '', companyNumber: '00445790' })).status, 200, 'a number with no company name is ignored');
    assert.equal((await send({ ...valid, company: 'Acme', companyNumber: 'not a number' })).status, 200);
  });
  test('the form\'s own submission id keys the email, and a malformed one is replaced', async () => {
    const id = '0f8fad5b-d9cb-469f-a165-70867728950e';
    await send({ ...valid, submissionId: id });
    assert.equal(outbox[0].options.idempotencyKey, `contact-${id}`);
    await send({ ...valid, submissionId: 'not-a-uuid' });
    assert.match(outbox[1].options.idempotencyKey, /^contact-[0-9a-f-]{36}$/);
    assert.notEqual(outbox[1].options.idempotencyKey, 'contact-not-a-uuid');
  });
  test('more than five requests from one address in ten minutes are rate limited', async () => {
    const headers = { 'x-forwarded-for': '198.18.0.1' };
    for (let i = 0; i < 5; i++) assert.equal((await send(valid, undefined, headers)).status, 200);
    assert.equal((await send(valid, undefined, headers)).status, 429);
  });
});
