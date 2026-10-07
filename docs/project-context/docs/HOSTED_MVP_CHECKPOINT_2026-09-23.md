# Hosted MVP checkpoint, 23 September 2026

Work is waiting for the user's decision on another networking repair cycle. The end-to-end React MVP is incomplete. No automatic repair or model job is authorized from this checkpoint alone.

| Delivered | Evidence |
| --- | --- |
| Global TypeSafe skill and live Jev access | Existing audit and connection receipts |
| Future-state architecture and selected MVP roles | [Architecture extension](JEV_HOSTED_MVP_2026-09-22.md) |
| Reviewed Jev preparation and local coding bridge | Commit `2163bfb`, 163 application and 17 runner tests |
| Real local Jev-to-GPT coding diagnostic | Fixed checks and separate review passed |
| Reviewed hosted runtime and CLI workflow | Commit `09b22505bcb1915ee67bb383db4c6aead44e585b` |
| Runtime component tests | 22 tests and independent review passed |
| Cloudflare deployment | [Deployment receipt](../evidence/2026-09-23/hosted-runtime-deployment.json) |
| Real hosted commands | Node and Python checks passed through Wrangler |

The deployed Worker is `agent-factory-hosted-runtime`, version `ada67add-1b4c-44d7-a4a7-42f531466de9`. Its new container application is `a0362ab6-1188-4771-8d6d-5f989168d444`, with one basic instance maximum. The source uses a pinned public Sandbox image and no local Docker. The original `agent-factory` Worker and its existing admin token were preserved. Source commits remain local and were not pushed.

## Established blocker

The first two bootstrap operations failed after approximately two minutes in Codex installation. The first bounded repair disabled npm's internal retries and added sanitized error reporting. The second repair added a fixed HTTPS request to the already allowed npm registry before installation.

That [live registry probe](../evidence/2026-09-23/bootstrap-20260923-03.json) ended at 03:08:38 UTC with `registry_unavailable`, phase `registry_probe`, and `registry_timeout`. No npm installation was attempted after this failed probe. This establishes a timed-out hosted registry request, not its root cause. Node and Python already ran successfully in the same hosted runtime.

Public Worker HTTP requests from this task return Cloudflare 403 with error 1010. Authenticated Wrangler control-plane requests work. The reviewed `agent-factory-runtime-ops` Workflow exposes only five fixed setup operations through Cloudflare account authorization. Network protections were not changed. Wrangler SSH returned WebSocket 400 both initially and after a separate wake attempt; do not repeat an unchanged SSH attempt.

A Workflow marked complete can contain an operation failure. Always inspect the parsed `output.status` and `output.data`, not only the Workflow status.

Both installation repair-and-review cycles are used. The user has been asked whether to authorize one focused networking repair cycle under the original usage threshold. No third cycle should begin without that answer.

## Credentials and runtime limits

Wrangler OAuth authentication is verified. The dedicated runtime's `RUNNER_ADMIN_TOKEN` and `AUTH_ENCRYPTION_KEY` were generated locally and uploaded through Wrangler stdin. Their private autoload source is `.env.hosted-runtime.local` in the saved context folder, mode 0600 and Git-ignored. The TypeSafe credential remains in `.env.typesafe.local`, also mode 0600 and ignored. No secret value belongs in reports, model prompts, frontend assets or command arguments.

Fresh hosted Codex authentication has not started. No desktop auth cache was copied. Encrypted Durable Object credential storage is implemented and independently tested offline, but real sign-in, refresh and restart persistence remain unverified. Runtime setup does not have a model-turn endpoint or a scheduled usage collector yet.

## Remaining MVP work

| Step | Boundary |
| --- | --- |
| Restore hosted package access | Requires the pending repair-scope decision |
| Hosted Codex device sign-in | Requires a fresh user-completed provider flow |
| Verify restart and usage reads | Supported app-server protocol, actual hosted test |
| Integrate the coding-job engine | Separate model and credential-free build containers |
| Run Jev preparation in the hosted job | Eligible catalogs, routing and durable usage records |
| Generate the actual React app | Factory changes only App.jsx in the fixed fixture |
| Verify and independently review | Actual build and behavior results, exact source |
| Publish and test five-minute updates | Protected telemetry, both sources, verified URL |

The frozen coding-job candidate is `/Users/neelwork/Documents/Codex/agent-factory-work/jev-mvp-2026-09-23/fast-worker/hosted-coding-job`. It passed 12 offline tests and still requires independent review and real execution adapters. Its protocol requires separate model and build containers. Temporary deletion of auth.json in a shared container is insufficient isolation because generated code could leave a background process waiting for credentials.

The preserved React baseline is `/Users/neelwork/Documents/Codex/agent-factory-implementation/templates/usage-dashboard`. App.jsx remains deliberately empty. Do not manually implement it and count that as factory execution. Existing source and evidence archives remain reference material.

## Ownership and accounting

The coordinating task `01a0cba4-2b3f-7621-a70a-498393a62596` owns implementation and saved-context edits. Master chat froze its edits at transfer. The implementation checkout is `/Users/neelwork/Documents/Codex/agent-factory-implementation`, branch `codex/report-task-failures`. Untracked template and prototype evidence files are preserved. Installed runtime dependencies are linked to the fast-worker directory and locally excluded from Git; the committed lockfile supports a normal reinstall.

The original weekly baseline remains 14%, latest observation 31%, reset 29 September 2026 at 16:20:09 UTC. The shared increase is 17 percentage points, with concurrent-task attribution unknown. Warning above 24% was given; pause remains 34%. Do not reset this baseline across tasks or successors. Root task tokens are unavailable.

The local diagnostic reported 350,986 GPT input tokens, including 288,384 cached tokens, and 1,994 output tokens. Jev preparation and failure triage reported 1,317 input and 187 output tokens. These exclude orchestration and review-session usage. Overlapping cache and reasoning counts must not be added again.

No new scheduled model work or automatic successor was created. Completed workflow operations are durable. The hosted container was [observed inactive](../evidence/2026-09-23/container-pause-state.json) at 03:10:58 UTC. Both implementation/review workers were observed idle with completed turns. Master chat had already frozen its edits at ownership transfer. The original factory's pre-existing schedule is outside this pause. Phone push is unavailable, and no delivery is claimed. Master Rules 1 and 2, skill holds, independent review, deployment safeguards and the prohibition on credit redemption remain in effect.
