module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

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
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/.c8rc.json.[json].cjs [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "all": true,
    "src": [
        "src"
    ],
    "include": [
        "src/**/*.{ts,tsx}"
    ],
    "exclude": [
        "src/**/*.d.ts",
        "src/**/*.css",
        "src/data/*.generated.*",
        "src/components/animate-ui/**",
        "src/components/ui/**"
    ],
    "extension": [
        ".ts",
        ".tsx"
    ],
    "reportsDir": "reports/coverage",
    "reporter": [
        "text-summary",
        "html",
        "lcov",
        "json-summary"
    ],
    "excludeAfterRemap": true,
    "check-coverage": true,
    "lines": 80,
    "statements": 80,
    "functions": 80,
    "branches": 80
};
}),
"[project]/src/app/api/engineering/status/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$status$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/status.server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rate-limit.server.ts [app-route] (ecmascript)");
;
;
/**
 * GET /api/engineering/status
 * Live engineering status for the portfolio (latest CI run, last successful build, commit, deployment, test and
 * coverage numbers published by CI, Jenkins when reachable). Read server-side; no credential reaches a client and
 * upstream error details are never returned. Used by the website and the Expo app. Read-only.
 */ const rateLimited = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createRateLimit"])({
    windowMs: 60 * 1000,
    max: 30
});
async function GET(request) {
    if (rateLimited((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rate$2d$limit$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clientIp"])(request))) {
        return Response.json({
            error: 'Too many requests.'
        }, {
            status: 429,
            headers: {
                'Cache-Control': 'no-store',
                'Retry-After': '60'
            }
        });
    }
    try {
        const status = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$status$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getEngineeringStatus"])();
        return Response.json(status, {
            headers: {
                'Cache-Control': status.stale ? 'public, s-maxage=60' : `public, s-maxage=${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$status$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REVALIDATE_SECONDS"]}, stale-while-revalidate=600`
            }
        });
    } catch  {
        // GitHub has never answered on this instance: report "unavailable" honestly (HTTP 200 so clients render it).
        return Response.json((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$status$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unavailableStatus"])(), {
            headers: {
                'Cache-Control': 'public, s-maxage=30'
            }
        });
    }
}
}),
"[project]/src/lib/engineering/actions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/parse.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/types.ts [app-route] (ecmascript)");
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
const workflowUrl = (file)=>`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_URL"]}/actions/workflows/${file}`;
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
const stateOf = (x)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stateFromRun"])({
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
    const neverStarted = failedToRun && ctx.jobs ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jobsNeverStarted"])(ctx.jobs) : false;
    let check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["checkFromRun"])({
        ...run,
        run_started_at: run.run_started_at ?? undefined
    }, {
        neverStarted,
        blockReason: neverStarted ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["blockReasonFromAnnotations"])(ctx.annotations ?? []) : null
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
}),
"[project]/src/lib/engineering/jenkins-stages.json.[json].cjs [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "_comment": "Stage catalogue v2, shared by the site and scripts/ci/publish-status.mjs. `name` must equal the Jenkinsfile stage name. Descriptions that use it start with \"v2\" and join 2-letter-id + state-letter + seconds tokens without spaces so every applicable stage fits GitHub's 140-character commit-status description. Only stages with an id are published.",
    "stages": [
        {
            "id": "co",
            "name": "Checkout",
            "label": "Checkout"
        },
        {
            "id": "ve",
            "name": "Validate environment",
            "label": "Environment validation"
        },
        {
            "id": "in",
            "name": "Install dependencies",
            "label": "Dependency installation"
        },
        {
            "id": "pc",
            "name": "Prisma clients",
            "label": "Prisma clients"
        },
        {
            "name": "Static analysis",
            "label": "Static analysis",
            "parallel": [
                {
                    "id": "el",
                    "name": "ESLint",
                    "label": "ESLint"
                },
                {
                    "id": "tw",
                    "name": "TypeScript (web)",
                    "label": "TypeScript (web)"
                },
                {
                    "id": "te",
                    "name": "TypeScript (Expo)",
                    "label": "TypeScript (Expo)"
                },
                {
                    "id": "da",
                    "name": "Dependency audit",
                    "label": "Dependency audit"
                }
            ]
        },
        {
            "name": "Tests",
            "label": "Automated tests",
            "children": [
                {
                    "name": "Run suites",
                    "label": "Test suites",
                    "parallel": [
                        {
                            "id": "un",
                            "name": "Unit",
                            "label": "Unit testing"
                        },
                        {
                            "id": "cm",
                            "name": "Component",
                            "label": "Component testing"
                        },
                        {
                            "id": "it",
                            "name": "Integration",
                            "label": "Integration testing"
                        }
                    ]
                }
            ]
        },
        {
            "id": "cv",
            "name": "Coverage",
            "label": "Code coverage"
        },
        {
            "name": "Build",
            "label": "Build",
            "parallel": [
                {
                    "id": "pb",
                    "name": "Production build",
                    "label": "Production build"
                },
                {
                    "id": "ex",
                    "name": "Expo and design tokens",
                    "label": "Expo mobile tests and exports"
                }
            ]
        },
        {
            "name": "Browser tests",
            "label": "Browser E2E testing",
            "parallel": [
                {
                    "id": "ch",
                    "name": "Chromium + Mobile Chrome",
                    "label": "Chromium and Mobile Chrome"
                },
                {
                    "id": "ff",
                    "name": "Firefox",
                    "label": "Firefox"
                },
                {
                    "id": "wk",
                    "name": "WebKit + Mobile Safari",
                    "label": "WebKit and Mobile Safari"
                },
                {
                    "id": "ew",
                    "name": "Expo Web",
                    "label": "Expo Web"
                }
            ]
        },
        {
            "name": "Quality checks",
            "label": "Quality checks",
            "parallel": [
                {
                    "id": "ax",
                    "name": "Accessibility",
                    "label": "Accessibility testing"
                }
            ]
        },
        {
            "id": "sm",
            "name": "Verify deployment",
            "label": "Deployment smoke testing"
        }
    ]
};
}),
"[project]/src/lib/engineering/jenkins-stages.legacy.json.[json].cjs [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "_comment": "LEGACY catalogue (descriptions without the v2 prefix, builds up to #23). Stage catalog shared by the site and scripts/ci/publish-status.mjs. `name` must equal the Jenkinsfile stage name. Ids are two letters so a whole run fits in a 140-character GitHub commit-status description.",
    "stages": [
        {
            "id": "ti",
            "name": "Tool Install",
            "label": "Tool installation"
        },
        {
            "id": "co",
            "name": "Checkout",
            "label": "Checkout"
        },
        {
            "id": "ve",
            "name": "Validate environment",
            "label": "Environment validation"
        },
        {
            "id": "in",
            "name": "Install",
            "label": "Dependency installation"
        },
        {
            "name": "Quality gates",
            "label": "Quality gates",
            "parallel": [
                {
                    "name": "Web and mobile",
                    "label": "Web and mobile",
                    "children": [
                        {
                            "id": "wt",
                            "name": "Web typecheck",
                            "label": "Web type-checking"
                        },
                        {
                            "id": "nb",
                            "name": "Next.js build",
                            "label": "Next.js build"
                        },
                        {
                            "id": "mt",
                            "name": "Mobile typecheck",
                            "label": "Mobile type-checking"
                        },
                        {
                            "id": "ex",
                            "name": "Expo web export",
                            "label": "Expo web export"
                        }
                    ]
                },
                {
                    "name": "Data and security",
                    "label": "Data and security",
                    "children": [
                        {
                            "id": "sa",
                            "name": "Security audit",
                            "label": "Security audit"
                        },
                        {
                            "id": "pg",
                            "name": "PostgreSQL container",
                            "label": "PostgreSQL container"
                        },
                        {
                            "id": "dm",
                            "name": "Database migrations",
                            "label": "Database migrations"
                        },
                        {
                            "id": "at",
                            "name": "Automated tests",
                            "label": "Automated tests"
                        }
                    ]
                }
            ]
        },
        {
            "id": "ar",
            "name": "Archive",
            "label": "Archive"
        },
        {
            "id": "rm",
            "name": "Release manifest",
            "label": "Release manifest"
        },
        {
            "id": "pa",
            "name": "Post Actions",
            "label": "Post Actions"
        }
    ]
};
}),
"[project]/src/lib/engineering/jenkins.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JENKINS_CONTEXTS",
    ()=>JENKINS_CONTEXTS,
    "SUITE_CODE_FOR",
    ()=>SUITE_CODE_FOR,
    "branchFromRevision",
    ()=>branchFromRevision,
    "buildTag",
    ()=>buildTag,
    "encodeStages",
    ()=>encodeStages,
    "localLinks",
    ()=>localLinks,
    "parseBuildDescription",
    ()=>parseBuildDescription,
    "parseCoverageDescription",
    ()=>parseCoverageDescription,
    "parseCoverageSummaryText",
    ()=>parseCoverageSummaryText,
    "parseStagesDescription",
    ()=>parseStagesDescription,
    "parseSuitesDescription",
    ()=>parseSuitesDescription,
    "parseTestsDescription",
    ()=>parseTestsDescription,
    "reportFromStatuses",
    ()=>reportFromStatuses,
    "stageIds",
    ()=>stageIds,
    "stagesFromTree",
    ()=>stagesFromTree,
    "stateForBuild",
    ()=>stateForBuild,
    "stateFromStageWord",
    ()=>stateFromStageWord,
    "testsFromTestResult",
    ()=>testsFromTestResult
]);
// Pure Jenkins mapping: no I/O, so it is unit-tested with real payload shapes (see tests/jenkins-status.test.ts).
// Two inputs end up in the same JenkinsReport: statuses Jenkins published to GitHub (public site) and the Jenkins
// REST API (local development). Nothing here invents a value: a field that cannot be read is null.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2d$stages$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/jenkins-stages.json.[json].cjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2d$stages$2e$legacy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/jenkins-stages.legacy.json.[json].cjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/parse.ts [app-route] (ecmascript)");
;
;
;
const JENKINS_CONTEXTS = {
    build: 'engineering/jenkins',
    tests: 'engineering/jenkins-tests',
    coverage: 'engineering/jenkins-coverage',
    stages: 'engineering/jenkins-stages',
    suites: 'engineering/jenkins-suites'
};
const CATALOG = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2d$stages$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stages;
/** Builds published before the v2 stage format (no "v2" prefix) use the original catalogue. */ const LEGACY_CATALOG = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2d$stages$2e$legacy$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stages;
const RESULTS = new Set([
    'SUCCESS',
    'FAILURE',
    'UNSTABLE',
    'ABORTED',
    'RUNNING'
]);
const CODES = {
    p: 'passed',
    f: 'failed',
    u: 'unstable',
    s: 'skipped',
    r: 'running',
    a: 'cancelled',
    q: 'pending'
};
const CODE_FOR = {
    passed: 'p',
    failed: 'f',
    unstable: 'u',
    skipped: 's',
    running: 'r',
    cancelled: 'a',
    pending: 'q'
};
/** "build=23 result=SUCCESS" → map. Anything that is not exactly key=number|WORD rejects the whole description. */ function keyValues(description) {
    if (!description) return null;
    const map = new Map();
    for (const part of description.trim().split(/\s+/)){
        const m = /^([a-z]+)=([A-Za-z0-9.]+)$/.exec(part);
        if (!m) return null;
        map.set(m[1], m[2]);
    }
    return map;
}
const int = (v)=>v !== undefined && /^\d+$/.test(v) ? Number(v) : null;
function parseBuildDescription(description) {
    const kv = keyValues(description);
    const build = int(kv?.get('build'));
    const result = kv?.get('result');
    if (!kv || !build || !result || !RESULTS.has(result)) return null;
    const duration = int(kv.get('duration'));
    const finished = int(kv.get('finished'));
    return {
        build,
        result,
        durationMs: duration === null ? null : duration * 1000,
        finishedAt: finished === null ? null : new Date(finished * 1000).toISOString()
    };
}
function parseTestsDescription(description) {
    const kv = keyValues(description);
    if (!kv) return null;
    const [total, passed, failed, skipped] = [
        'tests',
        'passed',
        'failed',
        'skipped'
    ].map((k)=>int(kv.get(k)));
    if (total === null || passed === null || failed === null || skipped === null) return null;
    if (passed + failed + skipped > total) return null;
    return {
        total,
        passed,
        failed,
        skipped
    };
}
function parseCoverageDescription(description) {
    const kv = keyValues(description);
    if (!kv) return null;
    const [lines, branches, functions] = [
        'lines',
        'branches',
        'functions'
    ].map((k)=>kv.has(k) ? Number(kv.get(k)) : NaN);
    if ([
        lines,
        branches,
        functions
    ].some((n)=>!Number.isFinite(n) || n < 0 || n > 100)) return null;
    if (!kv.has('statements')) return {
        lines,
        branches,
        functions
    };
    const statements = Number(kv.get('statements'));
    return Number.isFinite(statements) && statements >= 0 && statements <= 100 ? {
        statements,
        lines,
        branches,
        functions
    } : null;
}
const SUITE_CODES = {
    un: 'unit',
    co: 'component',
    in: 'integration',
    e2: 'e2e',
    mo: 'mobile',
    ax: 'a11y',
    sm: 'smoke',
    nt: 'native'
};
const SUITE_CODE_FOR = Object.fromEntries(Object.entries(SUITE_CODES).map(([c, k])=>[
        k,
        c
    ]));
function parseSuitesDescription(description) {
    if (!description) return null;
    const out = {};
    for (const part of description.trim().split(/\s+/)){
        if (/^build=\d+$/.test(part)) continue;
        const m = /^([a-z0-9]{2})=(\d+)\/(\d+)\/(\d+)$/.exec(part);
        const key = m && SUITE_CODES[m[1]];
        if (!m || !key) return null;
        out[key] = {
            passed: Number(m[2]),
            failed: Number(m[3]),
            skipped: Number(m[4])
        };
    }
    return Object.keys(out).length ? out : null;
}
const buildTag = (description)=>{
    const m = /(?:^|\s)build=(\d+)(?:\s|$)/.exec(description ?? '');
    return m ? Number(m[1]) : null;
};
const leaves = (stages)=>stages.flatMap((s)=>[
            ...s.id ? [
                s
            ] : [],
            ...leaves(s.parallel ?? []),
            ...leaves(s.children ?? [])
        ]);
function encodeStages(stages) {
    return `v2${stages.map((s)=>`${s.id}${CODE_FOR[s.state] ?? 'q'}${Math.max(0, Math.round((s.durationMs ?? 0) / 1000))}`).join('')}`;
}
function parseStagesDescription(description) {
    if (!description) return null;
    // "v2" + tokens joined without spaces (new format, current catalogue); otherwise space-separated tokens (legacy catalogue).
    const v2 = description.startsWith('v2');
    const body = v2 ? description.slice(2).trim() : description.trim();
    const tokens = v2 ? body.match(/[a-z]{2}[a-z]\d+/g) ?? [] : body.split(/\s+/);
    if (v2 && tokens.join('') !== body) return null;
    const published = new Map();
    for (const token of tokens){
        const m = /^([a-z]{2})([a-z])(\d+)$/.exec(token);
        if (!m || !CODES[m[2]]) return null;
        published.set(m[1], {
            state: CODES[m[2]],
            durationMs: Number(m[3]) * 1000
        });
    }
    if (published.size === 0) return null;
    const build = (node)=>{
        if (node.parallel) return withRollup({
            id: node.name,
            label: node.label,
            state: 'unavailable',
            children: node.parallel.map(build),
            parallel: true
        });
        if (node.children) return withRollup({
            id: node.name,
            label: node.label,
            state: 'unavailable',
            children: node.children.map(build)
        });
        const hit = node.id ? published.get(node.id) : undefined;
        return hit ? {
            id: node.id,
            label: node.label,
            ...hit
        } : {
            id: node.id,
            label: node.label,
            state: 'unavailable'
        };
    };
    return (v2 ? CATALOG : LEGACY_CATALOG).map(build);
}
/** A container is as bad as its worst child; "skipped" only when every child was skipped. */ function withRollup(node) {
    const states = (node.children ?? []).map((c)=>c.state);
    const pick = (...wanted)=>wanted.find((w)=>states.includes(w));
    const state = states.length === 0 ? 'unavailable' : pick('failed', 'unstable', 'cancelled', 'running', 'pending', 'unavailable') ?? (states.every((s)=>s === 'skipped') ? 'skipped' : 'passed');
    return {
        ...node,
        state
    };
}
const stageIds = ()=>leaves(CATALOG).map((s)=>({
            id: s.id,
            name: s.name
        }));
function stateFromStageWord(word) {
    switch(word){
        case 'success':
            return 'passed';
        case 'failure':
            return 'failed';
        case 'unstable':
            return 'unstable';
        case 'skipped':
            return 'skipped';
        case 'running':
        case 'paused':
            return 'running';
        case 'queued':
            return 'pending';
        case 'aborted':
        case 'not_built':
            return 'cancelled';
        default:
            return 'unavailable';
    }
}
const labelFor = (name)=>{
    const find = (stages)=>{
        for (const s of stages){
            if (s.name === name) return s.label;
            const hit = find([
                ...s.parallel ?? [],
                ...s.children ?? []
            ]);
            if (hit) return hit;
        }
    };
    return find(CATALOG) ?? find(LEGACY_CATALOG) ?? name.slice(0, 60);
};
function stagesFromTree(tree) {
    if (!tree?.stages?.length) return null;
    const convert = (node)=>{
        const children = (node.children ?? []).filter((c)=>!c.placeholder).map(convert);
        const name = node.name ?? 'Stage';
        return {
            id: name,
            label: labelFor(name),
            state: stateFromStageWord(node.state),
            ...typeof node.totalDurationMillis === 'number' ? {
                durationMs: node.totalDurationMillis
            } : {},
            ...children.length ? {
                children,
                parallel: (node.children ?? []).some((c)=>c.type === 'PARALLEL')
            } : {}
        };
    };
    return tree.stages.filter((s)=>!s.placeholder).map(convert);
}
function parseCoverageSummaryText(text) {
    const pick = (label)=>{
        const m = new RegExp(`${label} coverage:\\s*(\\d+(?:\\.\\d+)?)%`).exec(text);
        return m ? Number(m[1]) : NaN;
    };
    const [lines, branches, functions] = [
        pick('Line'),
        pick('Branch'),
        pick('Function')
    ];
    return [
        lines,
        branches,
        functions
    ].some((n)=>!Number.isFinite(n) || n > 100) ? null : {
        lines,
        branches,
        functions
    };
}
const stateForBuild = (result, building)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stateFromJenkins"])({
        result,
        building
    });
function reportFromStatuses(statuses, sha, evidenceUrl) {
    // Newest status per context wins (GitHub lists newest first).
    const latest = new Map();
    for (const s of statuses)if (!latest.has(s.context)) latest.set(s.context, s);
    const buildStatus = latest.get(JENKINS_CONTEXTS.build);
    const build = parseBuildDescription(buildStatus?.description);
    if (!buildStatus || !build) return null;
    const running = build.result === 'RUNNING';
    // A tests/coverage/suites status carries the build it came from. One from a different build is never attached to this
    // build (a rebuild of the same commit must not inherit an older build's numbers). Untagged (older) statuses are accepted.
    const own = (context)=>{
        const entry = latest.get(context);
        const tag = buildTag(entry?.description);
        return tag === null || tag === build.build ? entry : undefined;
    };
    const testsEntry = own(JENKINS_CONTEXTS.tests);
    const tests = parseTestsDescription(testsEntry?.description);
    // GitHub's own state must agree with Jenkins' result; "success" with a non-SUCCESS result is not trusted.
    const agrees = buildStatus.state === undefined || (build.result === 'SUCCESS' ? buildStatus.state === 'success' : buildStatus.state !== 'success');
    return {
        build: build.build,
        result: build.result,
        state: agrees ? stateForBuild(running ? null : build.result, running) : 'unavailable',
        durationMs: build.durationMs,
        finishedAt: build.finishedAt,
        sha,
        tests,
        suites: parseSuitesDescription(own(JENKINS_CONTEXTS.suites)?.description),
        testsComplete: !(tests && testsEntry?.state === 'failure' && tests.failed === 0),
        coverage: parseCoverageDescription(own(JENKINS_CONTEXTS.coverage)?.description),
        stages: parseStagesDescription(latest.get(JENKINS_CONTEXTS.stages)?.description),
        source: 'github-statuses',
        evidenceUrl,
        links: null
    };
}
function testsFromTestResult(json) {
    if (!json || json.empty === true) return null;
    const [passed, failed, skipped] = [
        json.passCount,
        json.failCount,
        json.skipCount
    ].map((n)=>typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : null);
    if (passed === null || failed === null || skipped === null) return null;
    const total = passed + failed + skipped;
    return total > 0 ? {
        total,
        passed,
        failed,
        skipped
    } : null;
}
const branchFromRevision = (name)=>{
    const branch = name?.replace(/^(?:refs\/remotes\/)?origin\//, '').replace(/^refs\/heads\//, '');
    return branch || null;
};
function localLinks(base, job, build, hasTestReport = true) {
    const root = `${base.replace(/\/+$/, '')}/job/${encodeURIComponent(job)}/${build}`;
    return {
        overview: `${root}/`,
        pipeline: `${root}/stages/`,
        console: `${root}/console`,
        tests: hasTestReport ? `${root}/testReport/` : null
    };
}
}),
"[project]/src/lib/engineering/parse.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/engineering/status.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JENKINS_NOT_PUBLISHED",
    ()=>JENKINS_NOT_PUBLISHED,
    "REPORT_CONTEXT",
    ()=>REPORT_CONTEXT,
    "REVALIDATE_SECONDS",
    ()=>REVALIDATE_SECONDS,
    "getEngineeringStatus",
    ()=>getEngineeringStatus,
    "unavailableStatus",
    ()=>unavailableStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$c8rc$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.c8rc.json.[json].cjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/parse.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/jenkins.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/actions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/engineering/types.ts [app-route] (ecmascript)");
;
;
;
;
;
// Server-only. GITHUB_TOKEN (optional, raises the rate limit) and the Jenkins credentials are read here and nowhere
// else, so they never reach a browser bundle, the Expo app, the HTML or a log line. Everything is read-only.
const API = 'https://api.github.com';
const TIMEOUT_MS = 5000;
const REVALIDATE_SECONDS = 300;
const REPORT_CONTEXT = 'engineering/test-report';
/** Recent deployments considered; enough to step past superseded (inactive) records without a call per record. */ const DEPLOY_CANDIDATES = 10;
/** How many recent commits are searched for Jenkins statuses (each costs one GitHub call). */ const RECENT_COMMITS = 4;
const JENKINS_NOT_PUBLISHED = 'Jenkins results have not been published for this commit.';
let lastGood = null;
let blockedUntil = 0;
class Upstream extends Error {
}
async function github(path) {
    const headers = {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'dw-professional-engineering-status'
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`${API}${path}`, {
        headers,
        signal: AbortSignal.timeout(TIMEOUT_MS),
        next: {
            revalidate: REVALIDATE_SECONDS
        }
    });
    if (res.status === 403 || res.status === 429) {
        const reset = Number(res.headers.get('x-ratelimit-reset'));
        const retryAfter = Number(res.headers.get('retry-after'));
        blockedUntil = Date.now() + (retryAfter ? retryAfter * 1000 : reset ? Math.max(0, reset * 1000 - Date.now()) : 5 * 60_000);
        throw new Upstream('rate limited');
    }
    if (!res.ok) throw new Upstream(`GitHub ${res.status}`);
    return await res.json();
}
const commitRef = (sha)=>({
        sha,
        shortSha: sha.slice(0, 7),
        url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_URL"]}/commit/${sha}`
    });
/** Commits already confirmed to be in master's history stay there, so only positive answers are remembered. */ const onMasterCache = new Set();
/** Whether a tested commit is in master's history (GitHub compare). null when GitHub cannot say; never guessed. */ async function isOnMaster(repo, sha) {
    if (!sha) return null;
    if (onMasterCache.has(sha)) return true;
    try {
        const { status } = await github(`${repo}/compare/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"]}...${sha}`);
        const on = status === 'identical' || status === 'behind';
        if (on) onMasterCache.add(sha);
        return on;
    } catch  {
        return null;
    }
}
async function withOnMaster(repo, report) {
    return report ? {
        ...report,
        onMaster: await isOnMaster(repo, report.sha)
    } : null;
}
const NOT_PUBLISHED = {
    state: 'unavailable',
    detail: JENKINS_NOT_PUBLISHED
};
/** Latest, latest completed and latest successful build, each fetched on its own, straight from a Jenkins the server can reach (local development, or a private tunnel). Optional credentials are read-only. */ async function jenkinsLive(base, job) {
    const headers = {};
    if (process.env.JENKINS_USER && process.env.JENKINS_API_TOKEN) {
        headers.Authorization = `Basic ${Buffer.from(`${process.env.JENKINS_USER}:${process.env.JENKINS_API_TOKEN}`).toString('base64')}`;
    }
    const root = `${base}/job/${encodeURIComponent(job)}`;
    const get = async (url, text = false)=>{
        try {
            const res = await fetch(url, {
                headers,
                signal: AbortSignal.timeout(TIMEOUT_MS),
                cache: 'no-store'
            });
            return res.ok ? text ? await res.text() : await res.json() : null;
        } catch  {
            return null;
        }
    };
    const tree = 'number,result,building,duration,timestamp,actions[lastBuiltRevision[SHA1,branch[name]]]';
    const [latest, completed, successful] = await Promise.all([
        'lastBuild',
        'lastCompletedBuild',
        'lastSuccessfulBuild'
    ].map((p)=>get(`${root}/${p}/api/json?tree=${encodeURIComponent(tree)}`)));
    if (!latest?.number) return {
        check: {
            state: 'unavailable',
            detail: 'Jenkins did not answer'
        },
        latest: null,
        lastSuccessful: null
    };
    const detail = async (b)=>{
        const n = b.number;
        const [tests, graph, coverage] = await Promise.all([
            get(`${root}/${n}/testReport/api/json?tree=passCount,failCount,skipCount,empty`),
            get(`${root}/${n}/pipeline-graph/tree`),
            get(`${root}/${n}/artifact/reports/ci/coverage-summary.txt`, true)
        ]);
        const parsedTests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["testsFromTestResult"])(tests);
        const revision = b.actions?.find((a)=>a.lastBuiltRevision?.SHA1)?.lastBuiltRevision;
        const sha = revision?.SHA1 ?? null;
        const building = Boolean(b.building);
        return {
            build: n,
            result: building ? 'RUNNING' : b.result ?? 'UNKNOWN',
            state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stateForBuild"])(b.result, building),
            durationMs: building || typeof b.duration !== 'number' ? null : b.duration,
            finishedAt: !building && b.timestamp && typeof b.duration === 'number' ? new Date(b.timestamp + b.duration).toISOString() : null,
            sha,
            tests: parsedTests,
            branch: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["branchFromRevision"])(revision?.branch?.[0]?.name),
            coverage: coverage ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseCoverageSummaryText"])(coverage) : null,
            stages: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stagesFromTree"])(graph),
            source: 'jenkins-api',
            evidenceUrl: sha ? `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_URL"]}/commit/${sha}` : null,
            // Localhost links are for local development only; a production response never carries them.
            links: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["localLinks"])(base, job, n, parsedTests !== null)
        };
    };
    const latestReport = await detail(latest);
    // The latest build can be the same as the completed or successful one: reuse it rather than asking again.
    const same = (b)=>b?.number === latest.number ? latestReport : b?.number ? detail(b) : null;
    const lastSuccessful = await same(successful);
    return {
        check: {
            state: latestReport.state,
            detail: `Build #${latestReport.build}${latestReport.state === 'running' && completed?.number ? ` · last completed #${completed.number} (${(completed.result ?? 'unknown').toLowerCase()})` : ''}`,
            updatedAt: latestReport.finishedAt ?? (latest.timestamp ? new Date(latest.timestamp).toISOString() : undefined)
        },
        latest: latestReport,
        lastSuccessful
    };
}
/** The newest recent commit that carries a Jenkins build status, plus the newest successful one. Public path: reads only what Jenkins pushed to GitHub. */ async function jenkinsFromGitHub(repo) {
    const branch = process.env.JENKINS_REPORT_BRANCH || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"];
    try {
        const commits = await github(`${repo}/commits?sha=${encodeURIComponent(branch)}&per_page=${RECENT_COMMITS}`);
        const head = commits[0]?.sha;
        let latest = null;
        let lastSuccessful = null;
        for (const { sha } of commits){
            const statuses = await github(`${repo}/commits/${sha}/statuses?per_page=100`);
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$jenkins$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["reportFromStatuses"])(statuses, sha, `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_URL"]}/commit/${sha}`);
            if (!parsed) continue;
            // The commit came from this branch's history, so the attribution is verified rather than assumed.
            const report = {
                ...parsed,
                branch
            };
            // Newest first: the first report is the latest build; a failed newer build is never replaced by an older pass.
            latest ??= report;
            if (report.state === 'passed') {
                lastSuccessful = report;
                break;
            }
        }
        const branchHead = head ? commitRef(head) : null;
        if (!latest) return {
            check: NOT_PUBLISHED,
            latest: null,
            lastSuccessful: null,
            branchHead
        };
        const finishedAt = latest.finishedAt ?? undefined;
        const outdated = Boolean(head && latest.sha !== head && latest.state !== 'running');
        return {
            check: outdated ? {
                state: 'stale',
                detail: `Build #${latest.build} (${latest.result.toLowerCase()}) tested ${latest.sha?.slice(0, 7)}; ${branch} is now at ${head?.slice(0, 7)}`,
                url: latest.evidenceUrl ?? undefined,
                updatedAt: finishedAt
            } : {
                state: latest.state,
                detail: `Build #${latest.build}`,
                url: latest.evidenceUrl ?? undefined,
                updatedAt: finishedAt
            },
            latest,
            lastSuccessful,
            branchHead
        };
    } catch (error) {
        // Upstream trouble is "unavailable", never a guessed result.
        if (error instanceof Upstream) return {
            check: {
                state: 'unavailable',
                detail: 'GitHub did not return the Jenkins results'
            },
            latest: null,
            lastSuccessful: null,
            upstreamFailed: true
        };
        throw error;
    }
}
/** The live report's branch head, from GitHub, so a build of an older commit shows as stale. null when GitHub cannot say. */ async function withBranchHead(repo, live) {
    const latest = live.latest;
    if (!latest?.branch) return live;
    try {
        const [head] = await github(`${repo}/commits?sha=${encodeURIComponent(latest.branch)}&per_page=1`);
        if (!head) return live;
        const outdated = latest.sha !== head.sha && latest.state !== 'running';
        const check = outdated ? {
            state: 'stale',
            detail: `Build #${latest.build} (${latest.result.toLowerCase()}) tested ${latest.sha?.slice(0, 7)}; ${latest.branch} is now at ${head.sha.slice(0, 7)}`,
            url: latest.evidenceUrl ?? undefined,
            updatedAt: latest.finishedAt ?? undefined
        } : live.check;
        return {
            ...live,
            check,
            branchHead: commitRef(head.sha)
        };
    } catch  {
        return live;
    }
}
async function jenkins(repo) {
    const base = process.env.JENKINS_URL?.replace(/\/+$/, '');
    const job = process.env.JENKINS_JOB;
    if (base && job) {
        const live = await jenkinsLive(base, job);
        // Live data wins when the controller answers; otherwise fall back to what Jenkins published to GitHub.
        if (live.latest) return withBranchHead(repo, live);
    }
    return jenkinsFromGitHub(repo);
}
const unavailable = (detail)=>({
        state: 'unavailable',
        detail
    });
const SOURCE_DOWN = 'GitHub did not respond';
/** GitHub Actions and the test report CI published. Fails on its own: a Jenkins or Vercel problem never touches it. */ async function actionsPart(repo) {
    const runs = `${repo}/actions/workflows/ci.yml/runs?branch=${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"]}&exclude_pull_requests=true&per_page=1`;
    const [latest, success] = await Promise.all([
        github(runs),
        github(`${runs}&status=success`)
    ]);
    const run = latest.workflow_runs[0] ?? null;
    const good = success.workflow_runs[0] ?? null;
    // The report belongs to the commit CI ran for. Look on the latest run first so a newer failing run is never hidden by
    // an older success; fall back to the latest successful run only when the latest one published nothing.
    let report = null;
    for (const candidate of [
        run,
        good
    ]){
        if (!candidate || report) continue;
        const statuses = await github(`${repo}/commits/${candidate.head_sha}/statuses?per_page=30`).catch(()=>[]);
        const published = statuses.find((s)=>s.context === REPORT_CONTEXT);
        if (published) report = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseReportDescription"])(published.description, candidate.head_sha, published.created_at, {
            state: published.state,
            targetUrl: published.target_url
        });
        if (candidate === good) break;
    }
    // A "failed" run whose jobs never started is not a test failure: report it as unavailable.
    let neverStarted = false;
    let blockReason = null;
    if (run && run.status === 'completed' && (run.conclusion === 'failure' || run.conclusion === 'startup_failure')) {
        const jobs = await github(`${repo}/actions/runs/${run.id}/jobs?per_page=30`).catch(()=>null);
        neverStarted = jobs ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jobsNeverStarted"])(jobs.jobs) : false;
        // Only GitHub's own annotation can confirm an account/billing block; missing logs alone stay "unavailable".
        const firstJob = jobs?.jobs[0]?.id;
        if (neverStarted && firstJob) {
            const notes = await github(`${repo}/check-runs/${firstJob}/annotations`).catch(()=>[]);
            blockReason = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["blockReasonFromAnnotations"])(notes);
        }
    }
    return {
        ci: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["checkFromRun"])(run, {
            neverStarted,
            blockReason
        }),
        lastSuccessfulBuild: good ? {
            at: good.updated_at,
            url: good.html_url,
            sha: good.head_sha
        } : null,
        report
    };
}
/** The production deployment and the commit it runs. Independent of Actions and Jenkins. */ async function deploymentPart(repo) {
    const deployments = await github(`${repo}/deployments?environment=${encodeURIComponent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PRODUCTION_ENVIRONMENT"])}&per_page=${DEPLOY_CANDIDATES}`).catch((e)=>{
        if (e instanceof Upstream) throw e;
        return [];
    });
    const none = {
        state: 'not_configured',
        detail: 'No production deployment reported to GitHub'
    };
    const picked = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["selectProductionDeployment"])(deployments, async (d)=>(await github(`${repo}/deployments/${d.id}/statuses?per_page=1`))[0]);
    if (!picked) return {
        check: none,
        deployed: null
    };
    const { deployment, status } = picked;
    if (!status) return {
        check: none,
        deployed: null
    };
    return {
        check: {
            state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stateFromDeployment"])(status.state),
            detail: status.state,
            url: status.target_url || undefined,
            updatedAt: status.created_at
        },
        deployed: commitRef(deployment.sha)
    };
}
/** Repository HEAD, read from the branch itself and never from a workflow run, so a run for an older commit cannot pass as current. */ async function masterHead(repo) {
    try {
        const c = await github(`${repo}/commits/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"]}`);
        return {
            ref: commitRef(c.sha),
            message: (c.commit?.message ?? '').split('\n')[0].slice(0, 120),
            committedAt: c.commit?.committer?.date ?? ''
        };
    } catch  {
        return null;
    }
}
/** Latest master run of each workflow plus its jobs. Each workflow fails on its own; one answering badly never hides another. */ async function workflowRuns(repo) {
    return Promise.all(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WORKFLOWS"].map(async (def)=>{
        try {
            // Deployment verification is triggered by every deployment_status event, and the non-success ones (pending, in progress)
            // finish as "skipped". Those say nothing about the deployment, so the newest run that actually ran is the evidence.
            const deployment = def.key === 'deployment';
            const branch = deployment ? '' : `branch=${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"]}&`;
            const { workflow_runs } = await github(`${repo}/actions/workflows/${def.file}/runs?${branch}exclude_pull_requests=true&per_page=${deployment ? 10 : 1}`);
            const run = (deployment ? workflow_runs.find((r)=>r.conclusion !== 'skipped') : workflow_runs[0]) ?? null;
            if (!run) return {
                key: def.key,
                run: null,
                ctx: {
                    jobs: null
                },
                ok: true
            };
            const jobs = await github(`${repo}/actions/runs/${run.id}/jobs?per_page=30`).then((j)=>j.jobs, ()=>null);
            // Only GitHub's own annotation can confirm an account/billing block, and only when no job ever started.
            const first = jobs && run.status === 'completed' && run.conclusion === 'failure' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$parse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jobsNeverStarted"])(jobs) ? jobs[0]?.id : undefined;
            const annotations = first ? await github(`${repo}/check-runs/${first}/annotations`).catch(()=>[]) : [];
            return {
                key: def.key,
                run,
                ctx: {
                    jobs,
                    annotations
                },
                ok: true
            };
        } catch  {
            return {
                key: def.key,
                run: null,
                ctx: {
                    jobs: null
                },
                ok: false
            };
        }
    }));
}
const THRESHOLDS = {
    lines: __TURBOPACK__imported__module__$5b$project$5d2f2e$c8rc$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].lines,
    branches: __TURBOPACK__imported__module__$5b$project$5d2f2e$c8rc$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].branches,
    functions: __TURBOPACK__imported__module__$5b$project$5d2f2e$c8rc$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].functions,
    statements: __TURBOPACK__imported__module__$5b$project$5d2f2e$c8rc$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].statements
};
async function fetchFresh() {
    const repo = `/repos/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_OWNER"]}/${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["REPO_NAME"]}`;
    // Each source is settled on its own: one failing is reported as that source being unavailable, never as a pass.
    const [actions, deploy, jenkinsOutcome, headCommit, raw] = await Promise.all([
        actionsPart(repo).then((v)=>({
                ok: true,
                v
            }), ()=>({
                ok: false
            })),
        deploymentPart(repo).then((v)=>({
                ok: true,
                v
            }), ()=>({
                ok: false
            })),
        jenkins(repo).then((v)=>({
                ok: true,
                v
            }), ()=>({
                ok: false
            })),
        masterHead(repo),
        workflowRuns(repo)
    ]);
    // Nothing answered at all (outage or rate limit): let the caller serve the last good answer, flagged stale.
    if (!actions.ok && !deploy.ok && !raw.some((r)=>r.ok) && (!jenkinsOutcome.ok || jenkinsOutcome.v.upstreamFailed)) throw new Upstream('no source answered');
    const master = headCommit?.ref ?? null;
    const deployed = deploy.ok ? deploy.v.deployed : null;
    const workflows = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WORKFLOWS"].map((def)=>{
        const r = raw.find((x)=>x.key === def.key);
        const reference = def.compare === 'production' ? deployed : def.compare === 'master' ? master : null;
        return [
            def.key,
            r.ok ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["workflowEvidence"])(def, r.run, r.ctx, reference) : null
        ];
    }));
    const evidence = {
        head: master,
        workflows,
        unavailable: raw.filter((r)=>!r.ok).map((r)=>r.key),
        thresholds: THRESHOLDS,
        reportContext: REPORT_CONTEXT
    };
    const outcome = jenkinsOutcome.ok ? jenkinsOutcome.v : null;
    const [jenkinsReport, jenkinsLastSuccessful] = await Promise.all([
        withOnMaster(repo, outcome?.latest ?? null),
        withOnMaster(repo, outcome?.lastSuccessful ?? null)
    ]);
    const provenance = {
        reportBranch: outcome?.latest?.branch || process.env.JENKINS_REPORT_BRANCH || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$engineering$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_BRANCH"],
        masterHead: master,
        branchHead: outcome?.branchHead ?? null,
        deployed
    };
    return {
        fetchedAt: new Date().toISOString(),
        stale: false,
        commit: headCommit ? {
            ...headCommit.ref,
            message: headCommit.message,
            committedAt: headCommit.committedAt
        } : null,
        ci: actions.ok ? actions.v.ci : unavailable(SOURCE_DOWN),
        lastSuccessfulBuild: actions.ok ? actions.v.lastSuccessfulBuild : null,
        deployment: deploy.ok ? deploy.v.check : unavailable(SOURCE_DOWN),
        jenkins: outcome ? outcome.check : unavailable('Jenkins results could not be retrieved'),
        jenkinsReport,
        jenkinsLastSuccessful,
        provenance,
        report: actions.ok ? actions.v.report : null,
        actions: evidence,
        sources: {
            githubActions: Object.values(workflows).some(Boolean),
            jenkins: Boolean(outcome?.latest),
            vercel: deploy.ok && deploy.v.check.state !== 'not_configured'
        }
    };
}
async function getEngineeringStatus() {
    if (Date.now() < blockedUntil && lastGood) return {
        ...lastGood,
        stale: true
    };
    try {
        lastGood = await fetchFresh();
        return lastGood;
    } catch (error) {
        if (lastGood) return {
            ...lastGood,
            stale: true
        };
        throw error;
    }
}
function unavailableStatus() {
    const unavailable = {
        state: 'unavailable'
    };
    return {
        fetchedAt: new Date().toISOString(),
        stale: false,
        commit: null,
        ci: unavailable,
        lastSuccessfulBuild: null,
        deployment: unavailable,
        jenkins: {
            state: 'unavailable',
            detail: JENKINS_NOT_PUBLISHED
        },
        jenkinsReport: null,
        jenkinsLastSuccessful: null,
        report: null,
        actions: null,
        sources: {
            githubActions: false,
            jenkins: false,
            vercel: false
        }
    };
}
}),
"[project]/src/lib/engineering/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/rate-limit.server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Soft per-instance rate limit for public API routes (instances are reused under Fluid Compute, so
// this stops bursts from one address; it is not a global guarantee).
__turbopack_context__.s([
    "clientIp",
    ()=>clientIp,
    "createRateLimit",
    ()=>createRateLimit
]);
function createRateLimit({ windowMs, max }) {
    const hits = new Map();
    return function limited(key) {
        const now = Date.now();
        // Drop stale entries now and then so the table can't grow without bound.
        if (hits.size > 500) hits.forEach((times, k)=>{
            if (times.every((t)=>now - t >= windowMs)) hits.delete(k);
        });
        const recent = (hits.get(key) ?? []).filter((t)=>now - t < windowMs);
        recent.push(now);
        hits.set(key, recent);
        return recent.length > max;
    };
}
const clientIp = (request)=>request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0gu367f2t63dt._.js.map