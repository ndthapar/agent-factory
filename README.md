# agent-factory

An always-on multi-agent runtime on Cloudflare Workers. A Workflow leases pending
tasks out of a D1 control plane, runs each through a single model router that
records every token, consolidates the resulting facts by agreement, and reports.

## Status: built, not deployed

Everything that can be built without Cloudflare credentials is done and green
(typecheck, lint, 32 tests, `wrangler deploy --dry-run`). Deploy, secrets and the
smoke test are **blocked**: this machine has no wrangler OAuth config and no
`CLOUDFLARE_API_TOKEN`. See "Finish the deploy" below.

## Layout

| Path | What it does |
| --- | --- |
| `src/index.ts` | `/health`, `/runs`, `/readout`, `POST /run`; 15-minute cron handler |
| `src/workflows/controller.ts` | Lease -> execute -> consolidate -> report, 3 retries per step |
| `src/lib/router.ts` | The only door to a model. Picks a route, falls back, records usage |
| `src/lib/usage.ts` | Rate-card costing. Writes `cost_usd` NULL rather than estimating |
| `src/lib/readout.ts` | Two-statement finance readout, totals partitioned by grounding |
| `src/lib/review.ts` | Screenshot -> rubric-only vision adjudication -> bounded fix loop |
| `src/lib/facts.ts` | Fact parsing and the confirmed/single-source/unverified rule |
| `src/lib/prompt.ts` | Prompt assembly; the brief always goes last |
| `src/agents/FactoryAgent.ts` | Durable per-agent health counters, hourly self-check |
| `src/types/control-plane.ts` | D1 row contract — **unverified**, see below |

## The schema contract is unverified

`src/types/control-plane.ts` was written from the column names in the build spec,
**not** from `sqlite_master`, because wrangler could not authenticate. Before
trusting a single INSERT:

```sh
npm run migrate   # read-only introspect + diff; exits 1 on drift
```

It writes `schema.snapshot.sql` and fails loudly on any missing table or column.
The `subscriptions` and `cloud_bills` column names carry the highest drift risk —
they are pure inference from the readout spec.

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
