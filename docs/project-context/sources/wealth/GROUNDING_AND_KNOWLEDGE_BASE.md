# Grounding, tool-recipe store, and skill library

Research run 2026-09-06. Three agents (`ground`, `tools`, `format`), 18 web calls each, isolated briefs, consolidated here. Companion to `claude/AGENT_MESH_ARCHITECTURE.md`. All of this is live in D1 `agentcontrolplane1` (`f7c41072-0d4d-4329-abf2-f735de8c59ac`).

## Bottom line

| Question | Answer |
|---|---|
| Can architecture reduce hallucination without a better model? | Yes, and the cheapest lever is the biggest: never let a model recall a fact a tool can fetch. |
| What is the worst use of money? | Multi-agent debate. Most expensive, evidence contested, often just reproduces self-consistency at higher cost. |
| Does a growing recipe/skill store actually help? | Yes, with a caveat: a badly matched recipe is worse than no recipe. Match-confidence threshold is mandatory. |
| Biggest single measured win available today | Retrieve tool definitions on demand instead of loading them all: Anthropic reports 85% fewer tokens and accuracy 49% -> 74% (Opus 4) with 50+ MCP tools. |

## 1. Grounding ladder — cheapest first, and the order to apply it

| Rank | Technique | Encoded as | Extra cost | Published effect | Confidence |
|---|---|---|---|---|---|
| 1 | **Deterministic tool/DB output as ground truth** | `facts.grounding='tool'`; a claim whose subject is tool-fetchable may not come from model text | ~0 | Mechanism behind every result below | single-source |
| 2 | **Exact quote + citation** | `facts.source_quote` must be a literal substring of the fetched source before `unverified -> single-source` | 1 retrieval, +20-30% tokens | Anthropic Citations: up to **+15% recall accuracy** vs custom RAG citations (2025) | single-source |
| 3 | **Entailment check** claim vs source | `facts.entailment_ok` | 1 small-model call | TRUE benchmark: entailment correlates with human factuality better than QA/n-gram metrics (NAACL 2022) | single-source |
| 4 | **Verifier agent** re-reads draft + raw sources | `facts.verifier_agent`, second row referencing same claim | +1 call per output unit | Anthropic's own multi-agent research system uses a separate CitationAgent (2025); no aggregate % published | single-source |
| 5 | **Chain-of-Verification** (draft -> independent verification Qs -> revise) | T0 tier only | **3-4x calls** | FActScore 55.9 -> **71.4** (+28%); Wikidata precision 0.17 -> 0.36; MultiSpanQA F1 +23% (Meta, ACL Findings 2024) | confirmed |
| 6 | **Self-consistency / SelfCheckGPT** (k samples, variance = doubt) | `facts.agree_n` | k x generation | Self-consistency GSM8K +17.9 pts (ICLR 2023). SelfCheckGPT AUC-PR 93.4 vs 83.2 baseline (EMNLP 2023) | confirmed |
| 7 | **Abstention threshold** | `verification_policy.abstain_rule` | **0** | Structural argument, no ablation: binary grading mathematically rewards confident guessing (OpenAI, *Why Language Models Hallucinate*, Sept 2025) | single-source |
| 8 | **Multi-agent debate / voting** | not adopted | N full runs | **Contested.** *Should we be going MAD?* (2023) and *If Multi-Agent Debate is the Answer...* (2025) both find it often fails to beat self-consistency at matched compute, and can manufacture false consensus | unverified |

**Adopted policy: 1, 2, 7 always. 3 and 4 on anything that drives a decision. 5 and 6 on T0 only. 8 never.**

### Risk tiers (live in `verification_policy`)

| Tier | Applies to | Required checks | Abstain rule |
|---|---|---|---|
| T0 | Moves money, places an order, published externally | tool grounding + exact quote + verifier + 2 agents agree | Any check fails -> write no number, stop |
| T1 | Numbers that drive a decision | tool-or-doc grounding + exact quote + entailment | No quote -> stays unverified, cannot be cited in the summary |
| T2 | Background and context | `source_url` required | Fine, but must carry `confidence=unverified` |
| T3 | Brainstorm | none | Must be written as a hypothesis, never a fact row with a number |

## 2. Tool-recipe store (`tool_recipes`, `tool_bindings`, `anti_patterns`)

The knowledge base of calls that worked. Retrieved by `capability` before an unfamiliar call; written back after one succeeds.

| Evidence | Number | Source |
|---|---|---|
| Retrieve tools on demand, do not preload all | **85% token cut** (77K -> 8.7K); accuracy **49% -> 74%** (Opus 4), 79.5% -> 88.1% (Opus 4.5) | Anthropic, advanced tool use (2026) |
| Programmatic tool calling keeps intermediate results out of context | 43,588 -> 27,297 tokens (**-37%**) | Anthropic (2026) |
| Better tool descriptions alone moved a model to SOTA on SWE-bench; concise response mode cut a Slack result 206 -> 72 tokens | -65% | Anthropic, writing tools for agents |
| Retrieval-aware tool calling collapses invented APIs | Gorilla hallucination **6.98%** vs GPT-4 **36.55%** zero-shot; oracle retriever raises accuracy to 67-94% | Gorilla, arXiv 2305.15334 |
| Procedural memory of past traces lifts small models | **+12.6 to +13.4 pts** success, up to **16% fewer steps** | LEGOMem, arXiv 2510.04851 |
| Caching tool calls with frequency/recency/value eviction | +11% hit ratio, -34% latency | ToolCaching/VAAC, arXiv 2601.15335 |
| Keep the active tool set small | "10-20 tools maximum" | Google Gemini function-calling docs |

Recipe fields in use: `capability, intent, description, input_schema, example_args, preconditions, output_shape, success_criteria, side_effect_class, idempotent_hint, ttl_days, last_verified_at, uses/wins/fails, schema_version, source_run, status`. Vendor names live in `tool_bindings` (one row per provider), so a recipe survives a vendor switch.

**Hard rules**
- Idempotency hints are advisory, never a safety guarantee (MCP spec is explicit). Never auto-replay a destructive call on a hint alone.
- Honor `ttl_days` / `last_verified_at`. Stale IDs and cursors are the top replay failure.
- Below the match-confidence threshold, ignore the store and read the live schema. Gorilla: a non-oracle retriever can be worse than no retrieval.
- Every failure becomes an `anti_patterns` row. Six seeded already, including the D1 non-ASCII/apostrophe trap that has bitten this project.

## 3. Skill library (`skills`, `evals`)

Structure copied from Anthropic Agent Skills (progressive disclosure) and Voyager (skill library):

| Level | Stored in | Size | Loaded |
|---|---|---|---|
| Metadata: `name` + `description` (what AND when) | `skills` row | ~100 tokens | Always, as the menu |
| Body: the procedure | `skills.body` | under 5k tokens | Only on trigger match |
| Resources: full docs, scripts, dumps | `skills.body_ref` -> `project://` or `r2://` | unlimited | On demand, zero cost until opened |

| Architecture | What it stores | Measured | Confidence |
|---|---|---|---|
| Voyager | executable skill + description + embedding; retrieve top-5 by similarity; compose simple into complex; critic verifies | 3.3x unique items, milestones **15.3x faster**; skills transferred to new worlds | confirmed |
| Reflexion | verbal self-reflection on failure, replayed next attempt | HumanEval pass@1 **91%** vs ~80% baseline | confirmed |
| ExpeL | distilled natural-language rules, not just traces; improves as experience accumulates | per-benchmark numbers not verified | single-source |
| Generative Agents | observation + timestamp + importance + embedding; retrieval = recency x importance x relevance; periodic reflection pass | — | confirmed (architecture) |

**Promotion gate:** every skill and recipe starts `status='candidate'`. It becomes `active` only after clearing a frozen check logged in `evals`. Track `uses/wins/fails`. Demote on regression. Do not trust an LLM judge alone — pair it with a real pass/fail outcome (2025-2026 work documents self-preference, verbosity and position bias in judges).

Seeded skills: `agent-brief-v1`, `multi-agent-run-v1`, `landscape-sweep-v1`, `catalyst-sweep-v1`, `trading-arch-v1`.
Seeded recipes: `d1-control-query`, `d1-finance-query`, `ov-get-ticker`, `rh-review-option-order`.

## 4. Brief format (skill `agent-brief-v1`)

| Order | Section | Why |
|---|---|---|
| 1 | Retrieved context and documents | Long context at the top |
| 2 | Role and altitude | Specific enough to guide, not brittle |
| 3 | Retrieved skills and tool recipes | Reuse instead of rediscover |
| 4 | `SCOPE_IN` | What it owns, as questions |
| 5 | `SCOPE_OUT` naming the sibling that owns it | The anti-overlap mechanism |
| 6 | `CALL_BUDGET` + stop instruction | Kills the loop |
| 7 | `OUTPUT_CONTRACT` with confidence labels | Parseable straight into `facts` |
| 8 | The actual question, **last** | Up to **+30%** response quality on 20k+ token inputs (Anthropic) |

Also enforced: XML tags or markdown headers to separate sections; put decision-critical facts at the start or end, never buried mid-brief (lost-in-the-middle); context rot means lean beats exhaustive; a subagent returns **1,000-2,000 tokens** to the controller, never its raw trace.

## 5. The compounding loop

```
run -> agents (isolated briefs)
     -> facts (graded by tier, quotes required)
     -> controller consolidates
     -> what worked  -> tool_recipes / skills as candidate
     -> what failed  -> anti_patterns
     -> evals gate promotion to active
     -> next run retrieves them in step 3 of the brief
```

Every run should leave the store measurably better: more active recipes, more anti-patterns, higher win rate. If a month of runs adds nothing to `skills` or `anti_patterns`, the loop is not working and should be cut.

## Sources
- [How we built our multi-agent research system - Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Effective context engineering for AI agents - Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Writing effective tools for AI agents - Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents)
- [Introducing advanced tool use - Anthropic](https://www.anthropic.com/engineering/advanced-tool-use)
- [Agent Skills overview - Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Introducing Citations on the Anthropic API](https://claude.com/blog/introducing-citations-api)
- [Chain-of-Verification Reduces Hallucination (arXiv 2309.11495)](https://arxiv.org/abs/2309.11495)
- [Self-Consistency Improves Chain of Thought Reasoning (arXiv 2203.11171)](https://arxiv.org/abs/2203.11171)
- [SelfCheckGPT (arXiv 2303.08896)](https://arxiv.org/pdf/2303.08896)
- [Why Language Models Hallucinate (OpenAI, arXiv 2509.04664)](https://arxiv.org/pdf/2509.04664)
- [Should we be going MAD? (arXiv 2311.17371)](https://arxiv.org/abs/2311.17371)
- [If Multi-Agent Debate is the Answer, What is the Question? (arXiv 2502.08788)](https://arxiv.org/html/2502.08788v1)
- [Gorilla: LLM Connected with Massive APIs (arXiv 2305.15334)](https://arxiv.org/pdf/2305.15334)
- [LEGOMem: Modular Procedural Memory (arXiv 2510.04851)](https://arxiv.org/pdf/2510.04851)
- [ToolCaching (arXiv 2601.15335)](https://arxiv.org/abs/2601.15335)
- [Voyager (arXiv 2305.16291)](https://arxiv.org/abs/2305.16291)
- [Reflexion (arXiv 2303.11366)](https://arxiv.org/abs/2303.11366)
- [ExpeL (arXiv 2308.10144)](https://arxiv.org/abs/2308.10144)
- [Generative Agents (arXiv 2304.03442)](https://arxiv.org/pdf/2304.03442v1)
- [Lost in the Middle (arXiv 2307.03172)](https://arxiv.org/abs/2307.03172)
- [Model Context Protocol - Tools spec](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
- [OpenAI function calling guide](https://developers.openai.com/api/docs/guides/function-calling)
- [Gemini function calling docs](https://ai.google.dev/gemini-api/docs/function-calling)

