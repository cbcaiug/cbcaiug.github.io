# Project Structure — GitHub Pages Front Door

- Primary repository: cbcaiug/cbcaiug.github.io
- Working branch: feature/front-door-routing-build-continuity
- Baseline: ac2089b771fc45d1b6430922b8bc44d84efb7930
- Last reviewed: 2026-12-15
- Status: Phase 0 baseline; target architecture subject to P01 proof

## Repository responsibilities

### GitHub Pages — primary repository
Public URL: https://cbcaiug.github.io/

This repository owns the permanent public homepage, assistant catalogue presentation, public links, Admin destination control, same-tab routing intent creation, PWA shortcut affordance, APK download link, documentation, testing and public release notes. The public URL is the bookmark/install entry point. It must remain useful when the runtime destination changes or is temporarily unavailable.

### Runtime application — companion repository
Repository: cbcaiug/cbcaiug_canvas_firebase
Initial runtime URL: https://cbcaiug.web.app/

The companion repository owns the React application, Firebase Authentication, authenticated sessions, assistant execution, chat, documents and private/user-specific functionality. Only supporting changes belong there: entry-check/intent consumption, removal of its own install entry point and the shared source/data build integration selected in P01. It is not the primary front-door UI repository.

The earlier branch feature/github-pages-front-door-routing in the app repository is intentionally retained and is not used by this project.

### Control-plane setting
Proposed record: Firebase project cbcaiug-auth, document settings/app_links.
Proposed field: appLaunch.destination, initially https://cbcaiug.web.app.

The exact schema and Firestore rules must be re-read in P01. Existing project/link/contact/customLink/announcement fields must survive destination updates. Public read should expose only the required setting; writes remain Admin-only. Never put credentials, tokens, private user information or secrets in this record.

The Pages front door should use bounded caching and a last-known-good value. If no valid cached value and no reachable config are available, show a clear destination-unavailable state; do not silently route to a compiled Firebase fallback.

### Android distribution
- Fixed TWA starting origin: https://cbcaiug.github.io/
- Intended Digital Asset Links path: /.well-known/assetlinks.json
- APK distribution: GitHub Releases asset.
- Runtime destination: loaded dynamically from Pages Admin setting, not compiled into the APK.
- Exact package ID, signing identity, TWA source path and signer fingerprint are unverified until P01/P06. Previous notes suggesting com.cbcaiug.app and a fingerprint are leads only; inspect the actual APK and signing materials.

A future destination origin may need Digital Asset Links and TWA trusted-origin configuration to retain fullscreen presentation. Changing Admin destination alone does not guarantee a new host is trusted by Android.

## Verified Pages files and baseline

/
|-- index.html                  # Current branded root page; redirects to Firebase
|-- 404.html                    # Currently redirects unknown paths to Firebase
|-- projects.html               # Separate projects portal; layout reference
|-- admin.html                  # Existing Admin console
|-- manifest.json               # Pages manifest: start_url=/index.html, scope=/
|-- _redirects                  # Existing /admin and /register mappings
|-- js/
|   |-- app.js                  # Portal data fetching and rendering
|   `-- config-defaults.js      # Public Firebase web config and fallback portal data
|-- css/
|   `-- style.css               # Existing portal styles
|-- docs/
|   |-- plan.md
|   |-- structure.md
|   |-- tasks.md
|   |-- handoff.md
|   `-- testing/
|       |-- test-plan.md
|       |-- test-log.md
|       `-- user-tests.md

Other images, pages, workflows and /.well-known/ files must be enumerated in P01. The current contents of /.well-known/assetlinks.json were not verified in Phase 0.

Observed details:
- README describes a static HTML/CSS/vanilla JS site with no npm install/build pipeline; verify workflows in P01.
- index.html currently contains a meta refresh and timed JavaScript redirect to cbcaiug.web.app.
- 404.html redirects unknown paths to cbcaiug.web.app while preserving path, query and hash.
- manifest.json uses start_url /index.html, scope / and display standalone. The user says the current shortcut/PWA behaviour works and must not be changed.
- projects.html is the separate projects portal and design reference; do not create a separately maintained assistant catalogue.
- admin.html is the existing authenticated Admin console. README says it writes settings/app_links.
- js/app.js and js/config-defaults.js load and render the existing portal settings and fallback data.
- _redirects maps /index.html to itself and preserves /admin and /register routes.
- The Pages shortcut behaviour is accepted by the user; the plan moves its affordance only.

## Runtime application facts to reverify

Previous read-only analysis indicated React 19 / TypeScript / Vite, Firebase client SDK and browser-local persistence, AuthModal, a central handleRequireAuth path, assistant selection and URL parameter handling. The app also had an InstallModal/header entry point that should be removed from the runtime host. These details must be reverified from app main in P01 before supporting edits.

Firebase browser-local persistence is origin-bound. Pages cannot read the session saved for cbcaiug.web.app. The runtime destination must check its own session after it becomes the top-level origin. A change to a different destination origin will not automatically migrate the old origin's session.

## Target route model

A passive visit to Pages renders the public home and stays on Pages. The page reads the destination setting. A same-tab top-level entry check lets the destination's Firebase auth observer restore its own session. A signed-in user continues into the app; a logged-out visitor returns to Pages without an AuthModal.

An explicit click on sign-in, signup, an assistant or another AuthModal-gated action navigates in the same tab with a narrow allowlisted intent. The runtime app consumes it: authenticated users launch the requested action; unauthenticated users see the existing AuthModal and continue the requested action after successful sign-in.

No credentials or session tokens are transferred. Only non-sensitive intent is passed. The return origin is fixed to Pages; arbitrary return URLs are rejected.

## Shared source of truth

The assistant catalogue and agreed home elements must use one maintained source. P01 must identify the authoritative registry/config, public data contract, reusable components and reproducible build/data path between repositories. If only catalogue data is shared but layout code is not, record that limitation explicitly. Do not claim that all React app layout changes propagate to Pages until a proof demonstrates it.

The selected solution must be maintainable and must not require an unapproved long-lived secret or manual duplicate editing. P01 should produce a test build or documented proof and an architecture decision record.

## Implementation state at 2026-12-15

- Pages index and 404 now use Pages-local public content and do not perform a passive application redirect.
- Pages reads settings/assistants_config live from Firestore and uses GAS getAssistants only as an unavailable-catalogue fallback.
- Pages Admin writes appLaunch.destination inside settings/app_links while preserving merge-based existing fields.
- The app consumes a versioned cbc_entry/cbc_intent/cbc_assistant/cbc_action/cbc_state URL contract and has an origin-local auth-observer state check.
- The app-host manifest link and install/modal affordance were removed locally.
- Pages Asset Links source records the verified com.cbcaiug.app certificate; no APK was rebuilt or published.

## Security boundaries

- The Pages repository contains public UI, configuration and assets only.
- Cloning the Pages repository does not clone the runtime backend, Admin write privileges, user sessions, private data or signing keys. A clone may still render public content and route to the official configured destination.
- Firestore read permission does not imply write permission. Admin writes remain authenticated and rule-checked.
- The application destination must be HTTPS and implement the entry protocol; arbitrary open redirects are forbidden.
- Never expose Firebase ID/refresh tokens, passwords, service-account credentials, APK keystores or other secrets in source, URLs, public config or release assets.
- APK signing materials remain outside GitHub.

## Build and testing environment

- Project records: docs/
- Test catalogue: docs/testing/test-plan.md
- Append-only test executions: docs/testing/test-log.md
- Human test queue: docs/testing/user-tests.md
- Evidence, when required: docs/testing/evidence/
- Expected test types: static link/config checks, shared-source build proof, Firestore rules tests, browser end-to-end tests, mobile shortcut acceptance, APK signature verification, Digital Asset Links and real-device TWA install/upgrade checks.

[UNVERIFIED until P01] Nested/local instruction files, GitHub Actions workflow names and permissions, current service worker implementation, Android build-tool versions, test device/browser versions, APK package/signing details, exact settings/app_links schema and live rules, full repository tree.
