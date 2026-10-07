# Hosted fixed React coding job candidate

This is a reviewed-input job engine for the Agent Factory `usage-dashboard` fixture. It is an isolated candidate. It has not called a live model, run in Cloudflare, authenticated any account, or changed the integration checkout. The only generated source it accepts is `App.jsx`.

The source process calls a credentialed model port for one writer response, stages the seven exact fixture files plus the model's `App.jsx` in a separate credential-free build port, runs the fixed checks, destroys that build port, then calls the model port once for independent review. It writes `result.json` and, only after a clean review, `App.jsx` to the job output directory. The original fixture stays unchanged.

## Required host integration

Import `runJob` and `runModel` from `job.mjs` inside a trusted hosted controller. Call:

```js
const result = await runJob({
  fixtureDir: '/workspace/usage-dashboard-fixture',
  jobDir: '/workspace/results/one-job',
  assignment: {
    writer: {model: 'gpt-6-sol', effort: 'medium'},
    reviewer: {model: 'gpt-6-astra', effort: 'medium'},
  },
  modelPort,
  checkPort,
});
```

`modelPort` has a unique `id` and `invoke(request)`. The trusted model container can implement it with `runModel({...request, codexHome: '<fresh-authorized-hosted-auth-home>'})`. The CLI invocation uses `@openai/codex@0.156.0`, a read-only sandbox, JSONL events, a strict output schema, an ephemeral session, ignored user configuration/rules, and disabled optional shell, browser, app, plugin and collaboration features. The prompt includes only the trusted task, acceptance fixture and source. Writer and reviewer are separate CLI calls. Each call is killed at 300 seconds. No writer retry occurs. The controller must verify the hosted Codex auth belongs to an authorized account; never use or access ndthapar@gmail.com.

`checkPort` MUST be a different isolated container, with a different filesystem and no access to auth files, Worker secrets, host encryption keys or the credentialed container. It has `id`, `assertCredentialFree()`, `stage(files)`, `hashes()`, `run(command)` and `destroy()`. `stage` receives only the seven allowlisted files. `run` accepts only `install`, `test` or `build`, mapped inside the trusted port to:

```text
install -> npm ci --ignore-scripts --no-audit --no-fund
test    -> npm test
build   -> npm run build
```

The build port must not expose an arbitrary command endpoint. Its `run` result is `{passed,exit_code,timed_out,output_overflow}`. The port should cap install/test/build execution time at 120 seconds each, avoid logging raw output, and allow npm registry access only for install. `hashes()` returns SHA-256 hex values for exactly the seven root fixture files. `destroy()` returns `true` only after confirming the isolated container is stopped. The engine refuses to review when destruction is unconfirmed. The port interface is implemented by the integration owner. This candidate does not claim the two containers exist or that a callback's attestation is independent proof.

The build port must be separate even if the model port removes auth.json before tests. Generated JavaScript could leave a background process waiting for credentials to reappear. A separate container and destroyed build environment close that path. Owner review must confirm separate container IDs, storage and network policies before a hosted run. A single `max_instances: 1` Sandbox binding cannot serve two concurrent instances; the owner must sequence the instances or configure the reviewed capacity.

The model port runs `codex exec` with structured output. Controller code, not the model, writes `App.jsx`. The check port runs unchanged `npm test` and `npm run build`. The reviewer receives the exact `App.jsx`, fixture requirements, check pass/fail outcomes and source hashes. Approval requires `approved: true` and an empty findings array. Any failure records a stage and stops the chain.

## Evidence and usage

The engine verifies hardcoded SHA-256 hashes of the original fixture before starting. It then checks all seven files' hashes after staging and after each fixed check. Only `App.jsx` may differ from baseline. The current source snapshot is recorded in `evidence/fixture-hashes.json`. The fixture lives in `/Users/neelwork/Documents/Codex/agent-factory-implementation/templates/usage-dashboard`; these files were read only.

Each model invocation's final `turn.completed.usage` is recorded once. Missing, malformed or ambiguous usage is `null` and counted as an unknown call. Input and output totals are computed separately only when all contributing values for that dimension are known. No event-level and turn-level values are added together. Process errors, timeout and overflow cannot be treated as success. The output contains no raw subprocess stdout, stderr, device code, token, account identity or auth cache content. The built app is not published by this engine.

The installed local `@openai/codex@0.156.0` reports `codex-cli 0.156.0`. Its `exec --help` confirms `--output-schema`, `--json`, `--sandbox read-only`, `--ephemeral`, `--ignore-user-config`, `--ignore-rules` and `--disable`. Its feature list contains every optional feature disabled here. This checks CLI surface only. The hosted model route, exact JSONL events, model output, fixture execution and true cross-container isolation still require a bounded live check after integration and independent review. Official references: [Codex CLI](https://developers.openai.com/codex/cli/reference), [Codex configuration](https://learn.chatgpt.com/docs/config-file/config-sample), [Sandbox command timeout](https://developers.cloudflare.com/sandbox/api/commands/).

## Offline validation

`npm test` passed 12 tests using fake model and build ports. Tests check the allowed assignment, one writer and reviewer, no writer retry, fixed stage ordering, immutable fixture, staged file hashes, clean review, unknown token usage, separate port IDs, credential-free attestation, failure cleanup and model CLI flags. No model or hosted container was called. A separate independent review of this candidate and the eventual integrated adapter remains pending.

Shared account baseline is 14%, latest observation 29%, warning above 24% already sent, pause at 34%, reset 1790698809. Account-wide usage includes other work; task attribution and task token count are unavailable. No purchase or reset was made.
