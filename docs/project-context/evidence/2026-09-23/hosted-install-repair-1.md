# Hosted installation diagnostic review, attempt 1

Verdict: **approved for the exact frozen diagnostic repair**. No unresolved actionable defect was found in the two changed files. This approves the bounded install command and error reporting change only. It does not establish that a live container installation now succeeds.

| Verification | Result |
| --- | --- |
| Frozen identity | All 15 manifest hashes matched before and after review |
| Changed files | Only `src/core.ts` and `test/core.test.ts` |
| Typecheck | Passed |
| Component tests | 21 passed |
| Live install or SSH call | None made by reviewer |
| Implementation edits | None |

The prior approved source was `hosted-review-cycle-2`. The exact new source is identified by [manifest.json](../manifest.json). A replay containing copies of the frozen files and a link to existing dependencies was used for tests. [hash-verification.json](hash-verification.json), [hash-verification-final.json](hash-verification-final.json), [typecheck.log](typecheck.log), and [tests.log](tests.log) are the evidence.

## Delta assessment

`bootstrap` remains a fixed literal npm command. It adds `--fetch-retries=0` and `--fetch-timeout=20000`, which npm documents as retry count and fetch timeout settings in its [configuration reference](https://docs.npmjs.com/cli/v11/using-npm/config/). The Sandbox command still has the outer 120-second timeout. The 20-second setting bounds each fetch, while the outer timeout bounds the command call; it does not prove the install will finish within 20 seconds.

A nonzero npm result now returns `bootstrap_failed`, the fixed `install` phase, and one of a hardcoded set of npm code names, or `unknown`. The code scans stderr privately for `code <NAME>` and never returns stdout, stderr, a URL, a package body or the matched surrounding text. The new test confirms that synthetic private text following an allowlisted code is excluded and a private unknown code is reported as `unknown`. The allowlisted reason is diagnostic classification, not a policy decision or proof of the root cause.

Exceptions and SDK timeouts still enter the existing catch path. That path attempts Sandbox destruction and reports `runtime_failed`, the fixed phase and either `destroyed` or `unconfirmed`. The added phase starts as `install` for bootstrap and switches to `checks` before version checks. No new retry, network host, command input or public route was added.

The integration owner's observed 127-second failed bootstrap and successful Node/Python checks are useful diagnostic context, not evidence repeated by this reviewer. The change may expose a safer failure class on the next authorized live attempt, but registry reachability, pinned package installation and Codex CLI availability remain unverified until live evidence exists. Cloudflare403/error1010 and SSH400 were not bypassed or retried here.

Shared weekly usage remained 30%, with original baseline 14%, pause at 34% and reset 2026-09-29 16:20:09 UTC. The 16-point account delta can include concurrent work; task tokens are unavailable. This is installation diagnostic repair/review attempt 1 of at most 2. Prior feature-review cycles remain closed and unchanged. Reviewer stops after reporting to the integration owner.
