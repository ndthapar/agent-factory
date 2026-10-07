# Hosted installation diagnostic review, attempt 2

Verdict: **approved for the exact frozen registry-probe diagnostic**. No unresolved actionable defect was identified in the two changed files. This is the final repair/review attempt for the current installation objective. The result does not establish that the registry or Codex package is reachable from a live Cloudflare container.

| Verification | Result |
| --- | --- |
| Frozen identity | All 15 manifest hashes matched before and after review |
| Changed files | Only `src/core.ts` and `test/core.test.ts` |
| Typecheck | Passed |
| Existing component tests | 22 passed |
| Actual fixed Node command | Seven synthetic command/classification cases passed |
| Live network or container call | None made by reviewer |
| Implementation edits | None |

The previous approved source was `hosted-install-repair-1`. The exact new candidate is identified by [manifest.json](../manifest.json). Tests ran from evidence-only copies with existing dependencies. [hash-verification.json](hash-verification.json), [hash-verification-final.json](hash-verification-final.json), [typecheck.log](typecheck.log) and [tests.log](tests.log) are the base evidence.

## Fixed probe and classification

`COMMANDS.registry` is a literal Node HTTPS GET for metadata of the pinned `@openai/codex@0.156.0` package on the already allowed `registry.npmjs.org` host. It accepts no caller text, credentials, redirect target or other host. The response callback reads only the numeric status, prints `http_<status>`, and destroys the response without reading its body. The request error callback maps known network/TLS codes to literal labels and all other codes to `network_error`. The ten-second timer exits the Node process with `registry_timeout` when no response or error arrives. Sandbox exec has an additional fifteen-second caller timeout.

The outer `runFixedAction` method accepts only a short allowlist of exact stdout labels. Any other output becomes `unknown`. A non-200 response, failed execution or timeout cannot dispatch the npm install. On HTTP 200, the install retains its prior 120-second command timeout and fetch settings. Its later failure result includes the previously observed safe registry label. The existing timeout exception path still attempts sandbox destruction and reports cleanup as confirmed or unconfirmed.

[registry-checks.mjs](registry-checks.mjs) executes the actual frozen Node command while a preload replaces only `https.get`. It verifies the exact target URL, HTTP 200, HTTP 403, a known TLS code and an unknown error. None of the synthetic private error text reaches stdout. Three further tests feed private/unknown, 403 and redirect-like output into `runFixedAction`; each returns 502, installs nothing and emits only the safe label. [registry-results.json](registry-results.json) records the seven cases. The preload is [registry-mock.cjs](registry-mock.cjs). No network request occurred during these checks.

The probe stops after response headers, so a successful `http_200` establishes only metadata-header reachability. It cannot prove the package archive can be fetched or installed, that package binaries work, or that a later request will succeed. An HTTP redirect is deliberately not followed and is treated as `unknown`, preserving the fixed-host boundary. Registry failures remain diagnostic and may require an external configuration or hosting decision rather than another code retry.

The integration owner's reported 123-second `runtime_failed`, `phase=install`, `cleanup=destroyed` outcome after attempt 1 is prior live evidence, not reproduced here. This repair should classify registry reachability before a third install attempt, but it does not itself solve a blocked registry path. After one authorized live diagnostic, if the installation remains unresolved, checkpoint its outcome and seek revised scope before any further repair cycle. Do not treat this approval as permission for unattended retries or bypassing Cloudflare403/error1010 or SSH400.

Shared weekly usage remained 31%, with original baseline 14%, pause at 34% and reset 2026-09-29 16:20:09 UTC. The 17-point account delta may include concurrent tasks; task token attribution is unavailable. This completes attempt 2 of 2 for the installation objective. No third review cycle or background work was started. Reviewer stops after reporting to the integration owner.
