# Changelog

All notable changes to DW-Professional are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed — project actions redesign (branch `feat/project-actions`, 2026-12-23)

- New reusable `ProjectActions` (`src/components/projects/ProjectActions.tsx`): "Live demo" and "Source code" as quiet, horizontally aligned text links with a Lucide external-link icon and the GitHub mark (lucide-react 1.51 has no brand icons, so the mark comes from the offline simple-icons set). Both open in a new tab; the visible text leads each accessible name; 44 px targets, visible focus ring, subtle hover transition, none under reduced motion.
- Featured project previews (experience section): the separate "Preview" button is removed and the screenshot is the button that opens the preview; "View Live Project" becomes "Live demo". PayFlow Acceptance Solution and Media Streaming Data Platform gain a "Source code" link to their existing public repositories (the same URLs as in the Projects section); HR Connect and Detection Monitor Platform have no repository on record, so show none.
- The same component replaces the pill links in the Projects details dialog, the preview dialog footer and `ProjectCard`. Removed: `ProjectExternalLink`, `ProjectSourceLink`, the unused `linkLabel` field and the `.xp-link` and `.pc-link` styles (including the card-wide stretched link).

### Added — COVID-19 UK timeline entry and data dashboard (branch `feat/covid-19-uk-timeline`, 2026-12-22)

- Experience: the "Career Break — Travel and Personal Development" entry (Jan 2022 – Jun 2024, North America and South Asia) is removed. A "COVID-19 UK" entry (Jan 2020 – Dec 2023, United Kingdom) takes its place in the timeline, marked "Historical context" rather than employment. `CareerRole` gains an optional `kind: 'context'`.
- Dashboard inside that entry: five measures from the UKHSA COVID-19 Archive (United Kingdom `overview_*` files): confirmed cases (area), deaths within 28 days of a positive test (line), hospital admissions (bar), cumulative vaccinations (line, first, second and booster or third dose) and testing (area). Year filter (2020–2023), monthly and yearly views, tooltips with the actual figures, animated counters, a data table, source and Open Government Licence attribution, and loading, error (with retry) and empty states.
- Data: `scripts/import-covid-uk.mts` builds `src/data/covid-uk.generated.json` from the archive downloads; `src/lib/covid-uk.ts` validates it on load. No value is estimated, interpolated or filled. UK-wide series end on 19 May 2022 (cases, deaths, testing), 11 September 2022 (admissions) and 17 May 2023 (vaccinations), so 2023 shows an explained empty state for the first four. The vaccination totals fall from 53,813,491 first doses (Sep 2022) to 45,417,090 (Apr 2023) with nothing published between; the dashboard says the archive gives no reason and the periods are not directly comparable.
- Dependencies: `recharts` ^3.11.3 added and `motion` raised to ^14.14.0, as requested by the owner. The existing plain-CSS architecture is kept (no Tailwind); the dashboard styles are in `src/styles/covid.css`.
- Accessibility: tab, filter and chart controls work from the keyboard (arrow keys, Home and End on the measure tabs; the Recharts surface takes focus and arrow keys read each value), 44 px targets, visible focus, chart descriptions and data tables for screen readers, series told apart by dash pattern as well as colour, and motion that follows both `prefers-reduced-motion` and the site's own motion preference. See ACCESSIBILITY.md section 8 and A-18.
- Security: `mysql2` is pinned to ^3.27.0 through `overrides` to clear GHSA-f763-mv98-7rv9 (high), which `npm audit --omit=dev` reported through Prisma's CLI and which also failed on `master`. The project uses PostgreSQL, so the MySQL driver is not used at runtime. One moderate advisory remains.
- Languages: the site has a single language (`/en-gb`) and no translation files, so there were no other translations to update.

### Changed — Freelance Software Developer experience and engineering projects (branch `feat/freelance-software-developer-experience`, 2026-12-22)

- Experience: the Freelance Software Developer role (January 2024 – Present) now shows its employment type (Self-employed), location (United Kingdom), a professional summary and the seven responsibilities supplied by the owner. The role's location was previously "London". The earlier "project management and news applications" bullet is kept; the earlier "accessible, responsive frontend applications" bullet is covered by the new responsibilities. `CareerRole` gains optional `employmentType` and `summary` fields.
- Projects: the five freelance projects (UI Digital Transformation, Enterprise React Design System, Catalogue Services, PayFlow Acceptance Solution, Media Streaming Data Platform) use the owner's categories, a "Live Demo" link and a public source link. Source links: UI-Digital-Transformation, design-system (the repository behind the Enterprise React Design System), catalogue-services, PayFlow-Acceptance-Solution. Technology lists were read from each repository's `package.json`, requirements files, workflows and README, not invented. PayFlow gains key features and a case study that states its limits (sandbox only, mocked Visa sandbox tests, no backend rate limiting or security headers, public demo without a payment API).
- Removed the duplicate "PayFlow Acceptance Solution Platform" placeholder card; the real PayFlow project remains.
- Skills: added Design Systems, Storybook, Java, Spring Boot and Vitest, each backed by one of the five repositories.
- SEO: the site description and About summary now describe freelance work since January 2024.
- Not changed: the live URLs are unchanged and returned HTTP 200 on 2026-12-22. The design-system README names a different portal address (`enterprise-design-system-iota.vercel.app`); the owner's `enterprise-react-design-system.vercel.app` is used.

### Added — Media Streaming Data Platform project (branch `feat/media-streaming-data-platform-project`, 2026-12-20)

- Projects section: Media Streaming Data Platform (Full-Stack Engineering, Media & Data Analytics; Live) with the live application <https://media-streaming-data-platform.vercel.app/> and its public source <https://github.com/domwokorach/media-streaming-data-platform>. The description, technology list (React, TypeScript, Python, FastAPI, Tailwind CSS, Recharts, AWS Lambda, Docker, GitHub Actions, Vercel) and case study were written from the repository and the live application, not from the README alone: the README's test results were stale, so the case study cites the green master CI run of 2026-12-20 (Python 838 passed, 2 skipped, 92 % coverage; frontend 115 passed). The section now lists eleven projects; the count and carousel indicators follow the project data.
- Project dialog: a "Case study" section (objectives, architecture, implementation, technical challenges), technology logos from the offline icon set for the technologies that have one, and a "Source Code" link beside "Live Demo". New optional `Project` fields: `sourceUrl`, `techIcons`, `caseStudy`.
- Experience: the Freelance Software Developer featured-project previews gain a fourth card with real desktop and mobile captures. `scripts/capture-featured.mjs` accepts project ids, waits for `load` plus a bounded idle wait (the dashboard polls its API and never reaches `networkidle`), and refuses to capture a page that shows an error state.
- Card screenshot `public/projects/media-streaming-data-platform.webp` is a real capture of the live dashboard (dark theme, 1600 × 1000 resized to 1200 × 750). It shows the live "Rate limit exceeded" provider badge, because YouTube's quota was exhausted at the time; the badge was not hidden.
- Tests: `tests/projects-marquee.test.ts`, `tests/featured-projects.test.ts`, `tests/components-projects.test.ts`, `tests/components-experience.test.ts`, `tests/e2e/projects-gallery.spec.ts`, `tests/e2e/featured-projects.spec.ts` and an axe check of the dialog in `tests/accessibility/accessibility.spec.ts`. ACCESSIBILITY.md updated (changelog, evidence log, A-17).

### Fixed — Cookie banner no longer hides keyboard focus (2026-12-14)

- The fixed cookie banner could cover a focused control, such as the video's "Full screen" button on a phone viewport (SC 2.4.11 Focus Not Obscured). While it is shown, focus scrolling now leaves clearance for it, and a control already focused when it appears is scrolled clear. Test: `tests/components-admin.test.ts`; ACCESSIBILITY.md A-16.

### Changed — CodeQL action (2026-12-14)

- `github/codeql-action/init` and `analyze` bumped together to v4.39.6 (`8195958`). Dependabot's separate bumps (#61, #62) failed because the two steps must run the same version; a `codeql-action` Dependabot group now keeps them paired.

### Added — Special Accessibility Video Demonstration (branch `feat/accessible-video-preview`, 2026-12-13)

- "Accessibility Demonstration" under the Lloyds Banking Group Frontend Developer role (below the "Improved accessibility through WCAG 2.1 AA interfaces…" bullet): the Cloudinary video `lbg-dw_1_zmh5gs` (cloud `dkkuwmr42`, version `1791742187`) in the reusable accessible player, with a heading, introduction, summary, descriptive transcript and a direct MP4 link. It replaces the earlier London commute film, which did not show the project's subject.
- The video has audible sound and English captions burned into the picture, so the player shows mute and volume, and no separate caption track is added (it would duplicate every line). The transcript reproduces the captions and describes the visuals; there is no separate spoken audio-description track (ACCESSIBILITY.md A-14).
- Poster `public/media/lbg-dw-poster.jpg`. `cloudinary-video-player` was not added (ACCESSIBILITY.md A-11). `q_auto,f_auto` is refused for this asset (401), so `CloudinaryVideoRef.optimised: false` serves the exact original URL only.
- Tests: `tests/video-preview.test.ts` (9), `tests/accessibility/video-*.spec.ts`, `tests/e2e/video-preview.spec.ts` (touch and 200 % text added). Docs: ACCESSIBILITY.md section 16, RESPONSIVE.md, docs/TESTING.md.

### Changed — Special Accessibility Video Demonstration

- "Turn sound effects off" no longer mutes a video marked `data-meaningful-audio` (content the visitor chose to play, with its own Mute control); decorative and other media are still muted. The panel hint says so.
- At text size 150 % and 200 % the experience timeline uses its single-column layout (the zoomed body halves the width, but media queries read the real viewport), so cards and the video keep a readable width.

### Added — responsive audit (branch `feat/catalogue-services-project`, uncommitted, 2026-12-13)

- `RESPONSIVE.md` in the project root (replaces `docs/RESPONSIVE.md`); `tests/e2e/responsive.spec.ts` now covers 15 portrait widths (320-3840 px), 3 landscape sizes, pinch-zoom, 24 px targets, ultrawide reading measure and 200 % text at 320 px. Result: 46 passed (Chromium, dev server). Not run: production build, other browsers, devices.

### Fixed — responsive audit

- "View work" link height 16 px to 44 px; comment-consent checkbox 20 px to 24 px; engineering intro paragraph limited to 75ch.

### Added — accessibility preferences (branch `feat/catalogue-services-project`, uncommitted, 2026-12-13)

- A global **Accessibility preferences** panel (native modal `<dialog>`, button fixed to every page): black-and-yellow
  high-contrast theme, light/dark choice, text size to 200 %, letter/word/line/paragraph spacing, uppercase paragraphs
  (CSS only), dyslexia-friendly font stack, link highlighting, stronger focus indicators, larger targets, motion
  system/reduced/off, simplified reading mode, reading guide, magnifier (follows pointer and focus), read-aloud
  controls (browser speech synthesis) and an on-screen keyboard. Saved in `localStorage` (`portfolio-a11y`) and applied
  before first paint by an inline script. Reset restores the defaults.
- Skip link and `<main id="main-content">` on every page (including the admin pages); a polite live announcer.
- `/accessibility` statement: status, assistive technologies, known limitations, planned improvements, review date.
- Tests: `tests/accessibility-preferences.test.ts` (unit), `tests/components-accessibility.test.ts` (component),
  `tests/accessibility/` (Playwright + axe, run by the `a11y` and `a11y-mobile` projects).

### Fixed

- Hero watermark text ("DOMINIC") is now `aria-hidden` (decorative; axe `color-contrast` and screen-reader noise).
- Scroll-reveal no longer arms when the visitor turned animations off in the panel.

Verified against Git, GitHub and Vercel on 2026-12-01. Entries below are merged
into `master` after the `v1.1.0-rc.1` target commit (`cd054cb`) and are **not**
part of that draft release. The deployed production build is `d850e53`
(`master`, merge of #31). Work that exists only on a branch or open pull request
is listed separately under "Not yet on master".

### Changed

- Lighthouse mobile performance (2026-12-07, branch `fix/lighthouse-mobile-performance`, not yet on `master`): the
  mobile audit of `/en-gb` on `f06c330` failed its budgets (performance 56, LCP 4,189 ms, TBT 1,624 ms). Work that is not
  needed for the first paint now waits until it is: the GitHub calendar, the engineering status and the comments feed are read
  when their section is within a screen of the viewport instead of during hydration; the skills and engineering logos draw from
  the offline icon set, which is now its own chunk fetched when a row nears the viewport (the page's HTML fell from about 132 kB
  to 46 kB gzipped, and the set left the first script; two project components also stop importing the `@/components/ui`
  barrel, which had pulled it in); the hero's eight turned heads and rig
  manifest load 1.5 s after the page's `load` event and an idle moment; the 3D marquee grid is built only when near the viewport (and the static gallery only under
  reduced motion); the Developer ID's Evervault layer mounts on the first fine-pointer hover; the QR codes are drawn as single
  paths, with each mail-QR mask encoded when first shown; the company suggestions (Base UI combobox, about 50 kB of script) load
  when the comment form nears the viewport, with a plain input in the meantime; LogoLoop renders its looping copies only when near
  the viewport. Continuous animation (the Rolex clock, the mail-QR glow and cycle, the testimonials marquee) pauses off screen
  and in a background tab; the certificate skeleton sheen runs on the compositor; the snowfall starts after load, draws at about
  30 fps and uses one pixel per CSS pixel on phones. The Rolex dial is served in 360, 520, 720 and 1000 px files with `srcset`, and the dial and hands are requested only when the
  clock nears the viewport.
  The Lighthouse budgets are unchanged; they now live in `scripts/ci/lighthouse-budgets.mjs`, and `scripts/ci/lighthouse.mjs` repeats an
  audit once when Lighthouse itself fails to record a trace.
- Lighthouse commit statuses (2026-12-07, same branch): `engineering/lighthouse-mobile` and `-desktop` are each published from
  their own report and judged against the budgets on their own, instead of both taking the outcome of the combined audit step.

- Projects section (2026-12-06, branch `fix/ci-timing-races`, not yet on `master`):
  removed The Daily Wire News (data entry and screenshot) and added UI Digital
  Transformation, Enterprise React Design System and PayFlow Acceptance Solution,
  each with a screenshot of its live site. The section now lists ten projects, and
  the subheading count is derived from the project data.
- Projects section (2026-12-08, branch `test/coverage-90`, not yet on `master`): added Catalogue Services
  (Python & Backend Engineering, live demo at <https://catalogue-services.vercel.app/>) with a screenshot of the
  live site. Its technology badges (Python, REST API, Playwright, GitHub Actions, Docker) were checked against the
  `domwokorach/catalogue-services` repository. The section now lists eleven projects; the count and carousel
  navigation follow the project data.
- Projects section (2026-12-08, branch `feat/catalogue-services-project`, not yet on `master`): removed the
  Meridian Digital Banking placeholder card and renamed the HR Connect Dashboard placeholder to Human Resource
  Platform. The section now lists ten projects; the count and carousel indicators follow the project data.

### Removed

- Retired the companion application workspace and its app-specific dependencies,
  configuration, tests and pipeline stages. Responsive browser emulation remains
  for the website.

- Removed the separate c8 test-runner and coverage summary card from the live
  engineering dashboard. CI coverage generation and Jenkins test evidence remain.

### Added

- Test coverage above 90 % (2026-12-07, branch `test/coverage-90`, not yet on `master`): 1,260 tests pass (0 failed, 0 skipped) with
  91.72 % statements and lines, 90.47 % branches and 91.02 % functions over the unchanged `.c8rc.json` scope (local run with the
  throwaway database; the enforced gate stays 80 %). New suites cover the admin proxy (`src/proxy.ts`, previously untested), the
  attachment field's image conversion and camera flow, the certifications carousel, the engineering dashboard and tool mappers,
  LinkedIn token verification and signed cookies, the GitHub contributions fetcher (stale copies, rate limits, malformed shapes),
  the Companies House cache and rejected-key pause, form validators and file signatures, the admin session page, and every store
  when the database is missing or failing. The comments test that waited 1 s for a cold lazy import now waits 5 s.

- Added a Google PageSpeed Insights panel to Live Engineering Status with separate mobile and desktop lab results for the production site.
- Live engineering status redesigned as a compact summary plus eight tool cards (ESLint,
  TypeScript, Node.js test runner, Playwright, axe-core, CodeQL, SonarQube, Lighthouse CI).
  Each card reads its own evidence (job step, `engineering/*` commit status, SonarQube Cloud,
  code scanning) and shows its commit, UTC time, duration, job link and expandable details;
  Passed is never inferred from a workflow conclusion, older commits are Stale, and missing
  data reads Not published, Not run, Not configured or Unavailable. The previous workflow cards
  and "Latest evidence" group are removed; Jenkins evidence is kept. New `lighthouse.yml`
  workflow, `scripts/ci/tool-evidence.mjs` and `/api/engineering/status` `tools` field.
- Live engineering status now reports GitHub Actions as the primary public source:
  CI, Accessibility, Security, CodeQL and Deployment verification cards built from
  each workflow's real jobs and steps, master's HEAD read independently of any run
  (older passing runs are shown as Stale), the `engineering/test-report` tests with an
  animated donut and a pass rate of passed ÷ executed, and a coverage dashboard
  (lines, branches, functions, statements) with thresholds read from `.c8rc.json`.
  `/api/engineering/status` gains independently attributed `actions` and `sources`
  fields; Jenkins moves to its own collapsible section and is never merged with
  GitHub Actions counts. `scripts/report-summary.mjs` now also publishes statements coverage.
- Report-only `Content-Security-Policy-Report-Only` header with a `/api/csp-report`
  endpoint (reports are scrubbed of query strings) and a
  `/.well-known/security.txt` endpoint (both verified live on 2026-12-01).
- Engineering dashboard redesign: status cards, a tabbed Jenkins panel, SVG
  coverage and pipeline-duration charts, a pipeline graph and commit
  verification, with evidence provenance and stale-result detection.
- Jenkins results published as GitHub commit statuses
  (`engineering/jenkins*` contexts), JUnit reporting (#31) and a
  `scripts/ci` toolchain. (The public site no longer hides GitHub Actions: see the
  live engineering status entry above. Only the account/billing text of a blocked
  run is withheld.)
- Centred career timeline with direction-aware slide-in and slide-out (#29).
- Jenkins build #23 evidence in the README (#27), CV-exact Employer History and
  rotating icon cards.
- Aceternity-style 3D marquee for the Projects gallery (#31).
- README: live GitHub Actions badges, a GitHub Actions CI/CD section with workflow
  reference, pipeline diagram, run evidence and release verification, plus archived
  run summaries under `docs/evidence/github-actions/`.
- Browser-testing Jenkins stages (Playwright matrix, responsive, axe, visual and
  Lighthouse) in the `Jenkinsfile`.

### Changed

- Live engineering status shows seven tool cards: the SonarQube "Code quality / Not configured" card and its
  SonarQube Cloud lookup are removed. `sonar.yml` and `sonar-project.properties` are unchanged.
- Engineering dashboard: the commit comparison (latest master, branch, Jenkins-tested and deployed commits) is one shared function, `commitComparison` in `src/lib/engineering/format.ts`, used by the website.
- Prisma CLI kept on 7.x to match `@prisma/client`; ESLint plugin dependency kept
  on `minimatch` 3.
- Documentation overhaul: `AGENTS.md` is now the shared agent rulebook,
  `CLAUDE.md` defers to it and no longer lists Tailwind, and `CONTRIBUTING.md`,
  `SECURITY.md`, `PRIVACY.md`, `DESIGN.md` and the licence files were
  re-verified against the code.

### Fixed

- Jenkins status publisher: at build start it now says missing reports are expected while the build runs, and keeps the plain "no complete ... data" warning for finished builds; the token documentation now says "Commit statuses: Read and write" (the publisher reads existing statuses on the commit).
- Phones: a sideways scroll-reveal no longer widens the page by about 4px at load (`main{overflow-x:clip}`); found by the Deployment verification smoke test against the protected Production deployment.
- Experience previews: the Play/Pause button has a fixed minimum width, so the control row no longer re-wraps at 768px (layout shift 0.14 to under 0.1).
- Dependencies: `cross-spawn` 7.0.6 to 7.1.2, clearing a critical advisory (GHSA-ghv9-86vm-4v8m) that failed the Security workflow.
- CI: test fixtures no longer use an AWS-key-shaped placeholder, so the repository hygiene scan passes without being weakened.
- Deployment verification: the Vercel automation bypass header is sent only to this project's own deployment hosts, with traces and video off, and the reports are scanned for the secret before upload.
- End-to-end specs: the reveal and education specs match the merged timeline, marquee and education data.
- HSTS override removed so Vercel's `Strict-Transport-Security` applies (#22).

### Security

- Report-only CSP, a SHA-pinned publishing workflow, a high-severity audit gate
  and `security.txt` (`be21e62`). The CSP is **not enforced**.
- Fresh `npm audit` and `npm audit --omit=dev` on 2026-12-01: 0 vulnerabilities;
  `npm audit signatures` verified 452 packages. This supersedes the six findings
  recorded under rc.1 below.

### Not yet on master

Nothing from `feature/projects-3d-marquee`: this merge brings it to `master`. Open pull requests #13, #26 and #30, and Dependabot updates #20–#25 and #28, were not re-verified here.

### Accessibility preferences panel (working tree, 2026-12-13)

- The panel now has a fixed header and footer around a single scrolling body, a "more below" cue, a page scroll
  lock, safe-area padding and a Done button, so every setting is reachable on phone, tablet and desktop.
- Added a "Turn sound effects off" setting that mutes all audio and video.
- Tests and documentation updated (`docs/ACCESSIBILITY.md`, `RESPONSIVE.md`). Playwright accessibility specs now live in `tests/accessibility/` and pass locally (Chromium, dev server).

### Known issues

- **GitHub Actions executes again (verified 2026-12-01 ~16:15 UTC)** after the
  billing lock was removed; earlier runs that failed within seconds were the lock.
  On `726021c`, CodeQL and Accessibility passed, while CI (Playwright failures),
  Security (critical `cross-spawn` advisory, secret-scan false positives on test
  fixtures) and Deployment verification (phone-width overflow) fail for real
  reasons. Several failed run records became inaccessible on GitHub; sanitised
  evidence is kept in `docs/evidence/github-actions/2026-12-01/`. The `v1.0.1`
  package publish was not rerun (registry state unverifiable).
- **Jenkins has only built `feat/jenkins-ci-cd`.** Builds #23 and #24 both
  succeeded on `6cbcbd6`; build #39 (2026-12-01, `70772c1`) failed at `npm ci`
  (lockfile `minimatch` mismatch) with no tests run, and its GitHub statuses were
  rejected with HTTP 401 (expired Jenkins token); no Jenkins build has run on `master` or on the commits
  above, and no `engineering/*` status exists on `d850e53` or `25f32b8`.
- **`npm run lint` fails on this branch** with one error (unused import in
  `tests/jenkins-test-evidence.test.ts`) plus 39 warnings.
- **Version metadata reads 1.0.1** in `package.json` and
  `packages/design-tokens/package.json`; no `v1.0.1` tag exists, and
  `v1.1.0-rc.1` exists only as an untagged draft pre-release.
- **Coverage is below the 100 % target.** Local run 2026-12-01 on `25f32b8`:
  statements 81.03 % (17,874/22,056), branches 85.22 % (5,126/6,015), functions
  84.24 % (797/946), lines 81.03 %. The enforced threshold is 80 %.

## [1.1.0-rc.1] — 2026-11-29

Release candidate for the first minor release after `v1.0.0`. It covers 306 commits
and 699 changed files, and introduces a shared design-token package, an Engineering
status section, automated test and CI/CD infrastructure, and a substantially rebuilt
portfolio front end.

Target commit: [`cd054cb`](https://github.com/domwokorach/DW-Professional/commit/cd054cb1b8ad0550a2f01d2c313ca40f6aff2c85) on `master`.

> **Correction (2026-12-01).** The commit and file counts above were re-checked
> (`v1.0.0..cd054cb`: 306 commits, 699 files). Several entries below describe work
> merged *after* `cd054cb`: the HSTS fix (#22), the Jenkins evidence README (#27),
> the CV-exact Employer History rework and the Jenkins documentation. They are
> now listed under "Unreleased". The original text is kept for the record.
> The Next.js entry is also incomplete: 15.5.27 was an interim security upgrade,
> and `cd054cb` already declares `next@^16.4.5`.

### Added

- **`@domwokorach/dw-professional-design-tokens`** package generated from the
  canonical CSS source, with motion, radius and z-index tokens and a
  champagne-gold accent shared between web and mobile.
- **Engineering section** with a live status endpoint
  (`/api/engineering/status`) reporting the latest commit, GitHub Actions, Vercel
  deployment and Jenkins state, test and coverage reports, last successful build
  and explicit stale-result detection (#15).
- **GitHub contributions calendar** for the website,
  backed by `/api/github/contributions`, with per-year selection, statistics,
  a legend and a loading skeleton.
- **Employer History** content from the CV, with an active timeline highlight,
  career-progression view and Education & Qualifications (#16).
- **Automated test infrastructure**: Node test suites run through `tsx` with
  JUnit output, c8 coverage with enforced thresholds measured over all of
  `src/**`, and Playwright projects for end-to-end, mobile, accessibility
  (axe-core) and post-deployment smoke testing.
- **Declarative Jenkins pipeline** (`Jenkinsfile`) running linting, type-checking,
  a dependency audit, test suites, coverage, a Next.js production build, Playwright
  and axe runs, and the design-token build.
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
- MIT licence (`LICENSE`, added 2026-09-02 in `e780c59`, the commit the `v1.0.0`
  tag points to). The file was removed in `57bc56e` (2026-10-04) and replaced by
  the proprietary `LICENSE.md` in `b01b6ed` (2026-10-07). See [LICENSE.md](LICENSE.md).

[Unreleased]: https://github.com/domwokorach/DW-Professional/compare/v1.1.0-rc.1...HEAD
[1.1.0-rc.1]: https://github.com/domwokorach/DW-Professional/compare/v1.0.0...v1.1.0-rc.1
[1.0.0]: https://github.com/domwokorach/DW-Professional/releases/tag/v1.0.0
