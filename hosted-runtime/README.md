# Hosted runtime integration candidate

This extends the frozen bootstrap with encrypted Durable Object authentication storage. It remains unreviewed and undeployed until the integration review succeeds. The original prototype report below is historical and describes its earlier ephemeral-only boundary.

The new Worker is agent-factory-hosted-runtime. All public routes require a dedicated RUNNER_ADMIN_TOKEN header. AUTH_ENCRYPTION_KEY is a separate 32-byte hexadecimal Worker secret. Neither secret is passed to the container. A fresh user-completed Codex device login stores credentials in a private hosted CODEX_HOME. The Worker encrypts that hosted auth.json using AES-GCM before Durable Object storage and restores it only into the same private hosted directory. No credential-export endpoint exists. Responses return only authentication state, device code or sanitized limit windows.

Every successful authenticated status or rate-limit observation persists refreshed credentials. Failed persistence prevents a successful response. A new container restores persisted authentication and reinstalls the pinned Codex CLI when needed. Process lifetime is fifteen minutes and the container sleeps after two idle minutes. Live restart, remote installation and account access must still be verified. The runtime has no coding job or model-turn endpoint yet.

No existing FACTORY_ADMIN_TOKEN is changed. No desktop auth cache is copied. The deployment uses existing account entitlement only; stop if Cloudflare requires a billing upgrade. The exact Sandbox image digest and matching SDK version are pinned. Public workers.dev access is enabled, with a fail-closed secret gate before any runtime starts.

---

# Hosted Codex runtime prototype

This isolated candidate implements fixed executable checks and fresh, user-completed device authentication in a hosted Sandbox. It is ready for independent review, not release acceptance. No container has been deployed or started. Offline tests use fake ports and app-server streams, not a model or live account.

| Component | Pin |
| --- | --- |
| Sandbox package | 0.12.9 |
| Public image | docker.io/cloudflare/sandbox:0.12.9-python |
| Codex CLI installed inside container | 0.156.0 |
| Wrangler | 4.129.0 |
| Instance | basic, maximum 1 |

Docker Hub metadata returned linux/amd64 digest `sha256:f3c089b1bbb9dd85eeca09e20d841e6900390f45fb4e84dfbef0e9d17ddac806` for that tag, last updated `2026-08-27T07:27:57.262345Z`. This is registry metadata evidence, not a pulled or executed image. The configuration uses the version tag; registry tags can move. The integration owner can pin the reviewed digest after verifying registry-reference support. Cloudflare documents Node 20, npm and git in the base and Python in the Python variant. Actual versions remain unverified. [Image documentation](https://developers.cloudflare.com/sandbox/configuration/dockerfile/).

The public registry reference avoids local Docker during deployment. Local container development still requires a compatible engine. [Deployment documentation](https://developers.cloudflare.com/sandbox/guides/deploy/).

## Endpoint contract

Every route requires `Authorization: Bearer <RUNNER_ADMIN_TOKEN>`. This is a NEW dedicated secret, at least 32 characters, not FACTORY_ADMIN_TOKEN. No secret is generated or stored by this candidate. Never put it in a URL, browser bundle, prompt or command output. No public route, CORS access or proxy-to-container endpoint is provided. Request bodies and query strings are rejected.

| Method and path | Behavior |
| --- | --- |
| GET /status | Static capability report, no container start |
| POST /bootstrap | Pinned npm install, then real checks |
| POST /checks | Codex version, Node and Python assertions |
| POST /auth/start | Start private bridge and fresh device flow |
| GET /auth/status | ChatGPT authentication boolean only |
| GET /account/rate-limits | Sanitized account-wide usage windows |

Bootstrap installs `@openai/codex@0.156.0` with `--ignore-scripts`, `--no-audit`, `--no-fund` and an explicit npm registry. The published package metadata lists pinned optional platform binaries. Whether this installation succeeds inside the chosen image remains a hosted verification step. Checks execute the installed CLI, Node and Python with fixed literal commands. No model response is interpreted as execution evidence. No arbitrary shell, repository execution, model turn, reset-credit or email endpoint exists.

Auth uses `codex app-server --listen stdio://` with `cli_auth_credentials_store="ephemeral"` and a fresh isolated `/tmp/hosted-codex-home`. The process initializes before sending account requests. Only the approved verification URL and user code leave the device-start response. Account identity, OAuth tokens, login IDs and raw errors are stripped. App-server stderr is discarded; stdout is parsed privately and never logged. Device codes appear only in the authenticated, noncached response. No auth.json or desktop credential is read or exported. [App-server protocol](https://developers.openai.com/codex/app-server), [ephemeral storage](https://developers.openai.com/codex/auth).

The user must complete authentication with an authorized account. Never use ndthapar@gmail.com. Do not access that account, its mailbox, settings or credentials. Shopify access remains prohibited without new specific consent.

## Process lifetime and network

One named Durable Object serializes capability operations. The bridge uses a fixed `startProcess` command, `getProcess().getStatus()`, `waitForPort` and private `containerFetch`. It does not expose the bridge port publicly or fetch process logs. SDK types also provide `getProcessLogs(id)` and process `getLogs()`, but neither is used because auth output must not be collected.

The bridge exits after 15 minutes and kills its child. Credentials exist only in that child process's memory. Container sleep, restart, deployment or process expiry loses the login. `sleepAfter` is two minutes; background process behavior may keep the container active, so the explicit 15-minute lifetime matters. `max_instances: 1` is not a spending cap.

Device-start retries return the same code within one bridge lifetime. Expired or failed device-flow restart is not yet a full recovery workflow. A stopped process record with the fixed ID may require container reset before restart. Auth bridge startup errors return a generic failure; process expiry bounds a process left running after a request failure. Hosted checks must verify restart behavior before claiming operational readiness.

Sandbox outbound traffic defaults to denied. Exact allowed hosts are registry.npmjs.org, auth.openai.com, chatgpt.com and api.openai.com. There are no wildcards or Shopify/email domains. `ContainerProxy` is exported as required for host policies. No runtime fetch targets are caller supplied. Additional auth redirect hosts, if required, must be reviewed rather than automatically enabled. Worker network policy remains a separate boundary. [Outbound controls](https://developers.cloudflare.com/sandbox/guides/outbound-traffic/).

SDK exec timeouts do not terminate container commands. The fixed-command adapter attempts to destroy the sandbox after an execution exception and reports whether cleanup succeeded. [Command documentation](https://developers.cloudflare.com/sandbox/api/commands/).

## Validation and release steps

Executed locally:

```sh
npm install --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test
./node_modules/.bin/wrangler deploy --dry-run --outdir .test-build/worker
```

Typecheck and 15 component tests passed. The Wrangler dry run built the Worker with the public image configuration and uploaded nothing. Tests cover access control, input rejection, fixed dispatch, failed execution, timeout cleanup, response filtering, protocol initialization, unsupported RPC methods, idempotent device start and unauthenticated usage rejection. No local Codex authentication or real container command ran.

After independent review, the integration owner can provision the dedicated token securely and select an authorized route. `workers_dev: false` and `preview_urls: false` deliberately leave this candidate without a public endpoint until routing is explicitly chosen. Do not merge this standalone migration list over the existing factory migration history.

The owner should run bootstrap, confirm all three check flags, start device auth, display only the verification URL/code, let the user finish in the permitted account, then check auth status and rate limits. Preserve null usage windows as unknown. A successful auth status does not prove a coding turn works.

## Unfinished interfaces

Ephemeral app-server credentials DO NOT authenticate a separate `codex exec` subprocess. Future coding must use the same resident app-server connection or a separately reviewed credential mechanism. This candidate exposes no thread or turn method. No hosted product build has been proven.

Durable auth persistence remains unimplemented. Proposed design: a trusted host-side component retains sole access to a dedicated encryption key; encrypt credential state with authenticated encryption before writing a dedicated R2 object; bind ciphertext to account/runtime/version metadata; implement rotation, revocation and single-writer restore; never grant untrusted project code access to keys or credential plaintext. R2 storage encryption alone does not satisfy this boundary. Ephemeral mode intentionally has no export path, so adopting durable persistence needs a separate credential lifecycle design and security review. Do not add auth.json download, cleartext R2, mounted secret files in a coding workspace or desktop cache copying as a shortcut.

Container billing requires Workers Paid eligibility. No plan or billing setting was inspected or changed. Container memory/disk/CPU, Workers, Durable Objects and logs can incur costs. [Pricing](https://developers.cloudflare.com/containers/platform/pricing/).

## Scope and ownership

Files remain only in this assigned prototype folder. Master chat and its designated coordinator own review/integration. No source/context checkout was edited. No deployment, provisioning, secret mutation, live login, model inference, Shopify access or email access occurred. Pending skills were not used.

Shared weekly baseline is 14%, latest observed 27%, reset 1790698809. Warning above 24% was already issued by the owner; pause is 34%. Account-wide change includes concurrent work and is not attributed to this prototype. Task tokens are unavailable. One implementation/check pass was completed; independent review is pending.
