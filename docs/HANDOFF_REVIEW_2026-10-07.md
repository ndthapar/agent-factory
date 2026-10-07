# Independent documentation and preservation review

Reviewed 7 October 2026. This report covers the uncommitted documentation candidate based on `6fd3dc4` and recovery candidate based on `09b2250`. Review was read-only for both candidates. Only this report was written outside them.

Verdict: two preservation corrections are needed before publication. No additional actionable documentation or credential-exposure finding was identified in the reviewed scope. Runtime, adapter and deployment approval are explicitly outside this verdict.

## Findings

### P2: Make recovery destinations resolvable

`docs/PRESERVATION_MANIFEST.json:3007` and the following 20 recovery entries use `preservation-branch/` as a destination prefix. That directory exists in neither candidate. The manifest has no branch field or documented prefix-resolution contract. A successor validating destination paths literally reports 21 missing files even on the recovery branch.

The underlying files are present and match the recorded source hashes after stripping that prefix. Add an explicit branch plus repository-relative destination, or document the virtual prefix and its exact resolution rule in the manifest and handoff. Validate the resulting rule against both branch contents.

### P2: Include the ignored archival fixture

`docs/PRESERVATION_MANIFEST.json:1219` records `docs/project-context/evidence/2026-09-11/nightshift-current/recovery-cases/test_ignored_trusted_file_is_protected/job/checkout/__pycache__/trusted.py`. It exists and matches its source, but the copied historical checkout `.gitignore:1` ignores it in both candidates. Ordinary recursive Git staging omits the file, invalidating published preservation coverage.

Explicitly stage this exact historical source fixture without changing archived bytes. Verify every applicable manifest destination against the Git index or final commit, not only the working directory.

## Evidence checked

| Inspection | Result |
| --- | --- |
| Original source identity | Recovery history includes all three later commits |
| Main executable baseline | All tracked non-document files match `6fd3dc4` |
| Recovery executable baseline | All tracked non-document files match `09b2250` |
| Shared handoff documents | Identical across the two candidates |
| Preserved source bytes | All 521 copies match after virtual-prefix resolution |
| Saved context coverage | No files omitted from docs, sources, evidence or exports |
| Current guide links | All repository-relative targets resolve |
| Current guide absolute links | None found outside policy snapshot |
| Global policy snapshot | Exact match to current global AGENTS.md |
| Private file names | No .env or auth.json files in recovery candidate |
| Credential-pattern inspection | Only an explicit synthetic test fixture matched |
| Whitespace check | `git diff --check` passed |

All 500 shared archival copies match their original source files. The 21 recovery-only files, including the unfinished template, candidate and runtime evidence, also match source bytes. The App.jsx acceptance baseline returns null; it remains deliberately unfinished.

The review read the new status, memory, architecture, handoff, findings, index, runtime and preparation guides. It compared their principal claims with the original audit, deployment receipt, Node/Python checks, timed-out registry operation, common-layer checkpoint, local diagnostic receipt, and final installation review. Hosted source configuration and auth behavior were inspected as needed. The guides correctly distinguish component tests, live setup checks, unresolved authentication, and absent end-to-end dashboard delivery. They preserve the two-cycle repair pause and do not treat Workflow completion as successful installation.

Current guide link validation excludes historical absolute links retained for provenance. Credential-pattern screening is not a guarantee that all secrets are absent. No archived source, skill, provider call, cloud operation, runtime test or publication was executed. No credentials were read or printed.

## Preflight and usage

Fresh read-only Codex MCP access succeeded. The harmless terminal test produced the expected text and exit 0. Shared weekly usage was 5% at review start and 6% at the review milestone. The documentation task baseline remains 2%, with warning above 12%, pause at 22%, and reset 14 October 2026 at 16:23:43 UTC. Task-attributed tokens are unavailable; concurrent activity can contribute to the account delta. No additional agents were used.

## Correction recheck, 7 October 2026

Final verdict: **approved for documentation and preservation publication within this reviewed scope**. Both findings above are resolved. This verdict does not approve runtime repair, the coding candidate, deployment or new account access.

The staged manifest now gives every file an explicit branch list and repository-relative destination. I independently read Git-index blobs and verified all 500 applicable entries on the main candidate and all 521 on the recovery candidate against recorded SHA-256, byte size and original source hashes. Every applicable entry is staged, including the ignored trusted.py archival fixture. No missing, mismatched or conflicted entry was found.

Historical Git metadata is now inert reference data. All 43 affected manifest entries retain their original bytes under git-metadata.reference. Neither candidate contains nested .git paths or staged gitlinks. The manifest and documentation index explain the path transformation. Original source hashes remain unchanged.

| Recheck | Result |
| --- | --- |
| Main applicable preservation entries | 500 verified in Git index |
| Recovery preservation entries | 521 verified in Git index |
| Nested repositories or gitlinks | None |
| Existing runtime baselines | Unchanged at both original refs |
| Unstaged changes at verification | None |
| Staged credential-pattern scan | No matches in tested patterns |
| Active-guide staged whitespace check | Passed on both candidates |

The earlier whitespace pass applied only to the then-unstaged tracked diff. The full staged diff now includes unchanged historical files and reports original whitespace in 59 archived files. These bytes should remain intact. A separate staged check of active guides, working instructions, manifest and ignore rules passed. The exact global policy snapshot is preserved separately.

Shared weekly usage at recheck was 7%, a five-point increase over the documentation task's 2% baseline. The reset time and thresholds are unchanged; task attribution remains unavailable. No runtime tests, network calls, repair attempts or additional agents were used in the recheck.
