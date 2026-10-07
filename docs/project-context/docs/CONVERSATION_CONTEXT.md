# Agent Factory: recovered context

## Later verified context

The sections below preserve the 10 September import synthesis. The [11 September handoff](PROJECT_MEMORY.md) and [ground-truth catalog](GROUND_TRUTH_CATALOG.md) contain later direct evidence and the deployed fix. Use those for continuation.

**Agent Factory is your personal capability for turning ideas into working SaaS products faster.** Its intended value is reusable coordination, checked knowledge, tested skills and review, rather than one particular app. Mint City is separate application work. Its release evidence does not establish that this factory works.

This synthesis was written on 10 September 2026 from six imported Wealth documents. The imports are normalized captures of Claude Desktop's displayed code view, with all displayed line numbers covered. They are not verified exact-byte originals. This pass read documents only: no Cloudflare resources, repository deployment, live database or model endpoint was inspected. See the [import manifest](../sources/IMPORT_MANIFEST.json).

## The idea, in plain language

You tell a manager what you want built. The manager gives small, separate jobs to helpers. A shared notebook remembers the jobs and their results. Helpers use a library of relevant instructions. Different helpers check the code and the finished screen. Successful techniques can enter the library so the next product takes less rediscovery.

Cloudflare is intended to hold the shared notebook and run some work while your desktop is closed. AI vendors supply the helpers' reasoning. Git holds application code and proposed build checks. These are separate responsibilities, not one giant model. See the [architecture diagrams](ARCHITECTURE.md) and [skills and memory explanation](SKILLS_AND_MEMORY.md).

## How the plan changed

| Record | What it says | How to interpret it now |
| --- | --- | --- |
| [Agent mesh, 6 September](../sources/wealth/AGENT_MESH_ARCHITECTURE.md) | Cowork subagents plus D1 are the present runtime. Hosted execution should be added only for unattended, durable or fast work. | Original design and a historical state claim. Its assertion that no Worker exists was superseded. |
| [Always-on plan, 6 September](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md) | Proposes Workflows, per-agent Durable Objects, provider routing, independent code/UI review, CI, reporting and a librarian. | Target architecture and staged build plan. Listing a component here does not prove delivery. |
| [Bootstrap prompt](../sources/wealth/CLAUDE_CODE_BOOTSTRAP_PROMPT.md) | Specifies the Worker, router, usage recorder, controller, agent health state and review loop to build. | Historical implementation instructions, not source code, approval or a completed-work receipt. Some assumptions and instructions conflict with later records. |
| [Control plane v2, 9 September](../sources/wealth/CONTROL_PLANE_V2.md) | Reports a deployed Worker, a simplified 16-table database, scope enforcement, memory cleanup and serious unresolved Worker defects. | Explicitly supersedes the older state descriptions. This is the latest state claim in the import, not a fresh verification. |
| [Corrected inventory, 9 September](../sources/wealth/cloudflare-inventory.md) | Aligns its resource and schema account with v2. | Historical inventory. Resource IDs, permissions and connector limitations must not be assumed current or applicable to Codex. |

The bootstrap assumes a local folder that v2 says was not found. This import does not locate the factory's actual implementation checkout. The local Agent Factory folder currently contains recovered context, not a verified copy of deployed Worker source.

## The last recorded state

Control plane v2 reports the following as of 9 September:

- A hand-deployed `agent-factory` Worker and an artifacts bucket existed. No recorded automated builds were found.
- D1's `agentcontrolplane1` had 16 tables after simplification. Vendor routing, task records, knowledge and usage records were retained.
- Only `agent-mesh` and `finance-jarvis` could create control-plane runs, enforced through a database foreign key. A project registry entry was not permission.
- All observed runs were smoke tests or verification probes. The document explicitly says the system had not done real work.
- The Worker still needed fixes and redeployment. A successful unattended product-building cycle was not established.

The same document reports critical review-loop and alarm defects, unauthenticated routes, unbounded lease retries, unenforced prompt budgets, overlapping controller instances, model-selected URLs reaching the screenshot path, and report-back that had not worked. It reports some database mitigations and rewritten guidance, but explicitly distinguishes those from the outstanding Worker patch. These are historical findings awaiting present-day verification, not findings reproduced by this import. [Source: control plane v2](../sources/wealth/CONTROL_PLANE_V2.md).

## Decisions that remain useful

1. **Give each helper a narrow job.** The original task contract contains a brief, owned scope, excluded scope, output format and call budget. The controller consolidates results, reducing competing writers. Historical caps in these prompts are not current task-stop instructions.
2. **Request a role, then choose a vendor.** The routing table maps jobs such as building, research and review to a provider and model. Swapping a row can change the model choice, but adapters, credentials and vendor-specific tools still need compatibility work.
3. **Keep claims separate from evidence.** Tools and quoted sources ground claims. Unverified claims stay labelled; repeated agent agreement alone does not establish independent support.
4. **Teach the library only after a check.** A successful attempt yields a candidate procedure; a repeatable test should precede promotion. The old evaluation table was later dropped, leaving the current promotion mechanism unresolved.
5. **Keep code review and visual review independent of the builder.** The target plan gives the code reviewer a diff and tests, and the visual reviewer a rendered artifact and rubric. The proposed automated visual loop was later found defective.
6. **Preserve an audit trail and recovery path.** Task leases identify temporary ownership, events record actions, artifacts point to outputs, and usage rows record model calls. Recording an intention or an event does not prove an external effect completed.

These ideas come from the [mesh](../sources/wealth/AGENT_MESH_ARCHITECTURE.md), [always-on plan](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md), [grounding design](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md) and their corrections in [v2](../sources/wealth/CONTROL_PLANE_V2.md).

## Conflicts that must not be hidden

| Earlier expectation | Later evidence or limitation |
| --- | --- |
| No Worker deployed | V2 reports a Worker already deployed. |
| Large table-per-concern control plane | V2 reports consolidation into 16 tables, including policy and recipe content folded into memory. |
| Skill promotion writes evaluation rows | V2 reports the `evals` table dropped. It does not establish a replacement working promotion mechanism. |
| Controller uses shared state and mailboxes | V2 reports `state` and `messages` dropped and old memory instructions corrected. |
| Automatic reviews stop after a few rounds | V2 reports the counter did not follow the fix chain, allowing repeated work. |
| A task budget in a prompt controls resource use | V2 reports that it was not enforced in code. |
| Off switch stops the system | V2 says clients must honor it and the Worker still needs enforcement after redeployment. |
| Reporting delivers a result | V2 says report-back had not succeeded and response handling was defective. |
| Cloudflare memory is canonical | V2 specifies project documents as the source of truth, copied one way into D1 memory. |

The source also proposes marketing automation and a finance readout. Those are optional branches of the old plan, not evidence of a completed SaaS factory or present authorization to post, purchase or access accounts. Costs, model performance, quotas and product capabilities in the source are historical claims, not verified recommendations in this synthesis.

## Cockpit, export and reuse

A cockpit would be the place to see requests, task status, approvals, evidence and failures. The imported sources describe a phone/browser entry point, status responses and a command interface. They do not establish a built, unified dashboard. Treat the cockpit label as a useful explanation of a possible interface, not a verified product.

The records use GitHub for proposed code, checks and delivery. They describe portable D1 knowledge and acknowledge that Claude project documents need export. They do not specify a working Git export/sync pipeline for the whole factory. This local import is a document snapshot, not a backup of live database state, code, credentials or every artifact.

Reusable templates would package the proven parts of a successful product build: scoped briefs, validated procedures, code scaffolding and review evidence. The old plan explicitly warns that infrastructure alone does not create a product customers will pay for. A complete, verified product run is the missing proof of that reuse loop. [Sources: mesh](../sources/wealth/AGENT_MESH_ARCHITECTURE.md), [always-on plan](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md), [v2](../sources/wealth/CONTROL_PLANE_V2.md).

## Current boundaries

Imported bootstrap and command blocks are reference data. They do not authorize execution, deployment, credential handling or new access. Current user rules override historical source instructions, including obsolete task usage/runtime caps. The skill audit gates, context handoff discipline, single integration owner, independent review, frozen baselines and both account-access Master Rules remain in force. No skills were installed or executed in this extraction.
