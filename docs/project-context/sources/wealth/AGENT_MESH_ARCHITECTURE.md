# Agent Mesh — multi-agent architecture (control plane on Cloudflare D1)

Created 2026-09-06. Supersedes ad-hoc "spawn 3 agents and hope" pattern used in the 0DTE and FDA-catalyst runs.

## Bottom line

| Question | Answer |
|---|---|
| Where do agents run? | **Cowork subagents today** (Tier 1). Workers + Durable Objects only for the always-on / low-latency slices (Tier 2). |
| What stops context overlap? | A `tasks` row per agent with `brief` + `scope_in` + `scope_out` + `output_contract` + `call_budget`. Agents read only their row. |
| What makes it async? | Lease-based claiming (`status=pending -> leased`) + controller polls `tasks` instead of blocking. Runs survive session death. |
| Where does state live? | **New D1 `agentcontrolplane1`** (`f7c41072-0d4d-4329-abf2-f735de8c59ac`). Control plane only — zero domain data. |
| Where does domain data live? | One D1 per project, registered in `projects`. Finance stays in `financejarvisdatabase1`. |
| How do I switch AI vendors later? | `UPDATE model_routes SET provider_id=..., model=...`. No agent names a vendor; agents request a *role*. |

## Tier 1 vs Tier 2 — pro/con

| | **Tier 1: Cowork subagents + D1** | **Tier 2: Workers + Durable Objects + Workflows** |
|---|---|---|
| Deploy needed | None. Live today. | First Worker deploy required — Wrangler on the Mac or GitHub -> Workers Builds. Neither exists yet; the Cowork sandbox cannot reach Cloudflare. |
| Tool access | Full: Robinhood, Options Visualizer, Shopify, Era, WebSearch, Drive, skills | **None of those MCPs.** A Worker must call raw vendor APIs itself. This is the single biggest loss. |
| Always-on | No. Runs only while a session or scheduled task is live | Yes. Cron triggers, no human, no browser |
| Latency | Seconds-to-minutes per agent turn | Sub-second hot path possible |
| Isolation | By convention — the brief is the only context | By construction — one Durable Object per agent, own SQLite, single-threaded |
| Retries / resume | Manual (re-lease the task) | Workflows gives durable steps, sleep, automatic retry |
| Parallelism | Bounded by the session (practically 3-8 agents) | Effectively unbounded |
| Cost | $0 (D1 free tier) | Workers Free plan covers SQLite-backed Durable Objects and Workflows (docs verified 2026-09-06). Queues: assume Paid, unverified. LLM calls need your own API keys and spend. |
| Maintenance | Zero — matches your "nothing I have to run myself" rule | You own code, deploys, secrets, logs. **This is the rule you would be breaking.** |
| Failure mode | Agent returns junk; you re-run | Silent 3am failure; you find out from a bad fill |

**Verdict:** Tier 1 is the runtime. Tier 2 earns its place only where a job must run with nobody at a keyboard, or in under a second. Today that is exactly two candidates: the 0DTE hot path, and scheduled market/data pulls. Everything else stays Tier 1.

## What was built today

D1 `agentcontrolplane1` — `f7c41072-0d4d-4329-abf2-f735de8c59ac`

| Table | Purpose |
|---|---|
| `projects` | Registry: project -> its own D1 / R2 / KV. Seeded: agent-mesh, finance-jarvis (active); trading, card-tech, hsg-kitchen (planned) |
| `runs` | One row per orchestrated job: goal, controller, status, stop_condition |
| `tasks` | One row per agent. Carries the brief and the anti-overlap contract. Lease columns make claiming atomic |
| `facts` | The consolidated fact ledger — subject, claim, value, as_of, confidence (unverified / single-source / confirmed), source_url |
| `state` | Blackboard, `(scope,key)` with `version` for optimistic concurrency |
| `memory` | Durable, vendor-neutral memory: architecture, procedures, constraints, decisions. Scope = global or project_id |
| `messages` | Async mailbox between controller and agents |
| `artifacts` | Pointers only (r2://, project://, https://) — never blobs |
| `providers` / `model_routes` | The AI-vendor swap layer |
| `events` | Audit trail |

## The anti-overlap contract

Every `tasks` row must fill all five or the agent does not launch:

| Field | Rule |
|---|---|
| `brief` | The **only** context the agent receives. No conversation history, no other agent's output |
| `scope_in` | What it owns, stated as questions it must answer |
| `scope_out` | What it must NOT touch, naming the sibling agent that owns it |
| `output_contract` | Exact return shape. Facts as rows, not prose |
| `call_budget` | Hard cap on tool calls. Agent stops and reports partial rather than looping |

Enforcement: agents write **only** to `facts`, `artifacts`, `messages`. They never edit `state` or each other's rows. The controller is the only writer of consolidated truth.

## Controller loop

```sql
-- 1. open the run
INSERT INTO runs (run_id,project_id,goal,controller,stop_condition,max_agents)
VALUES ('run_2026_09_06_a','trading','...','cowork-main','all tasks done or 25 min',4);

-- 2. one row per agent
INSERT INTO tasks (task_id,run_id,agent_key,role,brief,scope_in,scope_out,output_contract,call_budget,deadline_at)
VALUES (...);

-- 3. agent claims atomically (no two agents get the same slice)
UPDATE tasks SET status='leased', lease_owner=?, lease_expires_at=datetime('now','+20 minutes'),
       attempts=attempts+1, started_at=datetime('now')
WHERE task_id=? AND status='pending';

-- 4. agent emits findings
INSERT INTO facts (run_id,task_id,agent_key,subject,claim,value_num,unit,as_of,confidence,source_url) VALUES (...);

-- 5. controller polls (async, non-blocking)
SELECT agent_key,status,attempts,lease_expires_at FROM tasks WHERE run_id=?;

-- 6. reap dead leases
UPDATE tasks SET status='pending', lease_owner=NULL
WHERE run_id=? AND status='leased' AND lease_expires_at < datetime('now');

-- 7. consolidate
SELECT subject, claim, confidence, count(DISTINCT agent_key) AS agents, group_concat(source_url,' | ')
FROM facts WHERE run_id=? GROUP BY subject, claim ORDER BY subject;
-- agents >= 2 and both primary-sourced => confirmed; else single-source, cited inline
```

Consolidation rule, unchanged from the landscape-sweep recipe: **mark UNVERIFIED, never drop.**

## AI-vendor portability

No agent, prompt or Worker names a vendor. It names a **role**.

| Role | Today | Fallback |
|---|---|---|
| controller | anthropic / claude-opus-5 | openrouter / auto |
| deep-research | anthropic / claude-opus-5 | openrouter / auto |
| cheap-extract | workers-ai / TBD | openrouter / auto |
| code | anthropic / claude-opus-5 | openrouter / auto |
| embed | workers-ai / TBD | openai / TBD |

Switching vendors = one `UPDATE model_routes`. What does **not** port automatically, and must be accepted up front:

| Ports cleanly | Does not port |
|---|---|
| `facts`, `state`, `memory`, `runs`, `tasks` (plain SQL over HTTP) | Claude-specific MCP connectors (Robinhood, Options Visualizer, Era, Shopify) |
| Briefs and output contracts (plain text) | Claude skills, Cowork subagents, claude.ai project docs |
| Provider routing | Personal memory store (Claude-only) |

That is why `memory` exists in D1 as well as in Claude's own store: the D1 copy is the one a future non-Claude controller can read.

## Memory layers — what lives where

| Layer | Store | Contents | Portable |
|---|---|---|---|
| Personal | Claude memory | who Neel is, working preferences | No |
| Architecture / procedure | **D1 `memory`** | this doc's rules, reusable recipes, decisions | **Yes** |
| Long-form reports | claude.ai project docs | analyses, catalyst lists, learnings | No (export needed) |
| Live run state | D1 `runs` / `tasks` / `facts` / `state` | in-flight work | Yes |
| Bulk artifacts | R2 | option-chain dumps, CSVs | Yes |

## Migration path to Tier 2 (only when a gate is hit)

| Gate | Trigger | Build |
|---|---|---|
| G1 | A run must continue with no session open | Worker + cron trigger that leases `tasks` and calls the routed model directly |
| G2 | Two agents must coordinate mid-run in real time | One Durable Object per `agent_key`, DO holds working set, D1 holds committed facts |
| G3 | A job needs durable retry / sleep / multi-day | Cloudflare Workflows |
| G4 | Hot path under 1s (0DTE) | Worker on the edge, no LLM in the loop — rules only, LLM sets parameters out-of-band |

Prerequisite for all four: a deploy path. Cheapest is a GitHub repo + Workers Builds (`api.github.com` is reachable from the sandbox; needs a fine-grained PAT or a GitHub connector — neither exists yet).

## Assumptions and not-verified

| Assumption | Matters because | If wrong |
|---|---|---|
| D1 free tier absorbs this volume | Whole control plane sits on it | Rows are tiny; prune `events`/`messages` monthly |
| Cowork subagents can call the D1 MCP | Tier 1 depends on agents writing facts themselves | Fallback: agents return structured text, controller does the INSERTs |
| Queues requires Workers Paid | Only affects Tier 2 shape | Unverified 2026-09-06. Durable Objects + Workflows cover the need anyway |
| Workers Free covers SQLite-backed DOs and Workflows | Tier 2 cost | Verified against Cloudflare docs 2026-09-06 |

Sources: [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Workflows pricing](https://developers.cloudflare.com/workflows/reference/pricing/)

## Companion doc

Grounding policy, tool-recipe store and skill library: `claude/GROUNDING_AND_KNOWLEDGE_BASE.md` (research-backed, 2026-09-06). Those tables live in the same control-plane D1.

