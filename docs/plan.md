# Build Plan — GitHub Pages Front Door

- Primary repository: cbcaiug/cbcaiug.github.io
- Working branch: feature/front-door-routing-build-continuity
- Baseline: main at ac2089b771fc45d1b6430922b8bc44d84efb7930 (2026-12-12)
- Plan version: 1.0 — 2026-12-15
- Status: Phase 0 planning baseline; implementation not started

## Decisions and scope

The public, bookmarkable entry point is https://cbcaiug.github.io/. It must display the public CBC AI Tool home page and must not automatically redirect people just for opening it.

The runtime application initially remains https://cbcaiug.web.app/, but this is a configurable destination, not a permanent URL embedded in the front-door code or APK. Add an Application Destination setting to the existing Pages Admin console. The initial stored value is https://cbcaiug.web.app/. Admin must be able to change it without editing code or redeploying GitHub Pages. The destination must be a valid HTTPS CBC application endpoint implementing the agreed entry-check and intent contract. Do not create an unrestricted open redirect. Preserve the existing settings/app_links fields when saving.

The Pages repository is the primary UI, hosting, documentation and release repository. The app repo cbcaiug/cbcaiug_canvas_firebase is a supporting repository only for necessary runtime changes: consume the handoff intent, perform the destination-origin session check, remove its own install path, and support a tested shared source of home/catalogue data. Do not relocate the front-door UI into the app repo.

The previously created app-repository branch feature/github-pages-front-door-routing must remain untouched. It is not used by this plan. Do not delete it.

Navigation for sign-in, create-account, assistant launch and every action that currently invokes the runtime AuthModal must be same-tab. Public non-auth links remain direct: support/contact, WhatsApp updates/community, Getting Started tutorials, sample creations, guides, email/social links, subscriptions and payment links.

The Pages homepage must not maintain a manually duplicated assistant catalogue. Phase 1 must prove a reproducible shared-source/data route. If layout components cannot be reused, state exactly which data or elements are shared and which are not; do not promise that all main-app design changes propagate automatically unless a proof demonstrates it.

Do not place passwords, Firebase ID/refresh tokens, session identifiers or secrets in URLs, public configuration, source, releases or APK metadata. Firebase local auth persistence belongs to its origin; a session stored on an old destination origin cannot be assumed to transfer to a newly configured origin.

### PWA

The current GitHub Pages shortcut/PWA behaviour is already acceptable: when clicked, it installs a shortcut for the currently opened tab/address. Do not redesign or change that behaviour. Move the install affordance/control to the Pages front door. Remove the runtime app's own PWA/install button and install modal so people are not encouraged to install cbcaiug.web.app. Audit manifest and service-worker dependencies before removing app-host installability; preserve any unrelated caching/offline behaviour.

### Android APK

Rebuild the Android TWA APK with https://cbcaiug.github.io/ as its fixed start URL. It must not start at Firebase Hosting or teachwithai.vercel.app. Publish the binary as a GitHub Release asset, not via Firebase Hosting/Storage and not in the Pages web root. Firebase documentation says Spark projects created on or after 2023-09-28 cannot host APK files; Blaze is required for that Firebase route. GitHub Releases are the selected distribution route. References: https://firebase.google.com/docs/hosting/faq-and-troubleshooting and https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases.

Preserve the existing Android package identity and signing key if available. Inspect the current APK and locate its original signing key before building. Never silently generate or substitute a signing key: a different key can prevent updates over existing installations. Verify the actual signing certificate fingerprint before editing Digital Asset Links. The APK's fixed start URL remains Pages; the runtime destination is read dynamically by the front door. A future destination host may require its own Digital Asset Links relationship and TWA trusted-origin configuration to retain fullscreen presentation. An Admin URL change alone cannot guarantee trusted-origin status for a new Android host.

No merge to main, production deployment, production Firestore rules/data change, signing-key replacement, or public APK release is authorised by this plan. Obtain explicit approval for production actions.

## User journey and routing contract

1. A passive visit to cbcaiug.github.io displays the public homepage and does not immediately send the visitor away.
2. The page reads the current valid destination from the Admin-managed setting.
3. For session restoration, use a same-tab top-level entry-check on that destination. The runtime app waits for Firebase's own auth observer to restore its origin-bound session. If authenticated, it continues into the app. If unauthenticated during a passive check, it returns to the Pages front door without opening AuthModal.
4. When a visitor explicitly clicks Sign In, Create Account, an assistant or another auth-gated action, the front door navigates in the same tab with a narrow allowlisted intent. The runtime app consumes it. If signed in, run the requested action; otherwise open the existing AuthModal and preserve the requested action after successful authentication.
5. Bound the entry-check with a one-time state/flow marker to prevent redirect loops. Never use a hidden iframe or transfer credentials/tokens between origins.
6. Only accept a fixed Pages return origin. Do not trust arbitrary return_to parameters or treat an assistant/action query as permission.
7. If the destination changes to a different origin, users may need to sign in once at that new origin. Later visits can restore the new origin's own persisted session.

## Phases

### P00 — Phase 0: clean Pages branch and continuity records
**Goal:** Establish the correct repository and create the complete continuity package before source implementation.

**Tasks:** verify Pages main and applicable repository instructions; create feature/front-door-routing-build-continuity from the exact current Pages main SHA; inspect README, index, 404, projects portal, Admin, manifest, JS, CSS and routing rules; read the current Build Continuity skill and its three test templates; write all four core docs and all three testing records; record the earlier app-repository branch as intentionally retained.

**Targets:** new docs/plan.md, docs/structure.md, docs/tasks.md, docs/handoff.md, docs/testing/test-plan.md, docs/testing/test-log.md and docs/testing/user-tests.md only.

**Dependencies:** GitHub access to Pages repository and cbcaiug/skills.

**Risks:** using the wrong repository or stale baseline; losing existing instructions/data.

**Acceptance:** working branch is based on exact current Pages main; all seven complete records are committed and read back; no product source file has been changed.

**Tests:** P00-T001, P00-T002, P00-T003.

### P01 — Read-only technical audit and shared-source proof
**Goal:** Verify every relevant source and settle the shared-source architecture before front-door implementation.

**Tasks:** inspect both repositories' current main branches and all nested instructions; inventory Pages Admin and Firestore app_links schema/rules; inventory runtime app home, assistant registry/config, public assistant endpoint, auth gates, AuthModal, existing URL parameter handling and Firebase persistence; inventory both PWA implementations, service workers/manifests/install controls; locate TWA/Android source, current APK and signing key; verify package ID, version, signing fingerprint, start URL and trusted origins; inspect GitHub workflows and repository visibility; prove a reproducible single-source data/UI build path without adding an unapproved PAT/secret; document the trade-offs and exact changed-file list in docs/decisions/architecture.md.

**Targets:** read-only audit of both repos; new docs/decisions/architecture.md after evidence is gathered.

**Dependencies:** P00 accepted.

**Risks:** duplicated catalogue/layout; cross-repository build requiring secrets; overly broad Firestore rules; unknown Android signing material.

**Acceptance:** architecture decision has current file paths and SHAs, a reproducible shared-source/data strategy, an explicit account of what updates propagate, and a verified supporting-app scope. Human review of the decision is required before P02.

**Tests:** P01-T001, P01-T002, P01-T003, P01-T004.

### P02 — Build the GitHub Pages front door
**Goal:** Replace the redirect-only root with the public CBC AI Tool homepage in this repository.

**Tasks:** implement public home using the approved source/data approach; maintain the existing branding and visual language using projects.html and css/style.css as reference; show the agreed assistant catalogue, categories/search where supported; route sign-in, signup, assistant launch and auth-gated actions in the same tab with allowlisted intents; retain direct public support, updates, tutorials, sample, guide, subscription and payment links; preserve projects.html and admin.html; update canonical/SEO/social metadata to Pages as the public address; remove the forced redirect in index and 404; preserve intentional /admin and /register mappings; ensure no live route points to teachwithai.vercel.app.

**Targets:** index.html, 404.html and the minimum required new/modified front-end JS/CSS/data/build files. Modify existing portal/Admin files only when required by the approved architecture.

**Dependencies:** P01 architecture decision reviewed and accepted.

**Risks:** catalogue drift, broken public links, navigation opening a second tab, breaking existing projects/Admin routes.

**Acceptance:** root stays at cbcaiug.github.io, renders the intended home, sources catalogue from the approved source, preserves direct links, and passes same-tab routing tests.

**Tests:** P02-T001 through P02-T006.

### P03 — Admin-managed runtime destination
**Goal:** Let the administrator change the application destination without code editing or Pages redeployment.

**Tasks:** add Application Destination to Pages Admin; save the initial https://cbcaiug.web.app value in a dedicated structured field (proposed appLaunch.destination) within settings/app_links, or another location justified by the rules audit; preserve all existing links/projects/contacts/announcements on save; keep public read restricted to intended config and writes Admin-only; validate HTTPS and protocol compatibility; provide a test/validate action; implement bounded cache/last-known-good behaviour; if no usable config exists, keep public content visible but do not silently route to a hardcoded Firebase URL.

**Targets:** admin.html and the smallest required JS/config modules; Firestore rules only if the audit proves a change is needed and the user separately approves it.

**Dependencies:** P01 verified document schema and rules; P02 front-door shell.

**Risks:** overwriting existing app_links data; Admin lockout; invalid destination; stale cached target; open redirect.

**Acceptance:** destination can be changed in Admin without source edit or Pages redeploy; valid target takes effect; invalid targets fail closed; all unrelated settings are preserved; non-admin writes are rejected.

**Tests:** P03-T001 through P03-T005.

### P04 — Runtime entry-check and auth/session intent handoff
**Goal:** Keep authentication at the runtime application while allowing the Pages front door to initiate safe same-tab actions.

**Tasks:** define/version a narrow intent contract (login, signup, assistant name/ID and each current AuthModal-gated action); implement fixed Pages return origin; add entry-check handling at the app destination; wait for destination-origin Firebase auth restoration; for passive unauthenticated entry return to Pages without modal; for passive authenticated entry continue into app; for explicit unauthenticated intents open the existing AuthModal and restore requested action after login; for explicit authenticated intents launch action; prevent loops/replay/arbitrary return URLs; preserve existing Google sign-in behaviour; clean consumed transient query state.

**Targets:** Pages routing module and tests; companion app's exact auth/entry files, determined in P01. Create a separate app-repository support branch from its then-current main only after fresh review and approval; do not use or delete the earlier mistaken branch.

**Dependencies:** P01 contract, P03 config and approved companion-app scope.

**Risks:** redirect loops, intent loss/double launch, passive modal, OAuth regressions, cross-origin session assumptions.

**Acceptance:** authenticated/unauthenticated passive and explicit flows work; assistant launches once; all transitions remain in the same tab; no secrets/session tokens are transferred.

**Tests:** P04-T001 through P04-T008.

### P05 — Move shortcut/PWA control to Pages without changing behaviour
**Goal:** Make Pages the public install/shortcut entry point.

**Tasks:** audit current Pages manifest/install flow; preserve its current behaviour exactly; place the existing install affordance on Pages; remove the runtime app's install button/modal; remove or neutralise runtime app installability only after verifying service-worker/cache dependencies; ensure no runtime-host install/download path remains.

**Targets:** Pages front-door install affordance and existing PWA assets; narrowly scoped companion app header/modal/manifest changes after inspection.

**Dependencies:** P01 inventory and P02 home.

**Risks:** changing the user's accepted shortcut experience; disabling required cache behaviour; browser-cached manifests.

**Acceptance:** clicking the Pages PWA control still creates the same shortcut to the currently opened Pages address; the Firebase app host no longer presents the CBC AI install option; browser access to the app remains functional.

**Tests:** P05-T001 through P05-T005.

### P06 — Rebuild TWA APK and publish via GitHub Releases
**Goal:** Rebuild Android app to start at Pages and distribute outside Firebase Hosting/Storage.

**Tasks:** locate Android/TWA project and build steps; locate existing APK and original keystore; inspect package identity, version, signer SHA-256 and TWA metadata; stop and report if signing key is unavailable; set TWA start URL to https://cbcaiug.github.io/; retain package identity, signer, branding and necessary permissions; produce /.well-known/assetlinks.json using verified package and signer; verify TWA association and future trusted-origin requirements; build and test candidate; calculate SHA-256; publish approved APK as GitHub Release asset; link to stable release asset from Pages; keep signing material out of Git and release artifacts.

**Targets:** actual Android project (location unverified until P01), Pages /.well-known/assetlinks.json, GitHub Release asset and Pages download control. Do not upload APK to Firebase or Pages static web root.

**Dependencies:** P01 Android/signing audit; P02–P05; explicit user approval before signing/publishing.

**Risks:** lost key, signature mismatch, inability to update installed versions, invalid assetlinks, untrusted runtime origin, corrupted/wrong release asset.

**Acceptance:** APK is signed with original identity, fixed start URL is Pages, launches and routes correctly on Android, verifies TWA association, upgrades over existing build where possible, and downloads from GitHub Releases. No Firebase APK hosting.

**Tests:** P06-T001 through P06-T008.

### P07 — Security, clone, accessibility and regression
**Goal:** Verify that the front door is safe, useful and does not clone the operational backend.

**Tasks:** verify Admin-write/public-read boundaries and no secrets in public source/build; test a disposable clone to confirm it obtains public shell/assets only, not Admin write privileges, user sessions, private data or signing keys; confirm clone may still display public info and route to the official configured app; audit for old Vercel launch routes and unintended hardcoded runtime destinations; validate allowed HTTPS destination and reject open redirects; test all direct public links; run desktop/mobile/browser/low-bandwidth/accessibility/cache/error/auth regression; test APK fresh install/upgrade/origin handling; prepare rollback to previous Pages commit and APK release.

**Targets:** Pages preview, app test build, Firestore test rules/config, APK candidate and release artifact.

**Dependencies:** P02–P06 candidate implementations.

**Risks:** data exposure, open redirect, confusion between shell and backend, broken public links, lost sessions, release regression.

**Acceptance:** all required tests pass; no unresolved critical/high issue; human device and UX tests recorded; rollback is reproducible.

**Tests:** P07-T001 through P07-T008.

### P08 — Approved release and cutover
**Goal:** Publish the front door and APK in a controlled, reversible sequence.

**Tasks:** review all phase evidence; obtain separate explicit approvals for Pages merge/deploy, app-repo companion merge/deploy, Firestore rules/data changes and APK publication; merge and deploy Pages; verify live root, Admin destination, same-tab auth and public links; publish APK to GitHub Releases and verify checksum/download; update README with the new architecture and actual release steps; record exact SHAs, release tag, checksum, signer fingerprint, test outcomes and rollback steps.

**Targets:** Pages main only after approval; app main only after separate approval; GitHub Releases and public Pages deployment.

**Dependencies:** P07 accepted and all required human tests recorded.

**Risks:** premature cutover; stale cache; mismatched APK/release; missing trusted domain association.

**Acceptance:** Pages is public bookmark/install entry; runtime host is not advertised as public entry; Admin destination works without code edit; PWA and APK start at Pages; all required tests/approvals and rollback docs are complete.

**Tests:** P08-T001 through P08-T005.

## Test and change-control policy

A phase is accepted only when every required automated test passes and every required human test has a recorded human result, unless an allowed waiver is documented. Unrun tests remain NOT_RUN; blockers remain BLOCKED; failed runs are never overwritten. Reruns get new run IDs.

P01 is a design gate: no P02 implementation until the shared-source strategy and exact app-repo supporting work are demonstrated and reviewed. Do not create the new app support branch until its then-current main has been freshly inspected and the user has approved that supporting scope.

Do not merge, deploy, mutate production settings/rules, change signing identity or publish APK without separate explicit approval.

## Revised execution workflow — consolidated human acceptance

Implementation phases P01 through P07 are to be completed continuously on the designated feature branches. P02, P03, P04, P05 and P07 do not pause for phase-by-phase human acceptance. Automated tests continue after each phase and defects are fixed before the next phase.

The architecture decision for P01 is an implementation gate based on recorded evidence, alternatives and trade-offs, but it is not a separate human approval meeting. Reversible implementation proceeds after the architecture decision is written.

All human-device and human-judgment tests are consolidated into P08 final integrated acceptance. P08 remains unpassed until the human tester performs the ordered checklist and reports the actual result. P08 is not treated as complete because an implementation candidate exists or automated tests pass.

## Known constraints and open questions

- Firebase Spark APK restriction is verified in Firebase documentation; GitHub Releases is the chosen binary distribution.
- Exact Pages and app build workflows and available Actions permissions must be verified in P01. Do not assume cross-repository checkout is possible without secrets.
- App destination field schema and Firestore rules must be confirmed from current source before implementation.
- Firebase auth persistence is origin-specific; changing runtime origin may require a one-time sign-in on the new origin.
- Exact TWA source location, package ID, signing key and current APK contents are unverified until P01.
- Existing service-worker and offline behaviour must be audited before removing app-host installability.
- Sharing UI components may require a reproducible build workflow; do not claim shared layout propagation until demonstrated.

## Out of scope

No redesign of the AI assistant/runtime; no migration of Firebase Auth or user data; no hosting migration now; no automatic transfer of Firebase sessions between origins; no payment/pricing changes; no deletion of the earlier app repository branch; no unapproved merge/deploy/release.
