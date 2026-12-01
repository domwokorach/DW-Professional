<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — rules for AI coding agents

This is the shared source of engineering rules for every coding agent working in this repository. Agent-specific files (for example [CLAUDE.md](CLAUDE.md)) add tool-specific notes only and must not contradict this file. [RULE.md](RULE.md) holds the short owner rules that apply to humans and agents alike; [CONTRIBUTING.md](CONTRIBUTING.md) covers the human workflow.

Verified against the repository on 2026-12-01 (branch `feature/projects-3d-marquee`, `25f32b8`). If this file disagrees with the code, the code wins: fix this file.

## Project overview

DW-Professional is the portfolio of Dominic Wokorach Olanya, live at <https://www.dominicwokorach.me>. It is a Next.js website plus an Expo companion app (iOS, Android and web), sharing portfolio data and design tokens. The repository is <https://github.com/domwokorach/DW-Professional>; the production branch is `master`; the Vercel project is `dw-professional`.

## Repository architecture

| Path | Contents |
|---|---|
| `src/app/` | Next.js App Router routes and `api/**/route.ts` handlers |
| `src/components/` | React components by feature (`hero`, `experience`, `engineering`, `contact`, `comments`, `layout`, …). `ui/` and `animate-ui/` hold adapted third-party primitives |
| `src/lib/` | Logic. Server-only modules are named `*.server.ts` |
| `src/data/` | Portfolio content shared with the Expo app |
| `src/styles/` | Plain CSS per section over the tokens in `base.css` |
| `src/config/` | Site and legal configuration |
| `prisma/` | Portfolio schema and migrations; `prisma/company/` is the separate company-data schema |
| `apps/mobile/` | Expo / React Native app (workspace `@domwokorach/dw-professional-mobile`) |
| `packages/design-tokens/` | Workspace `@domwokorach/dw-professional-design-tokens`, generated from the CSS |
| `tests/` | Node test suites and Playwright specs (`tests/e2e`) |
| `scripts/` | Test runner, importers, CI helpers (`scripts/ci`) |
| `docs/` | Architecture, testing, deployment, accessibility and feature guides |
| `Jenkinsfile`, `.github/workflows/` | CI definitions |

## Technology stack

Next.js 16, React 19, TypeScript, plain CSS, Prisma 7 on PostgreSQL, Motion, Expo SDK 58 with React Native and Reanimated, npm workspaces. Declared ranges are in `package.json` and `apps/mobile/package.json`; installed versions come from `package-lock.json` and `node_modules`. Do not copy version numbers into documentation without re-reading them.

**Styling is plain CSS. There is no Tailwind** (it is not in `package.json` or the lockfile). Do not add Tailwind, CSS-in-JS or another styling system. Shadcn, Animate UI, Aceternity and similar registry components are hand-ported to scoped CSS using the existing tokens.

## Source-of-truth hierarchy

| Information | Authoritative evidence |
|---|---|
| Dependency versions | `package.json`, `package-lock.json`, installed `node_modules` |
| Features | Implemented source and verified runtime behaviour |
| API behaviour | Route handlers and real responses |
| Database | `prisma/schema.prisma`, `prisma/company/schema.prisma`, migrations |
| Test results | JUnit and runner output from a run you executed or can cite |
| Coverage | c8 `coverage-summary.json` and LCOV |
| Jenkins | Build records and archived artefacts |
| Attribution | Actual commit history |
| Production | Vercel production deployment metadata |
| Releases | Git tags and GitHub releases |
| Design | `src/styles/base.css` and `packages/design-tokens` |

Work on a feature branch is not on `master`, and `master` is not necessarily what production serves. State which of the three you mean.

## Before changing anything

1. Run `git status` and read existing changes; never discard unrelated work.
2. Search for the component or function before opening files; read only what the task needs.
3. Read the existing implementation and tests and follow their patterns.
4. Make the smallest change that solves the request and preserve unrelated behaviour.

## Coding conventions

- TypeScript throughout. No `any`, `@ts-ignore` or `eslint-disable` to get past a problem; fix the cause.
- Match the surrounding code's naming, comment density and idiom. Components use PascalCase filenames; hooks are `use-*.ts[x]`.
- Server-only code lives in `*.server.ts`; client code must not import it (a test enforces this).
- Reuse existing components and utilities. Add a dependency only when necessary and with the owner's approval.
- Preserve career entries, project titles, descriptions and exact project URLs; never invent experience or credentials; never publish confidential projects.

### React and Next.js

- Read the bundled Next.js docs first (see the block above). Prefer server components; mark client components deliberately.
- Keep animation on `opacity`/`transform`, respect `prefers-reduced-motion` (use `useReducedMotionSafe` where markup changes), and avoid layout shift.
- Public routes validate input on the server, apply the rate limiter in `src/lib/rate-limit.server.ts` (per-instance only) and handle errors without leaking internals.

### Expo and React Native

- `apps/mobile` imports content from `src/data` and `src/config`; edit shared data once.
- Platform-specific files use Expo's suffixes (for example `index.web.tsx`); web-only modules must never be imported into the native bundle. Run `npm run check:mobile-imports` after touching imports.
- Any web UI change needs a matching decision for mobile (implement, or record it in the web-only table in `apps/mobile/README.md`).

### Shared design system

Colour, radius, motion and z-index tokens come from `src/styles/base.css`; `packages/design-tokens` and `apps/mobile/theme` mirror them. Change the CSS source, then rebuild the package (`npm run package:build`). Components consume tokens; they do not hard-code light/dark colours. See [DESIGN.md](DESIGN.md).

## Database safety

- Follow existing Prisma conventions. Add migrations; never edit an applied one.
- Never run migrations, seeds or imports against production or the development database without approval. Tests use the throwaway Postgres on port 5440 (`npm run test:db:up` / `test:db:down`), which runs in its own container.
- Never run destructive SQL (`DROP`, `TRUNCATE`, unscoped `DELETE`) outside that container. The company dataset has its own schema and client; keep them separate.
- The shared development Postgres also hosts another application's tables: do not touch them.

## Security

- Never print, log, commit or paste credentials. `.env*` files stay out of Git; only `.env.example` is tracked. Use placeholders in documentation.
- Preserve authentication, CSRF, rate-limiting and validation. Do not weaken a control for convenience.
- Do not run `npm audit fix --force`.
- The Content-Security-Policy is **report-only**; do not describe it as enforced.

## Testing and coverage

Use the scripts in `package.json`:

| Purpose | Command |
|---|---|
| Lint / types | `npm run lint`, `npm run typecheck` |
| Suites | `npm run test:unit`, `test:component`, `test:integration`, `test:mobile` |
| Coverage | `npm run test:coverage` (c8 over `src/**`, thresholds in `.c8rc.json`) |
| Browser | `test:e2e`, `test:e2e:cross`, `test:expo-web`, `test:responsive`, `test:a11y`, `test:visual`, `test:lighthouse` |
| Mobile checks | `npm run check:mobile-imports`, `npm run doctor:mobile` |
| Build | `npm run build` |

- Integration tests need `TEST_DATABASE_URL`; without it the database-backed tests are **skipped, not passed**.
- Add or update tests with every behaviour change. Never disable, skip or weaken a test to get a pass, and never remove working code to raise coverage.
- Do not change visual baselines (`test:visual:update`) to hide a failure; update them only for an intended, reviewed change.
- Do not shrink the c8 scope, add exclusions or raise thresholds to make numbers look better. A passing test run is not the same as high coverage.
- Do not repeat passing checks without a reason; run targeted checks first and a production build for substantial changes.

### Coverage expectations

`.c8rc.json` enforces 80 % for statements, branches, functions and lines over `src/**/*.{ts,tsx}`, excluding `*.d.ts`, CSS, `src/data/*.generated.*`, `src/components/animate-ui/**` and `src/components/ui/**`. 100 % is a target, not the current enforced threshold or the current result. Raise a threshold only after a real run supports it.

## Accessibility

Semantic HTML, labelled controls, visible focus, keyboard operation, 44 px touch targets for controls, light and dark contrast, and reduced-motion fallbacks are part of the definition of every component. Do not claim WCAG conformance from automated checks alone; axe-core finds only a subset of issues.

## Error handling and performance

Return generic errors to clients and log without personal data. Reserve space for media and skeletons to avoid layout shift, lazy-load heavy assets (3D, video), keep third-party calls server-side with timeouts, and cache deliberately.

## Git workflow

- Branch from `master` using `feat/…`, `fix/…`, `docs/…`, `chore/…`, `ci/…`; use Conventional Commits.
- Commit and push only when asked. Never force-push, rewrite history or delete branches without approval.
- Do not add `Co-Authored-By` or similar attribution lines unless the user asks. Preserve existing contributor attribution and licence notices.
- Do not merge pull requests, create tags or publish releases without approval. Do not state that branch protection or required checks exist unless confirmed through the GitHub API.

## Jenkins CI/CD and deployment

- The `Jenkinsfile` defines the `DW-Professional-CI` job. Configured is not the same as executed: cite a build number, tested branch, commit SHA and result, and say when no build has run for the commit in question.
- Never hard-code a successful build status, test count or coverage figure. Evidence comes from archived reports and commit statuses; missing reports are reported as missing.
- Feature-branch verification is never master or production verification.
- Do not deploy, promote, roll back or delete Vercel deployments without explicit permission. Preserve existing Vercel configuration.
- Never install dependencies, change `package-lock.json` or run `npm install` for a new package without approval; use `npm ci` to install.

## Documentation maintenance

Update the affected document in the same change: README, CHANGELOG (`Unreleased`), SECURITY, PRIVACY (and the visitor pages under `src/views/legal`), DESIGN, COPYRIGHT/LICENSE. Use British English, relative links, dated evidence and no fabricated numbers. Do not change licence terms, version numbers or release state without the owner's approval.

## Definition of done

1. The change is minimal, follows existing patterns and has tests.
2. `npm run lint` and `npm run typecheck` pass, or each failure is reported with its output.
3. Relevant suites have actually been run; results are quoted with counts. Checks you could not run are listed as not run.
4. Web and mobile are consistent, light and dark themes work, and reduced motion is respected.
5. Documentation is updated and no secrets, `.env` files or generated reports are committed unintentionally.
6. The final report states Changes, Files, Validation and Issues, truthfully.
