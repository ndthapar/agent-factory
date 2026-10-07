# Overnight implementation plan review

Reviewed 11 September 2026. This is a review and tightened execution specification, not a claim that implementation has started or that morning completion is guaranteed.

## Assessment

The proposed local single-task runner plus a real taxonomy-validation delivery is a useful first milestone. Authentication, sandboxed editing and test execution have been demonstrated by a real Codex CLI worker. The full runner, isolated-checkout dependency setup, independent review execution and recovery path have not yet been demonstrated. The initial arithmetic fixture is permission evidence only.

Keep coordination in the current conversation where feasible. CLI workers execute bounded assignments under their own enforced permissions; they do not inherit desktop MCP connections. The missing app MCP tool is not required for the proposed local coding path. No new desktop task, hosted service, deployment or provider account is needed for this first milestone.

## Findings and required design changes

### 1. Completion must be decided outside the coding worker

A zero CLI exit code or a prose claim can occur without a valid implementation. The parent must capture the actual changes, verify the accepted file scope and unchanged acceptance tests, and run the trusted checks against the exact candidate. No usable patch, failed checks, missing required evidence or unresolved review findings means incomplete or failed, never passed. A model review is additional evidence, not an independent formal correctness proof.

### 2. A clean checkout is not automatically a runnable checkout

Existing dependencies were verified in the integration checkout, not in a newly created worktree. Before assigning the real job, validate the starting commit, create one isolated checkout and demonstrate the existing typecheck/lint/test commands there. Reuse verified local dependency artifacts where supported, without copying credentials or silently installing packages. A branch/worktree separates edits but is not a security sandbox. The parent owns Git setup and packaging; the child need only write allowed working files, avoiding assumptions about access to shared Git metadata.

### 3. Failures and interruptions need explicit records

Use one job at a time initially. Persist a job identity, input fingerprint, starting revision, state and evidence references. Concurrent launches of the same job must not create two writers. Repeating a completed job returns its verified receipt; an interrupted job requires state inspection before resumption and never implies success. A denied command or missing tool becomes a recorded blocker. Do not blindly restart workers or relax their permissions. Persist checkpoints so recovery can preserve completed work. This is local job recovery, not proof that the hosted controller's existing lease and retry defects are fixed.

### 4. Verification artifacts must identify the exact candidate

Record the assignment, baseline revision, patch, acceptance tests, command arguments, exit statuses, test output, model/runtime identity where available, and review findings. Include new files in the patch/package. Hash the actual tested files and evidence, preserve the baseline and compare candidate hashes after review. If the candidate changes, invalidate the previous review and relevant checks. Hashes make changes detectable relative to a trusted recorded digest; local files plus a hash are not write-once immutable storage or proof of universal correctness. Keep credentials out of receipts and logs.

### 5. The first delivered feature must not be mistaken for the entire taxonomy architecture

The validation gate is the first real job used to prove the runner. Full task taxonomy work also includes persistence through execution/results, category retrieval and use alongside other routing inputs. These remain required for the original broader taxonomy objective. Report each capability separately. Do not call the full taxonomy integration complete when only validation works. Local mocked tests also do not establish hosted D1 migration or live end-to-end behavior.

## Execution order and tangible outputs

1. Freeze the baseline and acceptance criteria, including tests that expose missing behavior before edits. Confirm clean isolated checkout and dependencies.
2. Build the reusable local runner around the installed Codex CLI. Use a fixed parent-owned test command set, restricted worker writes and structured result collection. Existing sandbox restrictions and account rules remain in force.
3. Check runner behavior with controlled success, test failure, absent evidence and duplicate/interrupted job cases. Verify these through the parent rather than accepting worker-generated reports.
4. Use the runner for the real taxonomy-validation change: sourced taxonomy version and category validation, explicit unmapped behavior, full per-task field checks, validation before side effects, and compatibility with explicitly supported existing requests. Unknown or unsupported values must have documented handling. Allowed project scope and roles come from approved configuration, never inferred authorization.
5. Independently run acceptance checks plus existing typecheck, lint and regression tests; review the exact candidate with a separate reviewer invocation. Resolve findings and rerun affected checks. No independent reviewer authentication has yet been exercised by this plan review.
6. Save the runner, reviewed feature patch, reproducible test evidence and a completion report in project context. Continue remaining taxonomy lifecycle work against its own acceptance criteria; preserve partial milestones without presenting them as completion of the full objective.

The useful first result is reusable coding machinery and one actual Agent Factory change delivered through it. Production activation, live Cloudflare handoff, remote pushes, new connectors and notifications are separate, unverified operations. This review has not started or scheduled an overnight implementation run. Keeping the Mac plugged in, lid open and Codex running removes the verified idle-sleep obstacle; it cannot guarantee network, service or application availability.
