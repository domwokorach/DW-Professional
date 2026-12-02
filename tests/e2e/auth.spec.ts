import { expect, test } from '@playwright/test';
import { adminCredentials, isLocalUrl, NO_ADMIN, NOT_LOCAL, uniqueIp } from '../helpers/e2e-env';
import { AdminLoginPage } from '../pages/AdminLoginPage';

// Authentication: admin sign-in is the only authenticated area (visitors have no accounts and there are no roles other than
// ADMIN, so role-based access control is Not Applicable). Unauthenticated checks run anywhere; sign-in checks need a local
// server backed by a throwaway database with a seeded test admin (E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD), never production.

test.describe('protected routes (no session)', () => {
  for (const path of ['/admin', '/admin/comments', '/admin/portfolio-access', '/admin/sessions']) {
    test(`${path} redirects to the login page and remembers where the visitor was going`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/admin\/login\?next=/);
      expect(new URL(page.url()).searchParams.get('next')).toBe(path);
      await expect(page.getByLabel('Email')).toBeVisible();
    });
  }

  test('admin pages are not indexable, cacheable or frameable', async ({ request }) => {
    const r = await request.get('/admin/login', { headers: { 'x-forwarded-proto': 'https' } });
    const h = r.headers();
    expect(h['x-robots-tag']).toContain('noindex');
    expect(h['cache-control']).toBe('no-store');
    expect(h['x-frame-options']).toBe('DENY');
  });

  test('a forged session cookie is not accepted', async ({ page, context, baseURL }) => {
    const { hostname } = new URL(baseURL!);
    await context.addCookies([{ name: 'portfolio_admin', value: 'forged-'.repeat(8), domain: hostname, path: '/' }]);
    const api = await page.request.get('/api/admin/comments');
    expect(api.status()).toBe(401);
    await page.goto('/admin/comments');
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test('the open-redirect target after sign-in is not honoured for another origin', async ({ page }) => {
    await new AdminLoginPage(page).goto('https://evil.example/phish');
    await expect(page.getByLabel('Email')).toBeVisible();
    expect(page.url()).toContain('/admin/login');
  });
});

test.describe('sign-in failures (local only)', () => {
  test.skip(({ baseURL }) => !isLocalUrl(baseURL), NOT_LOCAL);

  test('wrong credentials show one generic error and set no session cookie', async ({ page, context }) => {
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': uniqueIp() });
    const login = new AdminLoginPage(page);
    await login.goto();
    await login.signIn(`nobody-${Date.now()}@example.test`, 'not-the-password-123');
    await expect(login.alert()).toContainText('Invalid email or password');
    await expect(page).toHaveURL(/\/admin\/login/);
    expect((await context.cookies()).filter((c) => /portfolio_admin/.test(c.name))).toEqual([]);
  });

  test('the API gives the same answer for an unknown email and a wrong password', async ({ request, baseURL }) => {
    const headers = { origin: new URL(baseURL!).origin, 'x-forwarded-for': uniqueIp() };
    const unknown = await request.post('/api/admin/login', { headers, data: { email: `ghost-${Date.now()}@example.test`, password: 'whatever-123456' } });
    expect(unknown.status()).toBe(401);
    expect(await unknown.json()).toEqual({ error: 'invalid_credentials', message: 'Invalid email or password.' });
    const admin = adminCredentials();
    if (admin) {
      const wrong = await request.post('/api/admin/login', { headers, data: { email: admin.email, password: 'wrong-password-123' } });
      expect(wrong.status()).toBe(401);
      expect(await wrong.json()).toEqual({ error: 'invalid_credentials', message: 'Invalid email or password.' });
    }
  });

  test('malformed and cross-origin sign-in requests are refused', async ({ request, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const bad = await request.post('/api/admin/login', { headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': uniqueIp() }, data: 'nope' });
    expect(bad.status()).toBe(400);
    const cross = await request.post('/api/admin/login', { headers: { origin: 'https://evil.example', 'x-forwarded-for': uniqueIp() }, data: { email: 'a@b.test', password: 'x' } });
    expect(cross.status()).toBe(403);
  });

  test('repeated failures are throttled with Retry-After (brute-force protection)', async ({ request, baseURL }) => {
    const headers = { origin: new URL(baseURL!).origin, 'x-forwarded-for': uniqueIp() };
    const email = `brute-${Date.now()}@example.test`;
    const statuses: number[] = [];
    let throttled;
    for (let i = 0; i < 8 && !throttled; i++) {
      const r = await request.post('/api/admin/login', { headers, data: { email, password: `wrong-password-${i}` } });
      statuses.push(r.status());
      if (r.status() === 429) throttled = r;
    }
    expect(throttled, `statuses: ${statuses.join(',')}`).toBeDefined();
    expect(Number(throttled!.headers()['retry-after'])).toBeGreaterThan(0);
  });
});

test.describe('signed-in admin (local only, needs a seeded test admin)', () => {
  test.skip(({ baseURL }) => !isLocalUrl(baseURL), NOT_LOCAL);
  test.skip(() => !adminCredentials(), NO_ADMIN);

  test('sign in, stay signed in across reloads and tabs, then log out and lose access', async ({ page, context }) => {
    const { email, password } = adminCredentials()!;
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': uniqueIp() });
    const login = new AdminLoginPage(page);
    await login.goto('/admin/comments');
    await login.signIn(email, password);
    await expect(page).toHaveURL(/\/admin\/comments/);

    // The session cookie is HttpOnly and not readable from page scripts.
    const session = (await context.cookies()).find((c) => /portfolio_admin/.test(c.name));
    expect(session, 'session cookie').toBeDefined();
    expect(session!.httpOnly).toBe(true);
    expect(session!.sameSite).not.toBe('None');
    expect(await page.evaluate(() => document.cookie)).not.toContain('portfolio_admin');

    // Persistence: reload and a second tab in the same context stay signed in.
    await page.reload();
    await expect(page).toHaveURL(/\/admin\/comments/);
    const second = await context.newPage();
    await second.goto('/admin/sessions');
    await expect(second).toHaveURL(/\/admin\/sessions/);
    await second.close();

    // An authenticated API call works; a state-changing one without the CSRF token does not.
    expect((await page.request.get('/api/admin/comments')).status()).toBe(200);
    const origin = new URL(page.url()).origin;
    expect((await page.request.post('/api/admin/logout', { headers: { origin } })).status()).toBe(403);

    // Logout through the UI revokes the session on the server, not just in the browser.
    await page.getByRole('button', { name: 'Log out' }).click();
    await expect(page).toHaveURL(/\/admin\/login/);
    await page.goto('/admin/comments');
    await expect(page).toHaveURL(/\/admin\/login/);
    const replay = await page.request.get('/api/admin/comments', { headers: { cookie: `${session!.name}=${session!.value}` } });
    expect(replay.status(), 'a revoked session token must not work again').toBe(401);
  });
});
