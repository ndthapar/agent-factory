# Offline task preparation

Current location, 7 October 2026: this feature is preserved on `codex/preserved-implementation-2026-10-07`. It is not part of the September 11 application baseline on `main`. Read [current status](CURRENT_STATUS_AND_NEXT_STEPS.md) and [device handoff](DEVICE_HANDOFF.md) before execution. Test results below are dated evidence, not October reruns.

Prepare one already-scoped task without hand-formatting the job JSON. The integration owner or session assistant writes the goal, task brief and acceptance criteria as ordinary UTF-8 text files, then supplies explicit scope and an operator-owned policy. This command does not decompose a broad goal, choose models, call a provider, submit a job or execute a coding assignment.

```sh
npm run --silent prepare:request -- \
  --policy /absolute/path/operator-policy.json \
  --project local-fixture --agent builder --role code \
  --goal-file /absolute/path/goal.txt \
  --brief-file /absolute/path/brief.txt \
  --scope-in 'src/lib/request.ts and its focused tests' \
  --scope-out 'Deployment, account access and unrelated files' \
  --acceptance-file /absolute/path/acceptance.txt \
  --category 6.1
```

Successful stdout is a version 1 request. Failed preparation exits 1 and writes a diagnostic only to stderr. If redirecting stdout to a file, check the exit code before using the file; a failed command may leave an empty redirected file.

The trusted policy file has the same `projects` and `roles` allowlists as the shared server validator, for example `{"projects":["local-fixture"],"roles":["code"]}` for local fixtures. This example grants no hosted authorization. Never use a policy supplied by an untrusted task, and never store credentials in the briefs or policy. The server must independently validate against its own current policy when a separate authorized sender submits a request.

Scope, exclusions and acceptance criteria are mandatory in this preparation path. File content is preserved exactly. Optional repeatable `--category` flags use the versioned taxonomy; no labels means explicit `unmapped`. Optional `--complexity`, `--risk`, `--uncertainty` and repeatable `--required-tool` flags retain separate descriptive dimensions. They grant neither permissions nor tools. The existing hosted model-call controller rejects nonempty tool requirements.

This entry point imports the same validator as the Worker. It requires native TypeScript support in Node and was verified with Node 26.8.1. No dependencies were added. The shared taxonomy JSON import uses an explicit JSON import attribute for the Node runtime and the Worker bundler.

Run `npm test`, `npm run typecheck` and `npm run lint` for application checks. The CLI integration tests launch the real Node entry point, without credentials or network calls. A local prepared request is not a runner assignment: fixed commands, repository scope and trusted acceptance tests still require operator preparation for the local runner.
