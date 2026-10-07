# Cloudflare MVP architecture and release contract

Mint City is the first tested product template: one Worker, one D1 database, and
same-origin static assets. This document applies the useful parts of the user's
SaaS-factory design to shipping this product. It does not turn the MVP into the
existing, separate `agent-factory` service.

## Runtime and ownership

```mermaid
flowchart LR
  Browser[Browser] --> Assets[Worker static assets]
  Browser -->|same-origin /api/*| Worker[Mint City Worker]
  Worker --> Auth[Better Auth]
  Auth --> D1[(Task D1)]
  Worker -->|owned checkout and fixed result| D1
  Worker -. blocked .-> External[External transport]
```

- `mint-city-auth-mock` is the only deployment target. The task's existing D1 ID
  is pinned in Wrangler and the deployment guard. Other account resources are
  outside this release.
- Better Auth owns accounts and revocable sessions. Cookie caching is disabled;
  logout is checked against D1, rather than accepted from a stale client cookie.
  The remote secret is generated independently of local development secrets.
- The server chooses the fixed sample card before animation. A D1 transaction
  and unique constraints make checkout retries and rip retries return the same
  owned result. The browser never supplies a winning card or payment status.
- Assets and API share the exact HTTPS origin. `/api/*` runs before asset/SPA
  fallback. The asset `_headers` policy must travel with every upload.
- Shopify, real payments, external identity providers, email delivery, purchases
  and fulfillment remain disabled. Global fetch rejection is an application
  guard; it is not represented as an account-wide network firewall.

## Factory concepts adopted

Source: the user's [Multi-agent factory architecture design conversation](https://claude.ai/chat/76e10225-cf62-4889-9530-2ac2f025e05a)
in Claude's wealth project, read 9 September 2026. The discussion's cost, speed
and model-performance estimates are not treated as measured results.

| Concept | Concrete rule for this release |
| --- | --- |
| Tested template before broad automation | Reuse this auth/session/ownership scaffold only after its API and live UAT pass. Add a service only for a demonstrated product requirement. |
| Isolated briefs and one writer | One task owns code and deployment. Review and UAT receive the exact commit, target and acceptance contract. They do not edit the owner's checkout. |
| Evidence before claims | Record commit, deployment version, manifest, tests, observed result and limitations in the release ledger. A read permission or HTTP200 is not evidence of a working signup flow. |
| Facts with provenance | Preserve historical records. New observations explicitly supersede stale claims, including the D1 listing that incorrectly reported zero tables. |
| Recipes need evaluation | Promote a deployment or auth recipe only after reproduction. Keep failed approaches and their concrete failure conditions short. Never import a new skill solely because another model suggested it. |
| Receipts and recovery | D1 owns mock-order and rip receipts. Releases also have a receipt: source revision, resource IDs, version ID, checks and rollback point. |
| Review capacity and stop controls | Finish and review one milestone before expanding scope. Check the shared budget every five minutes. Stop spawning work before its allowance is exhausted. |
| Local continuity | Git and project memory retain the working contract. Claude is a consultation/review tool; the product does not need a desktop chat to run. |

The earlier factory idea proposed tokens in URLs and mutations through GET to
accommodate a chat tool. Those mechanisms are excluded. Secrets belong in a
secret store or a short-lived local upload session, never in project documents
or query strings. Mutations stay authenticated POST requests. A Claude project
organizes context; it does not enforce resource permissions.

No unattended model jobs, new cron, extra D1/R2 resources or factory database
writes are needed for this release. A future always-on factory needs its own
reviewed scope, task leases, idempotent dispatch, enforced cost reservation,
kill switch and independent watchdog before it can execute unattended.

## Milestone and verification contract

1. Define a bounded change and its acceptance checks; read current instructions.
2. Implement and comment trust boundaries, invariants and recovery decisions.
3. Review the actual diff plus affected code. Resolve material findings, then
   run the relevant type/build/API checks and commit the reviewed result.
4. Upload the exact asset manifest and Worker bundle to the pinned target. Keep
   the deployment token private and ephemeral. Record the returned version.
5. Run independent UAT in its separate task against that commit and URL. Exercise
   signup/login/logout, checkout retry/conflict, cross-account denial, fixed rip,
   reload/replay, error handling, CSP and native browser layout.
6. Record PASS, FAIL or BLOCKED for each check. Preserve evidence and acknowledge
   untested devices. Send milestone mail only from a separately authorized sender;
   the recipient's mailbox is prohibited. Never claim pending mail was sent.

`/api/health` establishes Worker readiness and declared mock mode. It does not
prove the database, authentication, frontend or acceptance flow. A release is
accepted only when those checks pass independently.

## Deployment path

The upgraded Codex Cloudflare connector can start a manifest-specific asset
upload session. Its interface does not expose an arbitrary Authorization header.
Cloudflare's [documented direct-upload flow](https://developers.cloudflare.com/workers/static-assets/direct-upload/)
returns a short-lived asset token for the upload step. Local Node uploads the
reviewed files to Cloudflare with that token; the connector uploads the Worker
module with the completion token, D1 binding, HTTPS auth origin and asset headers.
This uses the existing authorized account connection; it does not require the
account ID to be used as an API token or an unrelated preview account.

The bundle must be built from the release commit. No token, local environment
file, source map or temporary helper is added to served assets. Normal future
deployments can use authenticated Wrangler and the same pinned preflight.
Before replacing an accepted version, retain its version ID for rollback.
Rollback of code does not roll back D1; destructive migrations need their own
plan. This release reuses the already applied initial migration.

## Current operational limits

The user's 9 September 2026 override sets the shared account cutoff to 70%
consumed, leaving 30%. It replaces the four-point session allowance for this
resumed work. Start: 08:48:38 UTC at 51%; deadline: 09:48:38 UTC. Existing
50% context handoff and 60% context stop apply; exact occupancy is unavailable.
All Codex tasks use Astra Medium while the >45% trigger is active. Requested
Claude consultations use Opus 5 Extra High if the UI exposes it. Neither a
handoff nor a new task resets the allowance. The latest status belongs in
`PROJECT_MEMORY.md`, not in an unverified claim that this document is live.

Latest user wind-down override: at the 70% usage cutoff, finish or safely stop
only the current unit, commit task-owned work as a checked milestone or clearly
labelled WIP, record exact checks/blockers, and end all related active tasks.
Choose a natural safe checkpoint as the cutoff approaches. This supersedes the
architect-successor SOP at that cutoff: no new milestone, successor or automatic
restart. Completed tasks stay ended; do not run merely to use remaining allowance.
Earlier runtime/context limits remain. Commit does not mean publish; blocked
pushes remain blocked and secrets, ignored credentials, dependencies and unrelated
changes stay out of commits. Full current policy is in AGENTS.md and project memory.
