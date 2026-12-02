module.exports = [
"[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "contrast",
    ()=>contrast,
    "default",
    ()=>AccessibleDesignSystemPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const PALETTES = {
    light: {
        bg: '#ffffff',
        fg: '#1b1a2e',
        brand: '#2d2a6e',
        onBrand: '#ffffff',
        muted: '#5a5870',
        line: '#d8d6e6'
    },
    dark: {
        bg: '#14132a',
        fg: '#f2f0ff',
        brand: '#d8ba80',
        onBrand: '#14132a',
        muted: '#b4b1cc',
        line: '#34325a'
    }
};
const WIDTHS = {
    desktop: '100%',
    tablet: '70%',
    mobile: '42%'
};
const lum = (hex)=>{
    const c = [
        1,
        3,
        5
    ].map((i)=>parseInt(hex.slice(i, i + 2), 16) / 255).map((v)=>v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b)=>{
    const [hi, lo] = [
        lum(a),
        lum(b)
    ].sort((x, y)=>y - x);
    return (hi + 0.05) / (lo + 0.05);
};
function AccessibleDesignSystemPreview({ player }) {
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('light');
    const [device, setDevice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('desktop');
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('default');
    const pal = PALETTES[mode];
    const phase = player.tick < 10 ? 0 : player.tick < 24 ? 1 : player.tick < 34 ? 2 : player.tick < 50 ? 3 : player.tick < 60 ? 4 : 5;
    const focusIdx = phase === 3 ? Math.floor((player.tick - 34) / 4) % 4 : -1;
    const vars = {
        '--ds-bg': pal.bg,
        '--ds-fg': pal.fg,
        '--ds-brand': pal.brand,
        '--ds-on': pal.onBrand,
        '--ds-muted': pal.muted,
        '--ds-line': pal.line
    };
    const ratios = [
        [
            'Text on background',
            pal.fg,
            pal.bg
        ],
        [
            'Button label on brand',
            pal.onBrand,
            pal.brand
        ],
        [
            'Muted on background',
            pal.muted,
            pal.bg
        ]
    ];
    const seq = [
        'Design tokens',
        'Components slide in',
        'Layout assembles',
        'Keyboard focus moves',
        'Contrast checks',
        'Reused across layouts'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pv-ds",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-row",
                role: "group",
                "aria-label": "Design system options",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "radiogroup",
                        "aria-label": "Theme",
                        className: "pv-seg",
                        children: [
                            'light',
                            'dark'
                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "radio",
                                "aria-checked": mode === m,
                                onClick: ()=>setMode(m),
                                children: m
                            }, m, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 37,
                                columnNumber: 112
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "radiogroup",
                        "aria-label": "Preview width",
                        className: "pv-seg",
                        children: Object.keys(WIDTHS).map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "radio",
                                "aria-checked": device === d,
                                onClick: ()=>setDevice(d),
                                children: d
                            }, d, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 38,
                                columnNumber: 124
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "radiogroup",
                        "aria-label": "Button state",
                        className: "pv-seg",
                        children: [
                            'default',
                            'hover',
                            'focus',
                            'disabled'
                        ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "radio",
                                "aria-checked": state === s,
                                onClick: ()=>setState(s),
                                children: s
                            }, s, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 39,
                                columnNumber: 142
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pv-step",
                "aria-live": "polite",
                children: [
                    "Step ",
                    phase + 1,
                    " of 6 · ",
                    seq[phase]
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-ds__stage",
                style: {
                    ...vars,
                    width: WIDTHS[device]
                },
                "data-device": device,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `pv-ds__tokens${phase >= 0 ? ' is-on' : ''}`,
                        "aria-label": "Design tokens",
                        children: Object.entries(pal).map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pv-swatch",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            background: v
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 44,
                                        columnNumber: 84
                                    }, this),
                                    k,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: v
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 44,
                                        columnNumber: 119
                                    }, this)
                                ]
                            }, k, true, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 44,
                                columnNumber: 48
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Sample navigation",
                        className: `pv-ds__nav${phase >= 1 ? ' is-on' : ''}`,
                        children: [
                            'Home',
                            'Courses',
                            'Help'
                        ].map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `#${uid}`,
                                onClick: (e)=>e.preventDefault(),
                                className: focusIdx === i ? 'is-focus' : undefined,
                                children: l
                            }, l, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 47,
                                columnNumber: 54
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `pv-ds__cards${phase >= 2 ? ' is-on' : ''}`,
                        children: [
                            0,
                            1,
                            2
                        ].slice(0, phase >= 5 || device === 'desktop' ? 3 : 2).map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "pv-ds__card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                        children: [
                                            "Card title ",
                                            n + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 51,
                                        columnNumber: 54
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Reusable card, one component in every layout."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 51,
                                        columnNumber: 81
                                    }, this)
                                ]
                            }, n, true, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 51,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: `pv-ds__form${phase >= 1 ? ' is-on' : ''}`,
                        onSubmit: (e)=>e.preventDefault(),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${uid}-n`,
                                children: "Name"
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${uid}-n`,
                                className: focusIdx === 3 ? 'is-focus' : undefined,
                                placeholder: "Sample input"
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                className: `ds-btn is-${state}${focusIdx === 3 ? ' is-focus' : ''}`,
                                disabled: state === 'disabled',
                                children: "Submit"
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: `pv-ds__checks${phase >= 4 ? ' is-on' : ''}`,
                        "aria-label": "Computed contrast ratios",
                        children: ratios.map(([label, a, b])=>{
                            const r = contrast(a, b);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    label,
                                    ": ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: [
                                            r.toFixed(1),
                                            ":1"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 60,
                                        columnNumber: 102
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: r >= 4.5 ? 'meets 4.5:1 for normal text' : 'below 4.5:1'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                        lineNumber: 60,
                                        columnNumber: 126
                                    }, this)
                                ]
                            }, label, true, {
                                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                                lineNumber: 60,
                                columnNumber: 77
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx [app-ssr] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx [app-ssr] (ecmascript)"));
}),
];

//# sourceMappingURL=1fos_components_experience_previews_AccessibleDesignSystemPreview_tsx_0f-ag_8wdn04q._.js.map