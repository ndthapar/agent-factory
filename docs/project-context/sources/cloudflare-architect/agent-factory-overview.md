# Agent Factory

Six factory documents from Claude Wealth are saved in `/Users/neelwork/Documents/Codex/agent-factory`, alongside an independent synthesis of the architecture, skills and memory, and design history. This is a local context folder; it has not been registered as a saved sidebar project or synced to your phone.

## The idea

```mermaid
flowchart TD
  You["You describe a product"] --> Controller["Controller splits up the work"]
  Controller <--> Memory["Cloudflare notebook: tasks, facts and results"]
  Skills["Skill library: reviewed instructions"] --> Controller
  Controller --> Agents["Helpers research and build"]
  Agents --> Review["Other helpers check the work"]
  Review --> Result["Reviewed product change"]
  Result --> Lessons["Record lessons and test reusable procedures"]
  Lessons --> Skills
```

This is the intended design. The latest imported record, dated 9 September, reports a deployed prototype with unresolved defects and test runs only. We have not freshly inspected the running factory.

The full explanations are in `docs/ARCHITECTURE.md`, `docs/SKILLS_AND_MEMORY.md` and `docs/CONVERSATION_CONTEXT.md` inside the Agent Factory folder. Sources and their hashes are preserved under `sources/`.

## Worktree session check

A fresh task successfully opened the saved timeline folder on its actual `codex/project-timeline` branch using the local environment. This verifies that continuation path. It does not prove the app's manual worktree creation UI is fixed.

## Video

[GitKraken: Git worktrees explained, starting at 1:48](https://www.youtube.com/watch?v=s4BTvj1ZVLM&t=108s). The link is saved here; no phone notification was sent because a phone-push mechanism was unavailable.
