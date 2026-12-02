(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/animate-ui/icons/download.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Download",
    ()=>Download,
    "DownloadIcon",
    ()=>Download,
    "animations",
    ()=>animations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const animations = {
    default: {
        group: {
            initial: {
                y: 0,
                transition: {
                    duration: 0.3,
                    ease: 'easeInOut'
                }
            },
            animate: {
                y: 2,
                transition: {
                    duration: 0.3,
                    ease: 'easeInOut'
                }
            }
        },
        path1: {},
        path2: {},
        path3: {}
    },
    'default-loop': {
        group: {
            initial: {
                y: 0
            },
            animate: {
                y: [
                    0,
                    2,
                    0
                ],
                transition: {
                    duration: 0.6,
                    ease: 'easeInOut'
                }
            }
        },
        path1: {},
        path2: {},
        path3: {}
    }
};
function IconComponent({ size, ...props }) {
    _s();
    const { controls } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"])();
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVariants"])(animations);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].g, {
                variants: variants.group,
                initial: "initial",
                animate: controls,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                        d: "M12 15V3",
                        variants: variants.path1,
                        initial: "initial",
                        animate: controls
                    }, void 0, false, {
                        fileName: "[project]/src/components/animate-ui/icons/download.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                        d: "m7 10 5 5 5-5",
                        variants: variants.path2,
                        initial: "initial",
                        animate: controls
                    }, void 0, false, {
                        fileName: "[project]/src/components/animate-ui/icons/download.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/animate-ui/icons/download.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
                variants: variants.path3,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/download.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animate-ui/icons/download.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(IconComponent, "uJzetn8YtabN2Vs/8Cl1lKii/gU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"]
    ];
});
_c = IconComponent;
function Download(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconWrapper"], {
        icon: IconComponent,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/download.tsx",
        lineNumber: 89,
        columnNumber: 10
    }, this);
}
_c1 = Download;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "IconComponent");
__turbopack_context__.k.register(_c1, "Download");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animate-ui/icons/icon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnimateIcon",
    ()=>AnimateIcon,
    "IconWrapper",
    ()=>IconWrapper,
    "getVariants",
    ()=>getVariants,
    "pathClassName",
    ()=>pathClassName,
    "staticAnimations",
    ()=>staticAnimations,
    "useAnimateIconContext",
    ()=>useAnimateIconContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$hooks$2f$use$2d$animation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/hooks/use-animation.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$is$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-is-in-view.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$primitives$2f$animate$2f$slot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/primitives/animate/slot.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const staticAnimations = {
    path: {
        initial: {
            pathLength: 1
        },
        animate: {
            pathLength: [
                0.05,
                1
            ],
            transition: {
                duration: 0.8,
                ease: 'easeInOut'
            }
        }
    },
    'path-loop': {
        initial: {
            pathLength: 1
        },
        animate: {
            pathLength: [
                1,
                0.05,
                1
            ],
            transition: {
                duration: 1.6,
                ease: 'easeInOut'
            }
        }
    }
};
const AnimateIconContext = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](null);
function useAnimateIconContext() {
    _s();
    const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](AnimateIconContext);
    if (!context) return {
        controls: undefined,
        animation: 'default',
        loop: undefined,
        loopDelay: undefined,
        active: undefined,
        animate: undefined,
        initialOnAnimateEnd: undefined,
        completeOnStop: undefined,
        persistOnAnimateEnd: undefined,
        delay: undefined
    };
    return context;
}
_s(useAnimateIconContext, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
function composeEventHandlers(theirs, ours) {
    return (event)=>{
        theirs?.(event);
        ours?.(event);
    };
}
function AnimateIcon({ asChild = false, animate = false, animateOnHover = false, animateOnTap = false, animateOnView = false, animateOnViewMargin = '0px', animateOnViewOnce = true, animation = 'default', loop = false, loopDelay = 0, initialOnAnimateEnd = false, completeOnStop = false, persistOnAnimateEnd = false, delay = 0, children, ...props }) {
    _s1();
    const controls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$hooks$2f$use$2d$animation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimation"])();
    const [localAnimate, setLocalAnimate] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "AnimateIcon.useState": ()=>{
            if (animate === undefined || animate === false) return false;
            return delay <= 0;
        }
    }["AnimateIcon.useState"]);
    const [currentAnimation, setCurrentAnimation] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](typeof animate === 'string' ? animate : animation);
    const [status, setStatus] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]('initial');
    const delayRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const loopDelayRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const isAnimateInProgressRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](false);
    const animateEndPromiseRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const resolveAnimateEndRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const activeRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](localAnimate);
    const runGenRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](0);
    const cancelledRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](false);
    const bumpGeneration = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AnimateIcon.useCallback[bumpGeneration]": ()=>{
            runGenRef.current++;
        }
    }["AnimateIcon.useCallback[bumpGeneration]"], []);
    const startAnimation = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AnimateIcon.useCallback[startAnimation]": (trigger)=>{
            const next = typeof trigger === 'string' ? trigger : animation;
            bumpGeneration();
            if (delayRef.current) {
                clearTimeout(delayRef.current);
                delayRef.current = null;
            }
            setCurrentAnimation(next);
            if (delay > 0) {
                setLocalAnimate(false);
                delayRef.current = setTimeout({
                    "AnimateIcon.useCallback[startAnimation]": ()=>{
                        setLocalAnimate(true);
                    }
                }["AnimateIcon.useCallback[startAnimation]"], delay);
            } else {
                setLocalAnimate(true);
            }
        }
    }["AnimateIcon.useCallback[startAnimation]"], [
        animation,
        delay,
        bumpGeneration
    ]);
    const stopAnimation = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AnimateIcon.useCallback[stopAnimation]": ()=>{
            bumpGeneration();
            if (delayRef.current) {
                clearTimeout(delayRef.current);
                delayRef.current = null;
            }
            if (loopDelayRef.current) {
                clearTimeout(loopDelayRef.current);
                loopDelayRef.current = null;
            }
            setLocalAnimate(false);
        }
    }["AnimateIcon.useCallback[stopAnimation]"], [
        bumpGeneration
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AnimateIcon.useEffect": ()=>{
            activeRef.current = localAnimate;
        }
    }["AnimateIcon.useEffect"], [
        localAnimate
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AnimateIcon.useEffect": ()=>{
            if (animate === undefined) return;
            setCurrentAnimation(typeof animate === 'string' ? animate : animation);
            if (animate) startAnimation(animate);
            else stopAnimation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AnimateIcon.useEffect"], [
        animate
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AnimateIcon.useEffect": ()=>{
            return ({
                "AnimateIcon.useEffect": ()=>{
                    if (delayRef.current) clearTimeout(delayRef.current);
                    if (loopDelayRef.current) clearTimeout(loopDelayRef.current);
                }
            })["AnimateIcon.useEffect"];
        }
    }["AnimateIcon.useEffect"], []);
    const viewOuterRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const { ref: inViewRef, isInView } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$is$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIsInView"])(viewOuterRef, {
        inView: !!animateOnView,
        inViewOnce: animateOnViewOnce,
        inViewMargin: animateOnViewMargin
    });
    const startAnim = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AnimateIcon.useCallback[startAnim]": async (anim, method = 'start')=>{
            try {
                await controls[method](anim);
                setStatus(anim);
            } catch  {
                return;
            }
        }
    }["AnimateIcon.useCallback[startAnim]"], [
        controls
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AnimateIcon.useEffect": ()=>{
            if (!animateOnView) return;
            if (isInView) startAnimation(animateOnView);
            else stopAnimation();
        }
    }["AnimateIcon.useEffect"], [
        isInView,
        animateOnView,
        startAnimation,
        stopAnimation
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AnimateIcon.useEffect": ()=>{
            const gen = ++runGenRef.current;
            cancelledRef.current = false;
            async function run() {
                if (cancelledRef.current || gen !== runGenRef.current) {
                    await startAnim('initial');
                    return;
                }
                if (!localAnimate) {
                    if (completeOnStop && isAnimateInProgressRef.current && animateEndPromiseRef.current) {
                        try {
                            await animateEndPromiseRef.current;
                        } catch  {
                        // noop
                        }
                    }
                    if (!persistOnAnimateEnd) {
                        if (cancelledRef.current || gen !== runGenRef.current) {
                            await startAnim('initial');
                            return;
                        }
                        await startAnim('initial');
                    }
                    return;
                }
                if (loop) {
                    if (cancelledRef.current || gen !== runGenRef.current) {
                        await startAnim('initial');
                        return;
                    }
                    await startAnim('initial', 'set');
                }
                isAnimateInProgressRef.current = true;
                animateEndPromiseRef.current = new Promise({
                    "AnimateIcon.useEffect.run": (resolve)=>{
                        resolveAnimateEndRef.current = resolve;
                    }
                }["AnimateIcon.useEffect.run"]);
                if (cancelledRef.current || gen !== runGenRef.current) {
                    isAnimateInProgressRef.current = false;
                    resolveAnimateEndRef.current?.();
                    resolveAnimateEndRef.current = null;
                    animateEndPromiseRef.current = null;
                    await startAnim('initial');
                    return;
                }
                await startAnim('animate');
                if (cancelledRef.current || gen !== runGenRef.current) {
                    isAnimateInProgressRef.current = false;
                    resolveAnimateEndRef.current?.();
                    resolveAnimateEndRef.current = null;
                    animateEndPromiseRef.current = null;
                    await startAnim('initial');
                    return;
                }
                isAnimateInProgressRef.current = false;
                resolveAnimateEndRef.current?.();
                resolveAnimateEndRef.current = null;
                animateEndPromiseRef.current = null;
                if (initialOnAnimateEnd) {
                    if (cancelledRef.current || gen !== runGenRef.current) {
                        await startAnim('initial');
                        return;
                    }
                    await startAnim('initial', 'set');
                }
                if (loop) {
                    if (loopDelay > 0) {
                        await new Promise({
                            "AnimateIcon.useEffect.run": (resolve)=>{
                                loopDelayRef.current = setTimeout({
                                    "AnimateIcon.useEffect.run": ()=>{
                                        loopDelayRef.current = null;
                                        resolve();
                                    }
                                }["AnimateIcon.useEffect.run"], loopDelay);
                            }
                        }["AnimateIcon.useEffect.run"]);
                        if (cancelledRef.current || gen !== runGenRef.current) {
                            await startAnim('initial');
                            return;
                        }
                        if (!activeRef.current) {
                            if (status !== 'initial' && !persistOnAnimateEnd) await startAnim('initial');
                            return;
                        }
                    } else {
                        if (!activeRef.current) {
                            if (status !== 'initial' && !persistOnAnimateEnd) await startAnim('initial');
                            return;
                        }
                    }
                    if (cancelledRef.current || gen !== runGenRef.current) {
                        await startAnim('initial');
                        return;
                    }
                    await run();
                }
            }
            void run();
            return ({
                "AnimateIcon.useEffect": ()=>{
                    cancelledRef.current = true;
                    if (delayRef.current) {
                        clearTimeout(delayRef.current);
                        delayRef.current = null;
                    }
                    if (loopDelayRef.current) {
                        clearTimeout(loopDelayRef.current);
                        loopDelayRef.current = null;
                    }
                }
            })["AnimateIcon.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["AnimateIcon.useEffect"], [
        localAnimate,
        controls
    ]);
    const childProps = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"](children) ? children.props : {};
    const handleMouseEnter = composeEventHandlers(childProps.onMouseEnter, ()=>{
        if (animateOnHover) startAnimation(animateOnHover);
    });
    const handleMouseLeave = composeEventHandlers(childProps.onMouseLeave, ()=>{
        if (animateOnHover || animateOnTap) stopAnimation();
    });
    const handlePointerDown = composeEventHandlers(childProps.onPointerDown, ()=>{
        if (animateOnTap) startAnimation(animateOnTap);
    });
    const handlePointerUp = composeEventHandlers(childProps.onPointerUp, ()=>{
        if (animateOnTap) stopAnimation();
    });
    const content = asChild ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$primitives$2f$animate$2f$slot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"], {
        ref: inViewRef,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onPointerDown: handlePointerDown,
        onPointerUp: handlePointerUp,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
        lineNumber: 406,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
        ref: inViewRef,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onPointerDown: handlePointerDown,
        onPointerUp: handlePointerUp,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
        lineNumber: 417,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimateIconContext.Provider, {
        value: {
            controls,
            animation: currentAnimation,
            loop,
            loopDelay,
            active: localAnimate,
            animate,
            initialOnAnimateEnd,
            completeOnStop,
            delay
        },
        children: content
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
        lineNumber: 430,
        columnNumber: 5
    }, this);
}
_s1(AnimateIcon, "udzC23I+TWU8SuOe0Kgz2WrN1M4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$hooks$2f$use$2d$animation$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$is$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIsInView"]
    ];
});
_c = AnimateIcon;
const pathClassName = "[&_[stroke-dasharray='1px_1px']]:![stroke-dasharray:1px_0px]";
function IconWrapper({ size = 28, animation: animationProp, animate, animateOnHover, animateOnTap, animateOnView, animateOnViewMargin, animateOnViewOnce, icon: IconComponent, loop, loopDelay, persistOnAnimateEnd, initialOnAnimateEnd, delay, completeOnStop, className, ...props }) {
    _s2();
    const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](AnimateIconContext);
    if (context) {
        const { controls, animation: parentAnimation, loop: parentLoop, loopDelay: parentLoopDelay, active: parentActive, animate: parentAnimate, persistOnAnimateEnd: parentPersistOnAnimateEnd, initialOnAnimateEnd: parentInitialOnAnimateEnd, delay: parentDelay, completeOnStop: parentCompleteOnStop } = context;
        const hasOverrides = animate !== undefined || animateOnHover !== undefined || animateOnTap !== undefined || animateOnView !== undefined || loop !== undefined || loopDelay !== undefined || initialOnAnimateEnd !== undefined || persistOnAnimateEnd !== undefined || delay !== undefined || completeOnStop !== undefined;
        if (hasOverrides) {
            const inheritedAnimate = parentActive ? animationProp ?? parentAnimation ?? 'default' : false;
            const finalAnimate = animate ?? parentAnimate ?? inheritedAnimate;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimateIcon, {
                animate: finalAnimate,
                animateOnHover: animateOnHover,
                animateOnTap: animateOnTap,
                animateOnView: animateOnView,
                animateOnViewMargin: animateOnViewMargin,
                animateOnViewOnce: animateOnViewOnce,
                animation: animationProp ?? parentAnimation,
                loop: loop ?? parentLoop,
                loopDelay: loopDelay ?? parentLoopDelay,
                persistOnAnimateEnd: persistOnAnimateEnd ?? parentPersistOnAnimateEnd,
                initialOnAnimateEnd: initialOnAnimateEnd ?? parentInitialOnAnimateEnd,
                delay: delay ?? parentDelay,
                completeOnStop: completeOnStop ?? parentCompleteOnStop,
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                    size: size,
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className, ((animationProp ?? parentAnimation) === 'path' || (animationProp ?? parentAnimation) === 'path-loop') && pathClassName),
                    ...props
                }, void 0, false, {
                    fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
                    lineNumber: 524,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
                lineNumber: 508,
                columnNumber: 9
            }, this);
        }
        const animationToUse = animationProp ?? parentAnimation;
        const loopToUse = parentLoop;
        const loopDelayToUse = parentLoopDelay;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimateIconContext.Provider, {
            value: {
                controls,
                animation: animationToUse,
                loop: loopToUse,
                loopDelay: loopDelayToUse,
                active: parentActive,
                animate: parentAnimate,
                initialOnAnimateEnd: parentInitialOnAnimateEnd,
                delay: parentDelay,
                completeOnStop: parentCompleteOnStop
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                size: size,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className, (animationToUse === 'path' || animationToUse === 'path-loop') && pathClassName),
                ...props
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
                lineNumber: 556,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
            lineNumber: 543,
            columnNumber: 7
        }, this);
    }
    if (animate !== undefined || animateOnHover !== undefined || animateOnTap !== undefined || animateOnView !== undefined || animationProp !== undefined) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimateIcon, {
            animate: animate,
            animateOnHover: animateOnHover,
            animateOnTap: animateOnTap,
            animateOnView: animateOnView,
            animateOnViewMargin: animateOnViewMargin,
            animateOnViewOnce: animateOnViewOnce,
            animation: animationProp,
            loop: loop,
            loopDelay: loopDelay,
            delay: delay,
            completeOnStop: completeOnStop,
            asChild: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                size: size,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className, (animationProp === 'path' || animationProp === 'path-loop') && pathClassName),
                ...props
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
                lineNumber: 591,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
            lineNumber: 577,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
        size: size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className, (animationProp === 'path' || animationProp === 'path-loop') && pathClassName),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/icon.tsx",
        lineNumber: 605,
        columnNumber: 5
    }, this);
}
_s2(IconWrapper, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
_c1 = IconWrapper;
function getVariants(animations) {
    _s3();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { animation: animationType } = useAnimateIconContext();
    let result;
    if (animationType in staticAnimations) {
        const variant = staticAnimations[animationType];
        result = {};
        for(const key in animations.default){
            if ((animationType === 'path' || animationType === 'path-loop') && key.includes('group')) continue;
            result[key] = variant;
        }
    } else {
        result = animations[animationType] ?? animations.default;
    }
    return result;
}
_s3(getVariants, "qztK/zt84JVyow5xZbdCZclkUvQ=", false, function() {
    return [
        useAnimateIconContext
    ];
});
;
var _c, _c1;
__turbopack_context__.k.register(_c, "AnimateIcon");
__turbopack_context__.k.register(_c1, "IconWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animate-ui/icons/link.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Link",
    ()=>Link,
    "LinkIcon",
    ()=>Link,
    "animations",
    ()=>animations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const animations = {
    default: {
        path1: {
            initial: {
                x: 0,
                y: 0,
                pathLength: 1,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            },
            animate: {
                x: -1.5,
                y: 1.5,
                pathLength: 0.85,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            }
        },
        path2: {
            initial: {
                x: 0,
                y: 0,
                pathLength: 1,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            },
            animate: {
                x: 1.5,
                y: -1.5,
                pathLength: 0.85,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            }
        }
    },
    'default-loop': {
        path1: {
            initial: {
                x: 0,
                y: 0,
                pathLength: 1,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            },
            animate: {
                x: [
                    0,
                    -1.5,
                    0
                ],
                y: [
                    0,
                    1.5,
                    0
                ],
                pathLength: [
                    1,
                    0.85,
                    1
                ],
                transition: {
                    duration: 0.8,
                    ease: 'easeInOut'
                }
            }
        },
        path2: {
            initial: {
                x: 0,
                y: 0,
                pathLength: 1,
                transition: {
                    duration: 0.4,
                    ease: 'easeInOut'
                }
            },
            animate: {
                x: [
                    0,
                    1.5,
                    0
                ],
                y: [
                    0,
                    -1.5,
                    0
                ],
                pathLength: [
                    1,
                    0.85,
                    1
                ],
                transition: {
                    duration: 0.8,
                    ease: 'easeInOut'
                }
            }
        }
    }
};
function IconComponent({ size, ...props }) {
    _s();
    const { controls } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"])();
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVariants"])(animations);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
                variants: variants.path1,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/link.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
                variants: variants.path2,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/link.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animate-ui/icons/link.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_s(IconComponent, "uJzetn8YtabN2Vs/8Cl1lKii/gU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"]
    ];
});
_c = IconComponent;
function Link(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconWrapper"], {
        icon: IconComponent,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/link.tsx",
        lineNumber: 136,
        columnNumber: 10
    }, this);
}
_c1 = Link;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "IconComponent");
__turbopack_context__.k.register(_c1, "Link");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animate-ui/icons/moon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Moon",
    ()=>Moon,
    "MoonIcon",
    ()=>Moon,
    "animations",
    ()=>animations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const animations = {
    default: {
        path: {
            initial: {
                rotate: 0,
                transition: {
                    duration: 0.5,
                    ease: 'easeInOut'
                }
            },
            animate: {
                rotate: [
                    0,
                    -30,
                    400,
                    360
                ],
                transition: {
                    duration: 1.2,
                    times: [
                        0,
                        0.25,
                        0.75,
                        1
                    ],
                    ease: [
                        'easeInOut',
                        'easeInOut',
                        'easeInOut'
                    ]
                }
            }
        }
    },
    balancing: {
        path: {
            initial: {
                rotate: 0,
                transition: {
                    duration: 0.5,
                    ease: 'easeInOut'
                }
            },
            animate: {
                rotate: [
                    0,
                    -30,
                    25,
                    -15,
                    10,
                    -5,
                    0
                ],
                transition: {
                    duration: 1.2,
                    ease: 'easeInOut'
                }
            }
        }
    }
};
function IconComponent({ size, ...props }) {
    _s();
    const { controls } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"])();
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVariants"])(animations);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        initial: "initial",
        animate: controls,
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
            d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
            variants: variants.path,
            initial: "initial",
            animate: controls
        }, void 0, false, {
            fileName: "[project]/src/components/animate-ui/icons/moon.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/moon.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_s(IconComponent, "uJzetn8YtabN2Vs/8Cl1lKii/gU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"]
    ];
});
_c = IconComponent;
function Moon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconWrapper"], {
        icon: IconComponent,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/moon.tsx",
        lineNumber: 85,
        columnNumber: 10
    }, this);
}
_c1 = Moon;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "IconComponent");
__turbopack_context__.k.register(_c1, "Moon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animate-ui/icons/sun.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sun",
    ()=>Sun,
    "SunIcon",
    ()=>Sun,
    "animations",
    ()=>animations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const animations = {
    default: (()=>{
        const animation = {
            circle: {}
        };
        for(let i = 1; i <= 8; i++){
            animation[`line${i}`] = {
                initial: {
                    opacity: 1,
                    scale: 1
                },
                animate: {
                    opacity: [
                        0,
                        1
                    ],
                    pathLength: [
                        0,
                        1
                    ],
                    transition: {
                        duration: 0.6,
                        ease: 'easeInOut',
                        delay: (i - 1) * 0.15
                    }
                }
            };
        }
        return animation;
    })()
};
function IconComponent({ size, ...props }) {
    _s();
    const { controls } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"])();
    const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVariants"])(animations);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        initial: "initial",
        animate: controls,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].circle, {
                cx: "12",
                cy: "12",
                r: "4",
                variants: variants.circle,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "12",
                y1: "4",
                x2: "12",
                y2: "2",
                variants: variants.line1,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "17.7",
                y1: "6.3",
                x2: "19.1",
                y2: "4.9",
                variants: variants.line2,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "20",
                y1: "12",
                x2: "22",
                y2: "12",
                variants: variants.line3,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "17.7",
                y1: "17.7",
                x2: "19.1",
                y2: "19.1",
                variants: variants.line4,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "12",
                y1: "20",
                x2: "12",
                y2: "22",
                variants: variants.line5,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "6.3",
                y1: "17.7",
                x2: "4.9",
                y2: "19.1",
                variants: variants.line6,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "4",
                y1: "12",
                x2: "2",
                y2: "12",
                variants: variants.line7,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: "6.3",
                y1: "6.3",
                x2: "4.9",
                y2: "4.9",
                variants: variants.line8,
                initial: "initial",
                animate: controls
            }, void 0, false, {
                fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(IconComponent, "uJzetn8YtabN2Vs/8Cl1lKii/gU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnimateIconContext"]
    ];
});
_c = IconComponent;
function Sun(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconWrapper"], {
        icon: IconComponent,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/icons/sun.tsx",
        lineNumber: 144,
        columnNumber: 10
    }, this);
}
_c1 = Sun;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "IconComponent");
__turbopack_context__.k.register(_c1, "Sun");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animate-ui/primitives/animate/slot.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Slot",
    ()=>Slot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$motion$2f$utils$2f$is$2d$motion$2d$component$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/motion/utils/is-motion-component.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function mergeRefs(...refs) {
    return (node)=>{
        refs.forEach((ref)=>{
            if (!ref) return;
            if (typeof ref === 'function') {
                ref(node);
            } else {
                ref.current = node;
            }
        });
    };
}
function mergeProps(childProps, slotProps) {
    const merged = {
        ...childProps,
        ...slotProps
    };
    if (childProps.className || slotProps.className) {
        merged.className = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(childProps.className, slotProps.className);
    }
    if (childProps.style || slotProps.style) {
        merged.style = {
            ...childProps.style,
            ...slotProps.style
        };
    }
    return merged;
}
function Slot({ children, ref, ...props }) {
    _s();
    const isAlreadyMotion = typeof children.type === 'object' && children.type !== null && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$motion$2f$utils$2f$is$2d$motion$2d$component$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMotionComponent"])(children.type);
    const Base = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "Slot.useMemo[Base]": ()=>isAlreadyMotion ? children.type : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].create(children.type)
    }["Slot.useMemo[Base]"], [
        isAlreadyMotion,
        children.type
    ]);
    if (!/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"](children)) return null;
    const Component = Base;
    const { ref: childRef, ...childProps } = children.props;
    const mergedProps = mergeProps(childProps, props);
    return(// Local edit: the cast only silences a typing mismatch between motion's component type and React 19's ref types.
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
        ...mergedProps,
        ref: mergeRefs(childRef, ref)
    }, void 0, false, {
        fileName: "[project]/src/components/animate-ui/primitives/animate/slot.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this));
}
_s(Slot, "XPDoIwXrpsrXlsN+MSgdC1gpGLQ=");
_c = Slot;
;
var _c;
__turbopack_context__.k.register(_c, "Slot");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animations/ConfettiOnInteract.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ConfettiOnInteract
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
// canvas-confetti is only downloaded the first time someone interacts with the text.
const ConfettiLayer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lazy"])(()=>__turbopack_context__.A("[project]/src/components/animations/ConfettiLayer.tsx [app-client] (ecmascript, async loader)"));
_c = ConfettiLayer;
/** Brand colours: navy, gold, blue, cyan, cream. */ const COLORS = [
    '#25233f',
    '#DA9C14',
    '#2563EB',
    '#0891B2',
    '#F1EEDF'
];
/** A small, short burst: enough to notice, too little to cover anything. */ const BURST = {
    particleCount: 36,
    spread: 70,
    startVelocity: 24,
    gravity: 1.1,
    decay: 0.92,
    ticks: 110,
    scalar: 0.85,
    colors: COLORS
};
const COOLDOWN_MS = 1400;
function ConfettiOnInteract({ children }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [armed, setArmed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const layer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pending = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const last = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Called once the lazy canvas is ready (twice in development, where React double-runs effects: the second
    // run is the one that survives, because the first instance is reset).
    const onReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConfettiOnInteract.useCallback[onReady]": (api)=>{
            layer.current = api;
            const options = pending.current;
            if (!options) return;
            void api.fire(options);
            setTimeout({
                "ConfettiOnInteract.useCallback[onReady]": ()=>{
                    if (pending.current === options) pending.current = null;
                }
            }["ConfettiOnInteract.useCallback[onReady]"], 100);
        }
    }["ConfettiOnInteract.useCallback[onReady]"], []);
    const burst = (e)=>{
        if (reduce) return;
        const now = performance.now();
        if (now - last.current < COOLDOWN_MS) return;
        last.current = now;
        const options = {
            ...BURST,
            origin: {
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight
            }
        };
        setArmed(true); // mounts the lazy canvas the first time
        if (layer.current) void layer.current.fire(options);
        else pending.current = options; // fired as soon as the canvas has loaded
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "confetti-target",
        onPointerEnter: (e)=>{
            if (e.pointerType === 'mouse') burst(e);
        },
        onClick: burst,
        children: [
            children,
            armed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: null,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ConfettiLayer, {
                    onReady: onReady
                }, void 0, false, {
                    fileName: "[project]/src/components/animations/ConfettiOnInteract.tsx",
                    lineNumber: 68,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/animations/ConfettiOnInteract.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animations/ConfettiOnInteract.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_s(ConfettiOnInteract, "2LraV/aVEWwi+y3NIb2ZAZyfAwg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = ConfettiOnInteract;
var _c, _c1;
__turbopack_context__.k.register(_c, "ConfettiLayer");
__turbopack_context__.k.register(_c1, "ConfettiOnInteract");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animations/EncryptedText.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EncryptedText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const GLYPHS = 'AZ01#%&@X/\\+-';
// Deterministic first frame so server and client render the same scramble.
const initialScramble = (text)=>[
        ...text
    ].map((c, i)=>c === ' ' ? c : GLYPHS[(i * 7 + 3) % GLYPHS.length]).join('');
function EncryptedText({ text, delay = 0, duration = 1000, tick = 55, render = (v)=>v, onDone }) {
    _s();
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "EncryptedText.useState": ()=>initialScramble(text)
    }["EncryptedText.useState"]);
    const done = value === text;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EncryptedText.useEffect": ()=>{
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                // Deferred a frame so state is set from a callback, not synchronously in the effect body.
                const raf = requestAnimationFrame({
                    "EncryptedText.useEffect.raf": ()=>{
                        setValue(text);
                        onDone?.();
                    }
                }["EncryptedText.useEffect.raf"]);
                return ({
                    "EncryptedText.useEffect": ()=>cancelAnimationFrame(raf)
                })["EncryptedText.useEffect"];
            }
            const chars = [
                ...text
            ];
            const span = duration / chars.length;
            let frame = 0;
            let lastSwap = 0;
            let start = 0;
            let current = chars.map({
                "EncryptedText.useEffect.current": (c, i)=>c === ' ' ? c : initialScramble(text)[i]
            }["EncryptedText.useEffect.current"]);
            const step = {
                "EncryptedText.useEffect.step": (now)=>{
                    if (!start) start = now + delay;
                    const elapsed = now - start;
                    const resolved = elapsed < 0 ? 0 : Math.min(chars.length, Math.floor(elapsed / span) + 1);
                    const swap = now - lastSwap >= tick;
                    if (swap) lastSwap = now;
                    current = chars.map({
                        "EncryptedText.useEffect.step": (c, i)=>{
                            if (i < resolved || c === ' ') return c;
                            return swap ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : current[i];
                        }
                    }["EncryptedText.useEffect.step"]);
                    setValue(current.join(''));
                    if (resolved < chars.length) frame = requestAnimationFrame(step);
                    else onDone?.();
                }
            }["EncryptedText.useEffect.step"];
            frame = requestAnimationFrame(step);
            return ({
                "EncryptedText.useEffect": ()=>cancelAnimationFrame(frame)
            })["EncryptedText.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["EncryptedText.useEffect"], [
        text,
        delay,
        duration,
        tick
    ]);
    if (done) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: render(text)
    }, void 0, false, {
        fileName: "[project]/src/components/animations/EncryptedText.tsx",
        lineNumber: 69,
        columnNumber: 20
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "encrypted-text",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: text
            }, void 0, false, {
                fileName: "[project]/src/components/animations/EncryptedText.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "encrypted-text__ghost",
                "aria-hidden": "true",
                children: render(text)
            }, void 0, false, {
                fileName: "[project]/src/components/animations/EncryptedText.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "encrypted-text__live",
                "aria-hidden": "true",
                children: render(value)
            }, void 0, false, {
                fileName: "[project]/src/components/animations/EncryptedText.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animations/EncryptedText.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s(EncryptedText, "oNcIZsCOiulYXeI3bF0qAdB9phs=");
_c = EncryptedText;
var _c;
__turbopack_context__.k.register(_c, "EncryptedText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Reveal,
    "reveal",
    ()=>reveal,
    "revealOnLoad",
    ()=>revealOnLoad
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
function reveal({ variant = 'up', order, exit = true } = {}) {
    return {
        'data-reveal': variant,
        suppressHydrationWarning: true,
        ...order === undefined ? {} : {
            'data-reveal-order': String(order)
        },
        ...exit ? {} : {
            'data-reveal-exit': 'none'
        }
    };
}
function revealOnLoad(order = 0) {
    return {
        'data-reveal-load': '',
        style: {
            '--rv-order': order
        }
    };
}
function Reveal({ as = 'div', children, className, ...options }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(as, {
        className,
        ...reveal(options)
    }, children);
}
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animations/TextType.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TextType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reveal-once.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
// Words stay unbreakable and characters are plain inline spans, so wrapping and
// kerning match the unsplit heading and nothing reflows while it types.
function Chars({ text }) {
    const words = text.split(' ');
    return words.map((word, w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "tt-word",
                    children: [
                        ...word
                    ].map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "tt-char",
                            children: c
                        }, i, false, {
                            fileName: "[project]/src/components/animations/TextType.tsx",
                            lineNumber: 21,
                            columnNumber: 58
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/animations/TextType.tsx",
                    lineNumber: 21,
                    columnNumber: 7
                }, this),
                w < words.length - 1 ? ' ' : null
            ]
        }, w, true, {
            fileName: "[project]/src/components/animations/TextType.tsx",
            lineNumber: 20,
            columnNumber: 5
        }, this));
}
_c = Chars;
function TextType({ prefix, emphasis, duration = 1.2, className, id }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRevealOnce"])(ref, {
        "TextType.useRevealOnce": // A CSS animation per character with a staggered delay (no animation library needed).
        (el)=>el.classList.add('tt-pending')
    }["TextType.useRevealOnce"], {
        "TextType.useRevealOnce": (el)=>{
            const chars = el.querySelectorAll('.tt-char');
            const stagger = Math.min(0.045, Math.max(0.025, duration / chars.length));
            chars.forEach({
                "TextType.useRevealOnce": (c, i)=>{
                    c.style.animationDelay = `${(i * stagger).toFixed(3)}s`;
                }
            }["TextType.useRevealOnce"]);
            el.classList.replace('tt-pending', 'tt-play');
        }
    }["TextType.useRevealOnce"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        ref: ref,
        id: id,
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: `${prefix} ${emphasis}`
            }, void 0, false, {
                fileName: "[project]/src/components/animations/TextType.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chars, {
                        text: prefix
                    }, void 0, false, {
                        fileName: "[project]/src/components/animations/TextType.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    ' ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chars, {
                            text: emphasis
                        }, void 0, false, {
                            fileName: "[project]/src/components/animations/TextType.tsx",
                            lineNumber: 48,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/animations/TextType.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/animations/TextType.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animations/TextType.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(TextType, "2907uWfA19lRcdqSCWBVVB9UkH8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRevealOnce"]
    ];
});
_c1 = TextType;
var _c, _c1;
__turbopack_context__.k.register(_c, "Chars");
__turbopack_context__.k.register(_c1, "TextType");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/animations/TrueFocus.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TrueFocus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animators$2f$waapi$2f$animate$2d$style$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__animateMini__as__animate$3e$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animators/waapi/animate-style.mjs [app-client] (ecmascript) <export animateMini as animate>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reveal-once.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const FROM = {
    filter: 'blur(6px)',
    opacity: '0.45',
    transform: 'scale(0.98)'
};
const EASE = [
    0.22,
    1,
    0.36,
    1
];
function TrueFocus({ prefix, emphasis, breakBeforeEmphasis = false, className }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRevealOnce"])(ref, {
        "TrueFocus.useRevealOnce": (el)=>el.querySelectorAll('.tf-word').forEach({
                "TrueFocus.useRevealOnce": (w)=>Object.assign(w.style, FROM)
            }["TrueFocus.useRevealOnce"])
    }["TrueFocus.useRevealOnce"], {
        "TrueFocus.useRevealOnce": (el)=>{
            const words = [
                ...el.querySelectorAll('.tf-word')
            ];
            const controls = words.map({
                "TrueFocus.useRevealOnce.controls": (w, i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animators$2f$waapi$2f$animate$2d$style$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__animateMini__as__animate$3e$__["animate"])(w, {
                        filter: [
                            'blur(6px)',
                            'blur(0px)'
                        ],
                        opacity: [
                            0.45,
                            1
                        ],
                        transform: [
                            'scale(0.98)',
                            'scale(1)'
                        ]
                    }, {
                        duration: 0.55,
                        delay: i * 0.15,
                        ease: EASE
                    })
            }["TrueFocus.useRevealOnce.controls"]);
            // Drop inline styles once settled so the heading ends exactly as authored.
            Promise.all(controls).then({
                "TrueFocus.useRevealOnce": ()=>words.forEach({
                        "TrueFocus.useRevealOnce": (w)=>w.removeAttribute('style')
                    }["TrueFocus.useRevealOnce"])
            }["TrueFocus.useRevealOnce"]);
            return ({
                "TrueFocus.useRevealOnce": ()=>controls.forEach({
                        "TrueFocus.useRevealOnce": (c)=>c.stop()
                    }["TrueFocus.useRevealOnce"])
            })["TrueFocus.useRevealOnce"];
        }
    }["TrueFocus.useRevealOnce"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        ref: ref,
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: `${prefix} ${emphasis}`
            }, void 0, false, {
                fileName: "[project]/src/components/animations/TrueFocus.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tf-word",
                        children: prefix
                    }, void 0, false, {
                        fileName: "[project]/src/components/animations/TrueFocus.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    breakBeforeEmphasis ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/components/animations/TrueFocus.tsx",
                        lineNumber: 45,
                        columnNumber: 32
                    }, this) : ' ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "tf-word",
                        children: emphasis
                    }, void 0, false, {
                        fileName: "[project]/src/components/animations/TrueFocus.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/animations/TrueFocus.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animations/TrueFocus.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(TrueFocus, "2907uWfA19lRcdqSCWBVVB9UkH8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reveal$2d$once$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRevealOnce"]
    ];
});
_c = TrueFocus;
var _c;
__turbopack_context__.k.register(_c, "TrueFocus");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/contact/CompanyField.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CompanyField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as SearchIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as XIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$companies$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/companies.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/motion/combobox.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$combobox$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Combobox$3e$__$3c$export__Combobox__as__ComboboxPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@base-ui/react/combobox/index.parts.mjs [app-client] (ecmascript) <export * as Combobox> <export Combobox as ComboboxPrimitive>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const DEBOUNCE_MS = 300;
/** A failed search is retried twice, after these pauses, then left to the next keystroke: recovers from a blip without hammering a struggling service. */ const RETRY_DELAYS_MS = [
    2000,
    6000
];
const SKELETON_ROWS = [
    0,
    1,
    2
];
const SOURCE_LABEL = {
    live: 'Companies House · Live',
    cached: 'Company database · Cached'
};
const statusTone = (s)=>!s ? 'unknown' : /^active$/i.test(s) ? 'active' : /dissolved|removed|closed|liquidation|receivership|administration|strike/i.test(s) ? 'inactive' : 'other';
const whenVerified = (iso)=>iso ? new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/London'
    }).format(new Date(iso)) : null;
function companyNameWithMatch(name, query) {
    const term = query.trim();
    const at = name.toLocaleLowerCase().indexOf(term.toLocaleLowerCase());
    if (!term || at < 0) return name;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            name.slice(0, at),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mark", {
                className: "company-option__match",
                children: name.slice(at, at + term.length)
            }, void 0, false, {
                fileName: "[project]/src/components/contact/CompanyField.tsx",
                lineNumber: 49,
                columnNumber: 31
            }, this),
            name.slice(at + term.length)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/contact/CompanyField.tsx",
        lineNumber: 49,
        columnNumber: 10
    }, this);
}
function CompanyField({ id, value, selection, onTextChange, onSelectionChange, onBlur, invalid, describedBy, maxLength, variant = 'contact', disabled = false, popupContainer }) {
    _s();
    const [results, setResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // 404 from the search API: the feature isn't configured here, so stop offering suggestions.
    const [unavailable, setUnavailable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // False when the last answer had no live Companies House results (saved records only): said honestly in the list.
    const [liveAvailable, setLiveAvailable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Failed searches already retried for this query. Keyed by the query so typing something new starts again at zero.
    const [retry, setRetry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        query: '',
        count: 0
    });
    const attempt = retry.query === value.trim() ? retry.count : 0;
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const selectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(selection);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CompanyField.useEffect": ()=>{
            selectionRef.current = selection;
        }
    }["CompanyField.useEffect"]);
    const selectedId = `${id}-selected`;
    const query = value.trim();
    // The text is exactly the picked company: nothing to search for.
    const showingSelection = Boolean(selection && value === selection.companyName);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CompanyField.useEffect": ()=>{
            if (unavailable || showingSelection || query.length < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$companies$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_SEARCH_MIN"]) {
                // eslint-disable-next-line react-hooks/set-state-in-effect -- resets the suggestions when the query no longer needs a search
                setState('idle');
                setResults([]);
                return;
            }
            setState('loading');
            const controller = new AbortController();
            let retryTimer;
            // Debounce (a retry already waited its own pause); the cleanup cancels the timers and any request still in flight,
            // so an older response can never replace a newer query's results.
            const timer = setTimeout({
                "CompanyField.useEffect.timer": async ()=>{
                    try {
                        const res = await fetch(`/api/companies/search?q=${encodeURIComponent(query)}`, {
                            signal: controller.signal
                        });
                        if (res.status === 404) {
                            setUnavailable(true);
                            return;
                        }
                        if (res.status === 400) {
                            // Characters the search doesn't accept: not an error the visitor needs to see.
                            setResults([]);
                            setState('empty');
                            return;
                        }
                        if (res.status === 429) {
                            setResults([]);
                            setState('limited');
                            return;
                        }
                        if (!res.ok) throw new Error(String(res.status));
                        const body = await res.json();
                        if (controller.signal.aborted) return;
                        setResults(body.companies);
                        setLiveAvailable(body.liveAvailable !== false);
                        setState(body.companies.length ? 'results' : 'empty');
                    } catch  {
                        if (controller.signal.aborted) return;
                        setResults([]);
                        setState('error');
                        if (attempt < RETRY_DELAYS_MS.length) retryTimer = setTimeout({
                            "CompanyField.useEffect.timer": ()=>setRetry({
                                    query,
                                    count: attempt + 1
                                })
                        }["CompanyField.useEffect.timer"], RETRY_DELAYS_MS[attempt]);
                    }
                }
            }["CompanyField.useEffect.timer"], attempt ? 0 : DEBOUNCE_MS);
            return ({
                "CompanyField.useEffect": ()=>{
                    clearTimeout(timer);
                    clearTimeout(retryTimer);
                    controller.abort();
                }
            })["CompanyField.useEffect"];
        }
    }["CompanyField.useEffect"], [
        query,
        attempt,
        showingSelection,
        unavailable
    ]);
    async function verify(company) {
        try {
            const res = await fetch(`/api/companies/verify?number=${encodeURIComponent(company.companyNumber)}`);
            if (!res.ok) return; // keep the pick as it is
            const body = await res.json();
            const current = selectionRef.current;
            if (current?.companyNumber !== company.companyNumber) return; // changed since
            onSelectionChange({
                ...body.company,
                verified: body.verified,
                verifiedAt: body.verifiedAt
            });
            // The company was renamed since the dataset was made: show the current name.
            if (body.company.companyName !== current.companyName) onTextChange(body.company.companyName);
        } catch  {
        // Network failure: the selection from search stays.
        }
    }
    function select(company) {
        if (!company) return;
        onSelectionChange(company);
        onTextChange(company.companyName);
        setOpen(false);
        void verify(company);
    }
    function clear() {
        onSelectionChange(null);
        onTextChange('');
        setOpen(false);
        inputRef.current?.focus();
    }
    const popupOpen = open && !unavailable && !showingSelection && query.length >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$companies$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_SEARCH_MIN"];
    const announcement = !popupOpen ? selection && showingSelection ? `Selected ${selection.companyName}, company number ${selection.companyNumber}.` : '' : state === 'loading' ? 'Searching UK companies…' : state === 'results' ? `${results.length} ${results.length === 1 ? 'company' : 'companies'} found.${liveAvailable ? '' : ' Showing saved company records.'} Use the up and down arrow keys to choose one.` : state === 'empty' ? 'No matching companies found.' : state === 'limited' ? 'Too many searches. Please try again shortly.' : state === 'error' ? 'Company suggestions are temporarily unavailable. You can still enter your company name manually.' : '';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: "user",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Combobox"], {
                items: results,
                filter: null,
                value: showingSelection ? selection : null,
                onValueChange: (company)=>select(company),
                inputValue: value,
                onInputValueChange: (text, details)=>{
                    // Only the visitor's own typing changes the text. Base UI's resets (Escape, close, blur)
                    // are ignored, so a name typed by hand is never wiped; the × button clears deliberately.
                    if (details.reason !== 'input-change') return;
                    onTextChange(text);
                    if (selection && text !== selection.companyName) onSelectionChange(null);
                },
                open: popupOpen,
                onOpenChange: setOpen,
                itemToStringLabel: (c)=>c.companyName,
                isItemEqualToValue: (a, b)=>a.companyNumber === b.companyNumber,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `company-input-wrap${variant === 'comment' ? ' company-input-wrap--comment' : ''}${variant === 'resume' ? ' company-input-wrap--resume' : ''}`,
                        "data-filled": value ? '' : undefined,
                        children: [
                            variant === 'resume' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "company-input-icon",
                                "aria-hidden": "true",
                                children: state === 'loading' && popupOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "company-spinner"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/contact/CompanyField.tsx",
                                    lineNumber: 202,
                                    columnNumber: 51
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__["SearchIcon"], {}, void 0, false, {
                                    fileName: "[project]/src/components/contact/CompanyField.tsx",
                                    lineNumber: 202,
                                    columnNumber: 90
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 201,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$combobox$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Combobox$3e$__$3c$export__Combobox__as__ComboboxPrimitive$3e$__["ComboboxPrimitive"].Input, {
                                ref: inputRef,
                                id: id,
                                name: "company",
                                className: "contact-control company-input",
                                placeholder: "Start typing a company name…",
                                autoComplete: "organization",
                                maxLength: maxLength,
                                spellCheck: false,
                                disabled: disabled,
                                onBlur: onBlur,
                                "aria-invalid": invalid || undefined,
                                "aria-describedby": [
                                    describedBy,
                                    selection && showingSelection ? selectedId : undefined
                                ].filter(Boolean).join(' ') || undefined
                            }, void 0, false, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this),
                            value && !disabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "company-clear",
                                onClick: clear,
                                "aria-label": selection ? `Remove ${selection.companyName}` : 'Clear company',
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__["XIcon"], {
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/contact/CompanyField.tsx",
                                    lineNumber: 221,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ComboboxContent"], {
                        className: `project-type-popup company-popup${variant === 'comment' ? ' company-popup--comment' : ''}${variant === 'resume' ? ' company-popup--resume' : ''}`,
                        container: popupContainer,
                        "aria-label": "Company suggestions",
                        transition: reduceMotion ? {
                            duration: 0
                        } : {
                            duration: 0.22,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        children: [
                            state === 'loading' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "company-popup__note",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-spinner"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 234,
                                                columnNumber: 69
                                            }, this),
                                            "Searching UK companies…"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 234,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "company-skeletons",
                                        "aria-hidden": "true",
                                        children: SKELETON_ROWS.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-skeleton",
                                                style: {
                                                    '--i': n
                                                }
                                            }, n, false, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 236,
                                                columnNumber: 43
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 235,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 233,
                                columnNumber: 13
                            }, this),
                            state === 'empty' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "company-popup__note",
                                children: [
                                    "No matching companies found.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "You can keep the name you typed, for example for a non-UK organisation."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 241,
                                        columnNumber: 76
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 241,
                                columnNumber: 13
                            }, this),
                            state === 'error' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "company-popup__note",
                                children: [
                                    "Company suggestions are temporarily unavailable.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "You can still enter your company name manually."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 244,
                                        columnNumber: 96
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 244,
                                columnNumber: 13
                            }, this),
                            state === 'limited' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "company-popup__note",
                                children: [
                                    "Too many searches. Please try again shortly.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "You can still type your company name."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 247,
                                        columnNumber: 92
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 247,
                                columnNumber: 13
                            }, this),
                            state === 'results' && !liveAvailable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "company-popup__note company-popup__note--info",
                                role: "note",
                                children: [
                                    "Showing saved company records.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Live Companies House search is unavailable, so details may be out of date."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 250,
                                        columnNumber: 116
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 250,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ComboboxList"], {
                                children: (company, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ComboboxItem"], {
                                        value: company,
                                        className: "company-option",
                                        style: {
                                            '--i': index
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-option__name",
                                                children: companyNameWithMatch(company.companyName, query)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 255,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-option__meta",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "company-option__number",
                                                        children: [
                                                            "Company no. ",
                                                            company.companyNumber
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 19
                                                    }, this),
                                                    company.companyStatus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "company-option__status",
                                                        "data-tone": statusTone(company.companyStatus),
                                                        children: company.companyStatus
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                        lineNumber: 258,
                                                        columnNumber: 45
                                                    }, this),
                                                    company.companyType && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: company.companyType
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                        lineNumber: 259,
                                                        columnNumber: 43
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 256,
                                                columnNumber: 17
                                            }, this),
                                            (company.address ?? company.locality) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-option__address",
                                                children: company.address ?? company.locality
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 261,
                                                columnNumber: 59
                                            }, this),
                                            company.source && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "company-option__source",
                                                "data-source": company.source,
                                                children: SOURCE_LABEL[company.source]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                                lineNumber: 262,
                                                columnNumber: 36
                                            }, this)
                                        ]
                                    }, company.companyNumber, true, {
                                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/contact/CompanyField.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/contact/CompanyField.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            selection && showingSelection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: `company-selected${variant === 'comment' ? ' company-selected--comment' : ''}`,
                id: selectedId,
                children: [
                    variant === 'comment' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "company-selected__label",
                        children: [
                            "✓ Company verified ",
                            selection.verified ? 'with Companies House' : 'against the UK company register'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 271,
                        columnNumber: 37
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "company-selected__number",
                        children: [
                            "Company no. ",
                            selection.companyNumber
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 272,
                        columnNumber: 11
                    }, this),
                    selection.companyStatus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: selection.companyStatus
                    }, void 0, false, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 273,
                        columnNumber: 39
                    }, this),
                    selection.address && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "company-selected__address",
                        children: selection.address
                    }, void 0, false, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 274,
                        columnNumber: 33
                    }, this),
                    selection.verified ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "company-selected__verified",
                        children: [
                            "Verified with Companies House",
                            whenVerified(selection.verifiedAt) ? ` · ${whenVerified(selection.verifiedAt)}` : ''
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 276,
                        columnNumber: 15
                    }, this) : variant === 'resume' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "company-selected__cached",
                        children: "From the company database; not checked live"
                    }, void 0, false, {
                        fileName: "[project]/src/components/contact/CompanyField.tsx",
                        lineNumber: 277,
                        columnNumber: 39
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/contact/CompanyField.tsx",
                lineNumber: 270,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                role: "status",
                "aria-live": "polite",
                children: announcement
            }, void 0, false, {
                fileName: "[project]/src/components/contact/CompanyField.tsx",
                lineNumber: 280,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/contact/CompanyField.tsx",
        lineNumber: 180,
        columnNumber: 5
    }, this);
}
_s(CompanyField, "Ic6pdXLNehnWXqEIbDiZaxJhAHM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = CompanyField;
var _c;
__turbopack_context__.k.register(_c, "CompanyField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/contact/ContactGlobe.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContactGlobe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// cobe (and react-spring, which the globe uses) load only when the globe nears the viewport.
const Cobe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/ui/cobe-globe.tsx [app-client] (ecmascript, next/dynamic entry, async loader)").then((m)=>m.Cobe), {
    loadableGenerated: {
        modules: [
            "[project]/src/components/ui/cobe-globe.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = Cobe;
/*
 * Cobe only takes hex colours, so it can't read var(--contact-dark) directly. Instead the globe is
 * rendered as a neutral black/white mask (white land dots on a flat sphere, no glow, no markers)
 * and contact.css tints it: invert → dots black on white, a var(--contact-dark) layer with
 * `lighten` turns black into the token, and `multiply` drops the white into the section. So the
 * only on-screen colour is var(--contact-dark) itself: no copy of the token exists to drift.
 */ /** Mask "on": every pixel drawn with this renders as var(--contact-dark). */ const MASK_INK = '#ffffff';
/** Mask "off": renders as nothing (glow disabled). */ const MASK_NONE = '#000000';
const GLOBE_MASK = {
    dark: 1,
    baseColor: MASK_INK,
    markerColor: MASK_INK,
    markerSize: 0,
    glowColor: MASK_NONE,
    diffuse: 1.4,
    mapSamples: 12000,
    mapBrightness: 6,
    mapBaseBrightness: 0,
    opacity: 1
};
/** createGlobe throws without WebGL; skip the globe rather than break the section. */ function supportsWebGL() {
    try {
        const canvas = document.createElement('canvas');
        return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch  {
        return false;
    }
}
function ContactGlobe() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [near, setNear] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].reducedMotion);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContactGlobe.useEffect": ()=>{
            const el = ref.current;
            if (!el || !('IntersectionObserver' in window) || !supportsWebGL()) return;
            const io = new IntersectionObserver({
                "ContactGlobe.useEffect": ([entry])=>setNear(entry.isIntersecting)
            }["ContactGlobe.useEffect"], {
                rootMargin: '300px 0px'
            });
            io.observe(el);
            return ({
                "ContactGlobe.useEffect": ()=>io.disconnect()
            })["ContactGlobe.useEffect"];
        }
    }["ContactGlobe.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "contact-globe-background",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "contact-globe",
            children: [
                near && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cobe, {
                    variant: reduceMotion ? 'draggable' : 'auto-rotation',
                    ...GLOBE_MASK,
                    style: {
                        maxWidth: 'none'
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/contact/ContactGlobe.tsx",
                    lineNumber: 69,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "contact-globe__ink"
                }, void 0, false, {
                    fileName: "[project]/src/components/contact/ContactGlobe.tsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/contact/ContactGlobe.tsx",
            lineNumber: 67,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/contact/ContactGlobe.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_s(ContactGlobe, "6EnWefPYLylpR+PtHIzoG0uN8cA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"]
    ];
});
_c1 = ContactGlobe;
var _c, _c1;
__turbopack_context__.k.register(_c, "Cobe");
__turbopack_context__.k.register(_c1, "ContactGlobe");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/contact/ContactInfoRow.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContactInfoRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$at$2d$sign$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/at-sign.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$briefcase$2d$business$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/briefcase-business.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$map$2d$pin$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/map-pin.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$handle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-icon-handle.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/** Animated Lucide icons by row label. A label without one shows `icon`, the static icon rendered by the (server) parent. */ const ICONS = {
    Email: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$at$2d$sign$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AtSignIcon"],
    Location: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$map$2d$pin$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapPinIcon"],
    Work: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$briefcase$2d$business$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BriefcaseBusinessIcon"]
};
function ContactInfoRow({ label, icon, children }) {
    _s();
    const { ref, bind } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$handle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconHandle"])();
    const Icon = ICONS[label];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "contact-info__row",
        ...bind,
        children: [
            Icon ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                ref: ref,
                size: 18,
                className: "contact-info__icon",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/contact/ContactInfoRow.tsx",
                lineNumber: 29,
                columnNumber: 11
            }, this) : icon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/contact/ContactInfoRow.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/contact/ContactInfoRow.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/contact/ContactInfoRow.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(ContactInfoRow, "giXQwmDGyMoXtnNgLy7sd9+VLG4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$handle$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconHandle"]
    ];
});
_c = ContactInfoRow;
var _c;
__turbopack_context__.k.register(_c, "ContactInfoRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/contact/LazyContactForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LazyContactForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
// The form (with its Base UI combobox and upload progress) is the heaviest script on the page and
// sits at the very bottom, so it loads only as it approaches the viewport. It needs JavaScript to
// submit anyway. The placeholder reserves the form's height, so nothing jumps when it arrives.
const ContactForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/contact/ContactForm.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/components/contact/ContactForm.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "contact-form contact-form--placeholder",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/contact/LazyContactForm.tsx",
            lineNumber: 11,
            columnNumber: 18
        }, ("TURBOPACK compile-time value", void 0))
});
_c = ContactForm;
function LazyContactForm({ directUploads }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [near, setNear] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LazyContactForm.useEffect": ()=>{
            const el = ref.current;
            if (!el || !('IntersectionObserver' in window)) {
                setNear(true);
                return;
            }
            const io = new IntersectionObserver({
                "LazyContactForm.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        setNear(true);
                        io.disconnect();
                    }
                }
            }["LazyContactForm.useEffect"], {
                rootMargin: '1200px 0px'
            });
            io.observe(el);
            return ({
                "LazyContactForm.useEffect": ()=>io.disconnect()
            })["LazyContactForm.useEffect"];
        }
    }["LazyContactForm.useEffect"], []);
    return near ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ContactForm, {
        directUploads: directUploads
    }, void 0, false, {
        fileName: "[project]/src/components/contact/LazyContactForm.tsx",
        lineNumber: 28,
        columnNumber: 17
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "contact-form contact-form--placeholder",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/contact/LazyContactForm.tsx",
        lineNumber: 28,
        columnNumber: 65
    }, this);
}
_s(LazyContactForm, "+hlx0ybvrutTMmJ4dd4xrkZ4fsM=");
_c1 = LazyContactForm;
var _c, _c1;
__turbopack_context__.k.register(_c, "ContactForm");
__turbopack_context__.k.register(_c1, "LazyContactForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/DeveloperIdCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DeveloperIdCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uqr$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/uqr/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/portfolio-access.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$DeveloperIdEvervault$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/developer-id/DeveloperIdEvervault.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$FloatingCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/developer-id/FloatingCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$FlipCaption$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/developer-id/FlipCaption.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const HERO_TEXT_SETTLED_MS = 1500;
const SKILLS = [
    'React',
    'Next.js',
    'Vue',
    'TypeScript',
    'Node.js',
    'Python',
    'AI',
    'Data'
];
// Small seeded PRNG so the barcode and QR pattern render identically on server and client.
function seeded(seed) {
    let h = 2166136261;
    for (const c of seed)h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return ()=>{
        h = Math.imul(h ^ h >>> 15, 2246822507);
        h = Math.imul(h ^ h >>> 13, 3266489909);
        return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
}
function Barcode({ value }) {
    _s();
    const { bars, width } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Barcode.useMemo": ()=>{
            const rand = seeded(value);
            const out = [];
            // Guard bars, a run of variable-width data bars, guard bars.
            let x = 0;
            const push = {
                "Barcode.useMemo.push": (w, gap)=>{
                    out.push({
                        x,
                        w
                    });
                    x += w + gap;
                }
            }["Barcode.useMemo.push"];
            push(1, 1);
            push(1, 1);
            for(let i = 0; i < 46; i++)push(1 + Math.floor(rand() * 3), 1 + Math.floor(rand() * 2));
            push(1, 1);
            push(1, 0);
            return {
                bars: out,
                width: x
            };
        }
    }["Barcode.useMemo"], [
        value
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dev-id__barcode",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: `0 0 ${width} 10`,
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: bars.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: b.x,
                        y: 0,
                        width: b.w,
                        height: 10
                    }, i, false, {
                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                        lineNumber: 42,
                        columnNumber: 29
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    "*",
                    value.replace(/-/g, ''),
                    "*"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(Barcode, "HX/qmMJQojZZ2LcMgVTr1KvNmW4=");
_c = Barcode;
// A real, scannable QR code (not a decorative pattern): it opens the Portfolio Access page, which
// hands the visitor the CV. Deterministic, so server and client render the same SVG.
function QrBlock({ value }) {
    _s1();
    const { size, cells } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "QrBlock.useMemo": ()=>{
            const { size, data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uqr$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encode"])(value, {
                ecc: 'L',
                boostEcc: false
            });
            const out = [];
            data.forEach({
                "QrBlock.useMemo": (row, r)=>row.forEach({
                        "QrBlock.useMemo": (on, c)=>{
                            if (on) out.push([
                                r,
                                c
                            ]);
                        }
                    }["QrBlock.useMemo"])
            }["QrBlock.useMemo"]);
            return {
                size,
                cells: out
            };
        }
    }["QrBlock.useMemo"], [
        value
    ]);
    // Four modules of quiet zone around the code, as the QR spec asks, so cameras lock on reliably.
    const q = 4;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "dev-id__qr",
        viewBox: `${-q} ${-q} ${size + q * 2} ${size + q * 2}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": "QR code that opens DOMINIC's portfolio access page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: -q,
                y: -q,
                width: size + q * 2,
                height: size + q * 2,
                className: "dev-id__qr-bg"
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            cells.map(([r, c])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: c,
                    y: r,
                    width: 1,
                    height: 1
                }, `${r}-${c}`, false, {
                    fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                    lineNumber: 64,
                    columnNumber: 30
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s1(QrBlock, "S5i7hDd5EM5tj1RIqbsP1fq3yw0=");
_c1 = QrBlock;
// Destination of the front-of-card QR code: the scan-confirmation page (which offers the "Email Dominic" button).
// Every mask pattern encodes exactly this string.
const MAIL_QR_VALUE = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEVELOPER_ID_SCAN_URL"];
const MAIL_QR_MASKS = [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7
];
const MAIL_QR_CYCLE_MS = 5000;
const MAIL_QR_FADE_MS = 300;
// One SVG path per QR mask pattern (ECC level Q: keeps the same module density as before for the longer URL). The mask only changes how the same data is laid out,
// so every pattern decodes to MAIL_QR_VALUE. Deterministic, so the server HTML is already a working QR.
function buildMailQrs() {
    return MAIL_QR_MASKS.map((maskPattern)=>{
        const { size, data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uqr$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encode"])(MAIL_QR_VALUE, {
            ecc: 'Q',
            boostEcc: false,
            maskPattern
        });
        let d = '';
        data.forEach((row, r)=>row.forEach((on, c)=>{
                if (on) d += `M${c} ${r}h1v1h-1z`;
            }));
        return {
            size,
            d
        };
    });
}
const MAIL_QRS = buildMailQrs();
function MailQrSvg({ index, className }) {
    const { size, d } = MAIL_QRS[index];
    const q = 1; // the cream card around the code supplies the rest of the quiet zone
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: `${-q} ${-q} ${size + q * 2} ${size + q * 2}`,
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: d
        }, void 0, false, {
            fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
            lineNumber: 93,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_c2 = MailQrSvg;
// Front-of-card QR: opens the scan-confirmation page, whose button starts an email to Dominic. A gentle light sweep repeats every 2s (CSS);
// the pattern itself switches to the next mask every 5s with a short crossfade.
function MailQr() {
    _s2();
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [prev, setPrev] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MailQr.useEffect": ()=>{
            let fade = 0;
            const id = window.setInterval({
                "MailQr.useEffect.id": ()=>{
                    if (document.hidden) return;
                    setPrev(current.current);
                    current.current = (current.current + 1) % MAIL_QRS.length;
                    setIndex(current.current);
                    clearTimeout(fade);
                    fade = window.setTimeout({
                        "MailQr.useEffect.id": ()=>setPrev(null)
                    }["MailQr.useEffect.id"], MAIL_QR_FADE_MS);
                }
            }["MailQr.useEffect.id"], MAIL_QR_CYCLE_MS);
            return ({
                "MailQr.useEffect": ()=>{
                    clearInterval(id);
                    clearTimeout(fade);
                }
            })["MailQr.useEffect"];
        }
    }["MailQr.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dev-id__mailqr",
        role: "img",
        "aria-label": "QR code that opens a page with a button to email Dominic",
        children: [
            prev !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MailQrSvg, {
                index: prev
            }, `p${prev}`, false, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 120,
                columnNumber: 25
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MailQrSvg, {
                index: index,
                className: prev !== null ? 'is-in' : undefined
            }, `c${index}`, false, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_s2(MailQr, "EbH/BDEjOFA0gD8u+gxuObmFjng=");
_c3 = MailQr;
function DeveloperIdCard({ flipOnHover = false, standalone = false }) {
    _s3();
    const [flipped, setFlipped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const hintId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    // Counts flips so the caption's text animation replays each time the card turns.
    const [flips, setFlips] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const evervault = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$DeveloperIdEvervault$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEvervaultPointer"])();
    // idle → pending (hidden, waiting to be seen) → enter (dropping) → idle
    // The standalone page drops the card in straight from the server HTML (pure CSS, no wait for JavaScript, no hide-then-show flicker).
    const [entrance, setEntrance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(standalone ? 'enter' : 'idle');
    const entranceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DeveloperIdCard.useEffect": ()=>{
            const el = entranceRef.current;
            if (!el) return;
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            // Standalone: the drop-in already runs from the server HTML (reduced motion is handled in CSS), so nothing to start.
            if (standalone) return;
            if (reduced || !('IntersectionObserver' in window)) return;
            // eslint-disable-next-line react-hooks/set-state-in-effect -- hides the card only once the observer is attached; server HTML stays visible without JS
            setEntrance('pending');
            let timer = 0;
            const io = new IntersectionObserver({
                "DeveloperIdCard.useEffect": ([entry])=>{
                    if (!entry.isIntersecting) return;
                    io.disconnect(); // play once, never replay on scroll
                    // Let the hero's encrypted text (~1.4s) finish before the badge drops.
                    const wait = Math.max(0, HERO_TEXT_SETTLED_MS - performance.now());
                    timer = window.setTimeout({
                        "DeveloperIdCard.useEffect": ()=>requestAnimationFrame({
                                "DeveloperIdCard.useEffect": ()=>setEntrance('enter')
                            }["DeveloperIdCard.useEffect"])
                    }["DeveloperIdCard.useEffect"], wait);
                }
            }["DeveloperIdCard.useEffect"], {
                threshold: 0.35
            });
            io.observe(el);
            return ({
                "DeveloperIdCard.useEffect": ()=>{
                    io.disconnect();
                    clearTimeout(timer);
                }
            })["DeveloperIdCard.useEffect"];
        }
    }["DeveloperIdCard.useEffect"], [
        standalone
    ]);
    const toggle = ()=>{
        setFlipped((f)=>!f);
        setFlips((n)=>n + 1);
    };
    const onKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
        }
    };
    const hover = (next)=>(e)=>{
            if (flipOnHover && e.pointerType === 'mouse') {
                setFlipped(next);
                setFlips((n)=>n + 1);
            }
        };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dev-id-wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: entranceRef,
                className: `dev-id-entrance${entrance === 'idle' ? '' : ` is-${entrance}`}`,
                onAnimationEnd: (e)=>{
                    if (e.target === e.currentTarget) setEntrance('idle');
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lanyard",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                            lineNumber: 180,
                            columnNumber: 32
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                        lineNumber: 180,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dev-id-surface",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dev-id-shadow",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                lineNumber: 184,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dev-id-elevation",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$FloatingCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    className: "dev-id-stage",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            id: hintId,
                                            className: "sr-only",
                                            children: flipped ? 'Back side of the Developer ID card. Activate to show the front.' : 'Front side of the Developer ID card. Activate to show the back.'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                            lineNumber: 187,
                                            columnNumber: 7
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `dev-id${flipped ? ' is-flipped' : ''}`,
                                            role: "button",
                                            tabIndex: 0,
                                            "aria-pressed": flipped,
                                            "aria-describedby": hintId,
                                            onClick: toggle,
                                            onKeyDown: onKeyDown,
                                            onPointerEnter: hover(true),
                                            onPointerLeave: hover(false),
                                            onPointerMove: evervault.onPointerMove,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "dev-id__inner",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "dev-id__face dev-id__front",
                                                        "aria-hidden": flipped,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$DeveloperIdEvervault$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                pointer: evervault
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 203,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                                                className: "dev-id__head dev-id__layer",
                                                                style: {
                                                                    '--z': '8px'
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        children: "DO"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 205,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: [
                                                                            "DEVELOPER ID",
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                                children: "Portfolio · 2026"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 206,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 206,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "dev-id__chip",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 207,
                                                                        columnNumber: 15
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 204,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "dev-id__photo dev-id__layer",
                                                                style: {
                                                                    '--z': '22px'
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                                    src: "/developer-id-portrait.webp",
                                                                    alt: "DOMINIC",
                                                                    fill: true,
                                                                    sizes: "110px",
                                                                    quality: 85,
                                                                    priority: standalone
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                    lineNumber: 210,
                                                                    columnNumber: 15
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 209,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "dev-id__layer",
                                                                style: {
                                                                    '--z': '12px'
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "dev-id__name",
                                                                        children: "DOMINIC"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 213,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "dev-id__role",
                                                                        children: "Software Engineer & Frontend Developer."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 214,
                                                                        columnNumber: 15
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 212,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                                className: "dev-id__details",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                                children: "ID NO."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 217,
                                                                                columnNumber: 20
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                                children: "DO-0001"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 217,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 217,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                                children: "DEPT."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 218,
                                                                                columnNumber: 20
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                                children: "Engineering"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 218,
                                                                                columnNumber: 34
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 218,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                                children: "VALID TILL"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 219,
                                                                                columnNumber: 20
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                                children: "2027"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 219,
                                                                                columnNumber: 39
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 219,
                                                                        columnNumber: 15
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 216,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MailQr, {}, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 221,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Barcode, {
                                                                value: "DO-0001-2027"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 222,
                                                                columnNumber: 13
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                        lineNumber: 202,
                                                        columnNumber: 11
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "dev-id__face dev-id__back",
                                                        "aria-hidden": !flipped,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$DeveloperIdEvervault$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                pointer: evervault,
                                                                mirror: true
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 227,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                                                className: "dev-id__back-head",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "DEVELOPER PROFILE"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 229,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        children: "DO"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 230,
                                                                        columnNumber: 15
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 228,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "dev-id__back-name",
                                                                children: "DOMINIC"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 232,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "dev-id__back-role",
                                                                children: "SOFTWARE ENGINEER & FRONTEND DEVELOPER."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 233,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "dev-id__bio",
                                                                children: "I build responsive web applications, interactive digital experiences, and AI-powered platforms."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 234,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                className: "dev-id__skills",
                                                                children: SKILLS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                        children: s
                                                                    }, s, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 238,
                                                                        columnNumber: 34
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 237,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "dev-id__access",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                                children: "PORTFOLIO ACCESS"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 242,
                                                                                columnNumber: 17
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "dev-id__dot"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                        lineNumber: 243,
                                                                                        columnNumber: 21
                                                                                    }, this),
                                                                                    "STATUS: ACTIVE"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 243,
                                                                                columnNumber: 17
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                                children: "ID: DO-0001"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                                lineNumber: 244,
                                                                                columnNumber: 17
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 241,
                                                                        columnNumber: 15
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(QrBlock, {
                                                                        value: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PORTFOLIO_ACCESS_URL"]
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                        lineNumber: 246,
                                                                        columnNumber: 15
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 240,
                                                                columnNumber: 13
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "dev-id__hint",
                                                                children: "Tap to return"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                                lineNumber: 248,
                                                                columnNumber: 13
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                        lineNumber: 226,
                                                        columnNumber: 11
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                                lineNumber: 200,
                                                columnNumber: 9
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                            lineNumber: 188,
                                            columnNumber: 7
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                    lineNumber: 186,
                                    columnNumber: 7
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                                lineNumber: 185,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                        lineNumber: 183,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$FlipCaption$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                replay: flips
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/DeveloperIdCard.tsx",
        lineNumber: 174,
        columnNumber: 5
    }, this);
}
_s3(DeveloperIdCard, "16Qo9R4khlWGU/aDOzqdzxJAEd0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$developer$2d$id$2f$DeveloperIdEvervault$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEvervaultPointer"]
    ];
});
_c4 = DeveloperIdCard;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "Barcode");
__turbopack_context__.k.register(_c1, "QrBlock");
__turbopack_context__.k.register(_c2, "MailQrSvg");
__turbopack_context__.k.register(_c3, "MailQr");
__turbopack_context__.k.register(_c4, "DeveloperIdCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/DeveloperIdEvervault.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DeveloperIdEvervault,
    "useEvervaultPointer",
    ()=>useEvervaultPointer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$motion$2d$value$2d$event$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-motion-value-event.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$evervault$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/evervault-card.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const CHARS = 1500;
const REFRESH_MS = 70; // throttle the character shuffle instead of re-rendering on every move
function useEvervaultPointer() {
    _s();
    const mouseX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const mouseY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const pulse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const onPointerMove = (e)=>{
        if (e.pointerType === 'touch') return; // no hover on touch; keep taps for the flip
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
        pulse.set(pulse.get() + 1);
    };
    return {
        mouseX,
        mouseY,
        pulse,
        onPointerMove
    };
}
_s(useEvervaultPointer, "TaxKkvjkS2pqDY/8uTie91mYyjU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"]
    ];
});
function DeveloperIdEvervault({ pointer, mirror = false }) {
    _s1();
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [randomString, setRandomString] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const lastRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const mirroredX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointer.mouseX, {
        "DeveloperIdEvervault.useTransform[mirroredX]": (x)=>(ref.current?.offsetWidth ?? 0) - x
    }["DeveloperIdEvervault.useTransform[mirroredX]"]);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random text must be generated after mount to avoid a hydration mismatch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DeveloperIdEvervault.useEffect": ()=>{
            setRandomString((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$evervault$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateRandomString"])(CHARS));
        }
    }["DeveloperIdEvervault.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$motion$2d$value$2d$event$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValueEvent"])(pointer.pulse, 'change', {
        "DeveloperIdEvervault.useMotionValueEvent": ()=>{
            const now = performance.now();
            if (now - lastRefresh.current < REFRESH_MS) return;
            lastRefresh.current = now;
            setRandomString((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$evervault$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateRandomString"])(CHARS));
        }
    }["DeveloperIdEvervault.useMotionValueEvent"]);
    if (reduceMotion) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "dev-id-evervault",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$evervault$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardPattern"], {
            mouseX: mirror ? mirroredX : pointer.mouseX,
            mouseY: pointer.mouseY,
            randomString: randomString
        }, void 0, false, {
            fileName: "[project]/src/components/developer-id/DeveloperIdEvervault.tsx",
            lineNumber: 56,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/developer-id/DeveloperIdEvervault.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s1(DeveloperIdEvervault, "qTBZ6oEvIHIZ0V+pFmfXj7N8X/4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$motion$2d$value$2d$event$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValueEvent"]
    ];
});
_c = DeveloperIdEvervault;
var _c;
__turbopack_context__.k.register(_c, "DeveloperIdEvervault");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/FlipCaption.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FlipCaption
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$hyper$2d$text$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/hyper-text.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const TEXT = 'Click or tap the card to flip';
/**
 * The hint under the ID card. Its letters scramble and resolve (Magic UI Hyper Text) when the card scrolls
 * into view, when the pointer enters the text, and again each time the card is flipped (`replay` changes,
 * which remounts the animation), so it responds to both click and tap. The real sentence stays in the
 * accessibility tree; the animated copy is hidden from it so screen readers never hear scrambled letters.
 * With reduced motion the plain text is shown.
 */ const subscribeNever = ()=>()=>{};
function FlipCaption({ replay }) {
    _s();
    const prefersReduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    // The reduced-motion preference is only known in the browser, so honour it after mount: the first
    // client render must match the server's (which animates), or React reports a hydration mismatch.
    const mounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeNever, {
        "FlipCaption.useSyncExternalStore[mounted]": ()=>true
    }["FlipCaption.useSyncExternalStore[mounted]"], {
        "FlipCaption.useSyncExternalStore[mounted]": ()=>false
    }["FlipCaption.useSyncExternalStore[mounted]"]);
    const reduce = mounted && prefersReduced;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "dev-id-caption",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: TEXT
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/FlipCaption.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: reduce ? TEXT : // Before the first flip, wait until it is on screen; after a flip it is, so start straight away.
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$hyper$2d$text$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HyperText"], {
                    as: "span",
                    startOnView: replay === 0,
                    duration: 700,
                    children: TEXT
                }, replay, false, {
                    fileName: "[project]/src/components/developer-id/FlipCaption.tsx",
                    lineNumber: 30,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/FlipCaption.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/FlipCaption.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(FlipCaption, "2lzoV1qQAqKjMXJXauRp9fWg2so=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = FlipCaption;
var _c;
__turbopack_context__.k.register(_c, "FlipCaption");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/FloatingCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FloatingCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function FloatingCard({ children, className = '', maxRotateX = 5, maxRotateY = 7, lift = 4, smoothing = 0.12 }) {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingCard.useEffect": ()=>{
            const stage = stageRef.current;
            const card = cardRef.current;
            if (!stage || !card) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const target = {
                rx: 0,
                ry: 0,
                ty: 0
            };
            const current = {
                rx: 0,
                ry: 0,
                ty: 0
            };
            let frame = 0;
            const render = {
                "FloatingCard.useEffect.render": ()=>{
                    let settled = true;
                    for (const k of [
                        'rx',
                        'ry',
                        'ty'
                    ]){
                        current[k] += (target[k] - current[k]) * smoothing;
                        if (Math.abs(target[k] - current[k]) > 0.005) settled = false;
                        else current[k] = target[k];
                    }
                    card.style.transform = `translate3d(0, ${current.ty}px, 0) rotateX(${current.rx}deg) rotateY(${current.ry}deg)`;
                    card.style.setProperty('--sx', `${(-current.ry * 1.6).toFixed(2)}px`);
                    card.style.setProperty('--sy', `${(18 + current.rx * 1.6 - current.ty).toFixed(2)}px`);
                    frame = settled ? 0 : requestAnimationFrame(render);
                }
            }["FloatingCard.useEffect.render"];
            const kick = {
                "FloatingCard.useEffect.kick": ()=>{
                    if (!frame) frame = requestAnimationFrame(render);
                }
            }["FloatingCard.useEffect.kick"];
            const onMove = {
                "FloatingCard.useEffect.onMove": (e)=>{
                    if (e.pointerType === 'touch') return; // keep taps and scrolling calm on touch
                    const r = stage.getBoundingClientRect();
                    const nx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1));
                    const ny = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
                    target.rx = -ny * maxRotateX;
                    target.ry = nx * maxRotateY;
                    target.ty = -lift;
                    kick();
                }
            }["FloatingCard.useEffect.onMove"];
            const onLeave = {
                "FloatingCard.useEffect.onLeave": ()=>{
                    target.rx = target.ry = target.ty = 0;
                    kick();
                }
            }["FloatingCard.useEffect.onLeave"];
            stage.addEventListener('pointermove', onMove);
            stage.addEventListener('pointerleave', onLeave);
            return ({
                "FloatingCard.useEffect": ()=>{
                    stage.removeEventListener('pointermove', onMove);
                    stage.removeEventListener('pointerleave', onLeave);
                    cancelAnimationFrame(frame);
                }
            })["FloatingCard.useEffect"];
        }
    }["FloatingCard.useEffect"], [
        maxRotateX,
        maxRotateY,
        lift,
        smoothing
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: stageRef,
        className: `floating-card-stage ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: cardRef,
            className: "floating-card",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/developer-id/FloatingCard.tsx",
            lineNumber: 83,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/developer-id/FloatingCard.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
_s(FloatingCard, "7NJBysS1SXEtY4W9yVej4N4c+po=");
_c = FloatingCard;
var _c;
__turbopack_context__.k.register(_c, "FloatingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/LondonClock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LondonClock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const TIME_ZONE = 'Europe/London';
// Created once; Intl works out GMT vs BST for any date, so no daylight-saving rules live here.
const timeFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
});
const zoneFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    timeZoneName: 'short'
});
function read(now) {
    return {
        time: timeFormat.format(now),
        zone: zoneFormat.formatToParts(now).find((p)=>p.type === 'timeZoneName')?.value ?? ''
    };
}
function LondonClock() {
    _s();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LondonClock.useEffect": ()=>{
            let interval;
            const tick = {
                "LondonClock.useEffect.tick": ()=>setNow(read(new Date()))
            }["LondonClock.useEffect.tick"];
            tick();
            // Align to the next whole second so the display changes on the second boundary.
            const align = setTimeout({
                "LondonClock.useEffect.align": ()=>{
                    tick();
                    interval = setInterval(tick, 1000);
                }
            }["LondonClock.useEffect.align"], 1000 - Date.now() % 1000);
            return ({
                "LondonClock.useEffect": ()=>{
                    clearTimeout(align);
                    if (interval) clearInterval(interval);
                }
            })["LondonClock.useEffect"];
        }
    }["LondonClock.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Current time in London: "
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/LondonClock.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "quick-fact-time",
                children: now?.time ?? '--:--:--'
            }, void 0, false, {
                fileName: "[project]/src/components/developer-id/LondonClock.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                className: "quick-fact-meta",
                children: [
                    "London",
                    now?.zone ? ` · ${now.zone}` : ''
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/developer-id/LondonClock.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/developer-id/LondonClock.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(LondonClock, "z7BF03mi9TSA+mHelO7IwQHRwX4=");
_c = LondonClock;
var _c;
__turbopack_context__.k.register(_c, "LondonClock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/developer-id/ScanConfirmation.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScanConfirmation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/portfolio-access.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/** One short pulse, only where the Web Vibration API exists (Android browsers; iOS has none, so it is simply skipped). */ function triggerScanHaptic() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate(60);
}
function ScanConfirmation() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const emailed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const action = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScanConfirmation.useEffect": ()=>{
            if (!open) return;
            action.current?.focus({
                preventScroll: true
            });
            const onKey = {
                "ScanConfirmation.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape') setOpen(false);
                }
            }["ScanConfirmation.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "ScanConfirmation.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["ScanConfirmation.useEffect"];
        }
    }["ScanConfirmation.useEffect"], [
        open
    ]);
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scan-pop-wrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "scan-pop",
            role: "dialog",
            "aria-labelledby": "scan-pop-title",
            "aria-describedby": "scan-pop-text",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "scan-pop__close",
                    onClick: ()=>setOpen(false),
                    "aria-label": "Close",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M6 6l12 12M18 6L6 18"
                        }, void 0, false, {
                            fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                            lineNumber: 35,
                            columnNumber: 55
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "scan-pop__tick",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 24 24",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M5.5 12.5l4.2 4.2L18.5 7.8"
                        }, void 0, false, {
                            fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                            lineNumber: 38,
                            columnNumber: 36
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "scan-pop-title",
                    children: "Scan Successful"
                }, void 0, false, {
                    fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    id: "scan-pop-text",
                    children: "QR code opened. You can now contact Dominic Wokorach."
                }, void 0, false, {
                    fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    ref: action,
                    className: "scan-pop__action",
                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_EMAIL"]}`,
                    onClick: ()=>{
                        // The email app takes over right after; pulse once per page view, however many times it is tapped.
                        if (emailed.current) return;
                        emailed.current = true;
                        triggerScanHaptic();
                    },
                    children: "Email Dominic"
                }, void 0, false, {
                    fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
            lineNumber: 33,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/developer-id/ScanConfirmation.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_s(ScanConfirmation, "V0IixXTDsjrnLM06OF0y2Fbd39M=");
_c = ScanConfirmation;
var _c;
__turbopack_context__.k.register(_c, "ScanConfirmation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/TimelineAxis.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TimelineAxis
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function TimelineAxis({ children, ...aria }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TimelineAxis.useEffect": ()=>{
            const el = ref.current;
            if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            let frame = 0;
            const update = {
                "TimelineAxis.useEffect.update": ()=>{
                    frame = 0;
                    const { top, height } = el.getBoundingClientRect();
                    const progress = (window.innerHeight * 0.6 - top) / height;
                    el.style.setProperty('--tl-p', Math.min(1, Math.max(0, progress)).toFixed(3));
                }
            }["TimelineAxis.useEffect.update"];
            const schedule = {
                "TimelineAxis.useEffect.schedule": ()=>{
                    frame ||= requestAnimationFrame(update);
                }
            }["TimelineAxis.useEffect.schedule"];
            update();
            window.addEventListener('scroll', schedule, {
                passive: true
            });
            window.addEventListener('resize', schedule);
            return ({
                "TimelineAxis.useEffect": ()=>{
                    window.removeEventListener('scroll', schedule);
                    window.removeEventListener('resize', schedule);
                    if (frame) cancelAnimationFrame(frame);
                }
            })["TimelineAxis.useEffect"];
        }
    }["TimelineAxis.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        ref: ref,
        className: "tl",
        ...aria,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/experience/TimelineAxis.tsx",
        lineNumber: 35,
        columnNumber: 10
    }, this);
}
_s(TimelineAxis, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = TimelineAxis;
var _c;
__turbopack_context__.k.register(_c, "TimelineAxis");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/featured/BrowserMockup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BrowserMockup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/featured-projects.ts [app-client] (ecmascript)");
;
;
;
function BrowserMockup({ project, device, priority = false }) {
    const src = project.screenshots[device];
    const size = device === 'desktop' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FEATURED_DESKTOP"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FEATURED_MOBILE"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `fp-browser fp-browser--${device}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fp-bar",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fp-dots",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                                lineNumber: 13,
                                columnNumber: 35
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                                lineNumber: 13,
                                columnNumber: 40
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                                lineNumber: 13,
                                columnNumber: 45
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fp-url",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hostOf"])(project.url)
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fp-shot",
                style: {
                    aspectRatio: `${size.width} / ${size.height}`
                },
                children: src ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    className: "fp-img",
                    src: src,
                    alt: `${device === 'desktop' ? 'Desktop' : 'Mobile'} screenshot of ${project.title}`,
                    width: size.width,
                    height: size.height,
                    sizes: device === 'desktop' ? '(max-width: 900px) 90vw, 560px' : '240px',
                    priority: priority
                }, void 0, false, {
                    fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                    lineNumber: 18,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "fp-missing",
                    role: "img",
                    "aria-label": `${project.title} preview unavailable`,
                    children: [
                        "Preview unavailable.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                            lineNumber: 20,
                            columnNumber: 120
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Open the live project to view it."
                        }, void 0, false, {
                            fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                            lineNumber: 20,
                            columnNumber: 126
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/featured/BrowserMockup.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = BrowserMockup;
var _c;
__turbopack_context__.k.register(_c, "BrowserMockup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/featured/FeaturedProjects.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FeaturedProjects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$LayoutGroup$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/LayoutGroup/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/featured-projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$featured$2f$BrowserMockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/experience/featured/BrowserMockup.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const SPRING = {
    type: 'spring',
    stiffness: 320,
    damping: 34,
    mass: 0.9
};
const SWIPE_PX = 60;
const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
const wrap = (i)=>(i + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].length;
function LiveLink({ url, title, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        className: className,
        href: url,
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
            "View Live Project",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: [
                    " — ",
                    title,
                    " (opens in a new tab)"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                lineNumber: 17,
                columnNumber: 24
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = LiveLink;
function FeaturedProjects() {
    _s();
    const [openId, setOpenId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const opener = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FeaturedProjects.useCallback[close]": ()=>{
            setOpenId(null);
            opener.current?.focus();
        }
    }["FeaturedProjects.useCallback[close]"], []);
    const headingId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: "user",
        transition: SPRING,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$LayoutGroup$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LayoutGroup"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "fp",
                "aria-labelledby": headingId,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                        className: "fp-heading",
                        id: headingId,
                        children: "Featured project previews"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "fp-grid",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                                    order: i,
                                    variant: i % 2 ? 'left' : 'right'
                                }),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "fp-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                            layoutId: `fp-frame-${p.id}`,
                                            className: "fp-frame",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$featured$2f$BrowserMockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                project: p,
                                                device: "desktop"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                lineNumber: 39,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                            lineNumber: 38,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "fp-text",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "fp-cat",
                                                    children: p.category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                    lineNumber: 42,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                    className: "fp-title",
                                                    children: p.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                    lineNumber: 43,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "fp-desc",
                                                    children: p.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                    lineNumber: 44,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "fp-actions",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "fp-btn fp-btn--primary",
                                                            "aria-haspopup": "dialog",
                                                            onClick: (e)=>{
                                                                opener.current = e.currentTarget;
                                                                setOpenId(p.id);
                                                            },
                                                            children: [
                                                                "Preview",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "sr-only",
                                                                    children: [
                                                                        " ",
                                                                        p.title
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                                    lineNumber: 47,
                                                                    columnNumber: 32
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                            lineNumber: 46,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveLink, {
                                                            className: "fp-btn",
                                                            url: p.url,
                                                            title: p.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                            lineNumber: 49,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                                    lineNumber: 45,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                            lineNumber: 41,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 37,
                                    columnNumber: 17
                                }, this)
                            }, p.id, false, {
                                fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                lineNumber: 36,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        children: openId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Viewer, {
                            startId: openId,
                            onClose: close
                        }, "viewer", false, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 56,
                            columnNumber: 39
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_s(FeaturedProjects, "FQ1we1HU9Zr/y0hZV0QK7B3VK7w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c1 = FeaturedProjects;
function Viewer({ startId, onClose }) {
    _s1();
    const startIndex = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].findIndex((p)=>p.id === startId);
    const [[index, dir], setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        startIndex,
        0
    ]);
    const [device, setDevice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('desktop');
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"][index];
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Viewer.useCallback[go]": (step)=>setPage({
                "Viewer.useCallback[go]": ([i])=>[
                        wrap(i + step),
                        step
                    ]
            }["Viewer.useCallback[go]"])
    }["Viewer.useCallback[go]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Viewer.useEffect": ()=>{
            const previous = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            dialog.current?.querySelector('[data-autofocus]')?.focus();
            return ({
                "Viewer.useEffect": ()=>{
                    document.body.style.overflow = previous;
                }
            })["Viewer.useEffect"];
        }
    }["Viewer.useEffect"], []);
    const onKeyDown = (e)=>{
        if (e.key === 'Escape') {
            e.stopPropagation();
            onClose();
        } else if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'Tab') {
            const items = [
                ...dialog.current?.querySelectorAll(FOCUSABLE) ?? []
            ];
            if (!items.length) return;
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    };
    const onDragEnd = (_, { offset, velocity })=>{
        if (Math.abs(offset.x) < SWIPE_PX && Math.abs(velocity.x) < 400) return;
        go(offset.x < 0 ? 1 : -1);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        className: "fp-overlay",
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        onMouseDown: (e)=>e.target === e.currentTarget && onClose(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fp-dialog",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": titleId,
            ref: dialog,
            onKeyDown: onKeyDown,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "fp-dhead",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "fp-cat",
                                    children: project.category
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                    className: "fp-title",
                                    id: titleId,
                                    children: project.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "fp-btn",
                            onClick: onClose,
                            "data-autofocus": true,
                            children: [
                                "Close",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "sr-only",
                                    children: " preview"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 105,
                                    columnNumber: 90
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fp-stage",
                    "aria-roledescription": "carousel",
                    "aria-label": "Project previews",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        mode: "popLayout",
                        custom: dir,
                        initial: false,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                            className: "fp-slide",
                            role: "group",
                            "aria-roledescription": "slide",
                            "aria-label": `${index + 1} of ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].length}: ${project.title}`,
                            custom: dir,
                            variants: {
                                enter: (d)=>({
                                        x: d * 80,
                                        opacity: 0
                                    }),
                                center: {
                                    x: 0,
                                    opacity: 1
                                },
                                exit: (d)=>({
                                        x: d * -80,
                                        opacity: 0
                                    })
                            },
                            initial: dir === 0 ? false : 'enter',
                            animate: "center",
                            exit: "exit",
                            drag: "x",
                            dragDirectionLock: true,
                            dragConstraints: {
                                left: 0,
                                right: 0
                            },
                            dragElastic: 0.25,
                            onDragEnd: onDragEnd,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                layoutId: dir === 0 ? `fp-frame-${project.id}` : undefined,
                                className: "fp-frame fp-frame--open",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    mode: "wait",
                                    initial: false,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            scale: 0.98
                                        },
                                        animate: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        exit: {
                                            opacity: 0,
                                            scale: 0.98
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$featured$2f$BrowserMockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            project: project,
                                            device: device,
                                            priority: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                            lineNumber: 131,
                                            columnNumber: 21
                                        }, this)
                                    }, device, false, {
                                        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                        lineNumber: 130,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 129,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                lineNumber: 128,
                                columnNumber: 15
                            }, this)
                        }, project.id, false, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 110,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "fp-desc",
                    children: project.description
                }, void 0, false, {
                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                    className: "fp-dfoot",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fp-seg",
                            role: "group",
                            "aria-label": "Preview device",
                            children: [
                                'desktop',
                                'mobile'
                            ].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "fp-btn",
                                    "aria-pressed": device === d,
                                    onClick: ()=>setDevice(d),
                                    children: d === 'desktop' ? 'Desktop' : 'Mobile'
                                }, d, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 144,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 142,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fp-nav",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "fp-btn",
                                    onClick: ()=>go(-1),
                                    "aria-label": "Previous project",
                                    children: "←"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 148,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "fp-count",
                                    "aria-live": "polite",
                                    children: [
                                        index + 1,
                                        " / ",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$featured$2d$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featuredProjects"].length
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 149,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "fp-btn",
                                    onClick: ()=>go(1),
                                    "aria-label": "Next project",
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                                    lineNumber: 150,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveLink, {
                            className: "fp-btn fp-btn--primary",
                            url: project.url,
                            title: project.title
                        }, void 0, false, {
                            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
                    lineNumber: 141,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
            lineNumber: 99,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/experience/featured/FeaturedProjects.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s1(Viewer, "08cD5RDUNz6ze7EhR1gy07Adk7Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c2 = Viewer;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "LiveLink");
__turbopack_context__.k.register(_c1, "FeaturedProjects");
__turbopack_context__.k.register(_c2, "Viewer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/previews/ExperiencePreview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExperiencePreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experience-previews.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$PreviewControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/experience/previews/PreviewControls.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$use$2d$preview$2d$player$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/experience/previews/use-preview-player.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
// Each preview is its own chunk: nothing below loads until a card with a preview is rendered, and the
// body mounts once the preview has been on screen, and on phones only while expanded.
// The skeleton also stands in while a chunk loads, so the body never collapses and re-grows (layout shift).
const Skeleton = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pv-skeleton",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
        lineNumber: 13,
        columnNumber: 24
    }, ("TURBOPACK compile-time value", void 0));
_c = Skeleton;
const bodies = {
    pipeline: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/DevOpsPipelinePreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    'design-system': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/AccessibleDesignSystemPreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    terminal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/EngineeringTerminal.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/EngineeringTerminal.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    graph: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/Neo4jGraphPreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/Neo4jGraphPreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    wordpress: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/WordPressEditorPreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/WordPressEditorPreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    learning: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/LearningWorkspacePreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/LearningWorkspacePreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    }),
    education: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/experience/previews/QualificationProgressionPreview.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
        loadableGenerated: {
            modules: [
                "[project]/src/components/experience/previews/QualificationProgressionPreview.tsx [app-client] (ecmascript, next/dynamic entry)"
            ]
        },
        loading: Skeleton
    })
};
/** Total ticks and tick length per preview (kept next to the components that read them). */ const timing = {
    pipeline: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pipelineStages"].length * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PIPELINE_STAGE_TICKS"] + 4,
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PIPELINE_TICK_MS"]
    ],
    'design-system': [
        70,
        100
    ],
    terminal: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminalTimeline"].total + 10,
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TERMINAL_TICK_MS"]
    ],
    graph: [
        16 + 12 * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchQueries"].length,
        100
    ],
    wordpress: [
        7 * 8,
        100
    ],
    learning: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["learningTotal"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LEARNING_TICK_MS"]
    ],
    education: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eduTotal"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EDU_TICK_MS"]
    ]
};
function ExperiencePreview({ kind }) {
    _s();
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2d$previews$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["previewMeta"][kind];
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // phones only: wider screens always show the panel
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const player = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$use$2d$preview$2d$player$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePreviewPlayer"])(...timing[kind]);
    const Body = bodies[kind];
    const compact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])('(max-width:720px)');
    const showPanel = !compact || open;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-kind": kind,
        className: `pv${expanded ? ' is-expanded' : ''}${open ? ' is-open' : ''}`,
        ref: player.ref,
        role: "group",
        "aria-labelledby": `${id}-t`,
        children: [
            compact ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pv-head pv-head--toggle",
                "aria-expanded": open,
                "aria-controls": `${id}-b`,
                onClick: ()=>setOpen(!open),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        id: `${id}-t`,
                        children: meta.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pv-badge",
                        children: "Simulated"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 49,
                        columnNumber: 51
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                lineNumber: 48,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        id: `${id}-t`,
                        children: meta.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 52,
                        columnNumber: 34
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pv-badge",
                        children: "Simulated"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 52,
                        columnNumber: 74
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                lineNumber: 52,
                columnNumber: 9
            }, this),
            showPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-panel",
                id: `${id}-b`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pv-note",
                        children: meta.disclaimer
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pv-body",
                        children: player.seen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Body, {
                            player: player
                        }, void 0, false, {
                            fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                            lineNumber: 57,
                            columnNumber: 51
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Skeleton, {}, void 0, false, {
                            fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                            lineNumber: 57,
                            columnNumber: 78
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$PreviewControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        player: player,
                        expanded: expanded,
                        onToggleExpand: ()=>setExpanded(!expanded),
                        label: meta.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/previews/ExperiencePreview.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_s(ExperiencePreview, "x9YwJ0Vs63SnVvt0VQwg0QdBVMg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$use$2d$preview$2d$player$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePreviewPlayer"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"]
    ];
});
_c1 = ExperiencePreview;
var _c, _c1;
__turbopack_context__.k.register(_c, "Skeleton");
__turbopack_context__.k.register(_c1, "ExperiencePreview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/previews/PreviewControls.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PreviewControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-cw.mjs [app-client] (ecmascript) <export default as RotateCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.mjs [app-client] (ecmascript) <export default as Maximize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minimize-2.mjs [app-client] (ecmascript) <export default as Minimize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$use$2d$preview$2d$player$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/experience/previews/use-preview-player.ts [app-client] (ecmascript)");
'use client';
;
;
;
function PreviewControls({ player, expanded, onToggleExpand, label }) {
    const playing = player.status === 'playing';
    const toggle = playing ? player.pause : player.play;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pv-controls",
        role: "group",
        "aria-label": `${label} controls`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pv-btn",
                onClick: toggle,
                disabled: player.reduced,
                "aria-label": playing ? 'Pause' : 'Play',
                children: [
                    playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 13,
                        columnNumber: 20
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 13,
                        columnNumber: 61
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: playing ? 'Pause' : 'Play'
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 13,
                        columnNumber: 99
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pv-btn",
                onClick: player.replay,
                disabled: player.reduced,
                "aria-label": "Replay",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__["RotateCw"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 15,
                        columnNumber: 118
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Replay"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 15,
                        columnNumber: 159
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pv-btn",
                onClick: player.reset,
                disabled: player.reduced,
                "aria-label": "Reset",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 16,
                        columnNumber: 116
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Reset"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 16,
                        columnNumber: 158
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pv-speed",
                role: "radiogroup",
                "aria-label": "Animation speed",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$experience$2f$previews$2f$use$2d$preview$2d$player$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPEEDS"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "radio",
                        "aria-checked": player.speed === s,
                        className: "pv-btn pv-btn--chip",
                        onClick: ()=>player.setSpeed(s),
                        disabled: player.reduced,
                        children: [
                            s,
                            "×"
                        ]
                    }, s, true, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pv-btn pv-expand",
                onClick: onToggleExpand,
                "aria-expanded": expanded,
                "aria-label": expanded ? 'Collapse preview' : 'Expand preview',
                children: [
                    expanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__["Minimize2"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 23,
                        columnNumber: 21
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__["Maximize2"], {
                        size: 14,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 23,
                        columnNumber: 66
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: expanded ? 'Collapse' : 'Expand'
                    }, void 0, false, {
                        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                        lineNumber: 23,
                        columnNumber: 109
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/experience/previews/PreviewControls.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = PreviewControls;
var _c;
__turbopack_context__.k.register(_c, "PreviewControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/experience/previews/use-preview-player.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SPEEDS",
    ()=>SPEEDS,
    "usePreviewPlayer",
    ()=>usePreviewPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const SPEEDS = [
    0.5,
    1,
    2
];
function usePreviewPlayer(total, tickMs) {
    _s();
    const reduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [tick, setTick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [speed, setSpeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [wanted, setWanted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true); // the visitor has not paused
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hidden, setHidden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // first time on screen: gates loading the preview's chunk
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePreviewPlayer.useEffect": ()=>{
            const el = ref.current;
            if (!el || !('IntersectionObserver' in window)) {
                setVisible(true);
                setSeen(true);
                return;
            }
            const io = new IntersectionObserver({
                "usePreviewPlayer.useEffect": ([entry])=>{
                    setVisible(entry.isIntersecting);
                    if (entry.isIntersecting) setSeen(true);
                }
            }["usePreviewPlayer.useEffect"], {
                threshold: 0.25
            });
            io.observe(el);
            return ({
                "usePreviewPlayer.useEffect": ()=>io.disconnect()
            })["usePreviewPlayer.useEffect"];
        }
    }["usePreviewPlayer.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePreviewPlayer.useEffect": ()=>{
            const onChange = {
                "usePreviewPlayer.useEffect.onChange": ()=>setHidden(document.hidden)
            }["usePreviewPlayer.useEffect.onChange"];
            onChange();
            document.addEventListener('visibilitychange', onChange);
            return ({
                "usePreviewPlayer.useEffect": ()=>document.removeEventListener('visibilitychange', onChange)
            })["usePreviewPlayer.useEffect"];
        }
    }["usePreviewPlayer.useEffect"], []);
    const frame = reduced ? total : tick;
    const running = !reduced && wanted && visible && !hidden && tick < total;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePreviewPlayer.useEffect": ()=>{
            if (!running) return;
            const id = window.setInterval({
                "usePreviewPlayer.useEffect.id": ()=>setTick({
                        "usePreviewPlayer.useEffect.id": (t)=>Math.min(total, t + 1)
                    }["usePreviewPlayer.useEffect.id"])
            }["usePreviewPlayer.useEffect.id"], tickMs / speed);
            return ({
                "usePreviewPlayer.useEffect": ()=>window.clearInterval(id)
            })["usePreviewPlayer.useEffect"];
        }
    }["usePreviewPlayer.useEffect"], [
        running,
        speed,
        tickMs,
        total
    ]);
    const status = frame >= total ? 'done' : running ? 'playing' : wanted && tick === 0 ? 'idle' : 'paused';
    const play = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePreviewPlayer.useCallback[play]": ()=>{
            setWanted(true);
            setTick({
                "usePreviewPlayer.useCallback[play]": (t)=>t >= total ? 0 : t
            }["usePreviewPlayer.useCallback[play]"]);
        }
    }["usePreviewPlayer.useCallback[play]"], [
        total
    ]);
    const pause = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePreviewPlayer.useCallback[pause]": ()=>setWanted(false)
    }["usePreviewPlayer.useCallback[pause]"], []);
    const replay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePreviewPlayer.useCallback[replay]": ()=>{
            setTick(0);
            setWanted(true);
        }
    }["usePreviewPlayer.useCallback[replay]"], []);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePreviewPlayer.useCallback[reset]": ()=>{
            setTick(0);
            setWanted(false);
        }
    }["usePreviewPlayer.useCallback[reset]"], []);
    const seek = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePreviewPlayer.useCallback[seek]": (to)=>{
            setTick(Math.max(0, Math.min(total, to)));
            setWanted(true);
        }
    }["usePreviewPlayer.useCallback[seek]"], [
        total
    ]);
    return {
        ref,
        seen,
        tick: frame,
        total,
        status,
        speed,
        setSpeed,
        play,
        pause,
        replay,
        reset,
        seek,
        reduced
    };
}
_s(usePreviewPlayer, "hfwCeXDoSWiuHe+oFtmF+IphvfA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/AnimatedNumber.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnimatedNumber
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const format = (n)=>Math.round(n).toLocaleString('en-GB');
function AnimatedNumber({ value }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedNumber.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            if (reduce || shown.current === value) {
                shown.current = value;
                el.textContent = format(value);
                return;
            }
            const controls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(shown.current, value, {
                duration: 0.9,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ],
                onUpdate: {
                    "AnimatedNumber.useEffect.controls": (v)=>{
                        shown.current = v;
                        el.textContent = format(v);
                    }
                }["AnimatedNumber.useEffect.controls"],
                onComplete: {
                    "AnimatedNumber.useEffect.controls": ()=>{
                        shown.current = value;
                        el.textContent = format(value);
                    }
                }["AnimatedNumber.useEffect.controls"]
            });
            return ({
                "AnimatedNumber.useEffect": ()=>controls.stop()
            })["AnimatedNumber.useEffect"];
        }
    }["AnimatedNumber.useEffect"], [
        value,
        reduce
    ]);
    // The server/first paint already holds the final figure, so assistive tech and no-JS readers never see "0".
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        children: format(value)
    }, void 0, false, {
        fileName: "[project]/src/components/github/AnimatedNumber.tsx",
        lineNumber: 31,
        columnNumber: 10
    }, this);
}
_s(AnimatedNumber, "EXPPaSVxemJ5RcHclJtXxT4+wrQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = AnimatedNumber;
var _c;
__turbopack_context__.k.register(_c, "AnimatedNumber");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionCalendar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContributionCalendar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/stats.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionCell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionCell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionTooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionTooltip.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const WEEKDAY_LABELS = [
    [
        1,
        'Mon'
    ],
    [
        3,
        'Wed'
    ],
    [
        5,
        'Fri'
    ]
];
function ContributionCalendar({ calendar, busy }) {
    _s();
    const cells = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ContributionCalendar.useMemo[cells]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toCells"])(calendar)
    }["ContributionCalendar.useMemo[cells]"], [
        calendar
    ]);
    const markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ContributionCalendar.useMemo[markers]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthMarkers"])(calendar)
    }["ContributionCalendar.useMemo[markers]"], [
        calendar
    ]);
    const byDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ContributionCalendar.useMemo[byDate]": ()=>new Map(cells.map({
                "ContributionCalendar.useMemo[byDate]": (c)=>[
                        c.day.date,
                        c
                    ]
            }["ContributionCalendar.useMemo[byDate]"]))
    }["ContributionCalendar.useMemo[byDate]"], [
        cells
    ]);
    const lastDate = cells[cells.length - 1]?.day.date ?? '';
    const frame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scroller = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const refs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const [tabStop, setTabStop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(lastDate);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [focus, setFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pinned, setPinned] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [armed, setArmed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrollTick, setScrollTick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [anchor, setAnchor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const active = hover ?? focus ?? pinned;
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ContributionCalendar.useCallback[register]": (date, el)=>{
            if (el) refs.current.set(date, el);
            else refs.current.delete(date);
        }
    }["ContributionCalendar.useCallback[register]"], []);
    // Start at the most recent weeks on narrow screens, where the grid scrolls sideways.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ContributionCalendar.useLayoutEffect": ()=>{
            const s = scroller.current;
            if (s) s.scrollLeft = s.scrollWidth;
        }
    }["ContributionCalendar.useLayoutEffect"], [
        calendar
    ]);
    // Entrance: cells are hidden only once JS is running and motion is allowed, then staggered in when scrolled into view.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContributionCalendar.useEffect": ()=>{
            const el = frame.current;
            if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
                setVisible(true);
                return;
            }
            setArmed(true);
            const io = new IntersectionObserver({
                "ContributionCalendar.useEffect": ([e])=>{
                    if (e.isIntersecting) {
                        setVisible(true);
                        io.disconnect();
                    }
                }
            }["ContributionCalendar.useEffect"], {
                threshold: 0.2
            });
            io.observe(el);
            return ({
                "ContributionCalendar.useEffect": ()=>io.disconnect()
            })["ContributionCalendar.useEffect"];
        }
    }["ContributionCalendar.useEffect"], [
        calendar
    ]);
    // Tapping anywhere else, or Escape, dismisses a pinned tooltip.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContributionCalendar.useEffect": ()=>{
            if (!pinned) return;
            const away = {
                "ContributionCalendar.useEffect.away": (e)=>{
                    if (!e.target.closest?.('.gh-cell, .gh-tooltip')) setPinned(null);
                }
            }["ContributionCalendar.useEffect.away"];
            const esc = {
                "ContributionCalendar.useEffect.esc": (e)=>{
                    if (e.key === 'Escape') setPinned(null);
                }
            }["ContributionCalendar.useEffect.esc"];
            document.addEventListener('pointerdown', away);
            document.addEventListener('keydown', esc);
            return ({
                "ContributionCalendar.useEffect": ()=>{
                    document.removeEventListener('pointerdown', away);
                    document.removeEventListener('keydown', esc);
                }
            })["ContributionCalendar.useEffect"];
        }
    }["ContributionCalendar.useEffect"], [
        pinned
    ]);
    const dateOf = (target)=>target?.closest?.('[data-date]')?.dataset.date ?? null;
    const onPointerOver = (e)=>{
        if (e.pointerType === 'mouse') setHover(dateOf(e.target));
    };
    const onPointerLeave = (e)=>{
        if (e.pointerType === 'mouse') setHover(null);
    };
    const onClick = (e)=>{
        const date = dateOf(e.target);
        if (date) {
            setPinned((p)=>p === date ? null : date);
            setTabStop(date);
        }
    };
    const onKeyDown = (e)=>{
        const date = dateOf(e.target);
        if (!date) return;
        const i = cells.findIndex((c)=>c.day.date === date);
        const step = {
            ArrowLeft: -7,
            ArrowRight: 7,
            ArrowUp: -1,
            ArrowDown: 1
        };
        let next = -1;
        if (e.key in step) next = Math.min(Math.max(i + step[e.key], 0), cells.length - 1);
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = cells.length - 1;
        if (next < 0) return;
        e.preventDefault();
        const target = cells[next].day.date;
        setTabStop(target);
        refs.current.get(target)?.focus();
    };
    // Tooltip position, measured from the active cell against the frame so it follows horizontal scrolling.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ContributionCalendar.useLayoutEffect": ()=>{
            const el = active ? refs.current.get(active) : null;
            const box = frame.current?.getBoundingClientRect();
            if (!el || !box) {
                setAnchor(null);
                return;
            }
            const r = el.getBoundingClientRect();
            const x = r.left + r.width / 2 - box.left;
            // Scrolled out of the box (or under the sticky weekday labels): no tooltip.
            if (x < 36 || x > box.width) {
                setAnchor(null);
                return;
            }
            const below = r.top - box.top < 72;
            setAnchor({
                x,
                y: (below ? r.bottom : r.top) - box.top + (below ? 8 : -8),
                below,
                width: box.width
            });
        }
    }["ContributionCalendar.useLayoutEffect"], [
        active,
        calendar,
        scrollTick
    ]);
    const activeDay = active ? byDate.get(active)?.day ?? null : null;
    const weeks = calendar.weeks.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: frame,
        className: "gh-frame",
        "data-busy": busy || undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scroller,
                className: "gh-scroll",
                onScroll: ()=>setScrollTick((n)=>n + 1),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "gh-keys",
                        className: "sr-only",
                        children: "Contribution calendar. Use the arrow keys to move between days; press Enter to pin the details, Escape to close."
                    }, void 0, false, {
                        fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `gh-grid${armed ? ' is-armed' : ''}${visible ? ' is-visible' : ''}`,
                        style: {
                            ['--gh-weeks']: weeks
                        },
                        role: "group",
                        "aria-label": "Daily contributions",
                        "aria-describedby": "gh-keys",
                        onPointerOver: onPointerOver,
                        onPointerLeave: onPointerLeave,
                        onClick: onClick,
                        onKeyDown: onKeyDown,
                        onFocus: (e)=>setFocus(dateOf(e.target)),
                        onBlur: ()=>setFocus(null),
                        children: [
                            markers.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "gh-month",
                                    "aria-hidden": "true",
                                    style: {
                                        gridColumn: m.week + 2,
                                        gridRow: 1
                                    },
                                    children: m.label
                                }, m.week, false, {
                                    fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                                    lineNumber: 116,
                                    columnNumber: 31
                                }, this)),
                            WEEKDAY_LABELS.map(([row, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "gh-weekday",
                                    "aria-hidden": "true",
                                    style: {
                                        gridRow: row + 2,
                                        gridColumn: 1
                                    },
                                    children: label
                                }, label, false, {
                                    fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                                    lineNumber: 117,
                                    columnNumber: 49
                                }, this)),
                            cells.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionCell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    cell: c,
                                    tabbable: c.day.date === tabStop,
                                    selected: c.day.date === pinned,
                                    register: register
                                }, c.day.date, false, {
                                    fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                                    lineNumber: 118,
                                    columnNumber: 29
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionTooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                day: activeDay,
                anchor: anchor
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionCalendar.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/ContributionCalendar.tsx",
        lineNumber: 100,
        columnNumber: 5
    }, this);
}
_s(ContributionCalendar, "RdKZa0j+/v2KLhcxEtXu8GvwaQI=");
_c = ContributionCalendar;
var _c;
__turbopack_context__.k.register(_c, "ContributionCalendar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionCell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/stats.ts [app-client] (ecmascript)");
;
;
;
/** One day. Memoised: moving the pointer re-renders only the cells whose tabbable/selected flag changed. */ const ContributionCell = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(_c = function ContributionCell({ cell, tabbable, selected, register }) {
    const { day, week, row, level } = cell;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: (el)=>register(day.date, el),
        type: "button",
        className: "gh-cell",
        "data-level": level,
        "data-date": day.date,
        "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["describeDay"])(day),
        "aria-pressed": selected,
        tabIndex: tabbable ? 0 : -1,
        style: {
            gridColumn: week + 2,
            gridRow: row + 2,
            ['--gh-delay']: `${week * 9 + row * 3}ms`
        }
    }, void 0, false, {
        fileName: "[project]/src/components/github/ContributionCell.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
});
_c1 = ContributionCell;
const __TURBOPACK__default__export__ = ContributionCell;
var _c, _c1;
__turbopack_context__.k.register(_c, "ContributionCell$memo");
__turbopack_context__.k.register(_c1, "ContributionCell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionLegend.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContributionLegend
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/client.ts [app-client] (ecmascript)");
;
;
function ContributionLegend({ calendar }) {
    const ranges = calendar ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["levelRanges"])(calendar) : [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gh-legend",
        role: "group",
        "aria-label": "Contribution intensity",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: "Less"
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionLegend.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "gh-legend__scale",
                children: [
                    0,
                    1,
                    2,
                    3,
                    4
                ].map((level)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "gh-cell gh-cell--static",
                        "data-level": level,
                        title: calendar ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rangeText"])(ranges[level] ?? null, level) : undefined,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "sr-only",
                            children: calendar ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rangeText"])(ranges[level] ?? null, level) : `Level ${level}`
                        }, void 0, false, {
                            fileName: "[project]/src/components/github/ContributionLegend.tsx",
                            lineNumber: 13,
                            columnNumber: 13
                        }, this)
                    }, level, false, {
                        fileName: "[project]/src/components/github/ContributionLegend.tsx",
                        lineNumber: 12,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionLegend.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: "More"
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionLegend.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/ContributionLegend.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = ContributionLegend;
var _c;
__turbopack_context__.k.register(_c, "ContributionLegend");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionSkeleton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Same footprint as the loaded card, so the page doesn't shift when data arrives. */ __turbopack_context__.s([
    "default",
    ()=>ContributionSkeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function ContributionSkeleton() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gh-skeleton",
        "aria-busy": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                role: "status",
                children: "Loading GitHub activity"
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
                lineNumber: 5,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gh-skeleton__grid",
                "aria-hidden": "true",
                children: Array.from({
                    length: 7 * 26
                }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, i, false, {
                        fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
                        lineNumber: 6,
                        columnNumber: 103
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gh-skeleton__stats",
                "aria-hidden": "true",
                children: Array.from({
                    length: 5
                }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {}, i, false, {
                        fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
                        lineNumber: 7,
                        columnNumber: 99
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/ContributionSkeleton.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
_c = ContributionSkeleton;
var _c;
__turbopack_context__.k.register(_c, "ContributionSkeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionStats.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContributionStats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/stats.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/AnimatedNumber.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ContributionStats({ data }) {
    _s();
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ContributionStats.useMemo[s]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeStats"])(data.calendar)
    }["ContributionStats.useMemo[s]"], [
        data.calendar
    ]);
    const past = data.period.kind === 'year' && (data.period.year ?? 0) < new Date().getUTCFullYear();
    const items = [
        {
            label: 'Total contributions',
            value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: s.total
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 13,
                columnNumber: 44
            }, this),
            note: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["plural"])(s.totalDays, 'day')} in this period`
        },
        {
            label: past ? 'Streak at year end' : 'Current streak',
            value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: s.currentStreak
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 14,
                columnNumber: 69
            }, this),
            unit: s.currentStreak === 1 ? 'day' : 'days',
            note: s.currentStreak ? 'Consecutive days with activity' : 'No active streak'
        },
        {
            label: 'Longest streak',
            value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: s.longestStreak
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 15,
                columnNumber: 39
            }, this),
            unit: s.longestStreak === 1 ? 'day' : 'days',
            note: s.longestStreakRange ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatShortDate"])(s.longestStreakRange.start)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatShortDate"])(s.longestStreakRange.end)}` : 'No activity yet'
        },
        {
            label: 'Most active day',
            value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: s.mostActiveDay?.count ?? 0
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 16,
                columnNumber: 40
            }, this),
            unit: s.mostActiveDay?.count === 1 ? 'contribution' : 'contributions',
            note: s.mostActiveDay ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                dateTime: s.mostActiveDay.date,
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatShortDate"])(s.mostActiveDay.date)
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 16,
                columnNumber: 191
            }, this) : 'No activity yet'
        },
        {
            label: 'Active days',
            value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$AnimatedNumber$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: s.activeDays
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 17,
                columnNumber: 36
            }, this),
            unit: `of ${s.totalDays.toLocaleString('en-GB')}`,
            note: s.totalDays ? `${Math.round(s.activeDays / s.totalDays * 100)}% of days` : ''
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "gh-stats",
        "aria-label": "GitHub statistics",
        children: [
            s.range ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "gh-period",
                children: [
                    "Reporting period: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                        dateTime: s.range.start,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatShortDate"])(s.range.start)
                    }, void 0, false, {
                        fileName: "[project]/src/components/github/ContributionStats.tsx",
                        lineNumber: 21,
                        columnNumber: 61
                    }, this),
                    " – ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                        dateTime: s.range.end,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatShortDate"])(s.range.end)
                    }, void 0, false, {
                        fileName: "[project]/src/components/github/ContributionStats.tsx",
                        lineNumber: 21,
                        columnNumber: 134
                    }, this),
                    " (UTC)"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 21,
                columnNumber: 18
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "gh-stat-grid",
                children: items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gh-stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: i.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/ContributionStats.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "gh-stat__value",
                                        children: i.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/github/ContributionStats.tsx",
                                        lineNumber: 26,
                                        columnNumber: 17
                                    }, this),
                                    i.unit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "gh-stat__unit",
                                        children: [
                                            " ",
                                            i.unit
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/github/ContributionStats.tsx",
                                        lineNumber: 26,
                                        columnNumber: 76
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/github/ContributionStats.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                className: "gh-stat__note",
                                children: i.note
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/ContributionStats.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this)
                        ]
                    }, i.label, true, {
                        fileName: "[project]/src/components/github/ContributionStats.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/github/ContributionStats.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/ContributionStats.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(ContributionStats, "vA7A1ebYB3hVMYXam3kb9Yz6Ju8=");
_c = ContributionStats;
var _c;
__turbopack_context__.k.register(_c, "ContributionStats");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionTooltip.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContributionTooltip
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/stats.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ContributionTooltip({ day, anchor }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const half = 112;
    const left = Math.min(Math.max(anchor?.x ?? 0, half), Math.max((anchor?.width ?? 0) - half, half));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: day && anchor ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            className: "gh-tooltip",
            "aria-hidden": "true",
            "data-below": anchor.below,
            style: {
                left,
                top: anchor.y,
                translateX: '-50%',
                translateY: anchor.below ? '0%' : '-100%'
            },
            initial: reduce ? false : {
                opacity: 0,
                scale: 0.96
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            exit: reduce ? {
                opacity: 0
            } : {
                opacity: 0,
                scale: 0.97
            },
            transition: {
                duration: reduce ? 0 : 0.16,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                    children: day.contributionCount === 0 ? 'No contributions' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["plural"])(day.contributionCount, 'contribution')
                }, void 0, false, {
                    fileName: "[project]/src/components/github/ContributionTooltip.tsx",
                    lineNumber: 28,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatLongDate"])(day.date)
                }, void 0, false, {
                    fileName: "[project]/src/components/github/ContributionTooltip.tsx",
                    lineNumber: 29,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    className: "gh-tooltip__arrow",
                    style: {
                        left: anchor.x - left + half
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/github/ContributionTooltip.tsx",
                    lineNumber: 30,
                    columnNumber: 11
                }, this)
            ]
        }, "tip", true, {
            fileName: "[project]/src/components/github/ContributionTooltip.tsx",
            lineNumber: 17,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/src/components/github/ContributionTooltip.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(ContributionTooltip, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = ContributionTooltip;
var _c;
__turbopack_context__.k.register(_c, "ContributionTooltip");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/ContributionYearSelector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContributionYearSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$years$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/years.ts [app-client] (ecmascript)");
'use client';
;
;
function ContributionYearSelector({ years, value, onChange, disabled }) {
    const options = [
        {
            key: 'rolling',
            label: 'Last 12 months',
            year: null
        },
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$years$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectableYears"])(years).map((y)=>({
                key: String(y),
                label: String(y),
                year: y
            }))
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "gh-years",
        role: "group",
        "aria-label": "Reporting period",
        children: options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "gh-year",
                "aria-pressed": o.year === value,
                disabled: disabled && o.year !== value,
                onClick: ()=>o.year !== value && onChange(o.year),
                children: o.label
            }, o.key, false, {
                fileName: "[project]/src/components/github/ContributionYearSelector.tsx",
                lineNumber: 19,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/github/ContributionYearSelector.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_c = ContributionYearSelector;
var _c;
__turbopack_context__.k.register(_c, "ContributionYearSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/GitHubActivitySection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GitHubActivitySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionCalendar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionCalendar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionLegend$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionLegend.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionSkeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionSkeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionStats$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionStats.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionYearSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/ContributionYearSelector.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$GitHubProfileLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/GitHubProfileLink.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$use$2d$contributions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/github/use-contributions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
const MESSAGES = {
    not_configured: 'The live calendar isn’t connected yet. It will appear here as soon as it is.',
    rate_limited: 'GitHub is limiting requests right now. Please try again in a few minutes.',
    unauthorized: 'The GitHub connection needs attention. Please check back soon.',
    not_found: 'No GitHub activity was found for that period.',
    year_unavailable: 'No GitHub activity was recorded for that year.',
    invalid_request: 'That period isn’t available.',
    upstream: 'GitHub activity is temporarily unavailable.',
    network: 'Couldn’t reach the server. Check your connection and try again.'
};
function GitHubActivitySection({ origin = '' }) {
    _s();
    const [year, setYear] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$use$2d$contributions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContributions"])(year, origin);
    const data = state.data;
    const loading = state.status === 'loading';
    const total = data?.calendar.totalContributions ?? 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "github",
        className: "section github-section",
        "aria-labelledby": "github-heading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-tag",
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                    order: 0
                }),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 36,
                        columnNumber: 62
                    }, this),
                    "GITHUB ACTIVITY"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "github-heading",
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                            order: 1
                        }),
                        children: [
                            "Consistency in ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "code."
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 38,
                                columnNumber: 74
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                            order: 2
                        }),
                        children: "A visual record of building, learning and contributing — one day at a time."
                    }, void 0, false, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gh-card",
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                    variant: 'fade',
                    order: 3,
                    exit: false
                }),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gh-toolbar",
                        children: [
                            data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionYearSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                years: data.availableYears,
                                value: year,
                                onChange: setYear
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 44,
                                columnNumber: 19
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 44,
                                columnNumber: 110
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$GitHubProfileLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    !data && state.status === 'loading' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionSkeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 48,
                        columnNumber: 48
                    }, this) : null,
                    !data && state.status === 'error' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gh-message",
                        role: "alert",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: MESSAGES[state.code]
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    state.code !== 'not_configured' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "gh-retry",
                                        onClick: state.retry,
                                        children: "Try again"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 54,
                                        columnNumber: 50
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "gh-retry gh-retry--ghost",
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GITHUB_PROFILE_URL"],
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: [
                                            "View GitHub profile",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sr-only",
                                                children: " (opens in a new tab)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                                lineNumber: 55,
                                                columnNumber: 142
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this) : null,
                    data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gh-body",
                        "aria-busy": loading || undefined,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gh-view",
                                "data-loading": loading || undefined,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionCalendar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        calendar: data.calendar,
                                        busy: loading
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 63,
                                        columnNumber: 15
                                    }, this),
                                    total === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "gh-note",
                                        role: "status",
                                        children: "No public contributions in this period yet."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 64,
                                        columnNumber: 30
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "gh-foot",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "gh-note",
                                                children: [
                                                    data.stale ? `Showing saved data from ${new Date(data.fetchedAt).toLocaleString('en-GB', {
                                                        dateStyle: 'medium',
                                                        timeStyle: 'short'
                                                    })}; GitHub is temporarily unavailable. ` : null,
                                                    "Counts follow my GitHub profile’s visibility settings; private repository details are never shown."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                                lineNumber: 66,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionLegend$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                calendar: data.calendar
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                                lineNumber: 70,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this),
                                    state.status === 'error' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "gh-note gh-note--error",
                                        role: "alert",
                                        children: [
                                            MESSAGES[state.code],
                                            " Showing ",
                                            data.period.kind === 'year' ? data.period.year : 'the last 12 months',
                                            " instead. ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "gh-link",
                                                onClick: state.retry,
                                                children: "Try again"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                                lineNumber: 73,
                                                columnNumber: 180
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                        lineNumber: 73,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, `${data.period.kind}-${data.period.year}`, true, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$ContributionStats$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                data: data
                            }, void 0, false, {
                                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/GitHubActivitySection.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(GitHubActivitySection, "KKRiNLD2iesgNgINYgFvfDG3B20=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$github$2f$use$2d$contributions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContributions"]
    ];
});
_c = GitHubActivitySection;
var _c;
__turbopack_context__.k.register(_c, "GitHubActivitySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/GitHubProfileLink.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GitHubProfileLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/types.ts [app-client] (ecmascript)");
;
;
;
function GitHubProfileLink({ className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        className: `gh-profile-link ${className}`.trim(),
        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GITHUB_PROFILE_URL"],
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    "@",
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GITHUB_LOGIN"],
                    " on GitHub"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/github/GitHubProfileLink.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                "aria-hidden": "true",
                size: 16,
                strokeWidth: 1.75
            }, void 0, false, {
                fileName: "[project]/src/components/github/GitHubProfileLink.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: " (opens in a new tab)"
            }, void 0, false, {
                fileName: "[project]/src/components/github/GitHubProfileLink.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/github/GitHubProfileLink.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = GitHubProfileLink;
var _c;
__turbopack_context__.k.register(_c, "GitHubProfileLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/github/use-contributions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useContributions",
    ()=>useContributions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/github/client.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/** Fresh periods, kept for the session so flipping back to a year is instant. */ const memo = new Map();
const keyOf = (year)=>year === null ? 'rolling' : String(year);
function useContributions(year, origin = '') {
    _s();
    const key = keyOf(year);
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [failure, setFailure] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [attempt, setAttempt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const retry = ()=>{
        setFailure(null);
        setAttempt((n)=>n + 1);
    };
    const current = memo.get(key) ?? (loaded?.key === key ? loaded.data : null);
    // Remember what is on screen (set during render, guarded, as React documents for derived state).
    if (current && current !== shown) setShown(current);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useContributions.useEffect": ()=>{
            if (memo.has(key) && attempt === 0) return;
            const controller = new AbortController();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$github$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchContributions"])(year, {
                origin,
                signal: controller.signal
            }).then({
                "useContributions.useEffect": (result)=>{
                    if (result.ok) {
                        // A stale copy is shown but not remembered, so the next visit asks the server again.
                        if (!result.data.stale) memo.set(key, result.data);
                        setLoaded({
                            key,
                            data: result.data
                        });
                        setFailure(null);
                    } else setFailure({
                        key,
                        code: result.code
                    });
                }
            }["useContributions.useEffect"]).catch({
                "useContributions.useEffect": ()=>undefined
            }["useContributions.useEffect"]);
            return ({
                "useContributions.useEffect": ()=>controller.abort()
            })["useContributions.useEffect"];
        }
    }["useContributions.useEffect"], [
        key,
        year,
        origin,
        attempt
    ]);
    if (current) return {
        status: 'ready',
        data: current
    };
    if (failure?.key === key) return {
        status: 'error',
        data: shown,
        code: failure.code,
        retry
    };
    return {
        status: 'loading',
        data: shown
    };
}
_s(useContributions, "mPX3R0GxU8dzyN2fy8ZBUXBu4Ko=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/HeroPortrait.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroPortrait
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hero.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$HeroRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/HeroRig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hero-rig.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
// Loaded only when a valid avatar model exists: its lip-sync code pulls in three.js, which
// would otherwise land in every visitor's initial bundle.
const HeroAvatar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/hero/avatar/HeroAvatar.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/components/hero/avatar/HeroAvatar.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = HeroAvatar;
const HERO_SIZES = '(max-width: 720px) 60vw, (max-width: 1050px) 45vw, 30vw';
/** The head box is 52% of the body's width. */ const HEAD_SIZES = '(max-width: 720px) 32vw, (max-width: 1050px) 24vw, 16vw';
const HEADS = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_HEADS"]);
_c1 = HEADS;
/** Layer index of the body render's own head, kept after the turned heads. */ const CENTRE = HEADS.length;
/** The eight directions in 45° sectors, clockwise from pointing right (screen y runs down). */ const SECTORS = [
    'right',
    'downRight',
    'down',
    'downLeft',
    'left',
    'upLeft',
    'up',
    'upRight'
];
/** Picks the direction for a pointer at (x, y), each normalised to -1…1 around the viewport centre. */ function pickLook(x, y, current) {
    const { deadZone, hysteresis, angleHysteresis } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_LOOK_ZONES"];
    if (Math.hypot(x, y) < (current === 'centre' ? deadZone + hysteresis : deadZone - hysteresis)) return 'centre';
    const angle = Math.atan2(y, x) * 180 / Math.PI;
    const held = SECTORS.indexOf(current);
    if (held >= 0) {
        const off = Math.abs((angle - held * 45 + 540) % 360 - 180);
        if (off <= 22.5 + angleHysteresis) return current;
    }
    return SECTORS[(Math.round(angle / 45) + 8) % 8];
}
/** Ease for the crossfade: soft start and finish. */ const ease = (p)=>p * p * (3 - 2 * p);
function HeroPortrait({ avatar }) {
    _s();
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const layerRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const decoded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [avatarActive, setAvatarActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].reducedMotion);
    const finePointer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].finePointer);
    const [rig, setRig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [header, setHeader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const tracking = !reducedMotion && !avatarActive && !rig;
    // Layered rig (public/hero-rig): used only when its manifest is valid and every layer has loaded and decoded;
    // otherwise the crossfaded head crops above stay in place unchanged.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroPortrait.useEffect": ()=>{
            let cancelled = false;
            ({
                "HeroPortrait.useEffect": async ()=>{
                    try {
                        const res = await fetch(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_RIG_DIR"]}/manifest.json`, {
                            cache: 'no-cache'
                        });
                        if (!res.ok) return;
                        const manifest = await res.json();
                        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHeroRigManifest"])(manifest)) return;
                        await Promise.all(Object.values(manifest.layers).map({
                            "HeroPortrait.useEffect": async (file)=>{
                                const img = new window.Image();
                                img.src = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_RIG_DIR"]}/${file}`;
                                await img.decode();
                            }
                        }["HeroPortrait.useEffect"]));
                        if (cancelled) return;
                        setHeader(document.querySelector('.site-header'));
                        setRig(manifest);
                    } catch  {}
                }
            })["HeroPortrait.useEffect"]();
            return ({
                "HeroPortrait.useEffect": ()=>{
                    cancelled = true;
                }
            })["HeroPortrait.useEffect"];
        }
    }["HeroPortrait.useEffect"], []);
    // The heads are only shown while tracking (never under reduced motion), so only then are they loaded; all of them load as soon as the hero mounts, so the first pointer move never waits on the network.
    const heads = tracking;
    const onHeadLoad = (i, el)=>{
        el.decode().catch(()=>{}).then(()=>{
            decoded.current.add(i);
            if (decoded.current.size === HEADS.length) setReady(true);
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroPortrait.useEffect": ()=>{
            const wrap = wrapRef.current;
            const layers = layerRefs.current;
            if (!tracking || !ready || !wrap || HEADS.some({
                "HeroPortrait.useEffect": (_, i)=>!layers[i]
            }["HeroPortrait.useEffect"])) return;
            let look = 'centre';
            /** The head being shown (CENTRE: the body's own head), fade progress per head, and their stacking, bottom first. */ let target = CENTRE;
            const progress = [
                ...HEADS.map({
                    "HeroPortrait.useEffect": ()=>0
                }["HeroPortrait.useEffect"]),
                1
            ];
            const stack = [
                ...HEADS.map({
                    "HeroPortrait.useEffect": (_, i)=>i
                }["HeroPortrait.useEffect"]),
                CENTRE
            ];
            let raf = 0;
            let last = 0;
            const paint = {
                "HeroPortrait.useEffect.paint": ()=>stack.forEach({
                        "HeroPortrait.useEffect.paint": (i, z)=>{
                            const el = layers[i];
                            el.style.zIndex = String(z + 1);
                            el.style.opacity = String(ease(progress[i]));
                        }
                    }["HeroPortrait.useEffect.paint"])
            }["HeroPortrait.useEffect.paint"];
            const fadeOut = {
                "HeroPortrait.useEffect.fadeOut": (list, step)=>{
                    let moving = false;
                    for (const i of list){
                        progress[i] = Math.max(0, progress[i] - step);
                        if (progress[i] > 0) moving = true;
                    }
                    return moving;
                }
            }["HeroPortrait.useEffect.fadeOut"];
            const tick = {
                "HeroPortrait.useEffect.tick": (now)=>{
                    const dt = Math.min(now - last, 50);
                    last = now;
                    const step = dt / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_LOOK_FADE"];
                    let moving;
                    const top = stack.indexOf(target);
                    if (top === stack.length - 1) {
                        // The target is on top: fade it in; once it is fully shown, the heads under it can be hidden.
                        progress[target] = Math.min(1, progress[target] + step);
                        moving = progress[target] < 1;
                        if (!moving) stack.forEach({
                            "HeroPortrait.useEffect.tick": (i)=>{
                                if (i !== target) progress[i] = 0;
                            }
                        }["HeroPortrait.useEffect.tick"]);
                    } else {
                        // The target is fully shown under other heads: fade those out, then move it to the top.
                        moving = fadeOut(stack.slice(top + 1), step);
                        if (!moving) {
                            stack.splice(top, 1);
                            stack.push(target);
                            stack.forEach({
                                "HeroPortrait.useEffect.tick": (i)=>{
                                    if (i !== target) progress[i] = 0;
                                }
                            }["HeroPortrait.useEffect.tick"]);
                        }
                    }
                    paint();
                    raf = moving ? requestAnimationFrame(tick) : 0;
                }
            }["HeroPortrait.useEffect.tick"];
            const run = {
                "HeroPortrait.useEffect.run": ()=>{
                    if (raf) return;
                    last = performance.now();
                    raf = requestAnimationFrame(tick);
                }
            }["HeroPortrait.useEffect.run"];
            const setLook = {
                "HeroPortrait.useEffect.setLook": (next)=>{
                    if (next === look) return;
                    look = next;
                    target = next === 'centre' ? CENTRE : HEADS.indexOf(next);
                    // A head that is still fully shown under others stays in place while they fade out; otherwise it goes on top
                    // and fades in.
                    if (progress[target] < 1) {
                        stack.splice(stack.indexOf(target), 1);
                        stack.push(target);
                    }
                    run();
                }
            }["HeroPortrait.useEffect.setLook"];
            const onMove = {
                "HeroPortrait.useEffect.onMove": (e)=>{
                    // Over a nav link the head looks at that link (from the head's own centre), not just at the pointer.
                    const link = e.target instanceof Element ? e.target.closest('.nav-pill button, .nav-pill a') : null;
                    const head = wrap.querySelector('.hero-head');
                    if (link && head) {
                        const a = link.getBoundingClientRect();
                        const h = head.getBoundingClientRect();
                        setLook(pickLook((a.left + a.width / 2 - (h.left + h.width / 2)) / (window.innerWidth / 2), (a.top + a.height / 2 - (h.top + h.height / 2)) / (window.innerHeight / 2), look));
                        return;
                    }
                    setLook(pickLook(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1, look));
                }
            }["HeroPortrait.useEffect.onMove"];
            const rest = {
                "HeroPortrait.useEffect.rest": ()=>setLook('centre')
            }["HeroPortrait.useEffect.rest"];
            // Touch only steers the head while a finger is down; scrolling cancels the pointer, which also returns it to centre.
            const onTouchEnd = {
                "HeroPortrait.useEffect.onTouchEnd": (e)=>{
                    if (e.pointerType === 'touch') rest();
                }
            }["HeroPortrait.useEffect.onTouchEnd"];
            paint();
            window.addEventListener('pointermove', onMove, {
                passive: true
            });
            document.documentElement.addEventListener('pointerleave', rest);
            window.addEventListener('blur', rest);
            window.addEventListener('pointerup', onTouchEnd, {
                passive: true
            });
            window.addEventListener('pointercancel', onTouchEnd, {
                passive: true
            });
            return ({
                "HeroPortrait.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener('pointermove', onMove);
                    document.documentElement.removeEventListener('pointerleave', rest);
                    window.removeEventListener('blur', rest);
                    window.removeEventListener('pointerup', onTouchEnd);
                    window.removeEventListener('pointercancel', onTouchEnd);
                    for (const el of layers)if (el) el.style.opacity = el.style.zIndex = '';
                }
            })["HeroPortrait.useEffect"];
        }
    }["HeroPortrait.useEffect"], [
        tracking,
        ready
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrapRef,
        className: `hero-portrait-wrap${avatarActive ? ' has-avatar' : ''}`,
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(2),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-person-frame hero-poses",
                children: rig ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$HeroRig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    manifest: rig,
                    trackArea: header,
                    tracking: finePointer,
                    still: reducedMotion
                }, void 0, false, {
                    fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                    lineNumber: 201,
                    columnNumber: 16
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hero-figure",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_BODY"],
                            alt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["heroAlt"],
                            fill: true,
                            sizes: HERO_SIZES,
                            quality: 85,
                            priority: true,
                            className: "hero-portrait"
                        }, void 0, false, {
                            fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                            lineNumber: 203,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hero-head",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: (el)=>{
                                        layerRefs.current[CENTRE] = el;
                                    },
                                    className: "hero-head__look hero-head__look--centre",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_HEAD_CENTRE"],
                                        alt: "",
                                        fill: true,
                                        sizes: HEAD_SIZES,
                                        quality: 85,
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                                        lineNumber: 206,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                                    lineNumber: 205,
                                    columnNumber: 13
                                }, this),
                                heads && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: HEADS.map((name, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: (el)=>{
                                                layerRefs.current[i] = el;
                                            },
                                            className: "hero-head__look",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_HEADS"][name],
                                                alt: "",
                                                fill: true,
                                                sizes: HEAD_SIZES,
                                                quality: 85,
                                                loading: "eager",
                                                onLoad: (e)=>onHeadLoad(i, e.currentTarget)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                                                lineNumber: 212,
                                                columnNumber: 19
                                            }, this)
                                        }, name, false, {
                                            fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                            lineNumber: 204,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                    lineNumber: 202,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            avatar && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeroAvatar, {
                assets: avatar,
                onActiveChange: setAvatarActive
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPortrait.tsx",
                lineNumber: 221,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/HeroPortrait.tsx",
        lineNumber: 199,
        columnNumber: 5
    }, this);
}
_s(HeroPortrait, "oL/BQqv92EeBjfPeoqRYj7jtw5Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"]
    ];
});
_c2 = HeroPortrait;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "HeroAvatar");
__turbopack_context__.k.register(_c1, "HEADS");
__turbopack_context__.k.register(_c2, "HeroPortrait");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/HeroRig.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroRig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/hero-rig.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const spring = (a, target, k, c, dt)=>{
    a.v += (k * (target - a.x) - c * a.v) * dt;
    a.x += a.v * dt;
};
const clamp = (n, m = 1)=>Math.max(-m, Math.min(m, n));
const url = (m, k)=>`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_RIG_DIR"]}/${m.layers[k]}`;
function HeroRig({ manifest, trackArea, tracking, still }) {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const headRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const eyesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lidsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroRig.useEffect": ()=>{
            const root = rootRef.current, head = headRef.current, eyes = eyesRef.current, lids = lidsRef.current;
            if (!root || !head || !eyes || !lids || still) return;
            const { width, height, eyeTravel } = manifest;
            const L = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$hero$2d$rig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_RIG_LIMITS"];
            // Pointer → look target in -1…1 (x right, y down).
            const aim = {
                x: 0,
                y: 0
            }, headAim = {
                x: 0,
                y: 0
            };
            const ex = {
                x: 0,
                v: 0
            }, ey = {
                x: 0,
                v: 0
            }, hx = {
                x: 0,
                v: 0
            }, hy = {
                x: 0,
                v: 0
            };
            let raf = 0, last = 0, visible = true, headTimer = 0, idleAt = 0, nextBlink = performance.now() + 2500, blinkStart = -1, doubleBlink = false;
            let pointerActive = false;
            const setAim = {
                "HeroRig.useEffect.setAim": (x, y)=>{
                    aim.x = clamp(x);
                    aim.y = clamp(y);
                    window.clearTimeout(headTimer);
                    headTimer = window.setTimeout({
                        "HeroRig.useEffect.setAim": ()=>{
                            headAim.x = aim.x;
                            headAim.y = aim.y;
                        }
                    }["HeroRig.useEffect.setAim"], L.headDelay);
                }
            }["HeroRig.useEffect.setAim"];
            const onMove = {
                "HeroRig.useEffect.onMove": (e)=>{
                    if (e.pointerType === 'touch' || !trackArea) return;
                    const box = trackArea.getBoundingClientRect();
                    const r = root.getBoundingClientRect();
                    pointerActive = true;
                    setAim((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), ((e.clientY - box.top) / box.height - 0.5) * 2);
                }
            }["HeroRig.useEffect.onMove"];
            const onLeave = {
                "HeroRig.useEffect.onLeave": ()=>{
                    pointerActive = false;
                    setAim(0, 0);
                }
            }["HeroRig.useEffect.onLeave"];
            const blinkOpacity = {
                "HeroRig.useEffect.blinkOpacity": (now)=>{
                    if (blinkStart < 0) {
                        if (now < nextBlink) return 0;
                        blinkStart = now;
                        doubleBlink = Math.random() < 0.15;
                    }
                    const t = (now - blinkStart) / 170;
                    if (t >= 1) {
                        blinkStart = -1;
                        nextBlink = now + (doubleBlink ? 220 : 2600 + Math.random() * 3800);
                        doubleBlink = false;
                        return 0;
                    }
                    return Math.sin(Math.PI * t); // down quickly, back up: a closed-lid plate fades in then out
                }
            }["HeroRig.useEffect.blinkOpacity"];
            const frame = {
                "HeroRig.useEffect.frame": (now)=>{
                    raf = visible ? requestAnimationFrame(frame) : 0;
                    const dt = Math.min((now - last) / 1000, 0.04);
                    last = now;
                    if (!tracking || !pointerActive) {
                        // Idle: slow drift with a rare glance (touch screens, or the pointer outside the area).
                        if (!tracking && now > idleAt) {
                            idleAt = now + 1800 + Math.random() * 2600;
                            setAim((Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.4);
                        }
                    }
                    spring(ex, aim.x, 260, 28, dt);
                    spring(ey, aim.y, 260, 28, dt);
                    spring(hx, headAim.x, 70, 13, dt);
                    spring(hy, headAim.y, 70, 13, dt);
                    const yaw = hx.x * L.yaw, pitch = -hy.x * L.pitch, roll = hx.x * L.yaw * L.roll;
                    head.style.transform = `perspective(1400px) rotateZ(${roll.toFixed(3)}deg) rotateY(${yaw.toFixed(3)}deg) rotateX(${pitch.toFixed(3)}deg)`;
                    eyes.style.transform = `translate3d(${(ex.x * eyeTravel.x / width * 100).toFixed(4)}%,${(ey.x * eyeTravel.y / height * 100).toFixed(4)}%,0)`;
                    lids.style.opacity = blinkOpacity(now).toFixed(3);
                }
            }["HeroRig.useEffect.frame"];
            const start = {
                "HeroRig.useEffect.start": ()=>{
                    if (!raf) {
                        last = performance.now();
                        raf = requestAnimationFrame(frame);
                    }
                }
            }["HeroRig.useEffect.start"];
            const io = new IntersectionObserver({
                "HeroRig.useEffect": ([e])=>{
                    visible = e.isIntersecting && !document.hidden;
                    if (visible) start();
                }
            }["HeroRig.useEffect"]);
            io.observe(root);
            const onVis = {
                "HeroRig.useEffect.onVis": ()=>{
                    visible = !document.hidden;
                    if (visible) start();
                }
            }["HeroRig.useEffect.onVis"];
            document.addEventListener('visibilitychange', onVis);
            if (tracking && trackArea) {
                trackArea.addEventListener('pointermove', onMove, {
                    passive: true
                });
                trackArea.addEventListener('pointerleave', onLeave);
                window.addEventListener('blur', onLeave);
            }
            start();
            return ({
                "HeroRig.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.clearTimeout(headTimer);
                    io.disconnect();
                    document.removeEventListener('visibilitychange', onVis);
                    trackArea?.removeEventListener('pointermove', onMove);
                    trackArea?.removeEventListener('pointerleave', onLeave);
                    window.removeEventListener('blur', onLeave);
                    head.style.transform = eyes.style.transform = '';
                    lids.style.opacity = '';
                }
            })["HeroRig.useEffect"];
        }
    }["HeroRig.useEffect"], [
        manifest,
        trackArea,
        tracking,
        still
    ]);
    const { width, height, pivot } = manifest;
    const layer = (k, priority = false)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: url(manifest, k),
            alt: "",
            fill: true,
            sizes: "(max-width: 720px) 60vw, (max-width: 1050px) 45vw, 30vw",
            priority: priority
        }, void 0, false, {
            fileName: "[project]/src/components/hero/HeroRig.tsx",
            lineNumber: 109,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "hero-rig",
        style: {
            ['--rig-ratio']: String(width / height)
        },
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-rig__layer",
                children: layer('background', true)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroRig.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-rig__layer",
                children: layer('body', true)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroRig.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-rig__layer",
                children: layer('neck', true)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroRig.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: headRef,
                className: "hero-rig__layer hero-rig__head",
                style: {
                    transformOrigin: `${pivot.x / width * 100}% ${pivot.y / height * 100}%`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: eyesRef,
                        className: "hero-rig__layer",
                        children: layer('eyes', true)
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroRig.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero-rig__layer",
                        children: layer('head', true)
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroRig.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: lidsRef,
                        className: "hero-rig__layer hero-rig__lids",
                        children: layer('eyelids', true)
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroRig.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/HeroRig.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/HeroRig.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
_s(HeroRig, "hJu32fxK+/thfdAm+oYk6X8s7P8=");
_c = HeroRig;
var _c;
__turbopack_context__.k.register(_c, "HeroRig");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/HeroSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$EncryptedText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/EncryptedText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$download$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/download.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$briefcase$2d$business$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/briefcase-business.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$send$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/send.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/IconButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/resume/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ResumeButton$3e$__ = __turbopack_context__.i("[project]/src/components/resume/ResumeButton.tsx [app-client] (ecmascript) <export default as ResumeButton>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/scroll.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$HeroPortrait$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/HeroPortrait.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
function HeroSection({ heroAvatar }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "hero",
        "aria-labelledby": "hero-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-watermark",
                children: "DOMINIC"
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroSection.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-copy",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "kicker",
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(0),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$EncryptedText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            text: "DOMINIC",
                            duration: 1000
                        }, void 0, false, {
                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                            lineNumber: 19,
                            columnNumber: 54
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        id: "hero-title",
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$EncryptedText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            text: "Software Engineer & Frontend Developer.",
                            delay: 250,
                            duration: 1150,
                            render: (v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        v.slice(0, 8),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                                            lineNumber: 25,
                                            columnNumber: 45
                                        }, this),
                                        v.slice(9, 19),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                                            lineNumber: 25,
                                            columnNumber: 66
                                        }, this),
                                        v.slice(20, 28),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                                            lineNumber: 25,
                                            columnNumber: 88
                                        }, this),
                                        v.slice(29, 38),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "hero-dot",
                                            children: v.slice(38)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                                            lineNumber: 25,
                                            columnNumber: 110
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/hero/HeroSection.tsx",
                                    lineNumber: 25,
                                    columnNumber: 28
                                }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/hero/HeroSection.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(2),
                        children: "Creative developer · AI & web technology"
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/HeroSection.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$HeroPortrait$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                avatar: heroAvatar
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroSection.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-actions",
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(3),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "primary",
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$briefcase$2d$business$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BriefcaseBusinessIcon"],
                        onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToSection"])('Work'),
                        children: "Explore work"
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$send$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SendIcon"],
                        onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToSection"])('Contact'),
                        children: "Let's talk"
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ResumeButton$3e$__["ResumeButton"], {
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$download$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DownloadIcon"],
                        children: "Resume"
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroSection.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/HeroSection.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "scroll-mark",
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealOnLoad"])(4),
                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToSection"])('About'),
                "aria-label": "Scroll to about",
                children: "⌄"
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroSection.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/HeroSection.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = HeroSection;
var _c;
__turbopack_context__.k.register(_c, "HeroSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/SiteHeader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$active$2d$section$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-active-section.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/scroll.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$rubber$2d$segment$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/rubber-segment.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const NAV_ITEMS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navItems"].map(_c = (item)=>({
        value: item,
        label: item
    }));
_c1 = NAV_ITEMS;
function SiteHeader() {
    _s();
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$active$2d$section$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveSection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navItems"], 'About');
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const panelId = 'site-menu';
    const toggleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Same condition as the CSS that swaps the nav pill for the menu button.
    const compact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].tablet}, ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].dualScreen}`);
    // After a click the thumb goes straight to the chosen item and stays there while the page
    // scrolls past the sections in between; scroll tracking takes over again once it arrives.
    const [target, setTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    if (target && active === target) setTarget(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteHeader.useEffect": ()=>{
            if (!target) return;
            const t = window.setTimeout({
                "SiteHeader.useEffect.t": ()=>setTarget(null)
            }["SiteHeader.useEffect.t"], 1500);
            return ({
                "SiteHeader.useEffect": ()=>window.clearTimeout(t)
            })["SiteHeader.useEffect"];
        }
    }["SiteHeader.useEffect"], [
        active,
        target
    ]);
    const selectDesktop = (value)=>{
        const item = value;
        setTarget(item);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToSection"])(item);
    };
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "SiteHeader.useCallback[close]": (returnFocus)=>{
            setOpen(false);
            if (returnFocus) toggleRef.current?.focus();
        }
    }["SiteHeader.useCallback[close]"], []);
    // Back to desktop width: the menu no longer exists there.
    if (!compact && open) setOpen(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteHeader.useEffect": ()=>{
            if (!open) return;
            // Focus the current section's link (or the first), so keyboard users start inside the menu.
            const links = panelRef.current?.querySelectorAll('button');
            (panelRef.current?.querySelector('[aria-current="true"]') ?? links?.[0])?.focus();
            const onKey = {
                "SiteHeader.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape') close(true);
                }
            }["SiteHeader.useEffect.onKey"];
            const onPointer = {
                "SiteHeader.useEffect.onPointer": (e)=>{
                    const t = e.target;
                    if (!panelRef.current?.contains(t) && !toggleRef.current?.contains(t)) close(false);
                }
            }["SiteHeader.useEffect.onPointer"];
            document.addEventListener('keydown', onKey);
            document.addEventListener('pointerdown', onPointer);
            return ({
                "SiteHeader.useEffect": ()=>{
                    document.removeEventListener('keydown', onKey);
                    document.removeEventListener('pointerdown', onPointer);
                }
            })["SiteHeader.useEffect"];
        }
    }["SiteHeader.useEffect"], [
        open,
        close
    ]);
    const go = (item)=>{
        setOpen(false);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToSection"])(item);
        // Move keyboard focus to the section too, so the next Tab continues from there.
        const section = document.getElementById(item.toLowerCase());
        if (section) {
            if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
            section.focus({
                preventScroll: true
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "site-header",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "brand",
                onClick: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scrollToTop"],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: "DO"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "DOMINIC"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 82,
                        columnNumber: 43
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: " — back to top"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 82,
                        columnNumber: 57
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "site-header__end",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "nav-pill",
                        "aria-label": "Primary navigation",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$rubber$2d$segment$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RubberSegment"], {
                            items: NAV_ITEMS,
                            value: target ?? active,
                            onSelect: selectDesktop
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mnav",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                ref: toggleRef,
                                type: "button",
                                className: "mnav-toggle",
                                "aria-expanded": open,
                                "aria-controls": panelId,
                                "aria-label": open ? 'Close navigation menu' : 'Open navigation menu',
                                onClick: ()=>setOpen((o)=>!o),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mnav-icon",
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                            lineNumber: 102,
                                            columnNumber: 60
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                            lineNumber: 102,
                                            columnNumber: 65
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                            lineNumber: 102,
                                            columnNumber: 70
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: panelRef,
                                id: panelId,
                                className: `mnav-panel${open ? ' is-open' : ''}`,
                                inert: !open,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    "aria-label": "Primary navigation",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navItems"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: active === item ? 'active' : '',
                                                    "aria-current": active === item ? 'true' : undefined,
                                                    onClick: ()=>go(item),
                                                    children: item
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                                    lineNumber: 109,
                                                    columnNumber: 21
                                                }, this)
                                            }, item, false, {
                                                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                                lineNumber: 108,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/SiteHeader.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(SiteHeader, "egVS6yUZnPTP+vyAbToDVrOv6mE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$active$2d$section$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveSection"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"]
    ];
});
_c2 = SiteHeader;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "NAV_ITEMS$navItems.map");
__turbopack_context__.k.register(_c1, "NAV_ITEMS");
__turbopack_context__.k.register(_c2, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$moon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/moon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$sun$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/sun.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-icon-trigger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/theme.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const readSaved = ()=>{
    try {
        const v = window.localStorage.getItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_KEY"]);
        return v === 'dark' || v === 'light' ? v : null;
    } catch  {
        return null;
    }
};
function ThemeToggle({ className = '' }) {
    _s();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const { active, bind } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconTrigger"])();
    // Plays the icons after each switch so the newly shown one animates in (the Sun's rays take ~1.7s).
    const [switched, setSwitched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const switchTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeToggle.useEffect": ()=>({
                "ThemeToggle.useEffect": ()=>clearTimeout(switchTimer.current)
            })["ThemeToggle.useEffect"]
    }["ThemeToggle.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeToggle.useEffect": ()=>{
            const root = document.documentElement;
            // eslint-disable-next-line react-hooks/set-state-in-effect -- the theme is set on <html> before hydration, so it is read after mount
            setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const onSystemChange = {
                "ThemeToggle.useEffect.onSystemChange": ()=>{
                    if (readSaved()) return; // an explicit choice always wins
                    const next = mq.matches ? 'dark' : 'light';
                    root.dataset.theme = next;
                    setTheme(next);
                }
            }["ThemeToggle.useEffect.onSystemChange"];
            mq.addEventListener('change', onSystemChange);
            return ({
                "ThemeToggle.useEffect": ()=>mq.removeEventListener('change', onSystemChange)
            })["ThemeToggle.useEffect"];
        }
    }["ThemeToggle.useEffect"], []);
    const toggle = ()=>{
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        setTheme(next);
        if (!reduce) {
            setSwitched(true);
            clearTimeout(switchTimer.current);
            switchTimer.current = setTimeout(()=>setSwitched(false), 1700);
        }
        try {
            window.localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_KEY"], next);
        } catch  {
        /* storage blocked: the choice still applies until the page is closed */ }
    };
    const dark = theme === 'dark';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: `theme-toggle ${className}`.trim(),
        title: theme === null ? undefined : dark ? 'Switch to light mode' : 'Switch to dark mode',
        onClick: toggle,
        ...bind,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only theme-toggle__label theme-toggle__label--light",
                children: "Light"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/ThemeToggle.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only theme-toggle__label theme-toggle__label--dark",
                children: "Dark"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/ThemeToggle.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$sun$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SunIcon"], {
                className: "theme-toggle__sun",
                size: 20,
                strokeWidth: 1.8,
                animate: switched || active && !dark,
                "aria-hidden": "true",
                focusable: "false"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/ThemeToggle.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$moon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MoonIcon"], {
                className: "theme-toggle__moon",
                size: 20,
                strokeWidth: 1.8,
                animate: switched || active && dark,
                "aria-hidden": "true",
                focusable: "false"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/ThemeToggle.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/ThemeToggle.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(ThemeToggle, "SII4UlYkOJuavJgXS/BHtTsaWYY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconTrigger"]
    ];
});
_c = ThemeToggle;
var _c;
__turbopack_context__.k.register(_c, "ThemeToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/learning/AccordionGallery.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AccordionGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/achievements.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function AccordionGallery() {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(7);
    const buttons = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const onKeyDown = (event, index)=>{
        let next;
        switch(event.key){
            case 'ArrowRight':
            case 'ArrowDown':
                next = (index + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["achievements"].length;
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                next = (index - 1 + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["achievements"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["achievements"].length;
                break;
            case 'Home':
                next = 0;
                break;
            case 'End':
                next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["achievements"].length - 1;
                break;
            default:
                return;
        }
        event.preventDefault();
        setActive(next);
        buttons.current[next]?.focus();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "achievement-accordion",
        role: "group",
        "aria-label": "Proud moments photo gallery",
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
            order: 2,
            exit: false
        }),
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$achievements$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["achievements"].map((item, index)=>{
            const selected = active === index;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: (button)=>{
                    buttons.current[index] = button;
                },
                type: "button",
                className: `achievement-accordion__panel${selected ? ' is-active' : ''}`,
                "aria-label": `${String(index + 1).padStart(2, '0')} / 15 ${item.label}`,
                "aria-pressed": selected,
                onMouseEnter: ()=>setActive(index),
                onFocus: ()=>setActive(index),
                onClick: ()=>setActive(index),
                onKeyDown: (event)=>onKeyDown(event, index),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: item.src,
                        alt: item.alt,
                        fill: true,
                        loading: "lazy",
                        sizes: selected ? '(max-width: 980px) calc(100vw - 40px), 46vw' : '(max-width: 980px) 360px, 8vw',
                        style: {
                            objectPosition: item.position
                        },
                        draggable: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                        lineNumber: 55,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "achievement-accordion__shade",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                        lineNumber: 66,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "achievement-accordion__caption",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "achievement-accordion__number",
                                children: [
                                    String(index + 1).padStart(2, '0'),
                                    " / 15"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                                lineNumber: 68,
                                columnNumber: 15
                            }, this),
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "achievement-accordion__name",
                                children: item.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                        lineNumber: 67,
                        columnNumber: 13
                    }, this)
                ]
            }, item.src, true, {
                fileName: "[project]/src/components/learning/AccordionGallery.tsx",
                lineNumber: 43,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/learning/AccordionGallery.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(AccordionGallery, "fBS0MifALJR5j286JVZP0oOf2k4=");
_c = AccordionGallery;
var _c;
__turbopack_context__.k.register(_c, "AccordionGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/learning/AchievementsVideo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AchievementsVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const VIDEO_SRC = 'https://res.cloudinary.com/dkkuwmr42/video/upload/q_auto,f_auto/v1791742538/london-walking_jer4pf.mp4';
const VIDEO_FALLBACK = 'https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742538/london-walking_jer4pf.mp4';
function AchievementsVideo() {
    _s();
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [load, setLoad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const userPaused = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const reduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const retries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const tryPlay = ()=>{
        const video = videoRef.current;
        if (!video || !inView.current || userPaused.current || !video.paused) return;
        video.play().catch(()=>undefined);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AchievementsVideo.useEffect": ()=>{
            const video = videoRef.current;
            const host = video?.parentElement?.parentElement;
            if (!video || !host) return;
            reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            userPaused.current = reduced.current;
            const observer = new IntersectionObserver({
                "AchievementsVideo.useEffect": ([entry])=>{
                    inView.current = entry.isIntersecting;
                    if (entry.isIntersecting) {
                        setLoad(true);
                        tryPlay();
                    } else {
                        video.pause();
                    }
                }
            }["AchievementsVideo.useEffect"], {
                rootMargin: '200px 0px'
            });
            observer.observe(host);
            return ({
                "AchievementsVideo.useEffect": ()=>observer.disconnect()
            })["AchievementsVideo.useEffect"];
        }
    }["AchievementsVideo.useEffect"], []);
    // The src is attached on the render after `load` flips, so start playback once it exists.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AchievementsVideo.useEffect": ()=>{
            if (load) tryPlay();
        }
    }["AchievementsVideo.useEffect"], [
        load
    ]);
    // Keep it moving: restart after an unexpected pause (tab switch, decoder hiccup), a loop that failed to wrap, or a
    // frame that stops advancing. Only a pause the visitor asked for (or reduced motion) is left alone.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AchievementsVideo.useEffect": ()=>{
            const video = videoRef.current;
            if (!load || !video) return;
            let lastTime = -1;
            let stuck = 0;
            const wanted = {
                "AchievementsVideo.useEffect.wanted": ()=>inView.current && !userPaused.current && !document.hidden
            }["AchievementsVideo.useEffect.wanted"];
            const resume = {
                "AchievementsVideo.useEffect.resume": ()=>{
                    if (wanted() && video.paused) video.play().catch({
                        "AchievementsVideo.useEffect.resume": ()=>undefined
                    }["AchievementsVideo.useEffect.resume"]);
                }
            }["AchievementsVideo.useEffect.resume"];
            const onEnded = {
                "AchievementsVideo.useEffect.onEnded": ()=>{
                    video.currentTime = 0;
                    resume();
                }
            }["AchievementsVideo.useEffect.onEnded"];
            const watchdog = window.setInterval({
                "AchievementsVideo.useEffect.watchdog": ()=>{
                    if (!wanted()) {
                        stuck = 0;
                        return;
                    }
                    if (video.paused) {
                        resume();
                        return;
                    }
                    const t = video.currentTime;
                    stuck = t === lastTime ? stuck + 1 : 0;
                    lastTime = t;
                    if (stuck === 2) {
                        // Frame stopped advancing: nudge the playhead.
                        video.currentTime = t + 0.05;
                        video.play().catch({
                            "AchievementsVideo.useEffect.watchdog": ()=>undefined
                        }["AchievementsVideo.useEffect.watchdog"]);
                    } else if (stuck >= 4 && retries.current < 3) {
                        // Still stuck: reload the source from the same spot.
                        retries.current += 1;
                        stuck = 0;
                        video.load();
                        video.currentTime = t;
                        resume();
                    }
                }
            }["AchievementsVideo.useEffect.watchdog"], 1500);
            video.addEventListener('pause', resume);
            video.addEventListener('ended', onEnded);
            video.addEventListener('stalled', resume);
            video.addEventListener('playing', {
                "AchievementsVideo.useEffect": ()=>{
                    retries.current = 0;
                }
            }["AchievementsVideo.useEffect"]);
            document.addEventListener('visibilitychange', resume);
            return ({
                "AchievementsVideo.useEffect": ()=>{
                    window.clearInterval(watchdog);
                    video.removeEventListener('pause', resume);
                    video.removeEventListener('ended', onEnded);
                    video.removeEventListener('stalled', resume);
                    document.removeEventListener('visibilitychange', resume);
                }
            })["AchievementsVideo.useEffect"];
        }
    }["AchievementsVideo.useEffect"], [
        load
    ]);
    const toggle = ()=>{
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            userPaused.current = false;
            video.play().catch(()=>undefined);
        } else {
            userPaused.current = true;
            video.pause();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "achievements-video",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: videoRef,
                        src: load ? VIDEO_SRC : undefined,
                        autoPlay: true,
                        muted: true,
                        loop: true,
                        playsInline: true,
                        preload: load ? 'auto' : 'none',
                        onCanPlay: tryPlay,
                        tabIndex: -1,
                        disablePictureInPicture: true,
                        onPlay: ()=>setPlaying(true),
                        onPause: ()=>setPlaying(false),
                        onError: (e)=>{
                            if (e.currentTarget.src !== VIDEO_FALLBACK) e.currentTarget.src = VIDEO_FALLBACK;
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "achievements-video__shade"
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "achievements-video__toggle",
                onClick: toggle,
                "aria-pressed": !playing,
                "aria-label": playing ? 'Pause background video' : 'Play background video',
                children: [
                    playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 24 24",
                        width: "16",
                        height: "16",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            fill: "currentColor",
                            d: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"
                        }, void 0, false, {
                            fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                            lineNumber: 138,
                            columnNumber: 78
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 24 24",
                        width: "16",
                        height: "16",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            fill: "currentColor",
                            d: "M8 5v14l11-7z"
                        }, void 0, false, {
                            fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                            lineNumber: 140,
                            columnNumber: 78
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                        lineNumber: 140,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: playing ? 'Pause' : 'Play'
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/learning/AchievementsVideo.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_s(AchievementsVideo, "aVPVZpX6MQzz2TJTWoqB/1iA2g8=");
_c = AchievementsVideo;
var _c;
__turbopack_context__.k.register(_c, "AchievementsVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/learning/CertificationsCarousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CertificatePreview",
    ()=>CertificatePreview,
    "default",
    ()=>CertificationsCarousel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@daformat/react-swipeable-cards/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@daformat/react-swipeable-cards/dist/SwipeableCards.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image-off.mjs [app-client] (ecmascript) <export default as ImageOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$learning$2f$carouselStack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/learning/carouselStack.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function CertificatePreview({ certificate, active = true }) {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('loading');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cert-card__preview",
        children: [
            state !== 'ready' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `cert-card__preview-fallback${state === 'loading' ? ' is-loading' : ''}`,
                "data-testid": "certificate-fallback",
                children: [
                    state === 'error' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageOff$3e$__["ImageOff"], {
                        size: 20,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 19,
                        columnNumber: 32
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "cert-card__skeleton",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 19,
                        columnNumber: 76
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: certificate.number
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: certificate.technology
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: state === 'loading' ? 'Loading certificate preview' : 'Certificate preview unavailable'
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 18,
                columnNumber: 9
            }, this) : null,
            certificate.fileType === 'image' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: certificate.url,
                alt: `${certificate.name} certificate`,
                loading: "lazy",
                decoding: "async",
                onLoad: ()=>setState('ready'),
                onError: ()=>setState('error')
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 26,
                columnNumber: 9
            }, this) : active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                src: `${certificate.url}#page=1&view=FitH&toolbar=0&navpanes=0`,
                title: `${certificate.name} certificate preview`,
                loading: "lazy",
                tabIndex: -1,
                onLoad: ()=>setState('ready'),
                onError: ()=>setState('error')
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 35,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(CertificatePreview, "y/hGu3n0PNRpW1dJ+mSELSzYC9o=");
_c = CertificatePreview;
function CertificateCard({ certificate }) {
    _s1();
    const stack = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsStack();
    const { setStack } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsContext();
    const isActive = stack.at(-1)?.id === certificate.id;
    const bringToFront = ()=>{
        if (isActive) return;
        setStack((current)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$learning$2f$carouselStack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bringCardToFront"])(current, certificate.id));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "cert-card",
        "aria-hidden": !isActive,
        onClick: bringToFront,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CertificatePreview, {
                certificate: certificate,
                active: isActive
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cert-card__body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "cert-card__number",
                        "aria-hidden": "true",
                        children: certificate.number
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cert-card__content",
                        children: [
                            certificate.category || certificate.level ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cert-card__eyebrow",
                                children: [
                                    certificate.category ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: certificate.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                        lineNumber: 64,
                                        columnNumber: 116
                                    }, this) : null,
                                    certificate.level ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: certificate.level
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                        lineNumber: 64,
                                        columnNumber: 180
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 64,
                                columnNumber: 56
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: certificate.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "cert-card__issuer",
                                children: [
                                    certificate.issuer ?? 'Issuer not specified',
                                    certificate.technology ? ` · ${certificate.technology}` : ''
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            certificate.issuedAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "cert-card__date",
                                children: [
                                    "Issued ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                        dateTime: certificate.issuedAt,
                                        children: certificate.issuedAt
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                        lineNumber: 67,
                                        columnNumber: 73
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 67,
                                columnNumber: 35
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "cert-card__link",
                                href: certificate.credentialUrl ?? certificate.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                tabIndex: isActive ? 0 : -1,
                                onPointerDown: (event)=>event.stopPropagation(),
                                onClick: (event)=>event.stopPropagation(),
                                children: [
                                    "View Certificate ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                        size: 14,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                        lineNumber: 69,
                                        columnNumber: 30
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: [
                                            ": ",
                                            certificate.name,
                                            " (opens in a new tab)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_s1(CertificateCard, "AefSjWDwOCxRYMASqQZSg4yHr2g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsStack,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsContext
    ];
});
_c1 = CertificateCard;
function CarouselExperience({ certifications }) {
    _s2();
    const stack = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsStack();
    const { setStack, discardedCardId } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsContext();
    const { trigger } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useProgrammaticSwipe();
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    const activeId = stack.at(-1)?.id;
    const activeIndex = Math.max(certifications.findIndex(({ id })=>id === activeId), 0);
    const select = (id)=>{
        if (discardedCardId) return;
        setStack((current)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$learning$2f$carouselStack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bringCardToFront"])(current, id));
    };
    const navigate = (direction)=>{
        if (discardedCardId) return;
        if (direction === 'previous') {
            setStack(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$learning$2f$carouselStack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["showPreviousCard"]);
            return;
        }
        if (reduceMotion) {
            setStack(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$learning$2f$carouselStack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["showNextCard"]);
            return;
        }
        trigger((state, rect)=>{
            state.velocityX = Math.max(rect.width / 80, 4);
            state.velocityY = 0;
            state.pivotX = -0.25;
            state.pivotY = -0.35;
            state.startX = 0;
            state.lastX = 1;
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cert-carousel__experience",
        tabIndex: 0,
        "aria-label": "Certification carousel. Use the left and right arrow keys to browse.",
        onKeyDown: (event)=>{
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            navigate(event.key === 'ArrowLeft' ? 'previous' : 'next');
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].Cards, {
                visibleStackLength: 4,
                className: "cert-carousel__stack",
                "aria-live": "polite"
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cert-carousel__progress",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        width: `${(activeIndex + 1) / certifications.length * 100}%`
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                    lineNumber: 118,
                    columnNumber: 67
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cert-carousel__controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>navigate('previous'),
                        "aria-label": "Previous certificate",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            "aria-hidden": "true",
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                            lineNumber: 120,
                            columnNumber: 102
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "cert-carousel__counter",
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Certificate "
                            }, void 0, false, {
                                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                                lineNumber: 121,
                                columnNumber: 85
                            }, this),
                            String(activeIndex + 1).padStart(2, '0'),
                            " / ",
                            String(certifications.length).padStart(2, '0')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>navigate('next'),
                        "aria-label": "Next certificate",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                            "aria-hidden": "true",
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                            lineNumber: 122,
                            columnNumber: 94
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cert-carousel__pagination",
                "aria-label": "Choose a certificate",
                children: certifications.map((certificate, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: index === activeIndex ? 'is-active' : '',
                        onClick: ()=>select(certificate.id),
                        "aria-label": `Show certificate ${index + 1}: ${certificate.name}`,
                        "aria-current": index === activeIndex ? 'true' : undefined
                    }, certificate.id, false, {
                        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
_s2(CarouselExperience, "igpjZMAiLXX/8hpiFW3O92aeYW0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsStack,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useSwipeableCardsContext,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].useProgrammaticSwipe,
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"]
    ];
});
_c2 = CarouselExperience;
function CertificationsCarousel({ certifications, error }) {
    _s3();
    const cards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CertificationsCarousel.useMemo[cards]": ()=>[
                ...certifications
            ].reverse().map({
                "CertificationsCarousel.useMemo[cards]": (certificate)=>({
                        id: certificate.id,
                        card: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CertificateCard, {
                            certificate: certificate
                        }, void 0, false, {
                            fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                            lineNumber: 134,
                            columnNumber: 125
                        }, this)
                    })
            }["CertificationsCarousel.useMemo[cards]"])
    }["CertificationsCarousel.useMemo[cards]"], [
        certifications
    ]);
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    if (!certifications.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cert-carousel cert-carousel--empty",
        role: "status",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageOff$3e$__["ImageOff"], {
                "aria-hidden": "true",
                size: 24
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 137,
                columnNumber: 104
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "No certificates available"
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 137,
                columnNumber: 144
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: error ?? 'New certifications will appear here automatically.'
            }, void 0, false, {
                fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
                lineNumber: 137,
                columnNumber: 178
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
        lineNumber: 137,
        columnNumber: 38
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$daformat$2f$react$2d$swipeable$2d$cards$2f$dist$2f$SwipeableCards$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SwipeableCards"].Root, {
        cards: cards,
        loop: true,
        swipeStyle: "sendToBack",
        sendToBackMargin: 18,
        swipeDirections: reduceMotion ? [] : [
            'left',
            'right'
        ],
        className: "cert-carousel",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CarouselExperience, {
            certifications: certifications
        }, void 0, false, {
            fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
            lineNumber: 141,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/learning/CertificationsCarousel.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
_s3(CertificationsCarousel, "85mYQAxhObwxXtIN/3XuBWISwVk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"]
    ];
});
_c3 = CertificationsCarousel;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "CertificatePreview");
__turbopack_context__.k.register(_c1, "CertificateCard");
__turbopack_context__.k.register(_c2, "CarouselExperience");
__turbopack_context__.k.register(_c3, "CertificationsCarousel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/learning/carouselStack.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bringCardToFront",
    ()=>bringCardToFront,
    "showNextCard",
    ()=>showNextCard,
    "showPreviousCard",
    ()=>showPreviousCard
]);
function bringCardToFront(stack, id) {
    const selected = stack.find((card)=>card.id === id);
    return selected ? [
        ...stack.filter((card)=>card.id !== id),
        selected
    ] : stack;
}
function showPreviousCard(stack) {
    return stack.length > 1 ? [
        ...stack.slice(1),
        stack[0]
    ] : stack;
}
function showNextCard(stack) {
    const active = stack.at(-1);
    return active ? [
        active,
        ...stack.slice(0, -1)
    ] : stack;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ActiveProjectInformation.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActiveProjectInformation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.mjs [app-client] (ecmascript) <export default as Maximize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectStatus.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function ActiveProjectInformation({ project: p, index, total, reduced, onOpen }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pcr__info",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            mode: "wait",
            initial: false,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                className: "pcr__info-inner",
                initial: {
                    opacity: 0,
                    y: reduced ? 0 : 10
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: reduced ? 0 : -6
                },
                transition: {
                    duration: reduced ? 0 : 0.22,
                    ease: [
                        0.22,
                        1,
                        0.36,
                        1
                    ]
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pcr__count",
                        children: [
                            "Project ",
                            index + 1,
                            " of ",
                            total
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pcr__meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pcr__cat",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: "Category: "
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                        lineNumber: 23,
                                        columnNumber: 40
                                    }, this),
                                    p.category
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this),
                            p.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                lineNumber: 24,
                                columnNumber: 23
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "pcr__title",
                        children: p.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this),
                    p.headline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pcr__headline",
                        children: p.headline
                    }, void 0, false, {
                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                        lineNumber: 27,
                        columnNumber: 26
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "pcr__open",
                        "aria-haspopup": "dialog",
                        "data-pcr-open": true,
                        onClick: onOpen,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "View details"
                            }, void 0, false, {
                                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: [
                                    ": ",
                                    p.title
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__["Maximize2"], {
                                "aria-hidden": "true",
                                size: 15,
                                strokeWidth: 1.8
                            }, void 0, false, {
                                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this)
                ]
            }, p.id, true, {
                fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ActiveProjectInformation.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = ActiveProjectInformation;
var _c;
__turbopack_context__.k.register(_c, "ActiveProjectInformation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ExpandableProjectDetails.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExpandableProjectDetails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ExpandedProjectDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ExpandedProjectDialog.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const subscribeNever = ()=>()=>{};
function ExpandableProjectDetails({ project, onClose }) {
    _s();
    const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    // False during SSR and hydration, true afterwards, so the portal target (document.body) always exists when used.
    const mounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeNever, {
        "ExpandableProjectDetails.useSyncExternalStore[mounted]": ()=>true
    }["ExpandableProjectDetails.useSyncExternalStore[mounted]"], {
        "ExpandableProjectDetails.useSyncExternalStore[mounted]": ()=>false
    }["ExpandableProjectDetails.useSyncExternalStore[mounted]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpandableProjectDetails.useEffect": ()=>{
            if (!project) return;
            const { body, documentElement } = document;
            const prev = {
                overflow: body.style.overflow,
                paddingRight: body.style.paddingRight
            };
            const gap = window.innerWidth - documentElement.clientWidth;
            body.style.overflow = 'hidden';
            if (gap > 0) body.style.paddingRight = `${gap}px`;
            return ({
                "ExpandableProjectDetails.useEffect": ()=>{
                    body.style.overflow = prev.overflow;
                    body.style.paddingRight = prev.paddingRight;
                }
            })["ExpandableProjectDetails.useEffect"];
        }
    }["ExpandableProjectDetails.useEffect"], [
        project
    ]);
    if (!mounted) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: "user",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: project && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ExpandedProjectDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                project: project,
                uid: uid,
                onClose: onClose
            }, project.id, false, {
                fileName: "[project]/src/components/projects/ExpandableProjectDetails.tsx",
                lineNumber: 31,
                columnNumber: 21
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/projects/ExpandableProjectDetails.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ExpandableProjectDetails.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this), document.body);
}
_s(ExpandableProjectDetails, "u3uD/OUeXWzPYsXAdPxOketAO2k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = ExpandableProjectDetails;
var _c;
__turbopack_context__.k.register(_c, "ExpandableProjectDetails");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ExpandedProjectDialog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ExpandedProjectDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectExternalLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectExternalLink.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectImage.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectStatus.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectTechnologyList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectTechnologyList.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$project$2d$ids$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/project-ids.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
const spring = {
    type: 'spring',
    stiffness: 320,
    damping: 34,
    mass: 0.9
};
const reveal = {
    hidden: {
        opacity: 0,
        y: 14
    },
    shown: (i)=>({
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.16 + i * 0.05,
                duration: 0.32,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        })
};
function ExpandedProjectDialog({ project: p, uid, onClose }) {
    _s();
    const ids = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$project$2d$ids$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cardIds"])(p.id, uid);
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const closeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpandedProjectDialog.useEffect": ()=>{
            closeRef.current?.focus({
                preventScroll: true
            });
        }
    }["ExpandedProjectDialog.useEffect"], []);
    const onKeyDown = (e)=>{
        if (e.key === 'Escape') {
            e.stopPropagation();
            onClose();
            return;
        }
        if (e.key !== 'Tab' || !panelRef.current) return;
        const items = Array.from(panelRef.current.querySelectorAll(FOCUSABLE));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !panelRef.current.contains(current))) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && (current === last || !panelRef.current.contains(current))) {
            e.preventDefault();
            first.focus();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "xp-layer",
        onKeyDown: onKeyDown,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                className: "xp-backdrop",
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                transition: {
                    duration: 0.28
                },
                onClick: onClose,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "xp-stage",
                onClick: (e)=>{
                    if (e.target === e.currentTarget) onClose();
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    ref: panelRef,
                    initial: {
                        opacity: 0,
                        y: 24,
                        scale: 0.97
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 16,
                        scale: 0.98
                    },
                    transition: spring,
                    className: "xp-panel",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": `${ids.title}-h`,
                    style: {
                        borderRadius: 22
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            ref: closeRef,
                            type: "button",
                            className: "xp-close",
                            "aria-label": `Close ${p.title} details`,
                            onClick: onClose,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                "aria-hidden": "true",
                                size: 18,
                                strokeWidth: 2
                            }, void 0, false, {
                                fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "xp-scroll",
                            children: [
                                p.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "xp-panel__shot",
                                    style: {
                                        aspectRatio: p.image ? `${p.image.width} / ${p.image.height}` : undefined
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        project: p,
                                        alt: `${p.title} website screenshot`,
                                        sizes: "(max-width: 960px) 100vw, 900px",
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                    lineNumber: 71,
                                    columnNumber: 3
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "xp-panel__body",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "xp-panel__meta",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                                    className: "xp-panel__cat",
                                                    children: p.category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 77,
                                                    columnNumber: 17
                                                }, this),
                                                p.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 27
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].h3, {
                                            id: `${ids.title}-h`,
                                            className: "xp-panel__title",
                                            children: p.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this),
                                        p.headline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].p, {
                                            custom: 0,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-panel__sub",
                                            children: p.headline
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 81,
                                            columnNumber: 30
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                            custom: 1,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-panel__desc",
                                            children: p.description.map((para)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: para
                                                }, para, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 83,
                                                    columnNumber: 46
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 82,
                                            columnNumber: 15
                                        }, this),
                                        p.features && p.features.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].section, {
                                            custom: 2,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-section",
                                            "aria-labelledby": `${ids.card}-features`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    id: `${ids.card}-features`,
                                                    children: "Key features"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "xp-features",
                                                    children: p.features.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: f
                                                        }, f, false, {
                                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                            lineNumber: 88,
                                                            columnNumber: 70
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 88,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].section, {
                                            custom: 3,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-section",
                                            "aria-labelledby": `${ids.card}-focus`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    id: `${ids.card}-focus`,
                                                    children: "Focus areas"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "xp-focus",
                                                    children: p.focus.join(' · ')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 91,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].section, {
                                            custom: 4,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-section",
                                            "aria-labelledby": `${ids.card}-tech`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    id: `${ids.card}-tech`,
                                                    children: "Technologies and skills"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectTechnologyList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    tech: p.tech,
                                                    label: `${p.title} technologies and skills`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                    lineNumber: 97,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                            custom: 5,
                                            variants: reveal,
                                            initial: "hidden",
                                            animate: "shown",
                                            className: "xp-actions",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectExternalLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                project: p
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                                lineNumber: 100,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                            lineNumber: 99,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/projects/ExpandedProjectDialog.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s(ExpandedProjectDialog, "Mb2GVHsa5GsTGwHCY2bchXWeVOA=");
_c = ExpandedProjectDialog;
var _c;
__turbopack_context__.k.register(_c, "ExpandedProjectDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectCarousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectCarousel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ActiveProjectInformation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ActiveProjectInformation.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ExpandableProjectDetails$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ExpandableProjectDetails.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectCarouselControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectCarouselControls.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectCarouselPagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ProjectCarouselPagination.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ThreeDMarquee$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/ThreeDMarquee.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animations/Reveal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
function ProjectCarousel({ projects, initialIndex = 0 }) {
    _s();
    const count = projects.length;
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialIndex);
    const [openId, setOpenId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const reduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    const goTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectCarousel.useCallback[goTo]": (i)=>setIndex((i % count + count) % count)
    }["ProjectCarousel.useCallback[goTo]"], [
        count
    ]);
    const step = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectCarousel.useCallback[step]": (by)=>setIndex({
                "ProjectCarousel.useCallback[step]": (i)=>((i + by) % count + count) % count
            }["ProjectCarousel.useCallback[step]"])
    }["ProjectCarousel.useCallback[step]"], [
        count
    ]);
    const prev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectCarousel.useCallback[prev]": ()=>step(-1)
    }["ProjectCarousel.useCallback[prev]"], [
        step
    ]);
    const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectCarousel.useCallback[next]": ()=>step(1)
    }["ProjectCarousel.useCallback[next]"], [
        step
    ]);
    const onKeyDown = (e)=>{
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            next();
        } else if (e.key === 'Home') {
            e.preventDefault();
            goTo(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            goTo(count - 1);
        }
    };
    const closeDetails = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProjectCarousel.useCallback[closeDetails]": ()=>{
            setOpenId(null);
            // Return focus to the View details button, which stays mounted while the dialog is open.
            requestAnimationFrame({
                "ProjectCarousel.useCallback[closeDetails]": ()=>document.querySelector('[data-pcr-open]')?.focus({
                        preventScroll: true
                    })
            }["ProjectCarousel.useCallback[closeDetails]"]);
        }
    }["ProjectCarousel.useCallback[closeDetails]"], []);
    const active = projects[index];
    const open = projects.find((p)=>p.id === openId) ?? null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: "user",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pcr",
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                    variant: 'fade',
                    order: 2,
                    exit: false
                }),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pcr__carousel",
                        role: "region",
                        "aria-label": "Projects",
                        tabIndex: 0,
                        onKeyDown: onKeyDown,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                                    order: 3
                                }),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ThreeDMarquee$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    projects: projects,
                                    activeId: active.id,
                                    paused: paused
                                }, void 0, false, {
                                    fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sr-only",
                                "aria-live": "polite",
                                "aria-atomic": "true",
                                children: [
                                    "Project ",
                                    index + 1,
                                    " of ",
                                    count,
                                    ": ",
                                    active.title
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                                    order: 5,
                                    exit: false
                                }),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectCarouselControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    onPrev: prev,
                                    onNext: next,
                                    paused: paused,
                                    onTogglePause: ()=>setPaused((v)=>!v),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ProjectCarouselPagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        projects: projects,
                                        active: index,
                                        onSelect: goTo
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                        lineNumber: 56,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animations$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reveal"])({
                            order: 4,
                            exit: false
                        }),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ActiveProjectInformation$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            project: active,
                            index: index,
                            total: count,
                            reduced: reduced,
                            onOpen: ()=>setOpenId(active.id)
                        }, void 0, false, {
                            fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$ExpandableProjectDetails$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                project: open,
                onClose: closeDetails
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/projects/ProjectCarousel.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s(ProjectCarousel, "NcDaRDvNHISBEhy1IU5axhVMf1s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"]
    ];
});
_c = ProjectCarousel;
var _c;
__turbopack_context__.k.register(_c, "ProjectCarousel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectCarouselControls.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectCarouselControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
;
;
function ProjectCarouselControls({ onPrev, onNext, paused, onTogglePause, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pcr__controls",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pcr__arrow",
                "aria-label": "Previous project",
                onClick: onPrev,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                    "aria-hidden": "true",
                    size: 18,
                    strokeWidth: 1.8
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pcr__arrow",
                "aria-label": "Next project",
                onClick: onNext,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                    "aria-hidden": "true",
                    size: 18,
                    strokeWidth: 1.8
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "pcr__arrow pcr__pause",
                "aria-label": paused ? 'Resume screenshot animation' : 'Pause screenshot animation',
                "aria-pressed": paused,
                onClick: onTogglePause,
                children: paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                    "aria-hidden": "true",
                    size: 16,
                    strokeWidth: 1.8
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                    lineNumber: 16,
                    columnNumber: 19
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                    "aria-hidden": "true",
                    size: 16,
                    strokeWidth: 1.8
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                    lineNumber: 16,
                    columnNumber: 77
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/projects/ProjectCarouselControls.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = ProjectCarouselControls;
var _c;
__turbopack_context__.k.register(_c, "ProjectCarouselControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectCarouselPagination.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectCarouselPagination
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function ProjectCarouselPagination({ projects, active, onSelect }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "pcr__dots",
        "aria-label": "Choose a project",
        children: projects.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "pcr__dot",
                    "aria-label": `Show project ${i + 1} of ${projects.length}: ${p.title}`,
                    "aria-current": i === active ? 'true' : undefined,
                    onClick: ()=>onSelect(i)
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ProjectCarouselPagination.tsx",
                    lineNumber: 9,
                    columnNumber: 11
                }, this)
            }, p.id, false, {
                fileName: "[project]/src/components/projects/ProjectCarouselPagination.tsx",
                lineNumber: 8,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ProjectCarouselPagination.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = ProjectCarouselPagination;
var _c;
__turbopack_context__.k.register(_c, "ProjectCarouselPagination");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectExternalLink.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectExternalLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/animate-ui/icons/link.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$IconLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLink$3e$__ = __turbopack_context__.i("[project]/src/components/ui/IconLink.tsx [app-client] (ecmascript) <export default as IconLink>");
;
;
;
function ProjectExternalLink({ project: p }) {
    if (!p.url) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$IconLink$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconLink$3e$__["IconLink"], {
        className: "xp-link",
        href: p.url,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `${p.linkLabel ?? 'View project'}: ${p.title} live project (opens in a new tab)`,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$animate$2d$ui$2f$icons$2f$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LinkIcon"],
        iconSize: 14,
        children: p.linkLabel ?? 'View project'
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ProjectExternalLink.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = ProjectExternalLink;
var _c;
__turbopack_context__.k.register(_c, "ProjectExternalLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectImage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ProjectImage({ project: p, alt = '', sizes, priority = false }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!p.image) return null;
    if (failed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "xp-missing",
            role: alt ? 'img' : undefined,
            "aria-label": alt || undefined,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: p.title
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectImage.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/projects/ProjectImage.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        src: p.image.src,
        width: p.image.width,
        height: p.image.height,
        alt: alt,
        sizes: sizes,
        priority: priority,
        onError: ()=>setFailed(true),
        // A 404 can land before hydration, so onError never fires: catch an already-failed image on mount.
        ref: (el)=>{
            if (el?.complete && el.naturalWidth === 0) setFailed(true);
        }
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ProjectImage.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(ProjectImage, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = ProjectImage;
var _c;
__turbopack_context__.k.register(_c, "ProjectImage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectStatus.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** "Live" badge for a project with a verified public link. */ __turbopack_context__.s([
    "default",
    ()=>ProjectStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function ProjectStatus() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "pc-live",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pc-live__dot",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ProjectStatus.tsx",
                lineNumber: 4,
                columnNumber: 31
            }, this),
            "Live"
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/projects/ProjectStatus.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
_c = ProjectStatus;
var _c;
__turbopack_context__.k.register(_c, "ProjectStatus");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ProjectTechnologyList.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Technologies and skills as a labelled list of tags. */ __turbopack_context__.s([
    "default",
    ()=>ProjectTechnologyList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function ProjectTechnologyList({ tech, label = 'Technologies and skills' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "pc-tags",
        "aria-label": label,
        children: tech.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: t
            }, t, false, {
                fileName: "[project]/src/components/projects/ProjectTechnologyList.tsx",
                lineNumber: 3,
                columnNumber: 70
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/projects/ProjectTechnologyList.tsx",
        lineNumber: 3,
        columnNumber: 10
    }, this);
}
_c = ProjectTechnologyList;
var _c;
__turbopack_context__.k.register(_c, "ProjectTechnologyList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/ThreeDMarquee.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThreeDMarquee
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/projects/marquee-config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
/** True while the marquee is on screen and the tab is visible; the animation only runs then. */ function useRunning(ref) {
    _s();
    const [inView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [tabVisible, setTabVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRunning.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const io = new IntersectionObserver({
                "useRunning.useEffect": ([e])=>setInView(e.isIntersecting)
            }["useRunning.useEffect"], {
                threshold: 0.05
            });
            io.observe(el);
            const onVis = {
                "useRunning.useEffect.onVis": ()=>setTabVisible(!document.hidden)
            }["useRunning.useEffect.onVis"];
            onVis();
            document.addEventListener('visibilitychange', onVis);
            return ({
                "useRunning.useEffect": ()=>{
                    io.disconnect();
                    document.removeEventListener('visibilitychange', onVis);
                }
            })["useRunning.useEffect"];
        }
    }["useRunning.useEffect"], [
        ref
    ]);
    return inView && tabVisible;
}
_s(useRunning, "QUzYeLbct5P0XfThjpKzoCHRnkE=");
function ThreeDMarquee({ projects, activeId, paused }) {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const running = useRunning(ref);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildMarqueeColumns"])(projects);
    if (!columns.length) return null;
    const unique = columns.flat().filter((t)=>t.primary);
    const sizes = '(min-width: 1024px) 406px, (min-width: 640px) 305px, 203px';
    const hasActive = unique.some((t)=>t.projectId === activeId);
    const { even, odd } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].durations;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "mq",
        role: "group",
        "aria-label": "Project screenshots",
        "data-paused": paused || !running ? 'true' : 'false',
        "data-has-active": hasActive ? 'true' : undefined,
        style: {
            '--mq-rx': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].tilt.rotateX}deg`,
            '--mq-rz': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].tilt.rotateZ}deg`,
            '--mq-rx-m': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].tiltMobile.rotateX}deg`,
            '--mq-rz-m': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].tiltMobile.rotateZ}deg`,
            '--mq-travel': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$projects$2f$marquee$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marqueeConfig"].travelPx}px`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mq__anim",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mq__stage",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mq__scale",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mq__grid",
                            children: columns.map((tiles, c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mq__col",
                                    style: {
                                        '--mq-dur': `${c % 2 === 0 ? even : odd}s`,
                                        '--mq-dir': c % 2 === 0 ? 1 : -1
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mq__line mq__line--v"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                                            lineNumber: 57,
                                            columnNumber: 19
                                        }, this),
                                        tiles.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mq__tile",
                                                "data-active": t.projectId === activeId ? 'true' : undefined,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mq__line mq__line--h"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                                                        lineNumber: 60,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                        src: t.src,
                                                        width: t.width,
                                                        height: t.height,
                                                        alt: "",
                                                        sizes: sizes,
                                                        loading: "lazy",
                                                        draggable: false
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                                                        lineNumber: 61,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, t.key, true, {
                                                fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                                                lineNumber: 59,
                                                columnNumber: 21
                                            }, this))
                                    ]
                                }, c, true, {
                                    fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                                    lineNumber: 56,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                            lineNumber: 54,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "mq__static",
                children: unique.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-active": t.projectId === activeId ? 'true' : undefined,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: t.src,
                            width: t.width,
                            height: t.height,
                            alt: `${t.title} screenshot`,
                            sizes: "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw",
                            loading: "lazy"
                        }, void 0, false, {
                            fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this)
                    }, t.projectId, false, {
                        fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/projects/ThreeDMarquee.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_s1(ThreeDMarquee, "qIdM0/Cj840nuWGIIKKJSnI+iIQ=", false, function() {
    return [
        useRunning
    ];
});
_c = ThreeDMarquee;
var _c;
__turbopack_context__.k.register(_c, "ThreeDMarquee");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/marquee-config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildMarqueeColumns",
    ()=>buildMarqueeColumns,
    "marqueeConfig",
    ()=>marqueeConfig
]);
const marqueeConfig = {
    columns: 4,
    /** The brief's 1000px is not applied: the standard component is a flat isometric projection, and perspective on a 1720px plane pushes the tiles out of frame. */ perspectivePx: 1000,
    /** Seconds for one half-cycle (alternate direction), so a full out-and-back loop is 24 s / 32 s. */ durations: {
        even: 12,
        odd: 16
    },
    travelPx: 100,
    tilt: {
        rotateX: 55,
        rotateZ: -45
    },
    tiltMobile: {
        rotateX: 40,
        rotateZ: -30
    }
};
function buildMarqueeColumns(projects, columns = marqueeConfig.columns, perColumn = 10) {
    const shots = projects.filter((p)=>!!p.image);
    if (!shots.length) return [];
    const seen = new Set();
    return Array.from({
        length: columns
    }, (_, c)=>Array.from({
            length: perColumn
        }, (_, r)=>{
            const p = shots[(c + r * 2) % shots.length];
            const primary = !seen.has(p.id);
            seen.add(p.id);
            return {
                key: `${c}-${r}-${p.id}`,
                projectId: p.id,
                title: p.title,
                src: p.image.src,
                width: p.image.width,
                height: p.image.height,
                primary
            };
        }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/projects/project-ids.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Shared-layout ids; the collapsed card and the expanded dialog use the same ones so motion can morph between them. */ __turbopack_context__.s([
    "cardIds",
    ()=>cardIds
]);
const cardIds = (projectId, uid)=>({
        card: `xp-card-${projectId}-${uid}`,
        image: `xp-image-${projectId}-${uid}`,
        category: `xp-cat-${projectId}-${uid}`,
        title: `xp-title-${projectId}-${uid}`
    });
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/resume/ResumeButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResumeButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-icon-trigger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/ResumeDialog.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ResumeButton({ icon: Icon, iconSize = 16, className, children, ...props }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { active, bind } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconTrigger"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ...props,
                ...Icon ? bind : {},
                type: "button",
                "aria-haspopup": "dialog",
                className: `${Icon ? 'cta-icon-link ' : ''}rs-trigger${className ? ` ${className}` : ''}`,
                onClick: ()=>setOpen(true),
                children: [
                    children,
                    Icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                        animate: active,
                        size: iconSize,
                        className: "cta-icon",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/resume/ResumeButton.tsx",
                        lineNumber: 22,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/resume/ResumeButton.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                open: open,
                onClose: ()=>setOpen(false)
            }, void 0, false, {
                fileName: "[project]/src/components/resume/ResumeButton.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/resume/ResumeButton.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(ResumeButton, "aijBLNBSkkgYbPD0fnbdZlaRH3Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$icon$2d$trigger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIconTrigger"]
    ];
});
_c = ResumeButton;
var _c;
__turbopack_context__.k.register(_c, "ResumeButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/resume/ResumeButton.tsx [app-client] (ecmascript) <export default as ResumeButton>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ResumeButton",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/ResumeButton.tsx [app-client] (ecmascript)");
}),
"[project]/src/components/resume/ResumeDialog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResumeDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/resume-access.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$contact$2f$CompanyField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/contact/CompanyField.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$VerifiedPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/VerifiedPanel.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const FIELDS = [
    {
        name: 'fullName',
        label: 'Full name',
        type: 'text',
        autoComplete: 'name',
        placeholder: 'Jane Smith'
    },
    {
        name: 'email',
        label: 'Email address',
        type: 'email',
        autoComplete: 'email',
        placeholder: 'jane@company.com'
    },
    {
        name: 'company',
        label: 'Company',
        type: 'text',
        autoComplete: 'organization',
        placeholder: 'Company or agency'
    }
];
const STEPS = [
    {
        id: 'details',
        label: 'Details'
    },
    {
        id: 'verify',
        label: 'Verify email'
    },
    {
        id: 'done',
        label: 'Download'
    }
];
async function post(path, body) {
    try {
        const res = await fetch(path, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });
        return {
            status: res.status,
            data: await res.json().catch(()=>({}))
        };
    } catch  {
        return {
            status: 0,
            data: {}
        };
    }
}
const clock = (ms)=>`${Math.floor(ms / 60000)}:${String(Math.floor(ms % 60000 / 1000)).padStart(2, '0')}`;
function ResumeDialog({ open, onClose }) {
    _s();
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // The dialog element as state: the company suggestions must be mounted inside it (a modal makes everything outside inert).
    const [dialogEl, setDialogEl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const heading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('details');
    const [values, setValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        fullName: '',
        email: '',
        company: ''
    });
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // The UK company picked from the suggestions (the server re-checks it by number); null when typed by hand.
    const [company, setCompany] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [honeypot, setHoneypot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [recordId, setRecordId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pin, setPin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [pinError, setPinError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [expiresAt, setExpiresAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [resendAt, setResendAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "ResumeDialog.useState": ()=>Date.now()
    }["ResumeDialog.useState"]);
    // Native modal: focus trap, Escape and top-layer stacking come from the browser.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResumeDialog.useEffect": ()=>{
            const el = dialog.current;
            if (!el) return;
            if (open && !el.open) el.showModal();
            if (!open && el.open) el.close();
        }
    }["ResumeDialog.useEffect"], [
        open
    ]);
    // Move focus to the step heading whenever the step changes, so screen readers announce it.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResumeDialog.useEffect": ()=>{
            if (open) heading.current?.focus();
        }
    }["ResumeDialog.useEffect"], [
        step,
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResumeDialog.useEffect": ()=>{
            if (step !== 'verify') return;
            const t = setInterval({
                "ResumeDialog.useEffect.t": ()=>setNow(Date.now())
            }["ResumeDialog.useEffect.t"], 1000);
            return ({
                "ResumeDialog.useEffect": ()=>clearInterval(t)
            })["ResumeDialog.useEffect"];
        }
    }["ResumeDialog.useEffect"], [
        step
    ]);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ResumeDialog.useCallback[reset]": ()=>{
            setStep('details');
            setErrors({});
            setFormError('');
            setPin('');
            setPinError('');
            setNotice('');
            setRecordId('');
            setExpiresAt(null);
            setBusy(null);
        }
    }["ResumeDialog.useCallback[reset]"], []);
    const close = ()=>{
        onClose();
    };
    // The dialog also closes on Escape / backdrop; keep the parent in sync and start fresh next time.
    const onDialogClose = ()=>{
        onClose();
        reset();
    };
    const setField = (name, value)=>{
        setValues((v)=>({
                ...v,
                [name]: value
            }));
        if (errors[name]) setErrors((e)=>({
                ...e,
                [name]: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateResumeField"])(name, value)
            }));
    };
    async function submitDetails(e) {
        e.preventDefault();
        if (busy) return;
        const found = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateResume"])(values);
        setErrors(found);
        setFormError('');
        const first = FIELDS.find((f)=>found[f.name]);
        if (first) {
            dialog.current?.querySelector(`[name="${first.name}"]`)?.focus();
            return;
        }
        setBusy('send');
        const companyNumber = company && values.company === company.companyName ? company.companyNumber : undefined;
        const { status, data } = await post('/api/resume/request', {
            ...values,
            companyNumber,
            website: honeypot
        });
        setBusy(null);
        if (status === 200 && typeof data.id === 'string') {
            setRecordId(data.id);
            setExpiresAt(typeof data.expiresAt === 'string' ? Date.parse(data.expiresAt) : Date.now() + 10 * 60 * 1000);
            setResendAt(Date.now() + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RESEND_COOLDOWN_MS"]);
            setNow(Date.now());
            setPin('');
            setPinError('');
            setNotice('');
            setStep('verify');
        } else if (status === 422 && data.errors) {
            setErrors(data.errors);
        } else {
            setFormError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["requestFailureMessage"])(status));
        }
    }
    async function submitPin(e) {
        e.preventDefault();
        if (busy) return;
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PIN_PATTERN"].test(pin)) {
            setPinError('Enter the six-digit code from your email.');
            return;
        }
        setBusy('verify');
        setPinError('');
        const { status, data } = await post('/api/resume/verify', {
            id: recordId,
            pin
        });
        setBusy(null);
        if (status === 200) {
            setStep('done');
            return;
        }
        const reason = data.error;
        setPinError(reason === 'expired' ? 'This code has expired. Send a new one below.' : reason === 'locked' ? 'Too many incorrect attempts. Send a new code below.' : status === 429 ? 'Too many attempts. Please wait a few minutes.' : status === 0 || status >= 500 ? 'Something went wrong. Please try again.' : 'That code is not correct. Check the email and try again.');
    }
    async function resend() {
        if (busy || Date.now() < resendAt) return;
        setBusy('resend');
        setPinError('');
        setNotice('');
        const { status, data } = await post('/api/resume/resend', {
            id: recordId
        });
        setBusy(null);
        if (status === 200) {
            setExpiresAt(typeof data.expiresAt === 'string' ? Date.parse(data.expiresAt) : Date.now() + 10 * 60 * 1000);
            setResendAt(Date.now() + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RESEND_COOLDOWN_MS"]);
            setNow(Date.now());
            setPin('');
            setNotice('A new code is on its way. Check your inbox, spam or junk folder.');
        } else if (status === 429) {
            setPinError('Please wait a minute before requesting another email. You can request up to four an hour.');
        } else {
            setPinError('We could not send the email. Please try again shortly.');
        }
    }
    const remaining = expiresAt ? Math.max(0, expiresAt - now) : 0;
    const expired = step === 'verify' && expiresAt !== null && remaining === 0;
    const resendIn = Math.max(0, Math.ceil((resendAt - now) / 1000));
    const current = STEPS.findIndex((s)=>s.id === step);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
        ref: (el)=>{
            dialog.current = el;
            setDialogEl(el);
        },
        className: "rs-dialog",
        "aria-labelledby": "rs-title",
        onClose: onDialogClose,
        onClick: (e)=>{
            if (e.target === dialog.current) close();
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rs-card",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "rs-close",
                    onClick: close,
                    "aria-label": "Close résumé form",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                        lineNumber: 157,
                        columnNumber: 99
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                    lineNumber: 157,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                    className: "rs-steps",
                    "aria-label": "Progress",
                    children: STEPS.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "rs-steps__item",
                            "data-state": i < current ? 'done' : i === current ? 'current' : 'todo',
                            "aria-current": i === current ? 'step' : undefined,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rs-steps__dot",
                                    "aria-hidden": "true",
                                    children: i < current ? '✓' : i + 1
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: s.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 163,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, s.id, true, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 161,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                step === 'details' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rs-panel",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rs-eyebrow",
                            children: "Résumé access"
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 170,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "rs-title",
                            className: "rs-title",
                            tabIndex: -1,
                            ref: heading,
                            children: "Get my résumé"
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 171,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rs-text",
                            children: "Verify your email to receive a copy of my professional résumé."
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "rs-form",
                            onSubmit: submitDetails,
                            noValidate: true,
                            children: [
                                FIELDS.map((f)=>f.name === 'company' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rs-field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "rs-company",
                                                children: f.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 176,
                                                columnNumber: 19
                                            }, this),
                                            dialogEl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$contact$2f$CompanyField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                id: "rs-company",
                                                variant: "resume",
                                                value: values.company,
                                                selection: company,
                                                popupContainer: dialogEl,
                                                maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RESUME_LIMITS"].company,
                                                invalid: Boolean(errors.company),
                                                describedBy: errors.company ? 'rs-company-err' : undefined,
                                                onTextChange: (text)=>setField('company', text),
                                                onSelectionChange: setCompany,
                                                onBlur: ()=>values.company && setErrors((er)=>({
                                                            ...er,
                                                            company: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateResumeField"])('company', values.company)
                                                        }))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 177,
                                                columnNumber: 32
                                            }, this),
                                            errors.company && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rs-error",
                                                id: "rs-company-err",
                                                role: "alert",
                                                children: errors.company
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 183,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, f.name, true, {
                                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                        lineNumber: 175,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rs-field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: `rs-${f.name}`,
                                                children: f.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 187,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: `rs-${f.name}`,
                                                name: f.name,
                                                type: f.type,
                                                autoComplete: f.autoComplete,
                                                placeholder: f.placeholder,
                                                maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RESUME_LIMITS"][f.name],
                                                value: values[f.name],
                                                required: true,
                                                "aria-invalid": errors[f.name] ? true : undefined,
                                                "aria-describedby": errors[f.name] ? `rs-${f.name}-err` : undefined,
                                                onChange: (e)=>setField(f.name, e.target.value),
                                                onBlur: ()=>values[f.name] && setErrors((er)=>({
                                                            ...er,
                                                            [f.name]: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateResumeField"])(f.name, values[f.name])
                                                        }))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 188,
                                                columnNumber: 19
                                            }, this),
                                            errors[f.name] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rs-error",
                                                id: `rs-${f.name}-err`,
                                                role: "alert",
                                                children: errors[f.name]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 195,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, f.name, true, {
                                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                        lineNumber: 186,
                                        columnNumber: 17
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "rs-hp",
                                    type: "text",
                                    name: "website",
                                    tabIndex: -1,
                                    autoComplete: "off",
                                    "aria-hidden": "true",
                                    value: honeypot,
                                    onChange: (e)=>setHoneypot(e.target.value)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 198,
                                    columnNumber: 15
                                }, this),
                                formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "rs-banner",
                                    role: "alert",
                                    children: formError
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 199,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "rs-btn rs-btn--primary",
                                    "aria-disabled": busy === 'send',
                                    children: busy === 'send' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rs-spinner",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 201,
                                                columnNumber: 38
                                            }, this),
                                            " Sending…"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                        lineNumber: 201,
                                        columnNumber: 36
                                    }, this) : 'Verify Email & Download Resume'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "rs-privacy",
                                    children: [
                                        "Your name, email, company and basic access details (IP address, browser and device) are recorded for recruitment-related follow-up and kept for up to 12 months. See the",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/privacy",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            children: "Privacy Policy"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 206,
                                            columnNumber: 17
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 203,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, this)
                    ]
                }, "details", true, {
                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                    lineNumber: 169,
                    columnNumber: 11
                }, this),
                step === 'verify' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rs-panel",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rs-eyebrow",
                            children: "Step 2 of 3"
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 214,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "rs-title",
                            className: "rs-title",
                            tabIndex: -1,
                            ref: heading,
                            children: "Thank you! Please check your email."
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 215,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rs-text",
                            children: [
                                "We've sent a verification link and six-digit PIN to ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: "rs-email",
                                    children: values.email.trim()
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 216,
                                    columnNumber: 93
                                }, this),
                                "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rs-text rs-text--small",
                            children: "Check your Inbox, Spam or Junk folder. Once your email is verified, your résumé download will start automatically."
                        }, void 0, false, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 217,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "rs-form",
                            onSubmit: submitPin,
                            noValidate: true,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rs-field",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "rs-pin",
                                            children: "Six-digit PIN"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 220,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "rs-pin",
                                            className: "rs-pin",
                                            inputMode: "numeric",
                                            autoComplete: "one-time-code",
                                            pattern: "\\d{6}",
                                            maxLength: 6,
                                            placeholder: "000000",
                                            value: pin,
                                            "aria-invalid": pinError ? true : undefined,
                                            "aria-describedby": "rs-pin-msg",
                                            onChange: (e)=>{
                                                setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                                                if (pinError) setPinError('');
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 221,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "rs-timer",
                                            "aria-live": "off",
                                            children: expired ? 'This code has expired.' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    "Expires in ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                        children: clock(remaining)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                        lineNumber: 227,
                                                        columnNumber: 70
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 227,
                                                columnNumber: 57
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 226,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            id: "rs-pin-msg",
                                            children: [
                                                pinError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "rs-error",
                                                    role: "alert",
                                                    children: pinError
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                    lineNumber: 230,
                                                    columnNumber: 32
                                                }, this),
                                                notice && !pinError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "rs-ok",
                                                    role: "status",
                                                    children: notice
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                    lineNumber: 231,
                                                    columnNumber: 43
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 229,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 219,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "rs-btn rs-btn--primary",
                                    "aria-disabled": busy === 'verify' || expired,
                                    children: busy === 'verify' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rs-spinner",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                                lineNumber: 235,
                                                columnNumber: 40
                                            }, this),
                                            " Verifying…"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                        lineNumber: 235,
                                        columnNumber: 38
                                    }, this) : 'Verify & Download'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 234,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rs-links",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "rs-linkbtn",
                                            onClick: resend,
                                            "aria-disabled": busy === 'resend' || resendIn > 0,
                                            children: busy === 'resend' ? 'Sending…' : resendIn > 0 ? `Resend email in ${resendIn}s` : 'Resend verification email'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 238,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "rs-linkbtn",
                                            onClick: reset,
                                            children: "Change email address"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                            lineNumber: 241,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                                    lineNumber: 237,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                            lineNumber: 218,
                            columnNumber: 13
                        }, this)
                    ]
                }, "verify", true, {
                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                    lineNumber: 213,
                    columnNumber: 11
                }, this),
                step === 'done' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$VerifiedPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    headingRef: heading
                }, void 0, false, {
                    fileName: "[project]/src/components/resume/ResumeDialog.tsx",
                    lineNumber: 247,
                    columnNumber: 29
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/resume/ResumeDialog.tsx",
            lineNumber: 156,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/resume/ResumeDialog.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_s(ResumeDialog, "Vl9totGW3Qr0zkIaSygfyI7pFYM=");
_c = ResumeDialog;
var _c;
__turbopack_context__.k.register(_c, "ResumeDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/resume/VerifiedPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RESUME_DOWNLOAD_PATH",
    ()=>RESUME_DOWNLOAD_PATH,
    "default",
    ()=>VerifiedPanel,
    "startResumeDownload",
    ()=>startResumeDownload
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const RESUME_DOWNLOAD_PATH = '/api/resume/download';
function startResumeDownload() {
    try {
        const a = document.createElement('a');
        a.href = RESUME_DOWNLOAD_PATH;
        a.download = '';
        a.rel = 'noopener';
        a.hidden = true;
        document.body.appendChild(a);
        a.click();
        a.remove();
        return true;
    } catch  {
        return false;
    }
}
function VerifiedPanel({ headingRef }) {
    _s();
    const started = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [downloading, setDownloading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VerifiedPanel.useEffect": ()=>{
            if (started.current) return; // Strict Mode runs effects twice in development; download once.
            started.current = true;
            startResumeDownload();
            const t = setTimeout({
                "VerifiedPanel.useEffect.t": ()=>setDownloading(false)
            }["VerifiedPanel.useEffect.t"], 1800);
            return ({
                "VerifiedPanel.useEffect": ()=>clearTimeout(t)
            })["VerifiedPanel.useEffect"];
        }
    }["VerifiedPanel.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rs-panel rs-panel--done",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rs-badge",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M5 12.5l4.5 4.5L19 7.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                        lineNumber: 40,
                        columnNumber: 34
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "rs-title",
                tabIndex: -1,
                ref: headingRef,
                children: "Email Verified Successfully"
            }, void 0, false, {
                fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "rs-text",
                role: "status",
                children: downloading ? 'Your résumé download is starting…' : 'If the download did not start, use the button below.'
            }, void 0, false, {
                fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "rs-btn rs-btn--primary",
                href: RESUME_DOWNLOAD_PATH,
                download: true,
                children: "Download Resume"
            }, void 0, false, {
                fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "rs-note",
                children: "This download link works for 15 minutes in this browser."
            }, void 0, false, {
                fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/resume/VerifiedPanel.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(VerifiedPanel, "1uf/VqDINYyLgaZmBU9GlkaFMm4=");
_c = VerifiedPanel;
var _c;
__turbopack_context__.k.register(_c, "VerifiedPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/resume/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/ResumeButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$ResumeDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/ResumeDialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$resume$2f$VerifiedPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/resume/VerifiedPanel.tsx [app-client] (ecmascript)");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/rolex-clock/RolexClock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RolexClock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$useRealTimeClock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/rolex-clock/useRealTimeClock.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/rolex-clock/rolex-clock.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const ASSETS = '/images/rolex-submariner';
// Geometry of each hand layer as a percentage of the dial image; every hand rotates about the dial's pivot.
const hand = (left, top, width, height, originX, originY)=>({
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
        transformOrigin: `${originX}% ${originY}%`
    });
const HOUR = hand(45.8533, 27.193, 8.2137, 22.5678, 49.806, 99.223);
const MINUTE = hand(47.9266, 17.5439, 4.067, 32.2169, 49.608, 99.455);
const SECOND = hand(47.9266, 19.059, 4.067, 30.7018, 49.608, 99.429);
function RolexClock() {
    _s();
    const clock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$useRealTimeClock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRealTimeClock"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].figure} ${clock.ready ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ready : ''}`,
        "aria-label": clock.label,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].watch,
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].dial,
                        src: `${ASSETS}/dial.webp`,
                        alt: "",
                        width: 1000,
                        height: 1000,
                        loading: "lazy",
                        decoding: "async",
                        draggable: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].live} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].date}`,
                        viewBox: "0 0 1254 1254",
                        focusable: "false",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            ref: clock.dateRef,
                            x: "916",
                            y: "660",
                            textAnchor: "middle",
                            textLength: "112",
                            lengthAdjust: "spacingAndGlyphs"
                        }, void 0, false, {
                            fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].live} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hands}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].layer} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].shadowHour}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    ref: clock.hourRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hand,
                                    style: HOUR,
                                    src: `${ASSETS}/hour-hand.webp`,
                                    alt: "",
                                    loading: "lazy",
                                    decoding: "async",
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                    lineNumber: 31,
                                    columnNumber: 67
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].layer} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].shadowMinute}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    ref: clock.minuteRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hand,
                                    style: MINUTE,
                                    src: `${ASSETS}/minute-hand.webp`,
                                    alt: "",
                                    loading: "lazy",
                                    decoding: "async",
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                    lineNumber: 32,
                                    columnNumber: 69
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].layer} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].shadowSecond}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    ref: clock.secondRef,
                                    className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hand} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].second}`,
                                    style: SECOND,
                                    src: `${ASSETS}/second-hand.webp`,
                                    alt: "",
                                    loading: "lazy",
                                    decoding: "async",
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                    lineNumber: 33,
                                    columnNumber: 69
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].caption,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: [
                            clock.label,
                            ". Blue and gold dive-watch style analogue clock."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$rolex$2d$clock$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].month,
                        ref: clock.monthRef,
                        "aria-hidden": "true",
                        children: ' '
                    }, void 0, false, {
                        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/rolex-clock/RolexClock.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(RolexClock, "fHg8jDErO1TDs5WJrwq142G7yMM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rolex$2d$clock$2f$useRealTimeClock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRealTimeClock"]
    ];
});
_c = RolexClock;
var _c;
__turbopack_context__.k.register(_c, "RolexClock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/rolex-clock/rolex-clock.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "caption": "rolex-clock-module__Bs1ChW__caption",
  "date": "rolex-clock-module__Bs1ChW__date",
  "dial": "rolex-clock-module__Bs1ChW__dial",
  "figure": "rolex-clock-module__Bs1ChW__figure",
  "hand": "rolex-clock-module__Bs1ChW__hand",
  "layer": "rolex-clock-module__Bs1ChW__layer",
  "live": "rolex-clock-module__Bs1ChW__live",
  "month": "rolex-clock-module__Bs1ChW__month",
  "ready": "rolex-clock-module__Bs1ChW__ready",
  "second": "rolex-clock-module__Bs1ChW__second",
  "shadowHour": "rolex-clock-module__Bs1ChW__shadowHour",
  "shadowMinute": "rolex-clock-module__Bs1ChW__shadowMinute",
  "shadowSecond": "rolex-clock-module__Bs1ChW__shadowSecond",
  "watch": "rolex-clock-module__Bs1ChW__watch",
});
}),
"[project]/src/components/rolex-clock/useRealTimeClock.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateClockAngles",
    ()=>calculateClockAngles,
    "getLondonMonth",
    ()=>getLondonMonth,
    "getLondonTime",
    ()=>getLondonTime,
    "useRealTimeClock",
    ()=>useRealTimeClock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const TIME_ZONE = 'Europe/London';
// Created once; Intl resolves GMT/BST, month lengths and leap years, so no calendar rules live here.
const partsFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23'
});
const labelFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'short'
});
const monthFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    month: 'long'
});
function getLondonTime(now) {
    const parts = partsFormatter.formatToParts(now);
    const read = (type)=>Number(parts.find((p)=>p.type === type)?.value ?? 0);
    return {
        day: read('day'),
        hours: read('hour') % 24,
        minutes: read('minute'),
        seconds: read('second'),
        milliseconds: now.getMilliseconds()
    };
}
function getLondonMonth(now) {
    return monthFormatter.format(now);
}
function calculateClockAngles({ hours, minutes, seconds, milliseconds }) {
    return {
        second: (seconds + milliseconds / 1000) * 6,
        minute: (minutes + seconds / 60 + milliseconds / 60000) * 6,
        hour: (hours % 12 + minutes / 60 + seconds / 3600) * 30
    };
}
function useRealTimeClock() {
    _s();
    const hourRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const minuteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const secondRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const monthRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [label, setLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Current time in London');
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRealTimeClock.useEffect": ()=>{
            let timer = 0;
            let lastSecond = Number.NaN;
            let lastWrapped = 0;
            let secondTurns = 0;
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const render = {
                "useRealTimeClock.useEffect.render": ()=>{
                    const now = new Date();
                    const wholeSecond = Math.floor(now.getTime() / 1000);
                    const elapsed = wholeSecond - lastSecond;
                    lastSecond = wholeSecond;
                    const london = getLondonTime(now);
                    const angles = calculateClockAngles({
                        ...london,
                        milliseconds: 0
                    });
                    // Keep the second hand's angle increasing so it never spins backwards across 12.
                    if (angles.second < lastWrapped) secondTurns += 1;
                    lastWrapped = angles.second;
                    const secondAngle = angles.second + secondTurns * 360;
                    const second = secondRef.current;
                    if (second) {
                        // A long gap (tab was hidden) must jump, not sweep through the missed seconds.
                        const jump = reducedMotion || !(elapsed <= 2);
                        if (jump) second.style.transition = 'none';
                        second.style.transform = `rotate(${secondAngle}deg)`;
                        if (jump) {
                            void second.offsetWidth;
                            second.style.transition = '';
                        }
                    }
                    if (hourRef.current) hourRef.current.style.transform = `rotate(${angles.hour}deg)`;
                    if (minuteRef.current) minuteRef.current.style.transform = `rotate(${angles.minute}deg)`;
                    const day = String(london.day).padStart(2, '0');
                    if (dateRef.current && dateRef.current.textContent !== day) dateRef.current.textContent = day;
                    const month = getLondonMonth(now);
                    if (monthRef.current && monthRef.current.textContent !== month) monthRef.current.textContent = month;
                    setLabel(`Current time in London: ${labelFormatter.format(now)}`);
                    setReady(true);
                }
            }["useRealTimeClock.useEffect.render"];
            const schedule = {
                "useRealTimeClock.useEffect.schedule": ()=>{
                    // Tick on the real second boundary so the hands never drift from the clock.
                    timer = window.setTimeout({
                        "useRealTimeClock.useEffect.schedule": ()=>{
                            render();
                            schedule();
                        }
                    }["useRealTimeClock.useEffect.schedule"], 1000 - Date.now() % 1000 + 5);
                }
            }["useRealTimeClock.useEffect.schedule"];
            const onVisible = {
                "useRealTimeClock.useEffect.onVisible": ()=>{
                    if (document.visibilityState === 'visible') render();
                }
            }["useRealTimeClock.useEffect.onVisible"];
            render();
            schedule();
            document.addEventListener('visibilitychange', onVisible);
            return ({
                "useRealTimeClock.useEffect": ()=>{
                    window.clearTimeout(timer);
                    document.removeEventListener('visibilitychange', onVisible);
                }
            })["useRealTimeClock.useEffect"];
        }
    }["useRealTimeClock.useEffect"], []);
    return {
        hourRef,
        minuteRef,
        secondRef,
        dateRef,
        monthRef,
        label,
        ready
    };
}
_s(useRealTimeClock, "BupUNxkwKtofdIEZJD1HqFcwkBk=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/skills/CategoryLoop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategoryLoop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LogoLoop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/LogoLoop.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const item = (t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "core-tech__item",
        children: [
            t.icon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "core-tech__name",
                children: t.name
            }, void 0, false, {
                fileName: "[project]/src/components/skills/CategoryLoop.tsx",
                lineNumber: 15,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/skills/CategoryLoop.tsx",
        lineNumber: 13,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
function CategoryLoop({ items, label, direction }) {
    _s();
    const reduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].reducedMotion);
    if (reduced) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "core-tech__static",
            "aria-label": label,
            children: items.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: item(t)
                }, t.name, false, {
                    fileName: "[project]/src/components/skills/CategoryLoop.tsx",
                    lineNumber: 30,
                    columnNumber: 27
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/skills/CategoryLoop.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this);
    }
    const logos = items.map((t)=>({
            node: item(t),
            title: t.name
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$LogoLoop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        logos: logos,
        speed: 100,
        direction: direction,
        logoHeight: 26,
        gap: 0,
        pauseOnHover: true,
        ariaLabel: label,
        className: "core-tech__loop"
    }, void 0, false, {
        fileName: "[project]/src/components/skills/CategoryLoop.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(CategoryLoop, "I/Av59QNgb4PTmzIUkUHbH0Pdyk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"]
    ];
});
_c = CategoryLoop;
var _c;
__turbopack_context__.k.register(_c, "CategoryLoop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_1tbkvui529wlw._.js.map