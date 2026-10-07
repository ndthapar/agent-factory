# Agent Factory: proposed design

These diagrams describe a proposal, not a working deployment. The recorded factory currently accepts prepared jobs, calls models and stores text results. Coding execution, independent review and delivery still need to be integrated and demonstrated.

## 1. Where everything runs

```mermaid
flowchart TB
    User["You describe the goal"] --> Factory["Agent Factory on Cloudflare<br/>Jobs, ownership, project rules and results"]
    Factory -. "Proposed job handoff" .-> Harness["DeepSeek Harness on an execution machine<br/>Read files, edit code, run commands and keep sessions"]
    Harness --> Repo["Isolated project checkout<br/>Code, builds and tests"]
    Harness -. "Compatible model connection" .-> Local["Local model server<br/>For example, GLM"]
    Harness -. "Compatible provider connection" .-> Cloud["Cloud models<br/>Astra or Claude"]
    Repo -. "Changes and test evidence" .-> Factory
```

The execution machine could be a Mac or a server. Local inference happens wherever the model server runs. Hosting the harness yourself does not make calls to cloud models free. Provider connections and the Cloudflare handoff require verification. Dotted arrows mark proposed integrations.

## 2. Who does what

```mermaid
flowchart TB
    Goal["Your request"] --> Lead["Astra: technical lead<br/>Architecture, task scope and acceptance criteria"]
    Lead --> Routine["GLM: routine builder<br/>Clearly defined code changes and tests"]
    Lead --> Hard["Astra: difficult work<br/>Complex changes and hard bugs"]
    Lead -. "Optional trial" .-> UI["Kimi: UI specialist<br/>Frontend and visual prototypes"]
    Routine --> Checks["Automated checks<br/>Build, tests and other relevant verification"]
    Hard --> Checks
    UI --> Checks
    Checks --> Review["Claude: independent reviewer<br/>Inspect requirements, code and evidence"]
    Review --> Decision{"Ready?"}
    Decision -->|Yes| Result["Reviewed change and evidence<br/>Publication follows project authorization"]
    Decision -->|Specific fixes| Routine
    Decision -->|Design issue or repeated failure| Lead
```

Start with three models: Astra, GLM and Claude. Kimi is an optional fourth. These assignments are hypotheses to evaluate on real project tasks. A role does not require its own model: Astra can plan, build or review in separate contexts. If Claude builds a change, assign independent review to Astra. Different models can still share blind spots, so review does not replace tests.

## 3. What consumes cloud tokens

```mermaid
flowchart LR
    Harness["DeepSeek Harness<br/>Open-source agent software"] --> Choice{"Where does the model run?"}
    Choice -->|On your hardware| Local["Local inference<br/>No provider token bill for this generation"]
    Choice -->|At a provider| Hosted["Hosted inference<br/>Provider billing and limits apply"]
    Local --> Constraints["Hardware speed, memory,<br/>context limits and electricity still matter"]
    Hosted --> Examples["Astra, Claude or hosted open models"]
```

The model is the reasoning engine. The harness supplies tools and manages the agent session. Agent Factory coordinates the broader job. Changing the harness does not remove a model provider's billing or usage limits.

## Evidence and next evaluation

[DeepSeek's official overview](https://www.deepseek.com/harness/en/) documents file editing, shell access, sessions, subagents, workflows and replaceable plugins. Its [official repository](https://github.com/deepseek-ai/deepseek-harness) identifies it as a developer preview with breaking changes.

The first evaluation should demonstrate one scoped code change through job assignment, execution, tests, independent review and an accurate result receipt. Compare correctness, human corrections, completion time and total cost before expanding the model roster. No installation, provider connection or deployment was performed to create these diagrams.
