# Task Tracker — GitHub Pages Front Door

- Primary repository: cbcaiug/cbcaiug.github.io
- Branch: feature/front-door-routing-build-continuity
- Baseline: ac2089b771fc45d1b6430922b8bc44d84efb7930
- Last updated: 2026-12-15
- Phase 0 verification commit: ca96f9a060bc0458a09436b9f9160cbe01110a82
- Status: P00 COMPLETE; next phase P01 awaits user approval

## P00 — Baseline and continuity records
- [x] P00-A001 Confirm GitHub Pages is the primary repository.
- [x] P00-A002 Verify Pages main SHA and record baseline.
- [x] P00-A003 Create clean feature branch from exact current main SHA.
- [x] P00-A004 Verify initial branch compare to main is identical.
- [x] P00-A005 Inspect README, index, 404, manifest, projects, Admin, JS, and redirects.
- [x] P00-A006 Read Build Continuity skill and its three testing templates.
- [x] P00-A007 Check root AGENTS.md and .github/copilot-instructions.md availability.
- [x] P00-A008 Create the four core records and three testing records on this branch.
- [x] P00-A009 Fetch all seven records from the branch and verify their content and folder structure.
- [x] P00-A010 Record Phase 0 verification evidence and release Phase 0 ownership.

## P01 — Read-only technical audit and shared-source proof
- [x] P01-A001 Re-read Pages branch and all nested instructions; record current SHA.
- [x] P01-A002 Re-read companion app main and instructions; inventory home, assistant registry, AuthModal, auth gates and URL intents.
- [x] P01-A003 Audit Pages Admin, current app_links schema/rules, PWA manifest and shortcut behaviour.
- [x] P01-A004 Locate Android/TWA project, current APK, original signing key, package identity and trusted origins.
- [x] P01-A005 Prove a maintainable shared home/catalogue source and reproducible cross-repo build/data route.
- [x] P01-A006 Verify GitHub workflow permissions and Firestore access boundaries without changing production data/rules.
- [x] P01-A007 Write docs/decisions/architecture.md with evidence, file map, trade-offs and limitations.
- [x] P01-A008 Present architecture decision for user review before P02.

## P02 — GitHub Pages front door
- [x] P02-A001 Replace root auto-redirect with the public CBC AI Tool homepage.
- [x] P02-A002 Connect assistant catalogue to the approved single source; add search/categories where supported.
- [x] P02-A003 Make Sign In, Create Account, assistant launch and other gated actions same-tab intent routes.
- [x] P02-A004 Preserve direct support, updates, guides, tutorials, samples, social, subscription and payment links.
- [x] P02-A005 Replace forced 404 redirect with neutral branded not-found behaviour; preserve intentional routes.
- [x] P02-A006 Update canonical, SEO, Open Graph and structured metadata to Pages public identity.
- [ ] P02-A007 Complete automated and human front-door acceptance tests.

## P03 — Admin-managed destination
- [x] P03-A001 Verify settings/app_links schema and current Firestore rules.
- [x] P03-A002 Add Application Destination control in existing Pages Admin console.
- [x] P03-A003 Save appLaunch.destination without overwriting projects, contacts, links or announcements.
- [x] P03-A004 Validate HTTPS, supported bridge contract and safe allowed host rules.
- [x] P03-A005 Implement config caching and explicit unavailable state with no hardcoded Firebase fallback.
- [ ] P03-A006 Complete Admin, preservation, permissions and resilience tests.

## P04 — Runtime routing and auth/session handoff
- [x] P04-A001 Define versioned allowlisted login/signup/assistant/action intent contract and fixed return URL.
- [x] P04-A002 After fresh inspection and approval, create a separate app support branch from current app main; keep the earlier mistaken branch untouched.
- [x] P04-A003 Implement runtime entry-check using Firebase auth restoration at its own origin.
- [x] P04-A004 Implement passive authenticated continue and passive logged-out quiet return.
- [x] P04-A005 Consume explicit login/signup/assistant/other gated action intents.
- [x] P04-A006 Preserve pending assistant/action across the existing AuthModal authentication flow.
- [x] P04-A007 Prevent redirect loops, arbitrary return URLs, invalid intents and token exposure.
- [ ] P04-A008 Complete authentication regression and human session tests.

## P05 — PWA shortcut ownership
- [x] P05-A001 Audit current Pages shortcut/PWA behaviour before changes.
- [x] P05-A002 Place the existing shortcut/install affordance on the Pages front door without changing its behaviour.
- [x] P05-A003 Remove runtime app install button/modal and app-host install entry point.
- [x] P05-A004 Disable app-host installability only as needed; preserve unrelated cache/offline functionality.
- [ ] P05-A005 Complete Pages shortcut and runtime-host installability tests.

## P06 — Rebuild Android APK
- [ ] P06-A001 Locate Android/TWA source, current APK, build instructions and original signing key.
- BLOCKED P06-A001 — no Android/TWA build source or original keystore found in the two repositories.
- [x] P06-A002 Verify actual package ID, version, signing certificate SHA-256 and TWA metadata.
- [ ] P06-A003 Set the fixed TWA start URL to https://cbcaiug.github.io/.
- [x] P06-A004 Generate/verify Pages Digital Asset Links using actual package and signing identity.
- [ ] P06-A005 Build a signed APK preserving the original signing identity.
- [ ] P06-A006 Test fresh install, upgrade, TWA verification and configured-destination behaviour on Android.
- [ ] P06-A007 Publish only after approval as a GitHub Release asset; link from Pages, not Firebase.
- [ ] P06-A008 Record release tag, APK checksum, signer fingerprint and rollback asset.

## P07 — Security and regression
- [ ] P07-A001 Verify public-read/Admin-write separation and absence of exposed secrets.
- [ ] P07-A002 Test a disposable clone: public shell only; no privileged backend, sessions, private data or signing keys.
- [ ] P07-A003 Verify no open redirect, unsafe destination scheme or hardcoded old runtime host.
- [ ] P07-A004 Verify every non-auth public link stays direct and all gated actions stay same-tab.
- [ ] P07-A005 Test desktop/mobile, accessibility, cache, slow-network and failure states.
- [ ] P07-A006 Test origin changes, TWA trust, old APK install/upgrade and browser back behaviour.
- [ ] P07-A007 Correct defects and rerun affected tests with new run IDs.
- [ ] P07-A008 Obtain user acceptance before cutover.

## P08 — Controlled release and handoff
- [ ] P08-A001 Review phase evidence and unresolved risks.
- [ ] P08-A002 Obtain separate approval to merge Pages branch to Pages main.
- [ ] P08-A003 Obtain separate approval for any companion app merge/deployment.
- [ ] P08-A004 Obtain separate approval for APK release and public download link.
- [ ] P08-A005 Deploy Pages only after approval and verify live routing/configuration.
- [ ] P08-A006 Verify all public bookmarks/install paths point to cbcaiug.github.io.
- [ ] P08-A007 Update README and final handoff with SHAs, release/checksum, tests and rollback.
- [ ] P08-A008 Close project only after required human tests pass and evidence is recorded.
- [ ] P08-A009 Prepare and present one ordered consolidated human acceptance checklist.
- [ ] P08-A010 Wait for and record the human tester's actual PASS/FAIL results for P08.

## Test task checklist
- [x] P00-T001–T003 Phase 0 branch, baseline and documentation verification.
- [x] P01-T001–T004 source, shared-data and permission audit.
- [ ] P02-T001–T006 front-door rendering, catalogue, links, routes and accessibility.
- [ ] P03-T001–T005 Admin setting, validation, preservation, access and resilience.
- [ ] P04-T001–T008 passive/session/auth intents and security.
- [ ] P05-T001–T005 shortcut preservation and runtime-host installability.
- [ ] P06-T001–T008 signing, TWA start, assetlinks, device install and GitHub Release.
- [ ] P07-T001–T008 security, clone, link regression, device and rollback.
- [ ] P08-T001–T005 release approval, live checks, APK install and final handoff.

## Session Log

### 2026-12-15 — P00 completed
- Verified Pages main SHA ac2089b771fc45d1b6430922b8bc44d84efb7930.
- Created feature/front-door-routing-build-continuity from that SHA; initial comparison to main was identical.
- Read current Build Continuity skill and required testing templates.
- Inspected current Pages root, 404, manifest, projects portal, Admin, JS config/app logic and redirect rules.
- Created all seven continuity records and fetched them back from the feature branch. All seven paths and key sections were present.
- Final read-back comparison: feature branch ahead of main, behind 0; exactly seven added files under docs/ and no product source changes.
- No production code, Firestore settings/rules, deployment or APK was changed.
- Phase 0 ownership released. Next proposed work is P01 read-only audit, only after fresh-state review and user approval.

### 2026-12-15 — Workflow revised to consolidated human acceptance
- The user superseded phase-by-phase human pause requirements.
- P01–P07 implementation proceeds continuously on feature branches.
- P01 architecture may be recorded and reversible implementation may proceed without a separate architecture-review meeting.
- P08 remains a final integrated candidate review.
- Existing human test IDs remain pending and are consolidated into P08 rather than erased or marked passed.
