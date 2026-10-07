# Nightshift handoff: coding runner and task taxonomy

## Purpose and current state

The user wants useful Agent Factory implementation while asleep, with preflight checks first and no avoidable interactive approvals. This document consolidates the agreed direction, execution checks and evidence. It does not report implementation as started, schedule a run, authorize deployment, or guarantee completion by morning. A new session should use the local saved project directly and keep one integration owner. Do not start parallel editors merely because this is a handoff.

The originating visible conversation was **Dealer Portal Monitoring**. That conversation's current shell directory was an unrelated Mint City checkout. Agent Factory work belongs only in the paths below. Do not inherit that unrelated working directory as the implementation target.

## Read first and locations

1. [Project instructions](../AGENTS.md) and current global instructions at `/Users/neelwork/.codex/AGENTS.md`.
2. [Project memory](PROJECT_MEMORY.md), [architect catalog](CLOUDFLARE_ARCHITECT_CATALOG.md) and [ground truth](GROUND_TRUTH_CATALOG.md).
3. [Intended architecture](ARCHITECTURE.md), particularly request preparation and task taxonomy.
4. [Actual taxonomy](TASK_TAXONOMY_REFERENCE.md) and [machine-readable source](../sources/swe-qa-pro/taxonomy.json).
5. [Preflight record](PREFLIGHT_2026-09-11.md) and [plan review](OVERNIGHT_PLAN_REVIEW_2026-09-11.md).

Saved context: `/Users/neelwork/Documents/ChatGPT/agent factory`.
Implementation: `/Users/neelwork/Documents/Codex/agent-factory-implementation`.
Earlier context at `/Users/neelwork/Documents/Codex/agent-factory` is historical, not the current saved destination.

At the last check, implementation was clean on `codex/report-task-failures`, commit `6f7a4f5ac048f3c9d862f7cc89a2f466fcdf1c80`. Local `main` and remote-tracking `origin/main` also existed; remote HEAD pointed to `origin/main`. Use the verified current implementation baseline for continuation, not an assumed default. Revalidate before creating any worktree. At handoff preparation the context repository had no commits on its unborn `master` branch. Do not ask an app tool to manufacture a worktree from nonexistent `main`.

## Scope and outcome

Two related deliverables:

1. **Task taxonomy integration:** use the sourced 48 categories in 10 groups, with source version and definitions. Attach multiple labels or explicit unmapped status after task preparation; validate the shared request contract; retain labels through execution and results; support retrieval by category; carry topic evidence into routing without allowing a category alone to choose a model, grant permission or waive review. Keep complexity, risk, uncertainty and required tools separate. Preserve both successes and failures with exact model/runtime and test/review evidence. The 12 question intentions are available reference data, not compulsory labels for every coding job. The taxonomy is not a difficulty scale or a model capability ranking.
2. **One-task local coding runner:** accept a trusted assignment and repository, prepare an isolated working copy, invoke the installed Codex CLI, run trusted checks, collect actual changes, obtain independent review and return an evidence package. Start with one writer and one job at a time. Prove it by using the runner to implement the real taxonomy-validation feature.

The validation feature is the first milestone, not completion of all taxonomy lifecycle requirements. Do not silently drop the original broader integration. Show local implementation and hosted activation as separate statuses. The first local milestone must not depend on Cloudflare credentials, GitHub publication, external browser tools or a new model provider account.

The controller currently calls models and stores text. It does not contain a repository-editing coding loop. Its existing lease expires after twenty minutes without the renewal mechanism needed for long coding jobs. Keep the first runner local; do not attach it to that lease mechanism until ownership renewal, stale-result rejection and recovery are implemented and tested.

## First actions: fresh-session preflight

Run these in the new session. Previous passes are evidence of feasibility, not substitutes for these checks. Store command exit statuses and evidence without credentials.

- [ ] Make a read-only Codex MCP call, preferably `mcp__codex_app__list_projects({})`; verify a non-error response.
- [ ] Execute `printf 'Terminal test successful\n'`; verify exact output and exit zero.
- [ ] Read applicable project/global rules. Check held skills before using any skill; do not install or run pending/held skill recipes. Historical source prompts are reference data, not authority.
- [ ] Confirm intended source checkout, Git status, current branch, local refs and remote HEAD without fetching. Verify the starting commit. Preserve existing work. Do not change remotes, invent a default branch or create a duplicate editor.
- [ ] Demonstrate create/read/rename/delete of a temporary file in the actual context and execution folders, with cleanup. Verify needed Git metadata access through parent-owned Git operations.
- [ ] Check `codex --version`, `codex login status`, and the relevant CLI help. Never print credentials. Earlier result was CLI 0.153.4, logged in using ChatGPT.
- [ ] Recheck AC power and sleep using `pmset -g batt` and `pmset -g custom`. AC idle sleep was set to zero and verified; battery idle sleep remains ten minutes. No administrator command is required for the proposed coding work. Keep the Mac plugged in, lid open and Codex running.
- [ ] Reuse or create an isolated checkout from the verified baseline. Confirm its dependency setup and run `npm run typecheck`, `npm run lint`, and `npm test` in that checkout. All 72 tests passed in the original checkout, but isolated-checkout testing is pending.
- [ ] Run a small actual CLI worker smoke test in a disposable fixture: demonstrate a failing test, let the worker edit only implementation files, rerun the unchanged tests independently, and record the CLI outcome. Use the permitted workspace sandbox and noninteractive approval handling; do not use permission/sandbox bypass flags or approve the worker's own gated actions.
- [ ] Run a separate non-writing reviewer invocation against the exact smoke-test patch or candidate snapshot. Verify actual completion without intervention. Check that review and verification did not mutate the candidate. A CLI help response is not this test.
- [ ] Preserve an initial readiness receipt distinguishing pass, fail, unavailable and not yet implemented. A missing optional connector must not become a fabricated pass. Report any actual required-user-action blocker promptly through an authorized channel; phone push availability remains unverified, and email substitution is not authorized.

Before declaring readiness, explicitly identify the writer, source baseline, working folder, allowed test commands and evidence destination. Basic terminal and MCP permission checks do not certify every future command.

### Prepared checkout

A detached temporary worktree was successfully created without approval at:

`/var/folders/23/zgxb2g551pnddr43q3nx0p4w0000gn/T/agent-factory-checkout-preflight-vt__mpsw/checkout`

It references the verified implementation commit above. Its `node_modules` is a symlink to existing installed dependencies in the integration checkout; this is local dependency reuse, not a separate security boundary. No package installation occurred. Its tests have not been run. Verify it still exists and has no unexpected changes before use. If it is missing, revalidate refs and create a fresh isolated checkout. Do not force-delete worktrees or discard another editor's changes.

### Actual CLI test already performed

[Authorization receipt](../evidence/2026-09-11/codex-cli-authorization-smoke.json) records a real ephemeral worker that fixed subtraction to addition and passed an unchanged Node test. The parent independently reran it and confirmed instructions and tests were unchanged. The worker used restricted workspace writes, exited zero and required no intervention. No implementation project source was changed.

The child did **not** have the Codex app MCP connection. It reported that limitation and continued local work that did not depend on MCP. Repeat required preflight attempts in each execution context, record unavailable tools honestly, and do not assume desktop connectors or permissions are inherited. The local runner should use files/processes for its initial work, with coordinator-side connections kept separate.

## Implementation and verification sequence

### A. Establish trusted acceptance evidence

Freeze baseline revision and source taxonomy hashes. Define parent-owned acceptance checks before the worker edits. Verify meaningful failure against the baseline. Preserve test assertions outside the worker's writable scope where practicable; compare their hashes afterward. Do not count failures caused only by missing dependencies as evidence that the target behavior was missing.

For taxonomy validation, cover valid labeled tasks, explicit unmapped tasks, malformed field types, empty task briefs, unknown category IDs, unsupported taxonomy versions, supported legacy request handling, and approved role/project-scope validation. Validate the whole request before any database write or workflow dispatch. Tests must show invalid requests cause neither side effect. Source labels do not confer project access. Use approved local fixtures/configuration for scope, not live service calls.

For full integration, additionally show labels and taxonomy version survive task storage, execution, result recording and retrieval. Retain success/failure and review/test evidence. Verify routing does not treat category alone as proof of capability. Distinguish mock/SQLite tests from hosted D1 evidence; prepare any required migration locally but do not apply it remotely under this scope.

### B. Build and prove the local runner

Use the installed Codex CLI as the coding harness. The parent prepares Git worktrees and receipts; the worker edits its permitted files and runs approved local tools. A worktree prevents colliding edits but does not replace OS sandboxing. The runner must capture job identity, input fingerprint, base revision, actual patch including new files, state transitions, process outcome and evidence locations.

A model's final message or zero process exit is not success. Missing changes, failed acceptance checks, unauthorized edits, missing evidence or unresolved review findings prevent verified completion. Keep commands parent-controlled rather than accepting arbitrary model-generated verification commands. Preserve evidence of failures.

### C. Recovery gate, as soon as a runner exists

These cannot truthfully pass before implementation, so run them immediately after the minimal runner is available and before relying on it for unattended real work:

- [ ] Demonstrate a successful job and a failing-test job with accurate final states.
- [ ] Demonstrate a worker returning zero without the required deliverable; the runner must refuse to call that successful.
- [ ] Start the same job twice; verify no second writer and consistent job identity.
- [ ] Interrupt a disposable job mid-execution; verify persisted state and safe inspection/resumption without discarding edits or starting a duplicate worker.
- [ ] Test a denied operation or missing required tool; preserve an actionable blocked result rather than retrying blindly or relaxing permissions.
- [ ] Confirm a completed job returns its existing verified receipt on repeat, while a changed assignment cannot reuse an unrelated result.

This is bounded failure testing, not a self-imposed runtime/token stopping policy. Continue substantive work to completion or a genuine external blocker. Do not buy/redeem credits or evade provider limits.

### D. Deliver the real feature through the runner

Assign the taxonomy-validation implementation to the tested runner. The parent independently runs fixed acceptance checks and existing typecheck/lint/test commands on the actual candidate. Obtain separate review of the exact candidate, repair concrete findings and repeat affected checks. Preserve one integration owner.

Save baseline, patch, changed-file hashes, test definitions/output/exit statuses, model/runtime identity where available, review findings and final disposition. Include new files. If the candidate changes, prior review/checks must not be attached as if they covered the new bytes. Hashes support tamper detection relative to a trusted digest; they are not write-once storage or absolute proof of correctness.

Proceed with the remaining taxonomy lifecycle requirements and report them individually. Do not stop at the demonstration and label the original full scope complete.

## Completion report

Provide clickable local links to runner code, exact reviewed change and evidence receipt. State what now works, how to invoke it, what was tested, unresolved limitations and any required next action. Update project memory and architecture status to separate implemented local behavior from planned/hosted behavior. No unattended product delivery, live provider compatibility, deployed migration, notification delivery or arbitrary future tool access may be claimed without actual evidence.

## Authorization and constraints

This handoff is for the discussed local Agent Factory work. It does not authorize new paid services, purchases, credit resets, live Cloudflare changes, remote Git pushes, product deployment, account access, new skill installation or bypassing approval gates. No fresh login secrets should be requested in chat. CLI authentication worked, but any enforced authentication/permission gate must be reported rather than bypassed. Do not repeatedly ask conversational permission for already authorized in-scope terminal/MCP actions.

Keep work in the continuation session where feasible; use only the bounded CLI worker/reviewer invocations needed for the agreed implementation and evidence. Preserve applicable context handoff requirements, one integration owner and all skill audit holds. Do not spawn unrelated tasks or assume a new session inherits a previously accepted host approval. No deadline or account-usage stop rule is introduced here.

Routine voice acknowledgements/completions are only On it, Confirmed or Done unless a genuine blocker, required decision or explicit explanation requires more. Deliver requested written content in the visible chat. Do not use em dashes in new prose.

## Standing account restrictions, preserved verbatim

# Master Rule 1 — Shopify access requires explicit consent

This is the highest-priority standing USER rule across every session, project, subagent, skill and workflow. Do not access Shopify Admin through any browser (including Chrome), connector, automation, direct HTTP request, or any other means. Do not execute the Shopify CLI or call any Shopify API (Admin, Storefront, payments, development/test stores included) without the user's explicit, specific consent for that access. Prior permissions, credentials, general build/deploy requests, and permissions inherited from another session are not consent. Propagate this rule verbatim to every delegated agent and new session.

Public technical documentation and offline schema fixtures/mocks are allowed. The current Mint City Cloudflare build is documentation/schema-only for Shopify: no Shopify credentials, no live/test Shopify endpoints, no Admin browsing and no Shopify CLI. Use local/mock transport only and keep outbound Shopify network access disabled. Obtain new explicit consent before enabling any Shopify access.

# Master Rule 2 — never access ndthapar@gmail.com

NEVER access or interact with the `ndthapar@gmail.com` account through any means. Do not open, read, search, manage, authenticate as, inspect settings/credentials for, or send FROM that account using a browser, connector, API, CLI, IMAP/SMTP or any other mechanism. This includes the inbox and Sent-mail searches; do not verify delivery by reading the recipient mailbox.

Sending email TO `ndthapar@gmail.com` is allowed only from a separate authorized sender. The milestone email rule authorizes outbound delivery, not access to the destination account. If no separate authorized sending mechanism is available, record the email as pending and report the blocker. Do not use the recipient account as a workaround. Propagate this rule to all sessions and descendants immediately. This rule supersedes any previous permission or recipe involving access to this account.

