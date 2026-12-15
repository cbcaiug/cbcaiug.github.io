# P01 Architecture Decision — GitHub Pages Front Door

- Status: Recorded for implementation, with final human acceptance deferred to P08.
- Pages branch: feature/front-door-routing-build-continuity
- Pages evidence SHA: 8022a036f1f621918defdd1167524a021f7b687f
- App evidence SHA: 0d418c06e0a6e9d45c2f3485fcd8874e03986cb2
- Date: 2026-12-15

## Decision summary

The GitHub Pages repository remains the permanent public entry point and owns the public homepage, PWA shortcut affordance, public documentation, Admin destination control and Android download link.

The companion React application remains the authenticated runtime. It is changed only to consume versioned entry intents, perform a destination-origin auth-state check and remove the app-host install affordance.

## Shared catalogue decision

The public catalogue is retrieved live from Firestore `settings/assistants_config`.

- Pages parses the Firestore REST nested `mapValue` and `arrayValue` representation.
- Page cards use the configured key as the underlying assistant name and use displayName, description, icon, categories, status and displayOrder as public presentation fields.
- GAS `?action=getAssistants` is only an available-name fallback.
- No old static assistant JSON or hand-maintained public catalogue is authoritative.
- A bounded last-known-good cache is used for temporary offline continuity and is identified as cached in the UI.
- The app's existing `ASSISTANT_MAPPINGS`, GAS assistant fetch and Firestore assistant configuration remain execution/prompt/permission registries.

This strategy has no shared-secret dependency and keeps the main app Admin as the assistant catalogue authority. Layout code is not shared: Pages owns its vanilla HTML/CSS/JS presentation, and React owns the app presentation. Assistant configuration changes propagate to Pages through Firestore; visual layout changes do not automatically propagate.

### Alternative considered: shared React components

A shared npm package or cross-repository React component build was rejected for P01 implementation because:

- The Pages repository is a static, zero-build site.
- It would introduce a build/release dependency and generated bundle synchronization.
- It would require a reproducible package workflow, versioning and likely cross-repository credentials.
- It does not improve public catalogue safety or reduce the app execution coupling.

### Alternative considered: duplicate hand-maintained lists

A duplicated JSON or hard-coded app/Pages catalogue is rejected because it creates drift and cannot establish one maintained source.

### Alternative considered: Firestore as the public catalogue source

Firestore `settings/assistants_config` already contains runtime configuration, but using it directly as the public catalogue would couple public presentation to authenticated/runtime configuration and risk broad read requirements. It remains an execution/configuration source, not the public catalogue source.

## Application destination decision

Use `settings/app_links.appLaunch.destination` within the existing settings/app_links document. Preserve all existing fields, projects, contacts, links and announcement data. Public reads remain public only for the existing app-links document; writes remain Admin-only according to source rules.

If no valid destination is available, the Pages front door remains usable and shows a clear unavailable state. It does not use an implicit Firebase fallback for routing.

Validation requires an HTTPS URL and an allowlisted CBC application endpoint contract. Arbitrary origins and unsupported schemes are rejected. The initial value is `https://cbcaiug.web.app/` once the setting is created or approved.

## Routing and intent contract

Use a versioned allowlist:

- `cbc_intent=login`
- `cbc_intent=signup`
- `cbc_intent=assistant`
- `cbc_assistant=<stable catalogue ID>`
- `cbc_action=<allowlisted action>`
- `cbc_entry=passive|explicit`
- `cbc_state=<one-time state marker>`

Sensitive credentials, Firebase tokens and session identifiers are not placed in URLs. The fixed Pages return origin is `https://cbcaiug.github.io/`. Arbitrary `return_to` values are ignored.

Explicit actions navigate in the same tab. The app waits for Firebase auth initialization and:

- Launches the explicit action for an authenticated user.
- Opens the existing AuthModal for an unauthenticated user and replays the action after sign-in.
- Quietly returns to Pages for an unauthenticated passive entry.
- Continues without AuthModal for an authenticated passive entry.

Firebase local sessions remain origin-bound. A destination-origin change may require one sign-in on the new origin.

## PWA decision

Pages preserves its existing manifest and `/index.html` shortcut behaviour. The app-host install button, InstallModal, and `beforeinstallprompt` listener are removed. Browser caching and offline behaviour are preserved unless P05 evidence identifies installability as independently required.

## Android decision

The final TWA starts at `https://cbcaiug.github.io/`. The existing APK is not a source project and no Android build source or original keystore was found in the two repositories.

The verified package and signer are:

- Package: `com.cbcaiug.app`
- SHA-256: `30:0C:A2:2B:42:68:B4:FE:71:AB:E6:A7:61:BD:A1:67:C3:17:05:AA:E0:5B:D8:1C:5E:91:7A:70:15:63:DF:D7`
- Current APK SHA-256: `b3eb615c4cd4b9c51d048d239d890973de644d9a47cc2675ee49e98ba68ff621`
- Existing Asset Links package/signature match.

A rebuild and signing operation is BLOCKED until the actual TWA source, build tooling and original keystore are located. The existing keystore is not to be inferred or replaced. Any APK publication requires separate approval.

## Risks

- Cross-origin catalogue fetch availability and cache invalidation.
- Intent replay, redirect loops and stale state markers.
- Firebase origin-bound sessions.
- Public app-links schema changes overwriting existing fields.
- App-host PWA cache behavior.
- APK signing and trusted-origin mismatch.
- APK build-source absence.

## P01 implementation scope

Create the public catalogue JSON and reversible front-end/runtime support. Use test fixtures and mocks for auth and destination behavior. Do not write production Firestore documents/rules, deploy services, commit, push or publish an APK.
