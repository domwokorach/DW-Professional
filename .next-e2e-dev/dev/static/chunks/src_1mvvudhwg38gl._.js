(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/admin/AdminAutoRefresh.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminAutoRefresh
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function AdminAutoRefresh({ seconds = 20 }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminAutoRefresh.useEffect": ()=>{
            const tick = {
                "AdminAutoRefresh.useEffect.tick": ()=>{
                    if (document.visibilityState === 'visible') router.refresh();
                }
            }["AdminAutoRefresh.useEffect.tick"];
            const timer = window.setInterval(tick, seconds * 1000);
            document.addEventListener('visibilitychange', tick);
            return ({
                "AdminAutoRefresh.useEffect": ()=>{
                    window.clearInterval(timer);
                    document.removeEventListener('visibilitychange', tick);
                }
            })["AdminAutoRefresh.useEffect"];
        }
    }["AdminAutoRefresh.useEffect"], [
        router,
        seconds
    ]);
    return null;
}
_s(AdminAutoRefresh, "vQduR7x+OPXj6PSmJyFnf+hU7bg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AdminAutoRefresh;
var _c;
__turbopack_context__.k.register(_c, "AdminAutoRefresh");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/AdminLoginForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminLoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$GlassCrackOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/GlassCrackOverlay.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function AdminLoginForm({ next, expired }) {
    _s();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const busy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const formRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Set only when the server rejects the credentials; changing `id` replays the glass effect from the form's centre.
    const [crack, setCrack] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const onSubmit = async (e)=>{
        e.preventDefault();
        if (busy.current) return;
        if (!email.trim() || !password) {
            setError('Please enter your email and password.');
            document.getElementById(email.trim() ? 'adm-password' : 'adm-email')?.focus();
            return;
        }
        busy.current = true;
        setSubmitting(true);
        setError(null);
        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password,
                    next
                }),
                credentials: 'same-origin'
            });
            const data = await res.json().catch(()=>({}));
            if (res.ok && data.ok) {
                setPassword('');
                // A full navigation, so the protected page is rendered on the server with the new session.
                window.location.assign(data.redirect || '/admin/comments');
                return;
            }
            setPassword('');
            // Glass effect only for a confirmed credential rejection (401), never for rate limits, outages or network errors,
            // and not for visitors who prefer reduced motion (they get the red field + error message instead).
            if (res.status === 401 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                const r = formRef.current?.getBoundingClientRect();
                if (r) setCrack((c)=>({
                        id: (c?.id ?? 0) + 1,
                        x: r.left + r.width / 2,
                        y: r.top + r.height / 2
                    }));
            }
            // Only a rejected sign-in is "invalid"; a server failure says so instead of blaming the credentials.
            setError(data.message || (res.status === 401 ? 'Invalid email or password.' : 'Sign-in is not available right now. Please try again shortly.'));
            document.getElementById('adm-password')?.focus();
        } catch  {
            setError('Sign-in failed. Please check your connection and try again.');
        } finally{
            busy.current = false;
            setSubmitting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        ref: formRef,
        className: "adm-card adm-login__card",
        onSubmit: onSubmit,
        noValidate: true,
        "aria-labelledby": "adm-login-title",
        "aria-busy": submitting,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "adm-kicker",
                children: "PORTFOLIO ADMIN"
            }, void 0, false, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                id: "adm-login-title",
                className: "adm-title",
                children: "Sign in"
            }, void 0, false, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            expired && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "adm-notice",
                role: "status",
                children: "Your admin session has expired. Please sign in again."
            }, void 0, false, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cm-field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "adm-email",
                        children: "Email"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "adm-email",
                        type: "email",
                        inputMode: "email",
                        autoComplete: "username",
                        value: email,
                        onChange: (e)=>setEmail(e.target.value),
                        disabled: submitting,
                        maxLength: 254,
                        required: true,
                        "aria-invalid": error ? true : undefined,
                        "aria-describedby": error ? 'adm-login-error' : undefined
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cm-field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "adm-password",
                        children: "Password"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "adm-password",
                        type: "password",
                        autoComplete: "current-password",
                        value: password,
                        onChange: (e)=>setPassword(e.target.value),
                        disabled: submitting,
                        maxLength: 256,
                        required: true,
                        "aria-invalid": error ? true : undefined,
                        "aria-describedby": error ? 'adm-login-error' : undefined
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "alert",
                children: error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "cm-status__err",
                    id: "adm-login-error",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 106,
                        columnNumber: 70
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                    lineNumber: 106,
                    columnNumber: 19
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                className: "cm-submit adm-submit",
                disabled: submitting,
                children: [
                    submitting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "cm-spinner",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                        lineNumber: 110,
                        columnNumber: 24
                    }, this),
                    submitting ? 'Signing in…' : 'Sign in'
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            crack && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$GlassCrackOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                x: crack.x,
                y: crack.y,
                onDone: ()=>setCrack(null)
            }, crack.id, false, {
                fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
                lineNumber: 113,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/AdminLoginForm.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_s(AdminLoginForm, "bPG+L3wQIpOvtnU/BLdVZwtrwqI=");
_c = AdminLoginForm;
var _c;
__turbopack_context__.k.register(_c, "AdminLoginForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/AdminLogoutButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminLogoutButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function AdminLogoutButton({ csrfToken }) {
    _s();
    const [loggingOut, setLoggingOut] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const logout = async ()=>{
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await fetch('/api/admin/logout', {
                method: 'POST',
                headers: {
                    'x-csrf-token': csrfToken
                },
                credentials: 'same-origin'
            });
        } catch  {
        // Offline or server error: leave the admin area anyway; the session expires on its own.
        } finally{
            window.location.assign('/admin/login');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "adm-btn adm-btn--ghost",
        onClick: logout,
        disabled: loggingOut,
        children: loggingOut ? 'Logging out…' : 'Log out'
    }, void 0, false, {
        fileName: "[project]/src/components/admin/AdminLogoutButton.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(AdminLogoutButton, "FlFRp1yPkWW98KTq1dYh3YFTWcA=");
_c = AdminLogoutButton;
var _c;
__turbopack_context__.k.register(_c, "AdminLogoutButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/AdminSections.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminSections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
;
const SECTIONS = [
    {
        href: '/admin/comments',
        label: 'Comments'
    },
    {
        href: '/admin/sessions',
        label: 'Portfolio Access'
    }
];
function AdminSections({ current }) {
    // A session's detail page (/admin/sessions/…) counts as Sessions.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "adm-sections",
        "aria-label": "Admin sections",
        children: SECTIONS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: s.href,
                className: "adm-section",
                "aria-current": s.href === current ? 'page' : undefined,
                children: s.label
            }, s.href, false, {
                fileName: "[project]/src/components/admin/AdminSections.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/admin/AdminSections.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = AdminSections;
var _c;
__turbopack_context__.k.register(_c, "AdminSections");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/GlassCrackOverlay.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GlassCrackOverlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
// Stage timings (ms): impact, primary fractures, secondary fractures, micro-fractures, reflections, dissolve.
const IMPACT = 80;
const PRIMARY_END = 250;
const SECONDARY_END = 550;
const MICRO_END = 800;
const SHIMMER_END = 1200;
const TOTAL = 2000;
const WIDTH = [
    0.45,
    0.8,
    1.25,
    1.9
];
const easeOut = (t)=>1 - (1 - t) ** 3;
const clamp01 = (t)=>Math.min(1, Math.max(0, t));
const lerp = (a, b, t)=>a + (b - a) * t;
function mulberry32(seed) {
    return ()=>{
        seed = seed + 0x6d2b79f5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
/** A jagged polyline that wanders off its heading, like a fracture running through glass. */ function makeCrack(rand, x, y, angle, length, step, kind, t0, t1, faint = false) {
    const pts = [
        x,
        y
    ];
    const cum = [
        0
    ];
    let travelled = 0;
    let a = angle;
    while(travelled < length){
        const s = step * (0.6 + rand() * 1.1);
        a += (rand() + rand() - 1) * 0.1 + (rand() < 0.14 ? (rand() - 0.5) * 0.55 : 0); // near-straight runs with sharp kinks
        x += Math.cos(a) * s;
        y += Math.sin(a) * s;
        travelled += s;
        pts.push(x, y);
        cum.push(travelled);
    }
    return {
        pts,
        cum,
        len: travelled,
        t0,
        t1,
        kind,
        faint,
        d: 0
    };
}
/** Point at distance `d` along a crack (clamped to its end), with the local heading. */ function pointAt(c, d) {
    let i = 1;
    while(i < c.cum.length - 1 && c.cum[i] < d)i++;
    const span = c.cum[i] - c.cum[i - 1] || 1;
    const t = clamp01((d - c.cum[i - 1]) / span);
    const x0 = c.pts[(i - 1) * 2], y0 = c.pts[(i - 1) * 2 + 1];
    const x1 = c.pts[i * 2], y1 = c.pts[i * 2 + 1];
    return [
        x0 + (x1 - x0) * t,
        y0 + (y1 - y0) * t,
        Math.atan2(y1 - y0, x1 - x0)
    ];
}
/** The first `frac` of a crack as its own crack (the thick root of a primary fracture). */ function head(c, frac, kind) {
    const d = c.len * frac;
    let n = 1;
    while(n < c.cum.length - 1 && c.cum[n] < d)n++;
    const pts = c.pts.slice(0, (n + 1) * 2);
    const cum = c.cum.slice(0, n + 1);
    return {
        pts,
        cum,
        len: cum[n],
        t0: c.t0,
        t1: lerp(c.t0, c.t1, frac),
        kind,
        faint: false,
        d: 0
    };
}
function build(w, h, ox, oy, light) {
    const rand = mulberry32(Math.random() * 2 ** 32 >>> 0);
    const diag = Math.hypot(w, h);
    const step = Math.max(10, diag / 50);
    const rays = light ? 12 : 12 + Math.floor(rand() * 9); // 12–20 primary fractures
    const cracks = [];
    const glints = [];
    // Primaries: irregular spacing, uneven reach. Speed is constant, so longer cracks arrive later.
    const offset = rand() * Math.PI * 2;
    const lengths = Array.from({
        length: rays
    }, ()=>diag * (0.4 + rand() * 0.75));
    const maxLen = Math.max(...lengths);
    const primaries = [];
    for(let i = 0; i < rays; i++){
        const angle = offset + (i + (rand() - 0.5) * 0.7) / rays * Math.PI * 2;
        const t1 = IMPACT + (PRIMARY_END - IMPACT) * clamp01(lengths[i] / maxLen) * (0.92 + rand() * 0.08);
        const c = makeCrack(rand, ox, oy, angle, lengths[i], step, 2, IMPACT, Math.max(IMPACT + 60, t1));
        primaries.push(c);
        cracks.push(c, head(c, 0.3 + rand() * 0.15, 3));
    }
    // Secondary fractures: acute branches leaning away from the impact, each born when its parent reaches it.
    const branches = [];
    for (const p of primaries){
        const count = (light ? 2 : 3) + Math.floor(rand() * 4);
        for(let b = 0; b < count; b++){
            const f = 0.07 + rand() * 0.8;
            const [bx, by, ba] = pointAt(p, p.len * f);
            const side = rand() < 0.5 ? -1 : 1;
            const born = lerp(p.t0, p.t1, f);
            const t0 = Math.max(born + 15, 220 + rand() * 140);
            const c = makeCrack(rand, bx, by, ba + side * (0.28 + rand() * 0.6), p.len * (0.07 + rand() * 0.22) * (1.1 - f * 0.6), step * 0.8, 1, t0, Math.min(SECONDARY_END + 20, t0 + 110 + rand() * 150), rand() < 0.35);
            cracks.push(c);
            branches.push(c);
            // Twigs off the branches (finer, later).
            const twigs = light ? 0 : Math.floor(rand() * 3);
            for(let k = 0; k < twigs; k++){
                const tf = 0.2 + rand() * 0.65;
                const [tx, ty, ta] = pointAt(c, c.len * tf);
                const tt0 = lerp(c.t0, c.t1, tf) + 10;
                cracks.push(makeCrack(rand, tx, ty, ta - side * (0.3 + rand() * 0.7), c.len * (0.2 + rand() * 0.35), step * 0.6, 0, tt0, Math.min(SECONDARY_END + 60, tt0 + 90), true));
            }
        }
    }
    // Polygonal spiderweb: chords between neighbouring rays at widening radii (with the facets they enclose).
    const radii = light ? [
        0.04,
        0.1,
        0.2,
        0.36
    ] : [
        0.03,
        0.06,
        0.1,
        0.16,
        0.25,
        0.38,
        0.55
    ];
    const sorted = [
        ...primaries
    ].sort((a, b)=>Math.atan2(a.pts[3] - a.pts[1], a.pts[2] - a.pts[0]) - Math.atan2(b.pts[3] - b.pts[1], b.pts[2] - b.pts[0]));
    const rings = [];
    const cells = [];
    radii.forEach((rf, ri)=>{
        const d = diag * rf;
        const row = sorted.map((p)=>d < p.len ? [
                ...pointAt(p, d * (0.95 + rand() * 0.1))
            ].slice(0, 2) : null);
        rings.push(row);
        const t0 = 170 + ri / radii.length * 330;
        for(let i = 0; i < row.length; i++){
            const a = row[i], b = row[(i + 1) % row.length];
            if (!a || !b || rand() < 0.14) continue; // real webs are incomplete
            const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (len > diag * 0.5) continue;
            const pts = [
                a[0],
                a[1]
            ];
            const cum = [
                0
            ];
            const parts = 2 + Math.floor(rand() * 3);
            for(let k = 1; k <= parts; k++){
                const t = k / parts;
                const jitter = k === parts ? 0 : (rand() - 0.5) * len * 0.2;
                pts.push(lerp(a[0], b[0], t) - (b[1] - a[1]) / (len || 1) * jitter, lerp(a[1], b[1], t) + (b[0] - a[0]) / (len || 1) * jitter);
                cum.push(len * t);
            }
            cracks.push({
                pts,
                cum,
                len,
                t0,
                t1: t0 + 90 + rand() * 50,
                kind: 1,
                faint: rand() < 0.15,
                d: 0
            });
        }
    });
    // Facets between the first rings (and the central wedge): faint fills that catch the light as the glass settles.
    const bands = Math.min(3, rings.length - 1);
    for(let i = 0; i < sorted.length; i++){
        const j = (i + 1) % sorted.length;
        const first = [
            rings[0][i],
            rings[0][j]
        ];
        if (first[0] && first[1]) cells.push({
            pts: [
                ox,
                oy,
                ...first[0],
                ...first[1]
            ],
            t: 170 + 60,
            tone: rand() * 2 - 1,
            alpha: 0.04 + rand() * 0.06,
            phase: rand() * 6.28
        });
        for(let r = 0; r < bands; r++){
            const a = rings[r][i], b = rings[r][j], c = rings[r + 1][j], dd = rings[r + 1][i];
            if (!a || !b || !c || !dd || rand() < 0.2) continue;
            cells.push({
                pts: [
                    ...a,
                    ...b,
                    ...c,
                    ...dd
                ],
                t: 170 + (r + 1) / radii.length * 330 + 90,
                tone: rand() * 2 - 1,
                alpha: 0.025 + rand() * 0.055,
                phase: rand() * 6.28
            });
        }
    }
    // Micro-fractures: hairline splinters crowding the impact.
    const splinters = light ? 30 : 90;
    for(let i = 0; i < splinters; i++){
        const p = primaries[Math.floor(rand() * primaries.length)];
        const [bx, by, ba] = pointAt(p, diag * (0.004 + rand() * 0.14));
        const t0 = SECONDARY_END + rand() * 170;
        cracks.push(makeCrack(rand, bx, by, ba + (rand() - 0.5) * 2.6, diag * (0.006 + rand() * 0.03), step * 0.4, 0, t0, t0 + 50 + rand() * 70, true));
    }
    // Specular points for the reflection stage.
    const hosts = cracks.filter((c)=>c.kind >= 1 && c.len > diag * 0.04);
    const glintCount = light ? 16 : 40;
    for(let i = 0; i < glintCount && hosts.length; i++){
        glints.push({
            crack: hosts[Math.floor(rand() * hosts.length)],
            at: 0.1 + rand() * 0.85,
            size: 4 + rand() * 8,
            phase: rand() * 6.28
        });
    }
    return {
        cracks,
        cells,
        glints,
        diag
    };
}
/** Traces the first `d` px of a crack into the current path. */ function trace(ctx, c, d) {
    ctx.moveTo(c.pts[0], c.pts[1]);
    for(let i = 1; i < c.cum.length; i++){
        if (c.cum[i] <= d) {
            ctx.lineTo(c.pts[i * 2], c.pts[i * 2 + 1]);
            continue;
        }
        const t = (d - c.cum[i - 1]) / (c.cum[i] - c.cum[i - 1] || 1);
        if (t > 0) ctx.lineTo(lerp(c.pts[(i - 1) * 2], c.pts[i * 2], t), lerp(c.pts[(i - 1) * 2 + 1], c.pts[i * 2 + 1], t));
        break;
    }
}
function GlassCrackOverlay({ x, y, onDone }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const done = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onDone);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GlassCrackOverlay.useEffect": ()=>{
            done.current = onDone;
        }
    }["GlassCrackOverlay.useEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GlassCrackOverlay.useEffect": ()=>{
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d');
            if (!canvas || !ctx) {
                done.current();
                return;
            }
            const nav = navigator;
            const light = (nav.deviceMemory ?? 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
            const dark = document.documentElement.dataset.theme === 'dark';
            const dpr = Math.min(window.devicePixelRatio || 1, light ? 1.5 : 2);
            const w = window.innerWidth, h = window.innerHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            const { cracks, cells, glints, diag } = build(w, h, x, y, light);
            // Cracks grouped by kind and visibility so each pass is a handful of strokes, not hundreds.
            const buckets = Array.from({
                length: 8
            }, {
                "GlassCrackOverlay.useEffect.buckets": ()=>[]
            }["GlassCrackOverlay.useEffect.buckets"]);
            for (const c of cracks)buckets[c.kind * 2 + (c.faint ? 1 : 0)].push(c);
            const start = performance.now();
            let frame = 0;
            const finish = {
                "GlassCrackOverlay.useEffect.finish": ()=>{
                    cancelAnimationFrame(frame);
                    done.current();
                }
            }["GlassCrackOverlay.useEffect.finish"];
            // A resize or rotation would leave the cracks in the wrong place; end the one-off effect instead.
            window.addEventListener('resize', finish, {
                once: true
            });
            const shadow = dark ? 'rgba(0,0,10,' : 'rgba(40,48,96,';
            const facet = dark ? [
                210,
                222,
                255
            ] : [
                255,
                255,
                255
            ];
            const draw = {
                "GlassCrackOverlay.useEffect.draw": (now)=>{
                    // The first rAF timestamp can precede `start`; a negative t would give the rings a negative radius.
                    const t = Math.max(0, now - start);
                    if (t >= TOTAL) {
                        finish();
                        return;
                    }
                    // A brief tremor of the glass itself (never the page): a decaying jitter of the drawing.
                    const amp = t < 260 ? 1.8 * (1 - t / 260) ** 2 : 0;
                    ctx.setTransform(dpr, 0, 0, dpr, Math.sin(t / 13) * amp * dpr, Math.cos(t / 9) * amp * dpr);
                    ctx.clearRect(-4, -4, w + 8, h + 8);
                    const dissolve = clamp01((t - SHIMMER_END) / (TOTAL - SHIMMER_END));
                    // Fine fractures vanish first, the primaries last.
                    const kindFade = [
                        1 - clamp01(dissolve * 2.3),
                        1 - clamp01(dissolve * 1.7 - 0.1),
                        1 - clamp01(dissolve * 1.25 - 0.05),
                        1 - clamp01(dissolve * 1.25 - 0.05)
                    ];
                    const all = 1 - easeOut(dissolve);
                    for (const c of cracks)c.d = c.len * easeOut(clamp01((t - c.t0) / (c.t1 - c.t0)));
                    // Glare around the impact and the shockwave ring.
                    const glare = clamp01(1 - t / 700) * (0.4 + 0.6 * clamp01(t / IMPACT));
                    if (glare > 0) {
                        const r = diag * 0.3;
                        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                        g.addColorStop(0, `rgba(255,255,255,${0.2 * glare})`);
                        g.addColorStop(0.15, `rgba(180,195,255,${0.1 * glare})`);
                        g.addColorStop(1, 'rgba(160,170,255,0)');
                        ctx.fillStyle = g;
                        ctx.fillRect(x - r, y - r, r * 2, r * 2);
                    }
                    if (t < 480) {
                        const p = easeOut(t / 480);
                        const a = (1 - t / 480) ** 1.6;
                        ctx.lineWidth = 0.6 + 2.2 * (1 - p);
                        ctx.strokeStyle = `rgba(235,240,255,${0.55 * a})`;
                        ctx.beginPath();
                        ctx.arc(x, y, diag * 0.22 * p + 6, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.lineWidth = 0.7;
                        ctx.strokeStyle = `rgba(170,150,255,${0.35 * a})`;
                        ctx.beginPath();
                        ctx.arc(x, y, diag * 0.18 * p + 3, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                    if (t < IMPACT * 3) {
                        const f = 1 - clamp01((t - IMPACT) / (IMPACT * 2));
                        const r = 10 + diag * 0.03 * easeOut(clamp01(t / IMPACT));
                        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                        g.addColorStop(0, `rgba(255,255,255,${0.95 * f})`);
                        g.addColorStop(0.5, `rgba(200,210,255,${0.4 * f})`);
                        g.addColorStop(1, 'rgba(180,170,255,0)');
                        ctx.fillStyle = g;
                        ctx.fillRect(x - r, y - r, r * 2, r * 2);
                    }
                    // Facets: irregular fragments that tilt and catch the light once the glass settles.
                    const settle = clamp01((t - MICRO_END) / (SHIMMER_END - MICRO_END));
                    for (const c of cells){
                        const born = clamp01((t - c.t) / 80);
                        if (born <= 0) continue;
                        const glint = settle > 0 ? 0.5 + 0.5 * Math.sin(c.phase + t / 150) : 0;
                        const a = c.alpha * born * (1 + 1.6 * glint * Math.sin(settle * Math.PI)) * all * (dark ? 1 : 0.5);
                        ctx.fillStyle = c.tone > 0 ? `rgba(${facet[0]},${facet[1]},${facet[2]},${a})` : `rgba(130,140,235,${a * 1.1})`;
                        ctx.beginPath();
                        ctx.moveTo(c.pts[0], c.pts[1]);
                        for(let k = 2; k < c.pts.length; k += 2)ctx.lineTo(c.pts[k], c.pts[k + 1]);
                        ctx.closePath();
                        ctx.fill();
                    }
                    const pass = {
                        "GlassCrackOverlay.useEffect.draw.pass": (style, scale, alpha, kinds, dx = 0, dy = 0)=>{
                            for (const k of kinds){
                                for(let j = 0; j < 2; j++){
                                    const list = buckets[k * 2 + j];
                                    if (!list.length) continue;
                                    const a = alpha * kindFade[k] * (j ? 0.5 : 1);
                                    if (a <= 0.003) continue;
                                    ctx.beginPath();
                                    for (const c of list)if (c.d > 0) trace(ctx, c, c.d);
                                    ctx.strokeStyle = style.replace('A', a.toFixed(3));
                                    ctx.lineWidth = WIDTH[k] * scale;
                                    ctx.save();
                                    ctx.translate(dx, dy);
                                    ctx.stroke();
                                    ctx.restore();
                                }
                            }
                        }
                    }["GlassCrackOverlay.useEffect.draw.pass"];
                    // Refraction glow around the strongest fractures, then the soft shadow each edge casts.
                    if (!light && dark) pass('rgba(130,150,255,A)', 3.4, 0.14, [
                        2,
                        3,
                        1
                    ]);
                    pass(`${shadow}A)`, dark ? 1.5 : 1.25, dark ? 0.4 : 0.55, [
                        0,
                        1,
                        2,
                        3
                    ], 0.9, 1.1);
                    // Chromatic dispersion fringes beside the major cracks.
                    if (!light) {
                        pass('rgba(255,95,130,A)', 0.7, 0.3, [
                            2,
                            3
                        ], -0.7, 0);
                        pass('rgba(80,200,255,A)', 0.7, 0.34, [
                            2,
                            3
                        ], 0.7, 0);
                    }
                    // Thin silver-white cores: the lit edge of each fracture.
                    pass('rgba(246,249,255,A)', 1, 0.94, [
                        0,
                        1,
                        2,
                        3
                    ]);
                    // Specular glints: tiny stars on a few cracks, twinkling during the reflection stage.
                    if (t >= MICRO_END) {
                        const gl = clamp01((t - MICRO_END) / 120) * (1 - clamp01((t - SHIMMER_END) / 300)) * all;
                        for (const s of glints){
                            const pulse = Math.max(0, Math.sin(s.phase + t / 120)) ** 3;
                            if (pulse <= 0.05 || s.crack.d < s.crack.len * s.at) continue;
                            const [gx, gy] = pointAt(s.crack, s.crack.len * s.at);
                            const r = s.size * (0.6 + pulse);
                            const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
                            g.addColorStop(0, `rgba(255,255,255,${0.95 * pulse * gl})`);
                            g.addColorStop(0.35, `rgba(170,175,255,${0.5 * pulse * gl})`);
                            g.addColorStop(1, 'rgba(150,120,255,0)');
                            ctx.fillStyle = g;
                            ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
                            ctx.strokeStyle = `rgba(255,255,255,${0.7 * pulse * gl})`;
                            ctx.lineWidth = 0.6;
                            ctx.beginPath();
                            ctx.moveTo(gx - r * 1.6, gy);
                            ctx.lineTo(gx + r * 1.6, gy);
                            ctx.moveTo(gx, gy - r * 1.6);
                            ctx.lineTo(gx, gy + r * 1.6);
                            ctx.stroke();
                        }
                    }
                    // Shimmer: a blue → violet → white band sweeps across the fractures and lights them as it passes.
                    if (t >= MICRO_END - 60 && t < TOTAL) {
                        const p = clamp01((t - (MICRO_END - 60)) / (SHIMMER_END - MICRO_END + 380));
                        const cx = -0.3 * w + p * 1.6 * w;
                        const g = ctx.createLinearGradient(cx - w * 0.22, 0, cx + w * 0.22, h * 0.45);
                        g.addColorStop(0, 'rgba(120,150,255,0)');
                        g.addColorStop(0.35, 'rgba(120,160,255,0.45)');
                        g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
                        g.addColorStop(0.65, 'rgba(190,130,255,0.5)');
                        g.addColorStop(1, 'rgba(170,120,255,0)');
                        ctx.globalAlpha = Math.min(all, 1 - clamp01((t - SHIMMER_END) / 400));
                        ctx.strokeStyle = g;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        for (const c of cracks)if (c.kind >= 1) trace(ctx, c, c.len);
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                    frame = requestAnimationFrame(draw);
                }
            }["GlassCrackOverlay.useEffect.draw"];
            frame = requestAnimationFrame(draw);
            return ({
                "GlassCrackOverlay.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    window.removeEventListener('resize', finish);
                    canvas.width = canvas.height = 0; // release the bitmap
                }
            })["GlassCrackOverlay.useEffect"];
        }
    }["GlassCrackOverlay.useEffect"], [
        x,
        y
    ]);
    // Portalled to <body> so no transformed ancestor can offset its fixed positioning.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "adm-glass",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/admin/GlassCrackOverlay.tsx",
        lineNumber: 382,
        columnNumber: 23
    }, this), document.body);
}
_s(GlassCrackOverlay, "Rn102LiZpyepYuxjVERyKo7udEc=");
_c = GlassCrackOverlay;
var _c;
__turbopack_context__.k.register(_c, "GlassCrackOverlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/LinkedInAvatar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LinkedInAvatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function LinkedInAvatar({ src, name }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const initials = (name ?? '').split(/\s+/).filter(Boolean).slice(0, 2).map((w)=>Array.from(w)[0]?.toUpperCase()).join('') || 'in';
    if (!src || failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "adm-li__avatar adm-li__avatar--none",
        "aria-hidden": "true",
        children: initials
    }, void 0, false, {
        fileName: "[project]/src/components/admin/LinkedInAvatar.tsx",
        lineNumber: 9,
        columnNumber: 30
    }, this);
    // LinkedIn's image host; no referrer is sent.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        className: "adm-li__avatar",
        src: src,
        alt: "",
        referrerPolicy: "no-referrer",
        onError: ()=>setFailed(true)
    }, void 0, false, {
        fileName: "[project]/src/components/admin/LinkedInAvatar.tsx",
        lineNumber: 11,
        columnNumber: 10
    }, this);
}
_s(LinkedInAvatar, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = LinkedInAvatar;
var _c;
__turbopack_context__.k.register(_c, "LinkedInAvatar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/ModerationDashboard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ModerationDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$comments$2f$VerifiedBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/comments/VerifiedBadge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$AdminSections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/AdminSections.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/layout/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThemeToggle$3e$__ = __turbopack_context__.i("[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript) <export default as ThemeToggle>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const FILTERS = [
    {
        key: 'pending',
        status: 'PENDING',
        label: 'Pending'
    },
    {
        key: 'approved',
        status: 'APPROVED',
        label: 'Approved'
    },
    {
        key: 'rejected',
        status: 'REJECTED',
        label: 'Rejected'
    }
];
const STATUS_LABEL = {
    PENDING: 'Pending',
    APPROVED: 'Approved',
    REJECTED: 'Rejected'
};
const WHEN = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Europe/London'
});
const initials = (name)=>name.split(' ').filter(Boolean).slice(0, 2).map((w)=>Array.from(w)[0]?.toUpperCase() ?? '').join('') || '?';
const EXPIRED_URL = '/admin/login?expired=1&next=%2Fadmin%2Fcomments';
function ModerationDashboard({ adminEmail, csrfToken, initial }) {
    _s();
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('pending');
    const [comments, setComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial?.comments ?? null);
    const [counts, setCounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial?.counts ?? {
        PENDING: 0,
        APPROVED: 0,
        REJECTED: 0
    });
    const [loadError, setLoadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!initial);
    const [busyId, setBusyId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [confirmDelete, setConfirmDelete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loggingOut, setLoggingOut] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const deleteTrigger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const firstLoad = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    const handleAuthFailure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModerationDashboard.useCallback[handleAuthFailure]": (res)=>{
            if (res.status === 401) {
                window.location.assign(EXPIRED_URL);
                return true;
            }
            if (res.status === 403) {
                setNotice({
                    kind: 'err',
                    text: 'This request could not be verified. Please reload the page and try again.'
                });
                return true;
            }
            return false;
        }
    }["ModerationDashboard.useCallback[handleAuthFailure]"], []);
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ModerationDashboard.useCallback[load]": async (which)=>{
            setComments(null);
            setLoadError(false);
            try {
                const res = await fetch(`/api/admin/comments?status=${which}`, {
                    cache: 'no-store',
                    credentials: 'same-origin'
                });
                if (handleAuthFailure(res)) return;
                if (!res.ok) throw new Error(String(res.status));
                const data = await res.json();
                setComments(data.comments);
                setCounts(data.counts);
            } catch  {
                setComments([]);
                setLoadError(true);
            }
        }
    }["ModerationDashboard.useCallback[load]"], [
        handleAuthFailure
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModerationDashboard.useEffect": ()=>{
            if (firstLoad.current && initial) {
                firstLoad.current = false;
                return;
            }
            firstLoad.current = false;
            load(filter);
        }
    }["ModerationDashboard.useEffect"], [
        filter,
        load,
        initial
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModerationDashboard.useEffect": ()=>{
            const d = dialog.current;
            if (!d) return;
            if (confirmDelete && !d.open) d.showModal();
            if (!confirmDelete && d.open) d.close();
        }
    }["ModerationDashboard.useEffect"], [
        confirmDelete
    ]);
    const act = async (comment, action)=>{
        if (busyId) return;
        setBusyId(comment.id);
        setNotice(null);
        const url = action === 'delete' ? `/api/admin/comments/${encodeURIComponent(comment.id)}` : `/api/admin/comments/${encodeURIComponent(comment.id)}/${action}`;
        try {
            const res = await fetch(url, {
                method: action === 'delete' ? 'DELETE' : 'PATCH',
                headers: {
                    'x-csrf-token': csrfToken
                },
                credentials: 'same-origin'
            });
            if (handleAuthFailure(res)) return;
            if (res.status === 404 || res.status === 409) {
                setNotice({
                    kind: 'err',
                    text: 'That comment has already changed. The list has been refreshed.'
                });
                await load(filter);
                return;
            }
            if (!res.ok) throw new Error(String(res.status));
            if (action === 'verify' || action === 'unverify') {
                // Verification doesn't change the status, so the comment stays in this list, updated in place.
                const isVerified = action === 'verify';
                setComments((list)=>list?.map((c)=>c.id === comment.id ? {
                            ...c,
                            isVerified,
                            verifiedAt: isVerified ? new Date().toISOString() : null,
                            verifiedBy: isVerified ? adminEmail : null
                        } : c) ?? list);
                setNotice({
                    kind: 'ok',
                    text: isVerified ? `Verified. ${comment.fullName}'s comment now shows the verified badge.` : `Verification removed. ${comment.fullName}'s comment stays public without the badge.`
                });
                return;
            }
            if (action === 'italic' || action === 'unitalic') {
                // A display choice: the comment stays in this list, updated in place.
                const isItalic = action === 'italic';
                setComments((list)=>list?.map((c)=>c.id === comment.id ? {
                            ...c,
                            isItalic
                        } : c) ?? list);
                setNotice({
                    kind: 'ok',
                    text: isItalic ? `${comment.fullName}'s comment now shows in italics.` : `${comment.fullName}'s comment now shows upright.`
                });
                return;
            }
            const from = comment.status;
            setComments((list)=>list?.filter((c)=>c.id !== comment.id) ?? list);
            setCounts((c)=>{
                const next = {
                    ...c,
                    [from]: Math.max(0, c[from] - 1)
                };
                if (action === 'approve') next.APPROVED += 1;
                if (action === 'reject') next.REJECTED += 1;
                return next;
            });
            setNotice({
                kind: 'ok',
                text: action === 'approve' ? `Approved. ${comment.fullName}'s comment is now public.` : action === 'reject' ? `Rejected. ${comment.fullName}'s comment is private.` : `Deleted ${comment.fullName}'s comment permanently.`
            });
        } catch  {
            setNotice({
                kind: 'err',
                text: 'That action failed. Please try again.'
            });
        } finally{
            setBusyId(null);
        }
    };
    const closeDialog = ()=>{
        setConfirmDelete(null);
        deleteTrigger.current?.focus();
    };
    const logout = async ()=>{
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await fetch('/api/admin/logout', {
                method: 'POST',
                headers: {
                    'x-csrf-token': csrfToken
                },
                credentials: 'same-origin'
            });
        } catch  {
        // Offline or server error: leave the admin area anyway; the session expires on its own.
        } finally{
            // Whatever the response, the cookie is cleared server-side for any valid session; leave the admin area.
            window.location.assign('/admin/login');
        }
    };
    const active = FILTERS.find((f)=>f.key === filter);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "adm-dash",
        id: "main",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "adm-bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "adm-kicker",
                                children: "PORTFOLIO ADMIN"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 183,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "adm-title",
                                children: "Comment moderation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 184,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "adm-bar__user",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-who",
                                title: adminEmail,
                                children: [
                                    "Signed in as ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: adminEmail
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                        lineNumber: 187,
                                        columnNumber: 69
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThemeToggle$3e$__["ThemeToggle"], {}, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--ghost",
                                onClick: logout,
                                disabled: loggingOut,
                                children: loggingOut ? 'Logging out…' : 'Log out'
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 190,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$AdminSections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                current: "/admin/comments"
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "adm-filters",
                "aria-label": "Filter comments by status",
                children: FILTERS.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "adm-filter",
                        "aria-pressed": filter === f.key,
                        onClick: ()=>{
                            setNotice(null);
                            setFilter(f.key);
                        },
                        children: [
                            f.label,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-filter__count",
                                children: counts[f.status]
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 207,
                                columnNumber: 23
                            }, this)
                        ]
                    }, f.key, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 200,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-notice-wrap",
                "aria-live": "polite",
                children: notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: notice.kind === 'ok' ? 'adm-notice' : 'adm-notice adm-notice--err',
                    children: notice.text
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                    lineNumber: 213,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "adm-list-title",
                "aria-busy": comments === null,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "adm-list-title",
                        className: "sr-only",
                        children: [
                            active.label,
                            " comments"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    comments === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-empty",
                        children: "Loading…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this) : loadError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-empty adm-empty--err",
                        children: [
                            "Comments could not be loaded. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "cm-link",
                                onClick: ()=>load(filter),
                                children: "Try again"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 221,
                                columnNumber: 81
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this) : comments.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-empty",
                        children: [
                            "No ",
                            active.label.toLowerCase(),
                            " comments."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "adm-list",
                        children: comments.map((c)=>{
                            const busy = busyId === c.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "adm-card adm-item",
                                    "aria-labelledby": `adm-c-${c.id}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                            className: "adm-item__head",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "cm-avatar-wrap",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "cm-avatar cm-avatar--lg",
                                                            "aria-hidden": "true",
                                                            children: c.avatarUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: c.avatarUrl,
                                                                alt: ""
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                lineNumber: 234,
                                                                columnNumber: 42
                                                            }, this) : initials(c.fullName)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 233,
                                                            columnNumber: 25
                                                        }, this),
                                                        c.isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$comments$2f$VerifiedBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 236,
                                                            columnNumber: 42
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "adm-item__who",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            id: `adm-c-${c.id}`,
                                                            className: "cm-name",
                                                            children: c.fullName
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 239,
                                                            columnNumber: 25
                                                        }, this),
                                                        c.company && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "cm-role",
                                                            children: c.company
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 240,
                                                            columnNumber: 39
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 238,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `adm-status adm-status--${c.status.toLowerCase()}`,
                                                    children: STATUS_LABEL[c.status]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 242,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                            lineNumber: 231,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                            className: `cm-text${c.isItalic ? ' cm-text--italic' : ''}`,
                                            children: c.comment
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                            lineNumber: 245,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                            className: "adm-meta",
                                            children: [
                                                c.company && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Company"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 249,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: [
                                                                c.company,
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                    lineNumber: 250,
                                                                    columnNumber: 40
                                                                }, this),
                                                                c.companyNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        c.companyNumber,
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                            lineNumber: 251,
                                                                            columnNumber: 66
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                    lineNumber: 251,
                                                                    columnNumber: 47
                                                                }, this),
                                                                c.companyStatus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        c.companyStatus,
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                            lineNumber: 252,
                                                                            columnNumber: 66
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                    lineNumber: 252,
                                                                    columnNumber: 47
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: c.companyVerified ? 'adm-company-verified' : undefined,
                                                                    children: c.companyVerified ? `✓ Verified${c.companyVerificationSource ? ` · ${c.companyVerificationSource}` : ''}` : 'Unverified'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                    lineNumber: 253,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 250,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 248,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Email"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 256,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: `mailto:${encodeURIComponent(c.email).replace('%40', '@')}`,
                                                                children: c.email
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                lineNumber: 256,
                                                                columnNumber: 46
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 256,
                                                            columnNumber: 42
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 256,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Submitted"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 257,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                                dateTime: c.createdAt,
                                                                children: WHEN.format(new Date(c.createdAt))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                                lineNumber: 257,
                                                                columnNumber: 50
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 257,
                                                            columnNumber: 46
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Device / platform"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 258,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: c.device ?? 'Unknown'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 258,
                                                            columnNumber: 54
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "IP address"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 259,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: c.ipAddress ?? 'Unknown'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 259,
                                                            columnNumber: 47
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 259,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Avatar"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 260,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: c.avatarUrl ? 'Uploaded' : 'None'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 260,
                                                            columnNumber: 43
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 260,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Consent"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 261,
                                                            columnNumber: 28
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: [
                                                                "Given ",
                                                                WHEN.format(new Date(c.consentGivenAt))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 261,
                                                            columnNumber: 44
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 23
                                                }, this),
                                                c.notificationStatus === 'FAILED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Email alert"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 262,
                                                            columnNumber: 66
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: "Not delivered"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 262,
                                                            columnNumber: 86
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 61
                                                }, this),
                                                c.status === 'APPROVED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Verification"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 265,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: c.isVerified && c.verifiedAt ? `Verified ${WHEN.format(new Date(c.verifiedAt))}${c.verifiedBy ? ` by ${c.verifiedBy}` : ''}` : 'Not verified (no badge)'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 266,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 264,
                                                    columnNumber: 25
                                                }, this),
                                                c.moderatedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            children: "Last moderated"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 274,
                                                            columnNumber: 30
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: [
                                                                WHEN.format(new Date(c.moderatedAt)),
                                                                c.moderatedBy ? ` by ${c.moderatedBy}` : ''
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                            lineNumber: 274,
                                                            columnNumber: 53
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 274,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                            lineNumber: 247,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "adm-actions",
                                            children: [
                                                c.status !== 'APPROVED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn",
                                                    onClick: ()=>act(c, 'approve'),
                                                    disabled: busy,
                                                    children: busy ? 'Working…' : 'Approve'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 280,
                                                    columnNumber: 25
                                                }, this),
                                                c.status === 'APPROVED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn adm-btn--ghost",
                                                    onClick: ()=>act(c, c.isVerified ? 'unverify' : 'verify'),
                                                    disabled: busy,
                                                    children: c.isVerified ? 'Remove verification' : 'Mark as verified'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 285,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn adm-btn--ghost",
                                                    onClick: ()=>act(c, c.isItalic ? 'unitalic' : 'italic'),
                                                    disabled: busy,
                                                    "aria-pressed": c.isItalic,
                                                    children: "Show in italics"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 289,
                                                    columnNumber: 23
                                                }, this),
                                                c.status !== 'REJECTED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn adm-btn--ghost",
                                                    onClick: ()=>act(c, 'reject'),
                                                    disabled: busy,
                                                    children: c.status === 'APPROVED' ? 'Reject (unpublish)' : 'Reject'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 293,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn adm-btn--danger",
                                                    disabled: busy,
                                                    onClick: (e)=>{
                                                        deleteTrigger.current = e.currentTarget;
                                                        setConfirmDelete(c);
                                                    },
                                                    children: "Delete"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                                    lineNumber: 297,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                            lineNumber: 278,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                    lineNumber: 230,
                                    columnNumber: 19
                                }, this)
                            }, c.id, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 229,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 225,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                className: "adm-dialog",
                "aria-labelledby": "adm-dialog-title",
                "aria-describedby": "adm-dialog-desc",
                onClose: ()=>confirmDelete && closeDialog(),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "adm-dialog-title",
                        className: "adm-dialog__title",
                        children: "Delete comment"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 315,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "adm-dialog-desc",
                        children: "Are you sure you want to permanently delete this comment?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 316,
                        columnNumber: 9
                    }, this),
                    confirmDelete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-dialog__who",
                        children: [
                            confirmDelete.fullName,
                            confirmDelete.company ? ` · ${confirmDelete.company}` : ''
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 317,
                        columnNumber: 27
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "adm-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--ghost",
                                onClick: closeDialog,
                                autoFocus: true,
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 319,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--danger",
                                onClick: ()=>{
                                    const target = confirmDelete;
                                    setConfirmDelete(null);
                                    if (target) act(target, 'delete');
                                },
                                children: "Delete permanently"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                                lineNumber: 320,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                        lineNumber: 318,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/ModerationDashboard.tsx",
        lineNumber: 180,
        columnNumber: 5
    }, this);
}
_s(ModerationDashboard, "u7nRAeJ9dezQnuOu1MvuZyHUxvI=");
_c = ModerationDashboard;
var _c;
__turbopack_context__.k.register(_c, "ModerationDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/PortfolioAccessTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PortfolioAccessTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/portfolio-access.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
// e.g. "06 Oct 2026, 11:45" (UK time).
const WHEN = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/London'
});
const telHref = (mobile)=>`tel:${mobile.trim().startsWith('+') ? '+' : ''}${mobile.replace(/\D/g, '')}`;
/** The links a candidate added (validated absolute http(s) URLs on the server), labelled for the table. */ const links = (r)=>[
        [
            'LinkedIn',
            r.linkedinUrl
        ],
        [
            'Website',
            r.companyWebsite
        ],
        [
            'Portfolio',
            r.portfolioUrl
        ]
    ].filter((l)=>Boolean(l[1]));
/** The session's newest image file, for the list thumbnail (attachments are newest first). */ const latestImage = (r)=>r.attachments.find((f)=>f.mimeType.startsWith('image/'));
const EXPIRED_URL = `/admin/login?expired=1&next=${encodeURIComponent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_SESSIONS_PATH"])}`;
function PortfolioAccessTable({ initialRows, initialTotal, csrfToken }) {
    _s();
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialRows);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialTotal);
    // Re-sync when the server sends new rows. Adjusting state during render avoids the extra render an effect causes.
    const [synced, setSynced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        initialRows,
        initialTotal
    });
    if (synced.initialRows !== initialRows || synced.initialTotal !== initialTotal) {
        setSynced({
            initialRows,
            initialTotal
        });
        setRows(initialRows);
        setTotal(initialTotal);
    }
    const [confirming, setConfirming] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deletingId, setDeletingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trigger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const countHeading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Synchronous guard: state updates are async, so a fast double click could otherwise send two requests.
    const inFlight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Where focus goes once the dialog has closed. Closing a modal dialog returns focus to the element that opened
    // it, which no longer exists after a delete, so focus is moved only after the close.
    const focusAfterClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('trigger');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PortfolioAccessTable.useEffect": ()=>{
            const d = dialog.current;
            if (!d) return;
            if (confirming && !d.open) d.showModal();
            if (!confirming && d.open) {
                d.close();
                (focusAfterClose.current === 'heading' ? countHeading.current : trigger.current)?.focus();
            }
        }
    }["PortfolioAccessTable.useEffect"], [
        confirming
    ]);
    const ask = (row, button)=>{
        if (inFlight.current) return;
        trigger.current = button;
        setNotice(null);
        setConfirming(row);
    };
    /** Closes the dialog, returning focus to the row's Delete button (or, when the row is gone, the count). */ const close = (focus)=>{
        focusAfterClose.current = focus;
        setConfirming(null);
    };
    const cancel = ()=>{
        if (!inFlight.current) close('trigger');
    };
    const removeRow = (id)=>{
        setRows((list)=>list.filter((r)=>r.id !== id));
        setTotal((n)=>Math.max(0, n - 1));
        close('heading');
    };
    const confirmDelete = async ()=>{
        const row = confirming;
        if (!row || inFlight.current) return;
        inFlight.current = true;
        setDeletingId(row.id);
        try {
            const res = await fetch(`/api/admin/portfolio-access/${encodeURIComponent(row.id)}`, {
                method: 'DELETE',
                headers: {
                    'x-csrf-token': csrfToken
                },
                credentials: 'same-origin'
            });
            if (res.status === 401) {
                window.location.assign(EXPIRED_URL);
                return;
            }
            if (res.status === 404) {
                removeRow(row.id);
                setNotice({
                    kind: 'ok',
                    text: `${row.fullName}'s session had already been deleted. It has been removed from the list.`
                });
                return;
            }
            if (res.status === 403) {
                close('trigger');
                setNotice({
                    kind: 'err',
                    text: 'This request could not be verified. Please reload the page and try again.'
                });
                return;
            }
            if (!res.ok) throw new Error(String(res.status));
            removeRow(row.id);
            setNotice({
                kind: 'ok',
                text: `Deleted ${row.fullName}'s session and files permanently.`
            });
        } catch  {
            close('trigger');
            setNotice({
                kind: 'err',
                text: `${row.fullName}'s session could not be deleted. Please try again.`
            });
        } finally{
            inFlight.current = false;
            setDeletingId(null);
        }
    };
    const deleting = deletingId !== null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "adm-pa-title",
        className: "adm-pa",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-pa__head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "adm-pa-title",
                        className: "adm-pa__count",
                        ref: countHeading,
                        tabIndex: -1,
                        children: [
                            total,
                            " ",
                            total === 1 ? 'session' : 'sessions',
                            total > rows.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-muted",
                                children: [
                                    " · showing the latest ",
                                    rows.length
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                lineNumber: 142,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_SESSIONS_PATH"],
                        className: "adm-btn adm-btn--ghost",
                        prefetch: false,
                        children: "Refresh"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-notice-wrap",
                "aria-live": "polite",
                children: notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: notice.kind === 'ok' ? 'adm-notice' : 'adm-notice adm-notice--err',
                    role: notice.kind === 'err' ? 'alert' : undefined,
                    children: notice.text
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                    lineNumber: 148,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "adm-empty",
                children: "No sessions yet. They appear here when a candidate submits the Portfolio Access form."
            }, void 0, false, {
                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-card adm-table-wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "adm-table",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
                            className: "sr-only",
                            children: "Portfolio Access sessions, most recently submitted first"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                            lineNumber: 156,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Full Name"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 159,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Email"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 160,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Mobile"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 161,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Company"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 162,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Links"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 163,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "IP Address"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        "aria-sort": "descending",
                                        children: "Last Submitted"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 165,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "sr-only",
                                            children: "Actions"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 166,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                        lineNumber: 166,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                lineNumber: 158,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                            lineNumber: 157,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "row",
                                            "data-label": "Full Name",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminSessionPath"])(r.id),
                                                        className: "adm-name-link",
                                                        children: r.fullName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 175,
                                                        columnNumber: 23
                                                    }, this),
                                                    r.linkedinMemberId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-tag adm-tag--ok",
                                                        title: "Connected with LinkedIn",
                                                        children: "LinkedIn"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 176,
                                                        columnNumber: 46
                                                    }, this),
                                                    r.notificationStatus === 'FAILED' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-tag adm-tag--warn",
                                                        children: "Email not sent"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 61
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 174,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 173,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Email",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `mailto:${r.email}`,
                                                    children: r.email
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 48
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 180,
                                                columnNumber: 42
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 180,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Mobile",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: telHref(r.mobile),
                                                    children: r.mobile
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 49
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 181,
                                                columnNumber: 43
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 181,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Company",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    r.company || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-muted",
                                                        children: "—"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 184,
                                                        columnNumber: 37
                                                    }, this),
                                                    r.company && r.companyNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-sub",
                                                        children: [
                                                            "Company no. ",
                                                            r.companyNumber
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 185,
                                                        columnNumber: 56
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 183,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 182,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Links",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: links(r).length || r.attachments.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "adm-links",
                                                    children: [
                                                        links(r).map(([label, href])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: href,
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                "aria-label": `${r.fullName}'s ${label} (opens in a new tab)`,
                                                                children: label
                                                            }, label, false, {
                                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                                lineNumber: 193,
                                                                columnNumber: 29
                                                            }, this)),
                                                        r.attachments.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminSessionPath"])(r.id)}#files`,
                                                            className: "adm-files-link",
                                                            "aria-label": `${r.fullName}'s files: ${r.attachments.length}. Open the session.`,
                                                            children: [
                                                                latestImage(r) && // The newest image (e.g. a camera photo), through the authenticated file route.
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: `/api/admin/portfolio-access/files/${encodeURIComponent(latestImage(r).id)}?inline=1`,
                                                                    alt: "",
                                                                    loading: "lazy",
                                                                    className: "adm-files-link__thumb",
                                                                    onError: (e)=>{
                                                                        e.currentTarget.hidden = true;
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                                    lineNumber: 201,
                                                                    columnNumber: 33
                                                                }, this),
                                                                r.attachments.length === 1 ? '1 file' : `${r.attachments.length} files`
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                            lineNumber: 198,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 191,
                                                    columnNumber: 25
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "adm-muted",
                                                    children: "—"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 189,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 188,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "IP Address",
                                            className: "adm-mono",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: r.ipAddress ?? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "adm-muted",
                                                    children: "Not available"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 43
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 211,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 210,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Last Submitted",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                        dateTime: r.lastSubmittedAt,
                                                        children: WHEN.format(new Date(r.lastSubmittedAt))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 23
                                                    }, this),
                                                    r.submissionCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-sub",
                                                        children: [
                                                            r.submissionCount,
                                                            " submissions"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 49
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                lineNumber: 214,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 213,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "adm-table__actions",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminSessionPath"])(r.id),
                                                    className: "adm-btn adm-btn--ghost adm-btn--sm",
                                                    "aria-label": `Open ${r.fullName}'s session`,
                                                    children: "Open"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "adm-btn adm-btn--danger adm-btn--sm",
                                                    onClick: (e)=>ask(r, e.currentTarget),
                                                    disabled: deleting,
                                                    "aria-label": `Delete ${r.fullName}'s session`,
                                                    children: deletingId === r.id ? 'Deleting…' : 'Delete'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                            lineNumber: 219,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, r.id, true, {
                                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                    lineNumber: 171,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                            lineNumber: 169,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                    lineNumber: 155,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                lineNumber: 154,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                className: "adm-dialog",
                "aria-labelledby": "adm-pa-dialog-title",
                "aria-describedby": "adm-pa-dialog-desc",
                onCancel: (e)=>{
                    e.preventDefault();
                    cancel();
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "adm-pa-dialog-title",
                        className: "adm-dialog__title",
                        children: "Delete session"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "adm-pa-dialog-desc",
                        children: "This permanently removes the candidate's session and any files they sent. It can't be undone."
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this),
                    confirming && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-dialog__who",
                        children: [
                            confirming.fullName,
                            " · ",
                            confirming.email,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-sub",
                                children: WHEN.format(new Date(confirming.createdAt))
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                lineNumber: 253,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 251,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "adm-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--ghost",
                                onClick: cancel,
                                disabled: deleting,
                                autoFocus: true,
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--danger",
                                onClick: confirmDelete,
                                disabled: deleting,
                                "aria-busy": deleting || undefined,
                                children: deleting ? 'Deleting…' : 'Delete permanently'
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                        lineNumber: 256,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/PortfolioAccessTable.tsx",
        lineNumber: 138,
        columnNumber: 5
    }, this);
}
_s(PortfolioAccessTable, "W9EUHmOL9Wh+IEE8Swtk+PJnkeE=");
_c = PortfolioAccessTable;
var _c;
__turbopack_context__.k.register(_c, "PortfolioAccessTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/ResumeRequestsTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResumeRequestsTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/resume-access.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
// e.g. "06 Oct 2026, 11:45" (UK time).
const WHEN = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/London'
});
const fmt = (iso)=>iso ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
        dateTime: iso,
        children: WHEN.format(new Date(iso))
    }, void 0, false, {
        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
        lineNumber: 9,
        columnNumber: 44
    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "rq-dash",
        children: "—"
    }, void 0, false, {
        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
        lineNumber: 9,
        columnNumber: 103
    }, ("TURBOPACK compile-time value", void 0));
const SORTS = [
    {
        key: 'activity',
        label: 'Last activity'
    },
    {
        key: 'requested',
        label: 'Requested'
    },
    {
        key: 'company',
        label: 'Company A–Z'
    },
    {
        key: 'name',
        label: 'Name A–Z'
    },
    {
        key: 'status',
        label: 'Status'
    },
    {
        key: 'downloads',
        label: 'Most downloads'
    }
];
function ResumeRequestsTable({ initialRows, initialTotal, csrfToken }) {
    _s();
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialRows);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialTotal);
    // Re-sync when the server sends new rows. Adjusting state during render avoids the extra render an effect causes.
    const [synced, setSynced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        initialRows,
        initialTotal
    });
    if (synced.initialRows !== initialRows || synced.initialTotal !== initialTotal) {
        setSynced({
            initialRows,
            initialTotal
        });
        setRows(initialRows);
        setTotal(initialTotal);
    }
    // Expiry is judged against this clock; kept in state so render stays pure.
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "ResumeRequestsTable.useState": ()=>Date.now()
    }["ResumeRequestsTable.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResumeRequestsTable.useEffect": ()=>{
            const id = window.setInterval({
                "ResumeRequestsTable.useEffect.id": ()=>setNow(Date.now())
            }["ResumeRequestsTable.useEffect.id"], 60_000);
            return ({
                "ResumeRequestsTable.useEffect": ()=>window.clearInterval(id)
            })["ResumeRequestsTable.useEffect"];
        }
    }["ResumeRequestsTable.useEffect"], []);
    const [confirming, setConfirming] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deletingId, setDeletingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trigger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const countRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inFlight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false); // synchronous guard against double submits
    const focusAfterClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('trigger');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResumeRequestsTable.useEffect": ()=>{
            const d = dialog.current;
            if (!d) return;
            if (confirming && !d.open) d.showModal();
            if (!confirming && d.open) {
                d.close();
                (focusAfterClose.current === 'count' ? countRef.current : trigger.current)?.focus();
            }
        }
    }["ResumeRequestsTable.useEffect"], [
        confirming
    ]);
    const ask = (row, button)=>{
        if (inFlight.current) return;
        trigger.current = button;
        setNotice(null);
        setConfirming(row);
    };
    const close = (focus)=>{
        focusAfterClose.current = focus;
        setConfirming(null);
    };
    const cancel = ()=>{
        if (!inFlight.current) close('trigger');
    };
    const removeRow = (id)=>{
        setRows((list)=>list.filter((r)=>r.id !== id));
        setTotal((n)=>Math.max(0, n - 1));
        close('count');
    };
    const confirmDelete = async ()=>{
        const row = confirming;
        if (!row || inFlight.current) return;
        inFlight.current = true;
        setDeletingId(row.id);
        try {
            const res = await fetch(`/api/admin/resume/${encodeURIComponent(row.id)}`, {
                method: 'DELETE',
                headers: {
                    'x-csrf-token': csrfToken
                },
                credentials: 'same-origin'
            });
            if (res.status === 401) {
                window.location.assign(`/admin/login?expired=1&next=${encodeURIComponent('/admin/sessions')}`);
                return;
            }
            if (res.status === 404) {
                removeRow(row.id);
                setNotice({
                    kind: 'ok',
                    text: 'That résumé request had already been deleted. It has been removed from the list.'
                });
                return;
            }
            if (res.status === 403) {
                close('trigger');
                setNotice({
                    kind: 'err',
                    text: 'This request could not be verified. Please reload the page and try again.'
                });
                return;
            }
            if (!res.ok) throw new Error(String(res.status));
            removeRow(row.id);
            setNotice({
                kind: 'ok',
                text: 'Résumé request deleted successfully.'
            });
        } catch  {
            close('trigger');
            setNotice({
                kind: 'err',
                text: 'The résumé request could not be deleted. Please try again.'
            });
        } finally{
            inFlight.current = false;
            setDeletingId(null);
        }
    };
    const deleting = deletingId !== null;
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('All');
    const [from, setFrom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [to, setTo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [sort, setSort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('activity');
    const view = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ResumeRequestsTable.useMemo[view]": ()=>{
            const q = query.trim().toLowerCase();
            const start = from ? Date.parse(`${from}T00:00:00`) : null;
            const end = to ? Date.parse(`${to}T23:59:59`) : null;
            const withStatus = rows.map({
                "ResumeRequestsTable.useMemo[view].withStatus": (r)=>({
                        r,
                        s: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["displayStatus"])(r.status, r.expiresAt, now)
                    })
            }["ResumeRequestsTable.useMemo[view].withStatus"]);
            const list = withStatus.filter({
                "ResumeRequestsTable.useMemo[view].list": ({ r, s })=>{
                    if (status !== 'All' && s !== status) return false;
                    const t = Date.parse(r.createdAt);
                    if (start && t < start || end && t > end) return false;
                    return !q || [
                        r.fullName,
                        r.email,
                        r.company,
                        r.companyNumber ?? '',
                        r.ipAddress ?? ''
                    ].some({
                        "ResumeRequestsTable.useMemo[view].list": (v)=>v.toLowerCase().includes(q)
                    }["ResumeRequestsTable.useMemo[view].list"]);
                }
            }["ResumeRequestsTable.useMemo[view].list"]);
            const order = {
                "ResumeRequestsTable.useMemo[view].order": (a, b)=>{
                    switch(sort){
                        case 'requested':
                            return Date.parse(b.r.createdAt) - Date.parse(a.r.createdAt);
                        case 'company':
                            return a.r.company.localeCompare(b.r.company);
                        case 'name':
                            return a.r.fullName.localeCompare(b.r.fullName);
                        case 'status':
                            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISPLAY_STATUSES"].indexOf(a.s) - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISPLAY_STATUSES"].indexOf(b.s);
                        case 'downloads':
                            return b.r.downloadCount - a.r.downloadCount;
                        default:
                            return Date.parse(b.r.lastActivityAt) - Date.parse(a.r.lastActivityAt);
                    }
                }
            }["ResumeRequestsTable.useMemo[view].order"];
            return list.sort(order);
        }
    }["ResumeRequestsTable.useMemo[view]"], [
        rows,
        now,
        query,
        status,
        from,
        to,
        sort
    ]);
    const counts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ResumeRequestsTable.useMemo[counts]": ()=>{
            const c = {};
            rows.forEach({
                "ResumeRequestsTable.useMemo[counts]": (r)=>{
                    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["displayStatus"])(r.status, r.expiresAt, now);
                    c[s] = (c[s] ?? 0) + 1;
                }
            }["ResumeRequestsTable.useMemo[counts]"]);
            return c;
        }
    }["ResumeRequestsTable.useMemo[counts]"], [
        rows,
        now
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rq",
        "aria-labelledby": "rq-heading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rq-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "adm-kicker",
                                children: "RESUME DOWNLOADS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "rq-title",
                                id: "rq-heading",
                                children: "Résumé requests"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "adm-subtitle",
                                children: "Visitors who verified their email to download the résumé. No approval needed; this is the activity record."
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "rq-count",
                        role: "status",
                        ref: countRef,
                        tabIndex: -1,
                        children: [
                            view.length,
                            " of ",
                            total,
                            " shown"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-notice-wrap",
                "aria-live": "polite",
                children: notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: notice.kind === 'ok' ? 'adm-notice' : 'adm-notice adm-notice--err',
                    role: notice.kind === 'err' ? 'alert' : undefined,
                    children: notice.text
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                    lineNumber: 142,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rq-controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "rq-control rq-control--grow",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Search"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 146,
                                columnNumber: 56
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "search",
                                value: query,
                                onChange: (e)=>setQuery(e.target.value),
                                placeholder: "Name, email, company, number or IP"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "rq-control",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "From"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 149,
                                columnNumber: 39
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "date",
                                value: from,
                                max: to || undefined,
                                onChange: (e)=>setFrom(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 149,
                                columnNumber: 56
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "rq-control",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "To"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 150,
                                columnNumber: 39
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "date",
                                value: to,
                                min: from || undefined,
                                onChange: (e)=>setTo(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 150,
                                columnNumber: 54
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "rq-control",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Sort by"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 151,
                                columnNumber: 39
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: sort,
                                onChange: (e)=>setSort(e.target.value),
                                children: SORTS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: s.key,
                                        children: s.label
                                    }, s.key, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 152,
                                        columnNumber: 103
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-filters",
                role: "group",
                "aria-label": "Filter by status",
                children: [
                    'All',
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$resume$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISPLAY_STATUSES"]
                ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "adm-filter",
                        "aria-pressed": status === s,
                        onClick: ()=>setStatus(s),
                        children: [
                            s,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-filter__count",
                                children: s === 'All' ? rows.length : counts[s] ?? 0
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 159,
                                columnNumber: 16
                            }, this)
                        ]
                    }, s, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 158,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            view.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "adm-empty",
                children: rows.length === 0 ? 'No résumé requests yet.' : 'No requests match these filters.'
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 165,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-table-wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "adm-table rq-table",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
                            className: "sr-only",
                            children: "Résumé requests"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                            lineNumber: 169,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Candidate"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 172,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Status"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 172,
                                        columnNumber: 47
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Requested"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 172,
                                        columnNumber: 74
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Verified"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 172,
                                        columnNumber: 104
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Downloaded"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 173,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Access"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 173,
                                        columnNumber: 48
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Last activity"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 173,
                                        columnNumber: 75
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Source"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 173,
                                        columnNumber: 109
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Actions"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                        lineNumber: 173,
                                        columnNumber: 136
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 171,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                            lineNumber: 170,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: view.map(({ r, s })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "row",
                                            "data-label": "Candidate",
                                            children: [
                                                r.fullName,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: `mailto:${r.email}`,
                                                        children: r.email
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 46
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: r.company
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 21
                                                }, this),
                                                r.companyNumber ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: [
                                                        "Company no. ",
                                                        r.companyNumber,
                                                        r.companyStatus ? ` · ${r.companyStatus}` : '',
                                                        r.companyLocation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "rq-sub rq-sub--addr",
                                                            children: r.companyLocation
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                            lineNumber: 186,
                                                            columnNumber: 47
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 184,
                                                    columnNumber: 23
                                                }, this) : null,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-source",
                                                    "data-source": r.companySource,
                                                    children: r.companySource === 'companies_house' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            "Companies House · Live",
                                                            r.companyVerifiedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    " · ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                                        dateTime: r.companyVerifiedAt,
                                                                        children: WHEN.format(new Date(r.companyVerifiedAt))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                                        lineNumber: 190,
                                                                        columnNumber: 117
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                                lineNumber: 190,
                                                                columnNumber: 112
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 64
                                                    }, this) : r.companySource === 'company_database' ? 'Company database · Cached (not checked live)' : 'Entered manually'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 189,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 179,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Status",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rq-status",
                                                "data-status": s.toLowerCase().replace(/\s/g, '-'),
                                                children: s
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                lineNumber: 194,
                                                columnNumber: 43
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 194,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Requested",
                                            children: fmt(r.createdAt)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 195,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Verified",
                                            children: fmt(r.verifiedAt)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 196,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Downloaded",
                                            children: [
                                                fmt(r.lastDownloadedAt),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: [
                                                        r.downloadCount,
                                                        " download",
                                                        r.downloadCount === 1 ? '' : 's'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 72
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 197,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Access",
                                            children: [
                                                [
                                                    r.deviceType,
                                                    r.os,
                                                    r.browser
                                                ].filter(Boolean).join(' · ') || 'Unknown',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: r.deviceModel ?? 'Unknown device model'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rq-sub",
                                                    children: [
                                                        "IP ",
                                                        r.ipAddress ?? 'not available'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                    lineNumber: 201,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 198,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Last activity",
                                            children: fmt(r.lastActivityAt)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 203,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Source",
                                            children: r.source
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 204,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            "data-label": "Actions",
                                            className: "adm-table__actions",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "adm-btn adm-btn--danger adm-btn--sm",
                                                onClick: (e)=>ask(r, e.currentTarget),
                                                disabled: deleting,
                                                "aria-label": `Delete résumé request from ${r.fullName}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        "aria-hidden": "true",
                                                        width: "14",
                                                        height: "14",
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        style: {
                                                            marginRight: 6,
                                                            verticalAlign: '-2px'
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                            lineNumber: 214,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                        lineNumber: 213,
                                                        columnNumber: 23
                                                    }, this),
                                                    deletingId === r.id ? 'Deleting…' : 'Delete'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                                lineNumber: 206,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                            lineNumber: 205,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, r.id, true, {
                                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                    lineNumber: 178,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                            lineNumber: 176,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                    lineNumber: 168,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 167,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                className: "adm-dialog",
                "aria-labelledby": "rq-dialog-title",
                "aria-describedby": "rq-dialog-desc",
                onCancel: (e)=>{
                    e.preventDefault();
                    cancel();
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "rq-dialog-title",
                        className: "adm-dialog__title",
                        children: "Delete Résumé Request?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "rq-dialog-desc",
                        children: "Are you sure you want to delete this résumé request? This action cannot be undone."
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    confirming && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "adm-dialog__who",
                        children: [
                            confirming.fullName,
                            " · ",
                            confirming.company,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "adm-sub",
                                children: WHEN.format(new Date(confirming.createdAt))
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 238,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 236,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "adm-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--ghost",
                                onClick: cancel,
                                disabled: deleting,
                                autoFocus: true,
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "adm-btn adm-btn--danger",
                                onClick: confirmDelete,
                                disabled: deleting,
                                "aria-busy": deleting || undefined,
                                children: deleting ? 'Deleting…' : 'Delete Request'
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/ResumeRequestsTable.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
_s(ResumeRequestsTable, "P30CO+PR0BjwSIbIhtgmTdEhryg=");
_c = ResumeRequestsTable;
var _c;
__turbopack_context__.k.register(_c, "ResumeRequestsTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/SessionFiles.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SessionFiles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileTextIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileTextIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/portfolio-access.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const WHEN = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/London'
});
/** Every file is read through the authenticated admin route; there is no public storage URL. */ const fileUrl = (id, inline = false)=>`/api/admin/portfolio-access/files/${encodeURIComponent(id)}${inline ? '?inline=1' : ''}`;
function SessionFiles({ files, candidate, lastSubmittedAt }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "adm-files",
        id: "files",
        "aria-labelledby": "adm-s-files",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "adm-s-files",
                className: "adm-panel__title",
                children: [
                    "Files ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "adm-muted",
                        children: [
                            "(",
                            files.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                        lineNumber: 27,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            files.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "adm-empty",
                children: [
                    candidate,
                    " hasn't sent any files."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                lineNumber: 30,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "adm-file-list",
                children: files.map((f)=>{
                    const previewable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPreviewable"])(f.mimeType);
                    const image = f.mimeType.startsWith('image/');
                    const showing = open === f.id;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "adm-card adm-file",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "adm-file__row",
                                children: [
                                    image ? // Served by the authenticated route; lazy, so a long list doesn't load every image at once.
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        className: "adm-file__thumb",
                                        src: fileUrl(f.id, true),
                                        alt: "",
                                        loading: "lazy",
                                        onError: (e)=>{
                                            e.currentTarget.style.visibility = 'hidden';
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                        lineNumber: 42,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "adm-file__icon",
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileTextIcon$3e$__["FileTextIcon"], {}, void 0, false, {
                                            fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                            lineNumber: 44,
                                            columnNumber: 73
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                        lineNumber: 44,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "adm-file__meta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "adm-file__name",
                                                children: [
                                                    f.filename,
                                                    f.createdAt === lastSubmittedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "adm-tag adm-tag--ok",
                                                        children: "Latest submission"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 50,
                                                        columnNumber: 59
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                lineNumber: 47,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "adm-file__info",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$portfolio$2d$access$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["attachmentTypeLabel"])(f.mimeType)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 53,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatBytes"])(f.size)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 54,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            "Uploaded ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                                                dateTime: f.createdAt,
                                                                children: WHEN.format(new Date(f.createdAt))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                                lineNumber: 55,
                                                                columnNumber: 38
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 55,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: f.source === 'camera' ? 'Camera photo' : 'Upload'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 56,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                lineNumber: 52,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                        lineNumber: 46,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "adm-file__actions",
                                        children: [
                                            previewable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "adm-btn adm-btn--ghost adm-btn--sm",
                                                "aria-expanded": showing,
                                                "aria-controls": `adm-preview-${f.id}`,
                                                onClick: ()=>setOpen(showing ? null : f.id),
                                                children: showing ? 'Hide preview' : 'Preview'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                lineNumber: 61,
                                                columnNumber: 23
                                            }, this),
                                            previewable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "adm-btn adm-btn--ghost adm-btn--sm",
                                                href: fileUrl(f.id, true),
                                                target: "_blank",
                                                rel: "noopener",
                                                children: [
                                                    "View",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sr-only",
                                                        children: [
                                                            " ",
                                                            f.filename,
                                                            " in a new tab"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 73,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                lineNumber: 72,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "adm-btn adm-btn--sm",
                                                href: fileUrl(f.id),
                                                download: f.filename,
                                                children: [
                                                    "Download",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sr-only",
                                                        children: [
                                                            " ",
                                                            f.filename
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                        lineNumber: 77,
                                                        columnNumber: 31
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                                lineNumber: 76,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                        lineNumber: 59,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                lineNumber: 39,
                                columnNumber: 17
                            }, this),
                            showing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "adm-file__preview",
                                id: `adm-preview-${f.id}`,
                                children: image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: fileUrl(f.id, true),
                                    alt: `${f.filename}, sent by ${candidate}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                    lineNumber: 84,
                                    columnNumber: 23
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                    src: fileUrl(f.id, true),
                                    title: `Preview of ${f.filename}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                    lineNumber: 86,
                                    columnNumber: 23
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                                lineNumber: 82,
                                columnNumber: 19
                            }, this)
                        ]
                    }, f.id, true, {
                        fileName: "[project]/src/components/admin/SessionFiles.tsx",
                        lineNumber: 38,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/admin/SessionFiles.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/SessionFiles.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(SessionFiles, "3gHT60S3lHEhyYybFcB05ha95j4=");
_c = SessionFiles;
var _c;
__turbopack_context__.k.register(_c, "SessionFiles");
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
"[project]/src/components/comments/VerifiedBadge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VerifiedBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const VerifiedBadgeIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "100%",
        height: "100%",
        viewBox: "0 0 24 24",
        fill: "none",
        shapeRendering: "geometricPrecision",
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M9 12L11 14L15.5 9.5M7.33377 3.8187C8.1376 3.75455 8.90071 3.43846 9.51447 2.91542C10.9467 1.69486 13.0533 1.69486 14.4855 2.91542C15.0993 3.43846 15.8624 3.75455 16.6662 3.8187C18.5421 3.96839 20.0316 5.45794 20.1813 7.33377C20.2455 8.1376 20.5615 8.90071 21.0846 9.51447C22.3051 10.9467 22.3051 13.0533 21.0846 14.4855C20.5615 15.0993 20.2455 15.8624 20.1813 16.6662C20.0316 18.5421 18.5421 20.0316 16.6662 20.1813C15.8624 20.2455 15.0993 20.5615 14.4855 21.0846C13.0533 22.3051 10.9467 22.3051 9.51447 21.0846C8.90071 20.5615 8.1376 20.2455 7.33377 20.1813C5.45794 20.0316 3.96839 18.5421 3.8187 16.6662C3.75455 15.8624 3.43846 15.0993 2.91542 14.4855C1.69486 13.0533 1.69486 10.9467 2.91542 9.51447C3.43846 8.90071 3.75455 8.1376 3.8187 7.33377C3.96839 5.45794 5.45794 3.96839 7.33377 3.8187Z",
            stroke: "currentColor",
            strokeWidth: "2.2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/comments/VerifiedBadge.tsx",
            lineNumber: 3,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/comments/VerifiedBadge.tsx",
        lineNumber: 2,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = VerifiedBadgeIcon;
function VerifiedBadge({ label = 'Verified comment', solid = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `cm-verified${solid ? ' cm-verified--solid' : ''}`,
        role: "img",
        "aria-label": label,
        title: label,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VerifiedBadgeIcon, {}, void 0, false, {
            fileName: "[project]/src/components/comments/VerifiedBadge.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/comments/VerifiedBadge.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c1 = VerifiedBadge;
var _c, _c1;
__turbopack_context__.k.register(_c, "VerifiedBadgeIcon");
__turbopack_context__.k.register(_c1, "VerifiedBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/BackgroundOrbs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Fixed, blurred decorative colour fields behind the page. The orbs sit partly off-screen, so a
 * fixed, clipped layer holds them: off-screen parts can't widen the page (iOS Safari can pan
 * sideways to fixed content that overflows).
 */ __turbopack_context__.s([
    "default",
    ()=>BackgroundOrbs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function BackgroundOrbs() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "orbs",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "orb orb-one"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/BackgroundOrbs.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "orb orb-two"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/BackgroundOrbs.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/BackgroundOrbs.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = BackgroundOrbs;
var _c;
__turbopack_context__.k.register(_c, "BackgroundOrbs");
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
"[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript) <export default as ThemeToggle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeToggle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript)");
}),
"[project]/src/components/layout/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
// AppFooter is a server component; it is imported directly (app/layout.tsx), so client components that use this
// barrel (ThemeToggle in the admin dashboard) never pull it and its icon set into the browser.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$BackgroundOrbs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/BackgroundOrbs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/SiteHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/ThemeToggle.tsx [app-client] (ecmascript)");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/rubber-segment.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RubberSegment",
    ()=>RubberSegment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// Adapted from Vue Bits "RubberSegment" (https://vue-bits.dev/r/RubberSegment.json), ported from
// Vue + motion-v to React + motion/react. Same thumb motion: on a change the thumb first stretches
// to span old and new item, the leading edge springs onto the target, and the trailing edge
// overshoots by `squash` px before settling. The active labels are a second, aria-hidden copy
// clipped to the thumb, so text colour flips crisply under it. Changes for this portfolio:
// - built for navigation: items are buttons that report a selection; the current item is set from
//   outside (`value`, e.g. scroll position) and the thumb travels whenever it changes
// - no dragging/flicking (not useful in a nav bar), no icons, styles in project CSS (`rs-*`)
// - `aria-current` marks the current item; the thumb is decorative
// - under prefers-reduced-motion the thumb moves without stretch or spring
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-reduced-motion-safe.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const EASE_OUT = [
    0.23,
    1,
    0.32,
    1
];
const SPRING_UI = {
    type: "spring",
    duration: 0.3,
    bounce: 0
};
const SPRING_RELAX = {
    type: "spring",
    duration: 0.16,
    bounce: 0
};
const DILATE = 0.19;
const HANDOFF = 0.15;
function RubberSegment({ items, value, onSelect, stretch = 100, squash = 3, className, current = "location" }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"])();
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const itemEls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const slots = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const index = Math.max(0, items.findIndex((i)=>i.value === value));
    const committed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(index);
    const gen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const handoff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    const edgeL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const edgeR = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    // Huge until measured, so the clip hides the thumb entirely before the first layout (no flash
    // of a fully filled bar in the server-rendered page); CSS highlights the current item meanwhile.
    const innerW = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(1e5);
    const clipPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])([
        edgeL,
        edgeR,
        innerW
    ], {
        "RubberSegment.useTransform[clipPath]": ([l, r, w])=>`inset(0 ${Math.max(0, w - r)}px 0 ${Math.max(0, l)}px round var(--rs-thumb-radius))`
    }["RubberSegment.useTransform[clipPath]"]);
    const jumpTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RubberSegment.useCallback[jumpTo]": (i)=>{
            const s = slots.current[i];
            if (!s) return;
            clearTimeout(handoff.current);
            gen.current += 1;
            edgeL.jump(s.l);
            edgeR.jump(s.r);
        }
    }["RubberSegment.useCallback[jumpTo]"], [
        edgeL,
        edgeR
    ]);
    const measure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RubberSegment.useCallback[measure]": ()=>{
            const track = trackRef.current;
            if (!track) return;
            const rect = track.getBoundingClientRect();
            const inset = parseFloat(getComputedStyle(track).paddingLeft) || 0;
            slots.current = items.map({
                "RubberSegment.useCallback[measure]": (_, i)=>{
                    const r = itemEls.current[i]?.getBoundingClientRect();
                    return r ? {
                        l: r.left - rect.left - inset,
                        r: r.right - rect.left - inset
                    } : {
                        l: 0,
                        r: 0
                    };
                }
            }["RubberSegment.useCallback[measure]"]);
            innerW.set(rect.width - inset * 2);
            jumpTo(committed.current);
            track.dataset.ready = "";
        }
    }["RubberSegment.useCallback[measure]"], [
        items,
        innerW,
        jumpTo
    ]);
    // Measure before paint, then again on resize and once web fonts settle.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "RubberSegment.useLayoutEffect": ()=>{
            measure();
            const track = trackRef.current;
            if (!track) return;
            const ro = new ResizeObserver(measure);
            ro.observe(track);
            document.fonts?.ready.then(measure);
            return ({
                "RubberSegment.useLayoutEffect": ()=>ro.disconnect()
            })["RubberSegment.useLayoutEffect"];
        }
    }["RubberSegment.useLayoutEffect"], [
        measure
    ]);
    const land = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RubberSegment.useCallback[land]": (to)=>{
            const b = slots.current[to];
            if (!b) return;
            const g = ++gen.current;
            const dir = Math.sign((b.l + b.r) / 2 - (edgeL.get() + edgeR.get()) / 2) || 1;
            const [lead, leadTo, trail, trailTo] = dir > 0 ? [
                edgeR,
                b.r,
                edgeL,
                b.l
            ] : [
                edgeL,
                b.l,
                edgeR,
                b.r
            ];
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(lead, leadTo, SPRING_UI);
            if (squash <= 0) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(trail, trailTo, SPRING_UI);
                return;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(trail, trailTo + dir * squash, SPRING_UI).then({
                "RubberSegment.useCallback[land]": ()=>{
                    if (gen.current === g) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(trail, trailTo, SPRING_RELAX);
                }
            }["RubberSegment.useCallback[land]"]);
        }
    }["RubberSegment.useCallback[land]"], [
        edgeL,
        edgeR,
        squash
    ]);
    const travel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RubberSegment.useCallback[travel]": (from, to)=>{
            const a = slots.current[from];
            const b = slots.current[to];
            if (!a || !b) return;
            clearTimeout(handoff.current);
            gen.current += 1;
            if (reduce) {
                edgeL.jump(b.l);
                edgeR.jump(b.r);
                return;
            }
            const u = stretch / 100;
            const tween = {
                duration: DILATE,
                ease: EASE_OUT
            };
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(edgeL, b.l + (Math.min(a.l, b.l) - b.l) * u, tween);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(edgeR, b.r + (Math.max(a.r, b.r) - b.r) * u, tween);
            handoff.current = setTimeout({
                "RubberSegment.useCallback[travel]": ()=>land(to)
            }["RubberSegment.useCallback[travel]"], HANDOFF * 1000);
        }
    }["RubberSegment.useCallback[travel]"], [
        reduce,
        stretch,
        edgeL,
        edgeR,
        land
    ]);
    // The current item comes from outside (a click, or the section scrolled into view): travel to it.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RubberSegment.useEffect": ()=>{
            if (committed.current === index) return;
            const from = committed.current;
            committed.current = index;
            travel(from, index);
        }
    }["RubberSegment.useEffect"], [
        index,
        travel
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RubberSegment.useEffect": ()=>({
                "RubberSegment.useEffect": ()=>{
                    clearTimeout(handoff.current);
                    edgeL.stop();
                    edgeR.stop();
                }
            })["RubberSegment.useEffect"]
    }["RubberSegment.useEffect"], [
        edgeL,
        edgeR
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: trackRef,
        className: `rs${className ? ` ${className}` : ""}`,
        children: [
            items.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: (el)=>{
                        itemEls.current[i] = el;
                    },
                    type: "button",
                    className: "rs-item",
                    "aria-current": i === index ? current : undefined,
                    onClick: ()=>onSelect(item.value),
                    children: item.label
                }, item.value, false, {
                    fileName: "[project]/src/components/ui/rubber-segment.tsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                className: "rs-thumb",
                "aria-hidden": "true",
                style: {
                    clipPath
                },
                children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rs-item rs-item--ghost",
                        children: item.label
                    }, item.value, false, {
                        fileName: "[project]/src/components/ui/rubber-segment.tsx",
                        lineNumber: 154,
                        columnNumber: 30
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/rubber-segment.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/rubber-segment.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
_s(RubberSegment, "logQO0ANah0rw/z9JMJq+VHmkmM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$reduced$2d$motion$2d$safe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotionSafe"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c = RubberSegment;
var _c;
__turbopack_context__.k.register(_c, "RubberSegment");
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
"[project]/src/data/profile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Approved professional profile. The single source for the About copy, site and social metadata, JSON-LD,
 * the native app and the GitHub bio, so wording is never maintained in more than one place.
 */ __turbopack_context__.s([
    "profile",
    ()=>profile,
    "profileDescription",
    ()=>profileDescription
]);
const profile = {
    name: 'Dominic Wokorach Olanya',
    /** Display name used in the hero and About heading. */ shortName: 'DOMINIC',
    jobTitle: 'Software Developer',
    location: 'London, United Kingdom',
    headline: 'Software Developer | Frontend & Full-Stack Development | React, TypeScript, Next.js & Python | Accessibility, UI/UX & CI/CD',
    /** Paragraphs, in reading order. */ summary: [
        'Software Developer with experience in frontend engineering, digital transformation, accessible web applications and full-stack development.',
        'Experienced in building responsive, user-focused applications using React, TypeScript, JavaScript, Next.js and Python, with practical experience in REST APIs, AWS microservices, design systems, software testing and CI/CD workflows.',
        'Professional experience includes software engineering and digital innovation at Sky and Lloyds Banking Group, alongside freelance development across transaction monitoring, project management, HR dashboards and digital media applications.',
        'Focused on accessibility, application performance, maintainable architecture, user experience and continuous professional development.'
    ],
    /** GitHub profile bio. GitHub's limit is 160 characters; checked in tests/profile-data.test.ts. */ githubBio: 'Software Developer | React, TypeScript, Next.js & Python | Accessible web applications, full-stack development, UI/UX & CI/CD.',
    links: {
        linkedin: 'https://www.linkedin.com/in/dominic-w-3673523b/',
        github: 'https://github.com/domwokorach',
        portfolio: 'https://www.dominicwokorach.me'
    }
};
const profileDescription = 'Software Developer in London: accessible, responsive frontend and full-stack applications with React, TypeScript, Next.js and Python. Experience at Sky and Lloyds Banking Group.';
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
"[project]/src/lib/contact.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Contact form rules shared by the browser form and the /api/contact route.
// The server re-runs every check; client validation is only for fast feedback.
__turbopack_context__.s([
    "ACCEPTED_EXTENSIONS",
    ()=>ACCEPTED_EXTENSIONS,
    "ACCEPT_ATTR",
    ()=>ACCEPT_ATTR,
    "CONTENT_TYPES",
    ()=>CONTENT_TYPES,
    "FILE_TOO_LARGE",
    ()=>FILE_TOO_LARGE,
    "MAX_FILE_BYTES",
    ()=>MAX_FILE_BYTES,
    "MAX_UPLOAD_BYTES",
    ()=>MAX_UPLOAD_BYTES,
    "MESSAGE_MAX",
    ()=>MESSAGE_MAX,
    "MESSAGE_MIN",
    ()=>MESSAGE_MIN,
    "PROJECT_TYPES",
    ()=>PROJECT_TYPES,
    "extensionOf",
    ()=>extensionOf,
    "fileTooLarge",
    ()=>fileTooLarge,
    "formatBytes",
    ()=>formatBytes,
    "matchesSignature",
    ()=>matchesSignature,
    "safeFilename",
    ()=>safeFilename,
    "validateField",
    ()=>validateField,
    "validateFields",
    ()=>validateFields,
    "validateFile",
    ()=>validateFile
]);
const PROJECT_TYPES = [
    'Website Development',
    'Web Application',
    'Full Stack Development',
    'Frontend Development',
    'Backend / API Development',
    'AI Application',
    'UI / UX Implementation',
    'Accessibility Improvement',
    'Performance Optimisation',
    'Consulting',
    'Recruitment',
    'Hiring Manager',
    'Other'
];
const MESSAGE_MAX = 2500;
const MESSAGE_MIN = 10;
const MAX_FILE_BYTES = 4 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [
    '.pdf',
    '.doc',
    '.docx',
    '.png',
    '.jpg',
    '.jpeg',
    '.webp'
];
const ACCEPT_ATTR = ACCEPTED_EXTENSIONS.join(',');
const fileTooLarge = (max)=>`Please upload a file smaller than ${max / 1024 / 1024} MB.`;
const FILE_TOO_LARGE = fileTooLarge(MAX_FILE_BYTES);
_c = FILE_TOO_LARGE;
const CONTENT_TYPES = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp'
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// International-friendly: optional +, digits, spaces, dashes, dots and brackets.
const PHONE = /^\+?[\d\s\-().]+$/;
function validateField(field, raw) {
    const value = raw.trim();
    switch(field){
        case 'fullName':
            if (value.length < 2) return 'Please enter your full name.';
            if (value.length > 100) return 'Please keep your name under 100 characters.';
            return;
        case 'email':
            if (!value) return 'Please enter your email address.';
            if (value.length > 254 || !EMAIL.test(value)) return 'Please enter a valid email address.';
            return;
        case 'mobileNumber':
            {
                if (!value) return; // optional
                const digits = value.replace(/\D/g, '').length;
                if (!PHONE.test(value) || digits < 6 || digits > 15) return 'Please enter a valid phone number, including the country code if outside the UK.';
                return;
            }
        case 'company':
            if (value.length > 120) return 'Please keep the company name under 120 characters.';
            return;
        case 'projectType':
            if (!PROJECT_TYPES.includes(value)) return 'Please choose a project type.';
            return;
        case 'message':
            if (!value) return 'Please enter a message.';
            if (value.length < MESSAGE_MIN) return `Please add a little more detail (at least ${MESSAGE_MIN} characters).`;
            if (value.length > MESSAGE_MAX) return `Please keep your message under ${MESSAGE_MAX.toLocaleString('en-GB')} characters.`;
            return;
    }
}
function validateFields(fields) {
    const errors = {};
    for (const key of Object.keys(fields)){
        const error = validateField(key, fields[key]);
        if (error) errors[key] = error;
    }
    return errors;
}
const extensionOf = (name)=>{
    const dot = name.lastIndexOf('.');
    return dot === -1 ? '' : name.slice(dot).toLowerCase();
};
function validateFile(file, max = MAX_UPLOAD_BYTES) {
    if (!ACCEPTED_EXTENSIONS.includes(extensionOf(file.name))) {
        return 'Please upload a PDF, DOC, DOCX, PNG, JPG or WEBP file.';
    }
    if (file.size === 0) return 'That file appears to be empty.';
    if (file.size > max) return fileTooLarge(max);
}
function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function safeFilename(name) {
    const base = name.split(/[\\/]/).pop() ?? 'attachment';
    const ext = extensionOf(base);
    const stem = base.slice(0, base.length - ext.length).replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || 'attachment';
    return `${stem}${ext}`;
}
function matchesSignature(name, bytes) {
    const starts = (...sig)=>sig.every((b, i)=>bytes[i] === b);
    switch(extensionOf(name)){
        case '.pdf':
            return starts(0x25, 0x50, 0x44, 0x46); // %PDF
        case '.png':
            return starts(0x89, 0x50, 0x4e, 0x47);
        case '.jpg':
        case '.jpeg':
            return starts(0xff, 0xd8, 0xff);
        case '.webp':
            return starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50; // RIFF....WEBP
        case '.docx':
            return starts(0x50, 0x4b, 0x03, 0x04); // ZIP container
        case '.doc':
            return starts(0xd0, 0xcf, 0x11, 0xe0); // OLE2 container
        default:
            return false;
    }
}
var _c;
__turbopack_context__.k.register(_c, "FILE_TOO_LARGE");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/portfolio-access.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Portfolio Access form rules shared by the browser form and the /api/portfolio-access route.
// The server re-runs every check and is the final authority; client validation is only for fast feedback.
/** Admin → Sessions (/admin/portfolio-access redirects here) and one candidate's session page. */ __turbopack_context__.s([
    "ACCESS_FIELDS",
    ()=>ACCESS_FIELDS,
    "ACCESS_LIMITS",
    ()=>ACCESS_LIMITS,
    "ADMIN_SESSIONS_PATH",
    ()=>ADMIN_SESSIONS_PATH,
    "ATTACHMENT_ACCEPT",
    ()=>ATTACHMENT_ACCEPT,
    "ATTACHMENT_DOCUMENT_EXTENSIONS",
    ()=>ATTACHMENT_DOCUMENT_EXTENSIONS,
    "ATTACHMENT_ERRORS",
    ()=>ATTACHMENT_ERRORS,
    "ATTACHMENT_EXTENSIONS",
    ()=>ATTACHMENT_EXTENSIONS,
    "ATTACHMENT_IMAGE_MAX_SIDE",
    ()=>ATTACHMENT_IMAGE_MAX_SIDE,
    "ATTACHMENT_MAX_BYTES",
    ()=>ATTACHMENT_MAX_BYTES,
    "adminSessionPath",
    ()=>adminSessionPath,
    "attachmentProblem",
    ()=>attachmentProblem,
    "attachmentTypeLabel",
    ()=>attachmentTypeLabel,
    "cleanAccess",
    ()=>cleanAccess,
    "isAttachmentDocument",
    ()=>isAttachmentDocument,
    "isLinkedInProfile",
    ()=>isLinkedInProfile,
    "isPreviewable",
    ()=>isPreviewable,
    "normaliseUrl",
    ()=>normaliseUrl,
    "validateAccess",
    ()=>validateAccess,
    "validateAccessField",
    ()=>validateAccessField
]);
const ADMIN_SESSIONS_PATH = '/admin/sessions';
const adminSessionPath = (id)=>`${ADMIN_SESSIONS_PATH}/${encodeURIComponent(id)}`;
const ACCESS_FIELDS = [
    'fullName',
    'email',
    'mobile',
    'company',
    'linkedin',
    'companyWebsite',
    'portfolio'
];
const ACCESS_LIMITS = {
    fullName: 100,
    email: 254,
    mobile: 24,
    company: 120,
    linkedin: 300,
    companyWebsite: 300,
    portfolio: 300
};
const URL_FIELDS = new Set([
    'linkedin',
    'companyWebsite',
    'portfolio'
]);
function normaliseUrl(raw) {
    const value = raw.trim();
    if (!value || /\s/.test(value)) return null;
    try {
        const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
        if (url.username || url.password || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)) return null;
        url.hash = '';
        return url.href.length <= 300 ? url.href : null;
    } catch  {
        return null;
    }
}
function isLinkedInProfile(href) {
    const url = new URL(href);
    return /(^|\.)linkedin\.com$/i.test(url.hostname) && /^\/(in|pub)\/[^/]+/i.test(url.pathname);
}
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// International-friendly: optional leading +, then digits, spaces, dashes, dots and brackets
// ("07700 900123", "+44 7700 900123", "+1 (415) 555-0100", "0049 151 23456789").
const PHONE = /^\+?[\d\s\-().]+$/;
// Control characters never belong in these single-line fields.
const CONTROL = /[\u0000-\u001f\u007f]/;
function validateAccessField(field, raw) {
    const value = raw.trim();
    if (value.length > ACCESS_LIMITS[field]) {
        return field === 'company' ? `Please keep the company name under ${ACCESS_LIMITS.company} characters.` : field === 'fullName' ? `Please keep your name under ${ACCESS_LIMITS.fullName} characters.` : field === 'email' ? 'Please enter a valid email address.' : URL_FIELDS.has(field) ? 'Please use a shorter web address.' : 'Please enter a valid mobile number, including the country code if outside the UK.';
    }
    if (CONTROL.test(value)) return 'Please remove any unusual characters.';
    switch(field){
        case 'fullName':
            if (!value) return 'Please enter your full name.';
            if (value.length < 2) return 'Please enter your full name.';
            return;
        case 'email':
            if (!value) return 'Please enter your email address.';
            if (!EMAIL.test(value)) return 'Please enter a valid email address, like name@company.com.';
            return;
        case 'mobile':
            {
                if (!value) return 'Please enter your mobile number.';
                // 7–15 digits covers UK and international numbers (E.164 allows at most 15).
                const digits = value.replace(/\D/g, '').length;
                if (!PHONE.test(value) || digits < 7 || digits > 15) {
                    return 'Please enter a valid mobile number, including the country code if outside the UK.';
                }
                return;
            }
        case 'company':
            return; // optional, like the contact form's Company field
        case 'linkedin':
        case 'companyWebsite':
        case 'portfolio':
            {
                if (!value) return; // optional
                const href = normaliseUrl(value);
                if (!href) return 'Please enter a valid web address, like https://example.com.';
                if (field === 'linkedin' && !isLinkedInProfile(href)) {
                    return 'Please enter your LinkedIn profile link, like https://www.linkedin.com/in/your-name.';
                }
                return;
            }
    }
}
function validateAccess(fields) {
    const errors = {};
    for (const key of ACCESS_FIELDS){
        const error = validateAccessField(key, fields[key]);
        if (error) errors[key] = error;
    }
    return errors;
}
function cleanAccess(fields) {
    const tidy = (s)=>s.replace(/\s+/g, ' ').trim();
    const link = (s)=>normaliseUrl(s) ?? '';
    return {
        fullName: tidy(fields.fullName),
        email: fields.email.trim(),
        mobile: tidy(fields.mobile),
        company: tidy(fields.company),
        linkedin: link(fields.linkedin),
        companyWebsite: link(fields.companyWebsite),
        portfolio: link(fields.portfolio)
    };
}
const ATTACHMENT_MAX_BYTES = 4 * 1024 * 1024;
const ATTACHMENT_IMAGE_MAX_SIDE = 2000;
const ATTACHMENT_EXTENSIONS = [
    '.png',
    '.jpg',
    '.jpeg',
    '.pdf',
    '.doc',
    '.docx'
];
const ATTACHMENT_DOCUMENT_EXTENSIONS = [
    '.pdf',
    '.doc',
    '.docx'
];
const ATTACHMENT_ACCEPT = 'image/*,.pdf,.doc,.docx';
const ATTACHMENT_ERRORS = {
    type: 'Please choose a PDF, DOC or DOCX document, or a PNG or JPG image.',
    size: `Please choose a file smaller than ${ATTACHMENT_MAX_BYTES / 1024 / 1024} MB.`,
    empty: 'That file appears to be empty. Please choose another.',
    image: 'That image couldn’t be read. Please try a JPG or PNG instead.',
    content: 'That file doesn’t look like the type its name suggests. Please choose another.'
};
const extension = (name)=>{
    const dot = name.lastIndexOf('.');
    return dot === -1 ? '' : name.slice(dot).toLowerCase();
};
function attachmentTypeLabel(mimeType) {
    switch(mimeType){
        case 'application/pdf':
            return 'PDF document';
        case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
            return 'Word document (DOCX)';
        case 'application/msword':
            return 'Word document (DOC)';
        case 'image/png':
            return 'PNG image';
        case 'image/jpeg':
            return 'JPG image';
        default:
            return 'File';
    }
}
const isPreviewable = (mimeType)=>mimeType === 'application/pdf' || mimeType.startsWith('image/');
const isAttachmentDocument = (name)=>ATTACHMENT_DOCUMENT_EXTENSIONS.includes(extension(name));
function attachmentProblem(file) {
    if (!ATTACHMENT_EXTENSIONS.includes(extension(file.name))) return ATTACHMENT_ERRORS.type;
    if (file.size === 0) return ATTACHMENT_ERRORS.empty;
    if (file.size > ATTACHMENT_MAX_BYTES) return ATTACHMENT_ERRORS.size;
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

//# sourceMappingURL=src_1mvvudhwg38gl._.js.map