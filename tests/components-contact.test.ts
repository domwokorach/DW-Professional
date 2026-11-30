// The contact form and its file upload: validation, the happy path, direct-to-S3 uploads and the fallback, server
// errors and network failures. XHR and fetch are stubbed; the real route is tested in contact-route.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, skipMinimumLoading, stubFetch, stubXhr } from './helpers/dom';

describe('contact form', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let ContactForm: typeof import('../src/components/contact/ContactForm').default;
  let restoreTimers: () => void;
  before(async () => {
    dom = await setupDom();
    restoreTimers = skipMinimumLoading();
    ContactForm = (await import('../src/components/contact/ContactForm')).default;
  });
  after(() => { restoreTimers(); dom.close(); });
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const mount = (directUploads = false) => dom.render(e(ContactForm, { directUploads }));
  const type = (label: string | RegExp, value: string) => dom.fireEvent.change(dom.screen.getByLabelText(label), { target: { value } });
  const submit = () => dom.fireEvent.submit(document.querySelector('form')!);
  const pickProjectType = async (name = 'Consulting') => {
    dom.fireEvent.click(dom.screen.getByRole('combobox', { name: /project type/i }));
    dom.fireEvent.click(await dom.screen.findByRole('option', { name }));
  };
  const fillValid = async () => {
    type(/Full Name/, 'Jane Smith'); type(/^Email/, 'jane@acme.com'); type(/Message/, 'We would like to discuss a project with you.');
    await pickProjectType();
  };
  const attach = (file: File) => dom.fireEvent.change(document.querySelector('input[type=file]')!, { target: { files: [file] } });
  const pdf = (name = 'brief.pdf', size = 2048) => new File([new Uint8Array(size)], name, { type: 'application/pdf' });
  const sent = (call: { body: unknown }) => Object.fromEntries([...(call.body as FormData).entries()].map(([k, v]) => [k, typeof v === 'string' && v !== '[object File]' ? v : '[file]']));

  test('submitting an empty form lists every required field and focuses the first', () => {
    mount();
    submit();
    for (const message of [/full name/i, /email/i, /project type/i, /message/i]) assert.match(text(), message);
    assert.equal(document.activeElement?.id, 'contact-fullName');
    assert.equal(dom.screen.getByLabelText(/Full Name/).getAttribute('aria-invalid'), 'true');
  });
  test('a field is re-checked as it is fixed, and the message counter follows typing', () => {
    mount();
    submit();
    type(/^Email/, 'nope');
    dom.fireEvent.blur(dom.screen.getByLabelText(/^Email/));
    assert.ok(document.querySelector('#contact-email-error'));
    type(/^Email/, 'jane@acme.com');
    assert.ok(!document.querySelector('#contact-email-error'));
    type(/Message/, 'hello there world');
    assert.match(text(), /17 \/ \d+/);
  });
  test('a valid form is posted with trimmed fields, a stable submission id and an empty honeypot, then confirms', async () => {
    const xhr = stubXhr(() => ({ status: 200, response: { ok: true } }));
    mount();
    await fillValid();
    type(/Full Name/, '  Jane Smith  ');
    submit();
    await dom.waitFor(() => assert.match(text(), /Thank you!/), { timeout: 3000 });
    assert.match(text(), /Thank you!/);
    const body = sent(xhr.calls[0]);
    assert.equal(xhr.calls[0].url, '/api/contact');
    assert.equal(body.fullName, 'Jane Smith');
    assert.equal(body.projectType, 'Consulting');
    assert.equal(body.website, '');
    assert.match(String(body.submissionId), /^[0-9a-f-]{36}$/);
    assert.equal((dom.screen.getByLabelText(/Full Name/) as HTMLInputElement).value, '', 'the form is cleared');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Dismiss success message' }));
    assert.ok(!text().includes('Thank you!'));
    xhr.restore();
  });
  test('a failed send keeps the form, says so, and a retry reuses the same submission id', async () => {
    const xhr = stubXhr(() => ({ status: 502, response: { error: 'send_failed' } }));
    mount();
    await fillValid();
    submit();
    await dom.waitFor(() => assert.match(text(), /Unable to send your message right now/), { timeout: 3000 });
    assert.equal(dom.screen.getByRole('button', { name: 'Try again' }).tagName, 'BUTTON');
    assert.equal((dom.screen.getByLabelText(/Full Name/) as HTMLInputElement).value, 'Jane Smith');
    submit();
    await dom.waitFor(() => assert.equal(xhr.calls.length, 2), { timeout: 3000 });
    assert.equal(sent(xhr.calls[0]).submissionId, sent(xhr.calls[1]).submissionId);
    xhr.restore();
  });
  test('a network error is reported the same way', async () => {
    const xhr = stubXhr(() => 'network-error');
    mount();
    await fillValid();
    submit();
    await dom.waitFor(() => assert.match(text(), /Unable to send your message right now/), { timeout: 3000 });
    xhr.restore();
  });
  test('field errors from the server are shown against their fields', async () => {
    const xhr = stubXhr(() => ({ status: 400, response: { errors: { email: 'That email address looks wrong.' } } }));
    mount();
    await fillValid();
    submit();
    await dom.waitFor(() => assert.match(text(), /That email address looks wrong\./), { timeout: 3000 });
    assert.ok(!text().includes('Unable to send'));
    xhr.restore();
  });
  test('a file is shown with its size, can be removed, and is refused when the wrong type or too many', () => {
    mount();
    attach(pdf('brief.pdf', 2048));
    assert.ok(text().includes('brief.pdf') && text().includes('2 KB'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Remove brief.pdf' }));
    assert.ok(!text().includes('brief.pdf'));
    attach(new File(['x'], 'run.exe'));
    assert.ok(document.querySelector('#contact-file-error'));
    dom.fireEvent.change(document.querySelector('input[type=file]')!, { target: { files: [pdf('a.pdf'), pdf('b.pdf')] } });
    assert.match(text(), /one file at a time/i);
  });
  test('dragging over the drop area highlights it and dropping a file selects it', () => {
    mount();
    const zone = document.querySelector('.contact-upload')!;
    dom.fireEvent.dragEnter(zone);
    assert.ok(zone.className.includes('is-dragging'));
    dom.fireEvent.dragLeave(zone);
    assert.ok(!zone.className.includes('is-dragging'));
    dom.fireEvent.drop(zone, { dataTransfer: { files: [pdf('dropped.pdf')] } });
    assert.ok(text().includes('dropped.pdf'));
  });
  test('without direct uploads the file travels with the form', async () => {
    const xhr = stubXhr(() => ({ status: 200, response: { ok: true } }));
    mount(false);
    await fillValid();
    attach(pdf());
    submit();
    await dom.waitFor(() => assert.match(text(), /Thank you!/), { timeout: 3000 });
    assert.equal(sent(xhr.calls[0]).file, '[file]');
    assert.ok(text().includes('Upload complete'));
    xhr.restore();
  });
  test('with direct uploads the file goes to S3 first and the form carries only its key', async () => {
    const xhr = stubXhr((c) => (c.method === 'PUT' ? { status: 200 } : { status: 200, response: { ok: true } }));
    const f = stubFetch(() => Response.json({ uploadUrl: 'https://s3.example/put', key: 'uploads/abc.pdf', contentType: 'application/pdf' }));
    mount(true);
    await fillValid();
    attach(pdf());
    submit();
    await dom.waitFor(() => assert.match(text(), /Thank you!/), { timeout: 3000 });
    assert.equal(f.calls[0].url, '/api/upload');
    const put = xhr.calls.find((c) => c.method === 'PUT')!;
    assert.deepEqual([put.url, put.headers['Content-Type']], ['https://s3.example/put', 'application/pdf']);
    const body = sent(xhr.calls.find((c) => c.url === '/api/contact')!);
    assert.equal(body.fileKey, 'uploads/abc.pdf');
    assert.equal(body.file, undefined);
    f.restore(); xhr.restore();
  });
  test('when S3 is unavailable (503) a small file falls back to travelling with the form', async () => {
    const xhr = stubXhr(() => ({ status: 200, response: { ok: true } }));
    const f = stubFetch(() => new Response('{}', { status: 503 }));
    mount(true);
    await fillValid();
    attach(pdf());
    submit();
    await dom.waitFor(() => assert.match(text(), /Thank you!/), { timeout: 3000 });
    assert.equal(sent(xhr.calls[0]).file, '[file]');
    f.restore(); xhr.restore();
  });
  test('a failed or rejected S3 upload shows an upload error and does not send the form', async () => {
    const xhr = stubXhr(() => ({ status: 403 }));
    const f = stubFetch(() => Response.json({ uploadUrl: 'https://s3.example/put', key: 'k', contentType: 'application/pdf' }));
    mount(true);
    await fillValid();
    attach(pdf());
    submit();
    await dom.waitFor(() => assert.match(text(), /Upload failed\. Please try again\./), { timeout: 3000 });
    assert.ok(!xhr.calls.some((c) => c.url === '/api/contact'));
    f.restore(); xhr.restore();
    const down = stubFetch(() => { throw new TypeError('offline'); });
    dom.cleanup(); mount(true);
    await fillValid(); attach(pdf()); submit();
    await dom.waitFor(() => assert.match(text(), /check your connection/i), { timeout: 3000 });
    down.restore();
  });
});
