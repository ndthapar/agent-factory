# Cloudflare mock-commerce independent UAT

**Result: PASS for the bounded API and native-browser flows tested.** No blocking defect found. Full live network tracing and physical-device verification remain untested.

Tested 2026-09-09, approximately 09:03–09:09 UTC, against https://mint-city-auth-mock.ndthapar.workers.dev/ . Own clone checked out exact source `f00a35a4011b49f63ff66749f09118a618ec1d4b` from https://github.com/ndthapar/virtual-rip-cloudflare-auth-mock-v1. Parent supplies the deployment mapping: Worker version `85cdc5ea-9af3-4897-9798-8cede4c11235`, deployment `6b7f7ec0-393c-4c79-86cc-69b824530278`, 100% at 09:01:50 UTC. UAT independently verified health and application responses, not the Cloudflare control-plane mapping.

| Area | Result and evidence |
| --- | --- |
| Account/session | PASS: synthetic signup, secure HttpOnly cookie, session/no-store, wrong-password rejection, logout, immediate old-cookie revocation, login recovery. Native UI signup/login/logout also passed. |
| Checkout/retry | PASS: four concurrent requests with one key produced one order; same key/different box returned 409. UI retry plus reload retained one order. Status `mock_paid`, local-mock transport and no-charge notices confirmed. |
| Isolation/entitlement | PASS: anonymous checkout/rip 401; fabricated checkout 404; second account saw empty lists and could not consume first account's checkout (404). |
| Fixed result/replay | PASS: four concurrent rip requests produced one result; injected client card name ignored in favor of Cloudkeeper. API login recovery/replay returned identical full saved object. UI reveal showed Cloudkeeper; replay reset the scene; account receipt after reload retained ID `f6373ea8-33f8-4bfc-9481-b6dc16374763`. |
| Errors/bounds | PASS: cross-origin 403, non-JSON 415, oversized body 413, malformed JSON 400. UI invalid-login error was readable after scrolling below form. |
| Native browser | PASS: desktop signup inspected; 390×844 responsive signup, order, error, map, rip, reveal, replay and receipt screenshots inspected. No observed overlap or clipped controls in captured states. This is responsive emulation, not WebKit/iPhone or physical-device testing. |
| Network boundary | PARTIAL: live CSP restricts connect-src to self; inspected Worker source unconditionally replaces global fetch and auth disables telemetry; commerce client uses relative fetch paths. Health declares outbound disabled. No live network trace or account-wide egress verification performed; no claim of independently proven zero outbound traffic. |

API evidence: `live-api-results.json`, 27/27 assertions. Script: `live-api-uat.py` (creates two synthetic accounts and mock records when rerun; no real payments). Uses named `MintCity-UAT/1.0` user-agent. Initial default Python client failed health; curl and the named client returned 200. That initial response was not captured in detail, so its cause remains undiagnosed and is not classified as an application defect.

Screenshots: signup-desktop.png; signup-mobile.png; order-mobile.png; login-error-mobile.png; map-mobile.png; rip-mobile.png; reveal-mobile.png; replay-mobile.png; receipt-mobile.png. Browser console evidence: browser-console.json. Only two THREE.Clock deprecation warnings were returned; no error-level entries. No Playwright, video, or trace used.

Scope limits: one Skybound UI journey; no all-catalog sweep, physical iPhone/Safari, forced WebGL failure, deliberate browser network interruption, prolonged load test, or full security audit. Lost-response recovery was represented by API retry and persisted reads, not injected transport failure. Three synthetic accounts remain in the mock database (two API, one UI); test sessions signed out. No application/deployment changes or deletion performed.

Master Rules preserved: no Shopify access; no access to ndthapar@gmail.com; no real purchase/payment. Milestone email NOT SENT by UAT; parent owns authorized separate-sender delivery and deduplication. https://project-gkl68.vercel.app/ is the unchanged frozen Vercel baseline and contains no new Cloudflare work.

Shared run baseline 51%, final observed 53%; stop at 70% total consumed or 09:48:38 UTC. Astra Medium requirement active. Exact context telemetry unavailable. Live acceptance supersedes the pending rows in the preparation matrix only to the extent explicitly tested above.
