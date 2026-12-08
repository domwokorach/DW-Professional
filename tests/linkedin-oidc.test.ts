import assert from 'node:assert/strict';
import { createSign, generateKeyPairSync } from 'node:crypto';
import { after, test } from 'node:test';
import { verifyIdToken } from '../src/lib/linkedin.server';

const previous = {
  clientId: process.env.LINKEDIN_CLIENT_ID,
  clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
  baseUrl: process.env.LINKEDIN_OIDC_BASE_URL,
  fetch: globalThis.fetch,
};
process.env.LINKEDIN_CLIENT_ID = 'test-client';
process.env.LINKEDIN_CLIENT_SECRET = 'test-secret';
process.env.LINKEDIN_OIDC_BASE_URL = 'https://linkedin-oidc.test';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'test-key', use: 'sig', alg: 'RS256' };
globalThis.fetch = async () => Response.json({ keys: [jwk] });

after(() => {
  for (const [key, value] of [
    ['LINKEDIN_CLIENT_ID', previous.clientId],
    ['LINKEDIN_CLIENT_SECRET', previous.clientSecret],
    ['LINKEDIN_OIDC_BASE_URL', previous.baseUrl],
  ] as const) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  globalThis.fetch = previous.fetch;
});

function token(overrides: Record<string, unknown> = {}) {
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const message = `${encode({ alg: 'RS256', kid: 'test-key' })}.${encode({
    iss: 'https://linkedin-oidc.test', aud: 'test-client', sub: 'member-123',
    iat: now, exp: now + 300, nonce: 'expected-nonce', name: 'Example Candidate', ...overrides,
  })}`;
  const signature = createSign('RSA-SHA256').update(message).sign(privateKey).toString('base64url');
  return `${message}.${signature}`;
}

test('accepts a correctly signed LinkedIn ID token with the published issuer', async () => {
  const identity = await verifyIdToken(token(), 'expected-nonce');
  assert.equal(identity.memberId, 'member-123');
  assert.equal(identity.name, 'Example Candidate');
  assert.equal(identity.email, null);
});

test('rejects wrong issuer, expired token, missing issued-at and wrong nonce', async () => {
  for (const changes of [
    { iss: 'https://linkedin-oidc.test/oauth' },
    { exp: Math.floor(Date.now() / 1000) - 1 },
    { iat: null },
    { nonce: 'different-nonce' },
  ]) {
    await assert.rejects(verifyIdToken(token(changes), 'expected-nonce'));
  }
});

const rejectsWith = (changes: Record<string, unknown>, message: RegExp) => assert.rejects(verifyIdToken(token(changes), 'expected-nonce'), message);

test('rejects a wrong audience, a missing subject and an issued-at too far in the future', async () => {
  await rejectsWith({ aud: 'someone-else' }, /bad audience/);
  await rejectsWith({ aud: ['other', 'also-other'] }, /bad audience/);
  await rejectsWith({ sub: '   ' }, /no sub/);
  await rejectsWith({ iat: Math.floor(Date.now() / 1000) + 3600 }, /invalid issued-at/);
  await rejectsWith({ exp: 'soon' }, /expired/);
});

test('accepts an audience list that includes this app, and cleans what LinkedIn returns', async () => {
  const identity = await verifyIdToken(token({
    aud: ['other', 'test-client'], email: 'ada@example.com', picture: 'https://media.example/a.jpg', locale: { language: 'en', country: 'GB' },
    given_name: ' Ada ', family_name: 'Lovelace',
  }), 'expected-nonce');
  assert.equal(identity.email, 'ada@example.com');
  assert.equal(identity.picture, 'https://media.example/a.jpg');
  assert.equal(identity.locale, 'en_GB');
  assert.equal(identity.givenName, 'Ada');
  assert.equal(identity.familyName, 'Lovelace');
  assert.ok(!Number.isNaN(Date.parse(identity.connectedAt)));
});

test('an email that is not one, a non-https picture and odd locales are dropped', async () => {
  const bad = await verifyIdToken(token({ email: 'not-an-email', picture: 'http://insecure.example/a.jpg', locale: 42 }), 'expected-nonce');
  assert.deepEqual([bad.email, bad.picture, bad.locale], [null, null, null]);
  assert.equal((await verifyIdToken(token({ locale: 'en-GB' }), 'expected-nonce')).locale, 'en-GB');
  assert.equal((await verifyIdToken(token({ locale: { language: 'fr' } }), 'expected-nonce')).locale, 'fr');
});

test('malformed tokens, other algorithms and unknown or unverifiable keys are rejected', async () => {
  await assert.rejects(verifyIdToken('only.two', 'n'), /malformed id_token/);
  const encode = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
  await assert.rejects(verifyIdToken(`${encode({ alg: 'none' })}.${encode({})}.sig`, 'n'), /unexpected alg/);
  await assert.rejects(verifyIdToken(`${encode({ alg: 'RS256', kid: 'unknown-key' })}.${encode({})}.c2ln`, 'n'), /bad signature/);
  const tampered = token().split('.');
  tampered[2] = Buffer.from('forged').toString('base64url');
  await assert.rejects(verifyIdToken(tampered.join('.'), 'expected-nonce'), /bad signature/);
});

test('when LinkedIn\'s keys cannot be fetched the token is refused, not trusted', async () => {
  const saved = globalThis.fetch;
  globalThis.fetch = async () => new Response('nope', { status: 503 });
  try {
    const encode = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
    await assert.rejects(verifyIdToken(`${encode({ alg: 'RS256', kid: 'rotated-key' })}.${encode({})}.c2ln`, 'n'), /jwks 503/);
  } finally { globalThis.fetch = saved; }
});

test('a key set with no keys at all counts as no match', async () => {
  const saved = globalThis.fetch;
  globalThis.fetch = async () => Response.json({});
  try {
    const encode = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
    await assert.rejects(verifyIdToken(`${encode({ alg: 'RS256', kid: 'another-key' })}.${encode({})}.c2ln`, 'n'), /bad signature/);
  } finally { globalThis.fetch = saved; }
});

test('signed cookies round-trip, expire, and reject tampering, truncation and a missing secret', async () => {
  const li = await import('../src/lib/linkedin.server');
  const sealed = li.seal({ memberId: 'm1' }, 60);
  assert.equal(li.unseal<{ memberId: string }>(sealed)?.memberId, 'm1');
  assert.equal(li.unseal(li.seal({ memberId: 'm1' }, -5)), null, 'expired');
  const [body, mac] = sealed.split('.');
  assert.equal(li.unseal(`${body}x.${mac}`), null, 'body changed');
  assert.equal(li.unseal(`${body}.${mac.slice(1)}`), null, 'mac changed length');
  assert.equal(li.unseal(body), null, 'no mac');
  assert.equal(li.unseal(''), null);
  assert.equal(li.unseal(undefined), null);
  const notJson = Buffer.from('not json').toString('base64url');
  const forged = `${notJson}.${sealed.split('.')[1]}`;
  assert.equal(li.unseal(forged), null);
  const secret = process.env.LINKEDIN_CLIENT_SECRET;
  delete process.env.LINKEDIN_CLIENT_SECRET;
  try { assert.equal(li.unseal(sealed), null, 'without the secret nothing verifies'); assert.equal(li.linkedInEnabled(), false); } finally { process.env.LINKEDIN_CLIENT_SECRET = secret; }
  const noExp = Buffer.from(JSON.stringify({ memberId: 'm' })).toString('base64url');
  const { createHmac, hkdfSync } = await import('node:crypto');
  const key = Buffer.from(hkdfSync('sha256', 'test-secret', 'portfolio-access', 'linkedin-cookie-v1', 32));
  assert.equal(li.unseal(`${noExp}.${createHmac('sha256', key).update(noExp).digest('base64url')}`), null, 'a correctly signed body with no expiry is refused');
});

test('cookies are HttpOnly and Lax, Secure in production, and are read back from the request', async () => {
  const li = await import('../src/lib/linkedin.server');
  assert.equal(li.cookie('a', 'b', 60, '/x'), 'a=b; Path=/x; Max-Age=60; HttpOnly; SameSite=Lax');
  assert.match(li.clearCookie('a', '/x'), /Max-Age=0/);
  const env = process.env as Record<string, string | undefined>;
  const nodeEnv = env.NODE_ENV;
  env.NODE_ENV = 'production';
  try { assert.match(li.cookie('a', 'b', 60, '/'), /; Secure$/); } finally { env.NODE_ENV = nodeEnv; }
  const req = new Request('https://x.example/', { headers: { cookie: 'one=1; pa_li=abc=def; other=2' } });
  assert.equal(li.readCookie(req, 'pa_li'), 'abc=def');
  assert.equal(li.readCookie(req, 'missing'), null);
  assert.equal(li.readCookie(new Request('https://x.example/'), 'pa_li'), null);
  assert.equal(li.readIdentity(new Request('https://x.example/', { headers: { cookie: `pa_li=${li.seal({ memberId: 'm2' }, 60)}` } }))?.memberId, 'm2');
  assert.equal(li.randomToken().length >= 43, true);
});

test('the redirect URI and authorisation URL come from configuration, and the mock endpoint is development only', async () => {
  const li = await import('../src/lib/linkedin.server');
  const req = new Request('https://site.example/some/page');
  assert.equal(li.redirectUri(req), `https://site.example${li.CALLBACK_PATH}`);
  process.env.LINKEDIN_REDIRECT_URI = 'https://fixed.example/cb';
  try { assert.equal(li.redirectUri(req), 'https://fixed.example/cb'); } finally { delete process.env.LINKEDIN_REDIRECT_URI; }
  const url = new URL(li.authorizeUrl('st', 'no', 'https://r.example/cb'));
  assert.equal(url.origin, 'https://linkedin-oidc.test');
  assert.deepEqual([url.searchParams.get('state'), url.searchParams.get('nonce'), url.searchParams.get('scope')], ['st', 'no', 'openid profile email']);
  const env = process.env as Record<string, string | undefined>;
  const nodeEnv = env.NODE_ENV;
  env.NODE_ENV = 'production';
  try { assert.equal(new URL(li.authorizeUrl('s', 'n', 'r')).origin, 'https://www.linkedin.com', 'production never talks to a mock'); } finally { env.NODE_ENV = nodeEnv; }
});

test('the code exchange returns only the ID token and refuses every other answer', async () => {
  const li = await import('../src/lib/linkedin.server');
  const saved = globalThis.fetch;
  try {
    let sent: { body?: unknown } = {};
    globalThis.fetch = async (_u, init) => { sent = { body: init?.body }; return Response.json({ id_token: 'tok', access_token: 'secret' }); };
    assert.equal(await li.exchangeCode('code1', 'https://r.example/cb'), 'tok');
    assert.match(String(sent.body), /grant_type=authorization_code/);
    globalThis.fetch = async () => new Response('no', { status: 400 });
    await assert.rejects(li.exchangeCode('c', 'r'), /token endpoint 400/);
    globalThis.fetch = async () => Response.json({ id_token: 5 });
    await assert.rejects(li.exchangeCode('c', 'r'), /no id_token/);
  } finally { globalThis.fetch = saved; }
});
