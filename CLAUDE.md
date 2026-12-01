# DW-Professional — Claude Code instructions

@AGENTS.md

[AGENTS.md](AGENTS.md) is the shared source of engineering rules (architecture, conventions, database safety, testing, security, Git, CI/CD, definition of done). This file adds only Claude Code specifics. If the two ever disagree, AGENTS.md wins; fix this file.

## Project

DW-Professional, the portfolio of Dominic Wokorach Olanya (<https://www.dominicwokorach.me>). Repository `domwokorach/DW-Professional`, production branch `master`, Vercel project `dw-professional`. A Next.js site plus an Expo companion app.

## Styling (corrects earlier guidance)

Earlier versions of this file listed Tailwind CSS. The repository uses **plain CSS per section** over the tokens in `src/styles/base.css`; Tailwind is not installed. Registry components (shadcn/ui, Animate UI, Aceternity UI and others) are adapted to that CSS, not installed with a Tailwind layer. See [DESIGN.md](DESIGN.md).

## Working style

- Be concise. Search for the component before opening files, reuse what is already in the session, and avoid repository-wide searches and repeated builds without a reason.
- Simple tasks: proceed. Complex tasks: give a short plan first.
- Do not start subagents or MCP tools without a clear need.
- Preserve the existing design, hero interactions, career entries, project titles and exact project URLs.
- Keep web and Expo in step: a change to shared data, tokens or a section needs a mobile decision.

## Verification

Run the checks listed in AGENTS.md that match the change (lint, typecheck, targeted suites; a production build for substantial work). Report real results, failures and checks you did not run. Do not claim success without verification, and do not describe feature-branch results as master or production results.

## Git, deployment and attribution

- Do not commit, push, merge, tag, release or deploy unless asked. Never force-push or rewrite history.
- Do not add `Co-Authored-By` or "generated with" lines to commits or pull requests unless the user asks. Keep existing contributor attribution.
- Never run production migrations or destructive database commands; never expose credentials.

## Documentation

Keep README, CHANGELOG, SECURITY, PRIVACY, DESIGN and the licence files accurate when behaviour changes. Use British English and dated evidence.

## Final report

Changes · Files · Validation · Issues — short, without repetition.
