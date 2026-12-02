module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/auth/linkedin/me/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$linkedin$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/linkedin.server.ts [app-route] (ecmascript)");
;
const dynamic = 'force-dynamic';
function GET(request) {
    const enabled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$linkedin$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["linkedInEnabled"])();
    const id = enabled ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$linkedin$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readIdentity"])(request) : null;
    return Response.json({
        enabled,
        connection: id ? {
            name: id.name,
            picture: id.picture,
            email: id.email,
            connectedAt: id.connectedAt
        } : null
    }, {
        headers: {
            'Cache-Control': 'private, no-store'
        }
    });
}
}),
"[project]/src/lib/linkedin.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CALLBACK_PATH",
    ()=>CALLBACK_PATH,
    "FORM_PATH",
    ()=>FORM_PATH,
    "IDENTITY_COOKIE",
    ()=>IDENTITY_COOKIE,
    "IDENTITY_TTL_S",
    ()=>IDENTITY_TTL_S,
    "LinkedInError",
    ()=>LinkedInError,
    "STATE_COOKIE",
    ()=>STATE_COOKIE,
    "STATE_TTL_S",
    ()=>STATE_TTL_S,
    "authorizeUrl",
    ()=>authorizeUrl,
    "clearCookie",
    ()=>clearCookie,
    "cookie",
    ()=>cookie,
    "exchangeCode",
    ()=>exchangeCode,
    "linkedInEnabled",
    ()=>linkedInEnabled,
    "randomToken",
    ()=>randomToken,
    "readCookie",
    ()=>readCookie,
    "readIdentity",
    ()=>readIdentity,
    "redirectUri",
    ()=>redirectUri,
    "seal",
    ()=>seal,
    "unseal",
    ()=>unseal,
    "verifyIdToken",
    ()=>verifyIdToken
]);
// Server-only: "Continue with LinkedIn" for the Portfolio Access form, using LinkedIn's Sign In with LinkedIn using
// OpenID Connect (Authorization Code flow, scopes openid profile email). LINKEDIN_CLIENT_ID / LINKEDIN_CLIENT_SECRET
// stay on the server: they are read only here and never returned, logged or sent to the browser.
//
// Nothing is stored until the candidate submits the form: the verified identity travels in a short-lived, signed,
// HttpOnly cookie, and the submit route saves it with the candidate's session. LinkedIn access tokens are used once
// (to fetch the ID token) and never kept.
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
const STATE_COOKIE = 'pa_li_oauth';
const IDENTITY_COOKIE = 'pa_li';
const STATE_TTL_S = 10 * 60;
const IDENTITY_TTL_S = 60 * 60;
const CALLBACK_PATH = '/api/auth/linkedin/callback';
const FORM_PATH = '/en-gb/portfolio-access';
/**
 * LinkedIn's endpoints. LINKEDIN_OIDC_BASE_URL may point them at a local mock, but only outside production, so the
 * live site can only ever talk to LinkedIn itself.
 */ function endpoints() {
    const mock = ("TURBOPACK compile-time truthy", 1) ? process.env.LINKEDIN_OIDC_BASE_URL?.replace(/\/+$/, '') : "TURBOPACK unreachable";
    const www = mock ?? 'https://www.linkedin.com';
    return {
        authorize: `${www}/oauth/v2/authorization`,
        token: `${www}/oauth/v2/accessToken`,
        jwks: `${www}/oauth/openid/jwks`,
        issuer: www
    };
}
const clientId = ()=>process.env.LINKEDIN_CLIENT_ID ?? '';
const clientSecret = ()=>process.env.LINKEDIN_CLIENT_SECRET ?? '';
const linkedInEnabled = ()=>Boolean(clientId() && clientSecret());
function redirectUri(request) {
    return process.env.LINKEDIN_REDIRECT_URI || `${new URL(request.url).origin}${CALLBACK_PATH}`;
}
// ---- Signed cookies -------------------------------------------------------------------------------------------
/** HMAC key derived from the client secret, so no extra secret has to be configured. */ const signingKey = ()=>Buffer.from((0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["hkdfSync"])('sha256', clientSecret(), 'portfolio-access', 'linkedin-cookie-v1', 32));
const b64 = (b)=>Buffer.from(b).toString('base64url');
function seal(payload, ttlSeconds) {
    const body = b64(JSON.stringify({
        ...payload,
        exp: Math.floor(Date.now() / 1000) + ttlSeconds
    }));
    return `${body}.${b64((0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])('sha256', signingKey()).update(body).digest())}`;
}
function unseal(value) {
    if (!value || !linkedInEnabled()) return null;
    const [body, mac] = value.split('.');
    if (!body || !mac) return null;
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])('sha256', signingKey()).update(body).digest();
    const given = Buffer.from(mac, 'base64url');
    if (given.length !== expected.length || !(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(given, expected)) return null;
    try {
        const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
        return typeof data.exp === 'number' && data.exp > Date.now() / 1000 ? data : null;
    } catch  {
        return null;
    }
}
function cookie(name, value, maxAge, path) {
    const secure = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : '';
    // SameSite=Lax: sent on LinkedIn's top-level redirect back to the callback, never on cross-site sub-requests.
    return `${name}=${value}; Path=${path}; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${secure}`;
}
const clearCookie = (name, path)=>cookie(name, '', 0, path);
function readCookie(request, name) {
    const header = request.headers.get('cookie') ?? '';
    for (const part of header.split(';')){
        const [k, ...v] = part.trim().split('=');
        if (k === name) return v.join('=');
    }
    return null;
}
const readIdentity = (request)=>unseal(readCookie(request, IDENTITY_COOKIE));
const randomToken = ()=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(32).toString('base64url');
function authorizeUrl(state, nonce, redirect) {
    const url = new URL(endpoints().authorize);
    url.search = new URLSearchParams({
        response_type: 'code',
        client_id: clientId(),
        redirect_uri: redirect,
        state,
        nonce,
        scope: 'openid profile email'
    }).toString();
    return url.toString();
}
class LinkedInError extends Error {
}
async function exchangeCode(code, redirect) {
    const res = await fetch(endpoints().token, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: redirect,
            client_id: clientId(),
            client_secret: clientSecret()
        }),
        signal: AbortSignal.timeout(8000),
        cache: 'no-store'
    });
    if (!res.ok) throw new LinkedInError(`token endpoint ${res.status}`);
    const body = await res.json();
    if (typeof body.id_token !== 'string') throw new LinkedInError('no id_token');
    return body.id_token;
}
let jwksCache = null;
async function signingKeys(force = false) {
    if (!force && jwksCache && Date.now() - jwksCache.at < 60 * 60 * 1000) return jwksCache.keys;
    const res = await fetch(endpoints().jwks, {
        signal: AbortSignal.timeout(8000),
        cache: 'no-store'
    });
    if (!res.ok) throw new LinkedInError(`jwks ${res.status}`);
    jwksCache = {
        keys: (await res.json()).keys ?? [],
        at: Date.now()
    };
    return jwksCache.keys;
}
const text = (v, max)=>typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null;
async function verifyIdToken(idToken, nonce) {
    const [h, p, s] = idToken.split('.');
    if (!h || !p || !s) throw new LinkedInError('malformed id_token');
    const header = JSON.parse(Buffer.from(h, 'base64url').toString('utf8'));
    if (header.alg !== 'RS256') throw new LinkedInError('unexpected alg');
    const signed = Buffer.from(`${h}.${p}`);
    const signature = Buffer.from(s, 'base64url');
    const check = (keys)=>{
        const jwk = keys.find((k)=>k.kid === header.kid);
        return Boolean(jwk && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["verify"])('RSA-SHA256', signed, (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createPublicKey"])({
            key: jwk,
            format: 'jwk'
        }), signature));
    };
    // Cached keys first; if they don't verify (a new or rotated key), fetch LinkedIn's current keys once and retry.
    if (!check(await signingKeys()) && !check(await signingKeys(true))) throw new LinkedInError('bad signature');
    const c = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));
    const now = Math.floor(Date.now() / 1000);
    const aud = Array.isArray(c.aud) ? c.aud : [
        c.aud
    ];
    if (c.iss !== endpoints().issuer) throw new LinkedInError('bad issuer');
    if (!aud.includes(clientId())) throw new LinkedInError('bad audience');
    if (typeof c.exp !== 'number' || c.exp <= now) throw new LinkedInError('expired');
    if (typeof c.iat !== 'number' || c.iat > now + 300) throw new LinkedInError('invalid issued-at');
    if (typeof c.nonce !== 'string' || c.nonce.length !== nonce.length || !(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(Buffer.from(c.nonce), Buffer.from(nonce))) {
        throw new LinkedInError('bad nonce');
    }
    const memberId = text(c.sub, 200);
    if (!memberId) throw new LinkedInError('no sub');
    const email = text(c.email, 254);
    const picture = text(c.picture, 1000);
    const locale = typeof c.locale === 'string' ? text(c.locale, 20) : c.locale && typeof c.locale === 'object' ? text([
        c.locale.language,
        c.locale.country
    ].filter(Boolean).join('_'), 20) : null;
    return {
        memberId,
        name: text(c.name, 120),
        givenName: text(c.given_name, 80),
        familyName: text(c.family_name, 80),
        // Only an address that looks like one; LinkedIn may omit it.
        email: email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : null,
        // Only an https image URL (it is shown in the admin page).
        picture: picture && /^https:\/\//i.test(picture) ? picture : null,
        locale,
        connectedAt: new Date().toISOString()
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0e-v-99nqx8_s._.js.map