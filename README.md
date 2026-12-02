# DOMINIC — Portfolio

![DOMINIC portfolio hero section](docs/images/portfolio-hero.png)

DOMINIC is a production-oriented developer portfolio for Dominic Wokorach Olanya. It presents professional experience, projects, technical skills, certifications and achievements through an editorial cream-and-navy interface. It also includes moderated testimonials, contact enquiries, protected portfolio-access workflows and private administration tools.

[![CI](https://github.com/domwokorach/DW-Professional/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/domwokorach/DW-Professional/actions/workflows/ci.yml)
[![Security](https://github.com/domwokorach/DW-Professional/actions/workflows/security.yml/badge.svg?branch=master)](https://github.com/domwokorach/DW-Professional/actions/workflows/security.yml)
[![CodeQL](https://github.com/domwokorach/DW-Professional/actions/workflows/codeql.yml/badge.svg?branch=master)](https://github.com/domwokorach/DW-Professional/actions/workflows/codeql.yml)
[![Accessibility](https://github.com/domwokorach/DW-Professional/actions/workflows/accessibility.yml/badge.svg?branch=master)](https://github.com/domwokorach/DW-Professional/actions/workflows/accessibility.yml)
[![Deployment verification](https://github.com/domwokorach/DW-Professional/actions/workflows/deployment-verification.yml/badge.svg?branch=master)](https://github.com/domwokorach/DW-Professional/actions/workflows/deployment-verification.yml)
[![Publish design-token package](https://github.com/domwokorach/DW-Professional/actions/workflows/publish-package.yml/badge.svg)](https://github.com/domwokorach/DW-Professional/actions/workflows/publish-package.yml)

*Live GitHub Actions workflow badges (latest `master` run of each workflow; the package badge shows the latest run on any ref). They show the real current state, which can be failing: see [GitHub Actions — CI/CD and Quality Gates](#github-actions) for the verified evidence and failure causes. Jenkins and Vercel are tracked separately.*

## Main features

- Responsive portfolio sections for the hero, developer profile, skills, projects, career timeline, achievements, testimonials and contact details.
- Light and dark themes with a saved visitor preference.
- Accessible motion with `prefers-reduced-motion` fallbacks.
- Contact enquiries delivered through Resend, optionally stored in PostgreSQL and optionally uploaded to private Amazon S3 storage.
- Moderated visitor comments with optional avatars, verified and italic presentation states, and a private admin workflow.
- QR-driven Portfolio Access flow with optional LinkedIn OpenID Connect import, file attachments and private administration pages.
- Companies House-backed company suggestions using a separate imported company database.
- Server-rendered legal, privacy, cookie and accessibility pages.
- Hero character whose head follows the cursor (mouse) or a finger (touch), with a static forward pose under `prefers-reduced-motion`.
- Projects shown as an Aceternity-style 3D marquee gallery with an accessible expandable details dialog.
- Employer History with expandable roles, responsibilities, challenges and achievements, plus clearly labelled **illustrative** interactive previews: a developer terminal, animated GIF/video previews, an organisational graph, four internal HTML email templates (Internal Communications, Events, News, Welcome) with desktop/mobile, source and copy views, and the Trainee departmental rotation cards.
- GitHub contribution calendar with historical year filters.
- Engineering section with live build, test, deployment and CI status read from trusted sources (see [Testing, CI/CD and verification](#testing-cicd-and-verification)).
- Companion Expo app for iOS, Android and web in [apps/mobile](apps/mobile/README.md), sharing this site's content data.

## Technology stack

- Next.js 16 App Router, React 19 and TypeScript.
- Plain CSS organised by section; no Tailwind runtime.
- Motion, React Spring and React Three Fiber for focused interaction and visual effects.
- Prisma ORM 7 with PostgreSQL.
- Resend for transactional email.
- Amazon S3 for optional private file storage.
- Cloudinary for versioned media sources.
- Argon2id password hashing and server-managed administrator sessions.
- Expo and React Native (npm workspace in `apps/mobile`) for the companion app.

<a id="jenkins-evidence"></a>

## Jenkins CI/CD — engineering evidence

DW-Professional is validated by a declarative Jenkins pipeline (`DW-Professional-CI`) that runs type-checking, production builds, a security audit, a containerised PostgreSQL instance, database migrations and the automated test suites as parallel quality gates, then archives the resulting artefacts.

The figures below are a **point-in-time record of build #23** (build #24 of the same branch and commit, `6cbcbd6`, also succeeded on 29 November 2026 with the same 102/102 tests and 83.08 % line coverage), not a live status badge. Jenkins runs on a private controller, so these results are published as archived evidence rather than as a live endpoint. For current status see [Testing, CI/CD and verification](#testing-cicd-and-verification) and the [live engineering status](https://www.dominicwokorach.me/api/engineering/status).

![Build 23 passed](https://img.shields.io/badge/Jenkins%20build%20%2323-passed-2f9e44?style=flat-square&logo=jenkins&logoColor=white)
![Tests 102 of 102](https://img.shields.io/badge/tests-102%2F102-2f9e44?style=flat-square)
![Failed 0](https://img.shields.io/badge/failed-0-2f9e44?style=flat-square)
![Skipped 0](https://img.shields.io/badge/skipped-0-2f9e44?style=flat-square)
![Pass rate 100 percent](https://img.shields.io/badge/pass%20rate-100%25-2f9e44?style=flat-square)
![Line coverage 83.09 percent](https://img.shields.io/badge/line%20coverage-83.09%25-1f6feb?style=flat-square)
![Branch coverage 82.98 percent](https://img.shields.io/badge/branch%20coverage-82.98%25-1f6feb?style=flat-square)
![Function coverage 84.54 percent](https://img.shields.io/badge/function%20coverage-84.54%25-1f6feb?style=flat-square)
![Pipeline duration 11m 03s](https://img.shields.io/badge/pipeline-11m%2003s-57606a?style=flat-square)

*Static badges recording build #23 only. They are not live CI status, and Jenkins, GitHub Actions and Vercel results are tracked independently.*

### Build verification

| Engineering metric | Result |
|---|---|
| Jenkins build | #23 |
| Build status | Passed (`SUCCESS`) |
| Pipeline duration | 11m 03s |
| JUnit test duration | 1m 47s |
| Automated tests | 102 / 102 passed |
| Failed tests | 0 |
| Skipped tests | 0 |
| Test pass rate | 100% |
| Line coverage | 83.09% (7,694 / 9,260) |
| Branch coverage | 82.98% (1,053 / 1,269) |
| Function coverage | 84.54% (492 / 582) |
| Tested branch | `feat/jenkins-ci-cd` |
| Tested commit | [`6cbcbd6`](https://github.com/domwokorach/DW-Professional/commit/6cbcbd676060259985892eac10916b3e03c5da95) |
| Build completed | 28 November 2026, 20:07 UTC |

Coverage is measured over the pipeline's own scope, which differs from the local `npm run test:coverage` scope reported in [Verified status snapshot](#verified-status-snapshot-1-december-2026). The two numbers are not comparable.

### Jenkins Pipeline Graph View

![Jenkins Pipeline Graph View for DW-Professional-CI build 23: sequential Tool Install, Checkout, Validate environment and Install stages, followed by two parallel quality-gate branches for web and mobile validation and for data and security validation, then Archive, a skipped Release manifest stage and successful Post Actions](docs/evidence/jenkins/pipeline-graph-view.webp)

*Build #23 ran eight quality gates across two parallel branches. **Web and mobile:** web type-checking, Next.js production build, Expo type-checking and Expo web export. **Data and security:** dependency security audit, PostgreSQL container provisioning, database migrations and the automated test suites. Artefacts were archived and post-build actions completed with workspace cleanup. The conditional Release manifest stage was correctly skipped for this branch.*

<details>
<summary><strong>Per-stage timings for build #23</strong></summary>

| Stage | Duration | Result |
|---|---:|---|
| Tool Install | 0.29s | Passed |
| Checkout | 44s | Passed |
| Validate environment | 17s | Passed |
| Install | 3m 45s | Passed |
| **Quality gates** (parallel) | **5m 17s** | **Passed** |
| → Web typecheck | 2m 59s | Passed |
| → Next.js build | 1m 54s | Passed |
| → Mobile typecheck | 13s | Passed |
| → Expo web export | 8s | Passed |
| → Security audit | 26s | Passed |
| → PostgreSQL container | 38s | Passed |
| → Database migrations | 32s | Passed |
| → Automated tests | 3m 13s | Passed |
| Archive | 4s | Passed |
| Release manifest | 0.29s | **Skipped** (conditional) |
| Post Actions | 2s | Passed |

Total wall-clock duration 662,963 ms (11m 03s). Running the quality gates in parallel completed 10m 13s of stage work in 5m 17s.

</details>

### Automated testing and test history

![Jenkins test history for DW-Professional-CI: trend charts for test counts and duration across builds 18 to 23, a duration distribution chart, and a results table listing build 18 with 1 test and 1 failure in 0 ms and build 23 with 102 tests, 0 failures and 0 skips in 1 minute 47 seconds](docs/evidence/jenkins/test-history.webp)

*JUnit test history recorded by Jenkins. Build #23 published 102 test results across 14 suites with no failures and no skipped tests, in 1m 47s.*

#### Test execution history

| Build | Total tests | Passed | Failed | Skipped | Test duration | Build result |
|---|---:|---:|---:|---:|---|---|
| #18 | 1 | 0 | 1 | 0 | 0 ms | Aborted |
| #23 | 102 | 102 | 0 | 0 | 1m 47s | Passed |

The two builds are **not** equivalent test suites and should not be read as a trend. Build #18 was aborted before the suites finished, so no usable JUnit report was written; the single recorded "failure" is the JUnit publisher reporting an unreadable report file, not a failing test or a code regression. Build #23 is the first build in this window to publish a complete report. The pipeline is deliberately configured with `allowEmptyResults: false` so that a missing report is surfaced as a failure rather than silently passing — which is exactly the behaviour visible in build #18.

### Engineering verification

- [Jenkins pipeline configuration](Jenkinsfile)
- [Automated tests](tests/)
- [Testing documentation](docs/TESTING.md)
- [Deployment and status publishing](docs/DEPLOYMENT.md)
- [Security policy](SECURITY.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Tested commit `6cbcbd6`](https://github.com/domwokorach/DW-Professional/commit/6cbcbd676060259985892eac10916b3e03c5da95)
- [Live engineering status endpoint](https://www.dominicwokorach.me/api/engineering/status)
- [Professional portfolio](https://www.dominicwokorach.me/)

### Verification scope

These screenshots are historical Jenkins evidence from build #23 of `feat/jenkins-ci-cd` at commit `6cbcbd6`, completed 28 November 2026. A successful result verifies **that commit only** — not the `master` branch and not the code currently deployed to production. Jenkins runs on a private, locally hosted controller that is not publicly reachable; these archived screenshots and artefacts are the published record. Jenkins, GitHub Actions and Vercel results are independent of one another and are never combined into a single status.

<a id="jenkins-setup"></a>

## Jenkins setup and pipeline reference

This section explains how the `DW-Professional-CI` job is configured and what its [`Jenkinsfile`](Jenkinsfile) does. It was written from the `Jenkinsfile`, `scripts/ci/publish-status.mjs` and the job configuration on the controller used for the recorded builds (read on 2026-12-01). It describes setup; the build results are in [Jenkins CI/CD — engineering evidence](#jenkins-evidence).

### Controller and agent requirements

- **Jenkins plugins** the pipeline relies on: Pipeline (`workflow-aggregator`), Git, Credentials and Credentials Binding, Plain Credentials (secret text), **JUnit** and **HTML Publisher** (both mandatory for the report steps), Timestamper (`timestamps()`), plus Pipeline Stage View or Graph View for the stage visualisation. The GitHub plugin is installed on that controller and is only needed for webhooks.
- **Agent:** `agent any` with Node.js 22 or newer and npm on `PATH`, `git`, and a machine that can run Playwright (it downloads its own browsers into `~/.cache/ms-playwright`). The `Validate environment` stage fails fast if Node is older than 22 or `package-lock.json` is missing.
- **Optional:** a throwaway PostgreSQL database for the integration tests (see [Database setup](#database-setup-and-migrations) and [docs/TESTING.md](docs/TESTING.md)). Without `TEST_DATABASE_URL` those tests are reported as skipped, never as passed.

### Job configuration

1. **New Item → Pipeline**, named `DW-Professional-CI`.
2. **Pipeline → Definition:** *Pipeline script from SCM*, SCM *Git*, repository `https://github.com/domwokorach/DW-Professional.git`, branch specifier of the branch to build (`*/feat/jenkins-ci-cd` on the recorded controller), script path `Jenkinsfile`. This job builds a single branch; pull-request builds would need a Multibranch Pipeline job.
3. **Parameters** (defined in the `Jenkinsfile`, all optional): `TEST_DATABASE_URL`, `BRANDED_BROWSERS`, `PW_WORKERS` (default 2) and `DEPLOYMENT_URL` (when set, a smoke-test stage runs against it).
4. **Retention** (set in the `Jenkinsfile`): the last 20 builds are kept, with artefacts kept for the last 5; each build has a 45-minute timeout and a newer build aborts an older one.

### Credentials

| Credential ID | Kind | Purpose |
|---|---|---|
| `github-status-token` | Secret text | Used only by `scripts/ci/publish-status.mjs` to post commit statuses. Create a **fine-grained personal access token** limited to the `DW-Professional` repository with **Commit statuses: write**, and add it under *Manage Jenkins → Credentials*. |

The token is bound with `withCredentials`, is sent only to `api.github.com` and is never printed. If it is missing the build still runs without publishing statuses. If GitHub rejects it (HTTP 401) the build result is unchanged but no statuses are published; the build log then says to regenerate the token.

### Build triggers and webhook

The job polls Git every five minutes (`pollSCM('H/5 * * * *')`). A **GitHub webhook is not configured**: a webhook needs a URL GitHub can reach, and the recorded controller is local and private. To switch to webhooks, expose Jenkins over HTTPS (for example a hosted controller or a tunnel), then:

1. In the repository, **Settings → Webhooks → Add webhook**: payload URL `https://<your-jenkins-host>/github-webhook/`, content type `application/json`, event *Just the push event*.
2. In the `Jenkinsfile`, replace `pollSCM('H/5 * * * *')` with `githubPush()` (the comment above the `triggers` block says the same).
3. Check **Recent Deliveries** in the webhook settings for a `200` response, then push a commit and confirm a build starts.

### Pipeline stages

| Stage | What it does |
|---|---|
| Checkout, Prepare reports | Checks out the commit, publishes a *pending* GitHub status, clears old reports and records a start time so stale reports are rejected |
| Validate environment, Install dependencies, Prisma clients | Node ≥ 22 check, `npm ci`, Prisma client generation |
| **Static analysis** (parallel) | ESLint, TypeScript (web), TypeScript (Expo), dependency audit |
| **Tests** (parallel) | Unit, Component and Integration suites, each writing JUnit XML |
| Coverage | `npm run coverage:report`; the `.c8rc.json` thresholds are not relaxed |
| **Build** (parallel) | Next.js production build; Expo type-check and web export, and the design-token package |
| Playwright browsers, Start test servers | Installs browsers and starts one `next start` and one static Expo Web server |
| **Browser tests** (parallel) | Chromium plus Mobile Chrome, Firefox, WebKit plus Mobile Safari, optional Chrome and Edge, Expo Web |
| **Quality checks** (parallel) | Responsive, Accessibility (axe-core), Visual regression, Lighthouse |
| Security checks, Verify deployment | Secret-leak scan; smoke tests only when `DEPLOYMENT_URL` is set |
| Validate test reports, Deployment readiness | Every required JUnit report must exist, be fresh and non-empty |

### Reports, artefacts and GitHub statuses

- **JUnit:** `reports/junit/*.xml` is published by the `junit` step in `post { always }` with `allowEmptyResults: false`, so a build with no reports cannot look healthy. `scripts/ci/validate-junit.mjs` checks the required reports (unit, component, integration, mobile, the browser groups, responsive, accessibility, visual and Lighthouse) and marks the build failed or unstable *after* publishing, so results are always visible.
- **Coverage:** c8 (V8) coverage, enforced at 80 % by `.c8rc.json`, published as the **Coverage** HTML report; Playwright and Lighthouse reports are published the same way with HTML Publisher.
- **Artefacts:** `reports/**`, `playwright-report/**`, `test-results/**`, `coverage/**` and CI logs are archived with `archiveArtifacts` and are downloadable from the build page.
- **GitHub statuses:** `scripts/ci/publish-status.mjs` posts `engineering/jenkins` (and `-tests`, `-suites`, `-coverage`, `-stages` when complete data exists) to the exact commit Jenkins tested. Values come from Jenkins' own files and anything unreadable is omitted, never invented. The publish step is wrapped so a GitHub failure never changes the build result.

### Failure handling

- `post { always }` publishes whatever reports exist, even when a stage failed; `success`, `failure` and `unstable` blocks log the outcome and `cleanup` runs last.
- Coverage uses `catchError`, so a shortfall fails the build but later stages still run and produce evidence.
- Missing, stale or empty reports fail the build rather than passing silently.

### Build status badge

A **live Jenkins badge is not provided**: the controller is private, so badge endpoints are not reachable from GitHub or this README, and the Embeddable Build Status plugin is not installed on it. The badges in the evidence section are static records of build #23, labelled as such. Live status comes from the commit statuses above and from the [engineering status endpoint](https://www.dominicwokorach.me/api/engineering/status). If Jenkins is later exposed publicly, install the plugin and use its badge URL.

### Remaining configuration requirements

Verified against the controller on 2026-12-01:

- **`github-status-token` is rejected by GitHub (HTTP 401)** in build #39, so no Jenkins status is currently published. Regenerate the token and update the credential.
- **No webhook is configured** (polling only; see above).
- **Build #39 failed** at `npm ci` on `70772c1` (lockfile `minimatch@11.0.9` against `11.0.10`), so no tests ran. Builds #23 and #24 on `6cbcbd6` are the last successful records.
- No Jenkins build exists for `master` (`726021c`) or the release commit `d850e53`.

<a id="live-engineering-status"></a>

## Live engineering status — reporting architecture

The Engineering section of the site (and the Expo app) reads one server-side endpoint, `GET /api/engineering/status`, and renders three independently attributed sources. **GitHub Actions is the primary public reporting source**; Jenkins CI/CD is a separate, secondary integration and Vercel reports the deployment.

| Source | What it supplies | How it is read |
|---|---|---|
| GitHub Actions | Latest `master` run of each workflow (`ci.yml`, `accessibility.yml`, `security.yml`, `codeql.yml`, `deployment-verification.yml`, `lighthouse.yml`), their jobs and steps, and the `engineering/test-report` commit status (tests and coverage) | GitHub REST API, server-side (`src/lib/engineering/status.server.ts`) |
| Jenkins CI/CD | Its own build, tests, coverage and stages, published to GitHub as `engineering/jenkins*` statuses (or read live from a local controller in development) | Same route, separate fields (`jenkins`, `jenkinsReport`); shown in a collapsible "Jenkins CI/CD · independent evidence" section |
| Vercel | The production deployment and the commit it runs | GitHub Deployments API (`deployment`, `provenance.deployed`) |

### The eight quality cards

The Live engineering status section shows a compact summary (overall status, verified checks out of eight, latest `master` commit, latest successful CI run, production deployment, last-checked time in UTC) above eight cards. Each card reads **its own tool's evidence**; a green workflow never turns a card green. Results come from `tools` in the status response, built by `src/lib/engineering/tools.ts`.

| Card | Evidence | Notes |
|---|---|---|
| ESLint | The `ESLint` step of `ci.yml`; `engineering/eslint` commit status (errors, warnings) | Counts exist only for `master` pushes |
| TypeScript | The `TypeScript (web)` step; the Expo type check is a separate item | The error count is not published separately |
| Node.js test runner | The `Tests with coverage` step and `engineering/test-report` | Named after the framework actually used; no Jest or Vitest suite is configured |
| Playwright | The `E2E and accessibility tests` step; `engineering/playwright` (counts, flaky, projects run) | Categories and "cross-browser" are reported only when their projects ran |
| axe-core | `engineering/axe-ci` (commit check) and `engineering/axe-production` (scheduled audit of the live site), shown as separate items | Automated checks do not establish WCAG conformance |
| CodeQL | `codeql.yml` job; open code-scanning alerts (needs a server-side `GITHUB_TOKEN` with code scanning access) | A passing analysis is never shown as zero findings |
| SonarQube | SonarQube Cloud's own quality gate, analysis and measures (`SONAR_PROJECT_KEY`, optional `SONAR_TOKEN`) | No project = Not configured; no analysis = Not run; unreachable = Unavailable |
| Lighthouse CI | `lighthouse.yml` job; `engineering/lighthouse-mobile` and `-desktop` statuses | Audits the commit's production build on the runner; Not run until the workflow has run on `master` |

`scripts/ci/tool-evidence.mjs` turns the real report files into the one-line statuses (and refuses to print anything when a report is missing). Statuses are published on `master` pushes only.

How the numbers are kept honest:

- **Attribution.** Master's HEAD is read from the branch itself (`/commits/master`), never from a workflow run. A passing run for any other commit is shown as **Stale** with both commits named; it is evidence, but not verification of the latest commit. Deployment verification is compared with the commit production runs, and the accessibility audit (which tests a live URL, not a commit) is compared with nothing and goes stale only when the weekly schedule is overdue.
- **Real jobs, not guesses.** CI rows (lint, type checking, unit/component/integration tests, browser tests, Next.js build, Expo tests and bundles, design-token build) are matched to the run's real jobs and steps by name. A step GitHub did not report is *Unavailable*, never *Passed*. The unit, component and integration suites run as one CI step, so they are reported together.
- **Tests.** Parsed and validated from the `engineering/test-report` status description. Pass rate = passed ÷ (passed + failed); skipped tests are never counted as passed, and a run that executed nothing shows *Unavailable*, not 100%. No per-suite breakdown is drawn for GitHub Actions because CI publishes none.
- **Coverage.** Lines, branches, functions and statements (statements only when CI published them: `scripts/report-summary.mjs` now includes `statements=`; older reports show *Not published*). Thresholds are read from `.c8rc.json`. Coverage is never substituted by the pass rate.
- **Jenkins is never merged.** Jenkins counts are not added to or substituted for GitHub Actions counts. With no Jenkins build for a commit the section says "Jenkins results have not been published for this commit."; a missing Jenkins report never hides GitHub Actions results and is not a global "Not configured".
- **CodeQL.** A successful analysis run is shown as such; it is not proof that zero vulnerabilities exist.
- **Public vs restricted.** Verified GitHub Actions results are public. Only the account or billing text GitHub attaches to a run that never started is withheld from the public page (`publicStatus` in `src/lib/engineering/format.ts`); it appears only with developer diagnostics (`NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS=1` or a non-production build).
- **Credentials.** `GITHUB_TOKEN` (read-only, optional but recommended: unauthenticated GitHub calls allow 60 requests an hour) and the Jenkins credentials are read on the server only and never appear in a response, the HTML or the Expo bundle.
- **Caching and refresh.** Each GitHub call is cached for 5 minutes (`REVALIDATE_SECONDS`), the route sends `s-maxage=300, stale-while-revalidate=600` and is rate limited, and a GitHub rate limit or outage serves the last good answer flagged *stale*. The client revalidates every 5 minutes and when the tab becomes visible again; the Refresh button has a 30-second cooldown and a failed refresh keeps the previous answer on screen.

The same shared modules drive the website and the Expo app (native iOS, native Android and Expo Web): `src/lib/engineering/{types,actions,parse,format,dashboard}.ts` hold the response types, workflow parsing, pass-rate and coverage logic; `apps/mobile/components/engineering/ActionsEvidence.tsx` renders them with React Native primitives and Reanimated (honouring the system reduce-motion setting).

<a id="github-actions"></a>

## GitHub Actions — CI/CD and Quality Gates

GitHub Actions is the project's hosted, public-facing automation: six workflows in `.github/workflows` lint, type-check, test, scan and build the code on GitHub-hosted runners, and probe the deployed site. It sits alongside the Jenkins pipeline above rather than replacing it. Jenkins runs on a private controller and is documented as archived evidence; GitHub Actions results are live, linked to real run records and kept strictly separate from both Jenkins and local results. **Neither GitHub Actions nor Jenkins gates Vercel deployments**: `master` has no branch protection (GitHub API, 2026-12-01), so a failing workflow does not stop a merge or a production deployment.

All figures in this section were read from GitHub on **2026-12-01** (UTC). They describe the stated commits only; for current status use the live badges above and the [live engineering status](https://www.dominicwokorach.me/api/engineering/status).

### Pipeline architecture

```mermaid
flowchart LR
    Dev["Developer commits and pull requests"] --> Repo["GitHub repository<br/>domwokorach/DW-Professional"]

    subgraph GHA["GitHub Actions workflows"]
        CI["CI<br/>lint, type-check, tests, Next.js build,<br/>Playwright and axe, Expo bundles,<br/>design-token package build"]
        SEC["Security<br/>npm audit, repository hygiene,<br/>dependency review"]
        CQL["CodeQL<br/>JavaScript and TypeScript analysis"]
        A11Y["Accessibility<br/>axe-core, scheduled or on demand"]
        DV["Deployment verification<br/>smoke tests on the live URL"]
        PUB["Publish design-token package<br/>on a published release"]
    end

    Repo -->|"pull request, push to master"| CI
    Repo -->|"pull request, push to master, weekly"| SEC
    Repo -->|"pull request, push to master, weekly"| CQL
    Repo -->|"weekly or manual"| A11Y
    Repo -->|"release published"| PUB

    CI --> Evidence["Published evidence<br/>run summaries, artefacts, engineering/test-report status"]
    SEC --> Evidence
    CQL --> Evidence
    A11Y --> Evidence
    DV --> Evidence
    PUB --> Pkg["GitHub Packages"]

    Repo -.->|"Git integration"| Vercel["Vercel (separate integration)"]
    Vercel -.->|"production deployment_status"| DV
    Jenkins["Jenkins DW-Professional-CI<br/>private controller (separate integration)"] -.->|"engineering/* commit statuses"| Repo
    Evidence --> Site["Engineering section and<br/>/api/engineering/status"]
```

Solid arrows are triggers or outputs of GitHub Actions. Dotted arrows are separate integrations (Vercel and Jenkins). There is no arrow from any workflow to Vercel because no deployment gate exists.

### Verified status overview

The same pipeline as a stacked overview, with each box showing the result **verified on 2026-12-01** instead of an assumed pass. Green is passed, red is failed, grey is unavailable or not run. Nothing here gates the Vercel deployment.

```mermaid
flowchart TB
    GH["<b>GitHub — DW-Professional</b><br/>Push · Pull request · Manual trigger"]

    subgraph GA["GitHub Actions — latest master 726021c"]
        direction TB
        A1["Lint and type-check: Passed"]
        A2["Node tests 567/567: Passed"]
        A3["Playwright E2E: Failed (14 failed, 157 passed)"]
        A4["Security: Failed (cross-spawn advisory, secret-scan fixtures)"]
        A5["CodeQL: Passed"]
        A6["Accessibility axe-core: Passed"]
        A7["Expo bundles and token package: Passed"]
        A8["Deployment verification: Failed (1 of 7 smoke tests)"]
    end

    subgraph JK["Jenkins CI/CD — private controller"]
        direction TB
        J1["Last passed: builds 23 and 24 on 6cbcbd6 (102/102 tests)"]
        J2["Builds 39, 40 and 42 on 70772c1: Failed at npm ci, no tests ran"]
        J3["No build on master or the v1.0.1 commit"]
        J4["Status publishing to GitHub: rejected (HTTP 401, then 403)"]
    end

    GH --> GA
    GH --> JK
    GA --> EV["<b>GitHub status checks</b><br/>Engineering evidence · informational, not a deployment gate"]
    JK -.-> EV
    GH -.->|"Git integration, independent of CI results"| VC["<b>Vercel — Production deployment</b><br/>Next.js portfolio website"]
    EV --> SITE["Engineering section on the website"]

    classDef pass fill:#e6f4ea,stroke:#2f9e44,color:#0b3d1a
    classDef fail fill:#fdecea,stroke:#d93025,color:#5f1a15
    classDef none fill:#eceff1,stroke:#78909c,color:#263238
    class A1,A2,A5,A6,A7,J1 pass
    class A3,A4,A8,J2,J4 fail
    class J3 none
```

Dotted lines are separate or informational paths. There is no arrow from the checks to Vercel because no deployment gate exists (`master` has no branch protection).

### Workflow reference

Verified against the YAML in `.github/workflows` on 2026-12-01.

| Workflow | Configuration | Triggers | Jobs and quality gates |
|---|---|---|---|
| CI | [`ci.yml`](.github/workflows/ci.yml) | `pull_request`, push to `master`, `workflow_dispatch` | **Lint and type-check** (ESLint, web and Expo `tsc`). **Unit, integration and component tests** against a throwaway PostgreSQL 16 service, `npm run test:coverage` enforcing the `.c8rc.json` 80 % thresholds. **Build and browser tests**: `npm run build`, then Playwright `chromium`, `mobile`, `a11y` and `a11y-mobile` projects. **Design-token package and Expo bundles**: `package:build`, Expo Doctor, import check, jest-expo tests, `expo export` for web, iOS and Android. |
| Security | [`security.yml`](.github/workflows/security.yml) | `pull_request`, push to `master`, weekly (Mon 05:17 UTC), `workflow_dispatch` | **Dependency audit** (`npm audit signatures`; `npm audit --omit=dev --audit-level=high` blocks). **Repository hygiene** (no tracked `.env*` files; pattern scan for private keys and cloud tokens). **Dependency review** (pull requests only, fails on high severity). |
| CodeQL | [`codeql.yml`](.github/workflows/codeql.yml) | `pull_request`, push to `master`, weekly (Tue 04:41 UTC), `workflow_dispatch` | **Analyze (javascript-typescript)** with the `security-extended` query suite, uploading to code scanning. |
| Accessibility | [`accessibility.yml`](.github/workflows/accessibility.yml) | Weekly (Mon 06:23 UTC), `workflow_dispatch` (optional `url`) | **axe-core** (`a11y` and `a11y-mobile` Playwright projects) against the production URL. Pull requests get the same suite inside `ci.yml`. |
| Deployment verification | [`deployment-verification.yml`](.github/workflows/deployment-verification.yml) | `deployment_status` (only a successful `Production` deployment), `workflow_dispatch` | **Smoke test**: the read-only `smoke` Playwright project against the deployed URL. Preview deployments are skipped by design. |
| Publish design-token package | [`publish-package.yml`](.github/workflows/publish-package.yml) | `release: published` | **Validate and publish**: release-version check, type-check, tests, application build, package build, then `npm publish` of `@domwokorach/dw-professional-design-tokens` to GitHub Packages. |

### Verified workflow evidence

Runs against **`726021c`** (latest `master`, 2026-12-01 15:29 UTC; what production serves) and **`d850e53`** (the `v1.0.1` release commit). Result states: Passed, Failed, Pending, Cancelled, Skipped, Unavailable, Not configured. Nothing here is counted as passed unless it executed and succeeded.

| Workflow | Run | Branch | Commit | Result | Duration | Verified |
|---|---|---|---|---|---|---|
| CI | [#56](https://github.com/domwokorach/DW-Professional/actions/runs/46693480501) | `master` | `726021c` | **Failed** (Playwright job: 14 failed, 157 passed, 3 skipped; the other three jobs passed) | 10 min 43 s | 2026-12-01 |
| Security | [#47](https://github.com/domwokorach/DW-Professional/actions/runs/46696253687) | `master` | `726021c` | **Failed** (critical `cross-spawn` advisory in production dependencies; secret scan matched fake test keys) | 1 min 11 s | 2026-12-01 |
| CodeQL | [#43](https://github.com/domwokorach/DW-Professional/actions/runs/46679671818) | `master` | `726021c` | **Passed** | 1 min 39 s | 2026-12-01 |
| Accessibility | [#3](https://github.com/domwokorach/DW-Professional/actions/runs/46689011026) | `master` | `726021c` | **Passed** (24 passed, 2 skipped, against the production URL) | 1 min 54 s | 2026-12-01 |
| Deployment verification | [#74](https://github.com/domwokorach/DW-Professional/actions/runs/46696268622) | `master` | `726021c` | **Failed** (6 of 7 smoke tests passed; phone-width horizontal overflow of 5 px, limit 1 px) | 1 min 06 s | 2026-12-01 |
| Publish design-token package | none | `v1.0.1` | `d850e53` | **Unavailable**: the only run record is no longer accessible; package confirmed not published (see below) | n/a | 2026-12-01 |
| CodeQL | [#35](https://github.com/domwokorach/DW-Professional/actions/runs/46543228790) | `master` | `d850e53` | **Passed** (attempt 2) | 1 min 25 s | 2026-12-01 |
| CI | none | `master` | `d850e53` | **Unavailable**: run record no longer accessible (recorded: Failed, Playwright 10 failed, 160 passed) | 18 min 53 s (recorded) | 2026-12-01 |
| Security | none | `master` | `d850e53` | **Unavailable**: run record no longer accessible (recorded: Failed, same two jobs as above) | 1 min 20 s (recorded) | 2026-12-01 |
| Deployment verification | none | `master` | `d850e53` | **Unavailable**: run record no longer accessible (recorded: Failed) | 1 min 35 s (recorded) | 2026-12-01 |

Run #56 is a `workflow_dispatch` run of the CI workflow; the others were dispatched, pushed or scheduled as shown in [`runs.json`](docs/evidence/github-actions/2026-12-01/runs.json). Deployment verification on preview deployments is **Skipped** by its `if` condition and is not a result.

#### Failure causes (read from the logs)

- **CI, Playwright job**: genuine assertion failures in `education.spec.ts`, `reveal.spec.ts` (slide in/out timeline) and, intermittently, `health.spec.ts` (`/en-gb`), in the `chromium` and `mobile` projects only; none were in the `a11y` projects. Details from the CI #56 log: the `education` test (as it exists on `master`) fails at `expect(page.locator('#experience')).toHaveCount(0)` because the page still renders one `#experience` section (the `.section-tag` "06" check is never reached); the `health` test sees one `503 (Service Unavailable)` console error on `/en-gb` (the failing request was not identified); `reveal` tests time out at 45 s in `page.evaluate`, report direction `above` where `below` was expected, fail the reduced-motion check, and measure layout shift 0.137 against a limit of 0.1. Retries did not change the outcome. These are not billing or infrastructure failures. `tests/e2e/reveal.spec.ts` and `education.spec.ts` differ between `master` and `feature/projects-3d-marquee`, so the result for `master` says nothing about the branch's versions of those tests, which have not been run in GitHub Actions. The failures have not been fixed by this documentation change.
- **Security, Dependency audit**: `cross-spawn` 7.0.0–7.0.6, severity critical ([GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)), blocking the `--audit-level=high` gate. This differs from the local result of 0 vulnerabilities recorded in the status snapshot below, so the local figure should be treated as superseded until the lockfile is checked.
- **Security, Repository hygiene**: the key-pattern scan matches fake `AKIA…` placeholder keys in `tests/avatar-and-resume-admin.test.ts` and `tests/s3-uploads.test.ts`. These are test fixtures, not credentials, but the gate fails until they are changed or excluded.
- **Deployment verification**: against the live site, `deployment.spec.ts` › responsive › phone width found 5 px of horizontal overflow (limit 1 px). An earlier run against the Vercel deployment URL also recorded 302 responses where `[307, 308, 401, 403]` was expected.

### GitHub Actions test results

From CI run [#56](https://github.com/domwokorach/DW-Professional/actions/runs/46693480501) (`726021c`). These are GitHub Actions results only; Jenkins and local figures appear elsewhere in this README and are not comparable.

| Area | Result in GitHub Actions |
|---|---|
| Unit, integration and component | **Passed**: 567 of 567 Node tests, 0 failed, 0 skipped (one `npm run test:coverage` run against PostgreSQL 16; per-suite counts are not published separately by this job) |
| Coverage (c8, enforced 80 %) | Statements 80.47 % (17,126/21,282), branches 84.85 % (4,881/5,752), functions 84.19 % (767/911), lines 80.47 %. Thresholds met; the 100 % target is **not** met |
| Playwright E2E (`chromium`, `mobile`) | **Failed**: see failure causes above |
| Accessibility (axe-core) | **Passed** in the Accessibility workflow (#3, 24 passed, 2 skipped). In CI no `a11y` project test failed |
| Cross-browser (Firefox, WebKit, Safari profile) | **Not configured** in GitHub Actions: CI installs Chromium only; `test:e2e:cross` is not run there |
| Mobile (jest-expo) | **Passed**: 6 suites, 51 of 51 tests |
| Expo Doctor and import check | **Passed**: 20 of 20 checks |
| Expo bundle validation | **Passed**: web, iOS and Android exports completed |
| Next.js production build | **Passed** (the `npm run build` step succeeded before the Playwright step) |
| Design-token package build | **Passed** (`npm run package:build`) |

Reports produced by CI: the `test-reports` artefact (JUnit `all.xml` and the c8 coverage report with `coverage-summary.json` and `lcov.info`), `playwright-reports` (HTML report, traces and `e2e.xml`; large, about 564 MiB for run #56) and `expo-reports` (`mobile.xml`). GitHub retains artefacts and logs for 90 days. The `test` job also publishes an `engineering/test-report` commit status on `master` pushes.

### Live Engineering Status — Code Coverage

Coverage is measured by **c8 (V8 native coverage)** over `src/**`, excluding `.d.ts` files, generated data sources and adapted third-party components (see `.c8rc.json` for the full exclusion list). The mandatory threshold for every metric is **80 %**, enforced by `.c8rc.json`; the preferred target is **85 %**.

> **This is a point-in-time snapshot**, not a live badge. The numbers come from `reports/coverage/coverage-summary.json` produced on branch `refactor/simplify-engineering-dashboard` at commit `c6cc2cc` (2026-12-02). The live Engineering section of the portfolio site (`/api/engineering/status` and the Live engineering status panel) shows the most recent CI-verified result, refreshed every five minutes.

![Statements 81.74%](https://img.shields.io/badge/statements-81.74%25-2f9e44?style=flat-square)
![Branches 85.77%](https://img.shields.io/badge/branches-85.77%25-2f9e44?style=flat-square)
![Functions 84.60%](https://img.shields.io/badge/functions-84.60%25-2f9e44?style=flat-square)
![Lines 81.74%](https://img.shields.io/badge/lines-81.74%25-2f9e44?style=flat-square)
![Threshold 80%](https://img.shields.io/badge/threshold-80%25-1f6feb?style=flat-square)
![Target 85%](https://img.shields.io/badge/target-85%25-e09209?style=flat-square)

#### Coverage summary table

| Coverage category | Coverage | Covered / Total | Minimum | Result |
|---|---:|---:|---:|---|
| Statements | 81.74 % | 18,771 / 22,964 | 80 % | **Passed** |
| Branches | 85.77 % | 5,654 / 6,592 | 80 % | **Passed** |
| Functions | 84.60 % | 830 / 981 | 80 % | **Passed** |
| Lines | 81.74 % | 18,771 / 22,964 | 80 % | **Passed** |

All four mandatory thresholds are met. Branches (85.77 %) exceed the 85 % preferred target. Functions (84.60 %) are 0.40 pp below target; statements and lines (81.74 %) are 3.26 pp below target.

#### Terminal coverage output

```
=============================== Coverage summary ===============================
Statements   : 81.74% ( 18771/22964 )
Branches     : 85.77% ( 5654/6592 )
Functions    : 84.6%  ( 830/981 )
Lines        : 81.74% ( 18771/22964 )
================================================================================
```

Executed with `npm run test:coverage` against a throwaway PostgreSQL instance on port 5440. Source: `reports/coverage/coverage-summary.json`.

#### Coverage quality gates

| Attribute | Value |
|---|---|
| Commit | `c6cc2cc` (`refactor/simplify-engineering-dashboard`, 2026-12-02) |
| Executed at | 2026-12-02 (UTC) |
| Reporting source | `reports/coverage/coverage-summary.json` |
| Mandatory threshold | 80 % for every metric (`.c8rc.json`) |
| Preferred target | 85 % for every metric |
| Uncovered statements | 4,193 of 22,964 |
| Uncovered branches | 938 of 6,592 |
| Uncovered functions | 151 of 981 |
| Uncovered lines | 4,193 of 22,964 |
| Overall quality gate | **Passed** (all four mandatory thresholds met) |

The Live engineering status panel on the portfolio site automatically retrieves the latest CI-verified coverage from the `engineering/test-report` commit status and displays animated progress bars for all four metrics with the 80 % threshold and 85 % target marked. GitHub Actions run numbers, Jenkins build numbers and the live endpoint are authoritative over this static snapshot. Historical and current results are always clearly distinguished: the snapshot above is dated and branch-attributed, while the portfolio panel shows the CI commit and timestamp.

### Archived evidence

GitHub run records can become inaccessible, so sanitised summaries are kept in the repository under [`docs/evidence/github-actions/2026-12-01/`](docs/evidence/github-actions/2026-12-01/): [`runs.json`](docs/evidence/github-actions/2026-12-01/runs.json) (current and historical run metadata), [`ci-56-summary.json`](docs/evidence/github-actions/2026-12-01/ci-56-summary.json), [`ci-56-coverage-total.json`](docs/evidence/github-actions/2026-12-01/ci-56-coverage-total.json), [`ci-56-expo-mobile-junit.xml`](docs/evidence/github-actions/2026-12-01/ci-56-expo-mobile-junit.xml) and failure-log excerpts for CI #56, Security #47 and Deployment verification #74. Timestamps and runner prefixes were removed; no secrets are included. The full Playwright report and coverage HTML were not archived because of their size.

### Billing recovery and historical failures

- **Before 2026-12-01 16:14 UTC:** CI, Security, CodeQL and Deployment verification failed within 3 to 12 seconds on every checked commit, and the engineering endpoint reported "The job was not started because your account is locked due to a billing issue". No test or analysis result existed, and none of those failures counted as a test result.
- **After:** the outstanding balance was paid. Reruns started at 16:14 UTC on 2026-12-01 executed real steps for the first time (CodeQL #43 passed; CI ran lint, tests and builds), so the restriction is confirmed removed by execution, not assumed.
- **Historical failures are preserved** in [`runs.json`](docs/evidence/github-actions/2026-12-01/runs.json) as `historical` records and are not overwritten by newer results.
- **Removed run records.** Several failed run records were no longer retrievable by the time they were re-read (the API and the run pages returned 404), including CI #45 and #54, Security #36 and #44, Deployment verification #66 and #71, and Publish design-token package #1. Retention is 90 days, so retention does not explain it, no repository code deletes runs, and the cause could not be determined. For each of these: **Original run record is no longer accessible.** Historical metadata retained from previously captured evidence is in `runs.json`.
- **Package publication: not published (verified 2026-12-01).** After the `read:packages` scope was added, the GitHub Packages API listed no npm packages for `domwokorach` and returned 404 for `dw-professional-design-tokens`, so `@domwokorach/dw-professional-design-tokens@1.0.1` is **not** in the registry. The only `v1.0.1` publish run failed in 4 seconds and its record is no longer accessible, so there is no run to rerun; the workflow only triggers on `release: published`.

### Release verification (`v1.0.1`)

| Item | Commit | Evidence |
|---|---|---|
| Published release | `d850e53` (`d850e532e5cbced4fc53e05ba97508c3e768a66e`) | Tag `v1.0.1` (lightweight, points at this commit) and GitHub release published 2026-12-01 15:05 UTC |
| Latest `master` | `726021c` | Merge of PR #13, 2026-12-01 15:29 UTC |
| GitHub Actions, latest `master` | `726021c` | Table above: CodeQL and Accessibility passed; CI, Security and Deployment verification failed |
| GitHub Actions, release commit | `d850e53` | CodeQL #35 passed; CI, Security and Deployment verification records are no longer accessible (recorded as failed); Publish unavailable |
| Jenkins | `6cbcbd6` and `70772c1`, both on `feat/jenkins-ci-cd` | Builds #23 and #24 (SUCCESS, `6cbcbd6`) and build **#39 (FAILURE, `70772c1`, started 2026-12-01 16:23 UTC, 7 min 17 s)**; #39 stopped at `npm ci` (lockfile `minimatch@11.0.9` does not satisfy `11.0.10`), so **no tests ran**, and its GitHub statuses were not published because GitHub rejected the Jenkins token (HTTP 401). Source: local `~/.jenkins` build record. **No Jenkins build exists** for `d850e53` or `726021c` |
| Vercel production | `726021c` | `/api/engineering/status` (2026-12-01 16:54 UTC) reports commit `726021c`; deployment `dw-professional-bxf2g32iy` reported success at 15:30 UTC. It is **not** the release commit: production has moved on from `v1.0.1` |

A passing result for one commit says nothing about another. The `v1.0.1` release commit has no complete passing Actions result, and no commit has a passing CI result.

## Prerequisites

- Node.js 22 or newer (CI uses 24).
- npm.
- PostgreSQL only when persistence, comments, admin tools or Portfolio Access records are required.
- Optional service accounts for Resend, Amazon S3, LinkedIn, Companies House and OpenWeather.

## Installation

```bash
git clone <repository-url>
cd DW-Professional
npm install
cp .env.example .env
```

`npm install` generates both Prisma clients through the `postinstall` script. Replace values in `.env` with credentials from your own services. Never commit `.env`, `.env.local` or copied production settings.

## Environment configuration

The application renders without environment variables, but integrations remain unavailable until configured. `.env.example` is the authoritative template.

| Group | Variables | Purpose |
|---|---|---|
| Site | `NEXT_PUBLIC_SITE_URL` | Canonical production origin and QR/redirect URLs. |
| Email | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Email provider credentials plus the contact recipient and verified sender. |
| Portfolio database | `DATABASE_URL`, `PORTFOLIO_DATABASE_URL`, `DATABASE_SCHEMA` | Enquiries, comments, administrators and Portfolio Access records. |
| Notifications | `COMMENTS_NOTIFY_EMAIL`, `PORTFOLIO_ACCESS_NOTIFY_EMAIL` | Optional notification recipients. |
| Contact storage | `AWS_REGION`, `AWS_S3_BUCKET_NAME` | Private S3 attachment uploads. |
| Local AWS credentials | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Local development only; prefer workload identity in production. |
| Company data | `COMPANY_DATABASE_URL`, `COMPANY_DATABASE_SCHEMA`, `AWS_S3_BUCKET`, `AWS_S3_KEY`, `COMPANIES_S3_URI`, `AWS_S3_ENDPOINT`, `COMPANIES_HOUSE_API_KEY` | Company dataset import, search and verification. |
| LinkedIn | `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, `LINKEDIN_REDIRECT_URI` | Optional Portfolio Access OpenID Connect flow. |
| Weather | `OPENWEATHER` | Optional London weather quick fact. |
| Proxy trust | `TRUST_PROXY_HEADERS` | Opt in only when a trusted non-Vercel proxy overwrites forwarded IP headers. |

Use placeholders in shared examples:

```ini
DATABASE_URL="your-database-url"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
RESEND_API_KEY="your-resend-api-key"
```

All secrets are server-only. Do not add `NEXT_PUBLIC_` to a secret variable.

## Local development

```bash
npm run dev
```

Open <http://localhost:3000/en-gb>. `/` redirects to the localised home route. Optional integrations fail closed or show their documented unavailable state when not configured.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Generate icons and Prisma clients and create the production build. |
| `npm start` | Serve the completed production build. |
| `npm run lint` | ESLint (flat config, CLI). `npm run lint:fix` applies safe fixes. |
| `npm run typecheck` | TypeScript for the web app and the Expo app (`typecheck:web`, `typecheck:mobile`). |
| `npm test` | All Node/TypeScript test suites with JUnit output; `test:unit`, `test:integration`, `test:component`, `test:coverage` run parts. |
| `npm run test:e2e` / `test:a11y` | Playwright browser and axe accessibility tests. See [docs/TESTING.md](docs/TESTING.md). |
| `npm run package:build` | Generate the reusable design-token package from the canonical CSS source. |
| `npm run icons` | Rebuild `src/data/stack-icons.ts` from configured Iconify identifiers. |
| `npm run db:generate` | Generate the portfolio Prisma client. |
| `npm run db:migrate` | Create or apply portfolio migrations in development. |
| `npm run db:deploy` | Apply committed portfolio migrations in deployment environments. |
| `npm run db:studio` | Open Prisma Studio for the portfolio database. |
| `npm run db:seed` | Create or intentionally reset the first administrator from temporary environment values. |
| `npm run companies:generate` | Generate the separate company-data Prisma client. |
| `npm run companies:migrate:dev` | Create or apply company-data migrations in development. |
| `npm run companies:migrate` | Apply committed company-data migrations. |
| `npm run companies:import` | Import the configured Companies House dataset. |
| `npm run admin -- <command>` | Manage administrator accounts and sessions from the terminal. |

Linting runs through the ESLint CLI (`npm run lint`); `next build` no longer lints. CI runs lint, both type-checks, the tests and a production build on every pull request.

## Mobile app

`apps/mobile` is an Expo Router app that runs in Expo Go on iOS and Android, and in the browser. It imports this site's data modules from `src/data`, so content is edited once. See [apps/mobile/README.md](apps/mobile/README.md).

```bash
npm install                  # from the repository root (npm workspaces)
cd apps/mobile
npx expo start               # scan the QR code with Expo Go
npm run web                  # syncs public/ into apps/mobile/public, then starts the web build
npm run typecheck
```

## Database setup and migrations

The main schema is [prisma/schema.prisma](prisma/schema.prisma). `prisma.config.ts` uses `PORTFOLIO_DATABASE_URL` when supplied, otherwise `DATABASE_URL`, and scopes tables to `DATABASE_SCHEMA` (`portfolio` by default).

```bash
npm run db:generate
npm run db:migrate       # local development
npm run db:deploy        # CI/production
```

The separate company-search schema is [prisma/company/schema.prisma](prisma/company/schema.prisma) and always uses `COMPANY_DATABASE_URL`. See [docs/COMPANIES.md](docs/COMPANIES.md).

To create an administrator, temporarily set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, apply migrations and run `npm run db:seed`. Remove the plaintext password from the environment after creation. See [docs/COMMENTS.md](docs/COMMENTS.md) for moderation details.

## Testing, CI/CD and verification

### Test suites

| Suite | Command | What it covers | Report |
|---|---|---|---|
| Unit | `npm run test:unit` | Pure logic: dates and durations, content data, GitHub contributions, validation, authentication, engineering status, HTML email markup, Expo asset references. | `reports/junit/unit.xml` |
| Component | `npm run test:component` | React components rendered in jsdom. | `reports/junit/component.xml` |
| Integration | `npm run test:integration` | Company search, résumé flow and migrations against PostgreSQL. | `reports/junit/integration.xml` |
| Coverage | `npm run test:coverage` | All Node suites with V8 coverage and the thresholds in `.c8rc.json`. | `reports/coverage/` |
| Browser | `npm run test:e2e` | Playwright (Chromium and a Pixel 7 profile): navigation, carousel, dialogs, previews, themes, responsive layouts. | `reports/junit/e2e.xml`, `playwright-report/` |
| Accessibility | `npm run test:a11y` | axe-core (WCAG 2.0–2.2 A/AA rules) in light and dark themes, touch targets, keyboard checks. | `playwright-report/` |
| Smoke | `PLAYWRIGHT_BASE_URL=<url> npx playwright test --project=smoke` | Read-only checks against a deployed URL. | `playwright-report/` |

Automated accessibility checks find only a subset of issues and are not a WCAG conformance claim; manual screen-reader review is described in [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).

**Database-backed tests need a throwaway database.** Set `TEST_DATABASE_URL` to a PostgreSQL database that exists only for testing (they delete rows) and apply both migration sets first (see [docs/TESTING.md](docs/TESTING.md)). Without it those tests are reported as **skipped**, never as passed, and the coverage thresholds will not be met. Never point it at a real database.

### Pipelines

- **GitHub Actions** (`.github/workflows`): `ci.yml` (lint, type-checks, tests with coverage against a PostgreSQL service, Playwright and axe), `security.yml` (npm audit, signatures, dependency review, secret and env-file checks), `codeql.yml`, `accessibility.yml` (scheduled), `deployment-verification.yml` (smoke tests after a deployment) and `publish-package.yml`. Actions are pinned to commit SHAs and use least-privilege permissions. Dependabot (`.github/dependabot.yml`) updates npm and GitHub Actions weekly.
- **Jenkins** (`Jenkinsfile`, job `DW-Professional-CI`): checkout, environment validation, `npm ci`, Prisma clients, parallel ESLint / web type-check / Expo type-check / dependency audit, parallel unit / component / integration suites, coverage gate, production build, parallel Playwright and Expo web export, accessibility tests, and an optional deployment smoke test. JUnit reports in `reports/junit/*.xml` are published even when a stage fails (`allowEmptyResults: false`), and reports, coverage and Playwright output are archived. Pipeline parameters: `TEST_DATABASE_URL` and `DEPLOYMENT_URL`.
- **Vercel** deploys from Git. Nothing in this repository deploys to production automatically beyond that integration.

### How results are reported

The Engineering section and `/api/engineering/status` read live data (GitHub Actions, deployments, test numbers published by CI, Jenkins when configured) and never hard-code a pass. Each check is one of:

| State | Meaning |
|---|---|
| Passed | Executed and succeeded. |
| Failed | Executed with failures. |
| Skipped | Not executed because of a declared condition. |
| Running / Pending | In progress or queued. |
| Unavailable | No data, unreachable, or the run never started (for example a billing-locked GitHub account). |
| Stale | The result refers to an older commit or verification period. |

An unavailable, skipped or stale result is never shown as passed.

### Archived Jenkins screenshots (28 November 2026)

![Jenkins DW-Professional-CI build 23: all pipeline stages passed and all 102 tests passing in about 11 minutes](docs/images/jenkins-build-23.webp)

*Jenkins `DW-Professional-CI` build #23 (Overview): every stage passed and 102 of 102 tests passed in about 11 minutes. This run built the `feat/jenkins-ci-cd` branch at `6cbcbd6`, not `feat/github-activity`. Full evidence: [Jenkins CI/CD — engineering evidence](#jenkins-evidence).*

![Jenkins DW-Professional-CI job page: build list, last successful artifacts, test result trend from build 18 to 23 and the Stage View with per-stage timings](docs/images/jenkins-dashboard.webp)

*The `DW-Professional-CI` job page: the build list (#23 on 28 November, #18 on 27 November), the last successful build's archived artifacts (build and coverage summaries, `junit.xml`, `lcov.info`, build logs, the Next.js build, the Expo web export, `npm-audit.json` and `test-summary.json`), the Test Result Trend from #18 to #23, and the Stage View with average and per-stage timings for the 18-stage pipeline (about 11 minutes end to end).*

### Verified status snapshot (2 December 2026)

Every row was produced or checked on 2026-12-02 for this documentation review, on branch `refactor/simplify-engineering-dashboard` at `c6cc2cc` unless stated. These are point-in-time results; the live Engineering section is the source of truth.

| Check | Result | Source |
|---|---|---|
| ESLint | **Failed**: 1 error, 39 warnings (unused import in `tests/jenkins-test-evidence.test.ts`) | `npm run lint`, local |
| TypeScript (web and Expo) | Passed (exit 0) | `npm run typecheck`, local |
| Unit / component / mobile suites | 310/310, 207/207 and 56/56 passed, 0 skipped | `test:unit`, `test:component`, `test:mobile`, local |
| Mobile import check | Passed | `npm run check:mobile-imports` |
| Node suites with coverage | 615 passed, 0 failed, 0 skipped, with a throwaway PostgreSQL on :5440 | `npm run test:coverage`, local |
| Coverage (c8, `src/**` less exclusions) | Statements 81.74 % (18,771/22,964), branches 85.77 % (5,654/6,592), functions 84.60 % (830/981), lines 81.74 %. Enforced threshold 80 %: all four gates **passed**. Preferred target 85 %: branches met, functions and statements/lines not yet met | `reports/coverage/coverage-summary.json` |
| `npm audit`, `npm audit --omit=dev` | 0 vulnerabilities | local, live registry |
| `npm audit signatures` | 452 packages with verified attestations | local |
| Jenkins `DW-Professional-CI` #23 and #24 | Both SUCCESS on `feat/jenkins-ci-cd` at `6cbcbd6`; #24 ran 8 min 13 s from 2026-11-29 16:47 UTC with 102/102 tests, line coverage 83.08 % (7,693/9,260) | `~/.jenkins` build records and archived artefacts (local controller, not public) |
| Jenkins on `master` or this branch | **No build has run** (Jenkins build #39 ran on `feat/jenkins-ci-cd` at `70772c1` and failed at `npm ci`, with no tests run); no `engineering/*` commit status exists on `d850e53` or `25f32b8` | GitHub commit statuses |
| GitHub Actions | **Billing lock removed; workflows now execute.** Latest results on `726021c`: CodeQL and Accessibility passed; CI, Security and Deployment verification **failed** with real causes (see [GitHub Actions](#github-actions)). Earlier `25f32b8` failures were the billing lock and are historical | GitHub API, 2026-12-01 16:5x UTC |
| Production | Latest production deployment `dpl_7zkdNBDf…` is Ready; the engineering endpoint reports commit `d850e53` (`master`). `/.well-known/security.txt` returns 200 and `Content-Security-Policy-Report-Only` is sent | Vercel CLI, live requests |

**Not run for this review:** the Playwright suites (`test:e2e`, `test:e2e:cross`, `test:responsive`, `test:a11y`, `test:visual`, `test:expo-web`), `test:lighthouse`, `npm run build`, `doctor:mobile`, and the native Expo exports. An earlier local run recorded in `reports/junit-summary.txt` lists 801 tests with **10 failed** and 1 skipped in the Chromium end-to-end report; the cause was not investigated here, and that run predates the current commit. The Jenkins figures above came from a different pipeline scope (it measures only the files its run loaded), so they are not comparable with the local coverage figures. Coverage numbers above are from `reports/coverage/coverage-summary.json` on branch `refactor/simplify-engineering-dashboard` at `c6cc2cc`, verified 2026-12-02.

## Production build

```bash
npm run typecheck
npm run build
npm start
```

The build regenerates derived icons and both Prisma clients before compiling. Generated clients and build outputs are ignored by Git.

## Deployment

The current production target is Vercel. Configure server-side variables in the deployment environment, set `NEXT_PUBLIC_SITE_URL`, and run `npm run db:deploy` against the intended database before promoting schema-dependent features.

### Deployment state (verified 2026-12-01)

- **Canonical Vercel project:** `dw-professional` (Next.js, Node 24.x), team `domwokorachs-projects`, linked locally through `.vercel/project.json`. Its production domain is <https://www.dominicwokorach.me>. There is no `vercel.json`.
- **Git integration:** production deployments build from `master`; other branches and pull requests get Preview deployments. At the time of checking, the latest production deployment was Ready and the Engineering endpoint reported commit `d850e53`, the merge of PR #31. A GitHub `Vercel` commit status of `success` exists on that commit.
- **Environment variables:** configured in Vercel, not in the repository; `.env.example` lists names only. Their scoping was not inspected.
- **Quality gates:** Jenkins and GitHub Actions are **not** wired as a blocking gate for Vercel deployments. Branch protection is not enabled on `master` (GitHub API, 2026-12-01). GitHub Actions now runs (the billing lock was removed on 2026-12-01) but CI, Security and Deployment verification currently fail on `726021c`, and no Jenkins build exists for the deployed commit.
- **Smoke tests:** the `smoke` Playwright project and `deployment-verification.yml` exist. On 2026-12-01 a manual run against <https://www.dominicwokorach.me> (Deployment verification #74, `726021c`) passed 6 of 7 tests and failed one (5 px horizontal overflow at phone width). Earlier recorded results are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
- **Rollback:** use Vercel's instant rollback to a previous production deployment (dashboard, or `vercel rollback`), then fix forward on a branch. This procedure was not exercised for this review.
- **Obsolete environments:** GitHub's deployment environments are now only `Preview` and `Production` (GitHub API, 2026-12-01), and no deployment named `dw-test-developer-1789332616214-LtPN` appears in the `domwokorachs-projects` Vercel project or deployment lists. This is consistent with the removal described in [docs/releases/v1.0.1.md](docs/releases/v1.0.1.md), but the removal itself was not observed, and Vercel resources outside the CLI's reach were not checked. Nothing was deleted by this review.

Never expose Prisma Studio, administrator scripts, database URLs or long-lived AWS credentials publicly. Prefer Vercel Marketplace integrations or workload identity where supported.

## Architecture

```mermaid
flowchart LR
  visitor[Visitor browser] --> web[Next.js on Vercel]
  phone[Expo app: iOS, Android, web] -->|reads production API| web
  phone -. shares .-> data[src/data and design tokens]
  web --> data
  web --> pg[(PostgreSQL: portfolio schema)]
  web --> cdb[(PostgreSQL: company schema)]
  web --> ch[Companies House live API]
  web --> resend[Resend email]
  web --> s3[Amazon S3 private storage]
  web --> li[LinkedIn OpenID Connect]
  web --> gh[GitHub API: contributions, commit]
  web --> ow[OpenWeather, server-side]
  web --> cld[Cloudinary media]
  jenkins[Jenkins, local controller] -->|commit statuses| gh
  jenkins -->|archived reports| eng[Engineering section]
  web --> eng
  git[GitHub master] -->|integration| web
```

Diagram checked against the route handlers, Prisma schemas, `Jenkinsfile` and Vercel link on 2026-12-01. Jenkins is reachable only on the owner's machine, and its statuses reach GitHub only for builds that were run with the status credential. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for sequence diagrams.

## Project structure

```text
/
├── .github/workflows/       CI, security, CodeQL, accessibility, deployment verification and package publishing
├── docs/                    Operational guides for comments, company data and S3
├── apps/
│   └── mobile/              Expo app for iOS, Android and web (see its README)
├── packages/
│   └── design-tokens/       Reusable generated light/dark CSS token package
├── prisma/                  Main and company schemas plus committed migrations
├── public/                  Hero imagery, audio and decoder assets
├── scripts/                 Admin, import, media and generated-icon tooling
├── src/
│   ├── app/                 App Router pages, layouts and API route handlers
│   ├── components/
│   │   ├── ui/              Shared primitives and adapted third-party components
│   │   ├── layout/          Site-wide header, footer, theme and background
│   │   └── <feature>/       Feature sections such as contact, comments and hero
│   ├── config/              Site, legal, media and feature configuration
│   ├── data/                Static portfolio content and generated icon data
│   ├── hooks/               Shared React hooks
│   ├── lib/                 Validation, services and server-only integrations
│   │   └── admin/           Authentication, moderation and audit services
│   ├── styles/              Global tokens and section-scoped CSS
│   ├── types/               Shared domain types
│   └── views/               Route-level page compositions
├── tests/                   Automated tests
├── COPYRIGHT.md             Ownership and third-party copyright boundaries
├── DESIGN.md                Design-system and component conventions
├── LICENSE.md               Repository licence and third-party notice
└── PRIVACY.md               Developer-facing data-handling documentation
```

Feature components remain grouped by domain instead of being moved into a new `sections` folder solely for naming. Server integrations use the `*.server.ts` suffix where applicable. Shared React hooks live only in `src/hooks`.

## Accessibility

- Semantic headings, landmarks, lists, forms, `<blockquote>` and `<time>` elements are used where appropriate.
- Keyboard focus states remain visible and interactive controls meet practical touch-target sizes.
- Validation errors are associated with fields and status changes use ARIA live regions.
- Motion-heavy experiences honour `prefers-reduced-motion` and remain usable without animation.
- Responsive layouts avoid page-level horizontal scrolling and preserve readable text sizes.
- Light and dark themes use shared contrast-aware tokens.

See [DESIGN.md](DESIGN.md) and the live `/accessibility` page for implementation details.

## Security

- Public API routes validate data again on the server and apply rate limits to submission endpoints.
- Submission identifiers provide idempotency for retries and duplicate clicks.
- Administrator passwords are hashed with Argon2id; sessions use random tokens stored as hashes and HttpOnly cookies.
- Uploaded files are type/size checked. S3 objects remain private and use short-lived signed URLs.
- Secrets are read only in server code and ignored environment files.
- Public comment output excludes private moderation data.

Security controls reduce risk but are not a certification. Review dependencies, access policies and retention settings before each production release.

## Development and contribution notes

- Keep edits feature-scoped and preserve the established data/config/component separation.
- Put reusable interaction primitives in `src/components/ui`; keep feature-specific UI beside its section.
- Put shared hooks in `src/hooks`, static content in `src/data`, operational configuration in `src/config`, and server integrations in `src/lib` with a `.server.ts` suffix.
- Use existing CSS tokens instead of adding near-duplicate colours, radii or shadows. See [DESIGN.md](DESIGN.md).
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before submitting changes. See [CONTRIBUTING.md](CONTRIBUTING.md).
- Update privacy and setup documentation whenever a change affects data collection, storage, third parties or environment variables.

## Documentation map

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), [RULE.md](RULE.md) | Rules for AI agents and contributors |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Setup, workflow, checks, evidence expectations |
| [CHANGELOG.md](CHANGELOG.md) | Release and unreleased history |
| [SECURITY.md](SECURITY.md), [PRIVACY.md](PRIVACY.md) | Security posture and data flows |
| [LICENSE.md](LICENSE.md), [COPYRIGHT.md](COPYRIGHT.md) | Licence and ownership |
| [DESIGN.md](DESIGN.md) | Design system |
| [apps/mobile/README.md](apps/mobile/README.md) | Expo app |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/TESTING.md](docs/TESTING.md), [docs/BROWSER_TESTING.md](docs/BROWSER_TESTING.md), [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Engineering guides |
| [docs/COMMENTS.md](docs/COMMENTS.md), [docs/COMPANIES.md](docs/COMPANIES.md), [docs/RESUME.md](docs/RESUME.md), [docs/S3_SETUP.md](docs/S3_SETUP.md) | Feature guides |

## Additional documentation

- [DESIGN.md](DESIGN.md) — visual language and reusable UI conventions.
- [COPYRIGHT.md](COPYRIGHT.md) — ownership and third-party copyright boundaries.
- [PRIVACY.md](PRIVACY.md) — implemented data flows and documentation boundaries.
- [LICENSE.md](LICENSE.md) — permitted use and third-party ownership.
- [docs/COMMENTS.md](docs/COMMENTS.md) — comments, moderation and administrator setup.
- [docs/COMPANIES.md](docs/COMPANIES.md) — company dataset and search setup.
- [docs/S3_SETUP.md](docs/S3_SETUP.md) — private attachment storage.
- [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) — contribution workflow and vulnerability reporting.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/TESTING.md](docs/TESTING.md), [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — engineering documentation.

## Packages and releases

Version state, verified 2026-12-01: `package.json` and the design-tokens package declare **1.0.1**. Tag and GitHub release **`v1.0.1`** exist and point at `d850e53` (published 2026-12-01 15:05 UTC); `v1.0.0` (2026-09-02) is the previous release, and **`v1.1.0-rc.1`** exists as a *draft* pre-release targeting `cd054cb`. `master` is now at `726021c`, ahead of the release. The deployable Next.js application is private in npm metadata and is not published as a package. No version has been changed, tagged or released by this documentation work; see [CHANGELOG.md](CHANGELOG.md) and [release verification](#github-actions).

The repository is configured (`.github/workflows/publish-package.yml`) to publish the focused, reusable `@domwokorach/dw-professional-design-tokens` package to [GitHub Packages](https://github.com/users/domwokorach/packages). It contains the canonical light and dark CSS custom properties generated from `src/styles/base.css`.

Configure npm for the GitHub registry with a token that has `read:packages`; keep the token in your environment and never commit it:

```ini
@domwokorach:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

```bash
npm install @domwokorach/dw-professional-design-tokens@1.0.1
```

No version has been published to GitHub Packages: on 2026-12-01 the Packages API listed no npm packages for `domwokorach`, and the only `v1.0.1` publish run failed (its record is no longer accessible), so the `npm install` command above will not resolve until a publish succeeds. Versions follow [Semantic Versioning](https://semver.org/): patch releases contain compatible maintenance work, minor releases add compatible functionality, and major releases may contain breaking changes. Git tags, GitHub Releases, the root application version and the design-token package version are kept aligned. Releases and detailed notes are available from the [DW-Professional repository](https://github.com/domwokorach/DW-Professional/releases).

## Third-party UI components

The repository includes adapted components from Aceternity UI, Animate UI, Lucide Animated, Magic UI, React Bits, Loading UI and Vue Bits. Source notes are kept in the relevant files. Shadcn is configured through `components.json`; do not run `shadcn init` over the existing setup. See [DESIGN.md](DESIGN.md#shadcnui-and-shadcn-blocks) before importing or updating registry components.

## Licence

This project is proprietary and all rights are reserved unless the copyright holder grants written permission. See [LICENSE.md](LICENSE.md) and [COPYRIGHT.md](COPYRIGHT.md). Third-party packages and assets remain subject to their own licences and terms.
