# Agent Factory: current status and next steps

## Latest checkpoint, 23 September 2026

Cloudflare CLI authentication and hosted Node/Python execution are verified. The reviewed runtime is deployed, but its npm registry request times out, blocking Codex installation and hosted sign-in. The two bounded installation repair cycles are used. A decision on one further networking repair cycle is pending. The React MVP has not been generated or deployed. See the [complete resumable checkpoint](HOSTED_MVP_CHECKPOINT_2026-09-23.md).

## Active user-authorized build, 22 September 2026

The user resumed work and approved [the Jev decision layer and hosted MVP](JEV_HOSTED_MVP_2026-09-22.md). The coordinating task accepted sole integration ownership after Master chat's checkpoint. The first factory job must build, test, independently review and deploy a Hello World React app to Cloudflare through Wrangler. It displays both Codex account limits and factory GPT/Jev token usage with five-minute refreshes. Hosted execution while the Mac is off is required. Existing local results alone cannot satisfy this boundary.

Taxonomy plus approved skill selection, memory retrieval, failure triage and configurable GPT model/effort routing are in scope now. Brief readiness and evidence screening are recorded as future state. Jev access is verified. Wrangler authentication is pending user completion; hosted secret inventory, hosted execution provisioning and supported Codex cloud telemetry remain unverified. The detailed dated status below remains historical evidence.

Update after user login: Wrangler authentication and the [secret inventory](../evidence/2026-09-23/cloudflare-secret-inventory.json) now passed. Only FACTORY_ADMIN_TOKEN is bound as a Worker secret. The default Secrets Store has a Cloudflare API credential, with no OpenAI or TypeSafe key by metadata. The Codex app-server account/rateLimits/read method and managed device-code login are documented and present in the installed CLI schema. A newly authenticated hosted runtime is a candidate for unattended telemetry and GPT execution; that hosted path remains unproven. No credential rotation occurred.

Updated 17 September 2026. Read this first for decisions and next work. Original context, imported conversations and evidence remain preserved.

## The current position

We have a reviewed local coding runner, a deployed task-taxonomy layer, and a new offline task-preparation command. We do not yet have an unattended hosted factory that takes an ordinary request, builds a product and delivers it while the laptop is off.

The next useful milestone is one safely coordinated coding job with durable ownership and recovery. More model choices, larger agent teams and automated learning are later work.

## What is actually complete

| Capability | Latest supported status | Evidence |
|---|---|---|
| Local coding execution | Isolated checkout, actual patch checks, fixed tests and separate reviewer demonstrated with a real Codex CLI task. | [11 September completion](NIGHTSHIFT_COMPLETION_2026-09-11.md) |
| Failure and recovery | 15 local runner recovery tests passed on 11 September. Not rerun during this document review. | Same completion record |
| Taxonomy lifecycle | Versioned labels retained through validation, storage, attempts, routing context, repair tasks and retrieval. Deployed on 11 September. | [Release receipt](RELEASE_2026-09-11.md) |
| Honest completion status | Failed tasks make the overall run fail. Historical rows were not rewritten. | Release and earlier fix evidence |
| Offline task preparation | Explicit scope, exclusions and acceptance text become validated single-task JSON using the shared server validator. | [17 September milestone](BUILD_2026-09-17.md) |
| Current local checks | 133 application tests, typecheck, lint and Worker dry-run build passed on 17 September. Independent reviewer approved matching source hashes. | [Review and evidence](../evidence/2026-09-17/request-preparation/review.md) |
| Intended architecture | User-approved diagram saved and committed as `acb9641`. It describes the target, not deployment completeness. | [Diagram](INTENDED_ARCHITECTURE.md) |

The preparation command does not decompose goals, submit a job or produce a trusted runner assignment. The local runner is not connected to hosted leases. A hosted model response is not a tested code change.

## Local source versus deployed source

| Location | Identity and boundary |
|---|---|
| Implementation checkout | `/Users/neelwork/Documents/Codex/agent-factory-implementation` |
| Current local HEAD | `3642016`, checked again for this document; working tree clean |
| Latest local feature | Offline preparation; committed but not pushed or deployed |
| Last evidenced hosted code | `9fa67bb`, published 11 September |
| Last evidenced Worker version | `c8c30e62-c66e-476f-9185-582223d92b99` |
| Hosted database | Taxonomy migration verified at release; existing task rows preserved |

This is a reconciliation of dated evidence with a fresh local Git check. It is not a new live Cloudflare audit. Do not deploy an older checkout or rebuild the already completed local runner from a stale recap.

## What remains unresolved

| Gap | Meaning for the next milestone |
|---|---|
| Authenticated hosted smoke | Fresh GET probes on 17 September returned health 200 and task access without a key 401. The old execution-path block is no longer reproduced. Authenticated verification is still blocked because this task has no available admin key. |
| Hosted execution bridge | No proven claim, heartbeat, stale-result rejection or safe return of a local coding result to the controller. |
| Control safeguards | Earlier audit found ineffective stop controls, missing retry ceilings and review-chain limits. No later evidence closes these findings. |
| Execution host | User said they have no always-on hardware. Cloudflare Containers and other compute were discussed, not provisioned or selected. |
| Provider and usage controls | The local CLI worked. Hosted provider compatibility, credentials and enforceable spending checkpoints remain unproven. |
| Delivery and learning | Hosted reporting, memory retrieval, grounded claims and evaluated skill promotion remain incomplete or unproven. |

The [ground-truth catalog](GROUND_TRUTH_CATALOG.md) retains the wider findings, including grounding and readout defects. A passing release or unrelated Mint City test does not close them.

## What to do next, in order

| Step | Deliverable | Completion boundary |
|---|---|---|
| 1. Close the release-verification gap | Run the existing GET-only smoke check from an allowed environment using the existing credential securely. | Six expected results saved; no job submission. See [required action](HOSTED_SMOKE_ACTION_2026-09-11.md). |
| 2. Build one controlled execution bridge | Specify and implement one-task assignment, ownership token, heartbeat, durable receipt and recovery, initially with local or mock transport. | Duplicate delivery, lost owner, stale completion, stop request and bounded retry tests pass; independent review approves. |
| 3. Choose and validate a hosted runner | Compare the existing runner's runtime needs against an available host and provider path. | Confirm access, persistence and usage checkpoints; obtain hosting and spending approval before provisioning. |
| 4. Prove one hosted task | Use one explicitly authorized repository task with fixed acceptance checks. | Survive a restart, preserve evidence, pass independent review and report the real result. Publish only within project authorization. |

Step 2 can progress offline while step 1 is pending. No need to wait for hardware to design and test recovery. A paid host is not required for that offline milestone. Goal decomposition, automatic model optimization and skill promotion should follow this proof rather than expand the first bridge task.

The proposed bridge is next work, not work already completed or a new provisioning authorization. Keep one integration owner and an independent reviewer.

## How the sessions fit together

| Source | Retain for current decisions |
|---|---|
| This task: Master chat (formerly Continue taxonomy runner work) | Current local runner, taxonomy release, preparation command, approved diagram and their evidence. |
| Cloudflare architect | Original audit and intended design; later discussion records the need for execution while the laptop is off. Its 17 September recap used older project context. |
| Cloudflare MVP — independent UAT | Separate Mint City mock-product UI checks. Some payment and navigation checks were blocked or untested. |
| Cloudflare code review | Scoped Mint City reviews, including later fixes. Review approval does not prove full live acceptance. |
| Cloudflare Worker maintenance | Separate Mint City backend work and release records. These are not Agent Factory release identities. |

The architect recap saying the local runner was unbuilt is superseded by our 11 September evidence. The statement that preparation was unbuilt is superseded only for the scoped offline command delivered on 17 September. Automatic planning and submission remain absent.

All four Cloudflare tasks were imported as reference: 133 turns and 492 messages, with documented omissions and hashes. They were not restarted. See the [archive index](CLOUDFLARE_SESSIONS_2026-09-17.md) when deeper history is needed.

The Shopify microservices discussion in this same voice session created a separate folder and working context. No service design or Shopify access was authorized. It is not an Agent Factory implementation milestone or a separate running task.

## Working rules for continuation

- Preserve the archived source material.
- Update this document when a milestone changes status.
- Link evidence instead of appending raw transcripts here.
- Distinguish local tests from hosted execution.
- Keep project authorization separate from taxonomy.
- Retain account restrictions and skill audit holds.

The resumed session's weekly usage baseline is 41%, with 49% observed at the start of this synthesis. Shared usage may include other tasks; task-token totals are unavailable. Warn above 51% and pause at 61%, preserving accumulated usage across successors. Reset recorded as 22 September 2026, 02:07:19 UTC. Keep the two-cycle repair/review limit. No unattended worker or monitor was started for this synthesis.

## Fresh access check, 17 September 2026

At 21:21 UTC, the current execution path reached the Worker: `/health` returned 200 and `/tasks` without authentication returned 401 with the expected unauthorized response. This supersedes the previous execution-path reachability blocker for this tested path. The actual secret key is absent from this task environment, so the authenticated smoke script stopped before sending an authenticated request. [Current receipt](../evidence/2026-09-17/hosted-access/result.json). No job, login or credential change occurred.

The remaining action is to supply the existing key to the test process through an authorized secure mechanism, or run the documented GET-only smoke check in an environment where it is already available. Never paste the secret in chat. Phone push remains unavailable/unverified.

## Temporary usage instruction, 17 September 2026

The user explicitly waived self-imposed usage limits for today during this session. Apply this to this task through 17 September in America/New_York, then restore the standing thresholds. Continue recording usage and preserve the original 41% baseline and accumulated consumption. This does not authorize bypassing provider-enforced limits, purchases or credit redemption. Review, repair-cycle, context and access boundaries remain in effect. Latest observed shared usage: 50%.

## Secret storage checked, 17 September 2026

Cloudflare's API successfully listed `FACTORY_ADMIN_TOKEN` as a `secret_text` binding on `agent-factory`. The key is configured on the Worker. The inspected API contract explicitly omits secret values from reads; the text field is write-only. The client-side key remains unavailable. No secret was retrieved, replaced or rotated. [Metadata receipt](../evidence/2026-09-17/hosted-access/secret-metadata.json).

## Pick up here: paused by user, 17 September 2026

| Item | Where we stopped |
|---|---|
| Working pieces | Local coding runner, task taxonomy and offline task preparation are built. |
| Worker access | Health returned 200; requests without a key returned 401. |
| Secret storage | Cloudflare confirms `FACTORY_ADMIN_TOKEN` exists. Its saved value is not readable through the API. |
| Current blocker | The test process has no key; the user does not know where the original copy is. |
| Next action | Check which clients use the key, then prepare a secure replacement and storage plan. |
| Approval boundary | Replacing the key was discussed, not authorized or performed. |
| After replacement | Run the existing authenticated GET-only checks and save results. |
| Following milestone | Connect one coding task to the runner with safe recovery and independent review. |
| Work state | Paused at the user's request. No further checks, rotation or build work queued. |

Resume from the key-consumer check. Do not repeat basic health checks as a substitute for the missing authenticated test. Preserve the original evidence and keep secrets out of chat and committed files. The usage-threshold waiver was for 17 September only; do not carry it forward as a permanent waiver.
