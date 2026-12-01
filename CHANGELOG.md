# Changelog

All notable changes to DW-Professional are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Engineering dashboard: the commit comparison (latest master, branch, Jenkins-tested and deployed commits) is one shared function, `commitComparison` in `src/lib/engineering/format.ts`, used by the website and the Expo app. The Expo app now shows commit provenance and the longest pipeline stages, derived from the same published data as the website.

### Fixed

- Jenkins status publisher: at build start it now says missing reports are expected while the build runs, and keeps the plain "no complete ... data" warning for finished builds; the token documentation now says "Commit statuses: Read and write" (the publisher reads existing statuses on the commit).
- Phones: a sideways scroll-reveal no longer widens the page by about 4px at load (`main{overflow-x:clip}`); found by the Deployment verification smoke test against the protected Production deployment.
- Experience previews: the Play/Pause button has a fixed minimum width, so the control row no longer re-wraps at 768px (layout shift 0.14 to under 0.1).
- Dependencies: `cross-spawn` 7.0.6 to 7.1.2, clearing a critical advisory (GHSA-ghv9-86vm-4v8m) that failed the Security workflow.
- CI: test fixtures no longer use an AWS-key-shaped placeholder, so the repository hygiene scan passes without being weakened.
- Deployment verification: the Vercel automation bypass header is sent only to this project's own deployment hosts, with traces and video off, and the reports are scanned for the secret before upload.
- End-to-end specs: the reveal and education specs match the merged timeline, marquee and education data.

Work in progress on feature branches is not listed here until it is merged into
`master`. At the time of writing, an Engineering dashboard redesign (status cards,
a tabbed Jenkins panel, SVG coverage and pipeline-duration charts, a pipeline graph
and commit verification), a report-only Content-Security-Policy and a
`security.txt` responsible-disclosure endpoint are in development and are **not**
part of `v1.1.0-rc.1`.

## [1.1.0-rc.1] — 2026-11-29

Release candidate for the first minor release after `v1.0.0`. It covers 306 commits
and 699 changed files, and introduces the Expo companion application, a shared
design-token package, an Engineering status section, automated test and CI/CD
infrastructure, and a substantially rebuilt portfolio front end.

Target commit: [`cd054cb`](https://github.com/domwokorach/DW-Professional/commit/cd054cb1b8ad0550a2f01d2c313ca40f6aff2c85) on `master`.

### Added

- **Expo companion application** for iOS and Android via Expo Go, sharing content
  and design tokens with the website, plus an Expo web export target (#12).
- **`@domwokorach/dw-professional-design-tokens`** package generated from the
  canonical CSS source, with motion, radius and z-index tokens and a
  champagne-gold accent shared between web and mobile.
- **Engineering section** with a live status endpoint
  (`/api/engineering/status`) reporting the latest commit, GitHub Actions, Vercel
  deployment and Jenkins state, test and coverage reports, last successful build
  and explicit stale-result detection (#15).
- **GitHub contributions calendar** for the website and the Expo application,
  backed by `/api/github/contributions`, with per-year selection, statistics,
  a legend and a loading skeleton.
- **Employer History** content from the CV, with an active timeline highlight,
  career-progression view and Education & Qualifications (#16).
- **Automated test infrastructure**: Node test suites run through `tsx` with
  JUnit output, c8 coverage with enforced thresholds measured over all of
  `src/**`, and Playwright projects for end-to-end, mobile, accessibility
  (axe-core) and post-deployment smoke testing.
- **Declarative Jenkins pipeline** (`Jenkinsfile`) running linting, web and Expo
  type-checking, a dependency audit, test suites, coverage, a Next.js production
  build, Playwright and axe runs, the Expo web export and the design-token build.
- **Security and supply-chain configuration**: Dependabot for npm and GitHub
  Actions, CodeQL analysis, a blocking
  `npm audit --omit=dev --audit-level=critical` gate, `npm audit signatures`,
  Dependency Review, and `SECURITY.md` with a responsible-disclosure policy.
- **Documentation**: `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `DESIGN.md`,
  `CONTRIBUTING.md`, and a Jenkins CI/CD evidence section in `README.md` with
  archived Pipeline Graph View and test-history screenshots (#27).
- **Email-verified résumé request flow** with PIN and token verification,
  Argon2id hashing, expiry and an admin view (#3, #8).
- **Portfolio Access** gate with QR entry, attachments, camera capture and an
  admin submissions list.
- **Companies House company lookup** and verification for enquiry forms, backed by
  a separate Prisma datasource.
- **Developer ID card** with a scannable QR code and a scan-confirmation page (#10, #11).

### Changed

- Projects rebuilt as an editorial gallery with expandable cards and updated
  galleries; professional experience cards refined.
- Career timeline, Sky placement dates and role ordering corrected against the CV.
- Enquiry notification email redesigned as a responsive, Outlook-safe HTML template.
- Next.js upgraded to 15.5.27 and React to 19.1.9.
- Hero interaction reworked so that only the head follows the pointer, with a
  dead zone, sectors and a nav-aware look.
- `PORTFOLIO_DATABASE_URL` now takes precedence over `DATABASE_URL`.

### Fixed

- Light-theme `--muted` contrast raised to meet the contrast baseline.
- Mobile hero face restored with layered head crops and touch-follow.
- Developer ID barcode and QR code kept inside the card across browsers.
- Achievements background video keeps playing and looping.
- Prisma Client generation on Vercel made reliable via an explicit `postinstall`.
- Stale-deployment errors recovered from instead of crashing.
- Mobile menu contrast, language-list scrolling and Tailwind v4 leftovers.

### Security

- Stopped overriding Vercel's HSTS header, so the platform's
  `Strict-Transport-Security` policy applies unmodified (#22).
- Security headers served in production: `Strict-Transport-Security`,
  `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and
  `Permissions-Policy`.
- Private résumé PDF removed from the public repository and no public résumé link
  left in the source (enforced by a test).
- Admin routes protected with Argon2id password hashing, login throttling and an
  audit log; rate limits applied to public APIs.

### Known issues

- **GitHub Actions has not executed.** Every workflow run on the release
  candidate — CI, Security, CodeQL and Deployment verification — failed within
  3–5 seconds with "The job was not started because your account is locked due to
  a billing issue". No GitHub Actions or CodeQL result exists for this commit.
- **No Jenkins build has run against this commit.** The published Jenkins
  evidence is build #23, which tested commit `6cbcbd6` on the unmerged
  `feat/jenkins-ci-cd` branch using a different pipeline definition. It does not
  verify `master`.
- **Jenkins coverage figures are not comparable with this project's own.** Build
  #23 reported 83.09% line coverage, measured only over files loaded during its
  test run. This project measures coverage over all of `src/**` and reports
  15.70% lines, 64.89% branches and 35.15% functions.
- **One end-to-end assertion cannot pass against production.**
  `tests/e2e/engineering.spec.ts` expects `s-maxage` in the `Cache-Control`
  response header of `/api/engineering/status`. The route sets it, but Vercel's
  CDN consumes the directive and returns `cache-control: public`, so the
  assertion fails against any CDN-fronted URL.
- **Six production dependency vulnerabilities remain** (3 high, 3 moderate):
  `effect` via `@prisma/config` via `prisma`, and `expo`, `@expo/fingerprint` and
  `minimatch`. Both fixes offered are breaking downgrades. See the "Known issues
  and gaps" section of `SECURITY.md`.
- **Version metadata still reads 1.0.1** in `package.json`,
  `packages/design-tokens/package.json` and `README.md`. These must be raised to
  `1.1.0` and merged before a stable `v1.1.0` is tagged.

## [1.0.0] — 2026-09-02

First production release of the professional software engineering and freelance
portfolio.

### Added

- Responsive portfolio interface with a dark premium design.
- Software engineering profile and professional experience.
- Freelance project showcase and professional case studies.
- Technical skills and technology stack.
- Career gallery slider with lightbox and video support.
- Accessible navigation and interface components.
- Contact section.
- MIT licence.

[Unreleased]: https://github.com/domwokorach/DW-Professional/compare/v1.1.0-rc.1...HEAD
[1.1.0-rc.1]: https://github.com/domwokorach/DW-Professional/compare/v1.0.0...v1.1.0-rc.1
[1.0.0]: https://github.com/domwokorach/DW-Professional/releases/tag/v1.0.0
