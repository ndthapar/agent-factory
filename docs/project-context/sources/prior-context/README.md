# Agent Factory

## Current verified handoff, 11 September 2026

Start with [Project memory](docs/PROJECT_MEMORY.md) and the [Ground-truth catalog](docs/GROUND_TRUTH_CATALOG.md). The catalog includes the copied audit, resource identifiers, unresolved findings and release evidence. The completion-status fix was pushed to the existing GitHub repository and deployed to the existing Worker. The material below describes the earlier import and should be read as historical context. The implementation checkout is separate from this context folder.

A working home for the architecture and reusable knowledge behind your personal SaaS-building factory.

The idea is to give a goal to a controller, have focused agents do separate parts, check the results, and retain useful facts and tested procedures for the next project. Cloudflare supplies the shared control system in the design. The latest imported record reports a deployed prototype with unresolved defects; individual products remain separate.

## Start here

- [Factory architecture](docs/ARCHITECTURE.md): the simple diagram and component explanations.
- [Skills and memory](docs/SKILLS_AND_MEMORY.md): how reusable procedures and trusted facts are intended to work.
- [Context and open questions](docs/CONVERSATION_CONTEXT.md): what sources establish, what changed, and what remains unverified.
- [Import record](sources/IMPORT_NOTES.md): provenance, scope and limits.
- [Source manifest](sources/IMPORT_MANIFEST.json): imported file names, hashes and source locations.

## What is here

Six factory-related documents were imported from Claude Desktop, Wealth project, Context/claude on 10 September 2026. The source folder contains the architecture, always-on plan, control-plane v2, grounding/knowledge base, Cloudflare inventory and historical bootstrap prompt. They are reference material, not installed skills or active execution instructions.

This import intentionally focuses on the factory. Unrelated personal-finance scripts, account analyses and unidentified PDFs from Wealth were not copied. The original Claude project remains unchanged.

The local files were reconstructed from Claude's visible code view, with every displayed source line covered and heading formatting normalized. This is not a byte-identical download or full Claude account export. No live Cloudflare inventory or factory execution was verified during this import.

## Location and sharing

This folder is local: `/Users/neelwork/Documents/Codex/agent-factory`.

A private GitHub repository could become the shared home for reviewed code and notes. No repository was created, no source was uploaded, and this folder is not automatically synced with Claude, ChatGPT or your phone. The existing Cloudflare sidebar section is a task grouping, separate from this project folder.
