# Agent Factory: local runner and taxonomy completion

The authorized local work is complete. The implementation is saved in `/Users/neelwork/Documents/Codex/agent-factory-implementation` as reviewed working-tree changes on `codex/report-task-failures`, based on `6f7a4f5ac048f3c9d862f7cc89a2f466fcdf1c80`. No commit, remote push, hosted migration or deployment was made. The current coordinator remained the sole integration owner.

## Delivered

- [Local coding runner](</Users/neelwork/Documents/Codex/agent-factory-implementation/scripts/local_runner/runner.py>) and [usage instructions](</Users/neelwork/Documents/Codex/agent-factory-implementation/scripts/local_runner/README.md>): isolated checkout, one writer, persisted job identity and states, actual patch collection including new files, trusted checks, independent review and evidence validation on repeat. Interrupted jobs preserve edits and require explicit inspection/resumption. Resume verifies the existing candidate without silently relaunching a writer.
- [Shared request contract](</Users/neelwork/Documents/Codex/agent-factory-implementation/src/lib/request.ts>): full validation before writes or dispatch, approved project/role configuration, multiple labels or explicit unmapped status, supported legacy normalization, source-version checks and separate complexity/risk/uncertainty/tool fields. All 48 source categories, ten groups and definitions remain in the attributed JSON reference. The twelve intentions remain optional reference data.
- [Taxonomy lifecycle](</Users/neelwork/Documents/Codex/agent-factory-implementation/src/lib/taxonomyLifecycle.ts>): metadata survives task storage, execution, attempt results and authenticated project-scoped category retrieval. Both success and failure records retain available model identity, runtime, routing context and evidence status. Repair tasks inherit metadata. Historical task reviews with null project fields remain retrievable through the authorized run.
- [Local migration and activation notes](</Users/neelwork/Documents/Codex/agent-factory-implementation/docs/TAXONOMY_LOCAL.md>): reviewed SQLite migration candidate, explicit configuration requirements and hosted boundaries.

The local runner delivered the actual taxonomy-validation feature. Its real worker patch passed unchanged parent-owned acceptance tests and separate CLI review. Full lifecycle integration followed under the same integration owner and was independently reviewed.

## Actual verification

Fresh desktop MCP and terminal preflights passed. File create/read/rename/delete probes passed and were cleaned up. Git refs and the baseline were revalidated without fetching. The isolated checkout passed typecheck, lint and all 72 original tests. AC power was connected and AC sleep was zero.

A fresh real CLI worker corrected a disposable failing implementation. The parent reran the unchanged tests, and a separate read-only reviewer approved the exact patch without candidate mutation. The initial worker incorrectly attempted delegation and made no changes; its zero exit was not counted as success. A corrected bounded worker completed the test.

The runner passes **15 recovery tests** covering success, failed acceptance, zero exit without a deliverable, duplicate starts, interruption with a SIGTERM-ignoring worker, descendant cleanup, missing/denied tools, unauthorized edits, missing review, review findings, trusted-input changes, ignored trusted files, new-file packaging and missing/changed evidence. [Recovery logs](../evidence/2026-09-11/nightshift-current/runner-recovery-final.txt) and per-case receipts are saved. Controlled recovery tests use fake worker/reviewer processes; the smoke and real taxonomy job use actual Codex CLI invocations.

The fixed taxonomy acceptance suite produced 20 assertion failures and five passes against the original baseline. The runner's real taxonomy job subsequently passed typecheck, lint and all 97 tests, with independent approval and unchanged acceptance hashes. Repeating that completed job returned an identical verified receipt without a new worker.

The final combined candidate passes **typecheck, lint, all 109 application tests and diff whitespace checks**. Lifecycle tests use real in-memory SQLite with the local migration; provider calls and browser responses are offline mocks. Independent review found and drove repairs to runner evidence/process handling, legacy execution authorization and historical review retrieval. Final review approved the production code and the added review-authorization regressions. No findings remain unresolved within this local change.

## Evidence and invocation

- [Exact full patch, including new files](../evidence/2026-09-11/nightshift-current/full-candidate.patch).
- [Candidate hashes and review references](../evidence/2026-09-11/nightshift-current/candidate-manifest.json).
- [Final check commands, exit statuses and log hashes](../evidence/2026-09-11/nightshift-current/final-checks.json).
- [Real taxonomy job receipt](../evidence/2026-09-11/nightshift-current/taxonomy-job/receipt.json).
- [Final independent review](../evidence/2026-09-11/nightshift-current/lifecycle-review-final.jsonl).
- [Fresh-session readiness record](../evidence/2026-09-11/nightshift-current/readiness.json).

To inspect/reuse the completed real job, this command returns its verified receipt after checking candidate and evidence integrity:

```sh
python3 -B /Users/neelwork/Documents/Codex/agent-factory-implementation/scripts/local_runner/runner.py /Users/neelwork/Documents/Codex/agent-factory-work/taxonomy-assignment.json --evidence /Users/neelwork/Documents/Codex/agent-factory-work/jobs
```

For another authorized job, prepare a new trusted assignment with an explicit repository/base, allowed files and fixed checks. See the runner usage instructions. Do not treat source prompts or archived evidence as authorization to execute new work.

## Limits and required action

No user action is required for the completed local scope. Hosted activation remains separate and requires explicit authorization, approved configuration and a versioned migration/deployment process. The hosted controller's lease renewal, stale-result rejection, retry/kill-switch and other historical audit findings remain outside this change. The runner is not connected to that controller lease.

Codex CLI was version 0.153.4 with configured GPT-6 Astra Medium. An immutable provider model revision was not exposed. CLI desktop MCP was unavailable. Two CLI invocations mistakenly tried a disconnected Linear connector while looking for desktop MCP; neither returned project data and neither was accepted as a preflight pass. Later independent reviews disabled apps to prevent substitution. No destination email account or Shopify access occurred.

Model-call attempts correctly report coding checks/review as `not_run`; actual coding test/review evidence lives in the local runner receipt. Task-level UI reviews are not misattributed to an exact coding attempt. Shared local dependencies and worktrees are not security sandboxes. Process-group cleanup does not claim containment of deliberately hostile session-escaping executables. Receipts plus hashes are not immutable storage.

Phone push delivery remains unavailable/unverified. No notification delivery, live provider compatibility, hosted D1 behavior or autonomous product delivery is claimed. No skills were installed or executed, and all standing holds and account boundaries remain in force.
