# Jev decision layer and coding preparation

Current location, 7 October 2026: this feature is preserved on `codex/preserved-implementation-2026-10-07`. It is not part of the September 11 application baseline on `main`. Read [current status](CURRENT_STATUS_AND_NEXT_STEPS.md) and [device handoff](DEVICE_HANDOFF.md) before execution. Test results below are dated evidence, not October reruns.

This layer prepares one already scoped task. It does not autonomously decompose a goal or grant access. The hosted coding MVP and deployment acceptance remain incomplete.

| Step | Authority and evidence |
| --- | --- |
| Validate task | Existing versioned request and taxonomy validator |
| Shortlist context | Trusted project, approved status, hash and tool checks |
| Suggest labels and routes | One bounded Jev request; no-fit remains possible |
| Record calls | Safe provider attempt metadata, including failures and known tokens |
| Execute locally | Existing isolated Codex runner with explicit model and effort |
| Accept result | Actual patch, fixed checks and independent review |
| Recover | Inspect first; explicit verification resume does not restart coding |

`src/data/worker-routes.json` is operator configuration, not user input. All example routes start unavailable. Verify each runtime before enabling it. Codex CLI aliases are distinct from OpenAI API model IDs. Tool eligibility and project authorization are outside Jev. Route roles cover planner, coding and review; this preparation flow consumes an existing task and does not call a planner model.

Catalog entries must have an approved content hash, matching project, and explicit required_tools contained in both the task's declared tools and the operator's allowlist. A catalog's approved status must originate from the independent audit process. This code does not conduct that audit. Held, pending, changed, cross-project or ineligible entries are excluded before transmission. Memory remains reference material and cannot change policy.

The relevance threshold is a configurable experiment, not calibrated accuracy evidence. Existing operator taxonomy labels are preserved. Suggested labels pass the same validator; no suitable label remains unmapped. A taxonomy shortlist can omit a relevant label and is recorded in the request evidence.

The TypeSafe endpoint is fixed to api.typesafe.ai. Redirects, implicit HTTP retries, oversized payloads and raw HTTP error logging are disallowed. Each actual request can durably record timestamp, outcome, safe model name, status and usage independently of whether downstream selection succeeds. Unknown counts remain null. A failed parse records an unknown-usage attempt without retaining provider text.

## Local diagnostic command

Use Node 26 or another runtime supporting native TypeScript imports. The CLI consumes trusted operator JSON files, never public untrusted assignments:

```sh
node scripts/prepare-coding-job.mjs \
  --request /absolute/request.json \
  --policy /absolute/policy.json \
  --assignment /absolute/assignment.json \
  --evidence /absolute/evidence-directory \
  --key-file /absolute/private-typesafe-file \
  --run-local
```

The private key file is mode 0600 with one TYPESAFE_API_KEY entry. It is parsed as data, never sourced. Its value is not copied into assignment, prompt, command arguments or receipts. The operator can save this path in a local launch command; human memory is not credential storage. Hosted credential management is separate.

The preparation ID is reserved before a model call. Reusing it blocks, including when an older direct-runner receipt exists. Child exit failure, mismatched output and receipt, missing patch, altered tests or nonempty review findings cannot establish success. Process timeouts are between 1 and 300 seconds. A timeout stops the ordinary process group and preserves edits for inspection. This local harness is not OS containment against a deliberately hostile child.

Failure triage is advisory. Credential, authorization, unknown and budget failures require operator action. Interrupted execution requires inspection. After two attempts, no further repair is authorized by the triage result. A suggestion never dispatches a repair or changes tests.

## Verified diagnostic, 23 September 2026 UTC

Portable evidence is in [the common-layer checkpoint](project-context/evidence/2026-09-23/implementation-handoff/IMPLEMENTATION_CHECKPOINT.json) and [independent review](project-context/evidence/2026-09-23/jev-common-layer-review.md). The original absolute work path remains provenance.

- Real Jev selected explicit Codex model routes.
- Real GPT coding changed a pure token formatter.
- Fixed Node checks passed against the actual file.
- Strict review rejected an ambiguous first response.
- Explicit resume preserved the existing patch.
- Second independent review approved with no findings.

The diagnostic returned unmapped taxonomy; it did not establish classification accuracy or a hosted React app. The patch SHA-256 is `71b1a2b85f6a50c94d4169a187e24a923e9c152d8184aa7e75d7d732a7027a57`. Fresh isolated checks and independent review receipts retain exact source hashes. The first common-layer review found four issues; the second review independently verified their fixes.

`templates/usage-dashboard` on the preservation branch is a separately preserved, parent-owned failing acceptance baseline. App.jsx is deliberately empty. The future hosted factory run must implement it, pass unchanged tests and build, and obtain independent review. Do not call this template a completed dashboard or silently satisfy it through manual implementation.
