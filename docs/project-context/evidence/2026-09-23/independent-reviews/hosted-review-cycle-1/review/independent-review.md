# Hosted authentication independent review, cycle 1

Verdict: **approved for the frozen offline hosted-authentication candidate**. No unresolved actionable correctness or security defect was identified in this bounded review. This is not live deployment or release acceptance, and it does not establish a hosted coding MVP.

| Check | Result |
| --- | --- |
| Candidate identity | All 15 manifest hashes matched before and after review |
| Typecheck | Passed, exit 0 |
| Existing component tests | 19 passed |
| Wrangler dry run | Passed, exit 0; uploaded nothing |
| Extra frozen-class lifecycle checks | Five passed with synthetic ports |
| Integration or context edits | None |
| Live auth, model or container calls | None |

The reviewed identity is the [parent manifest](../manifest.json). The assigned source is `/Users/neelwork/Documents/Codex/agent-factory-work/jev-mvp-2026-09-23/hosted-review-cycle-1/candidate`. Execution used the evidence-only replay directory and already installed dependencies. Candidate source and tests were not changed. No real credentials were read, no packages installed, and no agents dispatched.

## Boundary checks

| Area | Assessment |
| --- | --- |
| Public token gate | Missing, weak or incorrect tokens fail before the lazy Sandbox lookup. Queries, request bodies, unsupported methods and routes do not dispatch. No arbitrary command endpoint exists. |
| Process protocol | The bridge initializes its private stdio connection and restricts RPC methods. Device flow, account read and quota read methods match the documented protocol. Server errors and private response fields are not forwarded. |
| Device response | Only the exact approved verification URL and restricted user code are returned. Login IDs, account identity and OAuth fields are discarded. |
| Hosted credential storage | The configured Worker encryption key is used with AES-GCM and a fresh 96-bit IV. Stored ciphertext is versioned and authenticated. Wrong keys, tampering and invalid credential input fail closed. |
| Secret placement | Worker admin and encryption secrets are not supplied as container environment variables. Restored hosted credentials go to the fixed private hosted directory, followed by mode 0600. The bridge child uses that isolated CODEX_HOME. |
| Persistence outcome | A successful authenticated observation is not returned if encrypting or writing its credential snapshot fails. Error responses are fixed and omit credential contents. |
| Restore lifecycle | The actual frozen class restores encrypted saved auth before starting the bridge when no running process exists. Running processes are reused. Synthetic storage failure produces a generic 502. |
| Network policy | The subclass disables general internet access and lists four exact allowed hosts. ContainerProxy is exported. No Shopify or email destination is listed. |
| Image and tooling | SDK 0.12.9 and the image digest are pinned. Wrangler accepts and bundles the public digest reference. Codex installation and version checks are literal commands. Actual remote image and executable compatibility remain untested. |

The [Cloudflare outbound documentation](https://developers.cloudflare.com/sandbox/guides/outbound-traffic/) supports the configured allowlist pattern and ContainerProxy export. The [command documentation](https://developers.cloudflare.com/sandbox/api/commands/) documents the used process methods and warns that exec timeouts do not kill commands. The fixed-check adapter attempts sandbox destruction on execution exceptions and reports cleanup uncertainty. The [Codex app-server documentation](https://learn.chatgpt.com/docs/app-server) supports the chosen managed device-login and account methods. These documentation checks do not substitute for live protocol or network evidence.

Installed SDK code was also inspected read-only. Its `getProcess` returns null for a missing process, process objects provide `getStatus` and `waitForPort`, and `writeFile`/`readFile` accept the requested paths and UTF-8 content. The Sandbox cleanup code inspected deletes SDK-owned keys rather than the custom hosted-auth key. This is a static SDK check, not a running Durable Object observation.

## Additional lifecycle evidence

[Lifecycle results](lifecycle-results.json) execute the actual frozen `HostedCodexSandbox` class with a synthetic Sandbox base class, synthetic container methods and in-memory storage. The [loader](lifecycle-loader.mjs) replaces only the SDK boundary and the raw bridge asset import; [checks](lifecycle-checks.mjs) leave the candidate implementation unchanged.

| Scenario | Observed result |
| --- | --- |
| Fresh status without stored auth | 409 login_required |
| Fresh device start | Device code returned; no auth snapshot yet |
| Authenticated status | Encrypted snapshot stored; no plaintext marker in storage |
| Bridge absent after saved login | Snapshot decrypted and restored before start |
| Durable storage write failure | Generic 502, no credential data in response |

The encrypted fixture round-trip returned the expected synthetic tokens. The results deliberately retain no plaintext credential contents. Existing bridge tests separately cover response filtering, initialization, unsupported RPC rejection, device-start idempotency and denial of quota reads before authentication.

## Limits and next acceptance evidence

Approval applies to the exact frozen code as a bounded authentication candidate. The public image was not pulled or executed. No Cloudflare container, actual file permissions, real network denial, npm installation, device login, quota collection, cold restore, fifteen-minute expiry or two-minute idle sleep was exercised live. The dry run confirms bundling and configuration acceptance only.

The historical README already identifies device-code expiry/restart limitations. That earlier narrative also describes superseded ephemeral-only behavior; the current top section and reviewed code define this candidate. Revocation, key rotation, account switching and an end-to-end coding turn are not claimed by this review. Untrusted project code must not be added to this credential-bearing container under this approval without separately reviewing isolation.

A user-completed login must use an authorized account. No access to the prohibited account or Shopify is granted. This review does not authorize provisioning, deployment, credential rotation, billing changes or account actions. Those remain with the sole integration owner and the existing user authorization boundaries.

## Evidence and usage

| Evidence | Location |
| --- | --- |
| Initial identity check | [hash-verification.json](hash-verification.json) |
| Final identity check | [hash-verification-final.json](hash-verification-final.json) |
| Typecheck output | [typecheck.log](typecheck.log) |
| Unit tests | [tests.log](tests.log) |
| Dry-run output | [dry-run.log](dry-run.log) |
| Lifecycle assertions | [lifecycle-checks.mjs](lifecycle-checks.mjs) |
| Lifecycle observations | [lifecycle-results.json](lifecycle-results.json) |

Shared weekly usage remained 28% during this review. Original baseline is 14%, warning above 24% was already issued, and pause remains 34%, resetting 2026-09-29 16:20:09 UTC. The 14-point account-wide delta includes possible concurrent work; task-attributed tokens are unavailable. This is cycle 1 of the distinct hosted-auth objective. The prior common-layer approval remains separate. Reviewer stops after reporting to the coordinating integration owner.
