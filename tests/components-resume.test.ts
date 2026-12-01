// The résumé flow in the browser: the button and dialog (details → email PIN → verified download), resend and expiry,
// the download trigger, and the page the emailed link opens. fetch is stubbed; the real routes are in resume-flow.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

type Reply = Response | undefined;
type Handler = (url: string, init?: RequestInit) => Reply;

describe('résumé flow', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let ResumeButton: typeof import('../src/components/resume/ResumeButton').default;
  let VerifiedPanel: typeof import('../src/components/resume/VerifiedPanel').default;
  let VerifyView: typeof import('../src/views/resume/ResumeVerifyView').default;
  let downloads: string[] = [];
  const realClick = () => {};
  before(async () => {
    dom = await setupDom();
    ResumeButton = (await import('../src/components/resume/ResumeButton')).default;
    VerifiedPanel = (await import('../src/components/resume/VerifiedPanel')).default;
    VerifyView = (await import('../src/views/resume/ResumeVerifyView')).default;
    // Record the programmatic download click instead of letting jsdom try to navigate.
    window.HTMLAnchorElement.prototype.click = function (this: HTMLAnchorElement) { downloads.push(this.getAttribute('href') ?? ''); };
    void realClick;
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); downloads = []; window.history.replaceState({}, '', '/'); });

  const text = () => document.body.textContent ?? '';
  const api = (handler: Handler) => stubFetch((url, init) => handler(url, init) ?? Response.json({}));
  const type = (id: string, value: string) => dom.fireEvent.change(document.getElementById(id)!, { target: { value } });
  const dialog = () => document.querySelector('dialog')!;
  const open = () => { dom.render(e(ResumeButton, null, 'Get my résumé')); dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Get my résumé' })); };
  const fillDetails = () => { type('rs-fullName', 'Jane Smith'); type('rs-email', 'jane@acme.com'); type('rs-company', 'Acme Recruitment'); };
  const submitDetails = () => dom.fireEvent.submit(dialog().querySelector('form')!);
  const toVerify = async (extra: Handler = () => undefined) => {
    const f = api((url, init) => extra(url, init) ?? (url === '/api/resume/request' ? Response.json({ id: 'rec1', expiresAt: new Date(Date.now() + 600_000).toISOString() }) : undefined));
    open(); fillDetails(); submitDetails();
    await dom.waitFor(() => assert.ok(text().includes('Please check your email')), { timeout: 3000 });
    return f;
  };
  const submitPin = (pin: string) => { type('rs-pin', pin); dom.fireEvent.submit(document.getElementById('rs-pin')!.closest('form')!); };
  const calls = (f: { calls: Array<{ url: string; init?: RequestInit }> }, path: string) => f.calls.filter((c) => c.url === path).map((c) => JSON.parse(String(c.init!.body)));

  describe('dialog', () => {
    test('the button opens the dialog on the details step and closing it resets the flow', () => {
      const f = api(() => undefined);
      open();
      assert.ok(dialog().hasAttribute('open'));
      assert.equal(dom.screen.getByRole('button', { name: 'Get my résumé' }).getAttribute('aria-haspopup'), 'dialog');
      assert.ok(text().includes('Verify your email to receive a copy'));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Close résumé form', hidden: true }));
      assert.ok(!dialog().hasAttribute('open'));
      f.restore();
    });
    test('an empty form lists the missing details, focuses the first and sends nothing', () => {
      const f = api(() => undefined);
      open();
      submitDetails();
      assert.equal(document.activeElement?.getAttribute('name'), 'fullName');
      assert.ok(document.getElementById('rs-fullName-err') && document.getElementById('rs-email-err'));
      assert.equal(f.calls.length, 0);
      type('rs-email', 'bad');
      dom.fireEvent.blur(document.getElementById('rs-email')!);
      assert.ok(document.getElementById('rs-email-err'));
      type('rs-email', 'jane@acme.com');
      assert.ok(!document.getElementById('rs-email-err'));
      f.restore();
    });
    test('valid details are posted (with an empty honeypot) and move on to the PIN step with a countdown', async () => {
      const f = await toVerify();
      const [body] = calls(f, '/api/resume/request');
      assert.deepEqual([body.fullName, body.email, body.company, body.website], ['Jane Smith', 'jane@acme.com', 'Acme Recruitment', '']);
      assert.ok(dom.screen.getByText('jane@acme.com'));
      assert.match(document.querySelector('.rs-timer')?.textContent ?? '', /Expires in 9:\d\d|Expires in 10:00/);
      assert.match(document.querySelector('[aria-current=step]')?.textContent ?? '', /Verify email$/);
      f.restore();
    });
    test('server validation errors are shown on the fields; other failures show a message', async () => {
      let reply: () => Response = () => Response.json({ errors: { email: 'That address is not accepted.' } }, { status: 422 });
      const f = api((url) => (url === '/api/resume/request' ? reply() : undefined));
      open(); fillDetails(); submitDetails();
      await dom.waitFor(() => assert.equal(document.getElementById('rs-email-err')?.textContent, 'That address is not accepted.'), { timeout: 3000 });
      reply = () => new Response('{}', { status: 500 });
      submitDetails();
      await dom.waitFor(() => assert.ok(dialog().querySelector('.rs-banner')), { timeout: 3000 });
      reply = () => { throw new TypeError('offline'); };
      submitDetails();
      await dom.waitFor(() => assert.ok(dialog().querySelector('.rs-banner')), { timeout: 3000 });
      f.restore();
    });
  });

  describe('PIN step', () => {
    test('only digits are accepted, six are required, and a correct PIN verifies and starts the download', async () => {
      const f = await toVerify((url) => (url === '/api/resume/verify' ? Response.json({ ok: true }) : undefined));
      type('rs-pin', '12ab34');
      assert.equal((document.getElementById('rs-pin') as HTMLInputElement).value, '1234');
      submitPin('123');
      assert.match(document.getElementById('rs-pin-msg')!.textContent ?? '', /six-digit code/);
      submitPin('123456');
      await dom.waitFor(() => assert.ok(text().includes('Email Verified Successfully')), { timeout: 3000 });
      assert.deepEqual(calls(f, '/api/resume/verify'), [{ id: 'rec1', pin: '123456' }]);
      assert.deepEqual(downloads, ['/api/resume/download']);
      assert.equal(dom.screen.getByRole('link', { name: 'Download Resume' }).getAttribute('href'), '/api/resume/download');
      f.restore();
    });
    test('wrong, expired, locked, rate-limited and failed verifications each explain themselves', async () => {
      let reply: () => Response = () => Response.json({ error: 'invalid' }, { status: 400 });
      const f = await toVerify((url) => (url === '/api/resume/verify' ? reply() : undefined));
      const msg = () => document.getElementById('rs-pin-msg')!.textContent ?? '';
      for (const [make, expected] of [
        [() => Response.json({ error: 'invalid' }, { status: 400 }), /not correct/],
        [() => Response.json({ error: 'expired' }, { status: 400 }), /has expired/],
        [() => Response.json({ error: 'locked' }, { status: 400 }), /Too many incorrect attempts/],
        [() => new Response('{}', { status: 429 }), /Too many attempts/],
        [() => new Response('{}', { status: 503 }), /Something went wrong/],
        [() => { throw new TypeError('offline'); }, /Something went wrong/],
      ] as Array<[() => Response, RegExp]>) {
        reply = make;
        submitPin('654321');
        await dom.waitFor(() => assert.match(msg(), expected), { timeout: 3000 });
      }
      f.restore();
    });
    test('resend is locked during the cooldown, then sends a new code and says so; 429 and failures are explained', async () => {
      let reply: () => Response = () => Response.json({ ok: true, expiresAt: new Date(Date.now() + 600_000).toISOString() });
      const f = await toVerify((url) => (url === '/api/resume/resend' ? reply() : undefined));
      assert.match(dom.screen.getByRole('button', { name: /Resend email in \d+s/ }).textContent ?? '', /Resend email in 60s|Resend email in 59s/);
      dom.fireEvent.click(dom.screen.getByRole('button', { name: /Resend email in/ }));
      assert.equal(calls(f, '/api/resume/resend').length, 0);
      const realNow = Date.now;
      Date.now = () => realNow() + 61_000;
      try {
        dom.fireEvent.click(dom.screen.getByRole('button', { name: /Resend/ }));
        await dom.waitFor(() => assert.match(document.getElementById('rs-pin-msg')!.textContent ?? '', /new code is on its way/), { timeout: 3000 });
        Date.now = () => realNow() + 200_000;
        reply = () => new Response('{}', { status: 429 });
        dom.fireEvent.click(dom.screen.getByRole('button', { name: /Resend/ }));
        await dom.waitFor(() => assert.match(document.getElementById('rs-pin-msg')!.textContent ?? '', /wait a minute/), { timeout: 3000 });
        Date.now = () => realNow() + 400_000;
        reply = () => new Response('{}', { status: 500 });
        dom.fireEvent.click(dom.screen.getByRole('button', { name: /Resend/ }));
        await dom.waitFor(() => assert.match(document.getElementById('rs-pin-msg')!.textContent ?? '', /could not send the email/), { timeout: 3000 });
      } finally { Date.now = realNow; }
      f.restore();
    });
    test('the countdown reaches "expired", and Change email address returns to the details', async () => {
      const f = await toVerify();
      const realNow = Date.now;
      Date.now = () => realNow() + 11 * 60_000;
      try { await dom.waitFor(() => assert.match(document.querySelector('.rs-timer')?.textContent ?? '', /This code has expired\./), { timeout: 4000 }); } finally { Date.now = realNow; }
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Change email address', hidden: true }));
      assert.ok(text().includes('Verify your email to receive a copy'));
      f.restore();
    });
  });

  describe('VerifiedPanel and the emailed link', () => {
    test('the panel starts the download once and offers a visible button, then updates its message', async () => {
      dom.render(e(VerifiedPanel));
      assert.deepEqual(downloads, ['/api/resume/download']);
      assert.match(text(), /download is starting/);
      await dom.waitFor(() => assert.match(text(), /If the download did not start, use the button below\./), { timeout: 3500 });
      assert.match(text(), /works for 15 minutes/);
    });
    test('a valid link verifies, removes the token from the address bar and starts the download', async () => {
      window.history.replaceState({}, '', '/en-gb/resume/verify#t=tok123');
      const f = api((url) => (url === '/api/resume/verify' ? Response.json({ ok: true }) : undefined));
      dom.render(e(VerifyView));
      assert.ok(text().includes('Verifying your email'));
      await dom.waitFor(() => assert.ok(text().includes('Email Verified Successfully')), { timeout: 3000 });
      assert.deepEqual(JSON.parse(String(f.calls[0].init!.body)), { token: 'tok123' });
      assert.equal(window.location.hash, '');
      assert.deepEqual(downloads, ['/api/resume/download']);
      f.restore();
    });
    test('a missing token, an expired link, a rejected link and a server error each have their own page', async () => {
      const cases: Array<[string, () => Response, RegExp]> = [
        ['/x', () => Response.json({}), /can.t be used/],
        ['/x#t=a', () => Response.json({ error: 'expired' }, { status: 400 }), /has expired/],
        ['/x#t=b', () => Response.json({ error: 'invalid' }, { status: 400 }), /can.t be used/],
        ['/x#t=c', () => new Response('{}', { status: 503 }), /Something went wrong/],
        ['/x#t=d', () => { throw new TypeError('offline'); }, /Something went wrong/],
      ];
      for (const [url, reply, expected] of cases) {
        window.history.replaceState({}, '', url);
        const f = api((u) => (u === '/api/resume/verify' ? reply() : undefined));
        dom.render(e(VerifyView));
        await dom.waitFor(() => assert.match(document.querySelector('[role=alert]')?.textContent ?? '', expected), { timeout: 3000 });
        assert.ok(dom.screen.getByRole('link', { name: 'Back to the portfolio' }));
        f.restore(); dom.cleanup();
      }
    });
  });
});
