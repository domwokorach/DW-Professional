# Accessibility

The single source of truth for accessibility on DW-Professional: requirements, how they are implemented, how they are
tested, the evidence so far, open issues and the rules every change must follow. [AGENTS.md](AGENTS.md) makes reading
it mandatory before touching UI. Last reviewed against the code on **2026-12-13** (branch
`feat/catalogue-services-project`, uncommitted working tree).

> **Conformance status: not claimed.** The target is WCAG 2.2 Level AA. Automated axe-core checks find only a subset of
> issues, and no screen-reader, voice-control, switch-access, 400 % zoom or user testing has been recorded. No statement
> in this repository may say the site "conforms" or "is compliant" until the evidence in
> [Success criteria tracking](#9-wcag-22-success-criteria-tracking) supports it. Describe the work as "targeting WCAG 2.2 AA".

## Contents

1. [Commitment and objectives](#1-commitment-and-objectives)
2. [Standards and principles](#2-standards-and-principles-wcag-22-a-and-aa-pour)
3. [Who this is for](#3-who-this-is-for)
4. [Global accessibility preferences](#4-global-accessibility-preferences)
5. [Implementation standards](#5-implementation-standards)
6. [Screen readers and keyboard](#6-screen-readers-and-keyboard)
7. [Responsive accessibility](#7-responsive-accessibility)
8. [Testing](#8-testing)
9. [WCAG 2.2 success criteria tracking](#9-wcag-22-success-criteria-tracking)
10. [Known issues](#10-known-issues)
11. [Remediation plan](#11-remediation-plan)
12. [Regression prevention and mandatory rules](#12-regression-prevention-and-mandatory-development-rules)
13. [Accessibility changelog](#13-accessibility-changelog)
14. [References](#14-official-references)

## 1. Commitment and objectives

Every visitor, including people using screen readers, keyboards only, voice control, switch devices, magnification,
high-contrast settings, reduced motion, or who find dense text or motion hard to process, should be able to read the
portfolio, see the work, and contact its owner.

Objectives:

- Target WCAG 2.2 Level A and AA across all public pages, the contact flow and the admin area.
- Give visitors their own controls (see section 4) in addition to, never instead of, browser and system settings.
- Make accessibility a release criterion: a change that breaks it does not ship.
- Record what is verified and what is not. Do not overstate.

Feedback route: the contact form on the home page. The visitor-facing statement is at `/accessibility`
(`src/views/legal/AccessibilityView.tsx`); keep it consistent with this file.

## 2. Standards and principles (WCAG 2.2 A and AA, POUR)

WCAG 2.2 organises its success criteria (SC) under four principles. How each is applied here:

| Principle | Meaning | Applied as |
|---|---|---|
| **Perceivable** | Content can be perceived by some sense | Text alternatives for informative images; decorative layers `aria-hidden`; contrast tokens tested; text resizes and reflows; spacing overrides survive (SC 1.4.12); nothing relies on colour alone |
| **Operable** | Every control works by keyboard, pointer and touch | Skip link; logical focus order; visible focus; no keyboard traps; 24 px minimum targets (SC 2.5.8), 44 px with "Larger targets"; motion can be reduced or removed |
| **Understandable** | Content and behaviour are predictable | `lang="en-GB"`; labelled form fields; errors identified in text and associated with fields; consistent navigation |
| **Robust** | Works with current and future assistive technology | Native elements first (`<dialog>`, `<button>`, `<label>`); ARIA only where HTML has no equivalent; live regions for status |

### Needs it serves

| Need | What helps |
|---|---|
| **Visual** (low vision, blindness, colour blindness) | Light, dark and black-and-yellow high-contrast themes; text size to 200 %; spacing controls; magnifier; enhanced focus; highlighted links; screen-reader semantics |
| **Auditory** | The site carries no informational audio or video, so there are no captions to provide (re-check when media is added). "Sound effects off" mutes all media |
| **Physical / motor** | Full keyboard operation; larger targets; on-screen keyboard; no time limits or path-based gestures; drag has a click alternative |
| **Cognitive** | Simplified reading mode, reading guide, uppercase and dyslexia-friendly options, consistent layout, plain error messages, no distracting auto-moving content beyond the user's control |
| **Neurological** (vestibular, seizure, attention) | Reduce motion / animations off; no flashing above three per second; decoration (snow, orbs, globe) removed in reduced-motion, reading and contrast modes |

## 3. Who this is for

Developers and agents: sections 5, 8 and 12. Reviewers: sections 9, 10 and 13. Visitors: the statement at
`/accessibility` and the panel described next.

## 4. Global accessibility preferences

An **Accessibility** button is fixed to the page edge (`.a11y-open`). It opens a native modal `<dialog>`: focus is
trapped, Escape closes it, focus returns to the button. Changes apply at once and persist on the device, so there is no
separate Apply step; **Done** closes the panel. Source: `src/components/accessibility/` (see the file map below), state in
`src/hooks/use-accessibility-preferences.ts`, logic in `src/lib/accessibility.ts`, styles in
`src/styles/accessibility.css`. Plain CSS over the existing tokens; no Tailwind, no new dependencies.

### File map

| File | Responsibility |
|---|---|
| `src/components/accessibility/accessibility-provider.tsx` | Mounted once in the root layout: the settings panel plus whichever optional tools are switched on |
| `accessibility-settings.tsx` | The button and modal dialog, its three regions, scroll lock and footer; the Display, Interaction and Reading checkboxes |
| `high-contrast-toggle.tsx` | Light, dark and black-and-yellow theme radio group |
| `typography-controls.tsx` | Text size and the four spacing sliders |
| `reduced-motion-toggle.tsx` | Follow device, reduce, or turn animations off |
| `virtual-keyboard.tsx`, `magnification-lens.tsx`, `reading-guide.tsx`, `text-to-speech.tsx`, `sound-guard.tsx` | The optional tools |
| `skip-to-content.tsx`, `live-announcer.tsx` | Skip link; polite live region (`announce()`) |
| `src/hooks/use-accessibility-preferences.ts`, `src/lib/accessibility.ts`, `src/styles/accessibility.css` | Store, validation and mapping onto `<html>`, styles |
| `tests/accessibility/` | Playwright specs: `accessibility.spec.ts` (axe on pages), `keyboard-navigation.spec.ts`, `preferences.spec.ts`, shared `helpers.ts` |

File names are kebab-case here, by owner request, although AGENTS.md otherwise asks for PascalCase component files.

### Layout

Three regions: a fixed **header** (title, Close), **one scrolling body** (`overflow-y:auto`, `min-height:0` in a flex
column, `100dvh`, `overscroll-behavior:contain`, no horizontal scroll) and a fixed **footer** (Reset all preferences,
Accessibility statement, Done). A "More settings below" cue shows while content remains below. While open,
`<html data-a11y-panel="open">` stops the page behind scrolling. Header and footer sit outside the scroller, so they
cannot cover a focused control. Details per viewport are in [docs/RESPONSIVE.md](docs/RESPONSIVE.md).

### Preferences

Stored in `localStorage` key `portfolio-a11y` (light/dark stays in `portfolio-theme`). A small inline script in `<head>`
applies the first-paint attributes before hydration so there is no flash.

| Group | Preference | Mechanism |
|---|---|---|
| Display | Light / dark | `data-theme` on `<html>`, existing theme storage |
| Display | **Black and yellow high contrast** | `data-a11y-contrast="high"`: `#FFFF00` on `#000000` (19.6:1) by overriding the colour tokens and forcing colours on all elements; images and gradients dropped; links underlined; focus rings doubled. Selecting light or dark clears it |
| Display | Text size 100 / 125 / 150 / 200 % | CSS `zoom` on `<body>` (the site sizes text in px, so `rem` scaling would not reach it) |
| Display | Letter, word, line and paragraph spacing | Custom properties; the lowest step equals the SC 1.4.12 minimums |
| Display | **Uppercase paragraph mode** (optional, off by default) | `data-a11y-uppercase="on"` applies `text-transform:uppercase` to paragraph-level text. CSS only: the underlying text, what screen readers announce and copy/paste are unchanged. Uppercase can slow reading for some people, hence optional |
| Display | Dyslexia-friendly typography | Open, wide system font stack (Atkinson Hyperlegible, Lexend, OpenDyslexic, Verdana…) if installed, with looser spacing; no webfont is downloaded |
| Display | Highlight links | Underline, thicker line, bold |
| Interaction | Enhanced focus indicators | 4 px outline plus halo |
| Interaction | Larger interactive targets | Minimum 44 × 44 px for buttons, inputs, nav and footer links |
| Interaction | **On-screen keyboard** | See below |
| Interaction | Motion: follow device / reduce / off | `data-a11y-motion`; see "Animate UI and Motion" |
| Interaction | **Sound effects off** | `sound-guard.tsx` mutes every `<audio>` and `<video>`, including ones added later, and restores them when switched off |
| Reading | Simplified reading mode | Removes decoration, narrows the text column to 68ch |
| Reading | Reading guide | A highlighted band that follows the pointer or keyboard focus; decorative, `aria-hidden`, no pointer events |
| Reading | **Magnifier** | See below |
| Reading | Read-aloud | Browser speech synthesis in short chunks, with play, pause and stop; announces state |
| Management | Reset all preferences | Clears storage, removes every `data-a11y-*` attribute and returns the theme to the default |
| Management | Persistence | Per device, across pages and sessions; follows changes made in another tab |

### Aceternity virtual keyboard

`virtual-keyboard.tsx` is an accessible on-screen keyboard inspired by the Aceternity UI keyboard. It is **not installed
from the registry**: it is written in React with scoped plain CSS (`.a11y-vk*`). Requirements it must keep:

- A labelled group (`role="group"`, name "On-screen keyboard") with real `<button>` keys, each with an accessible name
  (Shift and the symbols toggle use `aria-pressed`).
- Types into the text field last focused, at the caret, through the field's native value setter so React controlled
  inputs update.
- Never steals focus from the field (keys prevent the default on pointer and mouse down), and has its own "Close keyboard" button.
- The page reserves space under it (`html[data-a11y-vk]` padding) so the focused field is not obscured (SC 2.4.11).
- Silent. Keys are at least 44 px high.

### Aceternity image and text magnification

`magnification-lens.tsx` follows the Aceternity Lens idea but is a re-implementation: a labelled "Magnifier" region
showing the text block or image under the pointer **or keyboard focus** (never hover alone) at 1.5×, 2×, 3× or 4×.
Requirements: Zoom in, Zoom out, Reset and Close are real buttons with names; the level is announced politely; the
magnified copy is `aria-hidden` so screen readers read the page itself rather than a duplicate; the panel never traps
focus. The level can also be set from the preferences panel.

### Animate UI and Motion accessibility requirements

The site animates with the `motion` library and hand-ported Animate UI components (`src/components/animate-ui/`).
Requirements for any animation:

- Animate only `opacity` and `transform`; never layout properties.
- Honour `prefers-reduced-motion`. Where reduced motion changes the **markup**, use `useReducedMotionSafe`
  (`src/hooks/use-reduced-motion-safe.ts`): its first client render matches the server HTML, avoiding hydration error
  #418, which also discards `<html data-theme>`.
- Honour the panel: `data-a11y-motion="reduced"` stops looping animations and hides snow and orbs; `"off"` also removes
  transitions, stops scroll-reveal arming (`reveal=off`) so all content shows, and starts the background video paused.
- Nothing may flash more than three times per second (SC 2.3.1). Auto-moving content over five seconds needs a pause
  control (SC 2.2.2).
- Canvas effects that read `prefers-reduced-motion` themselves follow the system setting only (see known issues).

## 5. Implementation standards

### Semantic HTML and WAI-ARIA

- One `<h1>` per page; headings in order. Landmarks: header/`banner`, `nav`, `main#main-content`, `footer`.
- A skip link is the first Tab stop and moves focus to `main#main-content`.
- Use native elements before ARIA (`<button>`, `<a>`, `<label>`, `<dialog>`, `<fieldset>`/`<legend>`). First rule of ARIA:
  do not use ARIA if a native element does the job.
- Accessible names must contain the visible label (SC 2.5.3). Icon-only controls get an `aria-label`.
- Decorative graphics: `aria-hidden="true"` (hero watermark, reading guide, glow layers). Informative images: real `alt`.
- Status messages use `role="status"` / `aria-live="polite"` (`live-announcer.tsx`, form status); blocking errors
  `role="alert"`.
- External links opening a new tab carry `rel="noopener noreferrer"` and say so in the name.
- Carousels and tabs follow the APG patterns; group semantics belong on the inner item, not on a `<ul>`'s children.

### Accessible authentication and form validation

- Forms: every field has a visible `<label>`; `autocomplete` is set where the purpose is known (admin login uses
  `username` and `current-password`); required state is announced.
- Validation runs on the server as well as the client. Errors name the field and the fix in text, are tied to the field
  with `aria-invalid` + `aria-describedby`, and focus moves to the first invalid field on submit (`ContactForm`).
- Status after submit is announced in a polite live region; the form is `aria-busy` while sending.
- Accessible authentication (SC 3.3.8): the admin login is email plus password with no puzzle, memory or transcription
  test, and does not block paste or password managers. Keep it that way: any future CAPTCHA, MFA or bot check must offer
  a non-cognitive alternative.
- Redundant entry (SC 3.3.7): do not ask for the same information twice in one flow.
- Help (SC 3.2.6): contact routes appear consistently.

### Colour and contrast

Colour, radius, motion and z-index come from `src/styles/base.css` tokens. `tests/design-tokens-contrast.test.ts`
checks token pairs in light and dark. Text needs 4.5:1 (3:1 for large text and UI components, SC 1.4.11). Never carry
meaning in colour alone.

### Focus

Focus is always visible and never hidden behind sticky UI (SC 2.4.7, 2.4.11, 2.4.12). Do not remove outlines without
replacement. Modal dialogs use `<dialog>`/`showModal()` for trapping and restoration.

## 6. Screen readers and keyboard

### Keyboard standards

| Key | Behaviour |
|---|---|
| Tab / Shift+Tab | Logical, visual order; no keyboard traps (the panel test tabs 60 times and checks focus never leaves the dialog) |
| Enter, Space | Activate buttons and links; Space toggles checkboxes |
| Arrow keys | Radio groups and sliders; widget patterns per APG |
| Escape | Closes the preferences dialog and other dialogs; focus returns to the trigger |

### Screen reader compatibility

Intended: NVDA and JAWS on Windows, VoiceOver on macOS and iOS, TalkBack on Android, Narrator. **Status: none of these
has been tested and recorded.** The manual procedure is in [section 8](#manual-testing).

## 7. Responsive accessibility

- No horizontal scrolling at 320 CSS px (SC 1.4.10) except for content that needs two dimensions.
- Text can be resized to 200 % without loss (SC 1.4.4); spacing overrides do not hide content (SC 1.4.12).
- Orientation is not locked (SC 1.3.4). Pointer targets meet SC 2.5.8; gestures have single-pointer alternatives.
- Safe-area insets and `dvh` are used for fixed UI. See [docs/RESPONSIVE.md](docs/RESPONSIVE.md) for the panel's
  per-viewport behaviour and tests.

## 8. Testing

### Automated

| Suite | Covers | Command |
|---|---|---|
| `tests/accessibility-preferences.test.ts` | Preference validation, defaults, mapping to `<html>`, the pre-paint script, speech chunking, sound flag | `npm run test:unit` |
| `tests/components-accessibility.test.ts` | Panel regions, every setting inside the scrolling body, scroll lock, Done, reset, persistence, tools mounting, sound muting, keyboard typing, lens, announcer | `npm run test:component` |
| `tests/accessibility/accessibility.spec.ts` | axe (rule tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) on `/en-gb`, `/privacy`, `/terms`, `/cookies`, `/accessibility` in light and dark, desktop and phone, reduced motion; first Tab stop visible; `rel` on `_blank` links; SC 2.5.8 target size | `npm run test:a11y` |
| `tests/accessibility/keyboard-navigation.spec.ts` | Skip link, dialog Tab trap, Escape and focus return, on-screen keyboard in the contact form, panel scrolling and reachability at six viewports, 200 % text size | `npm run test:accessibility` |
| `tests/accessibility/preferences.spec.ts` | Persistence and reset, CSS-only uppercase, motion off before first paint, SC 1.4.12 overflow, axe with modes on and for the open panel, forced colours | `npm run test:accessibility` |
| `tests/design-tokens-contrast.test.ts` | Token contrast | `npm run test:unit` |

`accessibility.yml` runs the axe suite weekly against production; `ci.yml` runs it against each pull request's build.
The Playwright suites need a build (`npm run build`); CI uses `next start`.

### Manual testing

Do this for every release that changes UI and record the result in the pull request.

**VoiceOver (macOS Safari)**, `Cmd+F5`: landmarks (`VO+U`) show banner, navigation, main, footer; one `h1`, headings in
order; Engineering cards read number, title, description, status and link; the theme toggle states the current theme;
dialogs move focus in and restore it; the preferences panel reads each group and each hint.

**VoiceOver (iOS)**: swipe through the page, check touch targets and the rotor headings.

**TalkBack (Android)**: swipe through, use Reading controls → Headings, confirm external links announce "opens in a new
tab".

**NVDA / JAWS (Windows)**: forms mode in the contact form, error announcement, dialog.

**Other**: keyboard only; 200 % zoom and 400 % reflow at 320 px width; Windows High Contrast / forced colours; OS "Reduce
motion" on and off; voice control (Dragon, Voice Control) using visible labels; each preference in the panel on phone,
tablet and desktop.

### Evidence log

| Date | Evidence | Result |
|---|---|---|
| 2026-11-28 | axe suite and fixes listed in section 13 | Findings fixed; see changelog |
| 2026-12-13 | `tsc --noEmit`, eslint on touched files; unit and component accessibility suites (22 tests) | Passed locally |
| 2026-12-13 | `npm run test:accessibility` (projects `a11y` and `a11y-mobile`) against the local dev server, not a production build: 32 passed, 1 skipped (desktop); 30 passed, 3 skipped (Pixel 7). The run found two defects in the new panel, fixed in the same change (see section 13) | Passed after fixes; dev server, Chromium only |
| not done | Screen readers, voice control, switch access, 400 % zoom, usability testing, WAVE, Lighthouse for the panel | **Not tested** |

## 9. WCAG 2.2 success criteria tracking

Status key: **Auto** = covered by an automated test in this repository; **Impl** = implemented, not independently
verified; **Open** = known gap; **N/A** = not applicable to this site. "Auto" is not a conformance claim.

| SC | Level | Topic | Status | Evidence / note |
|---|---|---|---|---|
| 1.1.1 | A | Non-text content | Impl + axe | `image-alt` rule in axe; decorative `aria-hidden` |
| 1.2.x | A/AA | Time-based media | N/A | No informational audio/video; re-check when added |
| 1.3.1 | A | Info and relationships | Auto (axe) | Semantic structure; manual review pending |
| 1.3.2 | A | Meaningful sequence | Impl | DOM order matches visual order |
| 1.3.4 | AA | Orientation | Auto | Tablet landscape and portrait specs |
| 1.3.5 | AA | Identify input purpose | Impl | `autocomplete` on login and contact; audit rest |
| 1.4.1 | A | Use of colour | Open | High contrast flattens colour-only chart info (see issues) |
| 1.4.3 | AA | Contrast (minimum) | Auto | Token tests, axe `color-contrast` |
| 1.4.4 | AA | Resize text | Auto (panel) / Open (site) | Panel 200 % spec passes on dev server (Chromium); site-wide 200 % not audited |
| 1.4.5 | AA | Images of text | Impl | Text is text |
| 1.4.10 | AA | Reflow | Open | 320 px matrix exists; 400 % zoom unverified |
| 1.4.11 | AA | Non-text contrast | Impl | Token tests; focus rings checked in axe |
| 1.4.12 | AA | Text spacing | Auto | Overflow spec on `/accessibility` |
| 1.4.13 | AA | Content on hover or focus | Open | Audit tooltips and the lens |
| 2.1.1 | A | Keyboard | Auto (panel) | Dialog spec; full-site sweep pending |
| 2.1.2 | A | No keyboard trap | Auto (panel) | 60-Tab test |
| 2.1.4 | A | Character key shortcuts | N/A | None defined |
| 2.2.2 | A | Pause, stop, hide | Impl | Motion off/reduced; video paused when reduced |
| 2.3.1 | A | Three flashes | Impl | No flashing content |
| 2.4.1 | A | Bypass blocks | Auto | Skip link spec |
| 2.4.2 | A | Page titled | Impl | Per-route metadata |
| 2.4.3 | A | Focus order | Impl | Manual check pending |
| 2.4.4 | A | Link purpose | Impl | Label-in-name fixes (2026-11-28) |
| 2.4.6 | AA | Headings and labels | Impl | |
| 2.4.7 | AA | Focus visible | Auto | First-Tab-stop test, enhanced focus option |
| 2.4.11 | AA | Focus not obscured (min.) | Impl | Panel header/footer outside the scroller (pinned header only at 150 % and above); keyboard reserve; panel specs pass on dev server (Chromium) |
| 2.5.1 | A | Pointer gestures | Impl | No path-based gestures |
| 2.5.2 | A | Pointer cancellation | Impl | Native controls |
| 2.5.3 | A | Label in name | Auto (axe) | Fixes 2026-11-28 |
| 2.5.4 | A | Motion actuation | N/A | None |
| 2.5.7 | AA | Dragging movements | Impl | Single-pointer alternatives; audit marquee and carousels |
| 2.5.8 | AA | Target size (minimum) | Auto | `a11y` mobile target-size test; one documented exception |
| 3.1.1 | A | Language of page | Impl | `lang="en-GB"` |
| 3.2.1–3.2.2 | A | On focus / on input | Impl | No automatic context change |
| 3.2.3–3.2.4 | AA | Consistent navigation / identification | Impl | Shared layout |
| 3.2.6 | A | Consistent help | Impl | Contact route consistent |
| 3.3.1–3.3.2 | A | Error identification / labels | Impl | Contact and login forms |
| 3.3.3 | AA | Error suggestion | Impl | Field-level messages |
| 3.3.4 | AA | Error prevention | N/A | No legal or financial submissions |
| 3.3.7 | A | Redundant entry | Impl | Audit multi-step flows |
| 3.3.8 | AA | Accessible authentication (min.) | Impl | Login allows paste and password managers |
| 4.1.2 | A | Name, role, value | Auto (axe) | |
| 4.1.3 | AA | Status messages | Impl | `live-announcer.tsx`, form status regions |

Removed in WCAG 2.2: 4.1.1 Parsing is no longer assessed.

## 10. Known issues

| # | Issue | Impact | Status |
|---|---|---|---|
| A-01 | GitHub contribution grid cells (`.gh-cell`, 17 × 17 px) are below 24 px | SC 2.5.8; the target-size test lists this one selector as an exception | Open |
| A-02 | Canvas effects (hero background, confetti, clock) read `prefers-reduced-motion` only, not the panel's reduce-motion | SC 2.2.2 / user choice not honoured | Open |
| A-03 | Text size uses CSS `zoom`, so it can cause sideways scrolling at 200 % on a 320 px screen | SC 1.4.4 / 1.4.10 | Open |
| A-04 | High contrast flattens colour-only information in charts and the contribution calendar | SC 1.4.1 | Open |
| A-05 | 64 ESLint warnings remain (breakdown in [docs/TESTING.md](docs/TESTING.md)); none is a jsx-a11y error | Hygiene | Open |
| A-06 | Not yet automated: screen-reader announcement quality, 400 % reflow, the admin area | Coverage | Open |
| A-07 | Sound setting mutes media elements; the hero voice's `AudioContext` path has not been verified silent (avatar is currently off) | Preference may not apply to that path | Unverified |
| A-08 | Panel specs ran only in Chromium (Desktop Chrome, Pixel 7 emulation) against the dev server, not a production build, Firefox, WebKit or physical devices | Evidence | Open |
| A-09 | CSP is report-only (not an accessibility item, listed so it is not described as enforced) | n/a | Info |

## 11. Remediation plan

Priority order; update the status here when an item changes.

1. **A-08**: run `npm run test:accessibility` against a production build and in Firefox and WebKit; add a real-device check; record the result in the evidence log.
2. **A-06 / screen readers**: run the manual procedure with VoiceOver and NVDA; log findings as new issues.
3. **A-03 / 400 % reflow**: replace `zoom` with a token-driven font scale if testing confirms overflow.
4. **A-02**: route canvas effects through the shared motion preference.
5. **A-01**: enlarge the hit area of grid cells or offer a list alternative.
6. **A-04**: add non-colour cues (patterns, labels) to chart data.
7. **A-07**: verify or extend `sound-guard.tsx` for Web Audio.

## 12. Regression prevention and mandatory development rules

Before creating, modifying, refactoring or removing **any** component, page, layout, interaction or feature:

1. Read this file.
2. Follow every applicable requirement above.
3. Preserve existing accessibility functionality: skip link, panel, preferences, focus handling, live regions, labels.
4. Implement and test the relevant accessibility improvements with the change.
5. Update this file and the evidence log in the same change.
6. Record unresolved issues in section 10 with an ID.
7. Do not let a confirmed accessibility regression reach production.

Controls that enforce this:

- `npm run lint` runs `eslint-plugin-jsx-a11y`; `npm run typecheck`.
- axe suites on pull requests (`ci.yml`) and weekly on production (`accessibility.yml`).
- Unit and component suites for the panel; a test fails if a setting leaves the scrolling body.
- Never weaken or skip an accessibility test, raise a threshold or exclude a rule to pass. Do not update visual baselines
  to hide a failure.
- Accessibility is an acceptance criterion for every feature, pull request, release and deployment: the pull request
  states what was checked, and unchecked items are listed as not run.
- Do not describe the site as WCAG 2.2 AA conformant without the evidence in section 9 and a recorded manual audit.

## 13. Accessibility changelog

| Date | Change |
|---|---|
| 2026-12-13 | Components reorganised into the owner's file layout (provider, settings, high-contrast, typography, reduced-motion, kebab-case); Playwright accessibility specs moved to `tests/accessibility/` and split; `a11y` projects use that folder |
| 2026-12-13 | Fixed while running the specs: (1) at 150 % and 200 % text size the panel's fixed footer fell off-screen because the dialog sits inside the zoomed body; the panel now fits the screen and scrolls as one at those sizes and on screens under 420 px high; (2) removed a stale hint saying the site has no sound setting |
| 2026-12-13 | Root `ACCESSIBILITY.md` created as the single source of truth; `docs/ACCESSIBILITY.md` now points here |
| 2026-12-13 | Preferences panel: fixed header and footer around one scrolling body, scroll cue, page scroll lock, safe-area padding, Done button; added "Sound effects off" (reverses the earlier "no sound setting" decision, because the site contains media). Specs written, not run |
| 2026-12-13 | Hero watermark text hidden from assistive technology (`aria-hidden`), flagged by axe |
| 2026-12-13 | Global preferences panel, black-and-yellow high contrast, uppercase mode, text size and spacing, dyslexia typography, focus, targets, reading tools, on-screen keyboard, magnifier, read-aloud, skip link, live announcer |
| 2026-11-28 | Hydration error #418 for reduced-motion visitors fixed (`useReducedMotionSafe`) |
| 2026-11-28 | Contrast raised on the legal eyebrow, section tag "08" and Live badge |
| 2026-11-28 | Label in Name (SC 2.5.3) fixed on brand button, project links, platform CTA, achievement panels, Developer ID card |
| 2026-11-28 | Testimonial carousel group semantics moved to the inner article; pagination dots given a 24 px hit area; internal link opened in a new tab given `rel` |

## 14. Official references

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [How to Meet WCAG (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) and [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WAI-ARIA authoring: first rule of ARIA use](https://www.w3.org/TR/using-aria/)
- [MDN: `<dialog>`](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) and [`prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion)
- [axe-core rules](https://dequeuniversity.com/rules/axe/)
- [Aceternity UI](https://ui.aceternity.com/) (keyboard and lens inspiration), [Animate UI](https://animate-ui.com/) and [Motion](https://motion.dev/docs/react-accessibility)
- [GOV.UK accessibility statement guidance](https://www.gov.uk/guidance/make-your-website-or-app-accessible-and-publish-an-accessibility-statement)
