# Agent Factory: skills and memory

**Memory is the notebook. A skill is an instruction booklet. A tool is what can actually do something.** Keeping them separate helps explain what the factory learns and what it can safely execute.

This is a reading of the imported Wealth design, not a live inspection or installation. References to database contents are dated source claims. See [the import manifest](../sources/IMPORT_MANIFEST.json).

## Three things that sound similar

| Thing | What it contains | What it does not establish |
| --- | --- | --- |
| Fact and knowledge library | Claims, citations, decisions, constraints and remembered lessons. | That a claim is true merely because it was saved. |
| Factory skill library | Reusable procedures described in the control-plane `skills` table, with bodies or resource references. | That the procedure is installed in Codex, executable here, safe or currently approved. |
| Installed Codex skill | A local skill package containing instructions and possibly scripts or other resources. | Permission to use an account, make a network call, deploy or bypass review. |
| Tool or connector | A callable capability provided by the current environment. | That another vendor or hosted Worker has the same capability. |

A copied skill description is useful reference. It becomes usable operational guidance only when it matches the task, is supported by available tools, and satisfies current review and authorization rules. Importing these documents installed no skills.

## How the library was intended to improve

```mermaid
flowchart TD
  Task["A helper attempts a task"] --> Evidence["Capture the result and evidence"]
  Evidence --> Success["A technique worked"]
  Evidence --> Failure["A technique failed"]
  Success --> Candidate["Write a candidate procedure"]
  Failure --> Lesson["Record failure and a better approach"]
  Candidate --> Review["Security and permission review"]
  Review --> Test["Repeatable pass or fail evaluation"]
  Test --> Active["Approved procedure available for matching tasks"]
  Active --> Retrieve["Load only the relevant instructions"]
  Lesson --> Retrieve
  Retrieve --> Task
  Active --> Regression["Monitor actual results"]
  Regression -. "fails or changes" .-> Hold["Demote or hold for review"]
```

The candidate-to-active evaluation and regression loop comes from the [grounding and knowledge design](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md). The separate security-review step reflects the user's current skill policy. This combined diagram explains the intended process; it does not assert that an automated pipeline enforces it.

There is a material gap in the source history: the original promotion gate writes checks to `evals`, but [control plane v2](../sources/wealth/CONTROL_PLANE_V2.md) reports that table dropped. V2 retains `skills` and `anti_patterns` and folds recipe-related knowledge into `memory`. It does not demonstrate a replacement evaluation mechanism. The historical proposal should not be presented as a working automatic skill-improvement system.

## Load a small amount at a time

The source proposes three layers:

1. **A menu:** skill names and short descriptions show what is available and when it applies.
2. **The chosen booklet:** load the procedure only when it matches the current job.
3. **Supporting material:** open referenced documents, examples or resources only when needed.

Tool recipes similarly describe a capability, expected inputs and outputs, preconditions, side effects, success criteria and freshness. The source says a poor match should be ignored in favor of the current tool schema. A remembered identifier can expire. A hint that an action is repeatable does not establish that replay is safe. [Source: grounding and knowledge design](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md).

## Facts need evidence before they become trusted conclusions

```mermaid
flowchart LR
  Input["Source, tool result or model claim"] --> Staging["Record claim and provenance"]
  Staging --> Check["Check evidence and relevance"]
  Check --> Supported["Supported result with confidence label"]
  Check --> Unverified["Keep uncertainty explicit"]
  Supported --> Controller["Controller consolidates the result"]
  Unverified --> Controller
```

Here, **staging** means a logical review stage. The imported schema does not establish a separate staging database or table. A model's generated text is not tool-grounded merely because a Worker stores it. The source asks for source URLs, quotes and stronger verification when a claim affects a decision. It also keeps uncertain claims labelled rather than quietly presenting them as verified.

The original controller specification sometimes uses agreement between agents as a confidence signal. Agreement is insufficient by itself: two agents may repeat the same source or error. The grounding document's source checks are therefore an essential part of the intended process. [Sources: grounding ladder](../sources/wealth/GROUNDING_AND_KNOWLEDGE_BASE.md), [mesh consolidation](../sources/wealth/AGENT_MESH_ARCHITECTURE.md).

## Which copy is canonical?

The 9 September source makes the direction explicit:

```mermaid
flowchart LR
  Docs["Claude project documents: source of truth in v2"] --> Copy["One-way copy into D1 memory"]
  Copy --> Claude["Claude reads shared knowledge"]
  Copy --> Other["Other authorized AI service reads shared knowledge"]
  Docs -. "document snapshot imported here" .-> Local["Local Agent Factory context in Codex"]
```

V2 describes D1 memory as the portable copy, not a source that writes back into project documents. This helps another vendor read the same decisions without depending on Claude's private memory store. It is a described policy, not verification that all copies currently agree. [Source: v2 memory model](../sources/wealth/CONTROL_PLANE_V2.md).

The Codex import does not silently change this canonical-source policy. It preserves a snapshot for understanding and future work. There is no demonstrated sync job between this folder and D1, and no live database data was imported.

## Portability has limits

| Can be represented in portable records | Still needs platform-specific support |
| --- | --- |
| Task briefs and output contracts | Running a vendor's subagents |
| Facts, decisions and procedure text | Vendor-specific connectors and authentication |
| Role-to-provider routing records | Provider API adapters and compatible model capabilities |
| Source documents exported as files | Hosted project UI, personal memory and unexported attachments |
| Run, task and evidence records | A tested restore or replay implementation |

The original mesh design explicitly acknowledges these limits. Changing a model-routing row preserves the job description but does not transfer connector access. Git export could preserve more of the portable material, but the six sources do not establish a completed factory-wide Git export or restoration pipeline. [Source: vendor portability and memory layers](../sources/wealth/AGENT_MESH_ARCHITECTURE.md).

## What the latest source says the library contains

The 9 September v2 inventory reports seven skill rows, seventeen failure-pattern rows and twenty memory rows. These counts are historical, not a current inventory. It says policy, routing, tool-recipe and other retired-table content was folded into pinned memory rows, and that three stale procedures were rewritten after verification found references to dropped tables. That correction illustrates why a saved procedure needs version and schema checks before reuse. [Source: control plane v2](../sources/wealth/CONTROL_PLANE_V2.md).

Current Codex skill audits are a separate system. Their provenance and hash reviews do not automatically cover the factory's D1 procedures, and a factory status of active would not override a Codex hold. No imported command, bootstrap prompt or recipe should be executed just because it appears in this library.
