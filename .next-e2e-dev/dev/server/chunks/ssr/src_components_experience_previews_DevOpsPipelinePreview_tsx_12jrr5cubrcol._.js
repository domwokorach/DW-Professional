module.exports = [
"[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DevOpsPipelinePreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experience-previews.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const FAIL_AT = 3; // the "Tests" stage in the failure scenario
const KEYWORDS = /\b(from|import|def|return)\b/;
/** One highlighted Python line, split into keyword / string / decorator / plain spans. */ function Code({ line }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: line.split(/(\bfrom\b|\bimport\b|\bdef\b|\breturn\b|"[^"]*"|@\w+)/).map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: KEYWORDS.test(p) ? 'tk-kw' : p.startsWith('"') ? 'tk-str' : p.startsWith('@') ? 'tk-dec' : undefined,
                children: p
            }, i, false, {
                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                lineNumber: 14,
                columnNumber: 5
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
function DevOpsPipelinePreview({ player }) {
    const [fail, setFail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const stageAt = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].length, Math.floor(player.tick / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PIPELINE_STAGE_TICKS"]));
    const statusOf = (i)=>{
        if (fail && i > FAIL_AT) return 'pending';
        if (fail && i === FAIL_AT && i < stageAt) return 'failed';
        return i < stageAt ? 'success' : i === stageAt && player.tick < player.total ? 'running' : 'pending';
    };
    const reached = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].findIndex((s)=>s.id === id) < stageAt && !(fail && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].findIndex((s)=>s.id === id) >= FAIL_AT);
    const log = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].slice(0, Math.min(stageAt + 1, fail ? FAIL_AT + 1 : 9)).map((s, i)=>`${statusOf(i) === 'failed' ? '✗' : statusOf(i) === 'success' ? '✓' : '…'} ${s.detail}`);
    const done = !fail && stageAt >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pv-pipe",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "pv-pipe__stages",
                "aria-label": "Pipeline stages",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineStages"].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: `pv-stage is-${statusOf(i)}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pv-stage__dot",
                                "aria-hidden": "true",
                                children: statusOf(i) === 'success' ? '✓' : statusOf(i) === 'failed' ? '✗' : i + 1
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pv-stage__label",
                                children: s.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 37,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: [
                                    ": ",
                                    statusOf(i)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this)
                        ]
                    }, s.id, true, {
                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-pipe__bar",
                role: "progressbar",
                "aria-label": "Pipeline progress",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(Math.min(player.tick, player.total) / player.total * 100),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        transform: `scaleX(${Math.min(player.tick, player.total) / player.total})`
                    },
                    className: fail && stageAt > FAIL_AT ? 'is-failed' : undefined
                }, void 0, false, {
                    fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-pipe__grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "pv-code",
                        "aria-label": "Python code preview",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pipelineCode"].map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Code, {
                                    line: l
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                    lineNumber: 46,
                                    columnNumber: 108
                                }, this)
                            }, i, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 46,
                                columnNumber: 95
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pv-pipe__log",
                        "aria-label": "Pipeline log",
                        children: log.map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: l.startsWith('✗') ? 'is-failed' : l.startsWith('✓') ? 'is-ok' : '',
                                children: l
                            }, i, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 47,
                                columnNumber: 84
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pv-pipe__infra",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pv-infra__row",
                                children: reached('docker') && [
                                    0,
                                    1,
                                    2
                                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pv-container",
                                        style: {
                                            animationDelay: `${n * 120}ms`
                                        },
                                        children: "🐳"
                                    }, n, false, {
                                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                        lineNumber: 49,
                                        columnNumber: 85
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pv-infra__row",
                                children: reached('k8s') && [
                                    0,
                                    1,
                                    2,
                                    3
                                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pv-pod",
                                        style: {
                                            animationDelay: `${n * 120}ms`
                                        }
                                    }, n, false, {
                                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                        lineNumber: 50,
                                        columnNumber: 85
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `pv-cloud${reached('aws') ? ' is-on' : ''}`,
                                children: [
                                    "AWS",
                                    done && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: " · healthy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                        lineNumber: 51,
                                        columnNumber: 84
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "pv-toggle",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        checked: fail,
                        onChange: (e)=>{
                            setFail(e.target.checked);
                            player.replay();
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                        lineNumber: 54,
                        columnNumber: 36
                    }, this),
                    " Simulate a failing test run"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx [app-ssr] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx [app-ssr] (ecmascript)"));
}),
];

//# sourceMappingURL=src_components_experience_previews_DevOpsPipelinePreview_tsx_12jrr5cubrcol._.js.map