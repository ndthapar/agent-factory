# Agent Factory

Agent Factory has a deployed Cloudflare task controller, a demonstrated local coding and review runner, and a separately deployed hosted setup runtime. **It has not yet completed the requested unattended product-building MVP.**

Status reconciled on **7 October 2026** from GitHub, local Git, saved evidence and related chats. Live Cloudflare results below were last recorded on **23 September 2026 UTC**; no new cloud execution or deployment was performed for this documentation handoff.

| Read first | Purpose |
| --- | --- |
| [Current status](docs/CURRENT_STATUS_AND_NEXT_STEPS.md) | Delivered capabilities, blockers and next work |
| [New-device handoff](docs/DEVICE_HANDOFF.md) | Recover code, context and secure configuration |
| [Project memory](docs/PROJECT_MEMORY.md) | Decisions, session reconciliation and ownership |
| [Architecture](docs/ARCHITECTURE.md) | Implemented components versus intended flow |
| [Open findings](docs/OPEN_FINDINGS.md) | Findings still requiring scoped verification |
| [Documentation index](docs/DOCUMENTATION_INDEX.md) | Every current guide and historical record |
| [Working instructions](AGENTS.md) | Required boundaries for future sessions |

## Source and deployment boundaries

| Location | State |
| --- | --- |
| `main` | September 11 application baseline, plus this documentation handoff |
| `codex/preserved-implementation-2026-10-07` | Three later implementation commits, corrected guides, preserved unfinished inputs |
| Original controller | Last evidenced release `9fa67bb`, Worker version `c8c30e62-c66e-476f-9185-582223d92b99` |
| Separate hosted runtime | Last evidenced source `09b2250`, Worker version `ada67add-1b4c-44d7-a4a7-42f531466de9` |
| Hosted React dashboard | Not generated, reviewed or deployed |

The preservation branch is a recovery checkpoint, not a release approval. It includes `3642016` (offline preparation), `2163bfb` (reviewed Jev/common layer), and `09b2250` (reviewed hosted runtime). Its `candidates/hosted-coding-job` still needs independent review and real adapters. The acceptance template deliberately has an empty `App.jsx`.

The current blocker is a recorded npm registry timeout inside the hosted runtime. Node and Python checks passed, but Codex installation and hosted sign-in did not. Two installation repair cycles were used. Another networking repair needs the pending user decision. This documentation request does not resume that repair.

## Repository layout

| Path | Responsibility |
| --- | --- |
| `src/index.ts` | Authenticated prepared-job API and scheduled trigger |
| `src/workflows/controller.ts` | Model-call task orchestration and completion status |
| `src/lib/request.ts` | Shared request and taxonomy validation |
| `src/lib/taxonomyLifecycle.ts` | Attempt evidence and scoped retrieval |
| `scripts/local_runner/` | Local isolated coding, fixed checks and separate review |
| `sql/migrations/` | Versioned database migration source |
| `docs/project-context/` | Preserved design, reviews, receipts and source archives |
| `hosted-runtime/` on preservation branch | Dedicated setup/authentication runtime |
| `templates/` on preservation branch | Unfinished React acceptance fixture |
| `candidates/` on preservation branch | Unreviewed hosted coding engine reference |

Use the lockfiles and branch-specific guides. The GitHub CI workflow typechecks, lints, tests and performs a Wrangler dry run. It contains no deployment step or Cloudflare secret. Do not infer the absence of separately configured cloud build integrations from this workflow alone.

The original schema snapshot and model-route observations are historical. `npm run migrate` is a remote schema introspection command, not a local migration installer. Never rerun the already applied taxonomy migration blindly. Hosted provider compatibility, readout correctness, grounding, stop controls and lease recovery are not established by passing CI.

Private keys and login caches are intentionally excluded. Read the secure-transfer section of the handoff before deleting local folders.
