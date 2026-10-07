# Agent Factory: purpose, live inventory and architecture gap

Verified on 11 September 2026 through the Cloudflare and GitHub connectors. Main inventory snapshot: 06:19 UTC.

**You have a deployed prototype for coordinating model calls, with persistent storage and scheduled activity. You do not yet have a demonstrated system that takes an idea, builds software, checks it and delivers a working product.**

This assessment compares the imported Wealth design, the private GitHub repository, the deployed Worker's own downloaded code, live resource settings and read-only D1 queries. It does not treat the old documents or a green build as proof that the whole factory works.

## What you meant to build

Agent Factory is your reusable software-building team. You describe a product; a coordinator divides the work; builders make changes; separate reviewers check them; the system remembers decisions and retains tested methods for later projects.

It is infrastructure for building multiple SaaS products. Mint City is a separate product, with its own runtime and data.

```mermaid
flowchart TD
  You["You describe a product in Claude or Codex"] --> Handoff["Hand over a scoped job"]
  Handoff --> Manager["Coordinator divides the work"]
  Manager --> Build["Builder edits code"]
  Build --> Check["Independent code and visual checks"]
  Check -->|"Fix needed"| Build
  Check --> Deliver["Reviewed product change"]
  Notebook["Shared notebook: decisions, tasks and evidence"] <--> Manager
  Skills["Library of tested procedures"] --> Build
  Deliver --> Learn["Evaluate lessons before saving them"]
  Learn --> Skills
```

Cloudflare would keep coordination and records online. GitHub holds code and version history. AI providers supply reasoning. A coding environment supplies the ability to edit files, run tests and produce a change. Claude or Codex can be the front door, but handing over a job does not transfer an existing desktop chat or its tool permissions to the hosted worker.

The design sources are the imported **Always-on Factory Plan**, **Agent Mesh Architecture**, and **Grounding and Knowledge Base** documents under `/Users/neelwork/Documents/Codex/agent-factory/sources/wealth`. The later **Control Plane V2** document changes parts of the original design.

## Resources actually connected to the factory

Cloudflare account ID: `d9144eaf15753b4efcf763ef7d796d4d`.

“Exists” means the management API returned the resource. “Bound” means the deployed Worker configuration connects to it. Neither alone proves that a feature completes successfully.

| Service | Exact name or identifier | Purpose | What is verified |
| --- | --- | --- | --- |
| Worker | Name/API script ID: `agent-factory`; tag: `39772ddb5a96494796b9ddd485cb7510` | Request handler and scheduled entry point | Exists; deployed via Wrangler; fetch and scheduled handlers present. Latest listed deployment is 6 September. |
| D1 | `agentcontrolplane1`; UUID `f7c41072-0d4d-4329-abf2-f735de8c59ac` | Jobs, skills, facts and shared records | Exists and bound as `CONTROL_DB`. Direct schema query found 16 application tables. |
| R2 | `agent-factory-artifacts` | Larger task outputs and summaries | Bucket exists and is bound as `ARTIFACTS`. D1 contains 12 artifact pointers; object contents were not independently read. Bucket name is its practical identifier. |
| Durable Objects | Namespace `agent-factory_FactoryAgent`; ID `db0eab1b6cc84722869eeadd1c15246d` | Per-helper health counters and alarms | Exists, uses SQLite, bound as `AGENT`, class `FactoryAgent`. This is a namespace ID, not an individual helper ID. |
| Workflows | `agent-factory-controller`; ID `f0c39786-4068-413c-bbb9-591f17849457` | Resume task execution across steps | Exists, bound as `CONTROLLER`, class `ControllerWorkflow`. API reports 3 complete instances and none running. Workflow instance count is different from D1 run count. |
| Workers AI | Binding `AI` | Hosted model calls | Binding present. D1 records 3 API-labelled calls through Workers AI. No new inference was triggered for this assessment. |
| Browser Rendering | Binding `BROWSER` | Intended screenshots for visual review | Binding present. No review rows or screenshot artifact pointers exist. Successful screenshot/review execution is unproven. |
| Analytics Engine | Dataset `agent_factory_tokens`; binding `TOKEN_METRICS` | Model usage telemetry | Dataset name is confirmed in deployed version bindings. Query through the connector failed; stored telemetry was not verified. |
| Cron Trigger | `*/15 * * * *` on `agent-factory` | Check for pending jobs every 15 minutes | Schedule exists. This is configuration, not proof every invocation succeeds. |
| Workers Logs | Observability on `agent-factory` | Invocation logs | Persistent invocation logs enabled. Logpush and traces disabled. |

The enabled workers.dev address derived from the verified script and account subdomain is `https://agent-factory.ndthapar.workers.dev`. Direct read-only probes to its health and readout routes both received HTTP 403 with Cloudflare code 1010 from this environment. Those probes did not establish application health or a route-specific error. No attempt was made to bypass that response.

Latest deployment ID: `ee8e26c8-a25a-48ac-b892-1f30b4cc9431`.  
Active version: `5fd48085-f1d1-4b4d-ab1d-f47d349c7b06`, serving 100% in that deployment.

## Other resources in the same account

These exist, but they are not bindings of the factory Worker.

| Service | Name | Identifier |
| --- | --- | --- |
| Worker | `mint-city-auth-mock` | Script tag `8abe71ee115344f2872f6005570383f1` |
| D1 | `mint-city-auth-mock` | `aef3fc76-5f85-45d5-b56e-2f9aa11f6aef` |
| D1 | `financejarvisdatabase1` | `3ca45dda-c2d5-4636-b457-e0214ac9a30a` |
| R2 | `financejarvisbucket1` | Bucket name |
| R2 | `finance-jarvis-catalog-1` | Bucket name |
| KV | `financejarivsworkspace1` | `0c4dffdeffda4b64bd2760c8206c0146` |

No Queues, Pages projects, Hyperdrive configurations, AI Gateways, container applications or Vectorize v2 indexes were returned by the corresponding account list endpoints. The factory has no Workers Builds triggers or recorded builds. This is a scoped inventory of the listed services, not a claim to have inspected every Cloudflare product or billing item.

## GitHub ground truth

The private repository is [ndthapar/agent-factory](https://github.com/ndthapar/agent-factory).

- Inspected default branch: `main`, commit [9994b60](https://github.com/ndthapar/agent-factory/commit/9994b60c9b98821232116cd9910135cac3dc7adc), dated 6 September.
- It contains Worker, controller, provider adapters, skills retrieval, review code, tests and Wrangler configuration.
- The [CI run for this commit](https://github.com/ndthapar/agent-factory/actions/runs/34036929534) succeeded. Its [workflow](https://github.com/ndthapar/agent-factory/blob/9994b60c9b98821232116cd9910135cac3dc7adc/.github/workflows/ci.yml) runs typecheck, lint, tests and a deployment dry run. It does not deploy.
- The README still says “not deployed” and describes 29 tables. Live deployment and the 16-table schema contradict those statements.
- The repository's [resource configuration](https://github.com/ndthapar/agent-factory/blob/9994b60c9b98821232116cd9910135cac3dc7adc/wrangler.jsonc) agrees with the factory resource bindings inspected.
- The deployed code has the same relevant controller, fact-handling and health-counter behavior inspected in the repository. There is no verified deployment-to-Git-commit attestation, so exact build equivalence is not claimed.

## What the live records demonstrate

| Evidence | Observed result | Meaning |
| --- | --- | --- |
| Runs and tasks | 9 runs, 9 tasks; task outcomes are 3 done and 6 failed | Run names are smoke, health and failure tests. No product-build run is recorded. |
| Run status | All 9 runs say done | Done currently means all tasks reached a terminal state, including failure. It is not a success verdict. |
| Reviews | 0 | No recorded independent review cycle. |
| Reporting | 9 report-skipped events | No delivered run report established. |
| Artifacts | 3 task-output pointers and 9 summary pointers | There is evidence of text-output storage, not a built SaaS application. |
| Model usage | 3 records, all Workers AI and API-labelled | Evidence of limited model-call activity. External providers were not exercised by this audit. |
| Facts | 2, both model-grounded | No tool-grounded fact is present in the inspected facts table. |
| Skills | 7 active rows; every uses/wins/fails counter is 0 | Procedures exist. Their counters do not demonstrate evaluated reuse or improvement. |
| Memory | 20 pinned records | Persistent knowledge exists. Its presence does not mean the hosted runner uses it. |
| Failure lessons | 17 anti-pattern records | Stored lessons exist; the deployed runner has no direct retrieval of them. |
| Health events | 48 agent-unhealthy events, latest on 11 September | A test-related unhealthy state is still producing alarms after the test runs ended. |
| Scope and switch | Allowed scopes: agent-mesh and finance-jarvis; switch value: on | The schema references the allowed-scope table. Deployed first-party code does not read the kill-switch table. |

The database list API returned `num_tables: 0` even though the direct schema query found 16 application tables. The direct query is the evidence used here. No finance-domain or Mint City table contents were queried.

## Distance from the intended architecture

| Intended capability | What exists today | Missing part or defect |
| --- | --- | --- |
| Give one goal and get a plan | API accepts a goal plus an already-written tasks array | Automatic goal decomposition is not implemented in the inspected Worker. A controller model route exists, but the controller does not use it to plan. |
| Builders change software | Controller sends a prompt to a model and saves returned text | No first-party tool-call execution loop, repository editing, sandbox build runner or PR creation. No container application was found. |
| Helpers work together | Tasks have roles and leases; a Workflow processes them | The inspected controller executes its claimed tasks sequentially. Full agent collaboration is not established. |
| Useful shared memory | D1 has memory and failure lessons | The deployed first-party runner does not reference memory or anti-pattern tables, and does not supply retrieved context when building task prompts. |
| Skills become better with use | Keyword matching loads active skill bodies | No resource-reference loading, evaluation/promotion/demotion pipeline or counter update was found. The earlier evals table no longer exists. |
| Facts are verified | Source URL and confidence fields exist | The parser labels any supplied URL as tool-grounded without fetching it. Consolidation can label contradictory claims confirmed. Both defects were reproduced offline using deployed functions. |
| Independent code and visual review | Visual-review code, browser binding and review table exist | No recorded reviews; OpenAI/Google keys are absent from deployed bindings. The main runner has no code-diff review stage. Different provider families are not enforced by the visual-review path. |
| Failures stop safely | Leases and per-step retries exist | Lease reaping has no attempt ceiling; run completion includes failed tasks; the kill switch is not read. Repair rounds are counted per task while fixes create new task IDs, so the intended chain-wide limit is not enforced. |
| Reviewed work reaches GitHub and deployment | Factory repo has successful CI | No connected Workers Builds trigger, production deploy in CI or product PR/build pipeline. |
| Results return to you | Report function exists | Report destination is empty and delivery secret is absent. All recorded reports were skipped. The code also does not check an email response's success status. |
| Several model providers are usable | Eight role mappings and four provider adapters exist | The deployed bindings contain only the admin token secret, with no Anthropic, OpenAI or Google API-key secrets. Stored model IDs were not validated against provider catalogs. |
| Cost/status readout stays current | Usage table and Analytics Engine binding exist | Deployed readout still queries subscriptions and cloud_bills, which are absent from the live control schema. This is a verified code/schema incompatibility, not a successful runtime reproduction. |

The most important trust defect is independent of model quality: the system can call something confirmed without checking that the claims agree or that the cited source was actually fetched.

## Smallest useful path forward

1. **Make status and controls truthful.** Enforce stopping, scope and retry policies; distinguish success, failure and partial completion; fix the stale schema contract and unsupported confidence labels.
2. **Connect one real coding path.** One permitted repository, one isolated coding environment and one small change that produces an inspectable PR.
3. **Prove the checks.** Independent code review plus tests; then a visual review that catches a deliberately introduced defect. Preserve evidence and make the repair limit apply to the whole chain.
4. **Prove delivery.** Confirm the approved change reached its intended environment and that its result notification was delivered.
5. **Add learning after the basic loop works.** Retrieve relevant memory, evaluate candidate skills and demonstrate a measured improvement on a repeated task.

These are proposed next milestones, not changes performed in this assessment. A completion percentage would imply a precision that the current evidence does not support.

## Verification and limits

All Cloudflare/GitHub investigation was read-only. D1 query receipts show zero rows written. No model run, alarm, deployment, new resource, skill execution or message delivery was triggered. Local evidence files and an offline verification harness were created.

The offline harness runs only the inspected pure fact functions copied from the deployed Worker, with no network, database or filesystem capability in their evaluation context. It reproduced two defects: an unfetched citation gets tool grounding; two opposite claims about the same subject get confirmed confidence.

Direct HTTP reachability was blocked with 403/1010. Analytics Engine query results were unavailable. R2 object contents, actual Browser Rendering success, provider credentials' validity, all possible Cloudflare services, and full end-to-end product delivery remain unverified. This is an architecture and implementation assessment, not an exhaustive penetration test.

Evidence: [resource inventory](evidence/cloudflare-resource-inventory.json), [live settings and deployments](evidence/live-settings-deployments.json), [database records](evidence/database-records.json), [counts](evidence/database-counts.json), [routing and schema](evidence/database-routing-schema.json), [deployed core code](evidence/deployed-core-sections.json), [code-reference scan](evidence/deployed-code-scan.json), [GitHub state](evidence/github-state.json), and [offline grounding verification](verify-grounding.mjs).

