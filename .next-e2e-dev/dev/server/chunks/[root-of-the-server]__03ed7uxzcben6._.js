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
"[project]/src/app/api/github/contributions/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$contributions$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/contributions.server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rate-limit.server.ts [app-route] (ecmascript)");
;
;
/**
 * GET /api/github/contributions[?year=2025]
 * The public contribution calendar for the portfolio owner, read server-side from GitHub's GraphQL API with GITHUB_TOKEN
 * (never sent to a client). No `year` = rolling last 12 months. Used by the website and the Expo app, so neither holds a
 * token. Read-only; the year is validated; responses carry counts and dates only, never error details.
 */ const rateLimited = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createRateLimit"])({
    windowMs: 60 * 1000,
    max: 30
});
const STATUS = {
    not_configured: 503,
    rate_limited: 429,
    unauthorized: 502,
    not_found: 404,
    year_unavailable: 404,
    invalid_request: 400,
    upstream: 502
};
const CACHE_OK = `public, s-maxage=${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$contributions$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REVALIDATE_SECONDS"]}, stale-while-revalidate=86400`;
const fail = (code, message, retryAfter)=>{
    const body = {
        error: {
            code,
            message,
            ...retryAfter ? {
                retryAfter
            } : {}
        }
    };
    const headers = {
        'Cache-Control': 'no-store'
    };
    if (retryAfter) headers['Retry-After'] = String(retryAfter);
    return Response.json(body, {
        status: STATUS[code],
        headers
    });
};
async function GET(request) {
    if (rateLimited((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clientIp"])(request))) return fail('rate_limited', 'Too many requests.', 60);
    const raw = new URL(request.url).searchParams.get('year');
    if (raw !== null && !/^\d{4}$/.test(raw)) return fail('invalid_request', 'Unsupported year.');
    try {
        const payload = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$contributions$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getContributions"])(raw === null ? null : Number(raw));
        // A stale copy is cached only briefly so fresh data returns soon after GitHub recovers.
        return Response.json(payload, {
            headers: {
                'Cache-Control': payload.stale ? 'public, s-maxage=60' : CACHE_OK
            }
        });
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$contributions$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GitHubError"]) return fail(error.code, error.message, error.retryAfter);
        return fail('upstream', 'GitHub activity is unavailable.');
    }
}
}),
"[project]/src/lib/github/contributions.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GitHubError",
    ()=>GitHubError,
    "REVALIDATE_SECONDS",
    ()=>REVALIDATE_SECONDS,
    "getContributions",
    ()=>getContributions,
    "isValidYear",
    ()=>isValidYear
]);
// Server-only: GITHUB_TOKEN is read here and nowhere else, so it never reaches a browser bundle, the Expo app, the
// HTML or a log line. Uses GitHub's official GraphQL API (user → contributionsCollection → contributionCalendar);
// nothing is scraped and no third-party contribution API is involved.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/types.ts [app-route] (ecmascript)");
;
const ENDPOINT = 'https://api.github.com/graphql';
const REVALIDATE_SECONDS = 60 * 60;
const FIRST_GITHUB_YEAR = 2008;
const QUERY = `query ($login: String!, $from: DateTime, $to: DateTime) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionYears
      contributionCalendar {
        totalContributions
        weeks { contributionDays { contributionCount contributionLevel date weekday color } }
      }
    }
  }
}`;
class GitHubError extends Error {
    code;
    retryAfter;
    constructor(code, message, retryAfter){
        super(message), this.code = code, this.retryAfter = retryAfter;
    }
}
/** Last good payload per period, served (flagged `stale`) when GitHub is rate-limited or down. Per instance. */ const lastGood = new Map();
/** After a rate limit, don't hammer GitHub until it resets. */ let blockedUntil = 0;
const LEVEL_NAMES = new Set([
    'NONE',
    'FIRST_QUARTILE',
    'SECOND_QUARTILE',
    'THIRD_QUARTILE',
    'FOURTH_QUARTILE'
]);
const isIsoDate = (v)=>typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
/** Validates the response shape before anything reaches a client; returns null when it is not what we asked for. */ function parseCollection(data) {
    const c = data?.data?.user?.contributionsCollection;
    const cal = c?.contributionCalendar;
    if (!c || !cal || typeof cal.totalContributions !== 'number' || !Array.isArray(cal.weeks) || !Array.isArray(c.contributionYears)) return null;
    const weeks = [];
    for (const w of cal.weeks){
        if (!Array.isArray(w?.contributionDays)) return null;
        const days = [];
        for (const d of w.contributionDays){
            if (!isIsoDate(d.date) || typeof d.contributionCount !== 'number' || d.contributionCount < 0 || !LEVEL_NAMES.has(d.contributionLevel) || typeof d.weekday !== 'number' || typeof d.color !== 'string') return null;
            days.push({
                date: d.date,
                contributionCount: d.contributionCount,
                contributionLevel: d.contributionLevel,
                weekday: d.weekday,
                color: d.color
            });
        }
        weeks.push({
            contributionDays: days
        });
    }
    const years = c.contributionYears.filter((y)=>Number.isInteger(y)).sort((a, b)=>b - a);
    return {
        years,
        calendar: {
            totalContributions: cal.totalContributions,
            weeks
        }
    };
}
/** Seconds until GitHub's rate limit resets, from its headers (Retry-After, else X-RateLimit-Reset). */ function retryAfterSeconds(res) {
    const retry = Number(res.headers.get('retry-after'));
    if (retry > 0) return Math.ceil(retry);
    const reset = Number(res.headers.get('x-ratelimit-reset'));
    if (reset > 0) return Math.max(1, Math.ceil(reset - Date.now() / 1000));
    return 60;
}
const isValidYear = (year, now = new Date())=>Number.isInteger(year) && year >= FIRST_GITHUB_YEAR && year <= now.getUTCFullYear();
async function fetchFromGitHub(year, token) {
    const variables = {
        login: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GITHUB_LOGIN"]
    };
    // No range = GitHub's rolling last 12 months. A year is asked for whole (the API caps a range at one year).
    if (year !== null) {
        variables.from = `${year}-01-01T00:00:00Z`;
        variables.to = `${year}-12-31T23:59:59Z`;
    }
    let res;
    try {
        res = await fetch(ENDPOINT, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
                Accept: 'application/vnd.github+json',
                'User-Agent': 'dw-professional-portfolio'
            },
            body: JSON.stringify({
                query: QUERY,
                variables
            }),
            next: {
                revalidate: REVALIDATE_SECONDS
            },
            signal: AbortSignal.timeout(8000)
        });
    } catch  {
        throw new GitHubError('upstream', 'GitHub could not be reached.');
    }
    if (res.status === 401) throw new GitHubError('unauthorized', 'GitHub rejected the access token.');
    const limited = res.status === 429 || res.status === 403 && (res.headers.get('x-ratelimit-remaining') === '0' || res.headers.has('retry-after'));
    if (limited) throw new GitHubError('rate_limited', 'GitHub rate limit reached.', retryAfterSeconds(res));
    if (!res.ok) throw new GitHubError('upstream', `GitHub responded ${res.status}.`);
    let body;
    try {
        body = await res.json();
    } catch  {
        throw new GitHubError('upstream', 'GitHub sent an unreadable response.');
    }
    const errors = body.errors;
    if (errors?.some((e)=>e.type === 'RATE_LIMITED')) throw new GitHubError('rate_limited', 'GitHub rate limit reached.', retryAfterSeconds(res));
    if (errors?.some((e)=>e.type === 'NOT_FOUND')) throw new GitHubError('not_found', 'GitHub user not found.');
    const parsed = parseCollection(body);
    if (!parsed) throw new GitHubError('upstream', 'GitHub sent an unexpected response.');
    return {
        login: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GITHUB_LOGIN"],
        profileUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GITHUB_PROFILE_URL"],
        period: {
            kind: year === null ? 'rolling' : 'year',
            year
        },
        availableYears: parsed.years,
        calendar: parsed.calendar,
        fetchedAt: new Date().toISOString(),
        stale: false
    };
}
async function getContributions(year = null) {
    const token = process.env.GITHUB_TOKEN?.trim();
    if (!token) throw new GitHubError('not_configured', 'GitHub activity is not configured.');
    if (year !== null && !isValidYear(year)) throw new GitHubError('invalid_request', 'Unsupported year.');
    const key = year === null ? 'rolling' : String(year);
    const cached = lastGood.get(key);
    const serveStale = (error)=>{
        if (!cached) throw error;
        return {
            ...cached,
            stale: true
        };
    };
    if (Date.now() < blockedUntil) return serveStale(new GitHubError('rate_limited', 'GitHub rate limit reached.', Math.ceil((blockedUntil - Date.now()) / 1000)));
    try {
        const payload = await fetchFromGitHub(year, token);
        if (year !== null && !payload.availableYears.includes(year)) throw new GitHubError('year_unavailable', 'No GitHub activity for that year.');
        lastGood.set(key, payload);
        return payload;
    } catch (error) {
        if (!(error instanceof GitHubError)) throw new GitHubError('upstream', 'GitHub request failed.');
        if (error.code === 'rate_limited') blockedUntil = Date.now() + (error.retryAfter ?? 60) * 1000;
        // Only the code is logged: never the token, request or response.
        console.warn(`[github] contributions ${key}: ${error.code}`);
        if (error.code === 'upstream' || error.code === 'rate_limited') return serveStale(error);
        throw error;
    }
}
}),
"[project]/src/lib/github/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared by the website, the API route and the Expo app. Pure types: safe for every bundle.
__turbopack_context__.s([
    "GITHUB_LOGIN",
    ()=>GITHUB_LOGIN,
    "GITHUB_PROFILE_URL",
    ()=>GITHUB_PROFILE_URL
]);
const GITHUB_LOGIN = 'domwokorach';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_LOGIN}`;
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
];

//# sourceMappingURL=%5Broot-of-the-server%5D__03ed7uxzcben6._.js.map