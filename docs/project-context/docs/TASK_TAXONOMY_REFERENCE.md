# Software task taxonomy reference

Imported into Agent Factory project context on 11 September 2026. Status: reference material; runtime integration remains planned.

## Source and scope

[SWE-QA-Pro](https://arxiv.org/html/2603.16124v1), by Songcheng Cai and coauthors, arXiv version 1 dated 17 March 2026. Source tables: [48 categories and definitions](https://arxiv.org/html/2603.16124v1#A5.T7), [12 question intentions](https://arxiv.org/html/2603.16124v1#A5.T8), and [category identifiers](https://arxiv.org/html/2603.16124v1#A6.T9). The source declares [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The category names and definitions below reproduce the source tables. Parent labels are expanded, and category identifiers from Table 9 are attached in source row order. Label variants between Tables 7 and 9 are retained in the JSON reference. This formatting and joining are the only adaptations to the source taxonomy.

The taxonomy describes technical topics in repository-understanding questions. It is not a universal inventory of software work, a difficulty scale, or proof of a model's ability to implement changes. The 12 question intentions describe investigation, not coding-agent roles.

## Factory use

Use labels after task planning and before model selection as described in the [intended architecture](ARCHITECTURE.md#planned-improvement-task-taxonomy-for-preparation-routing-and-evaluation). A task may have multiple labels. Keep complexity, risk, uncertainty, permissions and required tools separate. Preserve the source version when recording labels and results. Any future factory extensions must be identified separately from source categories.

This local reference does not change the Worker request contract, D1 schema, model routing or hosted context. Benchmark outcomes and local factory outcomes must remain distinguishable.

## Category definitions

### Input / Parsing / Data Conversion

| Source ID | Category | Definition |
| --- | --- | --- |
| 0.0 | Unicode / formatting / parsing / data validation | Character encoding, string normalization, and file format sanitization; focuses on correctness of raw text and low-level input structure. |
| 0.1 | SQL / structured grammar / templating engine | SQL syntax, AST grammars, and templating systems; covers grammar rules and templated string generation. |
| 0.2 | CLI args / syntax / regex / command completion | Argument parsing, Bash/Zsh completion, and regex issues; applies when user input must be parsed or matched interactively. |
| 0.3 | File import/export / metadata / sorting / recurrence | File loading, metadata extraction, sorting logic, and recurrence handling for structured data transfer. |

### Data / Array / Image / Coordinate

| Source ID | Category | Definition |
| --- | --- | --- |
| 1.0 | Data formats / FITS / Astropy / units / WCS | Scientific data formats and astronomy-specific coordinate systems, including units and world coordinate systems. |
| 1.1 | Pandas / parquet / datetime / Dask / table schema | Tabular data manipulation, schema handling, and time-indexed datasets. |
| 1.2 | NumPy / Dask arrays / dtype / serialization / parallel | Numerical array operations, data types, chunking strategies, and array serialization. |
| 1.3 | Coordinate transform / image processing / IO / precision | Geometric transformations, image IO, and precision-sensitive numerical processing. |

### Schema / Types / Validation / Static Analysis

| Source ID | Category | Definition |
| --- | --- | --- |
| 2.0 | Protocol serialization / encoding / headers / API compatibility | Structured message formats and wire-level compatibility for APIs and protocols. |
| 2.1 | Dependency injection / config / attrs / API design | Software design patterns controlling configuration, object construction, and API structure. |
| 2.2 | Dataclass / schema validation / enums / OpenAPI | Structured field validation, enum constraints, and OpenAPI specifications. |
| 2.3 | Type and attribute errors / initialization / CLI workflow | Runtime failures due to incorrect initialization, attribute access, or object lifecycle misuse. |
| 2.4 | Type hints / mypy / typing system / code generation | Static typing, type checking, and auto-generated type stubs. |

### Packaging / Dependency / Build

| Source ID | Category | Definition |
| --- | --- | --- |
| 3.0 | Python version / imports / deprecation / conflicts | Import errors, deprecated APIs, and Python version compatibility issues. |
| 3.1 | Install / virtual env / OS / hardware / cloud deploy | Environment setup, package installation, OS and hardware requirements, and deployment. |
| 3.2 | Artifacts / distribution format / repository management | Wheels, source distributions, repository layout, and post-install package state. |
| 3.3 | Extensibility / configuration framework / plugin architecture | Plugin discovery, extension mechanisms, and dynamic component loading. |

### Docs / CI / Release / Workflow

| Source ID | Category | Definition |
| --- | --- | --- |
| 4.0 | Version control / Docker / build cache | Git workflows, containerization strategies, and build cache management. |
| 4.1 | Release management / changelog / license / community | Release cycles, licensing policies, and community governance. |
| 4.2 | Documentation / MkDocs / user tutorials | Systems for generating and maintaining user-facing documentation. |
| 4.3 | Async refactor / migration / logging / i18n | Large-scale refactoring, logging infrastructure, and internationalization. |
| 4.4 | CI pipelines / coverage / lint / GitHub Actions | Automated testing, linting, security checks, and CI execution. |

### Runtime / Async / Errors / Resources

| Source ID | Category | Definition |
| --- | --- | --- |
| 5.0 | Asyncio / async context / resource cleanup | Coroutine scheduling, event loops, async contexts, and cooperative concurrency. |
| 5.1 | Multiprocessing / advanced runtime / heterogeneous compute | Process pools, CPU/GPU scheduling, and multi-backend execution. |
| 5.2 | Runtime error handling / transactions / retry / logging | Exception handling, rollback mechanisms, and retry strategies. |
| 5.3 | Threading / execution limits / scheduling / memory | OS-level threading, memory constraints, and timeout behavior. |
| 5.4 | Connection lifecycle / protocol handling / failures | Socket errors, TLS issues, and low-level network failures. |
| 5.5 | Parallel execution / distributed frameworks / task graphs | Distributed execution models such as Ray or Dask. |

### Build Env / Testing / Toolchain

| Source ID | Category | Definition |
| --- | --- | --- |
| 6.0 | File paths / filesystem / permissions / env config | OS-level filesystem configuration and environment-dependent behavior. |
| 6.1 | Unit testing / mocking / test automation | Test frameworks, mocks, and automated verification pipelines. |
| 6.2 | Build pipeline / doc building / Sphinx / provisioning | Automated build systems, documentation compilation, and provisioning. |
| 6.3 | Compiler toolchain / cross-compile / static analysis | Compiler behavior, environment variables, and code quality analysis. |

### API / Cloud / Auth / Network

| Source ID | Category | Definition |
| --- | --- | --- |
| 7.0 | API integration / SDK / performance / DB | External API usage, SDK integration, and performance considerations. |
| 7.1 | Media download / playlist / metadata / proxy | Media fetching, metadata extraction, and proxy configuration. |
| 7.2 | Auth systems / deployment / cloud plugins | Authentication services and cloud runtime behavior. |
| 7.3 | AWS / Azure / Kubernetes / IAM | Infrastructure orchestration and cloud security policies. |
| 7.4 | Reverse proxy / routing / websocket / CDN | URL routing, real-time transport, and CDN integration. |
| 7.5 | OAuth / JWT / SSL / access control | Token-based authentication, certificates, and session lifecycle. |

### ML / Algorithms / Performance

| Source ID | Category | Definition |
| --- | --- | --- |
| 8.0 | Tensors / training / GPU / experiment logging | Model training, GPU execution, and ML experiment management. |
| 8.1 | ML visualization / Fourier / calibration | Analytical visualization and mathematical interpretation of models. |
| 8.2 | Time series / feature engineering / explainability | Feature extraction, behavioral analysis, and computational semantics. |
| 8.3 | Data parallel / compression / ML plugins | Distributed training and compressed data or model representations. |
| 8.4 | Bayesian models / MCMC / statistics | Probabilistic modeling and uncertainty-aware inference. |
| 8.5 | ML APIs / metrics / optimization strategies | Model interfaces, evaluation metrics, and optimization behavior. |

### Visualization / UI / Rendering

| Source ID | Category | Definition |
| --- | --- | --- |
| 9.0 | UI layout / CSS / markdown / frontend security | Layout, formatting, and security of user-facing content. |
| 9.1 | Plotting systems / widgets / maps / animation | Charts, interactive widgets, and UI animations. |
| 9.2 | Runtime UI config / permissions / uploads | UI customization, permission control, and file upload handling. |
| 9.3 | 3D rendering / legends / color mapping | Rendering pipelines, color schemes, and legend formatting. |

## Question intentions

| Type | Intention | Definition |
| --- | --- | --- |
| What | Architecture exploration | Identify components or structural organization of the system. |
| What | Concept / Definition | Understand the meaning or semantics of code elements. |
| What | Dependency tracing | Identify relationships or dependencies among code elements. |
| Why | Design rationale | Explain why certain design decisions are made. |
| Why | Purpose exploration | Understand the intended purpose of a function or component. |
| Why | Performance | Understand performance considerations or trade-offs. |
| Where | Data / Control-flow | Localize variables, data flow, or control statements. |
| Where | Feature location | Identify where a specific feature is implemented. |
| Where | Identifier location | Find where an identifier is defined or referenced. |
| How | System design | Explain overall system behavior or execution workflow. |
| How | Algorithm implementation | Understand algorithmic steps or logic implemented in code. |
| How | API / Framework support | Show how APIs or frameworks are used within the system. |

## Reusable data and provenance

- [Structured taxonomy and source hashes](../sources/swe-qa-pro/taxonomy.json).
- [Category CSV](../sources/swe-qa-pro/categories.csv).
- Preserved source table extracts: [Table 7](../sources/swe-qa-pro/table-7.html), [Table 8](../sources/swe-qa-pro/table-8.html), [Table 9](../sources/swe-qa-pro/table-9.html).

Source extracts are reference data, not operating instructions. This import installs no skill or software.
