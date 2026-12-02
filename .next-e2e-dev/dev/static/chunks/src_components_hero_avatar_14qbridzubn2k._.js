(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/hero/avatar/HeroAvatar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroAvatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/hooks/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-media-query.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/config/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/media.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useLipSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/hooks/useLipSync.ts [app-client] (ecmascript)");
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
const AvatarCanvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/hero/avatar/AvatarCanvas.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/components/hero/avatar/AvatarCanvas.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = AvatarCanvas;
function supportsWebGL() {
    try {
        const canvas = document.createElement('canvas');
        return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch  {
        return false;
    }
}
/**
 * Live 3D talking avatar for the hero (React Three Fiber). Progressive enhancement: it only takes
 * over once the model (`assets`) has loaded cleanly; until then, without WebGL, or if loading
 * fails, the portrait stays. Speech and pointer tracking are independent, so he keeps following
 * the visitor's cursor while he talks.
 */ const subscribeNever = ()=>()=>{};
function HeroAvatar({ assets, onActiveChange }) {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$media$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["media"].reducedMotion);
    const { lipSync, audioRef, speaking, audioEvents } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useLipSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLipSync"])(assets?.lipSync);
    // WebGL support is only known in the browser: false on the server and during hydration.
    const supported = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeNever, {
        "HeroAvatar.useSyncExternalStore[supported]": ()=>Boolean(assets) && supportsWebGL()
    }["HeroAvatar.useSyncExternalStore[supported]"], {
        "HeroAvatar.useSyncExternalStore[supported]": ()=>false
    }["HeroAvatar.useSyncExternalStore[supported]"]);
    // Set when this model failed to load; a new `assets` value gets a fresh attempt.
    const [failedAssets, setFailedAssets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const enabled = supported && failedAssets !== assets;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroAvatar.useEffect": ()=>{
            const stage = stageRef.current;
            if (!enabled || !stage) return;
            const io = new IntersectionObserver({
                "HeroAvatar.useEffect": ([entry])=>setVisible(entry.isIntersecting)
            }["HeroAvatar.useEffect"]);
            io.observe(stage);
            return ({
                "HeroAvatar.useEffect": ()=>io.disconnect()
            })["HeroAvatar.useEffect"];
        }
    }["HeroAvatar.useEffect"], [
        enabled
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroAvatar.useEffect": ()=>({
                "HeroAvatar.useEffect": ()=>onActiveChange(false)
            })["HeroAvatar.useEffect"]
    }["HeroAvatar.useEffect"], [
        onActiveChange
    ]);
    const onReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HeroAvatar.useCallback[onReady]": ()=>{
            setReady(true);
            onActiveChange(true);
        }
    }["HeroAvatar.useCallback[onReady]"], [
        onActiveChange
    ]);
    const onError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HeroAvatar.useCallback[onError]": (err)=>{
            console.warn('[HeroAvatar] keeping the portrait:', err);
            lipSync.stop();
            setFailedAssets(assets);
            setReady(false);
            onActiveChange(false);
        }
    }["HeroAvatar.useCallback[onError]"], [
        assets,
        lipSync,
        onActiveChange
    ]);
    const toggleIntro = ()=>speaking ? lipSync.stop() : lipSync.start();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: stageRef,
                className: `hero-person-frame hero-avatar-stage${ready ? ' is-ready' : ''}`,
                "aria-hidden": "true",
                children: enabled && assets && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AvatarCanvas, {
                    assets: assets,
                    lipSync: lipSync,
                    reducedMotion: reducedMotion,
                    visible: visible,
                    onReady: onReady,
                    onError: onError
                }, void 0, false, {
                    fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                    lineNumber: 71,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            enabled && assets?.voice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audioRef,
                src: assets.voice,
                preload: "auto",
                ...audioEvents
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                lineNumber: 75,
                columnNumber: 9
            }, this),
            ready && assets?.voice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "sound-toggle",
                        onClick: toggleIntro,
                        "aria-pressed": speaking,
                        children: speaking ? '■ Stop intro' : '▶ Play intro'
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sr-only",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INTRO_SCRIPT"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
                lineNumber: 78,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/avatar/HeroAvatar.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s(HeroAvatar, "o1V4JbbdKRclFJG8++5seaiwN6U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$media$2d$query$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMediaQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useLipSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLipSync"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c1 = HeroAvatar;
var _c, _c1;
__turbopack_context__.k.register(_c, "AvatarCanvas");
__turbopack_context__.k.register(_c1, "HeroAvatar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/HeroAvatar.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/hero/avatar/HeroAvatar.tsx [app-client] (ecmascript)"));
}),
"[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Exact spoken script. The voice track must say this verbatim; it is also the screen-reader transcript. */ __turbopack_context__.s([
    "ARKIT",
    ()=>ARKIT,
    "AVATAR_FILES",
    ()=>AVATAR_FILES,
    "BONES",
    ()=>BONES,
    "CLIPS",
    ()=>CLIPS,
    "DRACO_PATH",
    ()=>DRACO_PATH,
    "INTRO_SCRIPT",
    ()=>INTRO_SCRIPT,
    "LIMITS",
    ()=>LIMITS,
    "MORPH_ALIASES",
    ()=>MORPH_ALIASES,
    "RHUBARB_TO_ARKIT",
    ()=>RHUBARB_TO_ARKIT,
    "RHUBARB_TO_JAW",
    ()=>RHUBARB_TO_JAW,
    "RHUBARB_TO_VISEME",
    ()=>RHUBARB_TO_VISEME,
    "SPRINGS",
    ()=>SPRINGS,
    "VISEMES",
    ()=>VISEMES
]);
const INTRO_SCRIPT = 'Hi, I’m DOMINIC I’m a Software Engineer and FrontEnd Developer I build responsive web applications interactive websites, and AI-powered platform.';
const AVATAR_FILES = {
    model: '/avatar/dominic.glb',
    /** Extra clips for the same skeleton (Idle + Talking_*), if they aren't inside the model. */ animations: '/avatar/animations.glb',
    voice: '/avatar/intro.mp3',
    /** Rhubarb Lip Sync JSON for the voice track; without it the mouth follows audio energy. */ lipSync: '/avatar/intro.json'
};
const DRACO_PATH = '/draco/';
const CLIPS = {
    idle: /idle/i,
    talking: /talk/i
};
const BONES = {
    head: [
        'Head'
    ],
    neck: [
        'Neck'
    ],
    chest: [
        'Spine2',
        'UpperChest',
        'Chest'
    ],
    spine: [
        'Spine'
    ],
    eyeL: [
        'LeftEye',
        'Eye_L',
        'EyeLeft',
        'L_Eye'
    ],
    eyeR: [
        'RightEye',
        'Eye_R',
        'EyeRight',
        'R_Eye'
    ],
    armL: [
        'LeftArm',
        'UpperArm_L'
    ],
    foreArmL: [
        'LeftForeArm',
        'LowerArm_L',
        'ForeArm_L'
    ],
    handL: [
        'LeftHand',
        'Hand_L'
    ],
    armR: [
        'RightArm',
        'UpperArm_R'
    ],
    foreArmR: [
        'RightForeArm',
        'LowerArm_R',
        'ForeArm_R'
    ],
    handR: [
        'RightHand',
        'Hand_R'
    ]
};
const ARKIT = [
    'browDownLeft',
    'browDownRight',
    'browInnerUp',
    'browOuterUpLeft',
    'browOuterUpRight',
    'cheekPuff',
    'cheekSquintLeft',
    'cheekSquintRight',
    'eyeBlinkLeft',
    'eyeBlinkRight',
    'eyeLookDownLeft',
    'eyeLookDownRight',
    'eyeLookInLeft',
    'eyeLookInRight',
    'eyeLookOutLeft',
    'eyeLookOutRight',
    'eyeLookUpLeft',
    'eyeLookUpRight',
    'eyeSquintLeft',
    'eyeSquintRight',
    'eyeWideLeft',
    'eyeWideRight',
    'jawForward',
    'jawLeft',
    'jawOpen',
    'jawRight',
    'mouthClose',
    'mouthDimpleLeft',
    'mouthDimpleRight',
    'mouthFrownLeft',
    'mouthFrownRight',
    'mouthFunnel',
    'mouthLeft',
    'mouthLowerDownLeft',
    'mouthLowerDownRight',
    'mouthPressLeft',
    'mouthPressRight',
    'mouthPucker',
    'mouthRight',
    'mouthRollLower',
    'mouthRollUpper',
    'mouthShrugLower',
    'mouthShrugUpper',
    'mouthSmileLeft',
    'mouthSmileRight',
    'mouthStretchLeft',
    'mouthStretchRight',
    'mouthUpperUpLeft',
    'mouthUpperUpRight',
    'noseSneerLeft',
    'noseSneerRight',
    'tongueOut'
];
const VISEMES = [
    'viseme_sil',
    'viseme_PP',
    'viseme_FF',
    'viseme_TH',
    'viseme_DD',
    'viseme_kk',
    'viseme_CH',
    'viseme_SS',
    'viseme_nn',
    'viseme_RR',
    'viseme_aa',
    'viseme_E',
    'viseme_I',
    'viseme_O',
    'viseme_U'
];
const MORPH_ALIASES = {
    eyeBlinkLeft: [
        'Blink_Left',
        'BlinkLeft',
        'EyeClosedLeft',
        'eyesClosedLeft',
        'Eye_Close_L'
    ],
    eyeBlinkRight: [
        'Blink_Right',
        'BlinkRight',
        'EyeClosedRight',
        'eyesClosedRight',
        'Eye_Close_R'
    ],
    jawOpen: [
        'MouthOpen',
        'Mouth_Open'
    ]
};
const deg = (d)=>d * Math.PI / 180;
const LIMITS = {
    eyeYaw: deg(12),
    eyePitch: deg(8),
    headYaw: deg(7),
    headPitch: deg(4),
    neckYaw: deg(3),
    neckPitch: deg(2),
    /** Eye angle at which eyeLook* morphs reach 1 (roughly ARKit's full look). */ eyeMorphFull: deg(20)
};
const SPRINGS = {
    eyes: 18,
    head: 6,
    neck: 3,
    mouth: 28,
    face: 6
};
const RHUBARB_TO_VISEME = {
    A: 'viseme_PP',
    B: 'viseme_kk',
    C: 'viseme_I',
    D: 'viseme_aa',
    E: 'viseme_O',
    F: 'viseme_U',
    G: 'viseme_FF',
    H: 'viseme_TH',
    X: 'viseme_sil'
};
const RHUBARB_TO_ARKIT = {
    // Closed lips: P, B, M
    A: {
        mouthClose: 0.45,
        mouthPressLeft: 0.35,
        mouthPressRight: 0.35
    },
    // Slightly open, teeth together: K, S, T, EE
    B: {
        jawOpen: 0.1,
        mouthStretchLeft: 0.3,
        mouthStretchRight: 0.3,
        mouthUpperUpLeft: 0.15,
        mouthUpperUpRight: 0.15,
        mouthLowerDownLeft: 0.2,
        mouthLowerDownRight: 0.2
    },
    // Open: EH, AE
    C: {
        jawOpen: 0.3,
        mouthLowerDownLeft: 0.3,
        mouthLowerDownRight: 0.3,
        mouthUpperUpLeft: 0.12,
        mouthUpperUpRight: 0.12,
        mouthStretchLeft: 0.15,
        mouthStretchRight: 0.15
    },
    // Wide open: AA
    D: {
        jawOpen: 0.58,
        mouthLowerDownLeft: 0.35,
        mouthLowerDownRight: 0.35,
        mouthUpperUpLeft: 0.2,
        mouthUpperUpRight: 0.2
    },
    // Slightly rounded: AO, ER
    E: {
        jawOpen: 0.28,
        mouthFunnel: 0.45,
        mouthPucker: 0.15
    },
    // Puckered: UW, OW, W
    F: {
        jawOpen: 0.12,
        mouthPucker: 0.7,
        mouthFunnel: 0.3
    },
    // Lower lip under upper teeth: F, V
    G: {
        jawOpen: 0.06,
        mouthRollLower: 0.55,
        mouthUpperUpLeft: 0.18,
        mouthUpperUpRight: 0.18
    },
    // Tongue up: L
    H: {
        jawOpen: 0.25,
        mouthLowerDownLeft: 0.2,
        mouthLowerDownRight: 0.2,
        tongueOut: 0.08
    },
    X: {}
};
const RHUBARB_TO_JAW = {
    A: 0,
    B: 0.12,
    C: 0.28,
    D: 0.55,
    E: 0.38,
    F: 0.2,
    G: 0.1,
    H: 0.25,
    X: 0
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/hooks/useLipSync.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLipSync",
    ()=>useLipSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
async function loadCues(url) {
    if (!url) return null;
    try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        return data.mouthCues ?? null;
    } catch  {
        return null;
    }
}
function useLipSync(cuesUrl) {
    _s();
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /** For the button only; the render loop reads the audio element directly. */ const [speaking, setSpeaking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [lipSync] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useLipSync.useState": ()=>{
            let cues = null;
            let cueIndex = 0;
            let audioCtx;
            let analyser;
            const samples = new Float32Array(1024);
            const energy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])();
            const mouth = new Map();
            const face = {
                smile: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])(),
                brow: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])()
            };
            const isSpeaking = {
                "useLipSync.useState.isSpeaking": ()=>{
                    const a = audioRef.current;
                    return !!a && !a.paused && !a.ended;
                }
            }["useLipSync.useState.isSpeaking"];
            /** Current Rhubarb mouth shape, or null between cues / without timing data. */ const currentShape = {
                "useLipSync.useState.currentShape": ()=>{
                    if (!isSpeaking() || !cues?.length) return null;
                    const t = audioRef.current.currentTime;
                    while(cueIndex < cues.length - 1 && cues[cueIndex].end <= t)cueIndex++;
                    while(cueIndex > 0 && cues[cueIndex].start > t)cueIndex--;
                    const cue = cues[cueIndex];
                    return cue.start <= t && t < cue.end ? cue.value : null;
                }
            }["useLipSync.useState.currentShape"];
            return {
                setCues (next) {
                    cues = next;
                    cueIndex = 0;
                },
                get speaking () {
                    return isSpeaking();
                },
                /** Must be called from the click that starts playback. */ start () {
                    const audio = audioRef.current;
                    if (!audio) return;
                    try {
                        if (!audioCtx) {
                            audioCtx = new AudioContext();
                            const source = audioCtx.createMediaElementSource(audio);
                            analyser = audioCtx.createAnalyser();
                            analyser.fftSize = samples.length;
                            source.connect(analyser).connect(audioCtx.destination);
                        }
                        void audioCtx.resume();
                    } catch  {
                        analyser = undefined; // cue-driven lip sync still works without analysis
                    }
                    audio.currentTime = 0;
                    cueIndex = 0;
                    void audio.play();
                },
                stop () {
                    audioRef.current?.pause();
                },
                /** Smoothed loudness 0…1; also drives nods and gestures. */ updateEnergy (dt) {
                    let level = 0;
                    if (isSpeaking()) {
                        if (analyser) {
                            analyser.getFloatTimeDomainData(samples);
                            let sum = 0;
                            for (const s of samples)sum += s * s;
                            level = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(Math.sqrt(sum / samples.length) * 6, 0, 1);
                        } else {
                            level = 0.35;
                        }
                    }
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(energy, level, 14, dt);
                    return energy.x;
                },
                /** Mouth shapes plus a light expression layer (smile, brows). */ update ({ dt, time, caps, morphs, reducedMotion: calm, speaking: talking, energy: e0 }) {
                    const mode = caps.lipSync;
                    const e = talking ? e0 : 0;
                    if (mode) {
                        const shape = currentShape();
                        const targets = {};
                        const wave = {
                            "useLipSync.useState.wave": (speed, phase = 0)=>0.5 + 0.5 * Math.sin(time * speed + phase)
                        }["useLipSync.useState.wave"];
                        if (mode === 'visemes') {
                            for (const v of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISEMES"])targets[v] = 0;
                            if (shape) targets[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RHUBARB_TO_VISEME"][shape] ?? 'viseme_sil'] = 0.85;
                            else if (!cues?.length) {
                                // No timeline: blend open/rounded/wide by loudness so it never loops visibly.
                                targets.viseme_aa = e * 0.7;
                                targets.viseme_O = e * 0.3 * wave(7.3);
                                targets.viseme_E = e * 0.25 * wave(5.1, 1);
                            }
                        } else if (mode === 'arkit') {
                            for (const combo of Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RHUBARB_TO_ARKIT"]))for (const k of Object.keys(combo))targets[k] = 0;
                            const blend = {
                                "useLipSync.useState.blend": (s, w)=>{
                                    for (const [k, v] of Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RHUBARB_TO_ARKIT"][s] ?? {}))targets[k] += (v ?? 0) * w;
                                }
                            }["useLipSync.useState.blend"];
                            if (shape) blend(shape, 1);
                            else if (talking && !cues?.length) {
                                blend('C', e * 0.9);
                                blend('E', e * 0.5 * wave(7.3));
                                blend('D', e * 0.4 * wave(5.1, 1));
                            }
                        } else {
                            targets.jawOpen = shape ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RHUBARB_TO_JAW"][shape] ?? 0 : e * 0.5;
                        }
                        for (const [name, target] of Object.entries(targets)){
                            const s = mouth.get(name) ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])();
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(s, target, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].mouth, dt);
                            mouth.set(name, s);
                            morphs.add(name, Math.max(0, s.x));
                        }
                    }
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(face.smile, talking ? 0.08 : 0.15, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].face, dt);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(face.brow, calm ? 0 : 0.04 + Math.max(0, e - 0.35) * 0.5, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].face, dt);
                    for (const side of [
                        'Left',
                        'Right'
                    ]){
                        morphs.add(`mouthSmile${side}`, face.smile.x);
                        morphs.add(`cheekSquint${side}`, face.smile.x * 0.4);
                        morphs.add(`browOuterUp${side}`, face.brow.x * 0.6);
                    }
                    morphs.add('browInnerUp', face.brow.x);
                },
                dispose () {
                    audioRef.current?.pause();
                    void audioCtx?.close();
                    audioCtx = undefined;
                    analyser = undefined;
                }
            };
        }
    }["useLipSync.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLipSync.useEffect": ()=>{
            let cancelled = false;
            void loadCues(cuesUrl).then({
                "useLipSync.useEffect": (cues)=>{
                    if (!cancelled) lipSync.setCues(cues);
                }
            }["useLipSync.useEffect"]);
            return ({
                "useLipSync.useEffect": ()=>{
                    cancelled = true;
                }
            })["useLipSync.useEffect"];
        }
    }["useLipSync.useEffect"], [
        cuesUrl,
        lipSync
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLipSync.useEffect": ()=>({
                "useLipSync.useEffect": ()=>lipSync.dispose()
            })["useLipSync.useEffect"]
    }["useLipSync.useEffect"], [
        lipSync
    ]);
    return {
        lipSync,
        audioRef,
        speaking,
        audioEvents: {
            onPlay: ()=>setSpeaking(true),
            onPause: ()=>setSpeaking(false),
            onEnded: ()=>setSpeaking(false)
        }
    };
}
_s(useLipSync, "sCJ4C5Va4EEVPjwIAZfwlKLSOBw=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MorphMixer",
    ()=>MorphMixer,
    "clamp",
    ()=>clamp,
    "follow",
    ()=>follow,
    "rand",
    ()=>rand,
    "rotateWorld",
    ()=>rotateWorld,
    "spring",
    ()=>spring,
    "turn",
    ()=>turn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const spring = ()=>({
        x: 0,
        v: 0
    });
function follow(s, target, omega, dt) {
    const x = s.x - target;
    const exp = Math.exp(-omega * dt);
    const tmp = (s.v + omega * x) * dt;
    s.v = (s.v - omega * tmp) * exp;
    s.x = target + (x + tmp) * exp;
}
const clamp = (v, min, max)=>Math.min(max, Math.max(min, v));
const rand = (min, max)=>min + Math.random() * (max - min);
const wq = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]();
const pq = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]();
const dq = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]();
const euler = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Euler"]();
function rotateWorld(bone, delta) {
    if (!bone.parent) return;
    bone.getWorldQuaternion(wq);
    bone.parent.getWorldQuaternion(pq);
    bone.quaternion.copy(pq.invert().multiply(dq.copy(delta).multiply(wq)));
    bone.updateMatrixWorld(true);
}
function turn(bone, yaw, pitch) {
    if (bone) rotateWorld(bone, dq.setFromEuler(euler.set(-pitch, yaw, 0, 'YXZ')));
}
class MorphMixer {
    caps;
    out;
    constructor(caps){
        this.caps = caps;
        this.out = new Map();
    }
    add(name, value) {
        if (this.caps.morphs.has(name)) this.out.set(name, (this.out.get(name) ?? 0) + value);
    }
    write() {
        for (const [name, value] of this.out){
            for (const { mesh, index } of this.caps.morphs.get(name))mesh.morphTargetInfluences[index] = clamp(value, 0, 1);
        }
        this.out.clear();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_hero_avatar_14qbridzubn2k._.js.map