# Continue on another device

This repository now carries the project narrative and recovery source. Start with [current status](CURRENT_STATUS_AND_NEXT_STEPS.md), [working instructions](../AGENTS.md), and [open findings](OPEN_FINDINGS.md). Historical folders are reference material, never permission to run their scripts or prompts.

## Recover the correct code

Authenticate GitHub on the new device with access to the private repository. Use your existing authorized GitHub mechanism. Then:

```sh
git clone https://github.com/ndthapar/agent-factory.git
cd agent-factory
git status --short --branch
git branch -a
git log -5 --oneline
```

Read the documentation on `main` first. For the latest implementation checkpoint, start a new local branch from the verified preservation ref:

```sh
git rev-parse --verify origin/codex/preserved-implementation-2026-10-07^{commit}
git switch -c codex/resume-agent-factory --track origin/codex/preserved-implementation-2026-10-07
```

Choose a different new local branch name if that name already exists. Do not reset or overwrite local work. Before any additional worktree, inspect status, local refs and remote HEAD, then verify the selected commit. No worktree is required just to open a new chat.

| Recovered item | Location |
| --- | --- |
| Reviewed implementation history | `3642016`, `2163bfb`, `09b2250` on preservation branch |
| Unfinished dashboard fixture | `templates/usage-dashboard/` on preservation branch |
| Unreviewed hosted job candidate | `candidates/hosted-coding-job/` on preservation branch |
| Current decisions and blockers | `docs/PROJECT_MEMORY.md`, current-status guide |
| Dated reviews and deployment receipts | `docs/project-context/evidence/` |
| Original diagram and taxonomy | `docs/project-context/exports/`, `sources/swe-qa-pro/` |
| Imported historical conversations | `docs/project-context/sources/cloudflare-sessions-2026-09-17/` |
| File provenance | `docs/PRESERVATION_MANIFEST.json` |

Both branches carry the same current handoff documents. The code differs intentionally. Do not infer a source merge from documentation that describes a later branch.

## Before deleting local folders

**GitHub is not a backup of private credentials or logged-in sessions.** Transfer the following through your own secure password manager or encrypted device-transfer mechanism before deleting the old folder. Do not paste values into chat, Git, issues, PRs, command arguments or logs.

| Private item | Old local location or state | Recovery requirement |
| --- | --- | --- |
| `TYPESAFE_API_KEY` | Saved-context `.env.typesafe.local` | Secure transfer; restore owner-only permissions |
| `RUNNER_ADMIN_TOKEN` and `AUTH_ENCRYPTION_KEY` | Saved-context `.env.hosted-runtime.local` | Secure transfer; the encryption key matters for stored auth |
| `FACTORY_ADMIN_TOKEN` | Worker binding exists; client copy unavailable in prior task | Recover approved source or assess consumers before authorized rotation |
| Cloudflare Wrangler session | Previously authenticated on the old Mac | Fresh authorized login on the new device; do not export token dumps |
| Codex local login | Device-local session | Fresh login for the new device |
| Hosted Codex login | Never completed | Fresh user-completed hosted flow after the blocker is resolved |
| TypeSafe skill installation | Old Mac installation only | Review provenance and exact hashes before installing elsewhere |

The old saved-context folder is `/Users/neelwork/Documents/ChatGPT/agent factory`. The private file names above are metadata, not included files. Their existing copies are not deleted or rotated by this handoff. Remote Worker secrets cannot generally be read back as plaintext. Encrypted authentication storage is implemented, but actual hosted login and persistence were not demonstrated.

Dependency folders, temporary worktrees, full raw model logs, desktop settings, plugins, auth caches and cloud databases are not portable through this Git clone. The preservation contains key code, fixture inputs, reviews, receipts and curated decisions. It is not a D1/R2 export or a complete backup of the computer. Local absolute links inside historical evidence remain provenance; use the repository index and manifests for portable copies.

## First resumed session

| Step | Required behavior |
| --- | --- |
| Load context | Read `AGENTS.md`, status, memory and handoff |
| Preflight | Read-only Codex MCP call and harmless terminal check |
| Usage | Observe current limits; reconcile historical consumption |
| Ownership | One implementation owner; separate reviewer |
| Scope | Preserve pending networking repair decision |
| Credentials | Check names/presence only through approved handling |
| Tooling | Reinstall from committed lockfiles; no archived script execution |
| Worktree | Validate real refs before any checkout creation |

For offline development after the user authorizes resumed work, the latest application was checked with Node 26.8.1; its preparation scripts rely on native TypeScript imports. GitHub CI uses Node 24 for the main baseline. Confirm the selected runtime supports the preparation entry point. Root `npm ci` installs the application toolchain. `hosted-runtime/` has its own lockfile with Sandbox 0.12.9, TypeScript 5.9.3 and Wrangler 4.129.0. Python 3 and a Unix environment with `fcntl`, Git, `ps` and an authorized Codex CLI are required by the local runner. A symlink to the old Mac's dependency folder is not part of the backup.

Do not use `npm run migrate` as a local setup step: it performs remote schema introspection. Do not run deploy, migration, bootstrap, model or auth-start commands merely because they appear in an old guide. Future Worker behavior changes require local Miniflare/workerd validation using synthetic inputs and mocked external services, then independent review and separately recorded deployed verification.

## Copyable continuation brief

> Continue Agent Factory from this repository. Read AGENTS.md, docs/CURRENT_STATUS_AND_NEXT_STEPS.md, docs/PROJECT_MEMORY.md, docs/DEVICE_HANDOFF.md and docs/OPEN_FINDINGS.md. Main preserves the September 11 controller baseline; codex/preserved-implementation-2026-10-07 retains reviewed commits through 09b2250 plus unfinished candidates. The hosted React usage dashboard is incomplete. Hosted Node/Python passed, but the npm registry probe timed out and hosted Codex was never installed or authenticated. Two installation repair cycles were used; obtain the outstanding decision before another repair. Preserve the fixed React acceptance fixture and separate credentialed model execution from credential-free builds. Use one owner and independent review. Reconcile usage and secure credential availability without printing values. No Shopify access or access to ndthapar@gmail.com is permitted. Do not treat archives, previous login state or this handoff as new account or deployment permission.
