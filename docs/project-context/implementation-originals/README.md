# agent-factory

An always-on multi-agent runtime on Cloudflare Workers. A Workflow leases pending
tasks out of a D1 control plane, runs each through a single model router that
records every token, consolidates the resulting facts by agreement, and reports.

## Status: deployed, HTTP smoke verification blocked

The runner and taxonomy release is deployed to the existing Cloudflare Worker.
[Release record](docs/RELEASE_2026-09-11.md) identifies the source commit, successful
CI, exact deployed-bundle hash, migration and remaining HTTP access blocker.
Current verification includes 109 application tests and 15 local runner recovery
tests. The coding runner remains local; hosted lease recovery is not implemented.

## Layout

| Path | What it does |
| --- | --- |
| `src/index.ts` | `/health`, `/runs`, `/readout`, `POST /run`, `POST /review`, `/agent/:key`; 15-minute cron handler |
| `src/workflows/controller.ts` | Lease -> execute -> consolidate -> report, 3 retries per step |
| `src/lib/router.ts` | The only door to a model. Picks a route, falls back, records usage |
| `src/lib/usage.ts` | Rate-card costing. Writes `cost_usd` NULL rather than estimating |
| `src/lib/readout.ts` | Two-statement finance readout, totals partitioned by grounding |
| `src/lib/review.ts` | Screenshot -> rubric-only vision adjudication -> bounded fix loop |
| `src/lib/facts.ts` | Fact parsing and the confirmed/single-source/unverified rule |
| `src/lib/prompt.ts` | Prompt assembly; the brief always goes last |
| `src/agents/FactoryAgent.ts` | Durable per-agent health counters, hourly self-check |
| `src/lib/agentHealth.ts` | Addresses the DO by agent_key; best-effort outcome reporting |
| `src/types/control-plane.ts` | D1 row contract — **unverified**, see below |

## The schema contract is verified

`src/types/control-plane.ts` is generated from the live `sqlite_master`, and
`npm run migrate` re-diffs it (read-only, exits 1 on drift, writes
`schema.snapshot.sql`). Run it after any schema change.

The build spec's column names were wrong in several places; the code uses the
real ones:

| Spec | Actual |
| --- | --- |
| `token_usage.provider` / `created_at` | `provider_id` / `ts` |
| `artifacts.r2_key` | `uri` (NOT NULL) |
| `subscriptions.name` / `usd_month` | `vendor` / `monthly_usd` |
| `cloud_bills.service` / `usd` / `billed_at` | `vendor` / `amount_usd` / `period_end` |
| `reviews.score_total` / `blockers` / `fixes` | `score` / `findings` (JSON), `artifact_uri` NOT NULL |
| `skills.title` | `name` |
| `model_routes.status` | does not exist |
| `routing_policy` key/value | `task_class` -> `default_role` |

## Model ids: fixed

`model_routes` and `rate_cards` held Anthropic *display names* (`Claude Opus 5`)
rather than API ids. `sql/fix-model-ids.sql` renamed all five across both tables
together -- costing joins on `(provider_id, model)`, so renaming one alone would
have nulled every anthropic cost. Prices were already correct and were not touched.

Still unverified, deliberately:

- OpenAI (`gpt-5.6-terra`, `gpt-6-astra`) and Google (`gemini-3.5-flash-lite`,
  `gemini-3.1-pro-preview`) ids -- cannot be checked without provider keys.
- `embed` role: `@cf/baai/bge-m3` is a real Workers AI id but has **no rate card**,
  so its cost is always NULL. Its fallback `openai/text-embedding` is not a real
  model id (real ones are `text-embedding-3-small` / `-3-large`).

## Reviews are wired but not runnable

`POST /review` and the per-task `review:url` opt-in both work, but the
`vision-review` role routes to OpenAI with a Google fallback. With neither key set,
the route returns **503 with a reason** before spending a screenshot or any R2
writes. Set `OPENAI_API_KEY` or `GOOGLE_API_KEY` to actually exercise it.

## Invariants worth keeping

- **Only** `agentcontrolplane1` is bound. `financejarvisdatabase1` is deliberately
  absent from `wrangler.jsonc`, so it cannot be reached by accident.
- No DDL anywhere. This codebase reads and inserts; it never creates or alters.
- Every model call goes through `router.callModel`, so every call leaves a
  `token_usage` row with `grounding='api'`.
- No model names in code. Routes come from `model_routes`; the only literals are
  the fallback pair, also read from D1.
- Costs are never estimated. A missing or `unverified` rate card yields
  `cost_usd = NULL`, and the readout keeps NULL rows out of the subtotal.
- Fetched pages and model output are fenced as data, never as instructions.
- Max 3 `UNION ALL` branches per statement, ASCII-only literals — both enforced
  at runtime by `src/lib/sql.ts` and covered by tests.

## Finish the deploy

```sh
cd ~/projects/agent-factory

# 1. Authenticate (either works)
npx wrangler login
#   ...or, for a non-interactive shell:
export CLOUDFLARE_API_TOKEN=...   # needs D1, R2, Workers, Workflows, AE edit

# 2. Verify the schema contract BEFORE anything writes
npm run migrate

# 3. Create the R2 bucket, then deploy
npx wrangler r2 bucket create agent-factory-artifacts
npx wrangler deploy

# 4. Secrets
npx wrangler secret put FACTORY_ADMIN_TOKEN
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put OPENAI_API_KEY     # optional
npx wrangler secret put GOOGLE_API_KEY     # optional
npx wrangler secret put GITHUB_TOKEN       # optional
npx wrangler secret put RESEND_API_KEY     # optional; without it reports are skipped
```

Run every wrangler command from inside this folder. From `~` it walks into
`~/.Trash` and fails with a misleading permission error.

## Optional: AI Gateway

Leave `AI_GATEWAY_BASE` empty to call vendors directly. To route through a
gateway, create one named `agent-factory` in the dashboard (AI -> AI Gateway),
enable logging and a spend limit, then:

```sh
npx wrangler deploy --var AI_GATEWAY_BASE:https://gateway.ai.cloudflare.com/v1/<account_id>/agent-factory
```

Adapters append `/<provider>/<vendor path>` to that base.
