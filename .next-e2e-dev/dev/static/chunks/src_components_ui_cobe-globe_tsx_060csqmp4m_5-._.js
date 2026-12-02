(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ui/cobe-globe.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cobe",
    ()=>Cobe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// From Eldora UI "cobe-globe" (https://www.eldoraui.site/r/cobe-globe.json).
// Changes: `cn` inlined; shadcn's Button replaced by a plain <button> (only used by the
// "rotate-to-location" variant); `useSpring` imported from @react-spring/web (the web-only part of
// the react-spring package the registry lists). Requires cobe 0.6.x, whose `onRender` API this
// component uses (cobe 2 removed it). Everything else is unchanged.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cobe$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/cobe/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$spring$2f$web$2f$dist$2f$react$2d$spring_web$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-spring/web/dist/react-spring_web.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$spring$2f$core$2f$dist$2f$react$2d$spring_core$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-spring/core/dist/react-spring_core.modern.mjs [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const cn = (...classes)=>classes.filter(Boolean).join(" ");
function Cobe({ variant = "default", className, style, locations = [
    {
        name: "San Francisco",
        emoji: "📍"
    },
    {
        name: "Berlin",
        emoji: "📍"
    },
    {
        name: "Tokyo",
        emoji: "📍"
    },
    {
        name: "Buenos Aires",
        emoji: "📍"
    }
], // Default values based on the original JSX version
phi = 0, theta = 0.2, mapSamples = 16000, mapBrightness = 1.8, mapBaseBrightness = 0.05, diffuse = 3, dark = 1.0, baseColor = "#ffffff", markerColor = "#fb6415", markerSize = 0.05, glowColor = "#ffffff", scale = 1.0, offsetX = 0.0, offsetY = 0.0, opacity = 0.7 }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pointerInteracting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pointerInteractionMovement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const focusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([
        0,
        0
    ]);
    const [customLocations, setCustomLocations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isInitializing, setIsInitializing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [{ r }, api] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$spring$2f$core$2f$dist$2f$react$2d$spring_core$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useSpring"])({
        "Cobe.useSpring": ()=>({
                r: 0,
                config: {
                    mass: 1,
                    tension: 280,
                    friction: 40,
                    precision: 0.001
                }
            })
    }["Cobe.useSpring"]);
    const locationToAngles = (lat, long)=>{
        return [
            Math.PI - (long * Math.PI / 180 - Math.PI / 2),
            lat * Math.PI / 180
        ];
    };
    const hexToRgb = (hex)=>{
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16) / 255,
            parseInt(result[2], 16) / 255,
            parseInt(result[3], 16) / 255
        ] : [
            0,
            0,
            0
        ];
    };
    const geocodeLocation = async (query)=>{
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
            const data = await response.json();
            if (data && data.length > 0) {
                return {
                    lat: parseFloat(data[0].lat),
                    lng: parseFloat(data[0].lon),
                    display_name: data[0].display_name
                };
            }
            return null;
        } catch (error) {
            console.error("Geocoding error:", error);
            return null;
        }
    };
    const geocodeLocationList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Cobe.useCallback[geocodeLocationList]": async (locationList)=>{
            const geocodedLocations = [];
            for (const location of locationList){
                if (location.lat && location.long) {
                    // Already has coordinates
                    geocodedLocations.push(location);
                } else {
                    // Need to geocode
                    const result = await geocodeLocation(location.name);
                    if (result) {
                        geocodedLocations.push({
                            ...location,
                            lat: result.lat,
                            long: result.lng
                        });
                    }
                }
            }
            return geocodedLocations;
        }
    }["Cobe.useCallback[geocodeLocationList]"], []);
    // Initialize locations on component mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cobe.useEffect": ()=>{
            const initializeLocations = {
                "Cobe.useEffect.initializeLocations": async ()=>{
                    if (variant === "rotate-to-location" && locations.length > 0) {
                        setIsInitializing(true);
                        const geocoded = await geocodeLocationList(locations);
                        setCustomLocations(geocoded);
                        setIsInitializing(false);
                    }
                }
            }["Cobe.useEffect.initializeLocations"];
            initializeLocations();
        }
    }["Cobe.useEffect"], [
        variant,
        locations,
        geocodeLocationList
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cobe.useEffect": ()=>{
            let phi = 0;
            let width = 0;
            let currentPhi = 0;
            let currentTheta = 0;
            const doublePi = Math.PI * 2;
            const onResize = {
                "Cobe.useEffect.onResize": ()=>{
                    if (canvasRef.current) {
                        width = canvasRef.current.offsetWidth;
                    }
                }
            }["Cobe.useEffect.onResize"];
            window.addEventListener("resize", onResize);
            onResize();
            if (!canvasRef.current) return;
            const globe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cobe$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(canvasRef.current, {
                devicePixelRatio: 2,
                width: width * 2,
                height: variant === "scaled" ? width * 2 * 0.4 : width * 2,
                phi: phi,
                theta: theta,
                dark: dark,
                diffuse: diffuse,
                mapSamples: mapSamples,
                mapBrightness: mapBrightness,
                mapBaseBrightness: mapBaseBrightness,
                baseColor: hexToRgb(baseColor),
                markerColor: hexToRgb(markerColor),
                glowColor: hexToRgb(glowColor),
                markers: variant === "default" || variant === "draggable" || variant === "auto-draggable" || variant === "auto-rotation" || variant === "scaled" ? [
                    // San Francisco, default color
                    {
                        location: [
                            37.7595,
                            -122.4367
                        ],
                        size: markerSize
                    },
                    // New York, red color
                    {
                        location: [
                            40.7128,
                            -74.006
                        ],
                        size: markerSize,
                        color: [
                            1,
                            0,
                            0
                        ]
                    },
                    // Tokyo, blue color
                    {
                        location: [
                            35.6895,
                            139.6917
                        ],
                        size: markerSize,
                        color: [
                            0,
                            0.5,
                            1
                        ]
                    },
                    // Sydney, green color
                    {
                        location: [
                            -33.8688,
                            151.2093
                        ],
                        size: markerSize,
                        color: [
                            0,
                            1,
                            0
                        ]
                    },
                    // Rio de Janeiro, purple color
                    {
                        location: [
                            -22.9068,
                            -43.1729
                        ],
                        size: markerSize,
                        color: [
                            0.8,
                            0,
                            0.8
                        ]
                    },
                    // Paris, yellow color
                    {
                        location: [
                            48.8566,
                            2.3522
                        ],
                        size: markerSize,
                        color: [
                            1,
                            1,
                            0
                        ]
                    },
                    // Porto, orange color
                    {
                        location: [
                            41.1579,
                            -8.6291
                        ],
                        size: markerSize,
                        color: [
                            1,
                            0.5,
                            0
                        ]
                    },
                    // Athens, pink color
                    {
                        location: [
                            37.9838,
                            23.7275
                        ],
                        size: markerSize,
                        color: [
                            1,
                            0.5,
                            1
                        ]
                    },
                    // Rome, brown color
                    {
                        location: [
                            41.9028,
                            12.4964
                        ],
                        size: markerSize,
                        color: [
                            0.5,
                            0.3,
                            0
                        ]
                    },
                    // Kathmandu, blue color
                    {
                        location: [
                            27.7172,
                            85.324
                        ],
                        size: markerSize,
                        color: [
                            0,
                            0.5,
                            1
                        ]
                    },
                    // Tarbes, green color
                    {
                        location: [
                            43.4643,
                            -0.5167
                        ],
                        size: markerSize,
                        color: [
                            0,
                            1,
                            0
                        ]
                    },
                    // Bamako, yellow color
                    {
                        location: [
                            12.6683,
                            -8.0076
                        ],
                        size: markerSize,
                        color: [
                            1,
                            1,
                            0
                        ]
                    },
                    // Djibouti, purple color
                    {
                        location: [
                            11.55,
                            43.1667
                        ],
                        size: markerSize,
                        color: [
                            0.8,
                            0,
                            0.8
                        ]
                    }
                ] : variant === "rotate-to-location" ? customLocations.filter({
                    "Cobe.useEffect.globe": (loc)=>loc.lat && loc.long
                }["Cobe.useEffect.globe"]).map({
                    "Cobe.useEffect.globe": (loc)=>({
                            location: [
                                loc.lat,
                                loc.long
                            ],
                            size: markerSize
                        })
                }["Cobe.useEffect.globe"]) : [],
                scale: variant === "scaled" ? 2.5 : undefined,
                offset: variant === "scaled" ? [
                    0,
                    width * 2 * 0.4 * 0.6
                ] : undefined,
                opacity: opacity,
                onRender: {
                    "Cobe.useEffect.globe": (state)=>{
                        switch(variant){
                            case "default":
                                state.phi = phi + r.get();
                                phi += 0.005;
                                break;
                            case "draggable":
                                state.phi = r.get();
                                break;
                            case "auto-draggable":
                                if (!pointerInteracting.current) {
                                    phi += 0.005;
                                }
                                state.phi = phi + r.get();
                                break;
                            case "auto-rotation":
                                state.phi = phi;
                                phi += 0.005;
                                break;
                            case "rotate-to-location":
                                state.phi = currentPhi;
                                state.theta = currentTheta;
                                const [focusPhi, focusTheta] = focusRef.current;
                                const distPositive = (focusPhi - currentPhi + doublePi) % doublePi;
                                const distNegative = (currentPhi - focusPhi + doublePi) % doublePi;
                                if (distPositive < distNegative) {
                                    currentPhi += distPositive * 0.08;
                                } else {
                                    currentPhi -= distNegative * 0.08;
                                }
                                currentTheta = currentTheta * 0.92 + focusTheta * 0.08;
                                break;
                            case "scaled":
                                break;
                        }
                        state.width = width * 2;
                        state.height = variant === "scaled" ? width * 2 * 0.4 : width * 2;
                    }
                }["Cobe.useEffect.globe"]
            });
            if (canvasRef.current) {
                setTimeout({
                    "Cobe.useEffect": ()=>{
                        if (canvasRef.current) {
                            canvasRef.current.style.opacity = opacity.toString();
                        }
                    }
                }["Cobe.useEffect"]);
            }
            return ({
                "Cobe.useEffect": ()=>{
                    globe.destroy();
                    window.removeEventListener("resize", onResize);
                }
            })["Cobe.useEffect"];
        }
    }["Cobe.useEffect"], [
        variant,
        r,
        customLocations,
        phi,
        theta,
        mapSamples,
        mapBrightness,
        mapBaseBrightness,
        diffuse,
        dark,
        baseColor,
        markerColor,
        markerSize,
        glowColor,
        scale,
        offsetX,
        offsetY,
        opacity
    ]);
    const handlePointerDown = (e)=>{
        if (variant === "draggable" || variant === "auto-draggable" || variant === "default") {
            pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
            if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }
    };
    const handlePointerUp = ()=>{
        if (variant === "draggable" || variant === "auto-draggable" || variant === "default") {
            pointerInteracting.current = null;
            if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }
    };
    const handlePointerOut = ()=>{
        if (variant === "draggable" || variant === "auto-draggable" || variant === "default") {
            pointerInteracting.current = null;
            if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }
    };
    const handleMouseMove = (e)=>{
        if ((variant === "draggable" || variant === "auto-draggable" || variant === "default") && pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            api.start({
                r: delta / 200
            });
        }
    };
    const handleTouchMove = (e)=>{
        if ((variant === "draggable" || variant === "auto-draggable" || variant === "default") && pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            api.start({
                r: delta / 100
            });
        }
    };
    const handleLocationClick = (lat, long)=>{
        if (variant === "rotate-to-location") {
            focusRef.current = locationToAngles(lat, long);
        }
    };
    const containerStyle = {
        width: "100%",
        maxWidth: variant === "scaled" ? 800 : 600,
        aspectRatio: variant === "scaled" ? 2.5 : 1,
        margin: "auto",
        position: "relative",
        ...style
    };
    const canvasStyle = {
        width: "100%",
        height: "100%",
        contain: "layout paint size",
        opacity: 0,
        transition: "opacity 1s ease",
        cursor: variant === "draggable" || variant === "auto-draggable" || variant === "default" ? "grab" : undefined,
        borderRadius: variant === "default" || variant === "draggable" || variant === "auto-draggable" || variant === "auto-rotation" ? "50%" : variant === "scaled" ? "8px" : undefined
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: cn("", className),
        style: containerStyle,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                onPointerDown: handlePointerDown,
                onPointerUp: handlePointerUp,
                onPointerOut: handlePointerOut,
                onMouseMove: handleMouseMove,
                onTouchMove: handleTouchMove,
                style: canvasStyle
            }, void 0, false, {
                fileName: "[project]/src/components/ui/cobe-globe.tsx",
                lineNumber: 487,
                columnNumber: 7
            }, this),
            variant === "rotate-to-location" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "control-buttons",
                    style: {
                        gap: ".5rem"
                    },
                    children: [
                        isInitializing ? "Loading locations..." : "",
                        customLocations.filter((loc)=>loc.lat && loc.long).map((location, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>handleLocationClick(location.lat, location.long),
                                className: "cobe-location-button",
                                children: [
                                    location.emoji || "📍",
                                    " ",
                                    location.name
                                ]
                            }, index, true, {
                                fileName: "[project]/src/components/ui/cobe-globe.tsx",
                                lineNumber: 506,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/cobe-globe.tsx",
                    lineNumber: 498,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/cobe-globe.tsx",
                lineNumber: 497,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/cobe-globe.tsx",
        lineNumber: 486,
        columnNumber: 5
    }, this);
}
_s(Cobe, "F/TFG3XT7n7Mmy28oFx6vYGpUMM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$spring$2f$core$2f$dist$2f$react$2d$spring_core$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useSpring"]
    ];
});
_c = Cobe;
var _c;
__turbopack_context__.k.register(_c, "Cobe");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/cobe-globe.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/ui/cobe-globe.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_ui_cobe-globe_tsx_060csqmp4m_5-._.js.map