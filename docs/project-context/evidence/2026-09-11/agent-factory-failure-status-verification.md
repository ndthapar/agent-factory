# Agent Factory failure-status fix

Verified and deployed on 11 September 2026. Commit `6f7a4f5ac048f3c9d862f7cc89a2f466fcdf1c80` is on GitHub main and its CI passed.

Implementation checkout: `/Users/neelwork/Documents/Codex/agent-factory-implementation`.

The controller now marks a run failed when all its tasks have finished and at least one failed. Only runs whose tasks all succeeded are marked done. Empty runs and runs with unfinished or unknown task states remain open. Existing task errors are preserved. Report wording and completion events use the same final status.

Validation:

- 72 tests passed, including 11 new completion and reporting regression tests.
- Type checking, lint and whitespace checks passed.
- Wrangler deployment dry run passed. This did not deploy the Worker.
- Independent focused code review passed with no actionable findings. The reviewer inspected the tests but did not rerun them.

Node type definitions were added as a development dependency for the SQLite test fixture. No existing locked dependency versions changed.

Scope excludes historical run corrections, task retry/recovery redesign and report delivery response checking.

The existing Cloudflare Worker was updated through the authorized connector. Its deployed JavaScript SHA-256 exactly matches the tested local Wrangler bundle. The active version receives 100% of traffic. Existing bindings, Workflow identity and logging configuration were retained. No new live test job was submitted, so validation combines regression tests, CI and deployed source verification rather than a fresh end-to-end job.

Deployment evidence is recorded in `agent-factory-release-2026-09-11.json` beside this file.
