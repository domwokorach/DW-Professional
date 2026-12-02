(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/config/hero-rig.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Layered hero rig (public/hero-rig). Every layer is a transparent PNG on the same canvas as `manifest.json`'s
 * width × height. Stacking, bottom first: background, body (no head or neck, collar painted complete), neck,
 * eyes (larger than the sockets so the iris can slide under the lids), head (sockets cut out), eyelids (closed-lid
 * plate, faded in for blinks). Pivot and eye travel are in canvas pixels.
 */ __turbopack_context__.s([
    "HERO_RIG_DIR",
    ()=>HERO_RIG_DIR,
    "HERO_RIG_LIMITS",
    ()=>HERO_RIG_LIMITS,
    "isHeroRigManifest",
    ()=>isHeroRigManifest
]);
const HERO_RIG_DIR = '/hero-rig';
const HERO_RIG_LIMITS = {
    /** Horizontal turn, degrees each way. */ yaw: 15,
    /** Vertical tilt, degrees each way. */ pitch: 10,
    /** Sideways roll that accompanies a turn, as a share of the yaw. */ roll: 0.2,
    /** The head lags the eyes by this many ms. */ headDelay: 80
};
function isHeroRigManifest(value) {
    const m = value;
    const num = (n)=>typeof n === 'number' && Number.isFinite(n);
    return Boolean(m && num(m.width) && num(m.height) && m.width > 0 && m.height > 0 && num(m.pivot?.x) && num(m.pivot?.y) && num(m.eyeTravel?.x) && num(m.eyeTravel?.y) && [
        'background',
        'body',
        'neck',
        'head',
        'eyes',
        'eyelids'
    ].every((k)=>typeof m.layers?.[k] === 'string'));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/hero.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Hero character: transparent cut-outs (public/hero, alpha WebP) layered over the hero scene. The body is one fixed
 * render, 500×941, with the head area above the collar removed; it never changes or moves. The head is a separate
 * cut-out in the head box (x 130, y 0, 260×290 px of the body; placed in hero.css): `centre` is the body render's own
 * head, and each other direction is a head-and-shoulders cut-out from another render, fitted to the body's collar and
 * shoulders, stacked in the same box and blended in through a mask that is solid over the head and fades out across
 * the collar and shoulders. Their sizes differ by a few pixels; each is stretched to the box, which is the fitted scale.
 */ __turbopack_context__.s([
    "HERO_BODY",
    ()=>HERO_BODY,
    "HERO_HEADS",
    ()=>HERO_HEADS,
    "HERO_HEAD_CENTRE",
    ()=>HERO_HEAD_CENTRE,
    "HERO_LOOK_FADE",
    ()=>HERO_LOOK_FADE,
    "HERO_LOOK_ZONES",
    ()=>HERO_LOOK_ZONES,
    "heroAlt",
    ()=>heroAlt
]);
const HERO_BODY = '/hero/body.webp';
const HERO_HEAD_CENTRE = '/hero/head-centre.webp';
const HERO_HEADS = {
    upLeft: '/hero/head-upLeft.webp',
    up: '/hero/head-up.webp',
    upRight: '/hero/head-upRight.webp',
    left: '/hero/head-left.webp',
    right: '/hero/head-right.webp',
    downLeft: '/hero/head-downLeft.webp',
    down: '/hero/head-down.webp',
    downRight: '/hero/head-downRight.webp'
};
const heroAlt = 'DOMINIC 3D character';
const HERO_LOOK_ZONES = {
    deadZone: 0.16,
    hysteresis: 0.03,
    angleHysteresis: 8
};
const HERO_LOOK_FADE = 150;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$legal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/legal.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hero.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/portfolio-access.ts [app-client] (ecmascript)");
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/legal.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Facts the legal pages rely on. Values set to null are operational details that aren't
 * known from the code (they depend on where and how the site is run); the pages show them as
 * "to be confirmed" rather than guessing. Fill them in before publishing.
 */ __turbopack_context__.s([
    "legal",
    ()=>legal,
    "legalLinks",
    ()=>legalLinks
]);
const legal = {
    owner: 'DOMINIC',
    location: 'London, United Kingdom',
    lastUpdated: '5 October 2026',
    /** Company that hosts the site and may keep standard server/access logs, e.g. "Vercel Inc.". */ hostingProvider: 'Vercel Inc.',
    /** How long enquiries are kept: the emails, the saved database copy, and any file stored in S3. */ enquiryRetention: '12 months'
};
const legalLinks = [
    {
        label: 'Terms and Conditions',
        href: '/terms'
    },
    {
        label: 'Privacy',
        href: '/privacy'
    },
    {
        label: 'Cookie',
        href: '/cookies'
    },
    {
        label: 'Accessibility and disability',
        href: '/accessibility'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/media.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Media queries shared by components (keep in sync with the breakpoints in src/styles). */ __turbopack_context__.s([
    "media",
    ()=>media
]);
const media = {
    tablet: '(max-width: 1050px)',
    phone: '(max-width: 720px)',
    /** A foldable/dual-screen device spanning both screens side by side (e.g. Surface Duo). */ dualScreen: '(horizontal-viewport-segments: 2)',
    reducedMotion: '(prefers-reduced-motion: reduce)',
    /** A mouse or trackpad (not touch), so there is a pointer to follow. */ finePointer: '(hover: hover) and (pointer: fine)'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/portfolio-access.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CONTACT_EMAIL",
    ()=>CONTACT_EMAIL,
    "DEVELOPER_ID_SCAN_PATH",
    ()=>DEVELOPER_ID_SCAN_PATH,
    "DEVELOPER_ID_SCAN_URL",
    ()=>DEVELOPER_ID_SCAN_URL,
    "PORTFOLIO_ACCESS_PATH",
    ()=>PORTFOLIO_ACCESS_PATH,
    "PORTFOLIO_ACCESS_URL",
    ()=>PORTFOLIO_ACCESS_URL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-client] (ecmascript)");
;
const PORTFOLIO_ACCESS_PATH = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HOME"]}/portfolio-access`;
/**
 * Absolute address encoded in the QR code. Phones scan it away from this site, so it can't be relative.
 * NEXT_PUBLIC_SITE_URL wins; in production without it the live domain is used so the code never points
 * at localhost. (In development it points at localhost:3000, which a phone can't reach: to test a real
 * scan on the local network, set NEXT_PUBLIC_SITE_URL to http://<your-computer's-IP>:3000.)
 */ const origin = (("TURBOPACK compile-time value", "https://www.dominicwokorach.me") || (("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 'http://localhost:3000')).replace(/\/+$/, '');
const PORTFOLIO_ACCESS_URL = `${origin}${PORTFOLIO_ACCESS_PATH}`;
const CONTACT_EMAIL = 'dominic.wokorach-o@outlook.com';
const DEVELOPER_ID_SCAN_PATH = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HOME"]}/developer-id/scan`;
const DEVELOPER_ID_SCAN_URL = `${origin}${DEVELOPER_ID_SCAN_PATH}`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/config/site.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HOME",
    ()=>HOME,
    "navItems",
    ()=>navItems,
    "site",
    ()=>site
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-client] (ecmascript)");
;
const site = {
    title: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name} — ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].jobTitle}`,
    description: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profileDescription"],
    /** Public origin, used for canonical URLs and metadata. Set NEXT_PUBLIC_SITE_URL in production. */ url: ("TURBOPACK compile-time value", "https://www.dominicwokorach.me") || 'http://localhost:3000'
};
const HOME = '/en-gb';
const navItems = [
    'About',
    'Skills',
    'Work',
    'Experience',
    'Education',
    'Achievements',
    'Contact'
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$active$2d$section$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-active-section.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reveal-once.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$stagger$2d$reveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-stagger-reveal.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-icon-trigger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$handle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-icon-handle.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$is$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-is-in-view.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-active-section.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActiveSection",
    ()=>useActiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useActiveSection(labels, initial) {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActiveSection.useEffect": ()=>{
            const byId = new Map(labels.map({
                "useActiveSection.useEffect": (l)=>[
                        l.toLowerCase(),
                        l
                    ]
            }["useActiveSection.useEffect"]));
            const ratios = new Map();
            const observer = new IntersectionObserver({
                "useActiveSection.useEffect": (entries)=>{
                    // Pixels of each section inside the band (not intersectionRatio, which penalises long sections).
                    for (const e of entries)ratios.set(e.target.id, e.isIntersecting ? e.intersectionRect.height : 0);
                    let best;
                    let bestRatio = 0;
                    ratios.forEach({
                        "useActiveSection.useEffect": (r, id)=>{
                            if (r > bestRatio) {
                                best = id;
                                bestRatio = r;
                            }
                        }
                    }["useActiveSection.useEffect"]);
                    const label = best && byId.get(best);
                    if (label) setActive(label);
                }
            }["useActiveSection.useEffect"], {
                rootMargin: '-20% 0px -60% 0px',
                threshold: [
                    0,
                    0.05,
                    0.1,
                    0.2,
                    0.35,
                    0.5,
                    0.75,
                    1
                ]
            });
            byId.forEach({
                "useActiveSection.useEffect": (_, id)=>{
                    const el = document.getElementById(id);
                    if (el) observer.observe(el);
                }
            }["useActiveSection.useEffect"]);
            return ({
                "useActiveSection.useEffect": ()=>observer.disconnect()
            })["useActiveSection.useEffect"];
        }
    }["useActiveSection.useEffect"], [
        labels
    ]);
    return active;
}
_s(useActiveSection, "lb8qFCOzWZwpv3DIHvhjJDpdKho=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-icon-handle.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIconHandle",
    ()=>useIconHandle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useIconHandle() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useIconHandle.useEffect": ()=>({
                "useIconHandle.useEffect": ()=>clearTimeout(timer.current)
            })["useIconHandle.useEffect"]
    }["useIconHandle.useEffect"], []);
    const start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useIconHandle.useCallback[start]": ()=>{
            if (!reduce) ref.current?.startAnimation();
        }
    }["useIconHandle.useCallback[start]"], [
        reduce
    ]);
    const stop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useIconHandle.useCallback[stop]": ()=>{
            clearTimeout(timer.current);
            ref.current?.stopAnimation();
        }
    }["useIconHandle.useCallback[stop]"], []);
    const bind = {
        onPointerEnter: (e)=>{
            if (e.pointerType !== 'touch') start();
        },
        onPointerLeave: (e)=>{
            if (e.pointerType !== 'touch') stop();
        },
        onPointerDown: (e)=>{
            if (e.pointerType !== 'touch') return;
            start();
            clearTimeout(timer.current);
            timer.current = setTimeout(stop, 800);
        },
        onFocus: (e)=>{
            if (e.target.matches(':focus-visible')) start();
        },
        onBlur: stop
    };
    return {
        ref,
        bind
    };
}
_s(useIconHandle, "PlbRNYJ8WB2v+8SNgN3Eazx4LUw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-icon-trigger.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIconTrigger",
    ()=>useIconTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useIconTrigger() {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useIconTrigger.useEffect": ()=>({
                "useIconTrigger.useEffect": ()=>clearTimeout(timer.current)
            })["useIconTrigger.useEffect"]
    }["useIconTrigger.useEffect"], []);
    const on = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useIconTrigger.useCallback[on]": ()=>{
            if (!reduce) setActive(true);
        }
    }["useIconTrigger.useCallback[on]"], [
        reduce
    ]);
    const off = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useIconTrigger.useCallback[off]": ()=>{
            clearTimeout(timer.current);
            setActive(false);
        }
    }["useIconTrigger.useCallback[off]"], []);
    const bind = {
        onPointerEnter: (e)=>{
            if (e.pointerType !== 'touch') on();
        },
        onPointerLeave: (e)=>{
            if (e.pointerType !== 'touch') off();
        },
        onPointerDown: (e)=>{
            if (e.pointerType !== 'touch') return;
            on();
            clearTimeout(timer.current);
            timer.current = setTimeout(off, 700);
        },
        onFocus: (e)=>{
            if (e.target.matches(':focus-visible')) on();
        },
        onBlur: off
    };
    return {
        active,
        bind
    };
}
_s(useIconTrigger, "8+MU1wsoMcVNUdKRnOgml2wJGH4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-is-in-view.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIsInView",
    ()=>useIsInView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useIsInView(ref, options = {}) {
    _s();
    const { inView, inViewOnce = false, inViewMargin = '0px' } = options;
    const localRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImperativeHandle"](ref, {
        "useIsInView.useImperativeHandle": ()=>localRef.current
    }["useIsInView.useImperativeHandle"]);
    const inViewResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(localRef, {
        once: inViewOnce,
        margin: inViewMargin
    });
    const isInView = !inView || inViewResult;
    return {
        ref: localRef,
        isInView
    };
}
_s(useIsInView, "gApelHdE5IIlqY+llQf2nzQgXfg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useMediaQuery",
    ()=>useMediaQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useMediaQuery(query) {
    _s();
    const [matches, setMatches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useMediaQuery.useEffect": ()=>{
            const mq = window.matchMedia(query);
            const update = {
                "useMediaQuery.useEffect.update": ()=>setMatches(mq.matches)
            }["useMediaQuery.useEffect.update"];
            update();
            mq.addEventListener('change', update);
            return ({
                "useMediaQuery.useEffect": ()=>mq.removeEventListener('change', update)
            })["useMediaQuery.useEffect"];
        }
    }["useMediaQuery.useEffect"], [
        query
    ]);
    return matches;
}
_s(useMediaQuery, "/aV7jSECvYA0Ea4uAEPK2AzROhs=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useReducedMotionSafe",
    ()=>useReducedMotionSafe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const QUERY = '(prefers-reduced-motion: reduce)';
function subscribe(onChange) {
    const mql = window.matchMedia(QUERY);
    mql.addEventListener('change', onChange);
    return ()=>mql.removeEventListener('change', onChange);
}
function useReducedMotionSafe() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "useReducedMotionSafe.useSyncExternalStore": ()=>window.matchMedia(QUERY).matches
    }["useReducedMotionSafe.useSyncExternalStore"], {
        "useReducedMotionSafe.useSyncExternalStore": ()=>false
    }["useReducedMotionSafe.useSyncExternalStore"]);
}
_s(useReducedMotionSafe, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-reveal-once.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRevealOnce",
    ()=>useRevealOnce
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useRevealOnce(ref, prepare, play, threshold = 0.3) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRevealOnce.useEffect": ()=>{
            const el = ref.current;
            if (!el || !('IntersectionObserver' in window)) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            prepare(el);
            let cleanup;
            const io = new IntersectionObserver({
                "useRevealOnce.useEffect": ([entry])=>{
                    if (!entry.isIntersecting) return;
                    io.disconnect();
                    cleanup = play(el);
                }
            }["useRevealOnce.useEffect"], {
                threshold
            });
            io.observe(el);
            return ({
                "useRevealOnce.useEffect": ()=>{
                    io.disconnect();
                    cleanup?.();
                }
            })["useRevealOnce.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useRevealOnce.useEffect"], []);
}
_s(useRevealOnce, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-stagger-reveal.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useStaggerReveal",
    ()=>useStaggerReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useStaggerReveal(ref, selector, { stagger = 70, threshold = 0.12, rootMargin = '0px 0px -8% 0px' } = {}) {
    _s();
    const [enabled, setEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useStaggerReveal.useEffect": ()=>{
            const el = ref.current;
            if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
            setEnabled(true);
            const io = new IntersectionObserver({
                "useStaggerReveal.useEffect": (entries)=>{
                    entries.filter({
                        "useStaggerReveal.useEffect": (e)=>e.isIntersecting
                    }["useStaggerReveal.useEffect"]).forEach({
                        "useStaggerReveal.useEffect": (e, i)=>{
                            const item = e.target;
                            item.style.transitionDelay = `${i * stagger}ms`;
                            item.classList.add('is-visible');
                            io.unobserve(item);
                        }
                    }["useStaggerReveal.useEffect"]);
                }
            }["useStaggerReveal.useEffect"], {
                rootMargin,
                threshold
            });
            el.querySelectorAll(selector).forEach({
                "useStaggerReveal.useEffect": (item)=>io.observe(item)
            }["useStaggerReveal.useEffect"]);
            return ({
                "useStaggerReveal.useEffect": ()=>io.disconnect()
            })["useStaggerReveal.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useStaggerReveal.useEffect"], []);
    return enabled;
}
_s(useStaggerReveal, "KO045EdmUKRrcVNzr+fxbg9aW04=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/comments.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Comment rules shared by the browser form and the /api/comments route.
// The server re-runs every check and cleans the text; client validation is only for fast feedback.
__turbopack_context__.s([
    "AVATAR_ACCEPT",
    ()=>AVATAR_ACCEPT,
    "AVATAR_BAD_TYPE",
    ()=>AVATAR_BAD_TYPE,
    "AVATAR_MAX_BYTES",
    ()=>AVATAR_MAX_BYTES,
    "AVATAR_TOO_LARGE",
    ()=>AVATAR_TOO_LARGE,
    "AVATAR_TYPES",
    ()=>AVATAR_TYPES,
    "AVATAR_UNREADABLE",
    ()=>AVATAR_UNREADABLE,
    "COMMENT_MAX",
    ()=>COMMENT_MAX,
    "COMMENT_MIN",
    ()=>COMMENT_MIN,
    "COMPANY_MAX",
    ()=>COMPANY_MAX,
    "CONSENT_REQUIRED",
    ()=>CONSENT_REQUIRED,
    "CONSENT_TEXT",
    ()=>CONSENT_TEXT,
    "EMAIL_MAX",
    ()=>EMAIL_MAX,
    "NAME_MAX",
    ()=>NAME_MAX,
    "NAME_MIN",
    ()=>NAME_MIN,
    "avatarExtension",
    ()=>avatarExtension,
    "cleanComment",
    ()=>cleanComment,
    "cleanText",
    ()=>cleanText,
    "validateAvatar",
    ()=>validateAvatar,
    "validateComment",
    ()=>validateComment,
    "validateCommentField",
    ()=>validateCommentField
]);
const NAME_MIN = 2;
const NAME_MAX = 60;
const EMAIL_MAX = 254;
const COMPANY_MAX = 120;
const COMMENT_MIN = 10;
const COMMENT_MAX = 600;
const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
const AVATAR_TOO_LARGE = `Avatar image must be ${AVATAR_MAX_BYTES / 1024 / 1024} MB or smaller.`;
const AVATAR_BAD_TYPE = 'Please choose a JPG, PNG or WebP image.';
const AVATAR_UNREADABLE = 'That file can\u2019t be read as an image. Please choose another.';
const AVATAR_TYPES = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp'
};
const AVATAR_ACCEPT = Object.keys(AVATAR_TYPES).join(',');
const CONSENT_TEXT = 'I give permission for my submitted information to be used to review and moderate my comment.';
// Control characters (except tab/newline), zero-width and bidi-override characters: invisible, never wanted.
const INVISIBLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁠-⁤﻿]/g;
/** Anything that looks like an HTML/XML tag or comment. */ const MARKUP = /<\s*\/?\s*[a-z!?][^>]*>|<!--/i;
const LINK = /\b(?:https?:\/\/|www\.)\S+/i;
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
function cleanText(raw, multiline = false) {
    let s = String(raw ?? '').normalize('NFC').replace(INVISIBLE, '').replace(/\r\n?/g, '\n');
    if (multiline) {
        s = s.replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n');
    } else {
        s = s.replace(/\s+/g, ' ');
    }
    return s.trim();
}
function validateCommentField(field, raw) {
    const value = cleanText(raw, field === 'comment');
    if (value && MARKUP.test(value)) return 'Please use plain text only: HTML and markup aren’t allowed.';
    switch(field){
        case 'fullName':
            if (value.length < NAME_MIN) return 'Please enter your full name.';
            if (value.length > NAME_MAX) return `Please keep your name under ${NAME_MAX} characters.`;
            if (LINK.test(value)) return 'Please don’t include links in your name.';
            return;
        case 'email':
            if (!value) return 'Please enter your email address.';
            if (value.length > EMAIL_MAX || !EMAIL.test(value)) return 'Please enter a valid email address.';
            return;
        case 'company':
            if (value.length > COMPANY_MAX) return `Please keep this under ${COMPANY_MAX} characters.`;
            if (LINK.test(value)) return 'Please don’t include links here.';
            return;
        case 'comment':
            if (!value) return 'Please write your comment.';
            if (value.length < COMMENT_MIN) return `Please write at least ${COMMENT_MIN} characters.`;
            if (value.length > COMMENT_MAX) return `Please keep your comment under ${COMMENT_MAX} characters.`;
            if (LINK.test(value)) return 'Please don’t include links in your comment.';
            return;
    }
}
const CONSENT_REQUIRED = 'Please give permission so your comment can be reviewed.';
function validateComment(fields, consent) {
    const errors = {};
    Object.keys(fields).forEach((f)=>{
        const message = validateCommentField(f, fields[f]);
        if (message) errors[f] = message;
    });
    if (!consent) errors.consent = CONSENT_REQUIRED;
    return errors;
}
function cleanComment(fields) {
    return {
        fullName: cleanText(fields.fullName),
        email: cleanText(fields.email).toLowerCase(),
        company: cleanText(fields.company),
        comment: cleanText(fields.comment, true)
    };
}
const avatarExtension = (name)=>{
    const dot = name.lastIndexOf('.');
    return dot === -1 ? '' : name.slice(dot).toLowerCase();
};
const AVATAR_MIME = new Set(Object.values(AVATAR_TYPES));
function validateAvatar(file) {
    if (!(avatarExtension(file.name) in AVATAR_TYPES) || file.type && !AVATAR_MIME.has(file.type)) return AVATAR_BAD_TYPE;
    if (file.size <= 0) return 'That image looks empty. Please choose another.';
    if (file.size > AVATAR_MAX_BYTES) return AVATAR_TOO_LARGE;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/companies.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Company search types and helpers shared by the browser (Company field) and the server (search,
// verification and the contact route). No secrets or server imports here.
/** What the search and verify APIs return for one company: only what the Company field shows. */ __turbopack_context__.s([
    "COMPANY_RESULTS_MAX",
    ()=>COMPANY_RESULTS_MAX,
    "COMPANY_SEARCH_MAX",
    ()=>COMPANY_SEARCH_MAX,
    "COMPANY_SEARCH_MIN",
    ()=>COMPANY_SEARCH_MIN,
    "companiesHouseUrl",
    ()=>companiesHouseUrl,
    "companySearchKey",
    ()=>companySearchKey,
    "formatAddress",
    ()=>formatAddress,
    "formatCompanyStatus",
    ()=>formatCompanyStatus,
    "isCompanyNumber",
    ()=>isCompanyNumber,
    "normaliseCompanyNumber",
    ()=>normaliseCompanyNumber
]);
const COMPANY_SEARCH_MIN = 2;
const COMPANY_SEARCH_MAX = 60;
const COMPANY_RESULTS_MAX = 10;
/** Companies House numbers are 8 characters: digits, or a prefix such as SC, NI, OC or R0 plus digits (a few end in a letter). */ const COMPANY_NUMBER = /^[A-Z0-9]{8}$/;
function normaliseCompanyNumber(raw) {
    const v = raw.trim().toUpperCase().replace(/\s+/g, '');
    if (/^\d{1,8}$/.test(v)) return v.padStart(8, '0');
    const prefixed = /^([A-Z]{2})(\d{1,6})$/.exec(v);
    if (prefixed) return `${prefixed[1]}${prefixed[2].padStart(6, '0')}`;
    return COMPANY_NUMBER.test(v) ? v : null;
}
const isCompanyNumber = (v)=>COMPANY_NUMBER.test(v);
function companySearchKey(name) {
    return name.normalize('NFKD').replace(/\p{M}+/gu, '').toLowerCase().replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
/** Companies House status codes (live API) and dataset labels (CSV) → one display label. */ const STATUS_LABELS = {
    active: 'Active',
    dissolved: 'Dissolved',
    liquidation: 'Liquidation',
    receivership: 'Receivership',
    administration: 'In administration',
    'in administration': 'In administration',
    'voluntary-arrangement': 'Voluntary arrangement',
    'voluntary arrangement': 'Voluntary arrangement',
    'converted-closed': 'Converted / closed',
    'insolvency-proceedings': 'Insolvency proceedings',
    'active - proposal to strike off': 'Proposal to strike off',
    registered: 'Registered',
    removed: 'Removed',
    closed: 'Closed',
    open: 'Open'
};
function formatCompanyStatus(raw) {
    const v = raw?.trim();
    if (!v) return null;
    const known = STATUS_LABELS[v.toLowerCase()];
    if (known) return known;
    const words = v.replace(/[-_]+/g, ' ').toLowerCase();
    return words.charAt(0).toUpperCase() + words.slice(1);
}
function formatAddress(parts, postcode) {
    const title = (s)=>s.toLowerCase().replace(/(^|[\s\-'(/])(\p{L})/gu, (_, sep, ch)=>sep + ch.toUpperCase());
    const lines = parts.map((p)=>p?.trim()).filter((p)=>Boolean(p)).map(title);
    const pc = postcode?.trim().toUpperCase();
    return [
        ...lines,
        ...pc ? [
            pc
        ] : []
    ].join(', ') || null;
}
const companiesHouseUrl = (companyNumber)=>`https://find-and-update.company-information.service.gov.uk/company/${encodeURIComponent(companyNumber)}`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/engineering/actions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WORKFLOWS",
    ()=>WORKFLOWS,
    "ciAccessibilityCheck",
    ()=>ciAccessibilityCheck,
    "combineStates",
    ()=>combineStates,
    "overallState",
    ()=>overallState,
    "relationLabel",
    ()=>relationLabel,
    "safeTarget",
    ()=>safeTarget,
    "targetFromJobs",
    ()=>targetFromJobs,
    "verifiedCount",
    ()=>verifiedCount,
    "workflowEvidence",
    ()=>workflowEvidence,
    "workflowUrl",
    ()=>workflowUrl
]);
// Pure mapping from GitHub Actions payloads to the dashboard's evidence model. No I/O, so it is unit-tested with real
// payload shapes. Every state comes from a real run, job or step; nothing is filled in when GitHub did not report it.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/parse.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/types.ts [app-client] (ecmascript)");
;
;
const DAY = 24 * 60 * 60 * 1000;
const WORKFLOWS = [
    {
        key: 'ci',
        file: 'ci.yml',
        name: 'CI',
        compare: 'master'
    },
    {
        key: 'accessibility',
        file: 'accessibility.yml',
        name: 'Accessibility',
        compare: 'none',
        maxAgeMs: 10 * DAY
    },
    {
        key: 'security',
        file: 'security.yml',
        name: 'Security',
        compare: 'master'
    },
    {
        key: 'codeql',
        file: 'codeql.yml',
        name: 'CodeQL',
        compare: 'master'
    },
    {
        key: 'deployment',
        file: 'deployment-verification.yml',
        name: 'Deployment verification',
        compare: 'production'
    }
];
const workflowUrl = (file)=>`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REPO_URL"]}/actions/workflows/${file}`;
function combineStates(states) {
    if (!states.length) return 'unavailable';
    for (const s of [
        'failed',
        'blocked',
        'running',
        'pending',
        'cancelled',
        'unavailable',
        'stale',
        'skipped'
    ])if (states.includes(s)) return s;
    return 'passed';
}
const stateOf = (x)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stateFromRun"])({
        status: x.status,
        conclusion: x.conclusion
    });
/** CI rows. Each is matched to real jobs/steps by name; a row with no match reads "not reported", never "passed". */ const CI_ROWS = [
    {
        id: 'lint',
        label: 'Lint',
        job: /Lint and type-check/,
        steps: [
            /^ESLint$/
        ]
    },
    {
        id: 'types',
        label: 'Type checking',
        job: /Lint and type-check/,
        steps: [
            /^TypeScript \(web\)$/,
            /^TypeScript \(Expo\)$/
        ]
    },
    {
        id: 'tests',
        label: 'Unit, component and integration tests',
        job: /Unit, integration and component tests/,
        steps: [
            /^Tests with coverage/
        ],
        note: 'These suites run as one step, so they are reported together.'
    },
    {
        id: 'browser',
        label: 'Browser and accessibility tests',
        job: /Build and browser tests/,
        steps: [
            /^E2E and accessibility tests$/
        ]
    },
    {
        id: 'build',
        label: 'Next.js build',
        job: /Build and browser tests/,
        steps: [
            /^Production build$/
        ]
    },
    {
        id: 'expo-tests',
        label: 'Expo tests',
        job: /Build design-token package and Expo bundles/,
        steps: [
            /^Expo tests/
        ]
    },
    {
        id: 'expo',
        label: 'Expo bundles',
        job: /Build design-token package and Expo bundles/,
        steps: [
            /^Expo bundles/
        ]
    },
    {
        id: 'tokens',
        label: 'Design-token build',
        job: /Build design-token package and Expo bundles/,
        steps: [
            /package:build/
        ]
    }
];
const SECURITY_ROWS = [
    {
        id: 'audit',
        label: 'Dependency audit',
        job: /Dependency audit/
    },
    {
        id: 'hygiene',
        label: 'Repository hygiene',
        job: /Repository hygiene/
    },
    {
        id: 'review',
        label: 'Dependency review',
        job: /Dependency review/,
        note: 'Runs on pull requests only.'
    }
];
function rowsFrom(defs, jobs) {
    return defs.map((d)=>{
        const job = jobs.find((j)=>d.job?.test(j.name ?? ''));
        if (!job) return {
            id: d.id,
            label: d.label,
            state: 'unavailable',
            note: 'GitHub did not report this job for the run.'
        };
        if (!d.steps) return {
            id: d.id,
            label: d.label,
            state: stateOf(job),
            note: stateOf(job) === 'skipped' ? d.note : undefined
        };
        const matched = d.steps.map((re)=>(job.steps ?? []).find((s)=>re.test(s.name ?? '')));
        if (matched.some((m)=>!m)) {
            // The job may have been skipped or cancelled before its steps were listed; say so instead of guessing.
            return {
                id: d.id,
                label: d.label,
                state: 'unavailable',
                note: 'GitHub did not report this step for the run.'
            };
        }
        return {
            id: d.id,
            label: d.label,
            state: combineStates(matched.map(stateOf)),
            note: d.note
        };
    });
}
/** The single job of a one-job workflow (accessibility, CodeQL, deployment verification), labelled with its real name. */ function singleJob(label, job) {
    return [
        job ? {
            id: 'job',
            label,
            state: stateOf(job)
        } : {
            id: 'job',
            label,
            state: 'unavailable',
            note: 'GitHub did not report the job for the run.'
        }
    ];
}
function safeTarget(raw) {
    if (!raw) return null;
    try {
        const u = new URL(raw.replace(/[),.;]+$/, ''));
        if (u.protocol !== 'https:' && u.protocol !== 'http:' || u.username || u.password) return null;
        return `${u.origin}${u.pathname === '/' ? '' : u.pathname}`.slice(0, 200);
    } catch  {
        return null;
    }
}
function targetFromJobs(jobs) {
    for (const j of jobs){
        for (const text of [
            j.name,
            ...(j.steps ?? []).map((s)=>s.name)
        ]){
            const m = /\bagainst (https?:\/\/\S+)/.exec(text ?? '');
            const t = m ? safeTarget(m[1]) : null;
            if (t) return t;
        }
    }
    return null;
}
function workflowEvidence(def, run, ctx, reference, now = Date.now()) {
    const base = {
        key: def.key,
        name: def.name,
        workflowUrl: workflowUrl(def.file)
    };
    if (!run) {
        return {
            ...base,
            check: {
                state: 'unavailable',
                detail: 'No workflow runs found'
            },
            sha: null,
            shortSha: null,
            branch: null,
            event: null,
            runUrl: null,
            startedAt: null,
            updatedAt: null,
            checks: [],
            target: null,
            relation: {
                to: def.compare,
                reference,
                matches: null
            }
        };
    }
    const jobs = ctx.jobs ?? [];
    const failedToRun = run.status === 'completed' && (run.conclusion === 'failure' || run.conclusion === 'startup_failure');
    const neverStarted = failedToRun && ctx.jobs ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jobsNeverStarted"])(ctx.jobs) : false;
    let check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkFromRun"])({
        ...run,
        run_started_at: run.run_started_at ?? undefined
    }, {
        neverStarted,
        blockReason: neverStarted ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blockReasonFromAnnotations"])(ctx.annotations ?? []) : null
    });
    const matches = def.compare === 'none' || !reference ? null : reference.sha === run.head_sha;
    const age = now - Date.parse(run.updated_at);
    if (check.state === 'passed' && matches === false) {
        const against = def.compare === 'production' ? `production runs ${reference?.shortSha}` : `master is now at ${reference?.shortSha}`;
        check = {
            ...check,
            state: 'stale',
            detail: `Passed for ${run.head_sha.slice(0, 7)}; ${against}`
        };
    } else if (check.state === 'passed' && def.maxAgeMs && Number.isFinite(age) && age > def.maxAgeMs) {
        check = {
            ...check,
            state: 'stale',
            detail: 'Passed, but the last run is older than the weekly schedule allows'
        };
    }
    const checks = def.key === 'ci' ? rowsFrom(CI_ROWS, jobs) : def.key === 'security' ? rowsFrom(SECURITY_ROWS, jobs) : def.key === 'codeql' ? singleJob('JavaScript and TypeScript analysis', jobs.find((j)=>/Analyze/.test(j.name ?? '')) ?? jobs[0]) : def.key === 'accessibility' ? singleJob('axe-core audit of the live site', jobs[0]) : singleJob('Smoke tests', jobs[0]);
    // Rows only describe what a finished or running run reports; with no jobs at all there is nothing to list.
    const reported = jobs.length > 0 ? checks : [];
    return {
        ...base,
        check,
        sha: run.head_sha,
        shortSha: run.head_sha.slice(0, 7),
        branch: run.head_branch ?? null,
        event: run.event ?? null,
        runUrl: run.html_url,
        startedAt: run.run_started_at ?? null,
        updatedAt: run.updated_at,
        checks: reported,
        target: def.compare === 'master' ? null : targetFromJobs(jobs),
        relation: {
            to: def.compare,
            reference,
            matches
        }
    };
}
const ciAccessibilityCheck = (ci)=>ci?.checks.find((c)=>c.id === 'browser') ?? null;
function verifiedCount(workflows) {
    const all = Object.values(workflows);
    return {
        verified: all.filter((w)=>w?.check.state === 'passed').length,
        total: all.length
    };
}
function relationLabel(w) {
    const { to, reference, matches } = w.relation;
    if (to === 'none') return 'Audits the live site, so it is not tied to a commit.';
    const what = to === 'production' ? 'the commit production runs' : "master's latest commit";
    if (!w.sha) return 'No run to compare.';
    if (matches === true) return `Tested ${what} (${w.shortSha}).`;
    if (matches === false) return `Tested ${w.shortSha}; ${to === 'production' ? 'production runs' : 'master is now at'} ${reference?.shortSha}. This does not verify ${what}.`;
    return `Tested ${w.shortSha}; ${what} could not be confirmed.`;
}
const overallState = (workflows)=>combineStates(Object.values(workflows).map((w)=>w?.check.state ?? 'unavailable'));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/engineering/dashboard.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Pure view-model helpers for the engineering dashboard. No I/O and no invented values: anything that cannot be
// derived from the API response comes back as null so the UI can say "Not published" instead of showing a zero.
__turbopack_context__.s([
    "SUITE_LABELS",
    ()=>SUITE_LABELS,
    "ciHeadline",
    ()=>ciHeadline,
    "formatDuration",
    ()=>formatDuration,
    "leafStages",
    ()=>leafStages,
    "longestIds",
    ()=>longestIds,
    "passPercent",
    ()=>passPercent,
    "stageEvidence",
    ()=>stageEvidence,
    "stagesForView",
    ()=>stagesForView,
    "suiteRows",
    ()=>suiteRows,
    "testBreakdown",
    ()=>testBreakdown
]);
function formatDuration(ms) {
    if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return null;
    const s = Math.round(ms / 1000);
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ${String(s % 60).padStart(2, '0')}s`;
    return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}
function passPercent(c) {
    const executed = c.passed + c.failed;
    return executed > 0 ? Math.round(c.passed / executed * 1000) / 10 : null;
}
function testBreakdown(tests) {
    if (!tests) return null;
    const { total, passed, failed, skipped } = tests;
    if (![
        total,
        passed,
        failed,
        skipped
    ].every((n)=>Number.isInteger(n) && n >= 0) || passed + failed + skipped > total) return null;
    return {
        total,
        segments: [
            {
                key: 'passed',
                label: 'Passed',
                value: passed
            },
            {
                key: 'failed',
                label: 'Failed',
                value: failed
            },
            {
                key: 'skipped',
                label: 'Skipped',
                value: skipped
            }
        ],
        rate: passPercent({
            passed,
            failed
        }),
        executed: passed + failed
    };
}
function leafStages(stages) {
    const out = [];
    const walk = (nodes, group)=>{
        for (const n of nodes){
            if (n.children?.length) walk(n.children, n.label);
            else out.push({
                id: n.id,
                label: n.label,
                state: n.state,
                durationMs: typeof n.durationMs === 'number' ? n.durationMs : null,
                group,
                order: out.length
            });
        }
    };
    walk(stages ?? [], null);
    return out;
}
function stagesForView(stages, view) {
    switch(view){
        case 'order':
            return stages;
        case 'longest':
            return [
                ...stages
            ].filter((s)=>s.durationMs !== null).sort((a, b)=>(b.durationMs ?? 0) - (a.durationMs ?? 0) || a.order - b.order);
        case 'passed':
            return stages.filter((s)=>s.state === 'passed');
        case 'failed':
            return stages.filter((s)=>s.state === 'failed' || s.state === 'unstable');
        case 'skipped':
            return stages.filter((s)=>s.state === 'skipped');
    }
}
function longestIds(stages, n = 3) {
    return new Set(stagesForView(stages, 'longest').filter((s)=>(s.durationMs ?? 0) > 0).slice(0, n).map((s)=>s.id));
}
function ciHeadline(check) {
    const detail = check.detail?.trim() || null;
    if (check.state === 'blocked' && detail && /billing/i.test(detail)) {
        return {
            headline: 'Blocked — GitHub Actions billing restriction. Tests did not run.',
            detail
        };
    }
    return {
        headline: detail ?? '',
        detail: null
    };
}
const SUITE_LABELS = {
    unit: 'Unit testing',
    component: 'Component testing',
    integration: 'Integration testing',
    e2e: 'Browser E2E testing',
    mobile: 'Mobile testing',
    a11y: 'Accessibility testing',
    smoke: 'Smoke testing',
    native: 'Native iOS and Android'
};
const SUITE_ORDER = [
    'unit',
    'component',
    'integration',
    'e2e',
    'mobile',
    'a11y',
    'smoke',
    'native'
];
function suiteRows(suites) {
    return SUITE_ORDER.map((key)=>{
        const c = suites?.[key];
        const label = SUITE_LABELS[key];
        if (!c) {
            return {
                key,
                label,
                passed: 0,
                failed: 0,
                skipped: 0,
                total: 0,
                executed: 0,
                rate: null,
                note: key === 'smoke' ? 'Not run: needs a deployed URL' : key === 'native' ? 'Not executed: no native test report was published' : 'Not published for this build'
            };
        }
        const executed = c.passed + c.failed;
        const note = executed === 0 ? c.skipped > 0 ? `All ${c.skipped} tests were skipped, so nothing was verified` : 'No tests executed' : c.skipped > 0 ? `${c.skipped} skipped; not counted as passed` : null;
        return {
            key,
            label,
            ...c,
            total: executed + c.skipped,
            executed,
            rate: passPercent(c),
            note
        };
    });
}
/** Stage id → the suites whose results are that stage's evidence (JUnit counts, not just Jenkins' stage colour). */ const STAGE_SUITES = {
    un: [
        'unit'
    ],
    cm: [
        'component'
    ],
    it: [
        'integration'
    ],
    ex: [
        'mobile'
    ],
    ch: [
        'e2e'
    ],
    ff: [
        'e2e'
    ],
    wk: [
        'e2e'
    ],
    ax: [
        'a11y'
    ],
    sm: [
        'smoke'
    ]
};
function stageEvidence(id, report) {
    if (id === 'cv' && report.coverage) {
        const c = report.coverage;
        return {
            text: `Coverage ${c.statements !== undefined ? `statements ${c.statements}%, ` : ''}lines ${c.lines}%, branches ${c.branches}%, functions ${c.functions}%`,
            caution: false
        };
    }
    const keys = STAGE_SUITES[id];
    if (!keys) return null;
    const row = suiteRows(report.suites).find((r)=>r.key === keys[0]);
    if (!row || row.total === 0) return keys[0] === 'e2e' || keys[0] === 'smoke' ? null : {
        text: 'No test results published for this stage',
        caution: true
    };
    // Browser stages share one E2E total across engines; the per-engine split is not published.
    const scope = keys[0] === 'e2e' ? ' (all browsers combined)' : '';
    return {
        text: `${row.passed} passed, ${row.failed} failed, ${row.skipped} skipped${scope}${row.note ? `. ${row.note}` : ''}`,
        caution: row.skipped > 0 || row.executed === 0
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/engineering/format.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STALE_AFTER_MS",
    ()=>STALE_AFTER_MS,
    "ageLabel",
    ()=>ageLabel,
    "checkFor",
    ()=>checkFor,
    "commitComparison",
    ()=>commitComparison,
    "describeScope",
    ()=>describeScope,
    "formatWhen",
    ()=>formatWhen,
    "isStale",
    ()=>isStale,
    "jenkinsNotPublished",
    ()=>jenkinsNotPublished,
    "jenkinsTestingStatus",
    ()=>jenkinsTestingStatus,
    "passRate",
    ()=>passRate,
    "publicStatus",
    ()=>publicStatus,
    "selectJenkinsReport",
    ()=>selectJenkinsReport,
    "selectTestReport",
    ()=>selectTestReport,
    "showActionsDiagnostics",
    ()=>showActionsDiagnostics,
    "testingStatus",
    ()=>testingStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$dashboard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/dashboard.ts [app-client] (ecmascript)");
;
;
const WHEN = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
});
const formatWhen = (iso)=>iso && !Number.isNaN(Date.parse(iso)) ? `${WHEN.format(new Date(iso))} UTC` : '—';
const STALE_AFTER_MS = 60 * 60 * 1000;
const isStale = (status, now = Date.now())=>status.stale || now - Date.parse(status.fetchedAt) > STALE_AFTER_MS;
const jenkinsNotPublished = (c)=>c.state === 'not_configured' || c.state === 'unavailable' && /not been published/.test(c.detail ?? '');
function checkFor(status, key) {
    if (!key) return null;
    if (!status) return {
        state: 'unavailable'
    };
    switch(key){
        case 'ci':
            return status.ci;
        case 'jenkins':
            {
                const j = status.jenkins;
                // No Jenkins build for the commit is reported as such; it is never a global "Not configured".
                return jenkinsNotPublished(j) ? {
                    ...j,
                    state: 'unavailable',
                    label: 'Not published'
                } : j;
            }
        case 'deployment':
            return status.deployment;
        case 'commit':
            return status.commit ? {
                state: 'passed',
                detail: status.commit.shortSha,
                url: status.commit.url
            } : {
                state: 'unavailable'
            };
        case 'report':
            {
                const t = testingStatus(status);
                return {
                    state: t.state,
                    label: t.label,
                    detail: t.detail
                };
            }
    }
}
function describeScope(report, prov) {
    const short = (r)=>r?.shortSha ?? 'unknown';
    const sha = report.sha;
    let scope = 'unknown';
    let label = 'Tested commit could not be compared with master';
    if (sha && report.onMaster === true) {
        const head = prov?.masterHead?.sha === sha;
        scope = head ? 'master-head' : 'previous-master';
        label = head ? 'Verified on master' : `Previous master commit; master is now at ${short(prov?.masterHead)}`;
    } else if (sha && report.onMaster === false) {
        const name = report.branch ?? prov?.reportBranch ?? 'a feature branch';
        const head = prov?.branchHead?.sha === sha;
        scope = head ? 'branch-head' : 'previous-branch';
        label = head ? `Feature-branch result (${name}); not verified on master` : `Earlier ${name} commit; the branch is now at ${short(prov?.branchHead)}; not verified on master`;
    }
    const dep = prov?.deployed;
    const deployed = !sha || !dep ? 'unknown' : dep.sha === sha ? 'matches' : 'differs';
    const deployedLabel = deployed === 'matches' ? 'Same commit as the production deployment' : deployed === 'differs' ? `Does not verify the deployed code; production runs ${dep?.shortSha}` : 'Production commit not confirmed';
    return {
        scope,
        label,
        deployed,
        deployedLabel
    };
}
function ageLabel(iso, now = Date.now()) {
    const t = iso ? Date.parse(iso) : NaN;
    if (Number.isNaN(t) || t > now) return null;
    const m = Math.floor((now - t) / 60_000);
    if (m < 60) return `${Math.max(m, 1)} min old`;
    const h = Math.floor(m / 60);
    return h < 48 ? `${h} h old` : `${Math.floor(h / 24)} days old`;
}
function commitComparison(report, prov, now = Date.now()) {
    const scope = describeScope(report, prov);
    const tested = report.sha ? {
        sha: report.sha,
        shortSha: report.sha.slice(0, 7),
        url: report.evidenceUrl ?? ''
    } : null;
    const branch = prov?.reportBranch && prov.reportBranch !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"] ? prov.reportBranch : report.branch ?? null;
    const row = (key, label, commit)=>({
            key,
            label,
            commit: commit ?? null,
            tested: key === 'tested',
            match: key === 'tested' || !tested || !commit ? null : commit.sha === tested.sha
        });
    return {
        scope,
        onMaster: scope.scope === 'master-head' || scope.scope === 'previous-master',
        branch,
        rows: [
            row('master', `Latest ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"]} commit`, prov?.masterHead),
            row('branch', branch ? `Latest ${branch} commit` : 'Latest branch commit', prov?.branchHead),
            row('tested', 'Jenkins-tested commit', tested),
            row('deployed', 'Deployed production commit', prov?.deployed)
        ],
        age: ageLabel(report.finishedAt, now)
    };
}
function selectTestReport(status) {
    const gh = status?.report;
    if (!gh) return null;
    return {
        source: 'github-actions',
        tests: gh.tests,
        coverage: gh.coverage,
        sha: gh.sha,
        published: gh.published ?? 'other',
        completedAt: gh.verifiedAt,
        evidenceUrl: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REPO_URL"]}/commit/${gh.sha}`,
        runUrl: gh.runUrl ?? null
    };
}
const TESTING_WORDS = {
    awaiting: {
        state: 'not_configured',
        label: 'Awaiting first report'
    },
    running: {
        state: 'running',
        label: 'Running'
    },
    passed: {
        state: 'passed',
        label: 'Passed'
    },
    failed: {
        state: 'failed',
        label: 'Failed'
    },
    incomplete: {
        state: 'unstable',
        label: 'Incomplete report'
    },
    not_published: {
        state: 'unavailable',
        label: 'Report not published'
    },
    stale: {
        state: 'stale',
        label: 'Stale report'
    },
    unavailable: {
        state: 'unavailable',
        label: 'Unavailable'
    }
};
function testingStatus(status) {
    const make = (kind, detail, report = null, headSha = null)=>({
            kind,
            ...TESTING_WORDS[kind],
            detail,
            report,
            headSha
        });
    if (!status) return make('unavailable', 'Engineering status could not be retrieved');
    const ci = status.actions?.workflows.ci ?? null;
    const r = selectTestReport(status);
    if (!r) {
        if (ci?.check.state === 'running' || ci?.check.state === 'pending') return make('running', 'A CI run is in progress; results appear when it finishes');
        if (ci && ci.check.state !== 'unavailable') return make('not_published', `The latest CI run has not published a test report (${status.actions?.reportContext ?? 'engineering/test-report'})`);
        if (status.ci.state === 'unavailable' || status.ci.state === 'blocked') return make('unavailable', 'GitHub Actions results could not be retrieved');
        return make('awaiting', 'CI is configured; no run has published results yet');
    }
    const { tests } = r;
    const head = status.actions?.head?.sha ?? status.commit?.sha ?? null;
    const rate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$dashboard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["passPercent"])(tests);
    const numbers = `${tests.passed}/${tests.total} tests${tests.failed ? ` · ${tests.failed} failed` : ''}${tests.skipped ? ` · ${tests.skipped} skipped` : ''}${rate === null ? '' : ` · ${rate}% pass rate`}`;
    const olderThanHead = Boolean(head && r.sha !== head);
    const stale = olderThanHead ? ` · report is for ${r.sha.slice(0, 7)}, master is at ${head?.slice(0, 7)}` : '';
    if (tests.failed > 0 || r.published === 'failure') return make('failed', `${numbers}${tests.failed === 0 ? ' · CI reported a failure after the tests' : ''}${stale}`, r, head);
    if (tests.passed + tests.failed === 0) return make('unavailable', `No tests were executed (${tests.skipped} skipped), so no pass rate is available${stale}`, r, head);
    if (olderThanHead) return make('stale', `${numbers}${stale}`, r, head);
    return make('passed', numbers, r, head);
}
function selectJenkinsReport(status) {
    if (!status) return null;
    const j = status.jenkinsReport;
    if (j?.tests) return {
        source: 'jenkins',
        tests: j.tests,
        coverage: j.coverage,
        sha: j.sha,
        branch: j.branch ?? null,
        build: j.build,
        result: j.result,
        buildState: j.state,
        completedAt: j.finishedAt,
        evidenceUrl: j.evidenceUrl,
        complete: j.testsComplete !== false
    };
    return null;
}
const JENKINS_TESTING_WORDS = {
    awaiting: {
        state: 'not_configured',
        label: 'Configured — awaiting execution'
    },
    running: {
        state: 'running',
        label: 'Running'
    },
    passed: {
        state: 'passed',
        label: 'Passed'
    },
    failed: {
        state: 'failed',
        label: 'Failed'
    },
    incomplete: {
        state: 'unstable',
        label: 'Incomplete report'
    },
    not_published: {
        state: 'unavailable',
        label: 'Report not published'
    },
    stale: {
        state: 'stale',
        label: 'Stale report'
    },
    unavailable: {
        state: 'unavailable',
        label: 'Unavailable'
    }
};
function jenkinsTestingStatus(status) {
    const make = (kind, detail, report = null, headSha = null)=>({
            kind,
            ...JENKINS_TESTING_WORDS[kind],
            detail,
            report,
            coverageAvailable: Boolean(report?.coverage),
            headSha
        });
    if (!status) return make('unavailable', 'Engineering status could not be retrieved');
    const j = status.jenkinsReport ?? null;
    if (j?.state === 'running') return make('running', `Jenkins build #${j.build} is in progress; results appear when it finishes`);
    const r = selectJenkinsReport(status);
    if (!r) {
        if (j) return make('not_published', `Jenkins build #${j.build} ${j.state === 'failed' ? 'failed' : 'finished'} but published no test results`);
        if (status.jenkins.state === 'unavailable') return make('unavailable', status.jenkins.detail ?? 'Jenkins results could not be retrieved');
        return make('awaiting', 'Pipeline is configured; no build has published results yet');
    }
    const { tests } = r;
    const head = status.provenance?.branchHead?.sha ?? null;
    const origin = `Jenkins #${r.build}${r.branch ? ` on ${r.branch}` : ''}`;
    const numbers = `${tests.passed}/${tests.total} tests${tests.failed ? ` · ${tests.failed} failed` : ''}${tests.skipped ? ` · ${tests.skipped} skipped` : ''} · ${r.coverage ? `${r.coverage.lines}% lines` : 'coverage unavailable'}`;
    const olderThanHead = Boolean(head && r.sha && r.sha !== head);
    const stale = olderThanHead ? ` · report is for ${r.sha?.slice(0, 7)}, latest commit is ${head?.slice(0, 7)}` : '';
    const buildFailed = r.buildState === 'failed' || r.buildState === 'unstable';
    if (tests.failed > 0 || buildFailed) return make('failed', `${numbers}${tests.failed === 0 ? ` · ${origin} build failed after the tests` : ''} · ${origin}${stale}`, r, head);
    if (!r.complete || tests.passed + tests.failed === 0 || r.buildState === 'cancelled') {
        return make('incomplete', `${!r.complete ? 'Some required reports are missing · ' : ''}${numbers} · ${origin}${stale}`, r, head);
    }
    if (olderThanHead) return make('stale', `${numbers} · ${origin}${stale}`, r, head);
    return make('passed', `${numbers} · ${origin}`, r, head);
}
const passRate = (t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$dashboard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["passPercent"])(t);
const showActionsDiagnostics = ()=>("TURBOPACK compile-time value", "development") !== 'production' || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS === '1' || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS === '1';
const BLOCKED_PUBLIC = 'GitHub did not start the jobs, so nothing was tested.';
const redact = (c)=>c.state === 'blocked' ? {
        ...c,
        detail: BLOCKED_PUBLIC
    } : c;
function publicStatus(status, diagnostics = showActionsDiagnostics()) {
    if (!status || diagnostics) return status;
    const actions = status.actions;
    return {
        ...status,
        ci: redact(status.ci),
        actions: actions ? {
            ...actions,
            workflows: Object.fromEntries(Object.entries(actions.workflows).map(([k, w])=>[
                    k,
                    w ? {
                        ...w,
                        check: redact(w.check)
                    } : w
                ]))
        } : actions
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/engineering/parse.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Pure mapping from upstream payloads to our states. No I/O, so it is unit-tested with real payload shapes.
__turbopack_context__.s([
    "PRODUCTION_ENVIRONMENT",
    ()=>PRODUCTION_ENVIRONMENT,
    "blockReasonFromAnnotations",
    ()=>blockReasonFromAnnotations,
    "checkFromRun",
    ()=>checkFromRun,
    "isCanonicalDeploymentUrl",
    ()=>isCanonicalDeploymentUrl,
    "jobsNeverStarted",
    ()=>jobsNeverStarted,
    "parseReportDescription",
    ()=>parseReportDescription,
    "selectProductionDeployment",
    ()=>selectProductionDeployment,
    "stateFromDeployment",
    ()=>stateFromDeployment,
    "stateFromJenkins",
    ()=>stateFromJenkins,
    "stateFromRun",
    ()=>stateFromRun
]);
function stateFromRun(run) {
    switch(run.status){
        case 'completed':
            switch(run.conclusion){
                case 'success':
                    return 'passed';
                case 'cancelled':
                    return 'cancelled';
                case 'skipped':
                case 'neutral':
                    return 'skipped';
                case 'failure':
                case 'timed_out':
                case 'startup_failure':
                case 'action_required':
                    return 'failed';
                default:
                    return 'unavailable';
            }
        case 'in_progress':
            return 'running';
        case 'queued':
        case 'waiting':
        case 'requested':
        case 'pending':
            return 'pending';
        default:
            return 'unavailable';
    }
}
const jobsNeverStarted = (jobs)=>jobs.length > 0 && jobs.every((job)=>!job.runner_name && (job.steps?.length ?? 0) === 0);
function blockReasonFromAnnotations(annotations) {
    const hit = annotations.find((a)=>/account is locked|billing issue|spending limit|recent account payments have failed/i.test(a.message ?? ''));
    return hit?.message?.trim().slice(0, 200) ?? null;
}
function checkFromRun(run, options = {}) {
    if (!run) return {
        state: 'unavailable',
        detail: 'No workflow runs found'
    };
    if (options.neverStarted && options.blockReason) {
        return {
            state: 'blocked',
            detail: `${options.blockReason} Nothing was tested.`,
            url: run.html_url,
            updatedAt: run.updated_at
        };
    }
    if (options.neverStarted) {
        return {
            state: 'unavailable',
            detail: 'Jobs did not start (GitHub account or runner problem), so nothing was tested',
            url: run.html_url,
            updatedAt: run.updated_at
        };
    }
    return {
        state: stateFromRun(run),
        detail: run.status === 'completed' ? run.conclusion ?? undefined : run.status ?? undefined,
        url: run.html_url,
        updatedAt: run.updated_at
    };
}
const PRODUCTION_ENVIRONMENT = 'Production';
const SHA = /^[0-9a-f]{40}$/;
const VERCEL_SCOPE = '-domwokorachs-projects.vercel.app';
function isCanonicalDeploymentUrl(url) {
    if (!url) return false;
    let host;
    try {
        host = new URL(url).hostname.toLowerCase();
    } catch  {
        return false;
    }
    return host === 'www.dominicwokorach.me' || host === 'dw-professional.vercel.app' || host.startsWith('dw-professional-') && host.endsWith(VERCEL_SCOPE);
}
async function selectProductionDeployment(deployments, statusOf) {
    for (const d of deployments){
        if (d.environment !== PRODUCTION_ENVIRONMENT) continue;
        if (d.creator?.login !== 'vercel[bot]') continue;
        if (!d.sha || !SHA.test(d.sha)) continue;
        const status = await statusOf(d);
        if (!status) return {
            deployment: d,
            status: undefined
        };
        if (status.environment && status.environment !== PRODUCTION_ENVIRONMENT) continue;
        if (!isCanonicalDeploymentUrl(status.environment_url ?? status.target_url)) continue;
        if (status.state === 'inactive') continue;
        return {
            deployment: d,
            status
        };
    }
    return null;
}
function stateFromDeployment(state) {
    switch(state){
        case 'success':
            return 'passed';
        case 'failure':
        case 'error':
            return 'failed';
        case 'in_progress':
            return 'running';
        case 'queued':
        case 'pending':
            return 'pending';
        case 'inactive':
            return 'cancelled';
        default:
            return 'unavailable';
    }
}
function stateFromJenkins(build) {
    if (build.building) return 'running';
    switch(build.result){
        case 'SUCCESS':
            return 'passed';
        case 'UNSTABLE':
            return 'unstable';
        case 'FAILURE':
            return 'failed';
        case 'ABORTED':
        case 'NOT_BUILT':
            return 'cancelled';
        default:
            return 'unavailable';
    }
}
function parseReportDescription(description, sha, verifiedAt, meta = {}) {
    if (!description) return null;
    const fields = new Map();
    for (const part of description.trim().split(/\s+/)){
        const m = /^([a-z]+)=(\d+(?:\.\d+)?)$/.exec(part);
        if (!m) return null;
        fields.set(m[1], Number(m[2]));
    }
    const need = [
        'tests',
        'passed',
        'failed',
        'skipped',
        'lines',
        'branches',
        'functions'
    ];
    if (need.some((k)=>!fields.has(k))) return null;
    const get = (k)=>fields.get(k);
    const pct = (k)=>get(k) >= 0 && get(k) <= 100;
    if (!pct('lines') || !pct('branches') || !pct('functions')) return null;
    // Statements are optional (older reports omit them); when present they must be a valid percentage.
    if (fields.has('statements') && !pct('statements')) return null;
    if (get('passed') + get('failed') + get('skipped') > get('tests')) return null;
    const run = /^https:\/\/github\.com\/domwokorach\/DW-Professional\/actions\/runs\/\d+$/.test(meta.targetUrl ?? '') ? meta.targetUrl : null;
    return {
        tests: {
            total: get('tests'),
            passed: get('passed'),
            failed: get('failed'),
            skipped: get('skipped')
        },
        coverage: {
            lines: get('lines'),
            branches: get('branches'),
            functions: get('functions'),
            ...fields.has('statements') ? {
                statements: get('statements')
            } : {}
        },
        sha,
        verifiedAt,
        runUrl: run,
        published: meta.state === 'success' ? 'success' : meta.state === 'failure' ? 'failure' : 'other'
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/engineering/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared by the server fetcher, the API route, the website and (as JSON) the Expo app.
__turbopack_context__.s([
    "DEFAULT_BRANCH",
    ()=>DEFAULT_BRANCH,
    "REPO_NAME",
    ()=>REPO_NAME,
    "REPO_OWNER",
    ()=>REPO_OWNER,
    "REPO_URL",
    ()=>REPO_URL,
    "STATUS_LABELS",
    ()=>STATUS_LABELS
]);
const REPO_OWNER = 'domwokorach';
const REPO_NAME = 'DW-Professional';
const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
const DEFAULT_BRANCH = 'master';
const STATUS_LABELS = {
    passed: 'Passed',
    failed: 'Failed',
    skipped: 'Skipped',
    running: 'Running',
    pending: 'Pending',
    stale: 'Stale',
    blocked: 'Blocked',
    unstable: 'Unstable',
    cancelled: 'Aborted',
    not_configured: 'Not configured',
    unavailable: 'Unavailable'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/github/client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Browser / React Native fetcher for the contributions endpoint. Holds no secret: the server route owns GITHUB_TOKEN.
__turbopack_context__.s([
    "fetchContributions",
    ()=>fetchContributions,
    "levelRanges",
    ()=>levelRanges,
    "rangeText",
    ()=>rangeText
]);
const isPayload = (v)=>{
    const p = v;
    return !!p && Array.isArray(p.calendar?.weeks) && typeof p.calendar?.totalContributions === 'number' && Array.isArray(p.availableYears) && typeof p.period === 'object';
};
async function fetchContributions(year, { origin = '', signal } = {}) {
    try {
        const res = await fetch(`${origin}/api/github/contributions${year === null ? '' : `?year=${year}`}`, {
            signal,
            headers: {
                Accept: 'application/json'
            }
        });
        const body = await res.json().catch(()=>null);
        if (res.ok && isPayload(body)) return {
            ok: true,
            data: body
        };
        const error = body?.error;
        return {
            ok: false,
            code: error?.code ?? 'upstream',
            retryAfter: error?.retryAfter
        };
    } catch (e) {
        if (e?.name === 'AbortError') throw e;
        return {
            ok: false,
            code: 'network'
        };
    }
}
function levelRanges(calendar) {
    const names = [
        'NONE',
        'FIRST_QUARTILE',
        'SECOND_QUARTILE',
        'THIRD_QUARTILE',
        'FOURTH_QUARTILE'
    ];
    return names.map((name)=>{
        let min = Infinity;
        let max = -Infinity;
        for (const w of calendar.weeks)for (const d of w.contributionDays){
            if (d.contributionLevel !== name) continue;
            min = Math.min(min, d.contributionCount);
            max = Math.max(max, d.contributionCount);
        }
        return max < 0 ? null : {
            min,
            max
        };
    });
}
const rangeText = (r, level)=>level === 0 ? 'No contributions' : r ? r.min === r.max ? `${r.min} contribution${r.min === 1 ? '' : 's'}` : `${r.min}–${r.max} contributions` : 'Not used in this period';
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/github/stats.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Pure contribution maths, shared by the website and the Expo app. Everything works on UTC calendar dates
// (YYYY-MM-DD) so a visitor's time zone can never shift a day or break a streak.
__turbopack_context__.s([
    "computeStats",
    ()=>computeStats,
    "dayDiff",
    ()=>dayDiff,
    "describeDay",
    ()=>describeDay,
    "flattenDays",
    ()=>flattenDays,
    "formatLongDate",
    ()=>formatLongDate,
    "formatShortDate",
    ()=>formatShortDate,
    "levelOf",
    ()=>levelOf,
    "monthLabel",
    ()=>monthLabel,
    "monthMarkers",
    ()=>monthMarkers,
    "parseUtcDate",
    ()=>parseUtcDate,
    "plural",
    ()=>plural,
    "rangeLabel",
    ()=>rangeLabel,
    "toCells",
    ()=>toCells,
    "toIsoDate",
    ()=>toIsoDate,
    "todayUtc",
    ()=>todayUtc
]);
const DAY_MS = 86_400_000;
const LEVELS = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4
};
const levelOf = (name)=>LEVELS[name] ?? 0;
const parseUtcDate = (date)=>Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10));
const toIsoDate = (ms)=>new Date(ms).toISOString().slice(0, 10);
const todayUtc = (now = new Date())=>toIsoDate(now.getTime());
const dayDiff = (a, b)=>Math.round((parseUtcDate(b) - parseUtcDate(a)) / DAY_MS);
const dateFormat = (options)=>new Intl.DateTimeFormat('en-GB', {
        timeZone: 'UTC',
        ...options
    });
const LONG = dateFormat({
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});
const MEDIUM = dateFormat({
    day: 'numeric',
    month: 'short',
    year: 'numeric'
});
const MONTH = dateFormat({
    month: 'short'
});
const formatLongDate = (date)=>LONG.format(parseUtcDate(date));
const formatShortDate = (date)=>MEDIUM.format(parseUtcDate(date));
const monthLabel = (date)=>MONTH.format(parseUtcDate(date));
const plural = (n, one, many = `${one}s`)=>`${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;
function describeDay(day) {
    const count = day.contributionCount === 0 ? 'No contributions' : plural(day.contributionCount, 'contribution');
    return `${count} on ${formatLongDate(day.date)}`;
}
function flattenDays(calendar, today = todayUtc()) {
    return calendar.weeks.flatMap((w)=>w.contributionDays).filter((d)=>d.date <= today).sort((a, b)=>a.date < b.date ? -1 : 1);
}
function computeStats(calendar, today = todayUtc()) {
    const days = flattenDays(calendar, today);
    if (days.length === 0) {
        return {
            total: calendar.totalContributions,
            activeDays: 0,
            totalDays: 0,
            currentStreak: 0,
            longestStreak: 0,
            longestStreakRange: null,
            mostActiveDay: null,
            range: null
        };
    }
    let activeDays = 0;
    let longest = 0;
    let longestRange = null;
    let run = 0;
    let runStart = '';
    let prevActive = '';
    let most = null;
    let total = 0;
    for (const day of days){
        total += day.contributionCount;
        if (day.contributionCount > (most?.count ?? 0)) most = {
            date: day.date,
            count: day.contributionCount
        };
        if (day.contributionCount <= 0) continue;
        activeDays += 1;
        if (prevActive && dayDiff(prevActive, day.date) === 1) run += 1;
        else {
            run = 1;
            runStart = day.date;
        }
        prevActive = day.date;
        if (run > longest) {
            longest = run;
            longestRange = {
                start: runStart,
                end: day.date
            };
        }
    }
    // Walk back from the last day.
    let current = 0;
    let cursor = days.length - 1;
    if (days[cursor].contributionCount === 0 && days[cursor].date === today) cursor -= 1;
    for(; cursor >= 0 && days[cursor].contributionCount > 0; cursor -= 1){
        if (current > 0 && dayDiff(days[cursor].date, days[cursor + 1].date) !== 1) break;
        current += 1;
    }
    const range = {
        start: days[0].date,
        end: days[days.length - 1].date
    };
    return {
        total: Math.max(total, 0),
        activeDays,
        totalDays: dayDiff(range.start, range.end) + 1,
        currentStreak: current,
        longestStreak: longest,
        longestStreakRange: longestRange,
        mostActiveDay: most,
        range
    };
}
function toCells(calendar, today = todayUtc()) {
    return calendar.weeks.flatMap((w, week)=>w.contributionDays.filter((d)=>d.date <= today).map((day)=>({
                day,
                week,
                row: day.weekday,
                level: levelOf(day.contributionLevel)
            })));
}
function monthMarkers(calendar) {
    const out = [];
    let lastMonth = '';
    calendar.weeks.forEach((w, week)=>{
        const first = w.contributionDays[0];
        if (!first) return;
        const month = first.date.slice(0, 7);
        if (month === lastMonth) return;
        lastMonth = month;
        out.push({
            week,
            label: monthLabel(first.date)
        });
    });
    // A label squeezed against the next one (a two-day first week) is dropped so labels never collide.
    return out.filter((m, i)=>i > 0 || !out[1] || out[1].week - m.week >= 3);
}
const rangeLabel = (range)=>range ? `${formatShortDate(range.start)} – ${formatShortDate(range.end)}` : '';
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/github/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/github/years.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** The only calendar year offered in the period picker: the current one, derived from the clock (never hardcoded). */ __turbopack_context__.s([
    "selectableYears",
    ()=>selectableYears
]);
function selectableYears(availableYears, now = new Date()) {
    const current = now.getFullYear();
    return availableYears.includes(current) ? [
        current
    ] : [];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/resume-access.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Résumé verification rules shared by the dialog, the API routes and the admin list.
// The server re-runs every check and is the final authority; client validation is only for fast feedback.
__turbopack_context__.s([
    "CODE_TTL_MS",
    ()=>CODE_TTL_MS,
    "DISPLAY_STATUSES",
    ()=>DISPLAY_STATUSES,
    "GRANT_TTL_MS",
    ()=>GRANT_TTL_MS,
    "MAX_PIN_ATTEMPTS",
    ()=>MAX_PIN_ATTEMPTS,
    "MAX_SENDS",
    ()=>MAX_SENDS,
    "PIN_PATTERN",
    ()=>PIN_PATTERN,
    "RESEND_COOLDOWN_MS",
    ()=>RESEND_COOLDOWN_MS,
    "RESUME_LIMITS",
    ()=>RESUME_LIMITS,
    "RETENTION_DAYS",
    ()=>RETENTION_DAYS,
    "cleanResume",
    ()=>cleanResume,
    "displayStatus",
    ()=>displayStatus,
    "isPin",
    ()=>isPin,
    "requestFailureMessage",
    ()=>requestFailureMessage,
    "validateResume",
    ()=>validateResume,
    "validateResumeField",
    ()=>validateResumeField
]);
const RESUME_LIMITS = {
    fullName: 100,
    email: 254,
    company: 120
};
const CODE_TTL_MS = 10 * 60 * 1000;
const MAX_PIN_ATTEMPTS = 5;
const MAX_SENDS = 4;
const RESEND_COOLDOWN_MS = 60 * 1000;
const GRANT_TTL_MS = 15 * 60 * 1000;
const RETENTION_DAYS = 365;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL = /[\u0000-\u001f\u007f]/;
function validateResumeField(field, raw) {
    const value = raw.trim();
    if (!value) return ({
        fullName: 'Enter your full name.',
        email: 'Enter your email address.',
        company: 'Enter your company or organisation.'
    })[field];
    if (CONTROL.test(value)) return 'Remove any special characters.';
    if (value.length > RESUME_LIMITS[field]) return `Use ${RESUME_LIMITS[field]} characters or fewer.`;
    if (field === 'fullName' && value.length < 2) return 'Enter your full name.';
    if (field === 'email' && !EMAIL.test(value)) return 'Enter a valid email address, like name@company.com.';
    return undefined;
}
function validateResume(raw) {
    const errors = {};
    [
        'fullName',
        'email',
        'company'
    ].forEach((f)=>{
        const message = validateResumeField(f, raw[f]);
        if (message) errors[f] = message;
    });
    return errors;
}
function cleanResume(raw) {
    const one = (s)=>s.trim().replace(/\s+/g, ' ');
    const email = raw.email.trim();
    return {
        fullName: one(raw.fullName),
        email,
        emailKey: email.toLowerCase(),
        company: one(raw.company)
    };
}
function requestFailureMessage(status) {
    if (status === 0) return 'We could not reach the server. Check your connection and try again.';
    if (status === 429) return 'Too many requests from this connection. Please wait a few minutes and try again.';
    if (status === 502) return 'We could not send the verification email. Please check the address and try again.';
    if (status === 503) return 'Résumé requests are temporarily unavailable. Nothing was sent; please try again in a few minutes.';
    return 'Something went wrong. Please try again in a moment.';
}
const PIN_PATTERN = /^\d{6}$/;
const isPin = (value)=>typeof value === 'string' && PIN_PATTERN.test(value);
const DISPLAY_STATUSES = [
    'Pending Verification',
    'Email Sent',
    'Verified',
    'Downloaded',
    'Expired',
    'Delivery Failed'
];
function displayStatus(status, expiresAt, now = Date.now()) {
    if (status === 'DOWNLOADED') return 'Downloaded';
    if (status === 'VERIFIED') return 'Verified';
    if (status === 'DELIVERY_FAILED') return 'Delivery Failed';
    if (expiresAt && new Date(expiresAt).getTime() <= now) return 'Expired';
    return status === 'EMAIL_SENT' ? 'Email Sent' : 'Pending Verification';
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/theme.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** localStorage key for the visitor's explicit theme choice. Written only when they press the toggle. */ __turbopack_context__.s([
    "THEME_INIT_SCRIPT",
    ()=>THEME_INIT_SCRIPT,
    "THEME_KEY",
    ()=>THEME_KEY
]);
const THEME_KEY = 'portfolio-theme';
const THEME_INIT_SCRIPT = `(function(){var t='light';try{var s=localStorage.getItem('${THEME_KEY}');if(s==='dark'||s==='light'){t=s}else if(matchMedia('(prefers-color-scheme: dark)').matches){t='dark'}}catch(e){try{if(matchMedia('(prefers-color-scheme: dark)').matches)t='dark'}catch(e2){}}document.documentElement.setAttribute('data-theme',t)})();`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Joins class names, skipping anything that isn't a non-empty string. The shadcn-style `cn()` that generated
 * components import (it also receives motion's `className` values, which can be non-strings).
 */ __turbopack_context__.s([
    "cn",
    ()=>cn
]);
function cn(...classes) {
    return classes.filter((c)=>typeof c === 'string' && c !== '').join(' ');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1xc8z02ihquou._.js.map