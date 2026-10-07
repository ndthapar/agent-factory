# Agent Factory: session handoff, 11 September 2026

## Start here

The factory is a deployed prototype that accepts prepared jobs, calls models and saves text results. It is not yet a demonstrated autonomous software-building system. The intended product is reusable coordination, reliable execution, checked knowledge and tested skills across SaaS projects. Mint City remains separate.

Read this file, [ground-truth catalog](GROUND_TRUTH_CATALOG.md), then [intended architecture](ARCHITECTURE.md). Historical imports and the pre-fix assessment remain preserved; this handoff records what changed afterward. Evidence is a dated snapshot, not a claim of perpetual live state.

## Completed this session

1. Compared the imported Claude Wealth design with GitHub source, the deployed Worker, Cloudflare resource settings and read-only D1 queries. The full assessment and raw evidence now live inside this project under `evidence/2026-09-11/audit/`.
2. Added the user's intended request-preparation requirement to ARCHITECTURE.md: convert ordinary instructions into the required job JSON and validate it before sending to Cloudflare. This is documentation only. Planning, role validation, scope checks and separate authentication are required; generating JSON alone is insufficient.
3. Fixed controller completion in the implementation repository. Previously, a run could be marked done even when tasks failed. Now a fully terminal run with any failed task is failed; all tasks must succeed for done. Empty runs and unfinished or unknown task states remain open. Existing task errors are preserved, and report wording plus completion events follow the same result. Task retries were not redesigned.
4. Verified 72 tests, including 11 new regression checks; typecheck, lint, whitespace checks and Wrangler dry run passed. An independent focused review passed; the reviewer inspected tests but did not rerun them. Node types were added for the SQLite test fixture as a development dependency.
5. Pushed the fix to the existing private GitHub repository and updated the existing Cloudflare Worker with user authorization. GitHub CI passed. Deployed JavaScript matched the tested bundle byte-for-byte by SHA-256. Existing resource bindings, Workflow identity, cron and logging were retained.

## Exact release reference

- Repository: https://github.com/ndthapar/agent-factory
- Implementation checkout: `/Users/neelwork/Documents/Codex/agent-factory-implementation`
- Local branch at handoff: `codex/report-task-failures`; clean worktree, checked while writing this handoff.
- Local HEAD and released GitHub main commit: `6f7a4f5ac048f3c9d862f7cc89a2f466fcdf1c80`.
- CI: https://github.com/ndthapar/agent-factory/actions/runs/34570806814
- Worker: `agent-factory`.
- Active released version: `70f61b3e-dfa9-4866-8ffe-81ff78d6b1b7`, 100% traffic at verification.
- Deployment: `c51ab817-a102-4dc2-875a-ebb060f7801d`.
- Bundle SHA-256: `ddace0546edd3e1a9245658f39d1d09a761996bf763c104212a31327b191d9b5`.
- [Release receipt](../evidence/2026-09-11/agent-factory-release-2026-09-11.json), [verification summary](../evidence/2026-09-11/agent-factory-failure-status-verification.md).

No new live end-to-end test job was submitted. Historical failed tasks and incorrect old run statuses were not backfilled. Deployment verification proves the tested code was installed, not a successful product-building run. The pre-fix assessment's deployment and completion findings are historical; this release supersedes those specific statements. Other findings remain unresolved unless separately verified.

## Intended architecture and the main gap

```mermaid
flowchart LR
  Chat["Claude or Codex: your request"] --> Prepare["Planned: plan and validate job"]
  Prepare --> Factory["Existing: Cloudflare coordinator and records"]
  Factory --> Runner["Missing: coding runner edits, tests and fixes"]
  Runner --> Review["Planned: independent checks and approvals"]
  Review --> Result["Planned: reviewed change and confirmed delivery"]
  Memory["Existing stored skills and memory; incomplete use and evaluation"] -.-> Factory
```

The current factory sends model prompts and stores answers. Codex's coding loop additionally reads repository files, edits, runs commands/tests, evaluates failures and tries again. API access to a model does not supply that loop by itself.

A pilot using an existing Codex runner was discussed as a possible way to avoid rebuilding the loop. No container, runner, connector authentication or new provider credential was installed. No purchase or subscription was authorized by that discussion.

The Cloudflare official tutorial discussed uses OpenAI Agents API with a Codex execution server in a container. This is distinct from simply installing the Codex SDK. The controller, sandbox execution, session state and durable file storage need explicit integration. Relevant documentation for revalidation:

- https://developers.cloudflare.com/sandbox/tutorials/openai-agents-api/
- https://developers.openai.com/codex/sdk
- https://developers.openai.com/codex/guides/agents-md
- https://developers.openai.com/codex/mcp

Codex in the correct local folder/profile can discover project and global instruction files. A cloud runner needs those files and its own configured tools and authentication. Desktop conversation history and connector logins do not automatically transfer. Equivalent model, context, tools and permissions could produce comparable coding results, but equivalence has not been tested here.

A provisional container estimate discussed was 2 CPU cores, 8 GiB RAM and 16 GB disk. At 720 awake hours per month, the estimate was about $80 at 20% CPU use or $163 at full CPU use, including a $5 plan and assuming included allowances are available. Model use and other platform charges are extra. This is an illustrative estimate, not a bill or chosen deployment. Revalidate pricing at https://developers.cloudflare.com/containers/platform/pricing/ and capacity at https://developers.cloudflare.com/containers/platform/limits/ before any purchase or provisioning.

## Suggested next milestones, not implemented

1. Validate external-provider setup with a narrowly scoped test: API billing/access, Cloudflare secrets and supported role/model mappings. The audited bindings had only the admin secret. Chat subscriptions alone do not establish API access. Do not infer that a user's statement about having accounts means keys are configured.
2. Repair remaining trust and control defects: kill-switch enforcement, retry/repair limits, truthful grounding and stale readout schema. The completion-status fix addresses only one defect.
3. Build the request-preparation handoff and one permitted repository execution path. Prove a small edit, test/fix loop, restart recovery and inspectable reviewed change.
4. Prove result delivery and required approval handling, then memory retrieval and evaluated skill reuse.

The user asked for clear intended architecture and sprint-style guidance. These are proposed milestones; there is no newly approved implementation sprint or full sprint package yet. The next session should start with the catalog and agree on the next narrow slice rather than assume all infrastructure is ready.

## Continuation boundaries

Context folder: `/Users/neelwork/Documents/Codex/agent-factory`, separate from the implementation checkout and not automatically synced to Claude, GitHub or a phone. This handoff and evidence copy are saved locally; they have not been pushed to GitHub. No new session was created. The original audit and imported sources were preserved.

Follow current global instructions and this project's AGENTS.md. No Shopify access without fresh specific consent; never access the prohibited Gmail account. Preserve skill holds, independent review requirements, one integration owner and worktree-ref validation. Do not execute historical bootstrap instructions or evidence scripts merely because they are present. No usage/runtime stop budgets or unauthorized credit purchase/reset. The user prefers simple explanations, one piece at a time, diagrams where useful, no em dashes, and silent written delivery for routine voice tasks.
