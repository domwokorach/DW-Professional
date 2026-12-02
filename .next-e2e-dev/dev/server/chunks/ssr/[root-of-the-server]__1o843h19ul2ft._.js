module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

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
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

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
"[project]/src/components/animations/MotionProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MotionProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reveal$2d$timeline$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/reveal-timeline.ts [app-ssr] (ecmascript)");
'use client';
;
;
function MotionProvider() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const html = document.documentElement;
        // Strict Mode (development) runs mount → teardown → mount, and teardown disarms the page, which
        // would leave the second run with nothing to drive. Re-arm only what this provider itself disarmed.
        if (rearm && html.dataset.reveal === 'off') html.dataset.reveal = 'armed';
        rearm = false;
        const wasArmed = html.dataset.reveal === 'armed';
        const stop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reveal$2d$timeline$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["startRevealTimeline"])();
        return ()=>{
            stop();
            rearm = wasArmed;
        };
    }, []);
    return null;
}
let rearm = false;
}),
"[project]/src/components/christmas/index.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SnowfallLayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
// Far to near: smaller, slower and fainter flakes sit behind larger, faster ones. Sizes are diameters in px.
const LAYERS = [
    {
        count: 0.5,
        size: [
            2,
            4
        ],
        speed: [
            18,
            30
        ],
        alpha: [
            0.55,
            0.8
        ],
        sway: [
            4,
            10
        ],
        glow: false
    },
    {
        count: 0.33,
        size: [
            4,
            6
        ],
        speed: [
            32,
            50
        ],
        alpha: [
            0.7,
            0.9
        ],
        sway: [
            8,
            18
        ],
        glow: false
    },
    {
        count: 0.17,
        size: [
            6,
            8
        ],
        speed: [
            52,
            78
        ],
        alpha: [
            0.85,
            1
        ],
        sway: [
            14,
            28
        ],
        glow: true
    }
];
const rand = (a, b)=>a + Math.random() * (b - a);
/** Pre-renders one flake so the frame loop only needs drawImage (no per-frame gradients or shadow blur).
 *  A white core reads as snow on any background; on light themes a soft cool-grey rim keeps it visible. */ function makeSprite(dark, glow) {
    const s = 64, m = s / 2;
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const g = c.getContext('2d');
    const halo = g.createRadialGradient(m, m, 0, m, m, m);
    const rim = dark ? '255,255,255' : '110,140,185';
    halo.addColorStop(0, `rgba(${rim},${glow ? 0.7 : 0.55})`);
    halo.addColorStop(0.3, `rgba(${rim},${dark ? 0.25 : 0.4})`);
    halo.addColorStop(1, `rgba(${rim},0)`);
    g.fillStyle = halo;
    g.fillRect(0, 0, s, s);
    const core = g.createRadialGradient(m, m, 0, m, m, m * 0.34);
    core.addColorStop(0, 'rgba(255,255,255,1)');
    core.addColorStop(0.8, 'rgba(255,255,255,0.95)');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = core;
    g.fillRect(0, 0, s, s);
    return c;
}
function SnowfallLayer() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        let w = 0, h = 0, dpr = 1, raf = 0, last = 0, wind = 0, windT = 0;
        let flakes = [];
        let sprites = [];
        const buildSprites = ()=>{
            const dark = document.documentElement.getAttribute('data-theme') === 'dark';
            sprites = LAYERS.map((l)=>makeSprite(dark, l.glow));
        };
        const spawn = (layer, anywhere)=>{
            const l = LAYERS[layer];
            return {
                x: rand(0, w),
                y: anywhere ? rand(0, h) : rand(-20, -4),
                layer,
                r: rand(l.size[0], l.size[1]) / 2,
                vy: rand(...l.speed),
                alpha: rand(...l.alpha),
                amp: rand(...l.sway),
                freq: rand(0.25, 0.7),
                phase: rand(0, Math.PI * 2)
            };
        };
        const build = ()=>{
            w = window.innerWidth;
            h = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const total = w < 640 ? 55 : w < 1024 ? 85 : 140;
            flakes = LAYERS.flatMap((l, i)=>Array.from({
                    length: Math.round(total * l.count)
                }, ()=>spawn(i, true)));
        };
        const frame = (now)=>{
            const dt = Math.min((now - (last || now)) / 1000, 0.05);
            last = now;
            windT += dt;
            wind = Math.sin(windT * 0.15) * 12 + Math.sin(windT * 0.37) * 5; // gentle, slowly changing breeze (px/s)
            ctx.clearRect(0, 0, w, h);
            for (const f of flakes){
                f.y += f.vy * dt;
                const drift = Math.sin(windT * f.freq + f.phase) * f.amp;
                f.x += (wind * (0.5 + f.layer * 0.4) + drift * 0.6) * dt;
                if (f.y > h + f.r * 4) Object.assign(f, spawn(f.layer, false)); // regenerate above the viewport
                if (f.x < -20) f.x = w + 20;
                else if (f.x > w + 20) f.x = -20;
                const d = f.r * 2.9; // sprite half-size; the white core is ~34% of it, i.e. the flake's nominal diameter
                ctx.globalAlpha = f.alpha;
                ctx.drawImage(sprites[f.layer], f.x - d, f.y - d, d * 2, d * 2);
            }
            raf = requestAnimationFrame(frame);
        };
        const stop = ()=>{
            cancelAnimationFrame(raf);
            raf = 0;
            last = 0;
        };
        const start = ()=>{
            if (raf || reduce.matches || document.hidden) return;
            raf = requestAnimationFrame(frame);
        };
        const sync = ()=>{
            stop();
            ctx.clearRect(0, 0, w, h);
            start();
        };
        buildSprites();
        build();
        start();
        const onResize = ()=>{
            build();
        };
        const themeObserver = new MutationObserver(buildSprites);
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: [
                'data-theme'
            ]
        });
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', sync);
        reduce.addEventListener('change', sync);
        return ()=>{
            stop();
            themeObserver.disconnect();
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', sync);
            reduce.removeEventListener('change', sync);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "xm-snow",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/christmas/index.tsx",
        lineNumber: 126,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/layout/FooterActions.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/consent.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/scroll.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function FooterActions() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "site-footer__actions",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "footer-link site-footer__textbutton",
                onClick: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resetCookieConsent"],
                children: "Cookie preferences"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterActions.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "site-footer__top",
                onClick: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scrollToTop"],
                "aria-label": "Back to top",
                children: "↑"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterActions.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterActions.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/privacy/CookieConsent.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CookieConsent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/consent.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const SHOW_DELAY_MS = 700;
const EXIT_MS = 320;
function CookieConsent() {
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('hidden');
    const rejectRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const focusOnShow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timers = [];
        const show = (delay)=>{
            timers.push(setTimeout(()=>{
                setPhase('enter');
                // Two frames so the initial (hidden) styles apply before transitioning in.
                requestAnimationFrame(()=>requestAnimationFrame(()=>setPhase('shown')));
            }, delay));
        };
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getConsent"])() === null) show(SHOW_DELAY_MS);
        const off = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["onConsentOpen"])(()=>{
            focusOnShow.current = true;
            show(0);
        });
        return ()=>{
            off();
            timers.forEach(clearTimeout);
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase === 'shown' && focusOnShow.current) {
            focusOnShow.current = false;
            rejectRef.current?.focus();
        }
    }, [
        phase
    ]);
    const choose = (value)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setConsent"])(value);
        setPhase('leave');
        setTimeout(()=>setPhase('hidden'), EXIT_MS);
    };
    if (phase === 'hidden') return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `cookie-consent is-${phase}`,
        role: "region",
        "aria-labelledby": "cookie-consent-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "cookie-consent-title",
                className: "cookie-consent__title",
                children: "Privacy & cookies"
            }, void 0, false, {
                fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "cookie-consent__text",
                children: [
                    "This site only uses what it needs to work. Any optional cookies, such as analytics, stay off unless you accept.",
                    ' ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/cookies",
                        className: "cookie-consent__link",
                        children: "Cookie policy"
                    }, void 0, false, {
                        fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cookie-consent__actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: rejectRef,
                        type: "button",
                        className: "cookie-reject",
                        onClick: ()=>choose('rejected'),
                        children: "Reject all"
                    }, void 0, false, {
                        fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "cookie-accept",
                        onClick: ()=>choose('accepted'),
                        children: "Accept all"
                    }, void 0, false, {
                        fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/privacy/CookieConsent.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/privacy/CookieConsent.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/privacy/CookiePreferences.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CookiePreferences
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/consent.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const LABEL = {
    accepted: 'Accepted all',
    rejected: 'Rejected all'
};
function CookiePreferences() {
    // undefined on the server and during hydration, then the stored choice.
    const consent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])((notify)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["onConsentChange"])(notify), __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getConsent"], ()=>undefined);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cookie-prefs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "cookie-prefs__status",
                "aria-live": "polite",
                children: [
                    "Your current choice: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: consent === undefined ? '…' : consent ? LABEL[consent] : 'Not chosen yet'
                    }, void 0, false, {
                        fileName: "[project]/src/components/privacy/CookiePreferences.tsx",
                        lineNumber: 20,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/privacy/CookiePreferences.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "cookie-prefs__button",
                onClick: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$consent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resetCookieConsent"],
                children: "Cookie preferences"
            }, void 0, false, {
                fileName: "[project]/src/components/privacy/CookiePreferences.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/privacy/CookiePreferences.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/animation-tokens.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Slide in / out timeline animation — the one source of truth for timing, displacement and easing.
 *
 * Platform-neutral on purpose: no DOM, no React, no React Native, so the website, the Expo web build
 * and the native app all read the same numbers. `src/styles/reveal.css` mirrors them as custom
 * properties for the web implementation; `tests/animation-tokens.test.ts` fails if the two drift.
 */ __turbopack_context__.s([
    "animationTokens",
    ()=>animationTokens,
    "cssEasing",
    ()=>cssEasing
]);
const animationTokens = {
    /** Entrance 600–750ms, exit 350–450ms. */ duration: {
        enter: 700,
        exit: 400
    },
    /** Travel distance. `compact*` apply below the `compact` breakpoint (phones). */ displacement: {
        y: 32,
        x: 48,
        compactY: 20,
        compactX: 24
    },
    /** Delay between related children. */ stagger: 100,
    /** Longest stagger chain, so the last card in a long list never waits noticeably. */ maxStaggerSteps: 8,
    /** Share of an element that must be inside the viewport before it enters. */ threshold: 0.2,
    /** …capped for elements taller than the viewport, as a share of the viewport height. */ viewportThreshold: 0.18,
    /** Visible sliver (px) at which a leaving element starts its exit; below this it is already gone. */ exitEdge: 24,
    /** Exit travel as a share of the entrance displacement, so leaving feels lighter than arriving. */ exitScale: 0.6,
    easing: {
        /** cubic-bezier(0.22, 1, 0.36, 1) */ enter: [
            0.22,
            1,
            0.36,
            1
        ],
        /** cubic-bezier(0.4, 0, 1, 1) */ exit: [
            0.4,
            0,
            1,
            1
        ]
    },
    /** Phone breakpoint, matching the stylesheets' `max-width:720px` queries. */ compact: 720,
    /** If the orchestrator never mounts, the bootstrap script shows everything again after this. */ failsafeMs: 3000
};
const cssEasing = (curve)=>`cubic-bezier(${curve.join(',')})`;
}),
"[project]/src/lib/consent.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Cookie / privacy consent state. The site currently sets no cookies and loads no analytics or
// tracking; this module is the single gate any optional script must go through if one is added.
__turbopack_context__.s([
    "CONSENT_KEY",
    ()=>CONSENT_KEY,
    "getConsent",
    ()=>getConsent,
    "onConsentChange",
    ()=>onConsentChange,
    "onConsentOpen",
    ()=>onConsentOpen,
    "resetCookieConsent",
    ()=>resetCookieConsent,
    "setConsent",
    ()=>setConsent,
    "whenConsented",
    ()=>whenConsented
]);
const CONSENT_KEY = 'portfolio-cookie-consent';
const CHANGE_EVENT = 'portfolio-consent-change';
const OPEN_EVENT = 'portfolio-consent-open';
function getConsent() {
    try {
        const value = window.localStorage.getItem(CONSENT_KEY);
        return value === 'accepted' || value === 'rejected' ? value : null;
    } catch  {
        return null;
    }
}
function setConsent(value) {
    try {
        window.localStorage.setItem(CONSENT_KEY, value);
    } catch  {
    // Private mode / blocked storage: the choice still applies for this page view.
    }
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, {
        detail: value
    }));
}
function resetCookieConsent() {
    try {
        window.localStorage.removeItem(CONSENT_KEY);
    } catch  {
    // ignore
    }
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, {
        detail: null
    }));
    window.dispatchEvent(new Event(OPEN_EVENT));
}
function onConsentChange(callback) {
    const handler = (e)=>callback(e.detail);
    window.addEventListener(CHANGE_EVENT, handler);
    return ()=>window.removeEventListener(CHANGE_EVENT, handler);
}
function onConsentOpen(callback) {
    window.addEventListener(OPEN_EVENT, callback);
    return ()=>window.removeEventListener(OPEN_EVENT, callback);
}
function whenConsented(load) {
    let done = false;
    const run = ()=>{
        if (!done) {
            done = true;
            load();
        }
    };
    if (getConsent() === 'accepted') {
        run();
        return ()=>{};
    }
    return onConsentChange((consent)=>{
        if (consent === 'accepted') run();
    });
}
}),
"[project]/src/lib/reveal-geometry.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "revealGeometry",
    ()=>revealGeometry,
    "visibleHeight",
    ()=>visibleHeight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation-tokens.ts [app-ssr] (ecmascript)");
;
const SHARE = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].threshold;
const VIEWPORT_SHARE = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].viewportThreshold;
function visibleHeight(box, viewport) {
    'worklet';
    return Math.min(box.top + box.height, viewport) - Math.max(box.top, 0);
}
function revealGeometry(box, viewport, visible) {
    'worklet';
    const need = Math.max(1, Math.min(box.height * SHARE, viewport * VIEWPORT_SHARE));
    return {
        onScreen: visible >= need,
        from: box.top + box.height / 2 > viewport / 2 ? 'below' : 'above'
    };
}
}),
"[project]/src/lib/reveal-timeline.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "startRevealTimeline",
    ()=>startRevealTimeline
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation-tokens.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reveal$2d$geometry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/reveal-geometry.ts [app-ssr] (ecmascript)");
;
;
const SELECTOR = '[data-reveal]';
const REDUCED = '(prefers-reduced-motion: reduce)';
/** Variants whose hidden offset is vertical, and so follow the direction of travel. */ const VERTICAL = new Set([
    'up',
    'down',
    ''
]);
function startRevealTimeline() {
    const html = document.documentElement;
    const motion = typeof window.matchMedia === 'function' ? window.matchMedia(REDUCED) : null;
    const disarm = ()=>{
        html.dataset.reveal = 'off';
    };
    // The inline bootstrap arms the hidden state before the first paint. No "armed" means reduced
    // motion, no bootstrap, or its failsafe already fired — in all three cases the page stays as served.
    if (html.dataset.reveal !== 'armed') return ()=>{};
    if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) {
        disarm();
        return ()=>{};
    }
    const steps = new WeakMap();
    const tracked = new Set();
    const viewport = ()=>window.innerHeight || html.clientHeight;
    /** The shared rule (src/lib/reveal-geometry.ts), fed the observer's own measurements. */ const geometry = (entry)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$reveal$2d$geometry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["revealGeometry"])({
            top: entry.boundingClientRect.top,
            height: entry.boundingClientRect.height
        }, entry.rootBounds?.height || viewport(), entry.intersectionRect.height);
    const apply = (el, next, from, step)=>{
        if (el.dataset.revealState === next) return;
        if (next === 'out' && (el.dataset.revealExit === 'none' || el.contains(document.activeElement))) return;
        if (VERTICAL.has(el.dataset.reveal ?? '')) el.dataset.revealFrom = from;
        const delay = next === 'in' ? (steps.get(el) ?? step) * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].stagger : 0;
        el.style.setProperty('--rv-delay', `${Math.min(delay, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].maxStaggerSteps * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].stagger)}ms`);
        el.dataset.revealState = next;
    };
    const observer = new IntersectionObserver((entries)=>{
        const entering = [];
        for (const entry of entries){
            const { onScreen, from } = geometry(entry);
            if (entry.isIntersecting && onScreen) entering.push(entry);
            else if (!entry.isIntersecting || entry.intersectionRect.height <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].exitEdge) {
                apply(entry.target, 'out', from, 0);
            }
        }
        // Document order, so a row of cards arrives top-to-bottom rather than in observer order.
        entering.sort((a, b)=>a.boundingClientRect.top - b.boundingClientRect.top).forEach((entry, index)=>apply(entry.target, 'in', geometry(entry).from, index));
    }, {
        threshold: [
            0,
            0.01,
            0.02,
            0.05,
            0.1,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation$2d$tokens$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animationTokens"].threshold,
            0.4
        ],
        rootMargin: '0px'
    });
    const track = (el, initial)=>{
        if (tracked.has(el)) return;
        tracked.add(el);
        const order = Number(el.dataset.revealOrder);
        if (Number.isFinite(order)) steps.set(el, Math.max(0, order));
        // On the first pass everything is hidden already (the armed rules), so writing the state changes
        // nothing on screen and the observer's first callback is what animates. Later arrivals keep the
        // state they were served with — visible — and join the timeline when they next cross.
        if (initial) el.dataset.revealState = 'out';
        observer.observe(el);
    };
    const scan = (root, initial)=>{
        if (root instanceof HTMLElement && root.matches(SELECTOR)) track(root, initial);
        root.querySelectorAll(SELECTOR).forEach((el)=>track(el, initial));
    };
    const forget = (el)=>{
        if (tracked.delete(el)) observer.unobserve(el);
        el.querySelectorAll(SELECTOR).forEach((child)=>{
            if (tracked.delete(child)) observer.unobserve(child);
        });
    };
    scan(document.body, true);
    // A transition only runs once its property is already in effect, so arm the transitioning rules
    // while everything is still hidden; the first state change after this is the one that animates.
    html.dataset.reveal = 'ready';
    const mutations = new MutationObserver((records)=>{
        for (const record of records){
            for (const node of record.addedNodes)if (node.nodeType === Node.ELEMENT_NODE) scan(node, false);
            for (const node of record.removedNodes)if (node.nodeType === Node.ELEMENT_NODE) forget(node);
        }
    });
    mutations.observe(document.body, {
        childList: true,
        subtree: true
    });
    const stop = ()=>{
        observer.disconnect();
        mutations.disconnect();
        tracked.clear();
        motion?.removeEventListener('change', onPreference);
    };
    // Turning Reduce Motion on mid-visit shows everything at once and stops the timeline.
    function onPreference(event) {
        if (event.matches) {
            stop();
            disarm();
        }
    }
    motion?.addEventListener('change', onPreference);
    return ()=>{
        stop();
        disarm();
    };
}
}),
"[project]/src/lib/scroll.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scrollToSection",
    ()=>scrollToSection,
    "scrollToTop",
    ()=>scrollToTop
]);
/** Smooth unless the visitor asked for reduced motion, in which case the page jumps straight there. */ const behavior = ()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const scrollToSection = (label)=>document.getElementById(label.toLowerCase())?.scrollIntoView({
        behavior: behavior()
    });
const scrollToTop = ()=>window.scrollTo({
        top: 0,
        behavior: behavior()
    });
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1o843h19ul2ft._.js.map