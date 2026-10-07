# Always-on SaaS factory — architecture, roster, cost, build order

Research 2026-09-06: 7 agents (deepseek, cf, harness, routing, harnessio, uimkt + earlier ground/tools/format), isolated briefs, 15-22 web calls each. Everything below is either live in D1 `agentcontrolplane1` (`f7c41072-0d4d-4329-abf2-f735de8c59ac`) or a decision waiting on Neel. Companion docs: `AGENT_MESH_ARCHITECTURE.md`, `GROUNDING_AND_KNOWLEDGE_BASE.md`.

## 0. Decisions on the table

| # | Decision | My recommendation | Why |
|---|---|---|---|
| D1 | Deploy path | **GitHub App** installed on one repo (fallback: fine-grained PAT, Contents + Pull requests only) | Short-lived tokens, repo-scoped, no human account tied. Without this nothing deploys. |
| D2 | GitHub connector in Claude | **Add it** (claude.com/connectors/github) and enable it in this chat | None is connected now. Scheduled tasks bind connectors at creation — add before creating any factory schedule. |
| D3 | Workers plan | **Upgrade to Workers Paid, $5/mo** | Unlocks Workers AI DeepSeek V4, Logpush, 250 cron triggers, 10k subrequests, 30-day Workflow retention. Free-plan caps (10 ms CPU, 5 crons, 50 subrequests) kill an unattended loop. |
| D4 | Model keys | **Anthropic + OpenAI + Google API keys into AI Gateway BYOK** | Cross-family review is mandatory (evidence below). Three keys, one gateway, one bill view. |
| D5 | "DeepSeek's new setup" | **Skip DeepSeek Harness; use DeepSeek V4 Flash on Workers AI as the cheap tier** | The harness (`dsh`, Aug 2026 dev preview) is a local client runtime with breaking changes — not a Cloudflare feature. V4 weights hosted by Cloudflare avoid the China-API data-residency issue. |
| D6 | Harness.io role | **CI pipeline + HTTP callback to the controller; not the orchestrator** | Free-tier module limits are unverified on the pricing page. GitHub Actions carries the required checks; Harness adds AI review/policy if its free tier actually includes it — confirm in the dashboard. |
| D7 | Coding "hands" | **Claude Managed Agents on Cloudflare Sandboxes** (template repo exists) or Claude Code headless in GitHub Actions | Both zero-server. Sandbox pricing not public — start with Actions (2,000 free min/mo). |

## 1. What "DeepSeek's new setup" actually is

| Thing | What it is | Date | Use here? | Confidence |
|---|---|---|---|---|
| DeepSeek Harness (`dsh`) | MIT open-source agent harness, "everything is a plugin", runs locally via npx | Dev preview ~Aug 17 2026 | **No** — local client runtime, breaking changes, not deployable inside Cloudflare | confirmed |
| DeepSeek-V4-Pro | 1.6T MoE, 49B active, 1M context, agent-tuned | GA Aug 13 2026 | Maybe, via Workers AI | confirmed |
| DeepSeek-V4-Flash | 284B MoE, 13B active, 1M context | GA Jul 31 2026 | **Yes — cheap tier** via Workers AI | confirmed |
| Workers AI hosting of V4 | `@cf/deepseek-ai/deepseek-v4-pro-0813`, `-flash-0731`, weights on Cloudflare infra | Aug 14 2026 | Yes; needs Workers Paid | confirmed |
| Anthropic-Messages-compatible endpoint | `api.deepseek.com/anthropic`, maps Opus->V4-Pro, Sonnet/Haiku->V4-Flash | 2026 | Not for tool-heavy loops: MCP blocks, thinking budgets partially unsupported | single-source |
| V4-Pro price on Workers AI | $1.32 in / $3.96 out per M | 2026-08-28 | — | confirmed |
| DeepSeek direct API price | Table did not render for the fetcher | — | **Do not rely** on third-party blog figures | unverified |
| Benchmarks (Terminal-Bench 87.9, SWE-bench Verified 66.0) | Self-reported by DeepSeek | 2026 | Treat as vendor claim | single-source |

## 2. Target architecture

```
Neel (phone/browser)  --instruction-->  Cowork controller  --INSERT run/tasks-->  D1 control plane
                                                                                       |
Cron Trigger / HTTP  -->  Workflow (durable steps)  -->  Agent DOs (one per agent_key)  |
                                |                                |                     |
                                |                          AI Gateway (BYOK, logs, spend limits, fallback)
                                |                                |
                                |                 Anthropic / OpenAI / Google / Workers AI (DeepSeek V4)
                                |
        GitHub (repo, Actions, branch protection) <--> Harness.io (CI, HTTP step callback)
                                |
        Browser Rendering (screenshot/snapshot) --> vision-review agent (different family) --> reviews table
                                |
        Analytics Engine (per-call token counters, SQL API)  +  D1 token_usage (ledger)
                                |
        report-back: Queues -> email/push/PR comment; finance readout = SQL only
```

| Layer | Cloudflare product | Verified limit that matters |
|---|---|---|
| Trigger | Cron Triggers (attach directly to a Workflow binding since Jun 2026) | 5/account Free, 250 Paid; 1-min granularity |
| Durable job | Workflows | 25k steps max; sleep 30+ days; 100 MB state Free / 1 GB Paid; `waitForEvent()` = approval gate |
| Per-agent state | Agents SDK on Durable Objects (SQLite, 10 GB per DO) | Free plan OK for SQLite-backed DOs |
| Model calls | AI Gateway `/ai/v1/messages` (Anthropic-SDK compatible) | Logs tokens+cost per request; Spend Limits (20 rules/gateway, block or auto-fallback); max 5 retries; cost is best-effort estimate |
| Token ledger | Analytics Engine `writeDataPoint` + SQL API; mirror to D1 `token_usage` | Blob 16 KB/point; retention/cardinality unverified — D1 is the durable copy |
| Vision | Browser Rendering `env.BROWSER.quickAction("screenshot"|"snapshot")` | Free 10 min/day, 3 concurrent; Paid 10 hrs/mo then $0.09/hr |
| Fan-out | Queues (now on Free: 10k ops/day) | Paid: 10M ops/mo |
| Hard limits | 128 MB memory; 15-min wall clock per cron/queue invocation; 6 concurrent outbound connections; no `child_process` | Long agent loops **must** be Workflow steps, not one Worker |

## 3. Agent roster (each is a `tasks` row with the anti-overlap contract)

| agent_key | Job | Role (model) | Sees | Never sees | Writes to | Report-back |
|---|---|---|---|---|---|---|
| `controller` | Decompose instruction, open run, assign tasks, consolidate | controller (Opus 5) | instruction + skills + facts | agent traces | runs, tasks, facts | Summary artifact + push |
| `builder` | Write code, open PR | code (Opus 5 → Sonnet 5) | brief + repo + tool recipes | reviewer findings until PR comment | GitHub PR, artifacts | PR link |
| `code-reviewer` | Adversarial review of the diff | review (**gpt-5.6-terra** → Gemini 3.1 Pro) | diff + tests only | builder reasoning | reviews, PR comments | Block/approve |
| `ui-adjudicator` | Look at the rendered build, rule on fixes | vision-review (**gpt-6-astra** → Gemini 3.1 Pro) | screenshot + DOM snapshot + rubric | builder context, code | reviews, fix tasks | Verdict + findings JSON |
| `qa-gate` | Not a model: GitHub Actions + Harness pipeline | — | repo | — | commit status | required check |
| `researcher` | Market/competitor/keyword facts | deep-research (Sonnet 5 → Opus 5, cascade at 0.6) | brief | other agents | facts (T2, source_quote) | facts rows |
| `copy` | All external words, in Neel's voice | copy (Sonnet 5) | voice_profile + exemplars + brief | analytics, other agents | artifacts, campaigns | Draft for approval until voice evals pass |
| `distributor` | Post/schedule/send via channel APIs | cheap-extract (Gemini Flash-Lite) formats; tools post | approved copy + channel rules | anything else | campaigns, events | Post URLs, KPI |
| `finance-controller` | Cost readout | **SQL only**; cheap-extract formats | subscriptions, token_usage, cloud_bills | any free text | nothing | Readout with grounding labels |
| `librarian` | After each run: recipes, anti-patterns, skill promotion | cheap-extract | run trace | — | tool_recipes, anti_patterns, skills, evals | — |

## 4. Model right-sizing — live in `routing_policy` and `model_routes`

| Task class | Default | Escalate | Strategy | Cap $/task | Evidence |
|---|---|---|---|---|---|
| plan | Opus 5 | — | direct | 2.00 | — |
| code-build | Opus 5 | — | direct | 5.00 | Cascades on code compound errors; start strong |
| code-review | gpt-5.6-terra | — | direct | 1.00 | Cross-family: self-preference bias measured across 20 models (arXiv 2604.22891, Jun 2026) |
| ui-adjudicate | gpt-6-astra | — | direct | 1.00 | ScreenSpot Pro 92.7 vs Claude Opus 4.8 87.9 (single-source, Sep 2026) |
| deep-research | Sonnet 5 | Opus 5 | cascade @0.6 | 3.00 | FrugalGPT: up to 98% cost cut at parity (2023); RouteLLM ~95% quality at >85% cost cut (2024) |
| extract | Gemini 3.5 Flash-Lite | Sonnet 5 | cascade @0.7 | 0.20 | — |
| copy | Sonnet 5 | — | direct | 0.50 | — |
| finance-readout | none for numbers | — | SQL | 0.10 | T0 |

**Levers that beat routing** (confirmed today): prompt cache read = 90% off input (Anthropic/OpenAI/Google); Batch API = 50% off everything (all three); Anthropic cache write = 1.25x (5-min) / 2x (1-hr). Design every repeated brief to be cache-prefixed and every non-urgent job to run batch.

**Rate card** (confirmed 2026-09-06 unless flagged, per M tokens): Haiku 4.5 $1/$5 · Sonnet 5 $2/$10 · Opus 5 $5/$25 · Fable 5.1 $10/$50 · gpt-6-astra $10/$50 · gpt-5.6-terra $2/$12 · gpt-5.6-luna $0.20/$1.20 · gpt-5.6-sol $4-5/$20-30 (pages disagree) · Gemini 3.5 Flash-Lite $0.30/$2.50 · Gemini 3.7 Flash $0.75/$3.75 (rises Jan 2027) · Gemini 3.1 Pro $2/$12 · DeepSeek V4 Pro on Workers AI $1.32/$3.96 · DeepSeek V4 Flash on Workers AI **unverified** · DeepSeek direct **unverified**. Full table with source URLs: `rate_cards`.

## 5. Token accounting — how "verifiable" is enforced

| Layer | Source | Grounding label |
|---|---|---|
| Per call | AI Gateway log (tokens, cost estimate, provider, latency) + `usage` object from the SDK (input, output, cache_read, cache_write, reasoning) → `token_usage` row with `rate_id` | `api` |
| Per run | `SUM(cost_usd)` by run_id, agent_key, task_class | derived from `api` rows |
| Subscriptions | `subscriptions` rows; Claude Max 20x = $200 **estimate until invoice-verified** | `invoice` / `docs` / `stated` / `estimate` |
| Cloud bills | `cloud_bills` — Cloudflare/GitHub/Harness invoices pasted or fetched monthly | `invoice` |
| Guardrails | AI Gateway Spend Limits per model/provider/agent_key (block or fallback); `routing_policy.max_cost_usd`; `tasks.call_budget` | — |

Readout rule (skill `finance-readout-v1`): every line prints its grounding; totals are grouped by grounding; an estimate is never added into a verified total. Today's readout: **$200 estimate (Claude Max, verify on invoice) + $5 docs (Workers Paid, planned) + $0 stated (Harness) + $0 docs (GitHub)**. Variable API spend = $0 until the first Worker call is logged.

## 6. UI adjudicator — design the evidence supports

| Rule | Evidence |
|---|---|
| Different model family than the builder | Self-preference bias present across 20 LLMs; capability does not predict fairness (arXiv 2604.22891, Jun 2026). Cross-family reviewer caught bugs same-family review missed, producing CVEs (Augment, Jul 2026, single-source) |
| Sees only the artifact: screenshot + `/snapshot` (HTML, Markdown, links) | Isolation from builder reasoning, not just weights |
| Structured multi-dimension rubric, not "is this good?" | Rubric decomposition cut self-preference bias ~31.5% (same paper) |
| Grounding benchmark ≠ design judgment | ScreenSpot Pro measures element location, not taste — use it to pick a model that *sees*, then eval taste on your own rubric |
| Verdicts land in `reviews` with `builder_family`, `reviewer_family` | Lets you measure catch-rate by pairing over time |
| Fix loop: verdict → new `tasks` row for builder → re-screenshot → re-adjudicate, max 3 rounds | Stop condition prevents ping-pong |

Mechanics: Workflow step calls `env.BROWSER.quickAction("screenshot")` on the preview URL (Pages/Workers preview per PR), stores PNG in R2, passes it to the vision-review route via AI Gateway.

## 7. Marketing stack — what automation is actually allowed (Sep 2026)

| Channel | Automated posting | Cost | Status |
|---|---|---|---|
| Bluesky | Yes, open AT Protocol | free | **start here** |
| Email (Resend) | Yes | free 3k/mo, ~$20 after | **start here** |
| Own site programmatic SEO on Pages/Workers | Yes | ~$0 | start, with the quality gate — Google AI-content policy risk |
| YouTube Shorts | Yes, ~6 uploads/day default quota | free | phase 2 |
| Buffer (aggregator API) | Yes | free tier, ~$6/channel | phase 2 |
| X | Pay-per-use ($0.015-0.20/post); bulk automation reportedly Enterprise-only since Apr 2026 | metered | verify on x.com dev docs before building |
| LinkedIn / Threads / TikTok | Gated (partner approval / app review / audit) | free | parked |
| Reddit | Community rules + 2026 automation crackdown | free | parked; human-posted only |
| Product Hunt / Hacker News | No posting API | — | manual launch days |
| Google Ads / Meta Ads API | Own-account access attainable; broader access needs review | spend | phase 3 |

**Voice system** (`voice_profile` v1 seeded, `voice_exemplars` empty): structured tone sliders + banned/required phrases + formatting rules, versioned; 10-50 gold snippets per content type plus reject examples retrieved by similarity at generation time. Prompting + retrieval, not fine-tuning — edits take effect immediately. Neel edits the row or inserts v2; copy agent always reads the latest active version.

## 8. SaaS to buy (he said yes to more subscriptions)

| Item | $/mo | Needed for | Confidence |
|---|---|---|---|
| Cloudflare Workers Paid | 5 + usage | Everything in section 2 | confirmed |
| Anthropic API | usage | Controller/builder/copy in Workers | — |
| OpenAI API | usage | Cross-family reviewer + UI adjudicator | — |
| Google Gemini API | usage | Cheap tier + fallback reviewer | — |
| GitHub Copilot Pro (optional) | paid seat + premium requests/credits | "Assign issue → PR" agent inside GitHub | single-source on 2026 billing |
| GitHub Code Security SKU (optional) | Team/Enterprise | CodeQL + secret scanning on **private** repos | confirmed |
| Resend | 0 → ~20 | Email | single-source |
| Buffer | ~6/channel | Multi-channel scheduling | single-source |
| Chromatic / Argos / Percy (optional) | unverified | Visual regression diffs by API | unverified |

Not recommended: LangGraph Platform, CrewAI AMP, Temporal Cloud (needs worker processes), Trigger.dev/Inngest (second control plane you don't need — Workflows covers it), DeepSeek Harness.

## 9. Build order with gates

| Step | Deliverable | Needs from Neel | Gate to next |
|---|---|---|---|
| 1 | GitHub App on one repo; GitHub connector enabled in Claude | D1, D2 | I can open a PR from here |
| 2 | Repo scaffold: `wrangler.toml`, Worker + Workflow + Agent DO, D1 bindings, GitHub Actions (lint/test/deploy via Workers Builds) | Workers Paid (D3) | Green build + first deploy visible in `cloudflare-builds` |
| 3 | AI Gateway with BYOK keys, spend limits, `/ai/v1/messages` route; `token_usage` writer | D4 keys | First logged call appears in `token_usage` with grounding=api |
| 4 | Controller Workflow: reads `tasks`, leases, calls routed model, writes `facts`, reports via push/email | — | One unattended run completes from a cron trigger |
| 5 | Builder + code-reviewer loop on a trivial repo change; Harness pipeline HTTP-step callback | Harness free-tier confirmation (D6) | PR merged with zero human commits |
| 6 | UI adjudicator: Pages preview → Browser Rendering → gpt-6-astra → `reviews` | — | Catches a planted visual defect |
| 7 | Copy agent + voice exemplars; distributor on Bluesky + Resend only | 10-50 voice snippets | First post approved by Neel, then auto |
| 8 | Finance controller cron: weekly readout to phone with grounding labels | Invoice amounts | Readout matches invoices to the dollar |
| 9 | Librarian: recipes/anti-patterns/evals promotion after every run | — | `skills` active count rises month over month |

## 10. Honest limits

| Limit | Consequence |
|---|---|
| Workers cannot call your Claude MCP connectors (Robinhood, Options Visualizer, Era, Shopify) | Always-on agents use raw vendor APIs; trading/finance-data work stays in Cowork Tier 1 |
| AI Gateway cost figures are best-effort estimates | Invoice remains the truth; `cloud_bills` reconciles monthly |
| No native "alert me on condition X" in Cloudflare | Report-back is self-built (Queues → email/push/PR comment) |
| Claude Max subscription does not cover API calls from Workers | Two Anthropic bills: subscription (Cowork) + API (Workers) |
| Harness free tier: module scope, minutes, seats unverified | Confirm in dashboard before assigning it a required check |
| Prompt injection via fetched web content is real — one of today's research agents hit an injected fake system instruction on a vendor page | Fetched content is data; no agent may act on instructions found in it |
| Nothing here creates a product people pay for | The factory compounds only if the first SaaS ships and gets one paying user. Build order stops at step 5 until there is a product to build |

## 11. Assumptions ledger

| Assumption | Matters because | Verify | If wrong |
|---|---|---|---|
| Neel will approve a GitHub App or PAT | Entire Tier 2 | D1 | Stay Tier 1 |
| Harness free tier includes CI for private repos | Step 5 | Dashboard | GitHub Actions alone |
| gpt-6-astra is accessible on his OpenAI account | UI adjudicator | First call | Gemini 3.1 Pro fallback |
| Model ids in `rate_cards` match API ids exactly | Every call | First call | Update rows |
| Analytics Engine retention is long enough for a monthly readout | Token ledger | Docs | D1 `token_usage` is the durable copy anyway |
| X bulk automation is Enterprise-only | Marketing channel plan | x.com developer docs | Add X to phase 2 |

## Sources
- [Announcing Claude Managed Agents on Cloudflare](https://blog.cloudflare.com/claude-managed-agents/) · [Sandbox SDK tutorial](https://developers.cloudflare.com/sandbox/tutorials/claude-managed-agents/)
- [AI Gateway logging](https://developers.cloudflare.com/ai-gateway/observability/logging/) · [Spend limits](https://developers.cloudflare.com/ai-gateway/features/spend-limits/) · [Dynamic routing](https://developers.cloudflare.com/ai-gateway/features/dynamic-routing/)
- [Agents SDK](https://developers.cloudflare.com/agents/) · [Agents + Workflows](https://developers.cloudflare.com/changelog/post/2026-02-03-agents-workflows-integration/) · [Workflows limits](https://developers.cloudflare.com/workflows/reference/limits/) · [Cron-triggered Workflows](https://developers.cloudflare.com/changelog/post/2026-06-02-cron-workflows/)
- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [Queues on Free](https://developers.cloudflare.com/changelog/post/2026-02-04-queues-free-plan/)
- [DeepSeek V4 on Workers AI](https://developers.cloudflare.com/changelog/post/2026-08-14-deepseek-v4-workers-ai/) · [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [DeepSeek Harness repo](https://github.com/deepseek-ai/deepseek-harness) · [DeepSeek Anthropic-compat API](https://api-docs.deepseek.com/guides/anthropic_api/)
- [Browser Run screenshot](https://developers.cloudflare.com/browser-run/quick-actions/screenshot-endpoint/) · [pricing](https://developers.cloudflare.com/browser-run/pricing/) · [quick actions from Workers](https://developers.cloudflare.com/changelog/post/2026-05-28-use-browser-run-quick-actions-directly-from-workers/)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) · [OpenAI pricing](https://developers.openai.com/api/docs/pricing) · [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [RouteLLM](https://arxiv.org/abs/2406.18665) · [FrugalGPT](https://arxiv.org/abs/2305.05176)
- [Self-preference bias of LLM judges (arXiv 2604.22891)](https://arxiv.org/abs/2604.22891) · [Adversarial code review (Augment)](https://www.augmentcode.com/guides/adversarial-code-review) · [ScreenSpot Pro leaderboard](https://benchlm.ai/benchmarks/screenspot-pro)
- [Harness pricing](https://www.harness.io/pricing) · [Harness GitHub App](https://developer.harness.io/docs/platform/connectors/code-repositories/git-hub-app-support/) · [Harness Git triggers](https://developer.harness.io/docs/platform/triggers/triggering-pipelines/)
- [GitHub Actions billing](https://docs.github.com/billing/managing-billing-for-github-actions/about-billing-for-github-actions) · [Advanced Security](https://docs.github.com/en/get-started/learning-about-github/about-github-advanced-security) · [Fine-grained PATs](https://github.blog/security/application-security/introducing-fine-grained-personal-access-tokens-for-github/) · [GitHub MCP connector for Claude](https://claude.com/connectors/github)
- [Mastra Cloudflare deployer](https://mastra.ai/en/docs/deployment/serverless-platforms/cloudflare-deployer) · [OWASP Top 10 for Agentic Apps 2026](https://www.practical-devsecops.com/owasp-top-10-agentic-applications/)
- [Product Hunt API](https://api.producthunt.com/v2/docs) · [X API pricing 2026](https://www.xpoz.ai/blog/guides/understanding-twitter-api-pricing-tiers-and-alternatives/) · [Google Ads API access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels)

## 12. Addendum 2026-09-06 — TypeUI and OpenAI

| Item | Status | Grounding |
|---|---|---|
| TypeUI subscription | Connected and authenticated via MCP, unlimited calls (`dailyLimit: null`), verified 2026-09-06 | api (access) / price not exposed — invoice needed |
| TypeUI role in the factory | Builder agent generates UI from a TypeUI design system + fundamentals guardrails; the same pre-ship checklist becomes the UI adjudicator rubric (`skills.ui-adjudicate-rubric-v1`). Builder and reviewer share one measurable standard; reviewer still sees only the rendered artifact | — |
| TypeUI constraint | Do not enable other UI-generation skills in the same project (TypeUI's own guidance) | docs |
| ChatGPT Pro (planned, "max their plan") | ~$200/mo — **does not include API credits**. Buys Codex cloud agents + ChatGPT for Neel, not the reviewer's Worker calls | estimate |
| OpenAI API (the reviewer's real cost) | Prepaid credits on platform.openai.com. ~$0.10 per code review (gpt-5.6-terra), ~$0.18 per UI adjudication (gpt-6-astra), ~$0.55 per PR with re-checks → ~$82/mo at 5 PRs/day, ~$330/mo at 20 PRs/day. Cache-read discount on the fixed rubric prefix lowers input cost 90% | estimate until first `token_usage` row |

