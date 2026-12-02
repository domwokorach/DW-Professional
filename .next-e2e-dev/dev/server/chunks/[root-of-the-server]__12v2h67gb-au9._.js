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
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/csp-report/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$csp$2d$report$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/csp-report.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rate-limit.server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$request$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/request.server.ts [app-route] (ecmascript)");
;
;
;
const dynamic = 'force-dynamic';
const limited = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createRateLimit"])({
    windowMs: 60 * 1000,
    max: 30
});
/** Reports are tiny; anything larger is not a genuine report. */ const MAX_BYTES = 8 * 1024;
const ACCEPTED = [
    'application/csp-report',
    'application/reports+json',
    'application/json'
];
const empty = (status)=>new Response(null, {
        status,
        headers: {
            'Cache-Control': 'no-store'
        }
    });
async function POST(request) {
    if (limited((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$request$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["trustedClientIp"])(request) ?? 'unknown')) return empty(429);
    const type = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
    if (!ACCEPTED.includes(type)) return empty(415);
    const declared = Number(request.headers.get('content-length') ?? 0);
    if (declared > MAX_BYTES) return empty(413);
    let text;
    try {
        text = await request.text();
    } catch  {
        return empty(400);
    }
    if (text.length > MAX_BYTES) return empty(413);
    let payload;
    try {
        payload = JSON.parse(text);
    } catch  {
        return empty(400);
    }
    for (const v of (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$csp$2d$report$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseReports"])(payload))console.warn(`[csp-report] ${v.disposition} ${v.directive} blocked=${v.blocked || '-'} page=${v.page || '-'}`);
    return empty(204);
}
}),
"[project]/src/lib/csp-report.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Parsing for Content-Security-Policy violation reports (legacy `report-uri` and Reporting API formats).
__turbopack_context__.s([
    "parseReports",
    ()=>parseReports
]);
/** Keeps only the origin and path of a URL: query strings and fragments can carry personal data. */ function scrub(value) {
    if (typeof value !== 'string' || !value) return '';
    if (/^(inline|eval|data|blob|wasm-eval|trusted-types-policy|trusted-types-sink)$/.test(value)) return value;
    try {
        const url = new URL(value);
        return `${url.origin}${url.pathname}`.slice(0, 200);
    } catch  {
        return value.replace(/[^\w:./-]/g, '').slice(0, 60);
    }
}
function parseReports(payload) {
    const rows = Array.isArray(payload) ? payload : [
        payload
    ];
    const out = [];
    for (const row of rows.slice(0, 10)){
        const body = row?.type === 'csp-violation' ? row.body : row?.['csp-report'];
        if (!body || typeof body !== 'object') continue;
        const directive = String(body['effectiveDirective'] ?? body['effective-directive'] ?? body['violated-directive'] ?? '').slice(0, 40);
        if (!directive) continue;
        out.push({
            directive,
            blocked: scrub(body['blockedURL'] ?? body['blocked-uri']),
            page: scrub(body['documentURL'] ?? body['document-uri']),
            disposition: String(body['disposition'] ?? 'report').slice(0, 10)
        });
    }
    return out;
}
}),
"[project]/src/lib/rate-limit.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Soft per-instance rate limit for public API routes (instances are reused under Fluid Compute, so
// this stops bursts from one address; it is not a global guarantee).
__turbopack_context__.s([
    "clientIp",
    ()=>clientIp,
    "createRateLimit",
    ()=>createRateLimit
]);
function createRateLimit({ windowMs, max }) {
    const hits = new Map();
    return function limited(key) {
        const now = Date.now();
        // Drop stale entries now and then so the table can't grow without bound.
        if (hits.size > 500) hits.forEach((times, k)=>{
            if (times.every((t)=>now - t >= windowMs)) hits.delete(k);
        });
        const recent = (hits.get(key) ?? []).filter((t)=>now - t < windowMs);
        recent.push(now);
        hits.set(key, recent);
        return recent.length > max;
    };
}
const clientIp = (request)=>request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}),
"[project]/src/lib/request.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Server-only helpers for reading request metadata (client IP, device summary) and same-origin checks.
/** The client IP as reported by the platform proxy (Vercel sets x-forwarded-for / x-real-ip), or "unknown". */ __turbopack_context__.s([
    "clientIp",
    ()=>clientIp,
    "deviceSummary",
    ()=>deviceSummary,
    "isSameOrigin",
    ()=>isSameOrigin,
    "trustedClientIp",
    ()=>trustedClientIp,
    "userAgent",
    ()=>userAgent
]);
function clientIp(request) {
    const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const ip = forwarded || request.headers.get('x-real-ip')?.trim() || '';
    return ip && ip.length <= 64 ? ip : 'unknown';
}
const userAgent = (request)=>(request.headers.get('user-agent') ?? '').slice(0, 400) || null;
function deviceSummary(request) {
    const ua = request.headers.get('user-agent') ?? '';
    if (!ua) return null;
    const hintPlatform = request.headers.get('sec-ch-ua-platform')?.replace(/"/g, '');
    const hintMobile = request.headers.get('sec-ch-ua-mobile');
    const os = hintPlatform || (/iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown OS');
    const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox\/|FxiOS/.test(ua) ? 'Firefox' : /Chrome\/|CriOS/.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other browser';
    const kind = /iPad|Tablet/.test(ua) || /Android/.test(ua) && !/Mobile/.test(ua) ? 'Tablet' : hintMobile === '?1' || /Mobi|iPhone|Android/.test(ua) ? 'Mobile' : /bot|crawl|spider|curl|wget|python|node-fetch|axios/i.test(ua) ? 'Automated client' : 'Desktop';
    return `${kind} · ${os} · ${browser}`.slice(0, 120);
}
function isSameOrigin(request) {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    if (!host) return false;
    const source = request.headers.get('origin') ?? request.headers.get('referer');
    if (!source || source === 'null') return false;
    try {
        return new URL(source).host === host;
    } catch  {
        return false;
    }
}
const IP = /^[0-9a-fA-F:.]{2,45}$/;
function trustedClientIp(request) {
    const trusted = process.env.VERCEL === '1' || process.env.TRUST_PROXY_HEADERS === 'true' || ("TURBOPACK compile-time value", "development") === 'development';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const ip = request.headers.get('x-real-ip')?.trim() || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
    return IP.test(ip) ? ip : null;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__12v2h67gb-au9._.js.map