module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/build/adapter/setup-node-env.external.js [external] (next/dist/build/adapter/setup-node-env.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/build/adapter/setup-node-env.external.js", () => require("next/dist/build/adapter/setup-node-env.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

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
"[externals]/next/dist/server/lib/incremental-cache/memory-cache.external.js [external] (next/dist/server/lib/incremental-cache/memory-cache.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/memory-cache.external.js", () => require("next/dist/server/lib/incremental-cache/memory-cache.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/shared-cache-controls.external.js [external] (next/dist/server/lib/incremental-cache/shared-cache-controls.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js", () => require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/router-utils/instrumentation-globals.external.js [external] (next/dist/server/lib/router-utils/instrumentation-globals.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/router-utils/instrumentation-globals.external.js", () => require("next/dist/server/lib/router-utils/instrumentation-globals.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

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
"[project]/src/lib/admin/constants.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Admin auth constants shared by the server code and the middleware (which can't import Node-only modules).
/** `__Host-` pins the cookie to this exact host over HTTPS with path=/ (browsers enforce it). Plain name in local dev over http. */ __turbopack_context__.s([
    "CSRF_HEADER",
    ()=>CSRF_HEADER,
    "HOME_PATH",
    ()=>HOME_PATH,
    "LOGIN_PATH",
    ()=>LOGIN_PATH,
    "SESSION_COOKIE",
    ()=>SESSION_COOKIE
]);
const SESSION_COOKIE = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 'portfolio_admin';
const CSRF_HEADER = 'x-csrf-token';
const LOGIN_PATH = '/admin/login';
const HOME_PATH = '/admin/comments';
}),
"[project]/src/lib/security-headers.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Content-Security-Policy for the portfolio. It is served in REPORT-ONLY mode first: browsers report what the
 * policy would have blocked (to /api/csp-report) without blocking anything, so it can be tuned against real traffic
 * before it is enforced. See SECURITY.md for the path to enforcement.
 *
 * Scripts still allow 'unsafe-inline': the site is statically rendered, so Next.js' inline bootstrap data and the
 * theme-init script cannot carry a per-request nonce. Moving to a nonce or hash policy means rendering pages
 * dynamically; that is a separate, deliberate change. Every other directive is restrictive.
 */ __turbopack_context__.s([
    "CSP_REPORT_PATH",
    ()=>CSP_REPORT_PATH,
    "buildContentSecurityPolicy",
    ()=>buildContentSecurityPolicy,
    "cspReportOnlyHeaders",
    ()=>cspReportOnlyHeaders,
    "s3Origins",
    ()=>s3Origins
]);
const CSP_REPORT_PATH = '/api/csp-report';
const unique = (values)=>[
        ...new Set(values.filter((v)=>Boolean(v)))
    ];
function s3Origins(env = process.env) {
    const endpoint = env.AWS_S3_ENDPOINT;
    const origins = [];
    if (endpoint) {
        try {
            origins.push(new URL(endpoint).origin);
        } catch  {}
    }
    const region = env.AWS_REGION;
    for (const bucket of [
        env.AWS_S3_BUCKET_NAME
    ]){
        if (bucket && region && /^[a-z0-9.-]{3,63}$/.test(bucket) && /^[a-z0-9-]+$/.test(region)) origins.push(`https://${bucket}.s3.${region}.amazonaws.com`);
    }
    return origins;
}
function buildContentSecurityPolicy({ development = ("TURBOPACK compile-time value", "development") !== 'production', env = process.env } = {}) {
    const cloudinary = 'https://res.cloudinary.com';
    /** Weather icons shown in the contact section (observed as a real violation in the first report-only sweep). */ const meteocons = 'https://cdn.meteocons.com';
    const directives = {
        'default-src': [
            "'self'"
        ],
        // 'wasm-unsafe-eval' lets the Draco/WebAssembly decoders compile; 'unsafe-eval' is development-only (React refresh).
        'script-src': unique([
            "'self'",
            "'unsafe-inline'",
            "'wasm-unsafe-eval'",
            development && "'unsafe-eval'"
        ]),
        // Inline styles: Next.js, Motion and the SVG graph set style attributes; the sandboxed email previews carry inline CSS.
        'style-src': [
            "'self'",
            "'unsafe-inline'"
        ],
        'img-src': [
            "'self'",
            'data:',
            'blob:',
            cloudinary,
            meteocons
        ],
        'media-src': [
            "'self'",
            'blob:',
            cloudinary
        ],
        'font-src': [
            "'self'",
            'data:'
        ],
        // Browser-side requests go to this origin; presigned S3 uploads go to the bucket.
        'connect-src': unique([
            "'self'",
            ...s3Origins(env),
            development && 'ws:'
        ]),
        'worker-src': [
            "'self'",
            'blob:'
        ],
        // PDF certificate previews and the sandboxed email previews (srcdoc) are same-origin frames.
        'frame-src': [
            "'self'"
        ],
        'frame-ancestors': [
            "'self'"
        ],
        'object-src': [
            "'none'"
        ],
        'base-uri': [
            "'self'"
        ],
        'form-action': [
            "'self'"
        ],
        'manifest-src': [
            "'self'"
        ],
        'report-uri': [
            CSP_REPORT_PATH
        ],
        'report-to': [
            'csp'
        ]
    };
    return Object.entries(directives).map(([name, values])=>`${name} ${values.join(' ')}`).join('; ');
}
function cspReportOnlyHeaders(options) {
    return [
        {
            key: 'Content-Security-Policy-Report-Only',
            value: buildContentSecurityPolicy(options)
        },
        {
            key: 'Reporting-Endpoints',
            value: `csp="${CSP_REPORT_PATH}"`
        }
    ];
}
}),
"[project]/src/proxy.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "proxy",
    ()=>proxy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/admin/constants.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2d$headers$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/security-headers.ts [middleware] (ecmascript)");
;
;
;
function proxy(request) {
    const { pathname, search } = request.nextUrl;
    const production = ("TURBOPACK compile-time value", "development") === 'production';
    // HTTPS only in production (the platform normally does this already; this makes it explicit for /admin).
    if (production && request.headers.get('x-forwarded-proto') === 'http') //TURBOPACK unreachable
    ;
    let response;
    const isPage = !pathname.startsWith('/api/');
    if (isPage && pathname !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["LOGIN_PATH"] && !request.cookies.has(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["SESSION_COOKIE"])) {
        const url = request.nextUrl.clone();
        url.pathname = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$admin$2f$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["LOGIN_PATH"];
        url.search = '';
        url.searchParams.set('next', `${pathname}${search}`);
        response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(url);
    } else {
        response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('Referrer-Policy', 'same-origin');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // The admin area never embeds frames, so it is stricter than the public site; still report-only.
    for (const { key, value } of (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2d$headers$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["cspReportOnlyHeaders"])())response.headers.set(key, key === 'Content-Security-Policy-Report-Only' ? value.replace("frame-src 'self'", "frame-src 'self'").replace("frame-ancestors 'self'", "frame-ancestors 'none'") : value);
    return response;
}
const config = {
    matcher: [
        '/admin',
        '/admin/:path*',
        '/api/admin/:path*'
    ]
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1j_pr-d7lk2jq._.js.map