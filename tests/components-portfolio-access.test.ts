// The Portfolio Access page: validation, submit outcomes, website import, and the LinkedIn connect round trip
// (draft kept in sessionStorage, status messages, connected and disconnected states). The API is stubbed with fetch.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type Reply = Response | undefined;
type Calls = Array<{ url: string; init?: RequestInit }>;
const preview = { url: 'https://acme.com/', host: 'acme.com', name: 'Acme Careers', description: 'Join us.' };

describe('PortfolioAccessView', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let View: typeof import('../src/views/portfolio-access/PortfolioAccessView').default;
  before(async () => {
    dom = await setupDom();
    View = (await import('../src/views/portfolio-access/PortfolioAccessView')).default;
  });
  after(() => dom.close());
  afterEach(() => {
    dom.cleanup(); dom.nav.assigned.length = 0; window.sessionStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  const text = () => document.body.textContent ?? '';
  const meNone = () => Response.json({ enabled: false, connection: null });
  const api = (handler: (url: string, init?: RequestInit) => Reply = () => undefined) =>
    stubFetch((url, init) => handler(url, init) ?? (url === '/api/auth/linkedin/me' ? meNone() : Response.json({ ok: true })));
  const mount = () => dom.render(e(View));
  const type = (id: string, value: string) => dom.fireEvent.change(document.getElementById(id)!, { target: { value } });
  const fillValid = () => { type('pa-fullName', 'Grace Hopper'); type('pa-email', 'grace@navy.mil'); type('pa-mobile', '+44 7700 900123'); };
  const submit = () => dom.fireEvent.submit(document.querySelector('form.pa-form')!);
  const submitted = (f: { calls: Calls }) => f.calls.filter((c) => c.url === '/api/portfolio-access');
  const posted = (call: { init?: RequestInit }) => Object.fromEntries([...(call.init!.body as FormData).entries()].map(([k, v]) => [k, String(v)]));
  const settle = () => new Promise((r) => setTimeout(r, 20));

  describe('submitting', () => {
    test('shows the form, and an empty submit lists the required fields and focuses the first', async () => {
      const f = api();
      mount();
      await settle();
      assert.ok(dom.screen.getByRole('heading', { name: 'Portfolio Access' }));
      submit();
      for (const id of ['pa-fullName-error', 'pa-email-error', 'pa-mobile-error']) assert.ok(document.getElementById(id), id);
      assert.equal(document.activeElement?.id, 'pa-fullName');
      assert.equal(submitted(f).length, 0);
      type('pa-email', 'nope');
      dom.fireEvent.blur(document.getElementById('pa-email')!);
      assert.ok(document.getElementById('pa-email-error'));
      f.restore();
    });
    test('optional links are validated when filled (LinkedIn must be a profile)', () => {
      const f = api();
      mount();
      fillValid();
      type('pa-linkedin', 'https://example.com/someone');
      submit();
      assert.ok(document.getElementById('pa-linkedin-error'));
      assert.equal(document.activeElement?.id, 'pa-linkedin');
      f.restore();
    });
    test('a valid submit posts multipart details with an empty honeypot, then shows the confirmation and moves focus to it', async () => {
      const f = api((url) => (url === '/api/portfolio-access' ? Response.json({ ok: true, attachment: null, linkedinConnected: false }) : undefined));
      mount();
      fillValid();
      type('pa-company', 'Navy');
      submit();
      await dom.waitFor(() => assert.ok(dom.screen.getByRole('heading', { name: 'Thank you!' })), { timeout: 3000 });
      const body = posted(submitted(f)[0]);
      assert.deepEqual([body.fullName, body.email, body.mobile, body.company, body.website], ['Grace Hopper', 'grace@navy.mil', '+44 7700 900123', 'Navy', '']);
      assert.match(body.submissionId, /^[0-9a-f-]{36}$/);
      assert.equal(submitted(f)[0].init?.method, 'POST');
      assert.ok(text().includes('Your details have been submitted successfully.'));
      await dom.waitFor(() => assert.equal(document.activeElement?.tagName, 'H1'));
      f.restore();
    });
    test('the confirmation mentions a saved file and a linked LinkedIn account when the server says so', async () => {
      const f = api((url) => (url === '/api/portfolio-access' ? Response.json({ ok: true, attachment: { filename: 'cv.pdf', size: 10 }, linkedinConnected: true }) : undefined));
      mount();
      fillValid(); submit();
      await dom.waitFor(() => assert.ok(text().includes('cv.pdf')), { timeout: 3000 });
      assert.ok(text().includes('Your LinkedIn account is linked to your request.'));
      f.restore();
    });
    test('server field errors are shown and focused; 429, 5xx, other failures and network errors have their own messages', async () => {
      let reply: () => Response = () => Response.json({ errors: { email: 'That email is not accepted.' } }, { status: 400 });
      const f = api((url) => (url === '/api/portfolio-access' ? reply() : undefined));
      mount(); fillValid(); submit();
      await dom.waitFor(() => assert.equal(document.getElementById('pa-email-error')?.textContent, '!That email is not accepted.'));
      assert.equal(document.activeElement?.id, 'pa-email');
      const alert = () => document.querySelector('.pa-form-error')?.textContent ?? '';
      for (const [make, expected] of [
        [() => new Response('{}', { status: 429 }), /Too many attempts/],
        [() => new Response('{}', { status: 503 }), /couldn.t save your details/],
        [() => new Response('{}', { status: 418 }), /couldn.t complete your request/],
        [() => { throw new TypeError('offline'); }, /couldn.t complete your request/],
      ] as Array<[() => Response, RegExp]>) {
        reply = make; submit();
        await dom.waitFor(() => assert.match(alert(), expected), { timeout: 3000 });
      }
      f.restore();
    });
    test('a retry after a failure reuses the same submission id', async () => {
      let first = true;
      const f = api((url) => (url === '/api/portfolio-access' ? (first ? ((first = false), new Response('{}', { status: 500 })) : Response.json({ ok: true })) : undefined));
      mount(); fillValid(); submit();
      await dom.waitFor(() => assert.match(document.querySelector('.pa-form-error')?.textContent ?? '', /couldn.t save/), { timeout: 3000 });
      submit();
      await dom.waitFor(() => assert.ok(dom.screen.getByRole('heading', { name: 'Thank you!' })), { timeout: 3000 });
      const [a, b] = submitted(f).map((c) => posted(c).submissionId);
      assert.equal(a, b);
      f.restore();
    });
  });

  describe('company website import', () => {
    const importButton = () => dom.screen.getByRole('button', { name: 'Import' });
    test('asks for a valid address first', () => {
      const f = api();
      mount();
      dom.fireEvent.click(importButton());
      assert.match(document.getElementById('pa-companyWebsite-error')?.textContent ?? '', /enter the company website first/);
      type('pa-companyWebsite', 'not a url');
      dom.fireEvent.click(importButton());
      assert.ok(document.getElementById('pa-companyWebsite-error'));
      f.restore();
    });
    test('imports the site name and description, and fills the company when it is empty', async () => {
      const f = api((url) => (url === '/api/portfolio-access/site-preview' ? Response.json({ preview }) : undefined));
      mount();
      type('pa-companyWebsite', 'acme.com');
      dom.fireEvent.keyDown(document.getElementById('pa-companyWebsite')!, { key: 'Enter' });
      await dom.waitFor(() => assert.ok(dom.screen.getByLabelText('Imported company website')));
      assert.ok(text().includes('Acme Careers') && text().includes('Join us.'));
      assert.equal((document.getElementById('pa-company') as HTMLInputElement).value, 'Acme Careers');
      assert.deepEqual(JSON.parse(String(f.calls.find((c) => c.url.endsWith('site-preview'))!.init!.body)), { url: 'acme.com' });
      type('pa-companyWebsite', 'acme.org');
      assert.equal(document.querySelector('.pa-preview'), null, 'a changed address discards the preview');
      f.restore();
    });
    test('does not overwrite a company the visitor already typed; failures are explained', async () => {
      let status = 200;
      const f = api((url) => (url === '/api/portfolio-access/site-preview' ? (status === 200 ? Response.json({ preview }) : new Response('{}', { status })) : undefined));
      mount();
      type('pa-company', 'My Own Name');
      type('pa-companyWebsite', 'acme.com');
      dom.fireEvent.click(importButton());
      await dom.waitFor(() => assert.ok(document.querySelector('.pa-preview')));
      assert.equal((document.getElementById('pa-company') as HTMLInputElement).value, 'My Own Name');
      for (const [code, expected] of [[429, /Too many imports/], [400, /can.t be imported/], [502, /couldn.t read that website/]] as Array<[number, RegExp]>) {
        status = code;
        type('pa-companyWebsite', `acme${code}.com`);
        dom.fireEvent.click(importButton());
        await dom.waitFor(() => assert.match(document.querySelector('.pa-import__msg')?.textContent ?? '', expected));
      }
      f.restore();
    });
  });

  describe('LinkedIn', () => {
    const li = (body: unknown) => (url: string) => (url === '/api/auth/linkedin/me' ? Response.json(body) : undefined);
    test('is not offered when the server has no LinkedIn configured', async () => {
      const f = api();
      mount();
      await settle();
      assert.equal(document.querySelector('.pa-li__btn'), null);
      f.restore();
    });
    test('Continue with LinkedIn saves the typed details as a draft and leaves for LinkedIn', async () => {
      const f = api(li({ enabled: true, connection: null }));
      mount();
      type('pa-fullName', 'Grace Hopper');
      dom.fireEvent.click(await dom.screen.findByRole('button', { name: /Continue with LinkedIn/ }));
      assert.deepEqual(dom.nav.assigned, ['/api/auth/linkedin/start']);
      const draft = JSON.parse(window.sessionStorage.getItem('portfolio-access-draft')!);
      assert.equal(draft.fields.fullName, 'Grace Hopper');
      assert.match(draft.submissionId, /^[0-9a-f-]{36}$/);
      assert.ok(text().includes('Opening LinkedIn…'));
      f.restore();
    });
    test('coming back restores the draft, shows the result and removes ?linkedin= from the address', async () => {
      window.sessionStorage.setItem('portfolio-access-draft', JSON.stringify({ fields: { fullName: 'Grace Hopper', email: 'grace@navy.mil', mobile: '', company: '', linkedin: '', companyWebsite: '', portfolio: '' }, company: null, submissionId: 'abc-123', savedAt: Date.now() }));
      window.history.replaceState({}, '', '/?linkedin=cancelled&x=1');
      const f = api(li({ enabled: true, connection: null }));
      mount();
      await dom.waitFor(() => assert.ok(text().includes('LinkedIn sign-in was cancelled.')));
      assert.equal((document.getElementById('pa-fullName') as HTMLInputElement).value, 'Grace Hopper');
      assert.equal(window.location.search, '?x=1');
      assert.equal(window.sessionStorage.getItem('portfolio-access-draft'), null, 'the draft is used once');
      f.restore();
    });
    test('a stale or unreadable draft is ignored', async () => {
      window.sessionStorage.setItem('portfolio-access-draft', JSON.stringify({ fields: { fullName: 'Old Person' }, savedAt: Date.now() - 2 * 3600_000 }));
      const f = api();
      mount();
      await settle();
      assert.equal((document.getElementById('pa-fullName') as HTMLInputElement).value, '');
      f.restore(); dom.cleanup();
      window.sessionStorage.setItem('portfolio-access-draft', '{broken');
      const g = api();
      mount();
      await settle();
      assert.equal((document.getElementById('pa-fullName') as HTMLInputElement).value, '');
      g.restore();
    });
    test('each return status has its own message', async () => {
      for (const [status, expected] of [['connected', /LinkedIn connected\. Review/], ['error', /couldn.t connect/], ['expired', /took too long/], ['unavailable', /isn.t available/]] as Array<[string, RegExp]>) {
        window.history.replaceState({}, '', `/?linkedin=${status}`);
        const f = api();
        mount();
        await dom.waitFor(() => assert.match(document.querySelector('.pa-li__msg')?.textContent ?? '', expected));
        f.restore(); dom.cleanup();
      }
    });
    test('a connected account shows its name and email and can be disconnected', async () => {
      const conn = { name: 'Grace Hopper', picture: null, email: 'grace@navy.mil', connectedAt: '2026-05-01T10:00:00.000Z' };
      const f = api((url) => url === '/api/auth/linkedin/me' ? Response.json({ enabled: true, connection: conn }) : url === '/api/auth/linkedin/disconnect' ? Response.json({ ok: true }) : undefined);
      mount();
      await dom.waitFor(() => assert.ok(text().includes('LinkedIn connected') && text().includes('grace@navy.mil')));
      assert.equal(document.querySelector('.pa-li__avatar--initials')?.textContent, 'GH');
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Disconnect LinkedIn' }));
      await dom.waitFor(() => assert.ok(text().includes('LinkedIn disconnected.')));
      assert.ok(dom.screen.getByRole('button', { name: /Continue with LinkedIn/ }));
      f.restore();
    });
    test('a failed disconnect says so and keeps the connection', async () => {
      const conn = { name: null, picture: 'https://media.licdn.com/p.jpg', email: null, connectedAt: 'x' };
      const f = api((url) => url === '/api/auth/linkedin/me' ? Response.json({ enabled: true, connection: conn }) : url === '/api/auth/linkedin/disconnect' ? new Response('{}', { status: 500 }) : undefined);
      mount();
      await dom.waitFor(() => assert.ok(document.querySelector('img.pa-li__avatar')));
      dom.fireEvent.error(document.querySelector('img.pa-li__avatar')!);
      assert.equal(document.querySelector('.pa-li__avatar--initials')?.textContent, 'in');
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Disconnect LinkedIn' }));
      await dom.waitFor(() => assert.ok(text().includes('couldn’t be disconnected')));
      assert.ok(dom.screen.getByRole('button', { name: 'Disconnect LinkedIn' }));
      f.restore();
    });
  });
});
