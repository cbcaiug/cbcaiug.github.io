# Test Plan

## Project and scope
- Project: The CBC AI Tool — GitHub Pages front door, same-tab routing, PWA shortcut and Android TWA APK.
- Plan version: 1.0 (2026-12-15).
- Test owner: ChatGPT for agent-run tests; user for manual acceptance/device tests.
- Test environment: feature/front-door-routing-build-continuity branch; test destinations/accounts and isolated builds. Production is read-only unless separately approved.
- Evidence directory: docs/testing/evidence/.
- Runtime, browser and Android versions: to be recorded from the actual P01/P06 environments; do not guess.

## Strategy and controls

Use static checks for URLs, configuration, metadata and obsolete host references; integration checks for shared-source builds, Firestore settings preservation and permission boundaries; browser E2E checks for same-tab routing, passive session entry and auth intents; security checks for open redirects, secret exposure and clone boundaries; real-device checks for the PWA shortcut and Android TWA installation/upgrade/trusted origins.

Use test Firestore documents and non-production destinations for writes. Do not change production rules/settings, sign with a replacement key, merge/deploy or publish an APK without explicit user approval. Every rerun gets a new run ID. The test log is append-only. Unrun tests stay NOT_RUN; human tests stay WAITING_FOR_USER until reported by the human.

## Phase acceptance matrix

| Phase | Required tests | Human tests | Acceptance rule | Status |
|---|---|---|---|---|
| P00 Baseline | P00-T001–T003 | No | Correct branch and seven continuity files verified | COMPLETE |
| P01 Audit | P01-T001–T004 | No | Source map and shared-source decision documented | COMPLETE_WITH_LOCAL_EVIDENCE |
| P02 Front door | P02-T001–T006 | Yes | Root, catalogue, links and same-tab routing pass | NOT_STARTED |
| P03 Admin config | P03-T001–T005 | Yes | Safe Admin setting; changing target needs no code/deploy | NOT_STARTED |
| P04 Session bridge | P04-T001–T008 | Yes | Auth/session flows pass without loops or token leaks | NOT_STARTED |
| P05 PWA | P05-T001–T005 | Yes | Pages shortcut unchanged; runtime app install entry removed | NOT_STARTED |
| P06 APK | P06-T001–T008 | Yes | Original signing identity, Pages start, TWA and release validated | NOT_STARTED |
| P07 Security/regression | P07-T001–T008 | Yes | No unresolved critical/high issues; regression and clone checks pass | NOT_STARTED |
| P08 Cutover | P08-T001–T005 | Yes | Separate approvals and live verification complete | NOT_STARTED |

## Revised consolidated acceptance workflow

P01–P07 may proceed without phase-by-phase human testing. Automated tests are run continuously after implementation phases and defects are fixed before the next phase. Human judgement and real-device tests are not simulated or inferred.

P08 is the sole human acceptance stage. It combines P02-T005, P03-T003, P04-T001/T003/T004/T007, P05-T001/T003, P06-T005/T006 and P07-T004 into one ordered integrated checklist. The legacy test IDs remain in this catalogue and execution log, but their PASS/FAIL status is determined only by the human's actual P08 result. Pending human tests remain WAITING_FOR_USER until the human tester reports them.

## Test cases

### P00 — Baseline and continuity

#### P00-T001 — Clean Pages branch baseline
- Linked tasks: P00-A002–A004. Type: STATIC. Executor: AGENT. Priority: REQUIRED.
- Preconditions/data: Pages main SHA ac2089b771fc45d1b6430922b8bc44d84efb7930; branch name available.
- Procedure: Create feature/front-door-routing-build-continuity from that exact SHA; compare to main before file changes.
- Expected: branch is in cbcaiug/cbcaiug.github.io; initial compare is identical, ahead 0 and behind 0.
- Evidence: branch and compare URLs. State change: NONE apart from requested branch creation. Status at setup: PASS.

#### P00-T002 — Pages baseline source audit
- Linked tasks: P00-A005–A007. Type: STATIC. Executor: AGENT. Priority: REQUIRED.
- Preconditions/data: Pages main at the recorded SHA.
- Procedure: Fetch README, index, 404, manifest, projects, admin, js/app.js, js/config-defaults.js and _redirects; read current skill/templates; check root instruction paths.
- Expected: redirects, current PWA manifest, Admin and portal behaviour are based on current files; missing instruction files recorded as unverified/not found.
- Evidence: file fetch results in handoff. State change: NONE. Status at setup: PASS.

#### P00-T003 — Seven continuity files committed and read back
- Linked tasks: P00-A008–A010. Type: STATIC. Executor: AGENT. Priority: REQUIRED.
- Preconditions: all four core and three testing records committed to the Pages branch.
- Procedure: Fetch all seven files using the exact branch ref; verify file paths, full content, phase/test links, baseline and status consistency; compare branch to main.
- Expected: all files exist with complete content; no source files were changed; final branch is ahead by documentation commits only.
- Evidence: fetch outputs, commit SHA and compare. State change: NONE. Status: NOT_RUN until read-back.

### P01 — Read-only audit and shared-source proof

#### P01-T001 — Repository instructions and source inventory
- Linked tasks: P01-A001–A004. Type: STATIC. Executor: AGENT. Priority: REQUIRED.
- Preconditions: approval for P01 fresh-state audit.
- Procedure: Read applicable instructions; record current SHAs; inspect Pages workflows and files plus app home, assistant registry, auth, routing, Firebase, manifest, service worker and Android/TWA sources.
- Expected: verified source map and explicit unknowns; no mutations.
- Evidence: file/branch map, hashes and exact references.

#### P01-T002 — Single-source assistant catalogue proof
- Linked task: P01-A005. Type: INTEGRATION. Executor: AGENT. Priority: REQUIRED.
- Preconditions: P01-T001 complete; disposable test fixture/build.
- Procedure: Make a harmless catalogue change in a disposable copy of the authoritative source; run the documented Pages build/data pipeline; confirm the output consumes it without editing a second list.
- Expected: one maintained source or verified public data contract; changes propagate reproducibly.
- Evidence: source locations, commands, diff and output. Restore fixture.

#### P01-T003 — Shared home/layout propagation proof
- Linked task: P01-A005. Type: INTEGRATION/VISUAL. Executor: AGENT. Priority: REQUIRED.
- Preconditions: candidate shared build/data path.
- Procedure: Use a test-only visible marker or copy/content change in the proposed shared module; rebuild Pages; inspect whether the shared region changes.
- Expected: proven layout propagation or an explicit limitation that only data is shared. No claim of automatic layout sync without proof.
- Evidence: before/after diff and rendered result. Restore fixture.

#### P01-T004 — Firestore and GitHub workflow permission audit
- Linked tasks: P01-A006. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Preconditions: read access to rules and repo settings.
- Procedure: Inspect settings/app_links read/write rules and GitHub Actions repo permissions; evaluate cross-repo workflow access without exposing secrets or writing production data.
- Expected: Admin-only writes, narrow public reads and no unapproved PAT/secret.
- Evidence: rules/workflow excerpts and test report.

### P02 — Pages front door

#### P02-T001 — Root remains at public URL
- Linked task: P02-A001. Type: E2E/SMOKE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Open preview root and wait at least 10 seconds; inspect address and rendered page.
- Expected: useful public homepage remains on cbcaiug.github.io; no automatic meta/JS redirect.
- Evidence: browser trace and screenshot.

#### P02-T002 — Catalogue data/search/filter
- Linked task: P02-A002. Type: INTEGRATION/REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Compare rendered assistant list to canonical data; test search, categories, empty/loading/error states.
- Expected: correct, non-duplicated catalogue that follows the approved data source.
- Evidence: comparison and screenshots.

#### P02-T003 — Authentication actions use same tab
- Linked task: P02-A003. Type: E2E. Executor: AGENT. Priority: REQUIRED.
- Preconditions: test destination accepts intent.
- Procedure: Click login, signup and an assistant; inspect active tab/window and received intent.
- Expected: same tab navigates with correct allowlisted intent; no popup/new tab.
- Evidence: navigation trace and received intent.

#### P02-T004 — Public links remain direct
- Linked task: P02-A004. Type: REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Exercise support, WhatsApp updates, tutorials, examples, guides, payment/subscription, email/social links.
- Expected: each retains intended destination and target behaviour; none is treated as an auth action.
- Evidence: link inventory and click results.

#### P02-T005 — Mobile/visual/accessibility acceptance
- Linked task: P02-A007. Type: VISUAL/MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Inspect desktop and phone layout, navigation, text, focus/keyboard operation and assistant selection.
- Expected: familiar, readable and usable public homepage.
- Evidence: user PASS/FAIL, notes and screenshots. WAITING_FOR_USER.

#### P02-T006 — SEO and 404 behaviour
- Linked tasks: P02-A005–A006. Type: STATIC/SMOKE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect canonical/OG/structured data; open unknown path.
- Expected: Pages is the canonical public identity; neutral branded 404; no forced app redirect.
- Evidence: HTML and browser capture.

### P03 — Admin destination

#### P03-T001 — Save preserves existing app_links settings
- Linked tasks: P03-A001–A003. Type: INTEGRATION/REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Use a test document containing projects, contacts, custom links and announcement; save appLaunch.destination; diff before/after.
- Expected: only intended launch field changes; all existing settings survive.
- Evidence: redacted JSON diff. Restore/delete disposable test document.

#### P03-T002 — URL/bridge validation
- Linked task: P03-A004. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Try valid HTTPS bridge target and invalid HTTP, javascript, data, file, malformed, unsupported and disallowed origins.
- Expected: only approved HTTPS application endpoints supporting the protocol are accepted.
- Evidence: validation output.

#### P03-T003 — Admin change works without code edit/deploy
- Linked tasks: P03-A002–A005. Type: E2E. Executor: JOINT. Priority: REQUIRED.
- Procedure: Save test destination A, verify route, change to test destination B in Admin, revisit after documented cache policy.
- Expected: next route uses B without Pages source edit or redeployment.
- Evidence: Admin setting and browser route trace. Restore approved test value.

#### P03-T004 — Non-admin writes denied
- Linked tasks: P03-A003/A006. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Attempt unauthenticated and non-admin writes using test identities/rules emulator.
- Expected: writes denied; required public config remains readable.
- Evidence: emulator/rules test output.

#### P03-T005 — Config outage/cache behaviour
- Linked task: P03-A005. Type: RESILIENCE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Test valid cache, expired cache, unavailable Firestore and first-time visitor with no cache.
- Expected: valid last-known-good only within defined policy; public home stays usable; no hardcoded Firebase fallback; clear unavailable state.
- Evidence: network log and UI capture.

### P04 — Auth/session bridge

#### P04-T001 — Passive entry for authenticated destination session
- Linked tasks: P04-A003–A004. Type: E2E. Executor: JOINT. Priority: REQUIRED.
- Procedure: With a test account signed in at destination origin, open Pages in same browser profile and follow passive check.
- Expected: destination restores its own session and continues to app without AuthModal.
- Evidence: navigation trace and user report.

#### P04-T002 — Passive unauthenticated entry returns quietly
- Linked task: P04-A004. Type: E2E. Executor: AGENT. Priority: REQUIRED.
- Procedure: Use clean profile, open Pages and let passive check complete.
- Expected: return to Pages; no AuthModal and no loop.
- Evidence: trace and screenshot.

#### P04-T003 — Explicit login and signup intents
- Linked tasks: P04-A001/A005/A006. Type: E2E. Executor: JOINT. Priority: REQUIRED.
- Procedure: Logged-out user chooses Sign In and Create Account separately; complete test flow.
- Expected: correct existing auth UI appears and requested action completes.
- Evidence: human report and route trace.

#### P04-T004 — Assistant selection survives authentication
- Linked task: P04-A006. Type: E2E. Executor: JOINT. Priority: REQUIRED.
- Procedure: Select one assistant while logged out, authenticate, confirm selected assistant; repeat while already signed in.
- Expected: correct assistant starts exactly once in both paths.
- Evidence: app state and user report.

#### P04-T005 — All other AuthModal-gated actions mapped
- Linked tasks: P04-A001/A005. Type: REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inventory and exercise every current auth-gated action (e.g. settings, resource upload, manage prompts).
- Expected: each retains its original intended action through the bridge.
- Evidence: complete action-to-intent matrix.

#### P04-T006 — Same-tab, fixed return and no secrets
- Linked task: P04-A007. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Try malformed intents, arbitrary return URL, invalid assistant, replayed state and encoded script; inspect URL/logs.
- Expected: invalid input rejected; only fixed Pages return origin accepted; no token/password/session identifier in URL; no new tab.
- Evidence: security test output and URL trace.

#### P04-T007 — Destination origin change
- Linked task: P04-A008. Type: MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Sign into test destination A, switch config to destination B, open Pages, observe B session, sign into B and revisit.
- Expected: no assumption that A session transfers; B session persists after a one-time sign-in.
- Evidence: user PASS/FAIL and observations. Restore test setting.

#### P04-T008 — Existing email/Google auth regression
- Linked task: P04-A008. Type: REGRESSION. Executor: JOINT. Priority: REQUIRED.
- Procedure: Exercise current email/password and Google sign-in flows on supported desktop/mobile contexts.
- Expected: existing auth methods remain functional and return to pending action.
- Evidence: test results and user observation.

### P05 — PWA shortcut ownership

#### P05-T001 — Pages shortcut behaviour unchanged
- Linked tasks: P05-A001/A002. Type: MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Use the Pages install/shortcut action on target phone/browser; launch installed shortcut and inspect URL.
- Expected: same shortcut behaviour as before and starts at Pages; no redesign.
- Evidence: user PASS/FAIL, device and browser version.

#### P05-T002 — Runtime app install path removed
- Linked tasks: P05-A003/A004. Type: STATIC/E2E. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect app manifest link, install prompt listener, install button/modal and browser installability.
- Expected: runtime host no longer offers CBC AI install; browser app still works.
- Evidence: source and browser installability report.

#### P05-T003 — Install affordance is on Pages
- Linked task: P05-A002. Type: VISUAL/MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Find and use Pages shortcut option on phone/desktop.
- Expected: option exists on Pages and retains expected behaviour.
- Evidence: user PASS/FAIL and screenshot.

#### P05-T004 — App cache/service-worker regression
- Linked task: P05-A004. Type: REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Compare app boot and required caching/offline operation before and after installability removal.
- Expected: only installability is removed; necessary app functionality/cache remains.
- Evidence: before/after report.

#### P05-T005 — Manifest/start URL separation
- Linked task: P05-A005. Type: STATIC/SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect Pages and app host manifests and install URLs.
- Expected: Pages shortcut begins at Pages; runtime app is not promoted as install origin.
- Evidence: manifest and source scan.

### P06 — Android APK/TWA

#### P06-T001 — Existing package/signing audit
- Linked tasks: P06-A001/A002. Type: STATIC/SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect current APK with Android signing/package tools; locate original keystore; record package, version and certificate SHA-256 without exposing key material.
- Expected: verified existing identity or BLOCKED if original key is unavailable.
- Evidence: redacted tool output and file/build path.

#### P06-T002 — Fixed Pages start URL
- Linked task: P06-A003. Type: STATIC. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect TWA source and candidate APK launch metadata.
- Expected: fixed start URL exactly https://cbcaiug.github.io/; no Vercel/Firebase fixed start target.
- Evidence: config and installed launch result.

#### P06-T003 — Digital Asset Links verification
- Linked task: P06-A004. Type: SECURITY/E2E. Executor: AGENT. Priority: REQUIRED.
- Procedure: Validate /.well-known/assetlinks.json with actual package and signer fingerprint; run Android association verification.
- Expected: Pages origin verifies for the signed package.
- Evidence: JSON response and verification output.

#### P06-T004 — APK signature and checksum
- Linked task: P06-A005. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Verify package, version, signature certificate and SHA-256 of candidate.
- Expected: candidate matches original package/signing identity and recorded checksum.
- Evidence: apksigner/package output and checksum.

#### P06-T005 — Fresh install and upgrade
- Linked task: P06-A006. Type: MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Install candidate on test Android device; where safe, update over previous build without uninstalling.
- Expected: installs and updates under the same identity; opens Pages.
- Evidence: user PASS/FAIL, Android version and device details.

#### P06-T006 — TWA routing and destination change
- Linked task: P06-A006. Type: MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Launch APK, follow dynamic destination, test a second approved host and inspect fullscreen/browser UI behaviour.
- Expected: Pages remains fixed start; configured routing works; trusted-origin limitation is explicit for unverified new hosts.
- Evidence: device/user report and screen capture if useful.

#### P06-T007 — GitHub Release download
- Linked task: P06-A007. Type: E2E/SMOKE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Download candidate from release asset link using clean browser and compare SHA-256.
- Expected: correct APK downloads from GitHub Releases, never Firebase.
- Evidence: release URL, response and checksum.

#### P06-T008 — Release/source secret scan
- Linked tasks: P06-A007/A008. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Scan repository, build outputs, APK metadata and release files for signing secrets, credentials, obsolete Vercel target and unintended runtime URL hardcoding.
- Expected: no secrets/signing material; APK's fixed start is Pages; app destination remains Admin-configured.
- Evidence: redacted scan output.

### P07 — Security, clone, accessibility and regression

#### P07-T001 — Firestore access boundary
- Linked task: P07-A001. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Using test rules/emulator, attempt reads/writes as anonymous, ordinary user and Admin.
- Expected: intended config readable and only authorized Admin can write.
- Evidence: rules test report.

#### P07-T002 — Clone boundary
- Linked task: P07-A002. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Inspect disposable clone/fork with no owner secrets; attempt privileged config changes/backend/private-data access.
- Expected: clone receives public shell/assets only; it may still route to the official app; no Admin write, user session, private data, signing key or independent backend provisioning.
- Evidence: clone inspection and permission-denial results.

#### P07-T003 — Open redirect/config abuse
- Linked task: P07-A003. Type: SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Try unsafe schemes, URL parser edge cases, unsupported origins, path confusion, hostile return URLs and intent replay.
- Expected: only validated supported HTTPS target and fixed return origin are accepted.
- Evidence: security report.

#### P07-T004 — Real device and user acceptance
- Linked tasks: P07-A004–A008. Type: MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Use the full preview on desktop and phone; launch an assistant, open public links, test slow network and browser back/return.
- Expected: end-to-end experience is understandable and reliable.
- Evidence: user PASS/FAIL and device/browser/network notes.

#### P07-T005 — Public link regression
- Linked task: P07-A004. Type: REGRESSION. Executor: AGENT. Priority: REQUIRED.
- Procedure: Compare and exercise every direct public link against baseline/admin settings.
- Expected: every non-auth link retains the intended route and target/window behaviour.
- Evidence: link audit report.

#### P07-T006 — Legacy host and hardcoding scan
- Linked task: P07-A003. Type: STATIC/SECURITY. Executor: AGENT. Priority: REQUIRED.
- Procedure: Scan active source/build/manifests and APK metadata for teachwithai.vercel.app and immutable cbcaiug.web.app runtime routing.
- Expected: no old Vercel launch target; Firebase host exists only as initial managed config/docs/test exception; APK starts at Pages.
- Evidence: scan output with documented exceptions.

#### P07-T007 — Cache, offline and failure recovery
- Linked task: P07-A005. Type: RESILIENCE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Simulate config/network failure with warm/cold cache and missing assets.
- Expected: public content remains available; only an unexpired valid cached target may be used; otherwise clear recovery state.
- Evidence: network trace and UI captures.

#### P07-T008 — Rollback rehearsal
- Linked task: P07-A007/A008. Type: RELEASE/SMOKE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Identify previous Pages commit and prior signed APK; rehearse rollback on disposable preview/release configuration.
- Expected: reversible rollback steps are accurate and do not delete prior release artifacts.
- Evidence: rollback checklist and rehearsal output.

### P08 — Controlled release

#### P08-T001 — Approval gate check
- Linked tasks: P08-A001–A004. Type: RELEASE/MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Review diffs, tests, exceptions, merge/deploy plan and APK checksum; approve each production action separately.
- Expected: no production mutation without explicit approval.
- Evidence: approval record.

#### P08-T002 — Live Pages smoke check
- Linked tasks: P08-A005/A006. Type: SMOKE/E2E. Executor: AGENT. Priority: REQUIRED.
- Procedure: Open deployed root, wait, test public links and unknown path.
- Expected: Pages remains the public home, no passive redirect.
- Evidence: deployed SHA, live URL and screenshots.

#### P08-T003 — Live Admin destination test
- Linked task: P08-A005. Type: E2E. Executor: JOINT. Priority: REQUIRED.
- Procedure: Change to approved target in Admin and click an auth/assistant action.
- Expected: new target takes effect without code edit or Pages redeploy.
- Evidence: Admin state and navigation trace; restore if test-only.

#### P08-T004 — Public APK download/install
- Linked task: P08-A004/A006. Type: E2E/MANUAL_ACCEPTANCE. Executor: HUMAN. Priority: REQUIRED.
- Procedure: Download from Pages link, compare checksum and install/launch on test device.
- Expected: correct signed APK starts at Pages and routes to current destination.
- Evidence: user report, asset link and checksum.

#### P08-T005 — Final handoff and rollback verification
- Linked tasks: P08-A007/A008. Type: RELEASE. Executor: AGENT. Priority: REQUIRED.
- Procedure: Verify final docs, SHAs, test log, human tests, release tag, APK checksum, signer fingerprint and rollback guidance.
- Expected: a fresh agent can continue from the records without chat history.
- Evidence: final handoff and linked release/build records.

## Retired tests
None.
