# User Tests

This file is the queue of tests that need the user or another human to inspect, operate or approve. It is not the test catalogue or run history. Test definitions are in test-plan.md and actual runs must be recorded in test-log.md. No human tests have been performed yet.

## Pending user tests

## Revised workflow: consolidated P08 acceptance

The human tester will not be asked to perform phase-by-phase acceptance during P01–P07. At the end of P07, retain these existing test IDs and perform them once as the ordered integrated P08 checklist below. Do not mark any result PASS until the human tester reports the actual result.

P08 consolidated checklist will cover:
1. Public homepage and passive visits.
2. Admin configuration and changing the app destination.
3. Sign-in, sign-out and returning-user behaviour.
4. Assistant selection, URL-intent preservation and authentication.
5. Public links and navigation.
6. Pages shortcut/PWA installation and behaviour.
7. Android APK installation, TWA launch, upgrades and routing.
8. Desktop and mobile end-to-end workflows.

### P02-T005 — Review front-door experience on desktop and phone
- Phase/task: P02 / P02-A007.
- Why human involvement is required: The user must judge the homepage design, navigation and mobile usability.
- When: Before P02 acceptance.
- Human tester: User.
- Status: PASS.
- Starting state: A P02 preview build is available over HTTPS.
- Steps:
  1. Open the preview on desktop and inspect branding, header, hero, assistant catalogue, search/categories, public links and footer.
  2. Open it on a phone and repeat key navigation and assistant selection.
  3. Check that it is the intended CBC AI Tool front door and report anything missing or confusing.
- Expected result: The public home is recognisable, readable and easy to use; public links are preserved.
- Send back: PASS or FAIL, brief notes and optional screenshots.
- Evidence: To be attached after preview.
- Actual result/date: 2026-12-15 — Human reported that the routing, theme, assistant catalogue, Projects page and Admin functionality work correctly.
- Agent follow-up: Review feedback; update tasks and test log accurately.

### P03-T003 — Confirm Admin destination change is simple
- Phase/task: P03 / P03-A002–A005.
- Why human involvement is required: The user needs to approve the Admin experience for future host changes.
- When: Before P03 acceptance.
- Human tester: User.
- Status: PASS.
- Starting state: Admin preview signed in; two safe test destinations are available.
- Steps:
  1. Open Pages Admin and find Application Destination.
  2. Change the test destination from host A to host B and save.
  3. Open the front door and click a test application action.
- Expected result: One Admin setting controls the target; no code edit or Pages redeployment is required.
- Send back: PASS or FAIL and any confusing steps.
- Evidence: To be added after preview.
- Actual result/date: 2026-12-15 — Human reported Admin functionality works correctly.
- Agent follow-up: Review result and adjust Admin UX before acceptance.

### P04-T001, P04-T003, P04-T004 — Check real auth/session and assistant behaviour
- Phase/task: P04 / P04-A008.
- Why human involvement is required: Real authentication and user's expected assistant workflow require human interaction; do not share credentials with the agent.
- When: Before P04 acceptance.
- Human tester: User.
- Status: PARTIAL_PASS — routing/assistant behaviour confirmed; passive signed-in and full sign-out/session matrix remains pending.
- Starting state: Approved test build and test destination; use normal browser profile or test account where possible.
- Steps:
  1. While signed in at the configured destination, open Pages in the same browser profile and confirm passive entry restores the app without asking for login.
  2. Use a logged-out profile, open Pages and click Sign In.
  3. Separately select an assistant while logged out, complete sign-in and check that the selected assistant opens once.
  4. Repeat the assistant selection while already signed in.
- Expected result: Passive signed-in users continue without AuthModal; explicit actions preserve intent; assistant launches exactly once; navigation stays in same tab.
- Send back: PASS/FAIL for each case and any error text/screenshots. Do not send passwords or verification codes.
- Evidence: To be added after preview.
- Actual result/date: 2026-12-15 — Human confirmed routing and assistant catalogue behavior. Remaining passive/session cases are still pending.
- Agent follow-up: Record user-reported outcome in test-log and update P04 status.

### P05-T001 and P05-T003 — Confirm the existing Pages shortcut behaviour
- Phase/task: P05 / P05-A001–A005.
- Why human involvement is required: Shortcut behaviour depends on the real phone/browser and must not be changed from the currently working experience.
- When: Before P05 acceptance.
- Human tester: User.
- Status: WAITING_FOR_USER.
- Starting state: Pages preview available over HTTPS; target Android phone/browser.
- Steps:
  1. Open the Pages front door in the phone browser.
  2. Use the shortcut/install action as it currently works.
  3. Launch the created shortcut and inspect its address/start page.
  4. Open the runtime app host separately and check that its own CBC AI install control is gone.
- Expected result: Pages retains current shortcut behaviour and starts at cbcaiug.github.io; runtime app no longer offers the install path.
- Send back: PASS/FAIL, phone/browser version and screenshot if useful.
- Evidence: To be attached after preview.
- Actual result/date: Pending.
- Agent follow-up: Record the device result and investigate any browser-specific difference.

#### P05-T-FIREFOX-001 — Firefox "Show Me How" instructions
- Status: WAITING_FOR_USER — FIX IMPLEMENTED; RETEST REQUIRED.
- Reported defect: 2026-12-15 — Clicking "Show me how" in Firefox closed the PWA modal instead of showing instructions.
- Fix: Firefox desktop and Firefox Android now distinguish their manual installation steps and keep the modal open with Back and Close actions.
- Retest: Open the PWA modal in Firefox, click Show Me How, confirm instructions remain visible, use Back and Close, and report PASS/FAIL.

### P06-T005 and P06-T006 — Approve Android APK install and routing
- Phase/task: P06 / P06-A005–A008.
- Why human involvement is required: Physical Android installation, upgrade and TWA fullscreen/trusted-origin behaviour require a real device.
- When: Before public APK release.
- Human tester: User.
- Status: WAITING_FOR_USER.
- Starting state: Candidate APK signed with verified original identity; SHA-256 checksum; test device. Do not replace the user's only existing installation.
- Steps:
  1. Download the candidate from the test GitHub Release and compare its SHA-256.
  2. Install on a test device; only test upgrade over the old version where safety is established.
  3. Launch it and confirm the opening page is cbcaiug.github.io.
  4. Use an application action and confirm it routes to the current Admin-configured destination in the same tab.
  5. Test a second approved destination and note whether fullscreen TWA presentation remains or browser UI appears.
- Expected result: APK installs/updates under original package/signing identity, starts at Pages and follows current destination; any new-origin trust limitation is understood.
- Send back: PASS/FAIL, Android version/device, install/upgrade outcome and what happened at destination change.
- Evidence: To be attached after test.
- Actual result/date: Pending.
- Agent follow-up: Review and record result; address trusted-origin needs before release.

### P07-T004 — Final desktop/phone workflow acceptance
- Phase/task: P07 / P07-A004–A008.
- Why human involvement is required: The user must confirm the actual classroom-use workflow on real devices/network conditions.
- When: Before P07/P08 acceptance.
- Human tester: User.
- Status: WAITING_FOR_USER.
- Starting state: Full preview build, test destination and candidate APK where applicable.
- Steps:
  1. Open front door on desktop and phone.
  2. Try assistant launch, support, updates, tutorials/guides and install/download controls.
  3. Test browser back/return and a slower mobile connection if available.
  4. Report any confusing, missing or broken behaviour.
- Expected result: Public entry, navigation and install/download paths are consistent and clear.
- Send back: PASS/FAIL and short notes with device/browser/network context.
- Evidence: To be added after preview.
- Actual result/date: Pending.
- Agent follow-up: Record result and update release gate.

## Completed or closed user tests
None.

## P08 — Consolidated integrated human acceptance checklist

Status: WAITING_FOR_USER. Complete all sections against one integrated candidate. Record PASS/FAIL and observations in each section.

### 1. Public homepage and passive visits
- Open `https://cbcaiug.github.io/` in a clean browser profile.
- Wait at least 10 seconds.
- Expected: the public homepage remains at the Pages URL and does not redirect while passive.
- Record: PASS/FAIL, browser/device, observed URL, screenshots.

### 2. Admin destination change
- Sign in to Pages Admin.
- Find Application Destination and change it from the test destination to a second approved test destination.
- Save and publish the existing configuration.
- Expected: the existing projects, links and announcement settings remain unchanged; the new HTTPS destination takes effect without a source edit or Pages redeploy.
- Record: PASS/FAIL, saved value and observations. Do not report credentials.

### 3. Sign-in, sign-out and returning-user behaviour
- Sign in at the configured app destination.
- Open Pages in the same browser profile and test passive entry.
- Sign out, open Pages again, and test Sign In/Create Account.
- Expected: returning signed-in users continue without a passive AuthModal; signed-out users can sign in explicitly; sign-out does not create redirect loops.
- Record: PASS/FAIL for each state and browser context.

### 4. Assistant selection and authentication intent
- In a logged-out profile, select an assistant on Pages and complete sign-in.
- Repeat with another assistant while already signed in.
- Expected: the correct assistant opens exactly once after sign-in, pending intent survives, and navigation remains in the same tab.
- Record: PASS/FAIL, assistant names and duplicate-launch observations.

### 5. Public links and navigation
- Test support, WhatsApp channel, direct WhatsApp, tutorials, samples, guides, social links, subscriptions/payments and registration.
- Expected: public links remain direct and do not invoke authentication.
- Record: PASS/FAIL and each broken or unexpected link.

### 6. Pages shortcut/PWA
- Open Pages on the target phone/browser and use the existing shortcut/install action.
- Launch the shortcut and inspect the address.
- Open the runtime app host separately.
- Expected: Pages shortcut behavior is unchanged and starts at cbcaiug.github.io; runtime app does not offer the CBC AI install control.
- Record: PASS/FAIL, phone/browser version and screenshot.

### 7. Android TWA/APK
- Human test only when a candidate APK exists and is approved for distribution testing.
- Verify SHA-256 before installation.
- Test fresh install and, if safe, upgrade over the existing package without changing the signing identity.
- Launch and confirm it starts at cbcaiug.github.io, then follow the Admin-configured destination.
- Expected: original package/signature, Pages start URL, same-tab routing and any trusted-origin limitation are understood.
- Record: PASS/FAIL, Android/device version, package/signature result and observations.

### 8. Desktop and mobile workflow
- Test representative desktop and mobile workflows with a normal and slow connection.
- Use browser back/forward, public links, assistant launch and sign-in.
- Expected: navigation is understandable, cache/failure states are usable and no old Vercel or forced redirect behavior appears.
- Record: PASS/FAIL, network/device context and any defects.

### 9. Follow-up UI and PWA refinement
- Verify that only one All filter appears and category filters show the correct cards.
- On projects.html, verify Home/Assistants/Projects/Contact/Admin navigation in the sticky header and mobile menu.
- Verify the logo spinner appears while Firestore catalogue data is loading and disappears after success or retry.
- Verify support/resource icons and dark/light contrast.
- Wait for the PWA invitation after page load, dismiss it, and verify it does not reappear within the documented re-prompt interval.
- Test in Chromium, iOS/iPadOS, Firefox and installed standalone mode where available.
- Expected: no invitation in standalone mode; Chromium native Install works when eligible; iOS/Firefox show honest manual instructions.
- Record: PASS/FAIL, browser/device and observations.
