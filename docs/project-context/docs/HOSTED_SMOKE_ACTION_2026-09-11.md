# Remaining authenticated release check

The user reports that their normal browser received `ok: true`, `version: 0.1.0`, `tables: 20` from the health endpoint. This is user-reported HTTP evidence. A separate authorized D1 query independently confirms 20 tables and the recorded taxonomy migration.

The remaining blocker is specific to this task's execution paths and credential availability. The task environment has no FACTORY_ADMIN_TOKEN, and available project credential files are absent. Standard connector fetch also rejects the Worker domain under its egress policy. No secret was extracted or rotated, and no network or browser protection was changed.

The minimum remaining action is to run the prepared check from an already permitted normal environment, with the existing FACTORY_ADMIN_TOKEN supplied to the process environment by an authorized local secret mechanism:

```sh
node /Users/neelwork/Documents/Codex/agent-factory-work/verify-hosted-release.mjs
```

Do not put the credential directly in the command line or in chat. Share only the JSON outcome printed by this command.

The script uses six fixed-origin GET requests: health, unauthenticated rejection, authenticated category retrieval, unknown taxonomy version, unknown category and unapproved project. It rejects redirects, checks expected response structures and error messages, stops at the first failure, and never prints credentials or returned task contents. It submits no job and tests no live model execution or POST validation. All 24 offline tests pass, and independent review approved the script. Live execution remains pending. See the [script receipt](../evidence/2026-09-11/release/smoke-script-receipt.json).

Files: [check script](</Users/neelwork/Documents/Codex/agent-factory-work/verify-hosted-release.mjs>), [offline tests](</Users/neelwork/Documents/Codex/agent-factory-work/verify-hosted-release.test.mjs>), [release status](../evidence/2026-09-11/release/status.json).
