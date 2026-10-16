# Current status and next steps

Updated 16 October 2026 after the user confirmed the [OpenAI API pivot](API_PIVOT_2026-10-16.md). Current GitHub identity and the local dashboard commit were checked. Application test and cloud results below retain their original dates; they were not rerun for this update.

## Usable result

The local factory can prepare a scoped request, use Jev for constrained suggestions, execute a coding task through Codex, run fixed checks and obtain separate review. The original Cloudflare controller and taxonomy layer were released. A separate Cloudflare runtime was later deployed and ran fixed Node/Python checks. **The cloud factory has not built and delivered the requested React usage dashboard while the Mac is off.** The separate dashboard frontend is now independently approved locally. The active factory execution path uses the OpenAI API; hosted Codex installation and login are no longer prerequisites.

| Capability | Supported status | Evidence |
| --- | --- | --- |
| Correct run failure status | Released; historical rows unchanged | [Failure-status record](project-context/evidence/2026-09-11/agent-factory-failure-status-verification.md) |
| Local coding and review | Real isolated coding/check/review cycle demonstrated | [Runner completion](project-context/docs/NIGHTSHIFT_COMPLETION_2026-09-11.md) |
| Taxonomy lifecycle | 48 categories; validation, persistence, attempts, repairs and retrieval released | [Release](RELEASE_2026-09-11.md) |
| Offline preparation | Reviewed commit `3642016`; scoped text to validated JSON | [Preparation milestone](project-context/docs/BUILD_2026-09-17.md) |
| Jev access | One bounded live connection test passed September 23 UTC | [Sanitized receipt](project-context/evidence/2026-09-23/typesafe-connection-014108.json) |
| Jev/common layer | Reviewed commit `2163bfb`; eligible skills/memory, routes, usage and bounded recovery | [Independent review](project-context/evidence/2026-09-23/jev-common-layer-review.md) |
| Real Jev-to-GPT diagnostic | Actual token-formatter patch passed checks and separate review | [Checkpoint](project-context/evidence/2026-09-23/implementation-handoff/IMPLEMENTATION_CHECKPOINT.json) |
| Hosted setup runtime | Reviewed source `09b2250`; separate Worker and one basic container configured | [Deployment receipt](project-context/evidence/2026-09-23/hosted-runtime-deployment.json) |
| Hosted execution | Node/Python passed; Codex check failed | [Parsed checks](project-context/evidence/2026-09-23/checks-20260923-02.json) |
| Historical Codex package installation | Timed-out registry probe; superseded execution path | [Failure receipt](project-context/evidence/2026-09-23/bootstrap-20260923-03.json) |
| Historical Codex authentication | Offline implementation; real sign-in/restart unverified and no longer required for API jobs | [Runtime guide](../hosted-runtime/README.md) |
| Hosted coding engine | Frozen candidate; 12 fake-port tests recorded; review and adapters pending | [Preservation branch](https://github.com/ndthapar/agent-factory/tree/codex/preserved-implementation-2026-10-07/candidates/hosted-coding-job) |
| Separate React dashboard | Local frontend `45b551b` approved; 54 tests, build and native browser QA passed; original fixture preserved | [Dashboard checkpoint](API_PIVOT_2026-10-16.md#dashboard-checkpoint) |
| Protected live telemetry | Pending; 300-second browser polling demonstrated with synthetic local data | [MVP contract](project-context/docs/JEV_HOSTED_MVP_2026-09-22.md) |
| Goal decomposition and automatic learning | Future work; no proven full loop | [Open findings](OPEN_FINDINGS.md) |

## GitHub versus local and hosted state

At the start of this handoff, private GitHub `ndthapar/agent-factory` had default branch `main` at `6fd3dc4e73c978c1cec22e35aa065bdf39b04369`, no listed pull requests, and successful CI for that commit. Local branch `codex/report-task-failures` was at `09b22505bcb1915ee67bb383db4c6aead44e585b`, three commits ahead. Untracked template and runtime evidence files were also present.

The preservation branch retains that later source history and the untracked acceptance inputs. Current documentation on `main` describes both states without merging the later application code into the controller baseline. A branch push and documentation update do not establish a new Cloudflare deployment. Original local checkouts and unrelated changes are preserved.

| Runtime | Last evidenced version | Scope |
| --- | --- | --- |
| `agent-factory` | `c8c30e62-c66e-476f-9185-582223d92b99` | September 11 controller/taxonomy release |
| `agent-factory-hosted-runtime` | `ada67add-1b4c-44d7-a4a7-42f531466de9` | September 23 bootstrap and authentication setup |
| `agent-factory-runtime-ops` | Workflow operation receipts have their own version IDs | Fixed setup operations only |

Do not substitute a Workflow version ID or its `complete` status for application success. The failed bootstrap Workflow completed while `output.status` was 502 and `output.data.registry` was `registry_timeout`.

## Verification dates and limits

| Date | Recorded checks | Limit |
| --- | --- | --- |
| September 11 | 109 application tests; 15 runner recovery tests; CI and exact deployed bundle match | No new end-to-end product run |
| September 17 | 133 application tests; typecheck, lint, dry run; independent review | Offline preparation only |
| September 23 | 163 application tests; 17 runner tests; typecheck and lint | Local common layer and diagnostic |
| September 23 | Hosted runtime grew to 22 component tests; independent reviews and dry runs | Mock/component tests, not local workerd proof or live sign-in |
| September 23 | Hosted Node/Python successful; registry probe timed out | Root cause unknown; no installed hosted Codex |
| October 7 | Git identities, document/evidence integrity, secret screening, links and independent documentation review | Documentation and preservation, not fresh runtime validation |

The September 24 rule now requires compatible pinned Miniflare/workerd checks with mocked or disabled outbound services before future Worker deployments. The earlier component tests and dry runs do not retroactively satisfy that requirement.

## Current blockers and next milestone

The [API decision](API_PIVOT_2026-10-16.md) supersedes the earlier CLI bootstrap/authentication sequence. No further Codex installation repair is required to begin this path.

| Order | Action | Completion evidence |
| --- | --- | --- |
| 1 | Securely resolve the user-reported API secret and binding | Correct store/account/name, server-side access; no values exposed |
| 2 | Verify one bounded API request | Sanitized success/failure and reported usage |
| 3 | Adapt one scoped coding job to the API | Actual source artifact and durable attempt evidence |
| 4 | Run fixed checks in an isolated environment | Real build/tests without provider credentials in generated code |
| 5 | Independently review the exact candidate | Review tied to source hashes and checks |
| 6 | Connect protected factory usage to the dashboard | Honest GPT/Jev usage, timestamps and unknown/error states |
| 7 | Publish reviewed work within release scope | Verified URL and observed live refresh |

The user reports $50 in API testing credits and an OpenAI key in a secret store. Balance, binding and successful API access remain unverified. Codex subscription limits are a separate integration and must not block this milestone. Application dependency access remains to be tested. The approved dashboard source is local only; no dashboard PR or deployment exists.

The original controller also still lacks a usable client copy of `FACTORY_ADMIN_TOKEN` for authenticated smoke. Remote metadata confirmed the binding, not a readable value. Inspect consumers and arrange secure recovery or approved rotation; do not rotate merely because the value is missing.

Public HTTP results varied by execution path and date: September 11 returned Cloudflare 1010, September 17 health returned 200 and unauthenticated tasks returned 401, and September 23 hosted runtime public HTTP again returned 1010 while Wrangler control-plane operations worked. None proves authenticated current application health. SSH returned WebSocket 400 twice; another identical retry requires new evidence.

## Historical pauses and usage

The superseded CLI repair remains paused after two installation repair cycles; it is not the next step for the API path. Its original baseline was 14%, last observation 31%, with pause at 34% and reset September 29 at 16:20:09 UTC. Preserve the 17-point shared delta as historical consumption. The old weekly window has expired; no later pause waiver or repair authorization was found. A reset does not authorize automatic resumption.

This separate documentation task began at 2% weekly usage on October 7, resetting October 14 at 16:23:43 UTC. Warn above 12% and pause at 22%; task-attributed tokens are unavailable. Shared activity includes other chats. No unattended runtime repair, provider call, deployment, credential rotation or email is part of this handoff.
