# Ground-truth catalog, 11 September 2026

The [full pre-fix assessment](../evidence/2026-09-11/audit/ASSESSMENT.md) catalogs the original findings, resource IDs and architecture comparison. The [later release receipt](../evidence/2026-09-11/agent-factory-release-2026-09-11.json) supersedes its old deployment and completion-status findings. Read [project memory](PROJECT_MEMORY.md) for current handoff status.

This folder contains 29 byte-verified copies of audit files and release records. [Copy manifest](../evidence/2026-09-11/COPY_MANIFEST.json) records each original path and SHA-256. The original audit's own [hash manifest](../evidence/2026-09-11/audit/SHA256_MANIFEST.json) is preserved. Hashes verify copied bytes, not the eternal truth of a snapshot.

## Resources identified

| Service | Name / identifier | Evidence and limitation |
| --- | --- | --- |
| Cloudflare account | `d9144eaf15753b4efcf763ef7d796d4d` | Management API inventory snapshot. |
| Worker | `agent-factory`; tag `39772ddb5a96494796b9ddd485cb7510` | Exists and updated by the recorded release. |
| D1 | `agentcontrolplane1`; `f7c41072-0d4d-4329-abf2-f735de8c59ac` | Bound as CONTROL_DB; direct schema query found 16 application tables. |
| R2 | `agent-factory-artifacts` | Bound as ARTIFACTS; 12 D1 pointers, object contents not independently read. |
| Durable Objects | `agent-factory_FactoryAgent`; `db0eab1b6cc84722869eeadd1c15246d` | Namespace, not an individual agent ID; AGENT binding. |
| Workflow | `agent-factory-controller`; `f0c39786-4068-413c-bbb9-591f17849457` | CONTROLLER binding; 3 complete instances at snapshot. |
| Workers AI | AI binding | Three stored model-usage records; no fresh inference in audit. |
| Browser Rendering | BROWSER binding | Configured; successful screenshot/review path not established. |
| Analytics Engine | `agent_factory_tokens`; TOKEN_METRICS binding | Configured; telemetry query unavailable. |
| Cron | `*/15 * * * *` | Configured every 15 minutes; configuration does not prove successful runs. |
| Logs | Worker observability | Persistent invocation logs enabled; traces and Logpush disabled. |

See [resource inventory](../evidence/2026-09-11/audit/evidence/cloudflare-resource-inventory.json), [extra resources](../evidence/2026-09-11/audit/evidence/extra-resources.json), and release receipt for settings. Other account resources, including Mint City and Finance Jarvis, are listed separately in the assessment and are not factory bindings. No container applications, Queues, Pages, Hyperdrive, AI Gateways or Vectorize v2 indexes were returned by the checked endpoints. This is not an exhaustive inventory of every Cloudflare product.

## Findings and evidence

| Finding | Status at handoff | Evidence |
| --- | --- | --- |
| Nine test runs: three successful tasks, six failed tasks, all runs labelled done | Historical records unchanged; completion logic fixed and deployed | [Records](../evidence/2026-09-11/audit/evidence/database-records.json), release receipt |
| Four failures before model call from missing role route; two unavailable-model failures | Recorded failures, not fresh provider tests | Records and [routing/schema](../evidence/2026-09-11/audit/evidence/database-routing-schema.json) |
| 16 application tables, contrary to README's 29 | Live schema verified during audit; README drift remains | Routing/schema; [GitHub snapshot](../evidence/2026-09-11/audit/evidence/github-state.json) |
| README said not deployed despite deployed Worker | Historical documentation mismatch | GitHub snapshot and release receipt |
| Prepared job API exists; automatic planning and chat-to-job handoff absent | Open; formatting requirement documented | [Core code](../evidence/2026-09-11/audit/evidence/deployed-core-sections.json), ARCHITECTURE.md |
| No coding tool loop, repository editing, sandbox runner or product PR pipeline found | Open | Core code, [reference scan](../evidence/2026-09-11/audit/evidence/deployed-code-scan.json), inventory |
| Seven skills, zero use/win/fail counters; no evaluation/promotion pipeline | Stored procedures, no proven learning | [Counts](../evidence/2026-09-11/audit/evidence/database-counts.json), records, reference scan |
| Twenty pinned memory records and 17 anti-patterns not retrieved by first-party runner | Open | Counts, records, reference scan |
| Unfetched source URL gets tool grounding; contradictory claims can become confirmed | Reproduced offline; not fixed | [Reproduction result](../evidence/2026-09-11/audit/evidence/grounding-verification-result.json), preserved verify-grounding.mjs |
| Zero reviews; independent code review path absent; visual repair-chain limit ineffective | Open | Counts, [review code](../evidence/2026-09-11/audit/evidence/deployed-review-tail.json), reference scan |
| Kill switch not read; lease retry ceiling absent; lingering unhealthy alarms | Open | Core code, reference scan, records; 48 unhealthy events at snapshot |
| Nine skipped reports; destination empty and delivery secret absent; send response unchecked | Delivery unproven; fix only aligned report status wording | Records, settings, core code, release receipt |
| External provider adapters exist, but API-key secrets absent from audited bindings | Open setup and compatibility verification | [Settings](../evidence/2026-09-11/audit/evidence/live-settings-deployments.json), routing/schema |
| Readout references removed subscriptions/cloud_bills tables | Code/schema incompatibility, not reproduced as live route response | Core code, routing/schema |
| Direct health/readout probes returned HTTP 403 / Cloudflare 1010 | Application health unresolved; no bypass attempted | [HTTP probes](../evidence/2026-09-11/audit/evidence/http-probes.json) |
| Released bundle exactly matches tested local build | Verified at deployment; no new end-to-end run | Release receipt and verification summary |

Application tables: `anti_patterns`, `artifacts`, `events`, `facts`, `kill_switch`, `memory`, `model_routes`, `projects`, `providers`, `rate_cards`, `reviews`, `runs`, `scope_allow`, `skills`, `tasks`, `token_usage`. The list API's num_tables value conflicted with direct SQL; the direct schema query is used. Scope entries observed were agent-mesh and finance-jarvis; registry entries are not permission grants.

## What has not been proven

Successful unattended product delivery, fresh post-release job execution, R2 object contents, Browser Rendering success, external API credential validity, every account service, Analytics Engine stored telemetry and notification delivery remain unverified. No database backfill, new credential, container, skill execution, product deployment or provider test was performed by this documentation handoff. An assessment, bound service, test suite or deployment receipt does not establish those outcomes.
