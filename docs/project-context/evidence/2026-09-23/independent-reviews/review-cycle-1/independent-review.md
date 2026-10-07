# Independent review: cycle 1

Verdict: **changes_required**. Four actionable findings remain in the frozen common layer and local diagnostic bridge. This review does not establish a hosted MVP.

| Evidence | Result |
| --- | --- |
| Reviewed base | 3642016640b1e6a159c06c4bcd3de474f4b62563 |
| Frozen identity | All nine manifest hashes matched before and after review |
| Decision and usage tests | 25 passed |
| Runner recovery tests | 17 passed |
| Independent reproductions | Four gaps reproduced offline |
| Implementation changes | None made by reviewer |
| Shared weekly usage | 24%, inherited baseline 14% |
| Usage boundary | Warn above 24%; pause at 34% |
| Reset | 2026-09-29 16:20:09 UTC |
| Task token attribution | Unavailable; shared delta is not task attribution |

The replay was created from the base Git archive plus the nine frozen files. Tests used installed dependencies and synthetic fixtures. No package installation, real model call, credential read, account access, deployment or worker delegation occurred. Codex MCP and terminal preflights passed. No held or pending skill was executed.

## Findings

### 1. [P1] Reject failed child execution before trusting a receipt

Location: `scripts/prepare-coding-job.mjs:52-55`, continuing through line 61.

The CLI ignores `child.status`, `child.error` and `child.signal` when deciding success. It opens the existing receipt by ID and reports `verified` whenever that receipt says verified. A receipt from an older direct runner invocation can exist even though the separate preparation reservation directory does not. If the new runner fails before replacing the old receipt, including a changed assignment fingerprint or invalid repository, the wrapper attributes the old success to the new assignment.

Reproduction: seed `<evidence>/fixture/receipt.json` with an older verified result, leave `fixture-preparation` absent, and invoke the actual CLI with a different assignment whose repository is absent. Only Jev fetch is mocked; the Python runner is real. The runner exits 1. Nevertheless the wrapper exits 0 and prints `state: verified`. Its own `execution.json` simultaneously records `exit: 1` and `state: verified`.

Require successful child completion and an authenticated relationship between the returned receipt and the exact prepared assignment. Never reuse an unrelated receipt merely because its path has the same ID. Preserve a blocked execution result for spawn errors and missing or mismatched receipts.

### 2. [P1] Normalize JSON parse failures before logging them

Location: `src/lib/decisions.ts:109`; sink at `scripts/prepare-coding-job.mjs:65-69`.

`JSON.parse` errors can include a prefix of the HTTP body. The client propagates the original SyntaxError, and the CLI both writes its message to `blocked.json` and prints it. The comment claiming that HTTP bodies are excluded is therefore false for malformed HTTP 200 responses. A provider or intermediary response containing private data can expose that data through logs and evidence, even though non-2xx bodies are correctly suppressed.

Reproduction: a mocked HTTP 200 response containing `SYNTHETIC_PRIVATE_MARKER` throws `Unexpected token 'S', "SYNTHETIC_"... is not valid JSON`. This is synthetic data, not an observed credential disclosure. Catch parsing failures inside the client and replace them with a fixed message that contains no provider text; do not print a raw error cause.

### 3. [P2] Persist known usage before rejecting a no-fit decision

Location: `src/lib/decisions.ts:169-178`; caller at `scripts/prepare-coding-job.mjs:35-36`.

A valid Jev answer can choose `none`, report token usage, and correctly block route selection. `prepareDecision` throws before returning its response evidence, so the caller never persists `decisions.json`. The model call is consumed but the tokens disappear from durable records. Invalid decisions with reported usage have the same structural problem because response validation occurs before an attempt receipt is returned.

Reproduction: mock a valid Jev response with `input_tokens: 20`, `output_tokens: 5`, and `none` for the route choices. Invoke the actual CLI. It exits 1 with the expected no-route error, but the preparation directory contains only `started.json` and `blocked.json`. Neither records the provider call or its known 25 tokens. A later dashboard cannot distinguish this charge from a preparation that never called Jev.

Record each attempted provider call independently of downstream selection success. Preserve safe usage, observation time and outcome before throwing. Missing provider usage must remain unknown, with the attempted call still counted.

### 4. [P2] Include skill tool requirements in eligibility filtering

Location: `src/lib/decisions.ts:16-25` and `140-143`.

Catalog eligibility checks project, approval, size and content hash, but it cannot check a skill's required tools because the catalog contract has no such field. The task tool check at line 133 covers only the task's declared tools. A valid approved skill may require additional tools that are unavailable or disallowed for this task. It is still transmitted to Jev and, if selected, inserted into the coding prompt. This misses the specified tool-availability gate before transmission. It does not itself demonstrate that a prohibited tool was executed.

Reproduction: with only `terminal` allowed, provide a same-project approved skill with matching hash and a `required_tools: ['browser']` declaration. The property is accepted from the JSON catalog but ignored. The offline decision callback observes the skill content in its request, and the returned selected skills includes it. The current TypeScript catalog type cannot express a tool requirement for an otherwise legitimate skill either.

Add a validated catalog tool contract and exclude entries whose requirements are not both available and authorized before constructing the provider request. Keep this decision independent of Jev's relevance score.

## Evidence and limits

[Manifest](manifest.json), [hash verification](hash-verification.json), [test output](reviewer-vitest.log), [runner test output](reviewer-runner-tests.log), [reproduction source](reviewer-reproductions.mjs), and [reproduction results](reviewer-reproductions.json) are in this assigned review directory. The reproduction source uses a clearly synthetic key file and replaces fetch before importing the CLI. No real key was read or used.

The JSON error truncates the synthetic marker. The result's `leaks_response_excerpt` field records the observed prefix. The security finding concerns that disclosed prefix.

The timeout and explicit model-argument changes passed the runner recovery suite. Held, pending, other-project and changed-content catalog entries are excluded in the supplied tests. The example route registry is disabled by default. No additional concrete blocker was found in those portions during this bounded review.

`usageSnapshot.ts` is a minimal transformation, not a collector or durable accounting system. Hosted authentication, provider compatibility, production freshness/error propagation, a dashboard refresh cycle and the actual coding/deployment acceptance job were outside this frozen review. Passing these unit tests does not establish those capabilities. No remediation was made, and no additional review cycle was started.
