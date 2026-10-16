# Documentation index and evidence coverage

Current guide index updated 16 October 2026; archival coverage below was reconciled October 7. Current guides are maintained at repository root paths below. All 22 saved-context documents were inspected for date, scope and superseding evidence. Historical sources and receipts are preserved without rewriting their original claims. Their interpretation is recorded here and in current status.

## Current guides

| Guide | Purpose |
| --- | --- |
| [README](../README.md) | Repository entry point and branch boundaries |
| [Current status](CURRENT_STATUS_AND_NEXT_STEPS.md) | Capability, evidence, blockers and next work |
| [API pivot](API_PIVOT_2026-10-16.md) | Current execution decision, superseded CLI path and next milestone |
| [Device handoff](DEVICE_HANDOFF.md) | Clone, private configuration and continuation brief |
| [Project memory](PROJECT_MEMORY.md) | Decisions, sessions, chronology and ownership |
| [Architecture](ARCHITECTURE.md) | Implemented versus intended flow |
| [Open findings](OPEN_FINDINGS.md) | Audit and acceptance gaps |
| [Taxonomy implementation](TAXONOMY_LOCAL.md) | Released request and lifecycle contract |
| [Request preparation](REQUEST_PREPARATION.md) | Later offline command on preservation branch |
| [Jev preparation](JEV_CODING_PREPARATION.md) | Later reviewed common layer on preservation branch |
| [Hosted runtime](../hosted-runtime/README.md) | Historical CLI setup/runtime; superseded as the execution path |
| [Local runner](../scripts/local_runner/README.md) | Trusted local coding and review contract |
| [Release receipt](RELEASE_2026-09-11.md) | Dated original controller release |
| [Working rules](../AGENTS.md) | Portable current instructions |
| [Standing user rules](GLOBAL_RULES_2026-10-07.md) | Exact global policy snapshot |

## Preserved saved-context documents

| Document | Interpretation |
| --- | --- |
| [ARCHITECTURE.md](project-context/docs/ARCHITECTURE.md) | Intended design; use current architecture for delivered boundaries. |
| [ARCHITECT_HANDOFF_2026-09-11.md](project-context/docs/ARCHITECT_HANDOFF_2026-09-11.md) | Dated original handoff, not a current launch instruction. |
| [BUILD_2026-09-17.md](project-context/docs/BUILD_2026-09-17.md) | Reviewed offline preparation milestone; now preserved remotely. |
| [CLOUDFLARE_ARCHITECT_CATALOG.md](project-context/docs/CLOUDFLARE_ARCHITECT_CATALOG.md) | Historical source inventory; local paths are provenance. |
| [CLOUDFLARE_SESSIONS_2026-09-17.md](project-context/docs/CLOUDFLARE_SESSIONS_2026-09-17.md) | Four-conversation archive and coverage limitations. |
| [CONVERSATION_CONTEXT.md](project-context/docs/CONVERSATION_CONTEXT.md) | Original design decisions and corrections. |
| [CURRENT_STATUS_AND_NEXT_STEPS.md](project-context/docs/CURRENT_STATUS_AND_NEXT_STEPS.md) | Superseded current-state narrative; use root current-status guide. |
| [GROUND_TRUTH_CATALOG.md](project-context/docs/GROUND_TRUTH_CATALOG.md) | Dated resource observations; use open-findings table for disposition. |
| [HOSTED_MVP_CHECKPOINT_2026-09-23.md](project-context/docs/HOSTED_MVP_CHECKPOINT_2026-09-23.md) | Historical CLI runtime boundary; pause remains for that superseded path only. |
| [HOSTED_SMOKE_ACTION_2026-09-11.md](project-context/docs/HOSTED_SMOKE_ACTION_2026-09-11.md) | Historical GET-only smoke plan; secure key still needed. |
| [INTENDED_ARCHITECTURE.md](project-context/docs/INTENDED_ARCHITECTURE.md) | User-approved diagram plus later MVP design extension. |
| [JEV_HOSTED_MVP_2026-09-22.md](project-context/docs/JEV_HOSTED_MVP_2026-09-22.md) | Historical MVP requirements; API pivot supersedes CLI prerequisites and makes subscription telemetry separate. |
| [NIGHTSHIFT_COMPLETION_2026-09-11.md](project-context/docs/NIGHTSHIFT_COMPLETION_2026-09-11.md) | Local runner/taxonomy result, later published by release. |
| [NIGHTSHIFT_PROGRESS_2026-09-11.md](project-context/docs/NIGHTSHIFT_PROGRESS_2026-09-11.md) | Intermediate progress superseded by completion and release. |
| [NIGHTSHIFT_RUNNER_TAXONOMY_HANDOFF_2026-09-11_041715.md](project-context/docs/NIGHTSHIFT_RUNNER_TAXONOMY_HANDOFF_2026-09-11_041715.md) | Pre-implementation plan; do not rerun as fresh scope. |
| [OVERNIGHT_PLAN_REVIEW_2026-09-11.md](project-context/docs/OVERNIGHT_PLAN_REVIEW_2026-09-11.md) | Dated plan review and original repair requirements. |
| [PREFLIGHT_2026-09-11.md](project-context/docs/PREFLIGHT_2026-09-11.md) | Historical environment evidence; not permission on a new device. |
| [PROJECT_MEMORY.md](project-context/docs/PROJECT_MEMORY.md) | Full chronological record; current synthesis is root project memory. |
| [PROPOSED_FACTORY_DIAGRAMS.md](project-context/docs/PROPOSED_FACTORY_DIAGRAMS.md) | Proposed variants, not additional deployed components. |
| [RELEASE_2026-09-11.md](project-context/docs/RELEASE_2026-09-11.md) | Source/deployment receipt; later access observations are separate. |
| [SKILLS_AND_MEMORY.md](project-context/docs/SKILLS_AND_MEMORY.md) | Imported design; later common-layer selection is implemented locally. |
| [TASK_TAXONOMY_REFERENCE.md](project-context/docs/TASK_TAXONOMY_REFERENCE.md) | Attributed source definitions; planned-runtime statement is superseded by September 11 release. |

## Preservation and gaps

[Preservation manifest](PRESERVATION_MANIFEST.json) records source path, destination, size and SHA-256 for byte-identical copies. The original context includes 22 documents, 418 evidence files, 37 source files and one SVG, plus its README and AGENTS. Additional review manifests, local diagnostic receipts, original implementation READMEs and smoke reference tools are included. The unfinished template and coding candidate are preserved on the recovery branch, with their own source hashes in the same manifest. Copied historical code is reference material, not an installed skill or runtime component. Historical .git directories and pointer files are renamed git-metadata.reference so Git publishes their bytes without creating nested repositories. The manifest explicitly identifies the destination branch and relative path.

The current guides supersede stale current-state claims in archived READMEs and status pages. Source dates, past usage observations and original quotations remain unchanged. Relative links within the original folder layout usually remain usable. Absolute links to old workspaces or unrelated Mint City material are historical provenance and may not work on another device. No unrelated project was imported merely to satisfy an old absolute link.

Recent returned turns from six relevant chats were reconciled. The four Cloudflare conversations already archived on September 17 retain their original hashes and documented omissions. The Jev conversation included private material, so the new handoff records decisions and evidence without publishing its raw transcript. No claim is made that every account conversation, tool output or model trace has been exported.

Secrets, local login caches, dependency folders, raw temporary worker logs and cloud data are excluded. The manifest and verification report describe the exact preserved set. Preserve private configuration separately before deleting local folders. See [device handoff](DEVICE_HANDOFF.md).

## Handoff verification

[Deterministic verification](HANDOFF_VERIFICATION_2026-10-07.json) records manifest hashes, staged coverage, relative links and bounded secret screening. [Independent review](HANDOFF_REVIEW_2026-10-07.md) records the findings and correction check. Historical whitespace is retained for byte integrity. No new cloud deployment or end-to-end runtime validation is implied.
