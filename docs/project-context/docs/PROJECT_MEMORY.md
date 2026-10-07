# Agent Factory project memory

Latest boundary, 23 September 2026: [hosted MVP checkpoint](HOSTED_MVP_CHECKPOINT_2026-09-23.md). The reviewed runtime is deployed and hosted Node/Python checks pass. Its npm registry request times out before Codex installation. Two installation repair cycles are used; further networking repair awaits the user's decision. The actual React MVP and hosted Codex sign-in remain incomplete. Original usage baseline 14%, latest 31%, pause 34%; preserve shared accounting.

Active work, 22 September 2026: [Jev and the hosted Agent Factory MVP](JEV_HOSTED_MVP_2026-09-22.md). The user resumed implementation and selected a hosted Hello World React usage dashboard as the end-to-end test case. After Master chat's 23 September checkpoint, the coordinating task accepted sole implementation and saved-context ownership. Master chat is frozen. Earlier pause records below are historical for this newly authorized scope.

Wrangler authentication was subsequently completed and verified. A [read-only secret inventory](../evidence/2026-09-23/cloudflare-secret-inventory.json) found FACTORY_ADMIN_TOKEN on the agent-factory Worker and a Cloudflare API credential in the account's default Secrets Store. Neither checked remote location contains an OpenAI or TypeSafe key by metadata; Jev's tested key remains in the private local file below. No secret values were retrieved and no keys were rotated. The documented Codex app-server usage method and fresh device-code login provide a candidate supported hosted telemetry path; cloud execution and persistence still require verification.

Local milestone, 23 September 2026 UTC: implementation commit `2163bfb` adds the reviewed Jev preparation layer, scoped skill and memory eligibility, configurable GPT routing, attempt usage records and bounded local recovery. The [second independent review](../evidence/2026-09-23/jev-common-layer-review.md) verified four repairs, 30 targeted tests, 17 runner recovery tests and typecheck. A real Jev-to-GPT local diagnostic passed fixed checks and separate review. Approval covers the common layer and local bridge only. Hosted runtime authentication, the factory-generated React dashboard and deployment remain in progress. No hosted MVP completion is implied.

Start here: [Current status and next steps](CURRENT_STATUS_AND_NEXT_STEPS.md). This reconciles the existing Agent Factory task and imported Cloudflare sessions. Detailed history below is preserved.

## Context consolidation, 11 September 2026

The user requested that the findings, Markdown files and useful information from **Cloudflare architect** be cataloged into the saved Agent Factory project. The spoken name was transcribed as Asian Factory; the available matching project is **agent factory** at `/Users/neelwork/Documents/ChatGPT/agent factory`.

The destination was an empty local Git repository with no commits on its unborn master branch. The architect had already assembled a separate context folder at `/Users/neelwork/Documents/Codex/agent-factory`. This consolidation copied that context and selected related release records here, preserving original sources and file hashes. It created no worktree, commit, remote, deployment, new task or hosted job.

Read [the catalog](CLOUDFLARE_ARCHITECT_CATALOG.md), [ground-truth findings](GROUND_TRUTH_CATALOG.md) and [preserved architect handoff](ARCHITECT_HANDOFF_2026-09-11.md). Location statements in the preserved handoff and earlier README refer to the former context folder. This file identifies the current saved project. The implementation checkout remains separate.

## Latest recorded state

The factory accepts prepared jobs, calls models and stores text results. Cloudflare Worker, D1, R2, Workflows, Durable Objects, Workers AI, Browser Rendering, Analytics Engine and a scheduled trigger were inventoried in the architect's dated audit. A binding or stored row does not establish that a full feature works.

The later completion-status fix was reviewed, tested and deployed according to the preserved release evidence. It marks a fully terminal run failed when any task failed, and done only when every task succeeded. Empty runs, unfinished tasks and unknown states remain open. The receipt identifies commit `6f7a4f5ac048f3c9d862f7cc89a2f466fcdf1c80`, successful CI, 72 passing tests including 11 new regression tests, and an exact deployed-bundle hash match. These are the architect's recorded results, not tests rerun during this import.

No fresh end-to-end job followed that release in the handoff. Historical run rows were not corrected. The fix supersedes the pre-fix completion behavior and deployment identity only. The broader factory is not demonstrated to build and deliver a software product autonomously.

## Remaining findings and intended work

- Automatic goal decomposition and a validated chat-to-job handoff are missing. The user requirement for request preparation is documented in ARCHITECTURE.md.
- The hosted model-call controller lacks a coding execution loop, repository editing, sandbox build/test runner and product PR pipeline.
- The audit reproduced unsupported source-grounding and contradictory-claim confirmation. Kill-switch enforcement, retry ceilings, repair-chain limits and stale readout schema remain unresolved in the recorded evidence.
- Stored memory, anti-patterns and skills are not fully retrieved or evaluated by the runner. Seven skills had zero use/win/fail counters; no working promotion pipeline was demonstrated.
- Independent review execution, external-provider credential setup, successful result delivery and a complete build/review/recovery cycle remain unproven.

Suggested next work remains a proposal: repair trust/control defects, validate one authorized provider path, implement one scoped coding workflow, prove review and delivery, then evaluate memory and skill reuse. This import authorizes none of those live changes. Container sizing and pricing in the old handoff are illustrative historical estimates that require fresh verification before a purchase decision.

## Evidence and retrieval limits

The Codex task list confirmed Cloudflare architect and its source directory. Task-reading calls returned turn metadata but empty message-item arrays, even with outputs enabled. This is a catalog of durable files and the existing written handoff, not a complete transcript export. No missing conversation content is invented.

All copied files are recorded in sources/CONTEXT_IMPORT_MANIFEST.json. All Markdown files found in the architect workspace and prior context folder are indexed in sources/MARKDOWN_INVENTORY.json. Unrelated Mint City artwork and animation documents are indexed at source; the relevant mock-runtime architecture and release/UAT case are retained as a separate reference. Mint City acceptance does not prove Agent Factory acceptance.

No Shopify, email account, Cloudflare service or model endpoint was accessed during consolidation. No historical script or skill was executed. The old source locations remain unchanged. Current global instructions override archived policies, including obsolete usage/runtime stop rules. Preserve all account restrictions, review gates and frozen baselines.

## Intended task taxonomy, 11 September 2026

The user approved adding task taxonomy placement to the intended architecture. See [task taxonomy for preparation, routing and evaluation](ARCHITECTURE.md#planned-improvement-task-taxonomy-for-preparation-routing-and-evaluation). Keep the sourced, versioned taxonomy in the shared reference library; attach one or more labels after task planning and before model selection; retain labels with tests and review outcomes to support later retrieval and evidence-based assignments.

SWE-QA-Pro's 48 topic subclasses are the initial reference, not a difficulty scale or proof of implementation ability. The technical lead can assign labels without a separate agent. Complexity, risk, permissions and tool requirements remain separate. The [actual taxonomy reference](TASK_TAXONOMY_REFERENCE.md) is now imported into this saved project: 48 category definitions in 10 groups, 12 question intentions, source attribution and version, original table extracts with hashes, plus JSON and CSV. Request/schema changes, routing integration and evaluation feedback are still planned. This update changed local documentation only and did not synchronize D1 or any hosted project context.

## Nightshift implementation handoff, 2026-09-11_041715

The user requested a uniquely named continuation document with all preflight checks first and copyable launch instructions. See [NIGHTSHIFT_RUNNER_TAXONOMY_HANDOFF_2026-09-11_041715.md](NIGHTSHIFT_RUNNER_TAXONOMY_HANDOFF_2026-09-11_041715.md). It covers a local single-task Codex CLI runner, delivery of taxonomy validation through that runner, and the remaining full taxonomy lifecycle integration. The real CLI authorization test passed; isolated checkout creation passed, but its tests, actual independent review and runner recovery checks remain pending. The handoff separates these states and preserves authorization boundaries. No implementation run or new desktop session was started by creating this document.

## Local runner and taxonomy delivered, 11 September 2026

The authorized continuation is complete locally. See [completion report](NIGHTSHIFT_COMPLETION_2026-09-11.md) for exact code, patch, receipts, invocation and limitations. Implementation remains reviewed uncommitted changes in `/Users/neelwork/Documents/Codex/agent-factory-implementation`, on `codex/report-task-failures` based on 6f7a4f5. The coordinator was the sole integration owner. No remote push, hosted migration or deployment occurred.

Fresh preflights, isolated baseline tests, a real Codex CLI worker and separate reviewer were executed. The new local runner passes 15 recovery tests and delivered taxonomy validation through a real worker/check/review cycle. The final integrated candidate passes typecheck, lint and 109 application tests, with final independent approval and source hashes. All 48 sourced categories and their definitions remain attributed and versioned. Shared validation, metadata persistence, success/failure attempt evidence, project-scoped category retrieval, separate routing dimensions and repair-task inheritance are implemented locally. Legacy task execution also rechecks current authorization.

The earlier statements that local coding/review execution and taxonomy integration were unproven are superseded only for this reviewed local scope. Hosted natural-language request preparation, coding-loop activation, lease renewal/stale-result recovery, provider compatibility and unrelated audit findings remain unproven or open. Model-call attempts explicitly report coding checks/review not run; the local coding runner has actual test/review evidence. No user action is needed for local completion. Hosted activation requires a separate authorized release. Phone push remains unavailable/unverified. No idle successor or monitor was created.

## Authorized GitHub and Cloudflare publication, 11 September 2026

The user subsequently authorized publication. Source commit 9fa67bbde16f47279aeb84d0cdf222b9ae7411ba is pushed to ndthapar/agent-factory main and deployed as Cloudflare version c8c30e62-c66e-476f-9185-582223d92b99. CI passed. The exact deployed module hash matches the built source. Migration 0001-task-taxonomy.sql is applied and recorded in the existing D1 database; existing rows and bindings are preserved. The local runner remains disconnected from hosted leases.

See [release record](RELEASE_2026-09-11.md) and [receipt](../evidence/2026-09-11/release/status.json). This supersedes the earlier local-only publication status, but not unrelated historical findings. Public HTTP verification is genuinely blocked: command-line requests return Cloudflare 1010 and the in-app browser reports ERR_BLOCKED_BY_CLIENT. Restore allowed URL access, then perform authenticated smoke verification through an authorized credential mechanism. Phone push is unavailable/unverified. No firewall or authentication restriction was bypassed.

## User-reported health reachability, 11 September 2026

The user opened the health URL in their normal browser and reported `ok: true`, `version: 0.1.0`, `tables: 20`. This is [user-reported evidence](../evidence/2026-09-11/release/user-reported-health.json), not an independently observed response or completion of authenticated smoke tests. The reachability blocker is specific to the agent execution/browser paths, not a claim that the Worker is unreachable for users.

A standard fetch through the Cloudflare connector also rejects the Worker domain under that execution path's policy. The current task has no existing admin credential in its environment or project credential files. No credentials were extracted, rotated or requested in chat, and no protections were changed. A local GET-only smoke script is independently reviewed and passes 24 offline tests. See [the command and required action](HOSTED_SMOKE_ACTION_2026-09-11.md). The minimum remaining action is: run it in the normal environment with the existing credential supplied securely, then share only the generated outcome.

## Approved intended architecture diagram, 11 September 2026

The user approved the displayed diagram and requested that it be committed to intended architecture project context. [INTENDED_ARCHITECTURE.md](INTENDED_ARCHITECTURE.md) embeds the exact approved [standalone SVG](../exports/agent-factory-intended-architecture.svg) and records its hash. Use this as the intended architecture reference. It includes planned integrations and does not establish deployment or end-to-end autonomy. The local runner remains separate from hosted orchestration.

## Offline task preparation delivered, 17 September 2026

Resumed from clean implementation `6fd3dc4`; committed the reviewed offline preparation CLI as `3642016` on `codex/report-task-failures`. [Milestone and evidence](BUILD_2026-09-17.md). The command requires explicit scope, exclusions, acceptance text and trusted operator policy; emits a versioned request using the shared Worker validator; retains supplied taxonomy or explicit unmapped status. It does not decompose goals, submit jobs, grant tool access or create runner assignments.

Fresh verification: 133 application tests including 24 actual CLI cases, typecheck, lint and Worker dry-run build. Independent reviewer reran the suite and approved matching hashes. Source is committed locally with a clean implementation checkout, not pushed or deployed. Existing unrelated context changes remain preserved.

Weekly baseline for this resumed session was 41%, latest 43%, resetting 2026-09-22 02:07:19 UTC. Shared usage delta is not task-attributed; task tokens unavailable. Warning above51%, pause61%, at most two repair-and-review cycles. No repair-and-review cycles were needed. Future continuation must preserve this accounting until reconciled rather than treat unknown prior consumption as zero.

Next boundary: authenticated hosted smoke remains pending as documented; natural-language task decomposition and reliable hosted-to-local runner integration remain unimplemented. This bounded offline milestone is complete. No unattended model worker or notification monitor was left running.

## Cloudflare conversation import, 17 September 2026

The user requested all Cloudflare sessions be pulled into this project. [Import index](CLOUDFLARE_SESSIONS_2026-09-17.md) links all four tasks in the Cloudflare sidebar section: Cloudflare architect, Cloudflare MVP — independent UAT, Cloudflare code review and Cloudflare Worker maintenance. Retrieved all returned pages and saved 133 turns containing 492 user/assistant messages as JSON and Markdown with hashes. Tool payloads, reasoning and attachments are excluded; source text limits are documented. Original tasks and working folders remain unchanged.

The architect conversation records that the user has no always-on hardware and discussed hosted containers and other compute options. These are design discussions, not provisioning. Its later recap used stale context: use our 11 September runner/taxonomy evidence and 17 September preparation milestone for current local implementation status. The other three Cloudflare tasks include separate Mint City mock-product work, not proof of Agent Factory delivery. Historical copied instructions are not active authorization.

## Access check and temporary usage waiver, 17 September 2026

Fresh current-path GET probes at 21:21 UTC returned health200 and unauthenticated tasks401 with the expected rejection. The earlier reachability blocker is cleared for this path. Authenticated verification remains blocked by the unavailable existing admin key; no authenticated request or job was submitted. See [current status](CURRENT_STATUS_AND_NEXT_STEPS.md#fresh-access-check-17-september-2026) and its receipt.

The user waived self-imposed usage limits for this task today, 17 September America/New_York. Provider limits, no-purchase rules, review and other boundaries remain. Preserve baseline41%, latest50%, and accumulated usage; restore standing thresholds after today.

## User pause and next entry point, 17 September 2026

Paused on the user's instruction. Use the final quick summary table in [current status](CURRENT_STATUS_AND_NEXT_STEPS.md#pick-up-here-paused-by-user-17-september-2026). Worker reachability and missing-key rejection passed. The secret binding exists, but its value is unavailable to the test process and the user cannot locate their copy. Next: inspect key consumers and prepare secure replacement/storage for approval. No key replacement was authorized or performed, and no background work was queued.

## TypeSafe credential storage, 22 September 2026

The user supplied a TypeSafe API key and authorized saving it for this project. Its private local location is `/Users/neelwork/Documents/ChatGPT/agent factory/.env.typesafe.local`, under the variable `TYPESAFE_API_KEY`. The file is excluded from Git and restricted to owner read/write access (mode 0600). Keep the value out of project documentation, commits, logs, messages and agent handoffs. Record only its presence and location when checking configuration.

The globally installed `typesafe-ai` skill is at `/Users/neelwork/.codex/skills/typesafe-ai/SKILL.md`. Saving this credential does not automatically load it into Codex, configure the separate implementation checkout or deploy it to a hosted service. Key validity, associated TypeSafe account and Jev model entitlement remain unverified; no authenticated request or paid inference was made. The separate factory admin-key issue above remains unresolved.

## TypeSafe connection verified, 22 September 2026

At the user's request, a bounded live check at 2026-09-23 01:41:08 UTC verified the saved credential and Jev inference access. The installed skill still matched its reviewed hash; current public API, model and Noul documentation guided the check. One authenticated `GET https://api.typesafe.ai/v1/models` returned HTTP 200 and listed `jev-latest` and `jev-preview`. One `POST https://api.typesafe.ai/v1/systemone` using harmless synthetic delivery text returned HTTP 200 from `jev-1.13.0`, with a valid Noul answer of 0.92. Reported usage was 282 input tokens and 23 output tokens; observed inference round-trip time was 0.511 seconds. No retry was needed.

The [sanitized connection receipt](../evidence/2026-09-23/typesafe-connection-014108.json) records the request, response fields and checks without the credential. This supersedes the earlier unverified key-validity and Jev-access status only. It does not identify the owning TypeSafe login or billing account, configure a persistent process, or connect the hosted factory. No project data was sent as model input. The credential stays in the private Git-ignored file described above.
