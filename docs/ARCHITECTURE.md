# Architecture and implementation boundary

Current direction, 16 October 2026: [OpenAI API execution](API_PIVOT_2026-10-16.md). The original diagram and Jev/MVP extension remain historical design sources. Hosted Codex CLI installation and device login are no longer prerequisites. The diagram below is the intended API flow, not a claim of completed integration.

```mermaid
flowchart TD
  Brief[Scoped request and operator policy] --> Prep[Validation and taxonomy]
  Prep --> Jev[Eligible catalogs and Jev suggestions]
  Jev --> Gate[Code validates route and permissions]
  Gate --> Controller[Factory job controller]
  Controller --> Writer[OpenAI API code generation]
  Writer --> Artifact[Allowed source artifact]
  Artifact --> Build[Isolated credential-free build environment]
  Build --> Checks[Fixed tests and build evidence]
  Checks --> Review[Separate OpenAI API review]
  Review --> Release[Evidence and release gate]
  Release --> Delivery[Reviewed delivery]
  Controller --> Ledger[Durable job and attempt usage]
  Writer --> Ledger
  Review --> Ledger
  Ledger --> Service[Protected telemetry service]
  Service --> Dashboard[Dashboard with 300-second refresh]
  Separate[Separate Codex subscription integration] -. optional .-> Dashboard
```

## Components

| Component | Evidence already available | Current gap |
| --- | --- | --- |
| Controller | Prepared jobs, D1 leases, model routing, results and truthful terminal status | Safe API coding ownership, heartbeats, stale-result rejection and bounded control defects |
| Taxonomy | 48-category reference, validation, persistence and retrieval | Measured assignment accuracy and learned routing effectiveness |
| Offline preparation | Scoped text to validated versioned request | General decomposition, automatic submission and trusted assignment |
| Jev common layer | Reviewed local eligibility, suggestions, routes and usage/failure evidence | Hosted API job integration |
| Local coding runner | Real isolated checkout, coding, fixed checks and separate review | Historical CLI execution; not proof of the API flow |
| OpenAI API adapter | Selected by the user; testing credits/key reported | Secure binding, bounded live call, actual coding/review and usage receipts |
| Build environment | Historical hosted Node/Python success | Real API-job build execution and credential isolation |
| Coding-job candidate | Historical fixed-fixture engine with mock ports | API transport adaptation, independent review and durable lifecycle |
| Dashboard | Approved local frontend at 45b551b; 54 tests/build and native browser QA | Published source, protected live service and deployment |
| Hosted CLI setup/auth runtime | Historical deployed fixed setup commands and encrypted auth storage | Superseded path; no installation or login prerequisite |

The API caller must keep credentials server-side. Generated project code runs in a separate credential-free filesystem/process boundary with enforced network policy. Retain immutable checks, exact source identity, clean independent review and confirmed build-environment cleanup. Removing a credential file temporarily from a shared environment does not establish isolation.

The deployed controller already has model routing and a D1 token ledger. That does not establish that the new coding flow or every Jev/local attempt reaches one complete ledger. Record attempts, including failed/retried calls when usage is available. Missing token usage or cost stays unknown. Codex subscription percentages are a separate account metric and cannot substitute for API tokens or costs.

## Preserved infrastructure and safeguards

The original controller binds D1, R2, FactoryAgent Durable Objects, Workflows, Workers AI, Browser Rendering and Analytics Engine. Resource identities and observed versions remain dated evidence in current status and the historical catalog. The separate September setup runtime and its encrypted authentication code are preserved, not removed or redeployed by this documentation decision. Its Codex CLI version and login requirements apply only to that historical implementation.

No cloud host migration or new runtime provisioning is implied by choosing the API. The execution adapter must be verified against the actual build contract. Application dependency access remains unproven; the old npm timeout is neither repaired nor a reason to install Codex first.

Jev suggestions cannot grant permissions or clear held skills. Trust gates, existing audit findings, one integration owner, independent review and usage safeguards remain in force. Future Worker changes require compatible pinned local Miniflare/workerd checks with synthetic inputs and mocked external services before deployment. Report local runtime and deployed verification separately.
