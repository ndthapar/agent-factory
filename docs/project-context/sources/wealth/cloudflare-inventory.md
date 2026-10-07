# Cloudflare — inventory, D1 schema & tool shorthands

Single Cloudflare account (Neel). Last verified **2026-09-09**.

> **Corrected 2026-09-09.** The 2026-09-06 version of this doc said zero Workers were deployed and that `agentcontrolplane1` had 17 tables. Both were wrong within hours of being written. Current control-plane truth lives in `claude/CONTROL_PLANE_V2.md`; read that first.

## Why D1 matters: it is the device-independent state layer

The Cowork sandbox cannot reach Cloudflare directly, so **D1 over the MCP connector is the read-write data plane Claude has**, and it routes through claude.ai rather than any device. Anything that must survive a session or be readable from a phone goes in D1.

KV and R2 connector tools cover namespace and bucket management only. There are no key or object read/write tools. Only a deployed Worker can write KV keys or R2 objects.

## Live resources

| Product | Name | ID | State |
|---|---|---|---|
| D1 | `financejarvisdatabase1` | `3ca45dda-c2d5-4636-b457-e0214ac9a30a` | 5 tables, backfilled. Finance domain data |
| D1 | `agentcontrolplane1` | `f7c41072-0d4d-4329-abf2-f735de8c59ac` | **16 tables (was 27, cut 2026-09-09)**. Control plane only, no domain data |
| D1 | `mint-city-auth-mock` | `aef3fc76-5f85-45d5-b56e-2f9aa11f6aef` | Created 2026-09-09 by card-business work. **Not registered in `projects`.** Register it or delete it |
| KV | `financejarivsworkspace1` (typo: "jarivs") | `0c4dffdeffda4b64bd2760c8206c0146` | empty |
| R2 | `financejarvisbucket1` | — | empty, ENAM |
| R2 | `finance-jarvis-catalog-1` | — | empty, ENAM |
| R2 | `agent-factory-artifacts` | — | created 2026-09-06, holds Worker artifacts |
| Workers | **`agent-factory`** | `39772ddb5a96494796b9ddd485cb7510` | **Deployed and running.** Created 2026-09-06 12:46 UTC, hand-deployed with Wrangler. Zero recorded builds, so no CI and no rollback path |
| Hyperdrive | none | — | 0 |

**Rule: one D1 per project.** The `projects` table is the registry of what exists. The `scope_allow` table is permission, and they are not the same thing. Never add a project's tables to another project's database.

## D1 schema — `agentcontrolplane1` after the 2026-09-09 cut

| Group | Tables | Purpose |
|---|---|---|
| Permission | `scope_allow`, `kill_switch` | Beta guard: `agent-mesh` and `finance-jarvis` only, enforced by a foreign key from `runs.project_id`. Kill switch is the client-enforced off switch |
| Registry | `projects` | Project to its own D1 / R2 / KV. Listing a project here does not grant it access |
| Orchestration | `runs`, `tasks`, `events` | One run per job, one task per agent with lease-based claiming, audit trail |
| Truth | `facts`, `artifacts` | Graded fact ledger, pointers to blobs |
| Portability | `memory`, `providers`, `model_routes` | Vendor-neutral memory (20 rows), role to provider/model routing. **Do not drop `model_routes`:** it is the vendor-swap mechanism, and the Worker reads it at runtime |
| Knowledge base | `skills`, `anti_patterns` | Promoted procedures and recurring failures |
| Cost | `rate_cards`, `token_usage` | Per-million rates and the usage ledger. The only place a spend ceiling can be enforced |
| Retiring | `reviews` | Goes with the review-feature fix |

Dropped 2026-09-09: `state`, `messages`, `evals`, `verification_policy`, `routing_policy`, `tool_recipes`, `tool_bindings`, `voice_profile`, `voice_exemplars`, `channels`, `campaigns`, `subscriptions`, `cloud_bills`. The last seven with content were folded into `memory` as pinned rows first, under keys `risk-tiers`, `routing-policy`, `tool-recipes`, `tool-bindings`, `subscriptions`, `voice-profile`, `marketing-channels`.

## D1 schema — `financejarvisdatabase1` (unchanged)

| Table | Purpose | Key columns |
|---|---|---|
| `budget_limits` | Weekly caps, editable | `category` PK, `weekly_cap`, `note`. Row `TOTAL_WEEKLY` = 585 |
| `budget_checks` | One row per scheduled budget check | `id`, `ran_at`, `slot`, `status` (GREEN/YELLOW/RED), `reason`, `bofa_balance`, `cards_total`, `cards_over`, `day_spend`, `week_spend`, `week_cap`, `raw` |
| `check_categories` | Per-category detail for a check | `check_id` FK, `category`, `spent`, `cap` |
| `monthly_actuals` | Backfilled Jun-Aug 2026 truth | PK (`month`,`flow`,`category`), `amount`. 80 rows. Outflows negative |
| `events` | Decisions and one-off actions | `happened_on`, `kind`, `detail`, `dollars_mo` (negative = saving) |

## Tool shorthands

Prefix `CFDP` = `mcp__Cloudflare_Developer_Platform__`

| Task | Call |
|---|---|
| **Run SQL (the main one)** | `CFDP d1_database_query` with `{database_id, sql}`. Multi-statement works, semicolon separated, one result object per statement. Finance = `3ca45dda-...`; control plane = `f7c41072-...` |
| Schema check | same, `sql: "SELECT name,type FROM sqlite_master ORDER BY type,name;"` |
| List D1 / KV / R2 / Hyperdrive | `CFDP d1_databases_list` / `kv_namespaces_list` / `r2_buckets_list` / `hyperdrive_configs_list`, no args |
| New project database | `CFDP d1_database_create {name}`, then INSERT a `projects` row, then a `scope_allow` row only if Neel authorizes access |
| Workers | `CFDP workers_list`, `CFDP workers_get_worker_code {scriptName}` |
| Build history | `mcp__cloudflare-builds__workers_builds_list_builds {workerId}` |

## Hard constraints (verified, do not re-test)

- **Foreign keys are enforced.** Verified 2026-09-09: inserting a `runs` row with a `project_id` absent from `scope_allow` returns `FOREIGN KEY constraint failed`. This is what the beta scope guard is built on.
- **`CREATE TRIGGER` does not work over the connector.** The endpoint splits SQL on semicolons, and a trigger body contains them, so it fails with `incomplete input`. Use foreign keys or CHECK constraints instead. This is why the scope guard is an FK.
- **Compound SELECT has a low term limit.** A `UNION ALL` chain of about 14 or more `SELECT` terms fails with `too many terms in compound SELECT`. Use one row of scalar subqueries instead: `SELECT (SELECT COUNT(*) FROM a) a, (SELECT COUNT(*) FROM b) b, ...`.
- **A failing statement rolls back the whole batch.** A typo in the final `SELECT` of a multi-statement call discards the successful INSERTs before it. Verify table names before batching writes.
- **No deploy tool in any connector.** `cloudflare-builds` reads build history only. Deploying needs Wrangler on Neel's Mac, the dashboard editor, or a Git push into Workers Builds. The 2026-09-06 `agent-factory` deploy was done by hand from the Mac; there is no `~/projects` folder, so the old path in these docs is wrong.
- **Sandbox egress blocks Cloudflare entirely**: `api.cloudflare.com`, `*.mcp.cloudflare.com`, `cloudflare.com`, `dash.cloudflare.com`, `workers.dev`. Never curl or run Wrangler against Cloudflare from Bash. Connectors work because they route through claude.ai.
- **`WebFetch` CAN reach Cloudflare-hosted URLs**, so a deployed Worker's public GET endpoints are readable from here. That cuts both ways: it is also why unauthenticated Worker routes are a real exposure, not a theoretical one.
- **Scheduled tasks bind their connector set at CREATION time.** `update_trigger` cannot add a connector. A task created before Cloudflare was connected can never write to D1; delete and recreate it.
- SQL gotcha: escape single quotes by doubling. Avoid non-ASCII arrows and emoji in string literals. `ALTER TABLE ... ADD COLUMN` and `CREATE INDEX IF NOT EXISTS` both work.

