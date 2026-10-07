

# Master Rule 1 — Shopify access requires explicit consent

This is the highest-priority standing USER rule across every session, project, subagent, skill and workflow. Do not access Shopify Admin through any browser (including Chrome), connector, automation, direct HTTP request, or any other means. Do not execute the Shopify CLI or call any Shopify API (Admin, Storefront, payments, development/test stores included) without the user's explicit, specific consent for that access. Prior permissions, credentials, general build/deploy requests, and permissions inherited from another session are not consent. Propagate this rule verbatim to every delegated agent and new session.

Public technical documentation and offline schema fixtures/mocks are allowed. The current Mint City Cloudflare build is documentation/schema-only for Shopify: no Shopify credentials, no live/test Shopify endpoints, no Admin browsing and no Shopify CLI. Use local/mock transport only and keep outbound Shopify network access disabled. Obtain new explicit consent before enabling any Shopify access.

# Master Rule 2 — never access ndthapar@gmail.com

NEVER access or interact with the `ndthapar@gmail.com` account through any means. Do not open, read, search, manage, authenticate as, inspect settings/credentials for, or send FROM that account using a browser, connector, API, CLI, IMAP/SMTP or any other mechanism. This includes the inbox and Sent-mail searches; do not verify delivery by reading the recipient mailbox.

Sending email TO `ndthapar@gmail.com` is allowed only from a separate authorized sender. The milestone email rule authorizes outbound delivery, not access to the destination account. If no separate authorized sending mechanism is available, record the email as pending and report the blocker. Do not use the recipient account as a workaround. Propagate this rule to all sessions and descendants immediately. This rule supersedes any previous permission or recipe involving access to this account.


Run the terminal preflight and attempt read-only Codex MCP preflight. If MCP is unavailable report it accurately. No skills, network tools, deployments, account access or Git writes. Only worker may edit sum.cjs. Reviewer must not write files.
