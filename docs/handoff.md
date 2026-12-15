# Handoff — GitHub Pages Front Door

- Date: 2026-12-15 (Africa/Kampala, UTC+03:00)
- Primary repository: cbcaiug/cbcaiug.github.io
- Working branch: feature/front-door-routing-build-continuity
- Base commit: ac2089b771fc45d1b6430922b8bc44d84efb7930
- Phase: P00 — baseline and continuity setup
- Implementation: not started
- Mutation owner: Phase 0 documentation setup only; release ownership after final verification
- Main branches: unchanged
- Production state: no product source files, Firestore production settings/rules, live deployment or APK were changed

## Current state

The repository scope is corrected: GitHub Pages is the primary repository because it owns the permanent public URL and will own the public homepage, PWA shortcut affordance, APK download entry point and project records.

A clean branch named feature/front-door-routing-build-continuity was created in cbcaiug/cbcaiug.github.io from current main commit ac2089b771fc45d1b6430922b8bc44d84efb7930. The initial comparison to main was identical (ahead 0, behind 0). The earlier app-repository branch feature/github-pages-front-door-routing is intentionally retained and untouched; do not delete or repurpose it.

## Confirmed decisions

1. Public, bookmarkable and install entry point: https://cbcaiug.github.io/.
2. Initial runtime application destination: https://cbcaiug.web.app/, managed in the Pages Admin console rather than compiled into code or APK.
3. Changing the destination should require only an Admin update, not source editing or Pages redeployment. A valid target must implement the entry-check and intent contract.
4. Preserve the current Pages PWA shortcut behaviour exactly; move its install affordance to Pages. Remove the runtime app's own install button/modal and install entry point.
5. Rebuild the Android TWA APK with fixed start URL https://cbcaiug.github.io/ and distribute it via GitHub Releases, not Firebase Hosting/Storage.
6. Verify and preserve the existing APK package identity/signing key; never generate a replacement silently.
7. All user-initiated auth/assistant routing uses the same tab.
8. Passive logged-out visit/session check must return quietly to Pages and must not open AuthModal.
9. A destination-origin session is checked by that origin's own Firebase auth observer. Do not transfer tokens; an origin change may require one sign-in at the new origin.
10. Direct support, updates, guides, tutorials, samples, email/social, subscriptions and payment links keep their existing intended behaviour.
11. The public homepage/catalogue must use a proven shared source; do not create and maintain a second hand-edited assistant list.
12. No merge, production deployment, production Firestore rules/data change, signing-key replacement or public APK release without separate explicit approval.

## Baseline observations from Pages main

Current main SHA: ac2089b771fc45d1b6430922b8bc44d84efb7930.

- index.html currently contains a meta refresh and timed JavaScript redirect to cbcaiug.web.app.
- 404.html redirects unknown paths to cbcaiug.web.app and preserves path/query/hash.
- manifest.json currently uses start_url /index.html and scope /. User confirmed the shortcut behaviour works and must not be changed.
- projects.html is a separate projects directory and visual/layout reference.
- admin.html is the existing authenticated Admin console; README says it writes to settings/app_links.
- js/app.js and js/config-defaults.js implement the current static portal configuration and rendering.
- _redirects contains the existing /admin and /register mappings; preserve these intentional routes.
- README describes a static HTML/CSS/vanilla JS website with no npm build pipeline.
- Fetches for root AGENTS.md and .github/copilot-instructions.md returned 404. Local/global instructions and nested files must be checked before implementation.

## Build Continuity instructions read

Source: cbcaiug/skills, path build-continuity skill/SKILL.md, content SHA 7d3f3fc6ee08d245ed66b8d534020326c3a9b85c.

Also read templates/test-plan.md, templates/test-log.md and templates/user-tests.md. The project documents, not chat history, are the source of truth. The skill requires a read-only fresh-state review and human approval gate before each request to proceed/continue/resume/take over.

## Completed work

- [x] Correct primary repository selected.
- [x] Pages main SHA verified.
- [x] Clean Pages feature branch created from exact main SHA.
- [x] Initial branch comparison verified identical to main.
- [x] Pages baseline files inspected.
- [x] Build Continuity skill and testing templates read.
- [x] Full phased plan and structure record written on the Pages feature branch.
- [ ] Verify all seven continuity documents by fetching them from the branch.
- [ ] Record P00-T003 and final Phase 0 commit/ownership release.

## Pending and blocked work

- P00 remains in progress until seven-file read-back is complete and recorded.
- P01 is the next proposed phase: read-only audit of both repos, current app auth/session/install code, Firestore schema/rules, shared source path, Pages PWA, Android/TWA source, APK and original signing key.
- P01 must prove the shared-source architecture and define its limitations before P02 implementation.
- No implementation task has started.

## Important risks and dependencies

- Pages is currently static vanilla JS; the runtime app is React/Vite. Do not assume React components can be reused by Pages without a verified build path.
- Firebase browser-local persistence is origin-bound. Pages cannot read the session stored at cbcaiug.web.app.
- A new runtime origin may require a one-time sign-in and, on Android, additional Digital Asset Links/trusted-origin setup for fullscreen TWA behaviour.
- Exact TWA project path, APK package ID, signing certificate and keystore remain unverified. Do not rebuild/sign until inspected.
- GitHub Releases is chosen for APK distribution because the Firebase Spark restriction excludes APK hosting for qualifying projects. Do not rename an APK or route around Firebase restrictions.
- The proposed settings/app_links field and rules need fresh verification; no rules expansion is authorised.

## Test state

- P00-T001: PASS — Pages branch created from exact current main SHA; initial compare identical.
- P00-T002: PASS — baseline file audit recorded.
- P00-T003: NOT_RUN until seven committed docs have been fetched and checked.
- P01–P08: NOT_RUN.
- Human tests: pending entries are listed in docs/testing/user-tests.md. No human test is passed.

## Evidence and links

- Pages main commit: https://github.com/cbcaiug/cbcaiug.github.io/commit/ac2089b771fc45d1b6430922b8bc44d84efb7930
- Working branch: https://github.com/cbcaiug/cbcaiug.github.io/tree/feature/front-door-routing-build-continuity
- Branch compare: https://github.com/cbcaiug/cbcaiug.github.io/compare/main...feature/front-door-routing-build-continuity

## Exact next action

Fetch docs/plan.md, docs/structure.md, docs/tasks.md, docs/handoff.md and all three docs/testing/*.md records from feature/front-door-routing-build-continuity. Verify file presence and full contents; update docs/testing/test-log.md with the P00-T003 result; update docs/tasks.md and docs/handoff.md with the resulting commit SHA/status; compare the final branch to main; then release Phase 0 mutation ownership.

After Phase 0 is accepted, propose P01 read-only audit and shared-source proof. Do not start P01 or implementation until the fresh-state review and user's approval required by the skill are completed.
