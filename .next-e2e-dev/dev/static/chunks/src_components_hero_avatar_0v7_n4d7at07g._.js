(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/hero/avatar/AvatarCanvas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AvatarCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$AvatarScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/AvatarScene.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
class AvatarErrorBoundary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"] {
    state = {
        failed: false
    };
    static getDerivedStateFromError() {
        return {
            failed: true
        };
    }
    componentDidCatch(error) {
        this.props.onError(error);
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}
function AvatarCanvas({ assets, lipSync, reducedMotion, visible, onReady, onError }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
        frameloop: visible ? 'always' : 'never',
        dpr: [
            1,
            1.75
        ],
        camera: {
            fov: 16,
            near: 0.1,
            far: 100
        },
        gl: {
            alpha: true,
            antialias: true,
            powerPreference: 'low-power'
        },
        onCreated: ({ gl })=>{
            gl.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"];
            gl.toneMappingExposure = 1.05;
            gl.domElement.setAttribute('aria-hidden', 'true');
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hemisphereLight", {
                args: [
                    0xffffff,
                    0xd9d2c3,
                    1.6
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    1.5,
                    3,
                    4
                ],
                intensity: 2.2
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    -2,
                    1,
                    2
                ],
                intensity: 0.6
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AvatarErrorBoundary, {
                onError: onError,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                    fallback: null,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$AvatarScene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        assets: assets,
                        lipSync: lipSync,
                        reducedMotion: reducedMotion,
                        onReady: onReady
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/avatar/AvatarCanvas.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_c = AvatarCanvas;
var _c;
__turbopack_context__.k.register(_c, "AvatarCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/AvatarCanvas.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/hero/avatar/AvatarCanvas.tsx [app-client] (ecmascript)"));
}),
"[project]/src/components/hero/avatar/AvatarScene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AvatarScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-9ce18a08.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-9ce18a08.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/drei/core/Gltf.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$SkeletonUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/utils/SkeletonUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/capabilities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useAvatarAnimations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/hooks/useAvatarAnimations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useBlink$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/hooks/useBlink.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useGaze$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/hooks/useGaze.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$usePointerTracking$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/hooks/usePointerTracking.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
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
;
;
/** Loads the GLB(s), keeps only animation tracks for nodes the model has, and inspects its rig. */ function useAvatarModel(assets) {
    _s();
    const urls = assets.animations ? [
        assets.model,
        assets.animations
    ] : [
        assets.model
    ];
    const [model, extra] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"])(urls, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DRACO_PATH"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAvatarModel.useMemo": ()=>{
            // A private copy, so remounts (and HMR) start from the untouched bind pose.
            const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$utils$2f$SkeletonUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clone"])(model.scene);
            const nodes = new Set();
            root.traverse({
                "useAvatarModel.useMemo": (o)=>{
                    nodes.add(o.name);
                    if (o.isMesh) o.frustumCulled = false; // skinned bounds don't follow the animated pose
                }
            }["useAvatarModel.useMemo"]);
            // Drop tracks for nodes this model doesn't have (e.g. finger tips), which three would warn about.
            const clips = [
                ...model.animations,
                ...extra?.animations ?? []
            ].map({
                "useAvatarModel.useMemo.clips": (clip)=>{
                    const tracks = clip.tracks.filter({
                        "useAvatarModel.useMemo.clips.tracks": (t)=>nodes.has(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PropertyBinding"].parseTrackName(t.name).nodeName)
                    }["useAvatarModel.useMemo.clips.tracks"]);
                    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimationClip"](clip.name, clip.duration, tracks);
                }
            }["useAvatarModel.useMemo.clips"]);
            const caps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inspectAvatar"])(root, clips);
            if ("TURBOPACK compile-time truthy", 1) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$capabilities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reportCapabilities"])(caps);
            // Thrown into AvatarCanvas's error boundary, which keeps the portrait.
            if (!caps.bones.head) throw new Error('Avatar is missing a Head bone');
            return {
                root,
                caps
            };
        }
    }["useAvatarModel.useMemo"], [
        model,
        extra
    ]);
}
_s(useAvatarModel, "m68zcDqTSr+nZUkAbYLxXksN/2s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Gltf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGLTF"]
    ];
});
/** Frames the full body like `object-fit: contain; object-position: bottom`. */ function useFullBodyFraming(root) {
    _s1();
    const camera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "useFullBodyFraming.useThree[camera]": (s)=>s.camera
    }["useFullBodyFraming.useThree[camera]"]);
    const size = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])({
        "useFullBodyFraming.useThree[size]": (s)=>s.size
    }["useFullBodyFraming.useThree[size]"]);
    const bounds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFullBodyFraming.useMemo[bounds]": ()=>{
            root.updateMatrixWorld(true);
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]().setFromObject(root, true);
        }
    }["useFullBodyFraming.useMemo[bounds]"], [
        root
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "useFullBodyFraming.useLayoutEffect": ()=>{
            if (!size.width || !size.height) return;
            const aspect = size.width / size.height;
            const dims = bounds.getSize(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
            const tan = Math.tan(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].degToRad(camera.fov / 2));
            const dist = Math.max(dims.y * 1.04 / 2 / tan, dims.x * 1.04 / 2 / (tan * aspect));
            const center = bounds.getCenter(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
            const y = bounds.min.y - dims.y * 0.01 + dist * tan; // feet on the bottom edge
            camera.position.set(center.x, y, bounds.max.z + dist);
            camera.lookAt(center.x, y, center.z);
            camera.updateProjectionMatrix();
        }
    }["useFullBodyFraming.useLayoutEffect"], [
        camera,
        bounds,
        size
    ]);
}
_s1(useFullBodyFraming, "ms8PYW8RKeajMMdcTspDh3QNyZs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"]
    ];
});
function AvatarScene({ assets, lipSync, reducedMotion, onReady }) {
    _s2();
    const { root, caps } = useAvatarModel(assets);
    useFullBodyFraming(root);
    // Under reduced motion the pointer isn't followed: the avatar stays in a calm neutral pose.
    const pointer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$usePointerTracking$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePointerTracking"])(!reducedMotion);
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useAvatarAnimations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAvatarAnimations"])(root, caps);
    const gaze = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useGaze$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGaze"])(pointer);
    const blink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useBlink$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlink"])();
    const morphs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AvatarScene.useMemo[morphs]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MorphMixer"](caps)
    }["AvatarScene.useMemo[morphs]"], [
        caps
    ]);
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        dt: 0,
        time: 0,
        caps,
        morphs,
        reducedMotion,
        speaking: false,
        energy: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AvatarScene.useEffect": ()=>{
            ctx.current.caps = caps;
            ctx.current.morphs = morphs;
            ctx.current.reducedMotion = reducedMotion;
        }
    }["AvatarScene.useEffect"], [
        caps,
        morphs,
        reducedMotion
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(onReady, [
        onReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "AvatarScene.useFrame": (_, delta)=>{
            const c = ctx.current;
            // Capped so a slow frame or a resumed tab never jumps the springs.
            c.dt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(delta, 0, 1 / 20);
            c.time += c.dt;
            c.speaking = lipSync.speaking;
            c.energy = lipSync.updateEnergy(c.dt);
            body.update(c); //           1. clips or procedural body (resets to rest pose first)
            gaze.update(c); //           2. head + neck + eyes
            blink.update(c, gaze.eyePitch); // 3. eyelids
            lipSync.update(c); //        4. visemes + expression
            morphs.write();
        }
    }["AvatarScene.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
        object: root
    }, void 0, false, {
        fileName: "[project]/src/components/hero/avatar/AvatarScene.tsx",
        lineNumber: 109,
        columnNumber: 10
    }, this);
}
_s2(AvatarScene, "KT+e4Noawa5IPYdHORmBc7or83I=", false, function() {
    return [
        useAvatarModel,
        useFullBodyFraming,
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$usePointerTracking$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePointerTracking"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useAvatarAnimations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAvatarAnimations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useGaze$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGaze"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$hooks$2f$useBlink$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlink"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$9ce18a08$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = AvatarScene;
var _c;
__turbopack_context__.k.register(_c, "AvatarScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/capabilities.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "inspectAvatar",
    ()=>inspectAvatar,
    "normalise",
    ()=>normalise,
    "reportCapabilities",
    ()=>reportCapabilities
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
;
const normalise = (name)=>name.toLowerCase().replace(/^mixamorig[:_]?/, '').replace(/[^a-z0-9]/g, '');
const EYE_LOOK = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARKIT"].filter(_c = (n)=>n.startsWith('eyeLook'));
_c1 = EYE_LOOK;
const ARKIT_MOUTH = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARKIT"].filter(_c2 = (n)=>n.startsWith('mouth') && n !== 'mouthClose');
_c3 = ARKIT_MOUTH;
/** Name variants a canonical morph may appear under. */ function candidates(canonical) {
    const base = normalise(canonical);
    const list = [
        base,
        base.replace(/left$/, 'l'),
        base.replace(/right$/, 'r'),
        ...(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MORPH_ALIASES"][canonical] ?? []).map(normalise)
    ];
    return [
        ...new Set(list)
    ];
}
function inspectAvatar(root, clips) {
    const bonesByName = new Map();
    const morphsByName = new Map();
    root.traverse((o)=>{
        if (o.isBone) bonesByName.set(normalise(o.name), o);
        const mesh = o;
        if (mesh.isMesh && mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
            for (const [name, index] of Object.entries(mesh.morphTargetDictionary)){
                const key = normalise(name);
                morphsByName.set(key, [
                    ...morphsByName.get(key) ?? [],
                    {
                        mesh,
                        index
                    }
                ]);
            }
        }
    });
    const bones = {};
    for (const [role, names] of Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BONES"])){
        const found = names.map(normalise).map((n)=>bonesByName.get(n)).find(Boolean);
        if (found) bones[role] = found;
    }
    const morphs = new Map();
    for (const canonical of [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARKIT"],
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISEMES"]
    ]){
        const found = candidates(canonical).map((n)=>morphsByName.get(n)).find(Boolean);
        if (found) morphs.set(canonical, found);
    }
    const has = (n)=>morphs.has(n);
    const eyes = bones.eyeL && bones.eyeR ? 'bones' : EYE_LOOK.every(has) ? 'morphs' : null;
    const blink = has('eyeBlinkLeft') && has('eyeBlinkRight');
    const lipSync = has('viseme_aa') && has('viseme_PP') && has('viseme_O') ? 'visemes' : has('jawOpen') && ARKIT_MOUTH.filter(has).length >= 3 ? 'arkit' : has('jawOpen') ? 'jaw' : null;
    return {
        bones,
        morphs,
        eyes,
        blink,
        lipSync,
        idleClip: clips.find((c)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CLIPS"].idle.test(c.name)),
        talkingClips: clips.filter((c)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CLIPS"].talking.test(c.name))
    };
}
function reportCapabilities(caps) {
    const tick = (ok, label = '')=>ok ? `✓ ${label}`.trim() : '✗ missing';
    const b = caps.bones;
    const visemes = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISEMES"].filter((n)=>caps.morphs.has(n)).length;
    const arkit = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARKIT"].filter((n)=>caps.morphs.has(n)).length;
    console.info([
        'Dominic avatar capabilities',
        '',
        `Head bone:       ${tick(b.head, b.head?.name)}`,
        `Neck bone:       ${tick(b.neck, b.neck?.name)}`,
        `Left eye:        ${caps.eyes === 'morphs' ? '✓ eyeLook* morphs' : tick(b.eyeL, b.eyeL?.name)}`,
        `Right eye:       ${caps.eyes === 'morphs' ? '✓ eyeLook* morphs' : tick(b.eyeR, b.eyeR?.name)}`,
        '',
        `Blink left:      ${tick(caps.morphs.has('eyeBlinkLeft'), 'eyeBlinkLeft')}`,
        `Blink right:     ${tick(caps.morphs.has('eyeBlinkRight'), 'eyeBlinkRight')}`,
        '',
        `Visemes:         ${visemes}/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISEMES"].length}`,
        `ARKit shapes:    ${arkit}/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARKIT"].length}`,
        `Lip sync:        ${caps.lipSync ?? '✗ none'}`,
        '',
        `Idle animation:  ${caps.idleClip ? `✓ ${caps.idleClip.name}` : '✗ (procedural pose)'}`,
        `Talking:         ${caps.talkingClips.length ? `✓ ${caps.talkingClips.length} clip(s)` : '✗ (procedural gestures)'}`
    ].join('\n'));
    const missing = [];
    if (!caps.eyes) missing.push('Missing LeftEye / RightEye bones and eyeLook* morph targets (eye tracking disabled)');
    if (!caps.blink) missing.push('Missing eyeBlinkLeft / eyeBlinkRight (blinking disabled)');
    if (!caps.lipSync) missing.push('No viseme or mouth morph targets detected (lip sync disabled)');
    else if (caps.lipSync === 'jaw') missing.push('Only jawOpen found: lip sync limited to jaw movement');
    if (!b.neck) missing.push('Missing Neck bone (head tracking uses the head only)');
    if (missing.length) console.warn(`Avatar facial rig incomplete:\n- ${missing.join('\n- ')}`);
}
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "EYE_LOOK$ARKIT.filter");
__turbopack_context__.k.register(_c1, "EYE_LOOK");
__turbopack_context__.k.register(_c2, "ARKIT_MOUTH$ARKIT.filter");
__turbopack_context__.k.register(_c3, "ARKIT_MOUTH");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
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
"[project]/src/components/hero/avatar/hooks/useAvatarAnimations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAvatarAnimations",
    ()=>useAvatarAnimations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const AXIS_X = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1, 0, 0);
const AXIS_Z = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 1);
const q = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]();
/** Lowers the arms from a T/A bind pose into a relaxed stance, whatever the bone axes are. */ function relaxArms(caps, rest) {
    const b = caps.bones;
    const aim = (bone, child, dir)=>{
        bone.parent?.updateWorldMatrix(true, true);
        const from = child.getWorldPosition(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()).sub(bone.getWorldPosition(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]())).normalize();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rotateWorld"])(bone, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]().setFromUnitVectors(from, dir.normalize()));
    };
    const arms = [];
    for (const [side, upper, fore, hand] of [
        [
            1,
            b.armL,
            b.foreArmL,
            b.handL
        ],
        [
            -1,
            b.armR,
            b.foreArmR,
            b.handR
        ]
    ]){
        if (!upper || !fore || !hand) continue;
        aim(upper, fore, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.2 * side, -1, 0.05));
        aim(fore, hand, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.06 * side, -1, 0.28));
        rest.set(upper, upper.quaternion.clone());
        rest.set(fore, fore.quaternion.clone());
        arms.push({
            side,
            upper,
            fore,
            raise: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])(),
            target: 0,
            next: 0
        });
    }
    if (b.spine) rest.set(b.spine, b.spine.quaternion.clone());
    return arms;
}
function useAvatarAnimations(root, caps) {
    _s();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAvatarAnimations.useMemo[body]": ()=>{
            const rest = new Map();
            for (const role of [
                'chest',
                'neck',
                'head',
                'eyeL',
                'eyeR'
            ]){
                const bone = caps.bones[role];
                if (bone) rest.set(bone, bone.quaternion.clone());
            }
            let mixer;
            let idle;
            let current;
            let talking = [];
            let arms = null;
            let actionTime = 0;
            root.updateMatrixWorld(true);
            if (caps.idleClip) {
                mixer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimationMixer"](root);
                idle = current = mixer.clipAction(caps.idleClip).play();
                talking = caps.talkingClips.map({
                    "useAvatarAnimations.useMemo[body]": (c)=>mixer.clipAction(c)
                }["useAvatarAnimations.useMemo[body]"]);
                mixer.update(0);
            } else {
                arms = relaxArms(caps, rest);
            }
            root.updateMatrixWorld(true);
            return {
                update ({ dt, time, reducedMotion: calm, speaking, energy }) {
                    for (const [bone, rq] of rest)bone.quaternion.copy(rq);
                    if (mixer && idle && current) {
                        actionTime += dt;
                        if (speaking && talking.length) {
                            if (current === idle || actionTime > current.getClip().duration * 1.6) {
                                const options = talking.filter({
                                    "useAvatarAnimations.useMemo[body].options": (a)=>a !== current
                                }["useAvatarAnimations.useMemo[body].options"]);
                                const next = options[Math.floor(Math.random() * options.length)] ?? talking[0];
                                if (next !== current) {
                                    next.reset().setEffectiveWeight(1).play();
                                    current.crossFadeTo(next, 0.6, true);
                                    current = next;
                                }
                                actionTime = 0;
                            }
                        } else if (current !== idle) {
                            idle.reset().setEffectiveWeight(1).play();
                            current.crossFadeTo(idle, 0.8, true);
                            current = idle;
                            actionTime = 0;
                        }
                        mixer.update(dt);
                        root.updateMatrixWorld(true);
                        return;
                    }
                    root.updateMatrixWorld(true);
                    if (!arms) return;
                    const spine = caps.bones.spine;
                    if (spine && !calm) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rotateWorld"])(spine, q.setFromAxisAngle(AXIS_Z, Math.sin(time * 0.37) * 0.012));
                    const gesturing = speaking && !calm;
                    for (const arm of arms){
                        if (gesturing && time > arm.next) {
                            // Beats follow loud stretches of speech; each arm on its own random rhythm.
                            arm.target = energy > 0.18 && Math.random() < 0.7 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(0.35, 1) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(0, 0.2);
                            arm.next = time + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(0.7, 1.9);
                        } else if (!gesturing) {
                            arm.target = 0;
                        }
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(arm.raise, arm.target, 3.5, dt);
                        const breathe = calm ? 0 : Math.sin(time * Math.PI * 2 / 4.2 + (arm.side > 0 ? 0 : 0.6)) * 0.008;
                        // Negative rotation about +X swings a hanging limb forward (towards the camera).
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rotateWorld"])(arm.upper, q.setFromAxisAngle(AXIS_X, -arm.raise.x * 0.18 - breathe));
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rotateWorld"])(arm.fore, q.setFromAxisAngle(AXIS_X, -arm.raise.x * 0.75));
                    }
                },
                dispose () {
                    mixer?.stopAllAction();
                }
            };
        }
    }["useAvatarAnimations.useMemo[body]"], [
        root,
        caps
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAvatarAnimations.useEffect": ()=>({
                "useAvatarAnimations.useEffect": ()=>body.dispose()
            })["useAvatarAnimations.useEffect"]
    }["useAvatarAnimations.useEffect"], [
        body
    ]);
    return body;
}
_s(useAvatarAnimations, "/PyTHhtRYDIZJ0RCxsDr1h+9XSI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/hooks/useBlink.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useBlink",
    ()=>useBlink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
/** Eyelid closure over one blink: ~70 ms down, ~130 ms up. */ const lid = (s)=>s < 0 ? 0 : s < 0.07 ? s / 0.07 : s < 0.2 ? 1 - (s - 0.07) / 0.13 : 0;
function useBlink() {
    _s();
    const [blink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useBlink.useState": ()=>{
            const state = {
                start: -1,
                next: 1.5,
                double: false
            };
            return {
                update ({ time, caps, morphs }, eyePitch) {
                    if (!caps.blink) return;
                    if (time > state.next) {
                        state.start = time;
                        state.double = Math.random() < 0.15;
                        state.next = time + (Math.random() < 0.1 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(6, 9) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(2, 6));
                    }
                    const since = time - state.start;
                    const closed = Math.max(lid(since), state.double ? lid(since - 0.26) : 0);
                    const droop = Math.max(0, -eyePitch / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].eyePitch) * 0.2;
                    morphs.add('eyeBlinkLeft', closed + droop);
                    morphs.add('eyeBlinkRight', closed + droop);
                }
            };
        }
    }["useBlink.useState"]);
    return blink;
}
_s(useBlink, "IytKUl/jmwiXKugzCzYB9a6mCFw=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/hooks/useGaze.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGaze",
    ()=>useGaze
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const axis2 = ()=>({
        x: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])(),
        y: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["spring"])()
    });
function useGaze(pointer) {
    _s();
    const [gaze] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useGaze.useState": ()=>{
            const eyes = axis2();
            const head = axis2();
            const neck = axis2();
            const saccade = {
                x: 0,
                y: 0,
                next: 0
            };
            return {
                /** Current eye pitch (radians); the blink system uses it to drop the lids when looking down. */ get eyePitch () {
                    return eyes.y.x;
                },
                update ({ dt, time, caps, morphs, reducedMotion: calm, energy }) {
                    const px = pointer.current?.x ?? 0;
                    const py = pointer.current?.y ?? 0;
                    // Head + neck
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(head.x, px * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].headYaw, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].head, dt);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(head.y, py * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].headPitch, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].head, dt);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(neck.x, px * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].neckYaw, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].neck, dt);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(neck.y, py * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].neckPitch, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].neck, dt);
                    const breathe = calm ? 0 : Math.sin(time * Math.PI * 2 / 4.2) * 0.012;
                    const nod = calm ? 0 : energy * (0.03 * Math.sin(time * 4.7) + 0.012 * Math.sin(time * 2.3));
                    const sway = calm ? 0 : energy * 0.015 * Math.sin(time * 1.9);
                    const { chest, neck: neckBone, head: headBone } = caps.bones;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turn"])(chest, 0, breathe);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turn"])(neckBone, neck.x.x, neck.y.x);
                    // Without a neck bone the head carries the neck's share too.
                    const extra = neckBone ? 0 : 1;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turn"])(headBone, head.x.x + extra * neck.x.x + sway, head.y.x + extra * neck.y.x + nod);
                    // Eyes, with small involuntary saccades so a still pointer doesn't give a fixed stare.
                    if (!calm && time > saccade.next) {
                        saccade.x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(-0.08, 0.08);
                        saccade.y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(-0.06, 0.06);
                        saccade.next = time + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(0.6, 2.4);
                    }
                    const ex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(px + (calm ? 0 : saccade.x), -1, 1);
                    const ey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(py + (calm ? 0 : saccade.y), -1, 1);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(eyes.x, ex * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].eyeYaw, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].eyes, dt);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["follow"])(eyes.y, ey * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].eyePitch, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRINGS"].eyes, dt);
                    const yaw = eyes.x.x;
                    const pitch = eyes.y.x;
                    if (caps.eyes === 'bones') {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turn"])(caps.bones.eyeL, yaw, pitch);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turn"])(caps.bones.eyeR, yaw, pitch);
                    } else if (caps.eyes === 'morphs') {
                        const x = yaw / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].eyeMorphFull;
                        const y = pitch / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LIMITS"].eyeMorphFull;
                        // Screen right is the character's left: his left eye looks out, his right eye looks in.
                        morphs.add('eyeLookOutLeft', Math.max(0, x));
                        morphs.add('eyeLookInRight', Math.max(0, x));
                        morphs.add('eyeLookInLeft', Math.max(0, -x));
                        morphs.add('eyeLookOutRight', Math.max(0, -x));
                        for (const side of [
                            'Left',
                            'Right'
                        ]){
                            morphs.add(`eyeLookUp${side}`, Math.max(0, y));
                            morphs.add(`eyeLookDown${side}`, Math.max(0, -y));
                        }
                    }
                }
            };
        }
    }["useGaze.useState"]);
    return gaze;
}
_s(useGaze, "4zh4TJyupJtLd6jJj0k0j9QHoHQ=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/avatar/hooks/usePointerTracking.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePointerTracking",
    ()=>usePointerTracking
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/hero/avatar/motion.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/** True on devices whose only input can't hover (phones, most tablets). */ const isTouchOnly = ()=>!window.matchMedia('(any-hover: hover)').matches;
function usePointerTracking(enabled) {
    _s();
    const pointer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePointerTracking.useEffect": ()=>{
            pointer.current = null;
            if (!enabled || isTouchOnly()) return;
            const onMove = {
                "usePointerTracking.useEffect.onMove": (e)=>{
                    if (e.pointerType === 'touch') return;
                    pointer.current = {
                        x: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(e.clientX / window.innerWidth * 2 - 1, -1, 1),
                        y: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$hero$2f$avatar$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(-(e.clientY / window.innerHeight) * 2 + 1, -1, 1)
                    };
                }
            }["usePointerTracking.useEffect.onMove"];
            const onLeave = {
                "usePointerTracking.useEffect.onLeave": ()=>{
                    pointer.current = null;
                }
            }["usePointerTracking.useEffect.onLeave"];
            const onOut = {
                "usePointerTracking.useEffect.onOut": (e)=>{
                    if (!e.relatedTarget) onLeave();
                }
            }["usePointerTracking.useEffect.onOut"];
            window.addEventListener('pointermove', onMove, {
                passive: true
            });
            document.addEventListener('pointerout', onOut);
            document.documentElement.addEventListener('pointerleave', onLeave);
            window.addEventListener('blur', onLeave);
            return ({
                "usePointerTracking.useEffect": ()=>{
                    window.removeEventListener('pointermove', onMove);
                    document.removeEventListener('pointerout', onOut);
                    document.documentElement.removeEventListener('pointerleave', onLeave);
                    window.removeEventListener('blur', onLeave);
                    pointer.current = null;
                }
            })["usePointerTracking.useEffect"];
        }
    }["usePointerTracking.useEffect"], [
        enabled
    ]);
    return pointer;
}
_s(usePointerTracking, "kIneDJyB3Y+aHgzbBigBPxiQdsY=");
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

//# sourceMappingURL=src_components_hero_avatar_0v7_n4d7at07g._.js.map