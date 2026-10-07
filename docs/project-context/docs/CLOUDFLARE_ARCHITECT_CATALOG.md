# Cloudflare architect catalog

Consolidated into the saved Agent Factory project on 11 September 2026. The catalog preserves the architect's durable findings and useful references. Evidence dates and superseded statements remain explicit.

## Reading map

| Topic | Document | How to use it |
| --- | --- | --- |
| Latest handoff | [Project memory](PROJECT_MEMORY.md) | Start here for current project location and scope. |
| Detailed architect continuation | [Preserved handoff](ARCHITECT_HANDOFF_2026-09-11.md) | Release identifiers, runner discussion, limits and proposed next work. |
| Findings and resource IDs | [Ground-truth catalog](GROUND_TRUTH_CATALOG.md) | Open findings, exact evidence links and resource inventory. |
| Full audit | [Assessment](../evidence/2026-09-11/audit/ASSESSMENT.md) | Pre-fix implementation comparison and reproduced defects. |
| Fixed failure reporting | [Verification](../evidence/2026-09-11/agent-factory-failure-status-verification.md) | Test and independent-review scope. |
| Deployment evidence | [Release receipt](../evidence/2026-09-11/agent-factory-release-2026-09-11.json) | Tested source, CI, deployed version and bundle equality. |
| Intended design | [Architecture](ARCHITECTURE.md) | Controller, execution, ownership, review and planned request preparation. |
| Knowledge and skills | [Skills and memory](SKILLS_AND_MEMORY.md) | Retrieval and evaluation gaps; no skill installation implied. |
| Design evolution | [Conversation context](CONVERSATION_CONTEXT.md) | Original mesh and always-on plans, v2 corrections and unresolved questions. |
| Original design documents | [Import record](../sources/IMPORT_NOTES.md) | Six recovered Claude Wealth documents and provenance limits. |
| Mock-product reference case | [Mint City architecture](../sources/mint-city-reference/CLOUDFLARE_ARCHITECTURE.md) | Separate product, useful ownership and release-evidence patterns. |
| Accepted mock-product release | [Release acceptance](../sources/cloudflare-architect/cloudflare-release-acceptance.md), [UAT](../sources/cloudflare-architect/uat-final.md) | Historical accepted scope and explicit untested areas. |
| Blocked maintenance | [Maintenance status](../sources/cloudflare-architect/focused-sessions-maintenance-status.md) | Reviewed local candidate whose publication was rejected; no later resolution established here. |

## Findings summary

| Finding | Latest recorded disposition |
| --- | --- |
| Failed tasks could still yield a done run | Fixed and deployed. Old database rows unchanged; no new live job submitted. |
| Model-call prototype mistaken for a full coding factory | Full build, test, repair and delivery loop remains unproven. |
| Goal-to-task planning and chat-to-job formatting | Planned requirement, not implemented. |
| Unfetched citations and contradictory facts given trust | Reproduced offline in the audit; unresolved. |
| Stop control, retry ceilings, review-chain bounds and stale schema | Open in the audit; completion fix did not address them. |
| Stored memory and skills | Records exist; retrieval and evaluated reuse remain incomplete. |
| Independent reviews and reports | No successful hosted review/report cycle established by the records. |
| External model providers | Adapters exist; required key setup and compatible role routes remain unverified. |
| Cloudflare resources | Dated inventory and bindings preserved; existence is not feature success. |
| Latest released source | Commit 6f7a4f5, 72 recorded passing tests, successful CI and exact deployed-bundle hash match. |

## Useful decisions and boundaries

One integration owner writes shared state. Independent review checks an immutable artifact. A release receipt connects source, tests, deployment and limitations. A task brief identifies owned scope and expected evidence. A stored instruction, project registration or previous chat permission does not authorize an external operation. A hosted model API does not supply the local coding environment or transfer desktop tool logins.

The former context is preserved, including its six original design documents, import provenance and 29 audit/release copies. An additional six architect output files and three Mint City reference documents were copied. The [consolidation manifest](../sources/CONTEXT_IMPORT_MANIFEST.json) records 55 verified byte-identical copies. The [Markdown inventory](../sources/MARKDOWN_INVENTORY.json) records 73 source Markdown files across the architect workspace and prior context. Product-specific animation/art documents remain linked at source rather than promoted into factory guidance.

This catalog is not a full chat transcript. Task retrieval exposed metadata but empty message arrays. It relies on the durable documents. Historical costs, capability claims and live-state observations require revalidation when used for a new decision. No live service or historical script was run during this import.

## Complete Markdown source index

Each source below has a hash and original absolute path in the inventory. Copied documents are available inside this project; source-only records stay in their original workspace.

| Source group | Document | Location |
| --- | --- | --- |
| architect workspace | Agent Factory: purpose, live inventory and architecture gap | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/outputs/agent-factory-audit-2026-09-11/ASSESSMENT.md>) |
| architect workspace | agent-factory | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/outputs/agent-factory-audit-2026-09-11/evidence/repository/README.md>) |
| architect workspace | Agent Factory failure-status fix | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/outputs/agent-factory-failure-status-verification.md>) |
| architect workspace | Agent Factory | [Project copy](../sources/cloudflare-architect/agent-factory-overview.md) |
| architect workspace | Cloudflare mock MVP release acceptance , 9 September 2026 | [Project copy](../sources/cloudflare-architect/cloudflare-release-acceptance.md) |
| architect workspace | Focused Cloudflare sessions and local maintenance status | [Project copy](../sources/cloudflare-architect/focused-sessions-maintenance-status.md) |
| architect workspace | Cloudflare mock-commerce independent UAT | [Project copy](../sources/cloudflare-architect/uat-final.md) |
| architect workspace | Master Rule 2 , recipient account is prohibited | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/AGENTS.md>) |
| architect workspace | Asset sources | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/ASSET_CREDITS.md>) |
| architect workspace | Mint City Island , first playable checkpoint | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/ISLAND_CHECKPOINT.md>) |
| architect workspace | Cloudflare auth and mock-commerce prototype | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/README.md>) |
| architect workspace | Mint City: authentication and mock commerce | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/cloudflare/README.md>) |
| architect workspace | Mint City audio and animation pass , V4 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ANIMATION_AUDIO_V4.md>) |
| architect workspace | Mint City animation research , V3 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ANIMATION_RESEARCH_V3.md>) |
| architect workspace | Independent arrival critique, V5 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ARRIVAL_CRITIQUE_V5.md>) |
| architect workspace | Arrival continuity , V5 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ARRIVAL_DETAIL_V5.md>) |
| architect workspace | Arrival regression measurements , V5 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ARRIVAL_MEASUREMENTS_V5.md>) |
| architect workspace | Map artwork refinement, version 3 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ART_4K_V3.md>) |
| architect workspace | Virtual Rip Animation | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/BASE_TEMPLATE.md>) |
| architect workspace | Eight-box roulette , bounded feature | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/BOX_ROULETTE.md>) |
| architect workspace | Independent mobile card and tear critique , V7 baseline | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/CARD_CRITIQUE_V7.md>) |
| architect workspace | Cloudflare MVP architecture and release contract | [Project copy](../sources/mint-city-reference/CLOUDFLARE_ARCHITECTURE.md) |
| architect workspace | Cloudflare auth and simulated commerce MVP | [Project copy](../sources/mint-city-reference/CLOUDFLARE_MVP.md) |
| architect workspace | Cloudflare mock MVP release acceptance , 9 September 2026 | [Project copy](../sources/mint-city-reference/CLOUDFLARE_RELEASE_ACCEPTANCE.md) |
| architect workspace | V9 independent context-loss actor , baseline | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/CONTEXT_ACTOR_V9.md>) |
| architect workspace | Independent context-loss critique , V9 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/CONTEXT_CRITIQUE_V9.md>) |
| architect workspace | Interrupted graphics recovery , V9 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/CONTEXT_RECOVERY_V9.md>) |
| architect workspace | Current owner and policy | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/CONTINUE_REFINEMENT.md>) |
| architect workspace | Mint City virtual rips: independent experience critique | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/EXPERIENCE_CRITIC.md>) |
| architect workspace | Direct inspection and living Island , V11 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/INTERACTION_ISLAND_V11.md>) |
| architect workspace | Mint City landing and map refresh | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MAP_REFRESH.md>) |
| architect workspace | Contact and paper actor review , V5 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MATERIAL_RESEARCH_V5.md>) |
| architect workspace | Independent mobile critique , V11 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MOBILE_CRITIQUE_V11.md>) |
| architect workspace | Mobile critique v3 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MOBILE_CRITIQUE_V3.md>) |
| architect workspace | Mobile critique v4 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MOBILE_CRITIQUE_V4.md>) |
| architect workspace | Mobile visual testing without Chrome | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/MOBILE_VISUAL_TESTING.md>) |
| architect workspace | Original sample-card family , V7 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ORIGINAL_CARDS_V7.md>) |
| architect workspace | Paper continuity , V7 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PAPER_CONTINUITY_V7.md>) |
| architect workspace | V10 independent actor , prolonged rip request waits | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PENDING_ACTOR_V10.md>) |
| architect workspace | V10 independent mobile critique , pending requests | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PENDING_CRITIQUE_V10.md>) |
| architect workspace | Truthful map preparation , V10 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PENDING_MAP_V10.md>) |
| architect workspace | Packaging and sample-card detail audit, V4 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PRINT_DETAIL_V4.md>) |
| architect workspace | Independent print review, V4 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PRINT_REVIEW_V4.md>) |
| architect workspace | Virtual Rip Future State | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/PROJECT_MEMORY.md>) |
| architect workspace | Loading recovery and map targets , V8 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/RECOVERY_MAP_V8.md>) |
| architect workspace | Fresh refinement critique , V6 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/REFINEMENT_CRITIQUE_V6.md>) |
| architect workspace | Independent roulette review , 8 September 2026 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/ROULETTE_CRITIQUE.md>) |
| architect workspace | Sustained session memory , V6 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/SESSION_MEMORY_V6.md>) |
| architect workspace | Sustained session and collection images , V7 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/SESSION_MEMORY_V7.md>) |
| architect workspace | Sustained session , V8 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/SESSION_MEMORY_V8.md>) |
| architect workspace | Sustained session , V9 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/SESSION_MEMORY_V9.md>) |
| architect workspace | Sharper landing-card boxes | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/SHARPER_LANDING.md>) |
| architect workspace | Movement sound , V11 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/TRAVEL_AUDIO_V11.md>) |
| architect workspace | Registered world motion , V6 | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/WATER_MOTION_V6.md>) |
| architect workspace | Island → cinematic rip integration | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/island-cinematic-integration.md>) |
| architect workspace | Cloudflare mock-commerce independent UAT | [Original](</Users/neelwork/Documents/Codex/2026-09-09/cloudflare-architect-release-validation/work/repo/docs/release-evidence/2026-09-09/uat-final.md>) |
| prior context | Agent Factory working context | [Project copy](../sources/prior-context/ORIGINAL_AGENT_RULES.md) |
| prior context | Agent Factory | [Project copy](../sources/prior-context/README.md) |
| prior context | Agent Factory: the architecture explained | [Project copy](../docs/ARCHITECTURE.md) |
| prior context | Agent Factory: recovered context | [Project copy](../docs/CONVERSATION_CONTEXT.md) |
| prior context | Ground-truth catalog, 11 September 2026 | [Project copy](../docs/GROUND_TRUTH_CATALOG.md) |
| prior context | Agent Factory: session handoff, 11 September 2026 | [Project copy](../docs/ARCHITECT_HANDOFF_2026-09-11.md) |
| prior context | Agent Factory: skills and memory | [Project copy](../docs/SKILLS_AND_MEMORY.md) |
| prior context | Agent Factory failure-status fix | [Project copy](../evidence/2026-09-11/agent-factory-failure-status-verification.md) |
| prior context | Agent Factory: purpose, live inventory and architecture gap | [Project copy](../evidence/2026-09-11/audit/ASSESSMENT.md) |
| prior context | agent-factory | [Project copy](../evidence/2026-09-11/audit/evidence/repository/README.md) |
| prior context | Import record | [Project copy](../sources/IMPORT_NOTES.md) |
| prior context | Agent Mesh , multi-agent architecture (control plane on Cloudflare D1) | [Project copy](../sources/wealth/AGENT_MESH_ARCHITECTURE.md) |
| prior context | Always-on SaaS factory , architecture, roster, cost, build order | [Project copy](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md) |
| prior context | Paste this into Claude Code (on the Mac, GitHub already connected) | [Project copy](../sources/wealth/CLAUDE_CODE_BOOTSTRAP_PROMPT.md) |
| prior context | Control plane v2, simplified and scoped | [Project copy](../sources/wealth/CONTROL_PLANE_V2.md) |
| prior context | Grounding, tool-recipe store, and skill library | [Project copy](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md) |
| prior context | Cloudflare , inventory, D1 schema & tool shorthands | [Project copy](../sources/wealth/cloudflare-inventory.md) |

## Later local implementation, 11 September 2026

The [local runner and taxonomy completion](NIGHTSHIFT_COMPLETION_2026-09-11.md) records fresh verification after this historical catalog: real CLI coding and separate review, 15 runner recovery tests, shared taxonomy validation and lifecycle integration, and 109 final application tests. Its [exact patch and hashes](../evidence/2026-09-11/nightshift-current/candidate-manifest.json) identify the reviewed local changes. No hosted activation or unrelated audit resolution is implied.

## Authorized GitHub and Cloudflare publication, 11 September 2026

The user subsequently authorized publication. Source commit 9fa67bbde16f47279aeb84d0cdf222b9ae7411ba is pushed to ndthapar/agent-factory main and deployed as Cloudflare version c8c30e62-c66e-476f-9185-582223d92b99. CI passed. The exact deployed module hash matches the built source. Migration 0001-task-taxonomy.sql is applied and recorded in the existing D1 database; existing rows and bindings are preserved. The local runner remains disconnected from hosted leases.

See [release record](RELEASE_2026-09-11.md) and [receipt](../evidence/2026-09-11/release/status.json). This supersedes the earlier local-only publication status, but not unrelated historical findings. Public HTTP verification is genuinely blocked: command-line requests return Cloudflare 1010 and the in-app browser reports ERR_BLOCKED_BY_CLIENT. Restore allowed URL access, then perform authenticated smoke verification through an authorized credential mechanism. Phone push is unavailable/unverified. No firewall or authentication restriction was bypassed.
