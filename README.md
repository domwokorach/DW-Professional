# DOMINIC — Portfolio

![DOMINIC portfolio hero section](docs/images/portfolio-hero.png)

DOMINIC is a production-oriented developer portfolio for Dominic Wokorach Olanya. It presents professional experience, projects, technical skills, certifications and achievements through an editorial cream-and-navy interface. It also includes moderated testimonials, contact enquiries, protected portfolio-access workflows and private administration tools.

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

### Verified status snapshot (1 December 2026)

Every row was produced or checked on 2026-12-01 for this documentation review, on branch `feature/projects-3d-marquee` at `25f32b8` unless stated. These are point-in-time results; the live Engineering section is the source of truth.

| Check | Result | Source |
|---|---|---|
| ESLint | **Failed**: 1 error, 39 warnings (unused import in `tests/jenkins-test-evidence.test.ts`) | `npm run lint`, local |
| TypeScript (web and Expo) | Passed (exit 0) | `npm run typecheck`, local |
| Unit / component / mobile suites | 310/310, 207/207 and 56/56 passed, 0 skipped | `test:unit`, `test:component`, `test:mobile`, local |
| Mobile import check | Passed | `npm run check:mobile-imports` |
| Node suites with coverage | 615 passed, 0 failed, 0 skipped, with a throwaway PostgreSQL on :5440 | `npm run test:coverage`, local |
| Coverage (c8, `src/**` less exclusions) | Statements 81.03 % (17,874/22,056), branches 85.22 % (5,126/6,015), functions 84.24 % (797/946), lines 81.03 %. Enforced threshold 80 %; the 100 % target is **not** met | `reports/coverage/coverage-summary.json` |
| `npm audit`, `npm audit --omit=dev` | 0 vulnerabilities | local, live registry |
| `npm audit signatures` | 452 packages with verified attestations | local |
| Jenkins `DW-Professional-CI` #23 and #24 | Both SUCCESS on `feat/jenkins-ci-cd` at `6cbcbd6`; #24 ran 8 min 13 s from 2026-11-29 16:47 UTC with 102/102 tests, line coverage 83.08 % (7,693/9,260) | `~/.jenkins` build records and archived artefacts (local controller, not public) |
| Jenkins on `master` or this branch | **No build has run**; no `engineering/*` commit status exists on `d850e53` or `25f32b8` | GitHub commit statuses |
| GitHub Actions and CodeQL | **Failed to start** (billing lock): `CI`, `Security`, `CodeQL` failed on `25f32b8`; no result exists | GitHub API |
| Production | Latest production deployment `dpl_7zkdNBDf…` is Ready; the engineering endpoint reports commit `d850e53` (`master`). `/.well-known/security.txt` returns 200 and `Content-Security-Policy-Report-Only` is sent | Vercel CLI, live requests |

**Not run for this review:** the Playwright suites (`test:e2e`, `test:e2e:cross`, `test:responsive`, `test:a11y`, `test:visual`, `test:expo-web`), `test:lighthouse`, `npm run build`, `doctor:mobile`, and the native Expo exports. An earlier local run recorded in `reports/junit-summary.txt` (modified 2026-12-01 13:14) lists 801 tests with **10 failed** and 1 skipped in the Chromium end-to-end report; the cause was not investigated here, and that run predates the current commit. The Jenkins figures above came from a different pipeline scope (it measures only the files its run loaded), so they are not comparable with the local coverage figures.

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
- **Quality gates:** Jenkins and GitHub Actions are **not** wired as a blocking gate for Vercel deployments. Branch protection is not enabled on `master`, GitHub Actions cannot run, and no Jenkins build exists for the deployed commit.
- **Smoke tests:** the `smoke` Playwright project and `deployment-verification.yml` exist. Earlier recorded results are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) (6 of 7 on 2026-11-28, before the security headers deployed); no smoke run was executed for this review.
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

Version state, verified 2026-12-01: `package.json` and the design-tokens package declare **1.0.1**; the only Git tag and published release is **`v1.0.0`** (2026-09-02); **`v1.1.0-rc.1`** exists as an untagged *draft* pre-release targeting `cd054cb`. There is no `v1.0.1` tag. The deployable Next.js application is private in npm metadata and is not published as a package. No version has been changed, tagged or released by this review; see [CHANGELOG.md](CHANGELOG.md).

The repository is configured (`.github/workflows/publish-package.yml`) to publish the focused, reusable `@domwokorach/dw-professional-design-tokens` package to [GitHub Packages](https://github.com/users/domwokorach/packages). It contains the canonical light and dark CSS custom properties generated from `src/styles/base.css`.

Configure npm for the GitHub registry with a token that has `read:packages`; keep the token in your environment and never commit it:

```ini
@domwokorach:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

```bash
npm install @domwokorach/dw-professional-design-tokens@1.0.1
```

Whether any version has actually been published to GitHub Packages could **not be verified** (the GitHub token used lacks the `read:packages` scope). Versions follow [Semantic Versioning](https://semver.org/): patch releases contain compatible maintenance work, minor releases add compatible functionality, and major releases may contain breaking changes. Git tags, GitHub Releases, the root application version and the design-token package version are kept aligned. Releases and detailed notes are available from the [DW-Professional repository](https://github.com/domwokorach/DW-Professional/releases).

## Third-party UI components

The repository includes adapted components from Aceternity UI, Animate UI, Lucide Animated, Magic UI, React Bits, Loading UI and Vue Bits. Source notes are kept in the relevant files. Shadcn is configured through `components.json`; do not run `shadcn init` over the existing setup. See [DESIGN.md](DESIGN.md#shadcnui-and-shadcn-blocks) before importing or updating registry components.

## Licence

This project is proprietary and all rights are reserved unless the copyright holder grants written permission. See [LICENSE.md](LICENSE.md) and [COPYRIGHT.md](COPYRIGHT.md). Third-party packages and assets remain subject to their own licences and terms.
