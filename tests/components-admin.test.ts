// Admin and privacy components rendered in jsdom: sign-in form, logout, session files, cookie consent and the
// theme toggle. fetch is stubbed; navigation is recorded.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { stubFetch, setupDom } from './helpers/dom';

describe('admin and privacy components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let AdminLoginForm: typeof import('../src/components/admin/AdminLoginForm').default;
  let AdminLogoutButton: typeof import('../src/components/admin/AdminLogoutButton').default;
  let SessionFiles: typeof import('../src/components/admin/SessionFiles').default;
  let CookieConsent: typeof import('../src/components/privacy/CookieConsent').default;
  let CookiePreferences: typeof import('../src/components/privacy/CookiePreferences').default;
  let ThemeToggle: typeof import('../src/components/layout/ThemeToggle').default;
  let VerifiedBadge: typeof import('../src/components/comments/VerifiedBadge').default;
  let consent: typeof import('../src/lib/consent');

  before(async () => {
    dom = await setupDom();
    AdminLoginForm = (await import('../src/components/admin/AdminLoginForm')).default;
    AdminLogoutButton = (await import('../src/components/admin/AdminLogoutButton')).default;
    SessionFiles = (await import('../src/components/admin/SessionFiles')).default;
    CookieConsent = (await import('../src/components/privacy/CookieConsent')).default;
    CookiePreferences = (await import('../src/components/privacy/CookiePreferences')).default;
    ThemeToggle = (await import('../src/components/layout/ThemeToggle')).default;
    VerifiedBadge = (await import('../src/components/comments/VerifiedBadge')).default;
    consent = await import('../src/lib/consent');
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); dom.nav.assigned.length = 0; window.localStorage.clear(); delete document.documentElement.dataset.theme; });

  describe('AdminLoginForm', () => {
    const fill = (email: string, password: string) => {
      dom.fireEvent.change(dom.screen.getByLabelText('Email'), { target: { value: email } });
      dom.fireEvent.change(dom.screen.getByLabelText('Password'), { target: { value: password } });
    };
    const submit = () => dom.fireEvent.submit(dom.screen.getByRole('button', { name: /sign in/i }).closest('form')!);

    test('asks for both fields without calling the server', async () => {
      const f = stubFetch(() => Response.json({}));
      dom.render(e(AdminLoginForm, { next: '/admin/comments', expired: false }));
      submit();
      assert.match(dom.screen.getByRole('alert').textContent ?? '', /enter your email and password/i);
      assert.equal(f.calls.length, 0);
      f.restore();
    });
    test('a successful sign-in posts the credentials and navigates to the redirect', async () => {
      const f = stubFetch(() => Response.json({ ok: true, redirect: '/admin/sessions' }));
      dom.render(e(AdminLoginForm, { next: '/admin/sessions', expired: false }));
      fill('admin@example.com', 'secret-password');
      submit();
      await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/sessions']));
      assert.equal(f.calls[0].url, '/api/admin/login');
      assert.deepEqual(JSON.parse(String(f.calls[0].init?.body)), { email: 'admin@example.com', password: 'secret-password', next: '/admin/sessions' });
      assert.equal((dom.screen.getByLabelText('Password') as HTMLInputElement).value, '', 'the password is cleared');
      f.restore();
    });
    test('a rejected sign-in shows the server message, clears the password and keeps the form usable', async () => {
      const f = stubFetch(() => Response.json({ error: 'invalid_credentials', message: 'Invalid email or password.' }, { status: 401 }));
      dom.render(e(AdminLoginForm, { next: '/admin/comments', expired: false }));
      fill('admin@example.com', 'wrong');
      submit();
      await dom.waitFor(() => assert.match(dom.screen.getByRole('alert').textContent ?? '', /Invalid email or password/));
      assert.equal((dom.screen.getByLabelText('Password') as HTMLInputElement).value, '');
      assert.equal(dom.screen.getByLabelText('Email').getAttribute('aria-invalid'), 'true');
      assert.equal((dom.screen.getByRole('button', { name: /sign in/i }) as HTMLButtonElement).disabled, false);
      assert.deepEqual(dom.nav.assigned, []);
      f.restore();
    });
    test('a server failure is not blamed on the credentials, and a network failure says so', async () => {
      let mode: 'down' | 'network' = 'down';
      const f = stubFetch(() => { if (mode === 'network') throw new TypeError('fetch failed'); return new Response('boom', { status: 503 }); });
      dom.render(e(AdminLoginForm, { next: '/admin/comments', expired: false }));
      fill('admin@example.com', 'pw');
      submit();
      await dom.waitFor(() => assert.match(dom.screen.getByRole('alert').textContent ?? '', /not available right now/i));
      mode = 'network';
      fill('admin@example.com', 'pw');
      submit();
      await dom.waitFor(() => assert.match(dom.screen.getByRole('alert').textContent ?? '', /check your connection/i));
      f.restore();
    });
    test('shows the session-expired notice only when asked to', () => {
      dom.render(e(AdminLoginForm, { next: '/admin/comments', expired: true }));
      assert.match(dom.screen.getByRole('status').textContent ?? '', /session has expired/i);
      dom.cleanup();
      dom.render(e(AdminLoginForm, { next: '/admin/comments', expired: false }));
      assert.ok(dom.screen.queryByRole('status') === null);
    });
  });

  describe('AdminLogoutButton', () => {
    test('posts with the CSRF token and always leaves the admin area', async () => {
      const f = stubFetch(() => { throw new TypeError('offline'); });
      dom.render(e(AdminLogoutButton, { csrfToken: 'tok123' }));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Log out' }));
      await dom.waitFor(() => assert.deepEqual(dom.nav.assigned, ['/admin/login']));
      assert.equal(f.calls[0].url, '/api/admin/logout');
      assert.deepEqual(f.calls[0].init?.headers, { 'x-csrf-token': 'tok123' });
      f.restore();
    });
  });

  describe('SessionFiles', () => {
    const file = (over: Record<string, unknown>) => ({ id: 'f1', filename: 'cv.pdf', mimeType: 'application/pdf', size: 2048, source: 'upload', createdAt: '2026-05-01T10:00:00.000Z', ...over });
    test('says so when there are no files', () => {
      dom.render(e(SessionFiles, { files: [], candidate: 'Jane', lastSubmittedAt: '2026-05-01T10:00:00.000Z' }));
      assert.match(dom.screen.getByText(/Jane hasn.t sent any files/).textContent ?? '', /Jane/);
    });
    test('lists files with type, size and source, marks the latest, and offers Preview only for PDFs and images', () => {
      dom.render(e(SessionFiles, {
        candidate: 'Jane', lastSubmittedAt: '2026-05-01T10:00:00.000Z',
        files: [file({}), file({ id: 'f2', filename: 'letter.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', createdAt: '2026-04-01T10:00:00.000Z' }), file({ id: 'f3', filename: 'me.png', mimeType: 'image/png', source: 'camera', createdAt: '2026-04-01T10:00:00.000Z' })],
      }));
      assert.equal(dom.screen.getAllByText('Latest submission').length, 1);
      assert.equal(dom.screen.getAllByRole('button', { name: /preview/i }).length, 2, 'PDF and image, not the Word document');
      assert.ok(dom.screen.getByText('Camera photo'));
      const download = dom.screen.getByRole('link', { name: /Download letter\.docx/ });
      assert.equal(download.getAttribute('href'), '/api/admin/portfolio-access/files/f2');
      assert.equal(dom.screen.getByRole('link', { name: /View cv\.pdf/ }).getAttribute('rel'), 'noopener');
    });
    test('Preview toggles an inline preview served by the admin route', () => {
      dom.render(e(SessionFiles, { files: [file({})], candidate: 'Jane', lastSubmittedAt: 'x' }));
      const button = dom.screen.getByRole('button', { name: 'Preview' });
      dom.fireEvent.click(button);
      const frame = dom.screen.getByTitle('Preview of cv.pdf');
      assert.equal(frame.getAttribute('src'), '/api/admin/portfolio-access/files/f1?inline=1');
      assert.equal(dom.screen.getByRole('button', { name: 'Hide preview' }).getAttribute('aria-expanded'), 'true');
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Hide preview' }));
      assert.ok(dom.screen.queryByTitle('Preview of cv.pdf') === null);
    });
  });

  describe('cookie consent', () => {
    test('stores the choice, hides the panel and updates the preferences display', async () => {
      dom.render(e('div', null, e(CookieConsent), e(CookiePreferences)));
      assert.match(dom.screen.getByText(/Not chosen yet/).textContent ?? '', /Not chosen yet/);
      await dom.waitFor(() => dom.screen.getByRole('region', { name: /privacy/i }), { timeout: 2000 });
      // While the banner is up, focused controls scroll clear of it (SC 2.4.11).
      assert.equal(document.documentElement.getAttribute('data-cookie-banner'), 'on');
      assert.match(document.documentElement.style.getPropertyValue('--cookie-banner-clearance'), /^\d+px$/);
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Accept all' }));
      assert.equal(window.localStorage.getItem(consent.CONSENT_KEY), 'accepted');
      await dom.waitFor(() => assert.ok(dom.screen.queryByRole('region', { name: /privacy/i }) === null));
      assert.match(dom.screen.getByText('Accepted all').textContent ?? '', /Accepted all/);
      assert.equal(document.documentElement.hasAttribute('data-cookie-banner'), false);
    });
    test('a returning visitor is not asked again, and "Cookie preferences" reopens the panel', async () => {
      consent.setConsent('rejected');
      dom.render(e('div', null, e(CookieConsent), e(CookiePreferences)));
      await new Promise((r) => setTimeout(r, 900));
      assert.ok(dom.screen.queryByRole('region', { name: /privacy/i }) === null);
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cookie preferences' }));
      await dom.waitFor(() => dom.screen.getByRole('region', { name: /privacy/i }));
      assert.equal(window.localStorage.getItem(consent.CONSENT_KEY), null);
    });
    test('whenConsented loads an optional script only after Accept all', () => {
      let loads = 0;
      const off = consent.whenConsented(() => { loads++; });
      consent.setConsent('rejected');
      assert.equal(loads, 0);
      consent.setConsent('accepted'); consent.setConsent('accepted');
      assert.equal(loads, 1);
      off();
      let again = 0;
      consent.whenConsented(() => { again++; });
      assert.equal(again, 1, 'immediately, once consent is already given');
    });
    test('blocked storage degrades to "not chosen" without throwing', () => {
      const proto = Object.getPrototypeOf(window.localStorage) as Storage;
      const real = proto.getItem;
      proto.getItem = () => { throw new Error('blocked'); };
      try { assert.equal(consent.getConsent(), null); } finally { proto.getItem = real; }
    });
  });

  describe('ThemeToggle', () => {
    test('flips the theme on <html>, remembers the choice and updates its title', () => {
      document.documentElement.dataset.theme = 'light';
      dom.render(e(ThemeToggle));
      const button = dom.screen.getByRole('button');
      assert.equal(button.getAttribute('title'), 'Switch to dark mode');
      dom.fireEvent.click(button);
      assert.equal(document.documentElement.dataset.theme, 'dark');
      assert.equal(window.localStorage.getItem('portfolio-theme'), 'dark');
      assert.equal(button.getAttribute('title'), 'Switch to light mode');
      dom.fireEvent.click(button);
      assert.equal(document.documentElement.dataset.theme, 'light');
    });
    test('nothing is saved until the visitor presses it', () => {
      dom.render(e(ThemeToggle, { className: 'x' }));
      assert.equal(window.localStorage.getItem('portfolio-theme'), null);
      assert.ok(dom.screen.getByRole('button').className.includes('x'));
    });
  });

  describe('VerifiedBadge', () => {
    test('is labelled for assistive technology, with an overridable label', () => {
      dom.render(e('div', null, e(VerifiedBadge), e(VerifiedBadge, { label: 'Verified candidate', solid: true })));
      assert.ok(dom.screen.getByRole('img', { name: 'Verified comment' }));
      assert.ok(dom.screen.getByRole('img', { name: 'Verified candidate' }).className.includes('cm-verified--solid'));
    });
  });
});
