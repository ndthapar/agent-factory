# Agent Factory: the architecture explained

The latest approved extension is [Jev and the hosted MVP, 22 September 2026](JEV_HOSTED_MVP_2026-09-22.md). It defines the decision roles, configurable GPT routing and the Hello World usage-dashboard acceptance job. Its requirements supersede earlier plans for this matching scope; they do not establish implementation completion.

## Current status reference

This page describes intended architecture and the earlier import. Read [Project memory](PROJECT_MEMORY.md) and [Ground-truth catalog](GROUND_TRUTH_CATALOG.md) for the 11 September direct audit and subsequent deployed completion-status fix. The rest of the proposed coding, review, delivery and learning loop is not established by that fix.

**You describe a product. The factory coordinates helpers, remembers what they learn, checks their work, and aims to make the next product easier to build.** Cloudflare supplies shared storage and the proposed unattended machinery. AI providers supply reasoning. A product such as Mint City has its own runtime outside this factory.

These diagrams explain the imported design. They do not certify what is running today. The latest imported audit, dated 9 September 2026, reports a deployed factory prototype with unresolved defects and only test runs. See [the state and evidence summary](CONVERSATION_CONTEXT.md).

## Verified local implementation, 11 September 2026

The [local completion report](NIGHTSHIFT_COMPLETION_2026-09-11.md) supersedes the planned-only status below for shared request validation and taxonomy lifecycle handling. A local one-task Codex CLI runner now prepares isolated work, checks actual patches, obtains independent review and preserves failure/recovery evidence. It delivered the real taxonomy-validation milestone. Final local verification passed 109 application tests and 15 recovery tests.

Versioned labels now survive preparation validation, task storage, execution, attempt results, repair-task creation and project-scoped category retrieval. Routing retains separate complexity, risk, uncertainty and tools, records topic context, and keeps operator-approved role selection and review requirements. Model-call attempts explicitly distinguish absent coding checks/review from the actual evidence retained by the local coding runner.

This does not implement natural-language task decomposition or attach the runner to hosted workflow leases. Hosted configuration, migration and deployment are not performed. The following diagrams and earlier planned-improvement sections remain design history except where this local status explicitly supersedes them.

## 1. The whole idea

Think of a small workshop. You choose what to make; a manager divides the work; helpers build and inspect it; a notebook and instruction shelf keep useful experience.

```mermaid
flowchart TD
  You["You: an idea or request"] --> Manager["Controller: divide the work"]
  Manager <--> Notebook["Shared notebook: jobs, evidence, decisions"]
  Library["Instruction shelf: relevant skills and lessons"] --> Manager
  Manager --> Build["Builder: makes the change"]
  Manager --> Research["Researcher: finds supported facts"]
  Build --> CodeCheck["Independent code review"]
  Build --> ScreenCheck["Independent visual review"]
  CodeCheck --> Gate["Checks and required approval"]
  ScreenCheck --> Gate
  Gate --> Product["A reviewed product change"]
  Research --> Notebook
  Product --> Learn["Capture what worked and what failed"]
  Learn --> Candidate["Test a candidate procedure"]
  Candidate --> Library
```

This is the intended learning loop from the [always-on plan](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md) and [grounding and knowledge design](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md). Current user review and approval rules still apply. The diagram is not authorization for automatic publication.

## 2. Where Cloudflare fits

The original plan starts with desktop/session agents. Its hosted expansion moves coordination into Cloudflare so a job can survive the end of a chat. The source documents describe both stages; they should not be mistaken for two fully working systems.

```mermaid
flowchart TD
  Human["You: desktop, phone or browser"] --> Session["Session assistant: interpret the request"]
  Session --> Board
  Trigger["Proposed unattended trigger"] -.-> Controller

  subgraph CF["Cloudflare factory design"]
    Entry["Worker: request entry point"] --> Controller["Workflow controller: carry out job steps"]
    Controller <--> Board["D1: jobs, task ownership, facts and memory"]
    Controller --> AgentState["Durable Objects: per-agent working state"]
    Controller --> Router["Role router: select provider and model"]
    Controller --> Store["R2: larger outputs and screenshots"]
    Browser["Proposed browser evidence collection"] -.-> Store
    Router --> Usage["Usage records: calls and derived cost"]
    Usage --> Board
  end

  Session --> Entry
  Router --> Models["AI vendors and Workers AI"]
  Controller -.-> Code["Coding environment and Git repository"]
  Code -.-> Checks["CI and independent review"]
  Checks -.-> Result["Reviewed SaaS change"]
  Controller -.-> Report["Proposed result notification"]
```

Solid arrows express the documented relationships, not fresh verification. Dotted arrows emphasize planned integrations or unproven end-to-end behavior. The latest source reports that some hosted machinery was deployed, but that reliable completion, bounded reviews and reporting were not established. [Sources: target architecture](../sources/wealth/ALWAYS_ON_FACTORY_PLAN.md), [historical bootstrap specification](../sources/wealth/CLAUDE_CODE_BOOTSTRAP_PROMPT.md), [later audit](../sources/wealth/CONTROL_PLANE_V2.md).

| Part | Plain-language purpose | Evidence status in the import |
| --- | --- | --- |
| Worker | The front door that accepts requests. | Deployment reported by the 9 September audit, with unresolved route-security defects. |
| Workflow controller | The manager that progresses a job through resumable steps. | Described in the build specification and audit; duplicate execution and retry problems reported. |
| D1 | The shared notebook that survives a chat ending. | The later audit reports 16 tables and verified database changes. Not queried during this import. |
| Durable Objects | Each helper's own small state container. | Deployed agent alarms are discussed in the audit; their cancellation and reset behavior were defective. |
| Model routing | Choose a suitable AI service for a named role. | Routing tables and runtime dependency reported as retained in v2. Current provider access unverified. |
| R2 | A cupboard for larger files, with pointers in the notebook. | Factory artifacts bucket reported by the corrected inventory. Contents not imported. |
| Git and CI | Keep application code and run repeatable checks. | Specified in the build plan. The later audit found no recorded builds. Current repository not located here. |
| Cockpit | A view of work, decisions, checks and failures. | Phone/browser and command/status concepts appear; a unified UI is not established. |
| Notifications | Tell you what finished or failed. | The later audit reports no successful report-back. |

## 3. How one job is supposed to work

A task lease is like signing out a library book. One helper claims responsibility for a limited period. If that helper disappears, the system can recover the job. That only works safely when ownership, retries and external actions are enforced in code.

```mermaid
flowchart LR
  Goal["Goal recorded as a run"] --> Tasks["Separate task briefs"]
  Tasks --> Pending["Pending task"]
  Pending --> Lease["One owner claims a lease"]
  Lease --> Work["Helper works with relevant context"]
  Work --> Evidence["Output plus supporting evidence"]
  Evidence --> Verify["Validate and review"]
  Verify --> Done["Record result and close the task"]
  Done --> Finish["Consolidate and close the run"]
  Lease -. "owner lost or lease expired" .-> Recovery["Recovery policy and duplicate checks"]
  Recovery -. "retry only when safe" .-> Pending
```

The original design requires each task to name its own scope, excluded scope and output format. The controller combines accepted results. V2 reports a retry condition added to the command-layer guidance, while the deployed Worker's retry and review limits still needed repair. A lease or an event record alone does not make an action idempotent or guarantee exactly-once execution. [Sources: controller loop](../sources/wealth/AGENT_MESH_ARCHITECTURE.md), [v2 audit and task command](../sources/wealth/CONTROL_PLANE_V2.md).

A receipt should let you answer: which job ran, who owned it, which input and output were used, which checks passed, and whether the intended external effect succeeded. The sources provide runs, tasks, events, artifacts and usage records as pieces of this evidence. They do not establish a complete durable receipt contract. The health watchdog was intended to flag repeated failures; the audit instead records an hourly alarm that kept firing after test failures.

## 4. Keep the factory separate from the products

```mermaid
flowchart LR
  Factory["Agent Factory: coordination and reusable knowledge"] --> ProductA["SaaS product A: its own code and data"]
  Factory --> ProductB["SaaS product B: its own code and data"]
  Registry["Project registry: what exists"] --> Factory
  Allow["Scope permission: what this control plane may operate on"] --> Factory
  Rules["User authorization and tool permissions"] --> Factory
```

The factory's project registry is an address book, not a permission grant. The 9 September record reports a control-plane scope guard permitting only its two named beta scopes. It does not authorize the factory to run Mint City. This explanation must not be used to add scope, delete application resources or alter the accepted Mint City deployment. [Source: control plane v2](../sources/wealth/CONTROL_PLANE_V2.md).

## What would demonstrate that the factory works

A useful proof would be one permitted product change completing through scoped tasks, an identifiable code revision, independent checks, accurate result reporting and a reusable procedure with a repeatable evaluation. That is an evidence target, not work performed by this import. The old build plan sets a similar staged progression; the latest imported audit says it had not yet progressed beyond tests and probes.

For how the instruction shelf and shared knowledge work, read [Skills and memory](SKILLS_AND_MEMORY.md).

## Planned improvement: prepare requests before sending to Cloudflare

User requirement recorded on 11 September 2026. Status: planned, not implemented.

Add a request-preparation step between the Claude or Codex conversation and the Cloudflare Worker. It should turn the user's ordinary instructions into the structured JSON job the Worker expects, then validate that job before sending it. The user should not have to hand-format JSON.

The current job format includes `project_id`, `goal`, and a nonempty `tasks` list. Each task needs an `agent_key`, `role`, and `brief`; scope and output requirements should be included when applicable. Formatting alone is not task planning: the sender must also prepare a meaningful task list, or request missing information, rather than silently inventing project scope or authorization.

Before submission, check required fields, field types, supported roles, and the permitted project scope against a shared, versioned request contract. Keep the access key out of generated JSON and conversation text; an authorized sender attaches authentication separately. The Worker must independently validate incoming requests too.

Completion evidence: a plain-language request becomes valid JSON with the intended meaning preserved; incomplete or malformed jobs are stopped before submission with a clear explanation of what is missing; valid prepared jobs are accepted by the Worker. This note authorizes documentation only and does not implement or submit a job.

## Planned improvement: task taxonomy for preparation, routing and evaluation

User decision recorded on 11 September 2026. Status: intended architecture, not implemented.

Keep a versioned task taxonomy in the factory's shared reference library. Apply its labels to each task after the technical lead defines the scope and acceptance checks, and before selecting the model and execution environment. Retain those labels with the task's evaluation results so later assignments can draw on comparable evidence.

Use [SWE-QA-Pro, Appendix E](https://arxiv.org/html/2603.16124v1#A5) as the initial source for technical topic categories. The paper describes 48 subclasses covering areas such as concurrency, resource cleanup, transactions, retries, validation, authentication, packaging and user interfaces. Its benchmark evaluates repository understanding; its categories and scores do not establish implementation ability or a universal difficulty ranking. The [complete local taxonomy reference](TASK_TAXONOMY_REFERENCE.md) contains all 48 categories, their definitions, 12 question intentions, attribution and reusable data.

```mermaid
flowchart TD
    Request["User request"] --> Plan["Technical lead: define tasks and acceptance checks"]
    Reference["Shared reference library: versioned taxonomy"] --> Labels["Attach relevant labels to each task"]
    Plan --> Labels
    Labels --> Route["Select model, tools and review requirements"]
    Route --> Work["Coding agent executes in its environment"]
    Work --> Review["Tests and independent review"]
    Review --> Results["Record results with task labels and evidence"]
    Results -. "Inform future assignments" .-> Route
```

### How the labels are used

- Preparation: the technical lead assigns one or more categories while preparing each task. No separate classifier agent is required initially. Ordinary validation checks category identifiers against the referenced taxonomy version. Preserve uncertainty or an explicit unmapped status instead of forcing an unrelated category.
- Retrieval: categories help locate relevant approved procedures, prior attempts and known failure patterns. A category match does not make a stored procedure approved or grant tool access.
- Routing: use topic labels alongside scope, complexity, uncertainty, consequence of failure, available tools and comparable model results. A topic label alone must not select a model or relax review requirements. Where evidence is sparse, keep assignments provisional.
- Evaluation: retain labels alongside the exact model and version, runtime or harness, task scope, checks, pass/fail results, review findings and material execution settings. Distinguish published benchmark evidence from results obtained in this factory. Record both successful and failed attempts; one success does not establish reliable capability.

For example, preventing duplicate jobs during retries involves concurrency and retry handling. Acceptance checks must establish that repeating a request does not repeat the job. A small fix and a distributed execution redesign can share those topic labels while requiring different models, tools and review. This is an illustrative factory mapping, not a difficulty classification supplied by SWE-QA-Pro.

### Documentation and implementation boundaries

The shared reference should retain source attribution, category definitions and a version, with factory-specific extensions clearly separated from the source taxonomy. Per-task records should refer to that version and its category identifiers. Complexity, risk and tool requirements remain separate task attributes.

These are proposed additions to request preparation, routing, retrieval and result records. The current Worker contract does not thereby accept new fields, and no D1 schema, model route or live service has changed. Implementation must update and validate the shared request contract before submitting enriched jobs. Existing authorization, skill review and independent review requirements continue to apply.

Completion evidence for a future implementation: labels survive preparation, execution and result recording; unknown labels receive explicit handling; routes consider tool requirements and evidence rather than topic alone; and a completed task can be retrieved by category together with its tests and review outcome. No automatic model promotion follows from this documentation.

## Authorized GitHub and Cloudflare publication, 11 September 2026

The user subsequently authorized publication. Source commit 9fa67bbde16f47279aeb84d0cdf222b9ae7411ba is pushed to ndthapar/agent-factory main and deployed as Cloudflare version c8c30e62-c66e-476f-9185-582223d92b99. CI passed. The exact deployed module hash matches the built source. Migration 0001-task-taxonomy.sql is applied and recorded in the existing D1 database; existing rows and bindings are preserved. The local runner remains disconnected from hosted leases.

See [release record](RELEASE_2026-09-11.md) and [receipt](../evidence/2026-09-11/release/status.json). This supersedes the earlier local-only publication status, but not unrelated historical findings. Public HTTP verification is genuinely blocked: command-line requests return Cloudflare 1010 and the in-app browser reports ERR_BLOCKED_BY_CLIENT. Restore allowed URL access, then perform authenticated smoke verification through an authorized credential mechanism. Phone push is unavailable/unverified. No firewall or authentication restriction was bypassed.
