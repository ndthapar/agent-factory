# Jev and the hosted Agent Factory MVP

User-approved direction recorded 22 September 2026, America/New_York. This document extends the future-state architecture and defines the current implementation boundary. Features below are requirements, not claims of completed deployment.

## Requested outcome

Agent Factory must complete a real coding job in Cloudflare while the user's Mac is off. The first acceptance job is to build and deploy a simple Hello World React application that displays both Codex account usage limits and the actual token counts consumed by Agent Factory's GPT and Jev calls. The browser polls every five minutes. Each source has its own timestamp and explicit stale, unavailable and error states.

The factory must produce the app through its actual job, coding, verification and review path. A manually assembled app alone does not establish factory completion. Cloudflare operations use the Cloudflare CLI, Wrangler.

## Decision capabilities

| Capability | Intended behavior | Current delivery boundary |
| --- | --- | --- |
| Taxonomy assignment | Suggest one or more versioned categories for a scoped task. Preserve uncertainty, unmapped tasks and operator corrections. | MVP baseline |
| 1. Approved skill selection | Rank eligible skills or procedures against the task. Code filters current audit approval, hash, tool availability and project scope first. | Implement now |
| 2. Memory and evidence retrieval | Rank scoped prior attempts, lessons and evidence candidates. Keep source identity, date and verification status with selected material. | Implement now |
| 3. Brief readiness | Flag ambiguous behavior, conflicting scope or weak acceptance text. Deterministic validation still checks required fields. | Future state |
| 4. Failure triage | Suggest a bounded failure class and investigation or escalation path from sanitized execution evidence. | Implement now |
| 5. Evidence screening | Flag unsupported completion claims and disagreements between claims and supplied evidence. | Future state |
| 6. Worker and model selection | Suggest an eligible route using task properties and measured outcomes. Resolve provider, model and reasoning effort through configuration. | Implement now |

Jev suggestions cannot grant permissions, clear skill holds, waive review, mark untested code complete, alter retry limits or authorize deployment. The 48 source taxonomy categories describe repository-understanding topics. Risk, difficulty, uncertainty, permissions and tools remain separate dimensions.

## Intended hosted flow

```mermaid
flowchart TD
    User["User request and authorized scope"] --> Prepare["GPT planner: bounded task and acceptance checks"]
    Prepare --> Contract["Code validates task and operator policy"]
    Catalog["Versioned taxonomy and eligible skill/memory catalogs"] --> Jev["Jev: labels, relevant context and route suggestion"]
    Contract --> Jev
    Jev --> Policy["Code validates suggestions and applies route policy"]
    Policy --> Job["Cloudflare workflow: durable job ownership"]
    Routes["Editable GPT provider/model/effort profiles"] --> Policy
    Job --> Execute["Hosted coding environment: real files and commands"]
    Execute --> Checks["Fixed build and behavior tests"]
    Checks --> Review["Independent GPT review of actual artifacts"]
    Review --> Gate["Code checks evidence and release authorization"]
    Gate --> Deploy["Wrangler deploys requested Cloudflare app"]
    Deploy --> Receipt["Durable result, URL, evidence and token usage"]
    Execute --> Failure["Sanitized failure evidence"]
    Checks --> Failure
    Review --> Failure
    Failure --> Triage["Jev triage suggestion"]
    Triage --> Recovery["Code enforces retry bounds and escalation"]
    Recovery --> Job
    Receipt --> History["Scoped lessons and routing outcome history"]
    History --> Catalog
```

The execution mechanism must actually run code, builds and tests. A hosted model response containing source text is only one step. Cloudflare Sandbox or an equivalent authorized Cloudflare execution environment is a candidate; its credentials, runtime requirements, persistence, limits and hosting cost must be checked before provisioning.

## Configurable GPT routing

Use GPT models for planner, coding and review roles in this phase. Jev supplies narrow decisions. Keep provider identity, execution transport, model ID, reasoning effort, supported capabilities, allowed task classes and fallback policy in an explicit versioned registry. Routing code consumes that registry rather than scattering model names through task handlers.

Fast, standard and deep profiles may choose different verified GPT models and supported effort levels. Scope, complexity, uncertainty, consequence of failure and available tools inform selection. A small bounded change can use a lighter profile; complex planning or consequential review can use a stronger profile. Exact IDs must be verified for the selected API or Codex runtime. Codex desktop model aliases must not be assumed to be OpenAI API IDs.

Jev selects only from eligible profiles. Missing credentials, invalid responses or unavailable models produce a configured fallback or explicit blocker. Preserve the requested role and tool requirements. Additional vendors can later implement the same provider contract without changing task orchestration; other vendors are not enabled in this phase.

Store route version, actual model, effort, task taxonomy, relevant context identifiers, attempt outcome, tests, review outcome and measured usage together. Sparse history makes model-fit recommendations provisional.

## Two separate telemetry sources

| Source | Meaning | Required behavior |
| --- | --- | --- |
| Codex account usage | Shared account limit windows, percentages and reset times. | Use a supported authenticated source. Never infer token counts from percentages. |
| Factory provider usage | Tokens reported by GPT and Jev for factory calls, attributed to jobs and attempts. | Include failed and retried calls when usage is reported. Missing usage remains unknown. |

The app should say Hello World, identify each telemetry source, show the last successful observation, refresh every 300 seconds and display stale or unavailable data honestly. Cache and collection timestamps must be distinguishable. Credentials belong on the server. Access to personal telemetry must be protected rather than exposed through a public unauthenticated API.

The desktop Codex usage tool has been verified locally. That does not provide an unattended Cloudflare data source. Investigate documented Codex app-server usage methods and, if supported for this hosting path, a fresh user-completed device authentication flow with secure persistence. Do not copy desktop OAuth credentials or use undocumented account endpoints. The hosted test remains incomplete until both requested telemetry sources have verified supported collection paths or the user explicitly revises this acceptance criterion.

## MVP acceptance evidence

| Check | Required evidence |
| --- | --- |
| Hosted execution | A scoped job runs in Cloudflare without the Mac providing execution. |
| Decision integration | Recorded taxonomy, eligible skill/memory suggestions, GPT route and effort. |
| Actual coding | Source artifacts from the factory job and real build/test execution. |
| Independent review | A separate reviewer evaluates the actual candidate and checks. |
| Durable recovery | Ownership, stale results, bounded retries and failure triage are tested. |
| Deployment | Reviewed app published through Wrangler with a verified URL. |
| Telemetry | Both sources have truthful values, timestamps and error states. |
| Refresh | A five-minute refresh cycle is exercised and observed. |
| Secret handling | No credentials appear in frontend assets, logs, reports or commits. |
| Usage accounting | Model attempts and relevant token usage appear in durable evidence. |

## Ownership and known starting boundaries

The coordinating task (`01a0cba4-2b3f-7621-a70a-498393a62596`) accepted sole implementation and integration ownership from Master chat after its checkpoint on 23 September. Master chat froze its edits. The implementation checkout remains `/Users/neelwork/Documents/Codex/agent-factory-implementation`, on `codex/report-task-failures`, with reviewed common-layer commit `2163bfb`. The coordinating task also owns saved architecture and context edits. Independent workers use separate candidate and evidence folders. Preserve unrelated changes and historical evidence.

The Jev credential is stored in the private Git-ignored file documented in PROJECT_MEMORY.md and passed a bounded live check. The prior FACTORY_ADMIN_TOKEN client-side availability issue remains separate. Wrangler was initially unauthenticated; the successful login and subsequent inventory are recorded below. No credential is to be rotated merely to work around a missing value without consumer impact review and the required authorization.

The original current-session weekly usage baseline is 14%, reset 2026-09-29 16:20:09 UTC. The observation at approximately 02:28 UTC on 23 September was 25%, an 11-point shared increase. The user was warned. Shared account usage is not solely task-attributed. Warn above 24% and pause at 34%, preserving all worker consumption across handoffs. Root task-token telemetry is unavailable; implementation workers record provider-reported tokens where available. Keep the two-cycle repair/review limit and one integration owner. Phone push delivery is unavailable/unverified. No automatic restart, account-credit purchase or redemption is authorized.

## Verified setup update

The user completed Wrangler OAuth login, and remote secret metadata checks passed. See the [inventory receipt](../evidence/2026-09-23/cloudflare-secret-inventory.json). FACTORY_ADMIN_TOKEN is the only Worker secret; the default Secrets Store has a Cloudflare API credential. No OpenAI or TypeSafe key was listed in either checked remote location. The local Jev key remains available for the requested integration.

The installed Codex CLI, version 0.155.0-alpha.9.2, exposes account/rateLimits/read and managed chatgptDeviceCode login in its generated protocol schema. [Official app-server documentation](https://developers.openai.com/codex/app-server) and [headless authentication guidance](https://developers.openai.com/codex/auth) confirm those methods. A freshly authenticated hosted Codex process is a supported candidate for collecting usage independently of the Mac and for GPT task execution. User sign-in, secure persistence and the actual Cloudflare runtime must still be established. No desktop auth cache was copied or exposed.

At approximately 02:31 UTC on 23 September, `wrangler containers list --json` succeeded with an empty array. This verifies Containers API access and the absence of listed container applications, not the account's paid-plan entitlement. No container was provisioned by this inventory.

The user's hosted Cloudflare MVP and deployment request authorizes the bounded runtime usage needed for this test. It does not authorize a subscription upgrade. The reviewed deployment may proceed under existing entitlement; any provider upgrade requirement must be reported before changing billing. Use one instance, a bounded job duration and a short idle timeout. These controls are not a hard billing cap.

[Cloudflare's current pricing](https://developers.cloudflare.com/containers/platform/pricing/), checked 23 September, requires Workers Paid and includes a monthly allowance. Beyond that allowance, a standard-1 instance at its full 0.5 vCPU with 4 GiB memory and 8 GB disk for ten minutes costs approximately $0.0123 for those resources. This is a calculated illustration, not the complete bill: network, Workers, Durable Objects, storage and model usage are separate. Five-minute usage collection must use a sleeping runtime between observations where supported.
