# Historical hosted runtime setup and authentication

**Superseded execution path, 16 October 2026.** The factory now targets the [OpenAI API](../docs/API_PIVOT_2026-10-16.md). This guide preserves the previous CLI setup and authentication implementation. Do not install hosted Codex, start device login or resume its networking repair as a prerequisite for API jobs. No runtime was removed or redeployed by this decision.

Reconciled 7 October 2026. Source is preserved on `codex/preserved-implementation-2026-10-07`, based on reviewed commit `09b22505bcb1915ee67bb383db4c6aead44e585b`. On `main`, this guide documents that separate source checkpoint; it does not mean the runtime source has been merged into main.

The dedicated runtime was deployed on September 23 UTC. Hosted Node and Python checks passed. **Codex installation, hosted sign-in, actual authentication restore, usage reads and the React MVP remain incomplete.** The last registry probe timed out. Two installation repair cycles were used; another requires the pending user decision. See [status](../docs/CURRENT_STATUS_AND_NEXT_STEPS.md) and [deployment receipt](../docs/project-context/evidence/2026-09-23/hosted-runtime-deployment.json).

## Components and pins

| Item | Recorded value |
| --- | --- |
| Worker | `agent-factory-hosted-runtime` |
| Worker version | `ada67add-1b4c-44d7-a4a7-42f531466de9` |
| Setup Workflow | `agent-factory-runtime-ops` |
| Container application | `a0362ab6-1188-4771-8d6d-5f989168d444` |
| Sandbox SDK | `0.12.9` |
| Public image | `docker.io/cloudflare/sandbox@sha256:f3c089b1bbb9dd85eeca09e20d841e6900390f45fb4e84dfbef0e9d17ddac806` |
| Requested Codex package | `@openai/codex@0.156.0`, not successfully installed in the hosted runtime |
| Wrangler | `4.129.0` |
| Capacity | Basic instance, maximum one |
| Lifetime controls | Two-minute idle sleep; 15-minute bridge lifetime |

The image is digest-pinned. The source enables workers.dev and disables preview URLs. The earlier tag-only, undeployed, ephemeral-only prototype README is preserved as [historical source](../docs/project-context/implementation-originals/hosted-runtime/README.md); its operational instructions are superseded by the integrated source and this guide.

## API and control-plane contract

Every public route requires a dedicated `RUNNER_ADMIN_TOKEN` bearer header. Missing or invalid configuration fails closed before a container starts. Request bodies and query strings are rejected. No arbitrary shell, model-turn, repository execution, credential-export or public Workflow trigger is provided.

| Method and path | Behavior |
| --- | --- |
| GET `/status` | Static capabilities; no container start |
| POST `/bootstrap` | Fixed registry probe, pinned npm install, then checks |
| POST `/checks` | Fixed Codex, Node and Python checks |
| POST `/auth/start` | Fresh user-completed device flow |
| GET `/auth/status` | Sanitized authentication state |
| GET `/account/rate-limits` | Sanitized account-limit windows |

Authenticated Wrangler Workflow operations expose only `bootstrap`, `checks`, `auth/start`, `auth/status` and `account/rate-limits`. They use Cloudflare account authorization. The Workflow step has no automatic retries. A Workflow status of complete is not sufficient: parse its returned operation status and data. The recorded bootstrap completed with operation status 502 and `registry_timeout`.

Public HTTP from the prior execution path returned Cloudflare 1010. Wrangler control-plane commands worked. SSH returned WebSocket 400 twice. No protection was bypassed; repeating an unchanged attempt is not diagnosis.

## Authentication and secrets

`RUNNER_ADMIN_TOKEN` and the separate 32-byte hexadecimal `AUTH_ENCRYPTION_KEY` are Worker secrets. The old original-controller `FACTORY_ADMIN_TOKEN` was not changed. The two new secrets were generated and uploaded during the authorized September runtime work; their private local source is described in [device handoff](../docs/DEVICE_HANDOFF.md).

The bridge uses Codex app-server with file-based auth storage in a private hosted CODEX_HOME. No desktop auth cache was copied. The Worker encrypts hosted auth.json with AES-GCM before Durable Object storage, restores it into that private hosted directory, and persists refreshed state after successful authenticated observations. Persistence failures prevent a successful response. There is no auth export endpoint. Actual hosted login, refresh and restart restoration have not been tested because installation is blocked.

Never execute generated project code in the credentialed container. A later coding adapter requires a separate credential-free build container and filesystem. The one-instance configuration is not proof that the two-container job contract has been implemented.

## Network and failure behavior

Sandbox internet access defaults to disabled with exact allowed hosts: registry.npmjs.org, auth.openai.com, chatgpt.com and api.openai.com. No wildcard, Shopify or email destination is allowed. Additional provider redirect hosts require review; do not widen the policy to hide an unexplained timeout.

The registry diagnostic makes a fixed HTTPS request before install and reports an allowlisted status/error only. npm retries are disabled and its fetch timeout is bounded. SDK command timeouts do not themselves terminate commands, so execution exceptions attempt sandbox destruction and report whether cleanup is confirmed. Capacity and timeouts are not a hard billing cap.

## Validation and remaining work

The final September candidate recorded 22 component tests, typecheck, dry-run builds and independent offline reviews. These use synthetic ports or app-server streams. They establish neither real hosted authentication nor local Miniflare/workerd execution. Hosted Node/Python checks are separate live evidence. No fresh runtime test was run for the October documentation update.

After the user authorizes resumed work, reinstall with the committed lockfile on the preservation branch. Offline component commands are:

```sh
cd hosted-runtime
npm ci --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test
```

Future Worker changes additionally require compatible pinned Miniflare/workerd tests with actual input contracts and external services mocked or disabled, before deployment. Report specific unsupported local-runtime features rather than claiming a pass. A dry run alone is not that runtime validation. That CLI sequence was the earlier implementation boundary. Current work follows the API decision linked above: secure server-side binding, a bounded API coding/check/review job, protected usage and reviewed delivery.
