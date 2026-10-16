# Agent Factory project memory

Current synthesis: 16 October 2026. The [API pivot](API_PIVOT_2026-10-16.md) supersedes hosted Codex installation and sign-in prerequisites. This file replaces contradictory current-state summaries for decision-making while retaining the dated original documents in [project context](project-context/README.md).

## Objective and accepted decisions

| Decision | Current meaning |
| --- | --- |
| Product goal | Turn scoped product requests into actual checked, reviewed software and reusable evidence |
| Hosted requirement | The MVP must run while the user's Mac is off |
| Acceptance job | Factory-built Hello World React dashboard on Cloudflare |
| Telemetry | Factory GPT/Jev API usage is core; Codex subscription limits are separate and non-blocking |
| Refresh | Browser refresh every 300 seconds; each source has timestamps and stale/error states |
| Providers | GPT planner/coder/reviewer roles now; configurable model and effort; other providers later |
| Jev current scope | Taxonomy, eligible skill selection, memory retrieval, failure triage and route suggestions |
| Jev later scope | Brief readiness and evidence screening |
| Delivery proof | Actual factory-generated artifact, fixed tests/build, separate review and verified deployment |
| Execution transport | OpenAI API; no hosted Codex installation or device login required |
| Credential boundary | Protected server-side API key; never expose it to generated code or copy desktop auth caches |
| Build isolation | Generated code runs in a separate credential-free container |
| Learning | Store provenance and outcomes; promotion requires evaluation and independent audit |

Jev output is advisory. It cannot grant permission, clear held skills, enable routes, waive review, alter retry bounds or authorize release. Taxonomy is descriptive; risk, complexity, uncertainty and required tools are separate.

## Milestones

| Date | Result | Source identity |
| --- | --- | --- |
| September 11 | Failure status corrected and released | `6f7a4f5` |
| September 11 | Local runner and taxonomy lifecycle released | `9fa67bb`; release docs `6fd3dc4` |
| September 11 | Intended architecture diagram approved | Saved-context commit `acb9641`, not implementation history |
| September 17 | Offline scoped request preparation reviewed | `3642016` |
| September 17 | Four Cloudflare conversations imported | 133 turns, 492 messages with documented omissions |
| September 22/23 | TypeSafe skill reviewed separately; bounded Jev access test passed | Saved receipts; installation is device-local |
| September 23 | Jev common layer and real local coding diagnostic reviewed | `2163bfb` |
| September 23 | Hosted setup runtime reviewed and deployed | `09b2250`; separate Worker |
| September 23 | Registry timeout persisted after two repair cycles | Historical CLI path, superseded October 16 |
| October 7 | Repository documentation and portable recovery preservation | No runtime release |
| October 13 | Separate dashboard frontend independently approved | Local `45b551b`; 54 tests/build and native browser QA |
| October 16 | User confirmed OpenAI API execution path | [Decision and reported testing setup](API_PIVOT_2026-10-16.md) |

September 23 UTC work occurred on September 22 evening in America/New_York. Keep source timestamps intact rather than treating the different dates as separate releases.

## Session reconciliation

| Chat title | Identifier | Contribution and limit |
| --- | --- | --- |
| Cloudflare architect | `01a0856d-4bc2-7b62-bc06-20a46379759e` | Original audit/design and hosted requirement; later recap predates local milestones |
| Master chat | `01a08f8c-07c6-77e0-9b8b-61cf4baf4d90` | Runner, taxonomy, preparation and common layer; froze edits at coordinator handoff |
| Agent Factory Release Status | `01a09140-812d-7413-9e30-c8ba1f3370bd` | Release and GET-only smoke handoff; no authenticated result |
| Review and install typesafe-ai | `01a0cba4-2b3f-7621-a70a-498393a62596` | Jev integration, sole ownership, hosted deployment and final timeout checkpoint |
| Set up fast worker | `01a0cc16-7548-76f0-84b6-8a345b5cfa57` | Prototype and frozen coding candidate; candidate review/integration pending |
| worker 1 | `01a0cc16-ac74-7660-8ad2-5eb223fed3da` | Independent common/runtime/repair reviews; offline approval only |

Recent returned turns from these six chats were inspected for this handoff. The complete returned seven-turn Jev conversation was available, but raw private messages and tool payloads were not republished. This is a curated synthesis, not a claim to have exported every chat in the account. The pre-existing four-conversation archive retains its original documented coverage. Related Mint City UAT/review/maintenance records are historical reference, not Agent Factory acceptance.

The coordinator's final checkpoint supersedes Master chat's earlier statement that no runtime had been deployed. The deployed runtime's reviewed encrypted persistence supersedes the prototype's ephemeral-only implementation description. Neither supersedes the lack of real hosted sign-in/restart tests. The coding candidate's 12 fake-port tests do not imply independent review or actual cloud adapters.

## Ownership and continuation

New master (`01a13802-7f44-7de0-a7f1-6907fc92445c`) owns current coordination and this documentation update. Dashboard Worker and dashboard reviewer completed the separate frontend milestone; their source remains local. Earlier implementation and saved-context changes remain intact. Old task IDs are provenance, not active workers or a lock service. No runtime repair, API call or deployment was launched for this documentation update.

The historical CLI repair retains its exhausted two-cycle boundary and 17-point shared usage delta. The user-selected API path supersedes that workstream; it does not silently resume the CLI repair. Preserve shared accounting and verify current telemetry before implementation. A changed reset time is not evidence of zero consumption. The [status](CURRENT_STATUS_AND_NEXT_STEPS.md) and [handoff](DEVICE_HANDOFF.md) define current scope.

## Evidence interpretation

Prefer exact source and receipt over a later informal recap. Keep source dates, observed scope and unknowns. Passing component tests does not establish local workerd behavior or deployment. A complete Workflow can contain a failed operation. A listed secret is not an available client credential. A model response is not a verified patch. Stored skills and memory are not proven learning. The local diagnostic returned unmapped taxonomy, so it does not establish classifier accuracy.

The real local diagnostic recorded 350,986 GPT input tokens, including 288,384 cached input tokens, and 1,994 output tokens. Jev preparation and triage recorded 1,317 input and 187 output tokens. These omit coordinator/reviewer-session consumption. Cached and reasoning fields overlap other counters and must not be added again. Account-limit percentages are a separate shared metric.
