# Hosted authentication Workflow review, cycle 2

Verdict: **approved for the exact frozen Workflow control addition**. No unresolved actionable defect was identified in the four changed files during this bounded review. The existing hosted-auth code approval remains limited to its previously reviewed scope. This is not evidence of live Workflow execution, live hosted authentication or the complete factory MVP.

| Verification | Result |
| --- | --- |
| Candidate identity | All 15 manifest hashes matched before and after review |
| Changes from cycle 1 | Only the four stated files changed |
| Typecheck | Passed, exit 0 |
| Existing tests | 20 passed |
| Wrangler dry run | Passed; Workflow and Sandbox bindings recognized |
| Frozen Workflow integration checks | Passed with synthetic SDK and step boundaries |
| Reviewer edits | Evidence only |

The exact candidate is identified by [manifest.json](../manifest.json). The changed files are `src/core.ts`, `src/index.ts`, `test/core.test.ts` and `wrangler.jsonc`, recorded in [changed-files.json](changed-files.json). The replay uses copied frozen files and existing dependencies. No deployment, live trigger, container, login, account access, real credential read or agent dispatch occurred in this review.

## Authorization and input boundary

`RuntimeOperations` is a Workflow entrypoint. The public fetch handler still calls the existing bearer-gated HTTP handler and does not expose Workflow creation. There is no added scheduled, queue or HTTP trigger. The workflow binding alone does not create a public invocation route. A valid bearer request to a synthetic `/workflows/trigger` route returned 404, and a missing-bearer request to `/checks` remained 401, with neither calling the runtime.

Cloudflare documents CLI/API invocation and same-account Worker bindings as separate Workflow entry mechanisms. The [instance creation API](https://developers.cloudflare.com/api/resources/workflows/subresources/instances/methods/create/) requires Cloudflare API authorization and lists `Workers Scripts Write` as an accepted permission. This is a separate account control-plane trust boundary, not the dedicated public bearer token. Same-account scripts with an authorized Workflow binding can also invoke it, as documented in [Workflow triggers](https://developers.cloudflare.com/workflows/build/trigger-workflows/). The reviewer did not inspect the actual account's IAM grants or credentials.

The payload must contain exactly one own JSON property named `action`, with one of five literal strings. Eight invalid payload cases, including extra commands, URLs and credentials, were rejected with 400 before Sandbox lookup. All five supported actions dispatched exactly once to the existing fixed operation methods. Caller-controlled command, URL and credential fields cannot reach them through this interface.

The public route's prior reported Cloudflare403/error1010 and the earlier successful deployment/list operation are integration-owner observations. They were not independently repeated here. This patch does not modify the public network policy, bearer gate or Sandbox outbound allowlist. It uses a separately authenticated control-plane mechanism rather than removing those protections.

## Workflow execution and output

The actual frozen `RuntimeOperations.run` method was executed through [workflow-checks.mjs](workflow-checks.mjs), using [workflow-loader.mjs](workflow-loader.mjs) to replace only Cloudflare runtime/SDK boundaries. [workflow-results.json](workflow-results.json) records validation, dispatch, public-gate and serialization outcomes.

| Property | Verified behavior |
| --- | --- |
| Step identity | One stable `fixed-runtime-operation` step |
| Retry configuration | Explicit limit 0 |
| Step timeout | Three minutes |
| Runtime target | Existing single hosted-codex-runtime object |
| Successful result | JSON string containing the existing sanitized Outcome |
| Runtime error Outcome | Status 502 and cleanup uncertainty preserved in JSON |
| Thrown runtime error | Propagates; wrapper adds no application retry |
| Public trigger | None introduced |

The step configuration matches the documented [retry and timeout interface](https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/). The installed Miniflare retry implementation was also inspected: retry eligibility compares attemptedCount against retries.limit, consistent with zero additional retries. This is static/local evidence, not a production retry experiment.

Only already shaped outputs are serialized. Existing shape functions still discard account identity, login IDs, OAuth tokens and raw provider errors. Device verification URL/code, authentication booleans, fixed check outcomes and sanitized quota windows remain intentionally returnable. The Workflow result is durable account-controlled output, so an auth/start device code can now be retained in Workflow history and read by principals permitted to inspect that instance. It is not a public unauthenticated response and does not export the stored OAuth credential file.

## Operational interpretation and limits

Callers must JSON-parse the returned output and check its nested `status` and `data`. Workflow `complete` means the control operation returned a result; it does not imply that runtime checks, authentication or quota collection succeeded. The mock runtime 502 case verifies that this distinction is preserved rather than converted to a success result.

The three-minute step timeout bounds the Workflow attempt. It is not a verified kill switch for an already dispatched Durable Object/container operation, a provider spending cap or a guarantee that no side effect occurred. After a timeout, inspect the operation state before deliberately creating or restarting an instance. A manual restart/new instance is a new invocation; `retries.limit: 0` does not prohibit it. The existing runtime admission guard, fixed methods and bounded process lifetime remain the applicable local controls.

This review did not execute production serialization, IAM denial, runtime cancellation, real container restore or authentication. The original live image/bootstrap, device-login, quota and lifecycle acceptance checks still need their own evidence. No coding turn endpoint is added. Approval does not grant new deployment, account access, billing, secret rotation or policy-bypass authority; the integration owner remains responsible for existing authorization boundaries.

## Evidence and shared accounting

| Artifact | Purpose |
| --- | --- |
| [hash-verification.json](hash-verification.json) | Initial frozen identity |
| [hash-verification-final.json](hash-verification-final.json) | Final frozen identity |
| [typecheck.log](typecheck.log) | Successful typecheck |
| [tests.log](tests.log) | 20 passing tests |
| [dry-run.log](dry-run.log) | Bundling and binding validation |
| [workflow-checks.mjs](workflow-checks.mjs) | Independent integration assertions |
| [workflow-results.json](workflow-results.json) | Recorded synthetic outcomes |

Shared weekly usage remained 29%, with the original baseline 14%, pause at 34% and reset 2026-09-29 16:20:09 UTC. Warning above 24% was already sent. The shared 15-point delta can include concurrent tasks; task-attributed tokens are unavailable. This completes the final second review cycle for the hosted-auth objective. No third review cycle or background work was started. Reviewer stops after reporting to the integration owner.
