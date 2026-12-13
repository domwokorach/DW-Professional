# Testing

Everything here runs from `package.json` scripts and writes real reports. Nothing is mocked into a pass: if a
report is missing, a stage failed before it could be written.

## Commands

| Command | What it runs |
|---|---|
| `npm test` | Every `tests/*.test.ts` file with Node's built-in runner (through `tsx`). JUnit XML in `reports/junit/all.xml`. |
| `npm run test:unit` | Pure logic and server helpers. No database, browser or network. |
| `npm run test:integration` | Route handlers and stores against a real PostgreSQL (see [Test database](#test-database)). |
| `npm run test:component` | React components in jsdom with Testing Library. |
| `npm run test:coverage` | All suites with V8 coverage via `c8`; fails below the thresholds in `.c8rc.json`. |
| `npm run test:e2e` | Playwright browser tests (desktop and mobile Chromium). |
| `npm run test:a11y` | Playwright + axe-core accessibility tests. See [ACCESSIBILITY.md](ACCESSIBILITY.md). |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript for the Next.js application. |

### Why the Node test runner

The existing suite already used `node:test` and `tsx`. It runs TypeScript directly, has built-in JUnit and
LCOV reporters and needs no extra config, so Vitest and Jest were not introduced. `c8` was added only because
Node has no HTML or JSON-summary coverage reporter and no threshold enforcement.

## Layout

```
tests/*.test.ts        node:test suites (unit, integration, component; assignment in scripts/run-tests.mjs)
tests/e2e/*.spec.ts    Playwright browser, API, accessibility and deployment checks
playwright.config.ts   desktop, responsive browser emulation, accessibility and smoke projects
.c8rc.json             coverage scope, reporters and thresholds
scripts/run-tests.mjs  suite runner (always writes JUnit; optional coverage)
```

## Reports

| Report | Location | Produced by |
|---|---|---|
| JUnit XML | `reports/junit/<suite>.xml` (unit, component, integration), `e2e-<group>.xml` (Playwright), `lighthouse.xml` | Node runner / Playwright / `scripts/ci/lighthouse.mjs` |
| JUnit validation | `reports/junit-summary.{json,txt}`, `reports/junit-total.txt` | `scripts/ci/validate-junit.mjs` |
| Coverage HTML | `reports/coverage/index.html` | c8 |
| LCOV | `reports/coverage/lcov.info` | c8 |
| JSON summary | `reports/coverage/coverage-summary.json` | c8 |
| Playwright HTML report | `playwright-report/` | Playwright |
| Failure screenshots and traces | `test-results/` | Playwright (`only-on-failure`, `retain-on-failure`) |

All of these are git-ignored, uploaded as artefacts by CI, archived by Jenkins, and (for the numbers) published
to the portfolio's live status panel from the real files.

## Test database

Integration tests need a **throwaway** PostgreSQL. They never use `DATABASE_URL` from `.env`: the tests read
`TEST_DATABASE_URL` and are reported as skipped when it is unset. Never point it at a real database.

```bash
# one-off, isolated local server on port 55432 (Homebrew PostgreSQL; or use any empty database)
initdb -D /tmp/pgtest -U test --auth=trust && pg_ctl -D /tmp/pgtest -o "-p 55432" start
psql -h 127.0.0.1 -p 55432 -U test postgres -c "create database portfolio_test"

export TEST_DATABASE_URL=postgres://test@127.0.0.1:55432/portfolio_test
# Set both URLs explicitly so a developer .env can never be used by accident:
DATABASE_URL=$TEST_DATABASE_URL npx prisma migrate deploy
COMPANY_DATABASE_URL=$TEST_DATABASE_URL npx prisma migrate deploy --config prisma.company.config.ts
npm run test:integration
```

CI does the same against a `postgres:16` service container that exists only for the job.

## Coverage

**Scope** (`.c8rc.json`): all of `src/**/*.{ts,tsx}`, loaded even when no test imports them (`all: true`), **excluding** `*.d.ts`, CSS, `src/data/*.generated.*`, `src/components/animate-ui/**` and `src/components/ui/**` (adapted third-party primitives). Those exclusions were added after the 2026-11-28 baseline below, so the two are not comparable.

**Enforced thresholds:** 80 % statements, branches, functions and lines. The 100 % goal is a future target and is not met.

**Latest local result** (2026-12-07, branch `test/coverage-90` on top of `7c83518` with uncommitted tests, throwaway database on :5440, 1,260 tests passed, 0 failed, 0 skipped; `reports/coverage/coverage-summary.json`):

| Metric | Covered / total | Result |
|---|---|---|
| Statements | 21,637 / 23,589 | 91.72 % |
| Branches | 7,082 / 7,828 | 90.47 % |
| Functions | 984 / 1,081 | 91.02 % |
| Lines | 21,637 / 23,589 | 91.72 % |

All four are above 90 % in the same scope as before; nothing was excluded and no threshold was changed to get there. The branch margin is about 37 branches, so a small change that adds untested branches can take it back below 90 %. This is a local result, not a CI or `master` result, and the enforced gate is still 80 %. `src/types/index.ts` and `src/lib/weather/types.ts` hold only type declarations but still count as uncovered lines (about 143 lines, 0.6 %). The previous record (2026-12-01, `25f32b8`, 615 tests) was 81.03 % statements and lines, 85.22 % branches and 84.24 % functions.

Without `TEST_DATABASE_URL` the integration suites are skipped and coverage is lower, so `test:coverage` needs the database. A 100 % pass rate is not 100 % coverage. Jenkins reports a different scope (only files loaded by its run: 83.08 % lines for build #24), so those figures must not be compared with these.

**Historical baseline (2026-11-28, superseded):** 15.72 % lines, 64.94 % branches, 35.22 % functions over `src/**` with no exclusions and 109 tests; thresholds were then 14 / 63 / 33 %.

## Lint baseline

`npm run lint` reports **0 errors** and 64 warnings (measured 2026-11-28):

| Rule | Count | Note |
|---|---|---|
| `react-hooks/set-state-in-effect`, `refs`, `purity`, `immutability` | 35 | React Compiler advisories, set to `warn` in `eslint.config.mjs`. They flag existing mount-time state and ref patterns in animation and hero code; rewriting them risks the preserved design. |
| `@next/next/no-img-element` | 16 | Plain `<img>` where `next/image` is not used (remote or dynamic sources). |
| `react-hooks/exhaustive-deps` | 7 | Review each; some are intentional. |
| `@next/next/no-location-assign-relative-destination` | 6 | |

Burn them down one component at a time; do not add suppressions.

## Adding tests

- Logic: add `tests/<name>.test.ts` and register the name in `SUITES` in `scripts/run-tests.mjs` (the runner
  warns about unregistered files).
- Browser: add `tests/e2e/<name>.spec.ts`. Keep post-deploy tests read-only.
- Never disable or skip a failing test to get a green build; fix the cause.

## JUnit reporting in Jenkins

Every report is a real runner output; nothing is generated or edited to pass.

- **One file per suite, no overwrites.** Node suites write `unit|component|integration.xml`, Playwright writes `e2e-<PW_GROUP>.xml`
  (`chromium`, `firefox`, `webkit`, `responsive`, `a11y`, `visual`, `smoke`, `branded`).
- **Names Jenkins can count.** `scripts/ci/normalise-junit.mjs` runs after each node:test suite. node:test writes top-level
  `test()` calls as `<testcase classname="test">` directly under `<testsuites>`, which Jenkins' parser does not read, so they were
  missing from the totals. They are now grouped into one `<testsuite>` per test file with the file in the class name.
  Playwright uses `includeProjectInTestName`, so one spec in three browsers stays three distinct tests.
- **Stale and duplicate protection.** The `Prepare reports` stage deletes `reports/junit`, coverage and Playwright output and records the
  build start time; `validate-junit.mjs` rejects any report older than that, any `*.xml` that is not expected (it would be double counted),
  and any report that is truncated, empty, or has every test skipped.
- **Mandatory reports.** On a green build all of them must exist (`junitArgs()` in the Jenkinsfile lists them). On a failed build only the
  reports that exist are checked, because an earlier failing stage legitimately stops later suites.
- **Failures are never suppressed.** The validator only fails on *reporting* problems. Test failures fail their own stage, are published by
  the `junit` step in `post { always }`, and `Deployment readiness` runs only when every earlier stage and the report gate passed.
- **Not JUnit:** `npm audit` (`reports/npm-audit.txt`), the secret-leak scan and Lighthouse HTML/JSON stay in their own formats.
  Coverage is published as HTML (HTML Publisher) because the Jenkins Coverage plugin is not installed on this controller.

## Video preview tests

- `tests/video-preview.test.ts` (unit suite): Cloudinary URLs, role binding, transcript data and the player in jsdom. jsdom has no media engine, so `play`, `pause` and `load` are stubs and the tests fire the media events.
- `tests/accessibility/video-*.spec.ts` (`npm run test:accessibility`): names and targets, axe in three modes, keyboard, reduced motion, audio controls and open captions, the sound-off preference, the direct link, error state, and playback of the real Cloudinary asset (needs network).
- `tests/e2e/video-preview.spec.ts`: layout at five widths, 200 % text (phone and desktop), touch tap and lazy loading. Runs under every device project.
- Escape leaving full screen, screen readers, voice control and physical devices are manual (see ACCESSIBILITY.md section 15).
- The page already requests `/hero-rig/manifest.json` and gets a 404 (hero avatar is off), so the console check filters generic "Failed to load resource" lines and judges requests by URL.
