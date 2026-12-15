# Handoff — GitHub Pages Front Door

- Date: 2026-12-15 (Africa/Kampala, UTC+03:00)
- Primary repository: cbcaiug/cbcaiug.github.io
- Working branch: feature/front-door-routing-build-continuity
- Base Pages main commit: ac2089b771fc45d1b6430922b8bc44d84efb7930
- Current phase status: P00 COMPLETE; P01 NOT_STARTED
- Implementation: not started
- Phase 0 verification commit: ca96f9a060bc0458a09436b9f9160cbe01110a82
- Main branches: unchanged
- Production state: no product source files, Firestore production settings/rules, live deployment or APK were changed

## Current state

The correct project home is GitHub Pages. This repository owns the permanent public entry URL and will own the public homepage, shortcut/PWA affordance, APK download entry point, Admin destination setting, documentation and release notes.

A clean branch named feature/front-door-routing-build-continuity was created in cbcaiug/cbcaiug.github.io from current main commit ac2089b771fc45d1b6430922b8bc44d84efb7930. The initial compare was identical. The branch now contains the full seven-file Build Continuity package under docs/. The seven files were fetched back from the branch, and their content/required sections were verified. The branch compare reports seven documentation files added and no product source changes.

The earlier app-repository branch feature/github-pages-front-door-routing in cbcaiug/cbcaiug_canvas_firebase is intentionally retained, untouched and not used as this project's working branch. Do not delete or repurpose it.

## Confirmed decisions

1. Public, bookmarkable and install entry point: https://cbcaiug.github.io/.
2. Initial runtime application destination: https://cbcaiug.web.app/, managed in the Pages Admin console rather than compiled into code or APK.
3. Changing the destination should require only an Admin update, not source editing or Pages redeployment. A valid target must implement the entry-check and intent contract.
4. Preserve the current Pages PWA shortcut behaviour exactly; move its install affordance to Pages. Remove the runtime app's own install button/modal and install entry point.
5. Rebuild the Android TWA APK with fixed start URL https://cbcaiug.github.io/ and distribute it via GitHub Releases, not Firebase Hosting/Storage.
6. Verify and preserve the existing APK package identity/signing key; never generate a replacement silently.
7. All user-initiated authentication, registration, assistant and other gated actions route in the same tab.
8. A passive logged-out visit/session check must return quietly to Pages and must not open AuthModal.
9. A destination-origin session is checked by that origin's own Firebase auth observer. Do not transfer tokens; an origin change may require one sign-in at the new origin.
10. Direct support, updates, guides, tutorials, samples, email/social, subscriptions and payment links keep their existing intended behaviour.
11. The public homepage/catalogue must use a proven shared source; do not create and maintain a second hand-edited assistant list.
12. No merge, production deployment, production Firestore rules/data change, signing-key replacement or public APK release without separate explicit approval.

## Baseline observations from Pages main

- Main SHA: ac2089b771fc45d1b6430922b8bc44d84efb7930.
- index.html contains a meta refresh and timed JavaScript redirect to cbcaiug.web.app.
- 404.html redirects unknown paths to cbcaiug.web.app and preserves path/query/hash.
- manifest.json uses start_url /index.html and scope /. User confirmed the shortcut behaviour works and must not be changed.
- projects.html is a separate projects directory and visual/layout reference.
- admin.html is the existing authenticated Admin console; README says it writes to settings/app_links.
- js/app.js and js/config-defaults.js implement current static portal config/rendering.
- _redirects contains /admin and /register mappings; preserve these intentional routes.
- README describes a static HTML/CSS/vanilla JS website with no npm build pipeline.
- Fetches for root AGENTS.md and .github/copilot-instructions.md returned 404. Check local/global/nested instructions before implementation.

## Build Continuity instructions read

Source: cbcaiug/skills, path build-continuity skill/SKILL.md, content SHA 7d3f3fc6ee08d245ed66b8d534020326c3a9b85c. Also read templates/test-plan.md, templates/test-log.md and templates/user-tests.md. The project documents are the source of truth. The skill requires a read-only fresh-state review and human approval gate before a request to proceed/continue/resume/take over.

## Phase 0 completed

- [x] Correct primary repository selected.
- [x] Pages main SHA verified.
- [x] Clean Pages feature branch created from exact main SHA.
- [x] Initial branch comparison verified identical to main.
- [x] Pages baseline files inspected.
- [x] Build Continuity skill and testing templates read.
- [x] Seven continuity files committed under docs/ and docs/testing/.
- [x] All seven continuity files fetched back and checked.
- [x] P00-T001, P00-T002 and P00-T003 recorded as PASS.
- [x] Phase 0 ownership released.

## Phase 1 — next proposed work, not started

P01 is a read-only audit and shared-source architecture proof. It must re-check current instructions and both repository baselines; inspect runtime home/catalogue, AuthModal, URL intents, Firebase persistence, app_links schema/rules, both PWA setups, Android/TWA source, APK and signing key; and prove how the Pages front door consumes shared assistant/home data without a hand-maintained duplicate or unapproved secret.

P01 must document the exact source files, workflows, risks, shared data/UI limitations and companion app changes in docs/decisions/architecture.md. Present that decision for the user's approval before P02 front-door implementation. Do not start implementation during P01.

## Important risks and dependencies

- Pages currently uses static vanilla JS; the runtime app uses React/Vite. Do not assume React components can be reused by Pages without a reproducible build proof.
- Firebase browser-local persistence is origin-bound. Pages cannot read the session stored at cbcaiug.web.app.
- A different destination origin may require a one-time sign-in and, on Android, Digital Asset Links/trusted-origin setup to retain fullscreen TWA presentation.
- Exact TWA project path, APK package ID, signing certificate and keystore remain unverified. Do not rebuild/sign until inspected.
- GitHub Releases is selected for APK distribution because Firebase Spark has restrictions on APK hosting for qualifying projects.
- The proposed settings/app_links field and rules need fresh verification; no rules expansion is authorised.

## Test state

- P00-T001: PASS — clean Pages branch from exact main SHA; initial comparison identical.
- P00-T002: PASS — current Pages source baseline inspected and recorded.
- P00-T003: PASS — seven continuity files fetched and checked; compare confirms documentation-only changes.
- P01–P08: NOT_RUN.
- Human tests: pending in docs/testing/user-tests.md. No human test is passed.

## Evidence and links

- Pages main commit: https://github.com/cbcaiug/cbcaiug.github.io/commit/ac2089b771fc45d1b6430922b8bc44d84efb7930
- Working branch: https://github.com/cbcaiug/cbcaiug.github.io/tree/feature/front-door-routing-build-continuity
- Branch compare: https://github.com/cbcaiug/cbcaiug.github.io/compare/main...feature/front-door-routing-build-continuity
- Phase 0 verification run: RUN-20261215-1045-AGENT in docs/testing/test-log.md

## Exact next action

Wait for the user's review/approval to begin P01. On approval, perform the required fresh-state review first: read all current instructions and all four core project records plus the three testing records; inspect live branch/worktree state; report the current state and precise proposed audit scope; end the review with STATUS: AWAITING HUMAN APPROVAL. Do not mutate files or start implementation during that review.

## Revised execution authority

The user's current instruction changes the execution workflow: P01–P07 implementation proceeds continuously and P02–P07 do not pause for phase-by-phase human acceptance. P01 architecture documentation is not a separate approval meeting. P08 will present one integrated human acceptance checklist, and those human tests remain WAITING_FOR_USER until the human tester reports actual results.

Implementation is limited to the two designated local feature branches. Production deployment, Firebase/Firestore writes, authentication/routing changes in production, Cloud/deployment writes, commits, pushes, merges, APK publication, signing-key changes and release creation remain separately approved operations.

## Implementation-state handoff

- P01 architecture was documented in docs/decisions/architecture.md; implementation proceeds without a separate architecture-review pause.
- Pages feature branch contains the public homepage, catalogue JSON, destination Admin control, bounded intent routing and Asset Links source.
- App feature branch feature/front-door-routing-app-support was created from origin/main and contains intent handling, public catalogue consumption and app-host install UI/manifest affordance removal.
- Automated Pages tests: 6/6 passed.
- App type-check: passed.
- App production build: passed, with generated public/version.json changes.
- App focused intent tests: 4/4 passed.
- Full app Jest suite: 282 passed, 1 failed; the failure is an existing GAS payment source divergence against a pinned baseline, and no GAS file was edited.
- Android APK rebuild: BLOCKED. No TWA build project or original keystore was found in the two repositories. Existing APK remains in app public/dist; it was not rebuilt, signed or published.
- P08 human tests are WAITING_FOR_USER. No human test is passed.

## Latest Pages correction

- The public homepage now reads live Firestore settings/assistants_config, not data/assistant-catalogue.json.
- Hidden, disabled, maintenance and wrong-country entries are filtered according to the main app rules.
- Card clicks, Sign In and Create Account use delegated same-tab routing.
- Header and footer link to Pages /admin.html and /projects.html.
- Amber light and dark themes are dedicated to the front door, with system/light/dark preference controls.
- 9/9 local static and parser tests pass.
- Live deployed Pages and production Firestore were not changed.

## Follow-up UI refinement handoff

- Added a shared public header for the homepage and projects directory.
- Fixed duplicate All filters by deduplicating categories case-insensitively; cards now show their first non-All category.
- Added the pulsing logo and amber spinner loader for live catalogue retrieval.
- Added styled support/resource icon containers.
- Added a delayed, dismissible PWA invitation with standalone/appinstalled/native-prompt and iOS/Firefox manual instructions.
- Native PWA detection is browser-dependent; Safari, Firefox and browsers without install APIs cannot be detected universally.
- 12/12 local UI refinement tests pass.
- Live Pages deployment was not changed.

## Public clone and secret audit

- The public clone does not contain GAS or Cloudflare endpoint literals from the new Pages implementation.
- Registration and payment confirmation pages retrieve their operation route from public Firestore Admin-managed routing data rather than source literals.
- Public support and resource links are loaded from settings/app_links; the new homepage has no bundled contact, email, phone or external support URL.
- The public Firebase web API key/config is client configuration under authorized-domain controls and is not a private credential.
- No private key, service-account JSON, OAuth token, refresh token or password was found in the reviewed public implementation source.

## Payment test clarification

The `paymentUxRegression.test.ts` GAS baseline failure is a source-drift guard, not a live payment execution test. The full suite reported 282 passing and 1 failing because `backend/GAS/Code.js` differs from a pinned baseline; the human reported payments and activation continued to work. It does not by itself prove or block payment runtime behavior, but it remains a regression-suite failure until the GAS source comparison is refreshed or the source drift is reviewed separately.

## Firefox retest state

- Human report: Firefox "Show me how" previously closed the modal.
- Fix: the modal now keeps Firefox desktop/Android instructions visible with Back and Close actions.
- Status: agent implementation PASS; human retest WAITING_FOR_USER.
