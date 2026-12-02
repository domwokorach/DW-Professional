module.exports = [
"[project]/src/components/experience/previews/Neo4jGraphPreview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GRAPH_AUTOMATION_TICKS",
    ()=>GRAPH_AUTOMATION_TICKS,
    "GRAPH_QUERY_TICKS",
    ()=>GRAPH_QUERY_TICKS,
    "GRAPH_TOTAL",
    ()=>GRAPH_TOTAL,
    "default",
    ()=>Neo4jGraphPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experience-previews.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const GRAPH_AUTOMATION_TICKS = 16;
const GRAPH_QUERY_TICKS = 12;
const GRAPH_TOTAL = GRAPH_AUTOMATION_TICKS + GRAPH_QUERY_TICKS * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchQueries"].length;
function Neo4jGraphPreview({ player }) {
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [manual, setManual] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>()=>window.clearTimeout(timer.current), []);
    const auto = player.tick - GRAPH_AUTOMATION_TICKS;
    const autoQuery = auto >= 0 ? Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchQueries"].length - 1, Math.floor(auto / GRAPH_QUERY_TICKS)) : -1;
    const qi = manual ?? autoQuery;
    const searching = busy || manual === null && auto >= 0 && auto % GRAPH_QUERY_TICKS < 4 && player.tick < player.total;
    const query = qi >= 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchQueries"][qi] : null;
    const stage = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["automationSteps"].length - 1, Math.floor(player.tick / GRAPH_AUTOMATION_TICKS * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["automationSteps"].length));
    const reveal = player.tick / (GRAPH_AUTOMATION_TICKS * 0.6);
    const related = new Set(picked ? [
        picked,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["graphEdges"].flatMap(([a, b])=>a === picked ? [
                b
            ] : b === picked ? [
                a
            ] : [])
    ] : []);
    const hits = new Set(!searching && query ? query.hits : []);
    const lit = (id)=>related.has(id) || hits.has(id);
    const edgeLit = ([a, b])=>picked ? a === picked || b === picked : hits.has(a) && hits.has(b);
    const byId = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["graphNodes"].map((n)=>[
            n.id,
            n
        ]));
    const run = (i)=>{
        window.clearTimeout(timer.current);
        setManual(i);
        setPicked(null);
        setBusy(true);
        timer.current = window.setTimeout(()=>setBusy(false), 700);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pv-graph",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "pv-auto",
                "aria-label": "Python automation progression",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["automationSteps"].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: i <= stage ? 'is-on' : '',
                        "aria-current": i === stage ? 'step' : undefined,
                        children: s
                    }, s, false, {
                        fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                        lineNumber: 38,
                        columnNumber: 40
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 400 250",
                className: "pv-graph__svg",
                role: "group",
                "aria-label": "Illustrative organisation graph. Select a node to highlight its relationships.",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["graphEdges"].map(([a, b], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            className: edgeLit([
                                a,
                                b
                            ]) ? 'is-lit' : undefined,
                            x1: byId[a].x,
                            y1: byId[a].y,
                            x2: byId[b].x,
                            y2: byId[b].y,
                            style: {
                                opacity: Math.min(1, reveal)
                            }
                        }, i, false, {
                            fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                            lineNumber: 41,
                            columnNumber: 40
                        }, this)),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["graphNodes"].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: `pv-node pv-node--${n.kind}${lit(n.id) ? ' is-lit' : ''}`,
                            transform: `translate(${n.x} ${n.y})`,
                            tabIndex: 0,
                            role: "button",
                            "aria-pressed": picked === n.id,
                            "aria-label": `${n.label}, ${n.kind}`,
                            style: {
                                opacity: Math.min(1, Math.max(0, reveal * 1.4 - i * 0.08))
                            },
                            onClick: ()=>{
                                setPicked(picked === n.id ? null : n.id);
                                setManual(null);
                            },
                            onKeyDown: (e)=>{
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setPicked(picked === n.id ? null : n.id);
                                    setManual(null);
                                }
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    r: "11"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    y: "24",
                                    textAnchor: "middle",
                                    children: n.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                    lineNumber: 47,
                                    columnNumber: 30
                                }, this)
                            ]
                        }, n.id, true, {
                            fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-search",
                role: "search",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pv-search__field",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                children: "⌕"
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                lineNumber: 52,
                                columnNumber: 62
                            }, this),
                            query ? query.query : 'Ask the knowledge graph…',
                            searching && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "pv-spinner",
                                "aria-label": "Searching"
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                lineNumber: 52,
                                columnNumber: 159
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pv-chips",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchQueries"].map((q, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "pv-btn pv-btn--chip",
                                "aria-pressed": qi === i,
                                onClick: ()=>run(i),
                                children: q.query
                            }, q.query, false, {
                                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                lineNumber: 53,
                                columnNumber: 64
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    query && !searching && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "pv-results",
                        "aria-label": "Illustrative search results",
                        children: query.results.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: r
                            }, r, false, {
                                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                                lineNumber: 54,
                                columnNumber: 127
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                        lineNumber: 54,
                        columnNumber: 33
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/experience/previews/Neo4jGraphPreview.tsx [app-ssr] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/experience/previews/Neo4jGraphPreview.tsx [app-ssr] (ecmascript)"));
}),
];

//# sourceMappingURL=src_components_experience_previews_Neo4jGraphPreview_tsx_077t4v5_h5ogb._.js.map