# Cloudflare auth and simulated commerce MVP

## Scope and provenance

This separate private repository was seeded from `virtual-rip-future-state` (`e40ee5c103f37dfa098f69ba1279be813f36ab4e`). The unchanged frozen **Virtual Rip Future State** remains https://project-gkl68.vercel.app/. This branch changes neither that deployment nor its URL.

The prototype has no purchases, inventory allocation, random prizes, shipment, redemption, taxes, refunds, or real payment processing. Each box displays the baseline's fixed sample card. A browser animation or localStorage collection is not ownership evidence. D1's authenticated account/order/rip records are the prototype's authoritative record.

## Small vertical slice

One Worker owns `/api/*`, Better Auth owns password hashing and session cookies, and one D1 database persists accounts, sessions, simulated orders, and idempotent rip records. The generated `demo-web/` is the static frontend. No microservices, queues, provider credentials, or role system are needed.

The one-item cart chooses a known catalog box. Explicit simulated checkout saves a `mock_paid` order. The rip endpoint accepts only an authenticated user's saved order and returns its stable fixed sample. Reopening/retrying recovers the same rip. Browser-side choices and animation results never create a server entitlement.

## Documentation research and deliberate differences

Reviewed 9 September 2026 using public documentation only:

- [Shopify cart guide](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage): normal commerce creates a cart with merchandise/quantity, updates it, and retrieves a checkout URL. This implementation uses a local documentation-derived request/response fixture and a local simulated completion; it does not navigate to a Shopify checkout.
- [Shopify cartCreate schema](https://shopify.dev/docs/api/storefront/latest/mutations/cartCreate): fixture fields follow `CartInput`, `cart`, `userErrors`, and money shapes. The requested 2026-07 documentation URL redirected to `latest`, so this is an observed documentation shape, not a claim of version-pinned compatibility or Shopify certification.
- [Better Auth email/password](https://better-auth.com/docs/authentication/email-password) and [database/session schema](https://better-auth.com/docs/concepts/database): use the maintained library for hashing, login, and persistent sessions. Email verification and password recovery are deliberately unavailable in this prototype.
- [D1 database API](https://developers.cloudflare.com/d1/worker-api/d1-database/): bound prepared statements and database uniqueness enforce retry behavior rather than trusting browser state.
- [Workers best practices](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/): same-origin routes, bindings, explicit errors, secret separation, and no global request data.

A real checkout needs independent authenticated payment confirmation before granting an entitlement. A cart response or a browser success redirect cannot prove payment. This prototype intentionally has no real payment-confirmation route and accepts only its explicitly simulated operation. Future real Shopify access requires new explicit specific consent under Master Rule 1.

## Trust boundaries and extension points

1. Browser to Worker: untrusted IDs/body, authenticated cookie, same-origin mutations. No browser amount, payment status, result, or user ID is authoritative.
2. Worker to D1: prepared SQL plus unique order idempotency key and unique rip per order. Ownership is checked before recovery or consumption.
3. External network: runtime outbound fetch is disabled; assets use a binding. Browser connections are restricted to self by response policy. No Shopify connector, Admin, API, CLI, credentials, or live/test transport was used.

Extend catalog fixtures in one place; extend checkout state transitions in the Worker; modify authentication through Better Auth options. Do not create a generic payment plugin mechanism or enable egress as a configuration convenience.

## Deployment status

Repository: https://github.com/ndthapar/virtual-rip-cloudflare-auth-mock-v1

At 04:07 UTC Wrangler `whoami` reported **not authenticated**. The user reported adding a Cloudflare connector, but no Cloudflare connector tools were exposed in this task. Connection was requested while local build/test continued. There is no verified live Cloudflare URL yet. The Vercel URL above is only the unchanged frozen baseline.

Validation and final run/deployment instructions are recorded with the completed milestone below and in `cloudflare/README.md`.

## Verified local milestone — 9 September 2026

Frontend typecheck/lint/build and Worker typecheck/dry-run pass. Local workerd/D1 acceptance tests prove 12-way duplicate request idempotency, ownership, session revocation/recovery, input/CSRF rejection, and no outbound transport. WebKit iPhone13 emulation verifies signup through three-strike reveal/replay and a saved plain receipt; inspected PNGs plus video/trace live in `prototype/test-results/cloudflare`. This is not a physical-iPhone or live Cloudflare test.

CSP permits `wasm-unsafe-eval` for the existing 3D decoder while keeping browser `connect-src 'self'`. It does not permit general JavaScript unsafe-eval. Worker fetch denial is an application guard, not an account-wide network firewall. The public health route identifies the process/mock mode and does not certify D1 connectivity. Order/rip event logs use opaque record IDs and a replay flag; no passwords, session tokens, or email addresses are logged by these events.

Deployment remains **NOT LIVE**: Wrangler has no authenticated account and neither task nor coordinator can call a Cloudflare connector. The coordinator instructed a tested local handoff without additional connection retries. No resources were created on Cloudflare. The frozen Vercel baseline remains unchanged. Master Rule2 prohibits all access to the destination Gmail account; implementation milestone mail is pending a separate authorized sender.
