# Test Log

This is an append-only history of actual test runs. Do not erase failures or rewrite outcomes. Every rerun receives a new run ID. Task progress belongs in docs/tasks.md; test definitions belong in docs/testing/test-plan.md; pending human actions belong in docs/testing/user-tests.md.

## Latest status snapshot

| Test ID | Latest run ID | Status | Date | Evidence |
|---|---|---|---|---|
| P00-T001 | RUN-20261215-1038-AGENT | PASS | 2026-12-15 | GitHub branch compare |
| P00-T002 | RUN-20261215-1038-AGENT | PASS | 2026-12-15 | Pages baseline file fetches |
| P00-T003 | — | NOT_RUN | — | Read-back verification pending |
| P01-T001–T004 | — | NOT_RUN | — | — |
| P02-T001–T006 | — | NOT_RUN | — | — |
| P03-T001–T005 | — | NOT_RUN | — | — |
| P04-T001–T008 | — | NOT_RUN | — | — |
| P05-T001–T005 | — | NOT_RUN | — | — |
| P06-T001–T008 | — | NOT_RUN | — | — |
| P07-T001–T008 | — | NOT_RUN | — | — |
| P08-T001–T005 | — | NOT_RUN | — | — |

## Append-only execution entries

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
- Next action: commit continuity documents and verify read-back.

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
- Next action: complete seven continuity records, then execute P00-T003 read-back.

### P00-T003 — Continuity records read-back
- Latest status: NOT_RUN.
- Reason: The seven files have not yet been fetched and verified after their final commits.
- Next action: Fetch all seven from the feature branch; check full content and compare branch to main; append a dated run with the actual result.
