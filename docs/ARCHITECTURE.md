# Architecture and implementation boundary

Current map, 7 October 2026. The [approved original diagram](project-context/docs/INTENDED_ARCHITECTURE.md) and [Jev/MVP extension](project-context/docs/JEV_HOSTED_MVP_2026-09-22.md) remain the design sources. This map reconciles their intended behavior with implementation evidence.

```mermaid
flowchart TD
  Brief[Scoped request and operator policy] --> Prep[Offline validator and taxonomy]
  Prep --> Jev[Eligible catalogs and Jev suggestions]
  Jev --> Gate[Code validates route and permissions]
  Gate --> Local[Demonstrated local coding runner]
  Local --> Checks[Fixed checks and independent review]
  API[Deployed prepared-job API] --> Controller[Cloudflare model-call controller]
  Controller --> DB[D1 state and attempts]
  Controller --> Artifacts[R2 result artifacts]
  Setup[Separate deployed setup runtime] --> Probe[Node and Python passed]
  Setup --> Block[Registry timeout blocks hosted Codex]
  Gate -. pending integration .-> Hosted[Hosted coding-job candidate]
  Hosted -. requires adapters .-> Model[Credentialed model container]
  Hosted -. requires adapters .-> Build[Separate credential-free build container]
  Build -. fixed tests and review .-> App[Requested React usage dashboard]
  App -. not yet delivered .-> Poll[Protected telemetry and 300-second refresh]
```

## Components

| Component | Implemented | Still unproven or absent |
| --- | --- | --- |
| Controller | Prepared jobs, D1 leases, model routing, result artifacts, run terminal status | Safe hosted coding ownership, heartbeats, stale-result rejection, bounded control defects |
| Taxonomy | Versioned 48-category reference, validation, metadata, attempt evidence, repairs and retrieval | Measured assignment accuracy and learned routing effectiveness |
| Offline preparation | Scope/acceptance text to validated versioned request | General goal decomposition, automatic submission and trusted runner assignment |
| Jev common layer | Eligible catalog filtering, advisory suggestions, configurable GPT routes, usage and failure evidence | Hosted job integration; readiness and evidence screening |
| Local coding runner | Detached checkout, actual allowed patch, immutable checks, read-only separate reviewer, explicit resume | Hostile-code OS containment and connection to hosted leases |
| Hosted setup/auth runtime | Fixed commands, fail-closed auth, encrypted Durable Object credential storage, exact outbound hosts | Successful npm install, hosted sign-in, refresh/restart and usage reads |
| Coding-job candidate | One writer, fixed fixture, separate-port contract, one reviewer, strict result gate | Independent review, actual adapters, durable job lifecycle and cloud execution |
| Dashboard | Fixed failing fixture and requirements | Generated App.jsx, protected telemetry service, publish and observed refresh |

The controller's normal model calls use its router and D1 token ledger. Jev/local preparation records provider attempts separately. Do not claim every local or hosted call already reaches one global ledger. Unknown usage remains unknown, and rate-card gaps remain NULL cost rather than estimates.

The original controller binds `agentcontrolplane1`, artifacts R2, FactoryAgent Durable Objects, Workflows, Workers AI, Browser Rendering and Analytics Engine. Historical counts and resource IDs are in the [ground-truth catalog](project-context/docs/GROUND_TRUTH_CATALOG.md). They are dated observations. The September 23 separate runtime adds a dedicated Sandbox and setup Workflow; it does not replace the controller or demonstrate the full coding path.

## Trust boundaries

| Boundary | Requirement |
| --- | --- |
| User task to policy | Model text cannot grant projects, roles or tools |
| Catalog to Jev | Project, approval hash and tool eligibility checked first |
| Jev to route | Only operator-configured eligible routes; examples disabled by default |
| Model to code | Only allowed artifact files; trusted checks remain unchanged |
| Build to credentials | Different container and filesystem; no secret mount or auth cache |
| Review to delivery | Exact candidate, actual check evidence, clean independent approval |
| Auth to persistence | Fresh hosted flow; authenticated encryption; no export endpoint |
| Evidence to learning | Provenance, date, outcome and evaluation; no automatic approval |

Deleting `auth.json` temporarily in a shared build container is insufficient: generated code could wait for credentials to reappear. The frozen candidate requires real separation and confirmed build-container cleanup. Its interface attestation is not proof that an eventual adapter enforces that separation.

The runtime pins Sandbox 0.12.9, Codex CLI 0.156.0 and image digest `sha256:f3c089b1bbb9dd85eeca09e20d841e6900390f45fb4e84dfbef0e9d17ddac806`. One basic instance and idle/process timeouts constrain usage but are not a hard billing cap. The precise runtime implementation is on the preservation branch; see its [guide](../hosted-runtime/README.md).
