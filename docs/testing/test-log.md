# Test Log

This is an append-only history of actual test runs. Do not erase failures or rewrite outcomes. Every rerun receives a new run ID. Task progress belongs in docs/tasks.md; test definitions belong in docs/testing/test-plan.md; pending human actions belong in docs/testing/user-tests.md.

## Latest status snapshot

| Test ID | Latest run ID | Status | Date | Evidence |
|---|---|---|---|---|
| P00-T001 | RUN-20261215-1038-AGENT | PASS | 2026-12-15 | GitHub branch compare |
| P00-T002 | RUN-20261215-1038-AGENT | PASS | 2026-12-15 | Pages baseline file fetches |
| P00-T003 | RUN-20261215-1045-AGENT | PASS | 2026-12-15 | Seven file read-back and branch compare |
| P01-T001–T004 | — | NOT_RUN | — | — |
| P02-T001–T006 | — | NOT_RUN | — | — |
| P03-T001–T005 | — | NOT_RUN | — | — |
| P04-T001–T008 | — | NOT_RUN | — | — |
| P05-T001–T005 | — | NOT_RUN | — | — |
| P06-T001–T008 | — | NOT_RUN | — | — |
| P07-T001–T008 | — | NOT_RUN | — | — |
| P08-T001–T005 | — | NOT_RUN | — | — |

## Append-only execution entries

### RUN-20261215-0927-PAGES — Firestore catalogue and theme correction
- Date/time and timezone: 2026-12-15 09:27 EAT (UTC+03:00).
- Phase/task and test ID: P02/P03/P04/P07/P08 candidate preparation; P01-T002–T003, P02-T001–T006, P04-T006.
- Executor: Copilot AI using Node.js and live public Firestore REST reads.
- Evidence source: AGENT_OBSERVED.
- Project revision: Pages feature branch after live-catalogue/front-door correction.
- Environment: KDE neon; local static HTTP server; public Firestore REST endpoints.
- Method:
  - Read live settings/assistants_config and settings/app_links from Firestore REST.
  - Run npm test.
  - Serve repository locally and HTTP-check index, catalogue script and front-door stylesheet.
- Expected:
  - Live nested Firestore metadata is parsed.
  - Hidden, disabled, maintenance and Rwanda entries follow public filtering.
  - No static assistant JSON controls the homepage.
  - Sign-in/create-account cards are delegated reliably.
  - Pages Admin and Projects links remain visible.
  - Amber light/dark/system theme implementation is present.
- Actual:
  - 9/9 Node tests passed.
  - Live public assistant catalogue was reachable.
  - Live app-links document was reachable.
  - Local root and front-door assets returned HTTP 200.
- Status: PASS for agent-observable static/catalogue/routing checks.
- Evidence: npm test output and local HTTP smoke check.
- Warnings:
  - Real browser click behavior, live auth/session behavior and PWA device behavior remain human P08 tests.
  - Live deployed GitHub Pages was not modified or deployed.
- Failure reference: None.
- Next action: Keep P08 human tests pending until the user performs them.

### RUN-20261215-1249-PAGES — Follow-up UI refinements
- Date/time and timezone: 2026-12-15 12:49 EAT (UTC+03:00).
- Phase/task and test ID: P02/P05/P07/P08 UI refinement.
- Executor: Copilot AI using Node.js and local HTTP server.
- Evidence source: AGENT_OBSERVED.
- Project revision: feature/front-door-routing-build-continuity at local follow-up workhead.
- Method: `npm test`; `git diff --check`; local Python HTTP server; assets and pages checked for HTTP 200.
- Expected: one All pill, category filtering, shared header, logo loader, resource icons and PWA invite logic are present without routing regressions.
- Actual: 12/12 Node tests passed. Local HTTP smoke checks returned 200 for index, projects, stylesheet, shared header, catalogue, install and logo assets.
- Status: PASS for agent-observable static/UI wiring.
- Evidence: Node test TAP output and local HTTP asset checks.
- Warnings: Browser-only visual, native install, standalone detection and real-device PWA behavior remain for P08.
- Failure reference: None.
- Next action: keep P08 human tests WAITING_FOR_USER.

### RUN-20261215-1038-AGENT — P00-T001: Clean Pages branch baseline
- Date/time and timezone: 2026-12-15 10:38 EAT (UTC+03:00).
- Phase/task and test ID: P00 / P00-A002–A004; P00-T001.
- Executor: ChatGPT using connected GitHub repository tools.
- Evidence source: AGENT_OBSERVED.
- Runtime version: GitHub API via connector; client version not exposed.
- Project revision: Pages main ac2089b771fc45d1b6430922b8bc44d84efb7930; new branch feature/front-door-routing-build-continuity.
- Environment: github.com, repository cbcaiug/cbcaiug.github.io.
- Method: Search for the branch name; create the branch from exact main SHA; compare branch against main.
- Preconditions: Main SHA verified; branch search returned no existing exact branch.
- Expected: new branch created from current Pages main and initially identical.
- Actual: branch created successfully; compare returned status identical, ahead_by 0, behind_by 0, total_commits 0.
- Status: PASS.
- Evidence: https://github.com/cbcaiug/cbcaiug.github.io/compare/main...feature/front-door-routing-build-continuity
- Warnings: The earlier branch in cbcaiug/cbcaiug_canvas_firebase was not modified.
- Failure reference: None.
- Next action: complete continuity records and read them back.

### RUN-20261215-1038-AGENT — P00-T002: Pages baseline source audit
- Date/time and timezone: 2026-12-15 10:38 EAT (UTC+03:00).
- Phase/task and test ID: P00 / P00-A005–A007; P00-T002.
- Executor: ChatGPT using connected GitHub repository tools.
- Evidence source: AGENT_OBSERVED.
- Runtime version: GitHub content API via connector; client version not exposed.
- Project revision: Pages main ac2089b771fc45d1b6430922b8bc44d84efb7930.
- Environment: github.com, repository cbcaiug/cbcaiug.github.io.
- Method: Fetch README.md, index.html, 404.html, manifest.json, projects.html, admin.html, js/app.js, js/config-defaults.js and _redirects; fetch AGENTS.md and .github/copilot-instructions.md to check existence; read current Build Continuity skill and templates.
- Preconditions: Pages main SHA recorded.
- Expected: current redirect, PWA, portal/Admin and route behaviour is described from source; absent instruction paths are noted as not found.
- Actual: index.html contains meta refresh and timed JS redirect to cbcaiug.web.app; 404.html redirects unknown paths to that host; manifest uses start_url /index.html and scope /; projects.html is the portal reference; README describes static HTML/CSS/vanilla JS and no npm pipeline; Admin is described as writing settings/app_links; _redirects preserves admin/register paths; root AGENTS.md and .github/copilot-instructions.md fetches returned 404.
- Status: PASS.
- Evidence: https://github.com/cbcaiug/cbcaiug.github.io/blob/main/index.html ; https://github.com/cbcaiug/cbcaiug.github.io/blob/main/404.html ; https://github.com/cbcaiug/cbcaiug.github.io/blob/main/manifest.json ; https://github.com/cbcaiug/cbcaiug.github.io/blob/main/projects.html ; https://github.com/cbcaiug/cbcaiug.github.io/blob/main/admin.html ; https://github.com/cbcaiug/cbcaiug.github.io/blob/main/_redirects
- Warnings: Local/global and nested instructions require a fresh check before implementation. Full workflows and assets remain to inventory in P01.
- Failure reference: None.
- Next action: complete the seven files and perform the continuity-package read-back.

### RUN-20261215-1045-AGENT — P00-T003: Continuity package read-back
- Date/time and timezone: 2026-12-15 10:45 EAT (UTC+03:00).
- Project phase/task and test ID: P00 / P00-A008–A010; P00-T003.
- Executor: ChatGPT using connected GitHub repository tools.
- Evidence source: AGENT_OBSERVED.
- Runtime version: GitHub content API and compare API via connector; connector version not exposed.
- Project revision: branch feature/front-door-routing-build-continuity at pre-verification head 1ca73a13095057501a9c4f87535a0b9444d1aa7d; base Pages main ac2089b771fc45d1b6430922b8bc44d84efb7930.
- Environment: github.com, repository cbcaiug/cbcaiug.github.io.
- Method: Fetch all seven required paths from the exact branch ref; check content length and required phase/test markers; compare branch with main.
- Preconditions: All seven documentation files had been committed to the branch.
- Expected: seven full records exist in the expected directories; plan covers P00–P08; test catalogue covers phase IDs; branch changes contain documentation only.
- Actual: all seven files were fetched successfully: plan.md (20,377 chars), structure.md (8,806), tasks.md (8,369), handoff.md (7,554), test-plan.md (24,070), test-log.md (4,640), user-tests.md (7,013). Required plan/test markers were present. Branch compare reported ahead_by 8, behind_by 0 and exactly seven added paths, all under docs/; no product source changed.
- Status: PASS.
- Evidence: https://github.com/cbcaiug/cbcaiug.github.io/tree/feature/front-door-routing-build-continuity ; https://github.com/cbcaiug/cbcaiug.github.io/compare/main...feature/front-door-routing-build-continuity
- Warnings: This run verifies the seven records at the cited pre-status-update head. Final task/handoff/log updates are separately read back before Phase 0 closeout.
- Failure reference: None.
- Next action: Mark P00 documentation setup complete and hand off to the user for review; P01 remains unstarted.

### WORKFLOW-CHANGE-20261215-1121 — Consolidated P08 human acceptance
- Date/time and timezone: 2026-12-15 11:21 EAT (UTC+03:00).
- Phase/task and test ID: P01–P08 workflow-control change; P02-T005, P03-T003, P04-T001/T003/T004/T007, P05-T001/T003, P06-T005/T006 and P07-T004 deferred.
- Executor: Human project owner, superseding and updating the earlier Build Continuity execution policy.
- Evidence source: USER_INSTRUCTION.
- Project revision: Pages branch feature/front-door-routing-build-continuity at 8022a036f1f621918defdd1167524a021f7b687f; app implementation branch to be created from latest origin/main.
- Method: Recorded the owner's explicit instruction to implement P01–P07 continuously and perform one consolidated P08 acceptance session.
- Expected: historical test IDs and pending test entries remain unchanged; no human test is marked PASS without an actual human result.
- Actual: workflow records are being updated to preserve existing IDs and pending statuses. No implementation or human test has been claimed.
- Status: PASS as a process-record update.
- Evidence: current conversation instruction; continuity documents under docs/.
- Warnings: P08 human tests remain WAITING_FOR_USER.
- Failure reference: None.
- Next action: update continuity records, complete P01–P07 local implementation, run automated checks, and prepare integrated P08 checklist.

### RUN-20261215-1135-PAGES — P01/P02/P03/P07 static checks
- Date/time and timezone: 2026-12-15 11:35 EAT (UTC+03:00).
- Phase/task and test ID: P01/P02/P03/P07; P01-T001–T004 and P02-T006/P07-T006.
- Executor: Copilot AI using Node.js.
- Evidence source: AGENT_OBSERVED.
- Project revision: Pages feature branch 8022a036f1f621918defdd1167524a021f7b687f plus local implementation edits.
- Environment: KDE neon, local working tree, Node.js.
- Method: `npm test` in cbcaiug.github.io; JSON validation; local Python static server; HTTP root and catalogue smoke check.
- Expected: destination validation is bounded, catalogue is consistent, no root/404 forced app redirect, JSON assets parse.
- Actual: 7/7 Pages tests passed after the final PWA affordance check. Local root returned HTTP 200 and catalogue JSON parsed successfully.
- Status: PASS.
- Evidence: Node test TAP output and HTTP 200 smoke check.
- Warnings: Live Pages, live Firestore and human browser behavior remain untested.
- Failure reference: None.
- Next action: complete P08 checklist and await human results.

### RUN-20261215-1138-APP — P04 intent contract
- Date/time and timezone: 2026-12-15 11:38 EAT (UTC+03:00).
- Phase/task and test ID: P04; P04-T006.
- Executor: Copilot AI using Jest.
- Evidence source: AGENT_OBSERVED.
- Project revision: App feature branch feature/front-door-routing-app-support at origin/main plus local implementation edits.
- Environment: KDE neon, Jest/ts-jest.
- Method: `npm test -- --runInBand tests/frontDoorIntent.test.ts`.
- Expected: passive/explicit intents parse correctly, unsafe actions fail, state markers consume once.
- Actual: 4/4 focused tests passed.
- Status: PASS.
- Evidence: Jest focused test output.
- Warnings: Real Firebase auth and browser navigation require P08 human testing.
- Failure reference: None.
- Next action: retain P04 human tests WAITING_FOR_USER.

### RUN-20261215-1145-APP — build and full regression
- Date/time and timezone: 2026-12-15 11:45 EAT (UTC+03:00).
- Phase/task and test ID: P02/P04/P05/P07 regression; P04-T005/T006 and P07-T006.
- Executor: Copilot AI using npm/TypeScript/Vite/Jest.
- Evidence source: AGENT_OBSERVED.
- Project revision: App feature branch feature/front-door-routing-app-support; build generated REL_202612150832.
- Environment: KDE neon, Vite 6.4.1, TypeScript.
- Method: `npx tsc --noEmit`, `npm run build`, `npm test -- --runInBand`.
- Expected: app type-check/build pass; all existing tests pass except independently documented baseline differences.
- Actual: type-check and production build passed. Full Jest suite: 282 passed, 1 failed. The sole failure is `paymentUxRegression.test.ts` because current `backend/GAS/Code.js` differs from pinned baseline commit a2f96da2642beb0f5a9ed4e0ce683602d5ec0b98`. No GAS file was changed during this work.
- Status: BUILD PASS; FULL_SUITE FAIL.
- Evidence: Vite build output and Jest summary.
- Warnings: Existing payment/GAS source drift is a separate blocker; do not modify or deploy GAS without approval.
- Failure reference: tests/paymentUxRegression.test.ts.
- Next action: preserve and report GAS drift; continue front-door P07/P08 preparation.

### RUN-20261215-1301-PAGES — Firefox PWA and public-clone hardening
- Date/time and timezone: 2026-12-15 13:01 EAT (UTC+03:00).
- Phase/task and test ID: P02/P05/P07 follow-up; P05-T001/P05-T003/P07-T001/P07-T002.
- Executor: Copilot AI using Node.js.
- Evidence source: AGENT_OBSERVED.
- Project revision: feature/front-door-routing-build-continuity plus Firefox/PWA/public-resource changes.
- Method: `npm test`; static source scans for GAS/Cloudflare/public contact literals; `git diff --check`.
- Expected: Firefox instructions remain in the modal with Back/Close, public resources are sourced from settings/app_links, and public source contains no GAS/Cloudflare endpoint literals or bundled contact/URL fallbacks.
- Actual: 14/14 Pages tests passed. Static scan found no GAS/Cloudflare endpoint literals or bundled public support contacts in the implementation source. The Firebase public API key remains public client configuration; the public clone contains no private key, token or service credential.
- Status: PASS for implementation and source-safety checks.
- Evidence: Node test TAP output and repository source scan.
- Warnings: Firefox desktop/Android and real browser PWA behavior still require human retest.
- Failure reference: P05-T-FIREFOX-001 was reported by the human before the fix and is now WAITING_FOR_USER for retest.
- Next action: commit and push the Pages feature branch, then leave P08 human retest pending.

### RUN-20261215-1308-HUMAN-P8-PARTIAL — Reported working areas
- Date/time and timezone: 2026-12-15 13:08 EAT (UTC+03:00).
- Phase/task and test ID: P02/P03/P04/P07 human areas.
- Executor: Human project owner report.
- Evidence source: USER_REPORTED.
- Project revision: human-tested GitHub Pages candidate.
- Method: Human browser testing of routing, theme, assistant catalogue, Projects and Admin.
- Expected: the reported areas remain usable and preserve the existing behavior.
- Actual: human reported routing, device theme, assistant catalogue, Projects page and Admin functionality working correctly.
- Status: PASS for P02-T005 and P03-T003; partial PASS for P04 routing/assistant behavior; P07-T004 still pending full final workflow evidence.
- Evidence: user report in current conversation.
- Warnings: This is not an agent-observed browser result for unsupported browser/device cases.
- Failure reference: P05-T-FIREFOX-001 remains a known defect pending retest.
- Next action: retest Firefox fix and record the exact PASS/FAIL response.

### RUN-20261215-1309-PAGES — Firefox retarget and public clone safety
- Date/time and timezone: 2026-12-15 13:09 EAT (UTC+03:00).
- Phase/task and test ID: P05/P07; P05-T-FIREFOX-001/P07-T001/P07-T002.
- Executor: Copilot AI using Node.js and static source inspection.
- Evidence source: AGENT_OBSERVED.
- Project revision: feature/front-door-routing-build-continuity at final Firefox/public-clone work state.
- Method: `npm test`; `git diff --check`; scan tracked implementation HTML/JS/JSON/CSS for GAS/Worker endpoint literals, bundled contacts and public secret patterns.
- Expected: Firefox instructions stay in the modal with Back/Close, public support data comes from settings/app_links, and operational routes remain runtime-configured rather than source-bundled.
- Actual: 14/14 Pages tests passed. No GAS/Worker endpoint literals or bundled public support contacts were found in implementation HTML/JS/JSON/CSS scans. Registration and payment routes now retrieve their runtime route from public Firestore routing data.
- Status: PASS for implementation and source-safety checks.
- Evidence: Node test TAP output and repository source scan.
- Warnings: Human Firefox desktop/Android retest remains WAITING_FOR_USER.
- Failure reference: P05-T-FIREFOX-001 is fixed locally but not yet human-retested.
- Next action: commit and push the Pages feature branch, then await Firefox retest evidence.
