# Operational AI Playbook

An operational AI playbook for postgraduate coursework. This repository is the deliverable itself: its contents and organization matter, and the final submission must include this public GitHub repository link.

## Scenario: Aegis continuous operations

Aegis is an observability company whose SaaS platform provides customers with a shared place to inspect telemetry, metrics, logs, and alerts. Four systems support the service:

- **Relay** — the event bus and ingestion edge. Customer telemetry enters here and is distributed across the platform.
- **Forge** — the data pipeline and warehouse, where telemetry becomes time series and queryable tables.
- **Cerebro** — the indexing and search system used to find relevant records in large volumes of logs.
- **Sentinel** — the core observability and alerting product used by customers and the on-call team.

The high-level telemetry path is:

```text
Customers (telemetry)
        │
        ▼
Relay (ingestion + events) ───────────────┐
        │                                  │
        ▼                                  │
Forge (pipeline + data warehouse) ────────┤
        │                                  │
        ▼                                  ▼
Cerebro (indexing and search) ──────────► Sentinel (observability + alerting)
                                           │
                                           ▼
                                      On-call team
```

### Aegis team

| Person | Role | Primary perspective |
| --- | --- | --- |
| Tony Stark | CTO | Technical direction |
| Pepper Potts | CEO | Cost and growth |
| Carol Danvers | Head of Product | Roadmap priorities |
| Steve Rogers | Staff engineer | Veteran platform knowledge; much of the legacy system reflects his earlier design decisions |
| Natasha Romanoff | Security and compliance lead | Internal security and compliance standards |
| Bruce Banner | Data engineering lead | Forge and the models running on it |
| Sam Wilson | SRE lead | Reliability and on-call operations |
| Nick Fury | Platform operations director | End-to-end predictability |

### Playbook mission

Nick Fury wants to move engineering AI use away from ad hoc prompts kept in individual chat histories. The goal is a versioned, tested prompt library treated as code, which any Aegis engineer can reuse and trust. The library grows across ten checkpoints, from direct prompt work to infrastructure, evaluation, and pipeline design. The five prompt engineering frameworks covered in the course are assumed knowledge and should be used as working tools rather than retaught.

The course-wide method and scope rules above apply to every Aegis checkpoint: prompts must be parameterized, meta-prompting is the recommended creation method, and scenario data is supplied directly to the model in the prompt. Coding agents and external tools are outside this challenge's scope.

## Course delivery rules

### Method and scope

- Every prompt in the playbook must be reusable and parameterized. Make variable inputs explicit (for example, a snapshot, alert, artifacts, or provider) so a teammate can reuse the same prompt by replacing its inputs.
- Use meta-prompting as the recommended way to create prompts: direct an AI model to generate and refine the prompt. The meta-prompt is a working technique and does not need to be submitted; the final parameterized prompt is the library artifact.
- Keep this challenge within the supplied-data workflow: provide the scenario data directly in the prompt, such as in a chat, playground, or API request, with examples pasted into the input. This challenge does not use coding agents or external tools; those belong to the later agents module.

### Checkpoints 01–06: prompt deliverables

Each checkpoint that produces a prompt must document these three fields:

1. **Parameterized prompt** — the final reusable prompt, with input parameters clearly identified.
2. **Execution** — the model used (for example, GPT-4o, Claude Sonnet 4, Gemini 2.5 Pro, or Llama 3 via Ollama), why it fits the task, and the actual output from a run using the example parameter values.
3. **Curation** — briefly state the technique or framework used, why it was chosen, and what was refined before the prompt worked well.

Show the iteration path when an initial prompt is weak: record what was refined and how the result improved. This supports the verification and refinement work in Checkpoints 06 and 09.

### Checkpoints 07–10: infrastructure and design

These checkpoints have their own deliverables, specified in each checkpoint: repository structure, promptfoo files, evaluation rubric, and pipeline. Follow the specific requirements for each checkpoint.

Checkpoint 10 is intentionally open-ended, and more than one answer can be defensible. Document the decision, compare the alternatives, explain what was ruled out and why, and make the reasoning visible rather than aiming for a single prescribed answer.

### Model, cost, and privacy

- Use at least two distinct providers across the challenge (for example, OpenAI, Anthropic, Google, or Meta through Ollama).
- Justify each model choice against cost per token, latency, quality, and privacy.
- Watch token and context use, especially in Checkpoints 08–10, which make multiple model calls. Consider the token impact of model and prompt choices.
- Scenario data is fictional, but may include details that would be sensitive in real environments, such as internal hostnames, tenant names, and identifiers. Where a checkpoint asks, state what you would sanitize before sending data to an external model. Treating sensitive data is part of the work.

## Submission

Submit the link to this public GitHub repository as the final delivery.

## Repository organization

> Updated in Checkpoint 07. Until Checkpoint 06 this file was the repository root `README.md`, with prompts in `prompts/checkpoint-NN-*.md`. The repository now follows the [`fabricioveronez/prompt-registry`](https://github.com/fabricioveronez/prompt-registry) conventions; see [`checkpoint-07-migration.md`](./checkpoint-07-migration.md) for the mapping and [`../CLAUDE.md`](../CLAUDE.md) for the full rules.

Reusable prompts live in category folders at the repository root, one folder per prompt named for its outcome, each with `prompt.md` (frontmatter plus the plain prompt text) and `README.md` (the same frontmatter plus objective, use cases, example, limitations, framework/curation, and execution links). Execution records stay separate in `executions/`, one directory per checkpoint and one Markdown file per run, so a prompt can be reused without confusing it with one particular run.

```text
.
├── README.md                     # catalog index (template format) + checkpoint index
├── CLAUDE.md                     # registry conventions (from the template, adapted)
├── .claude/commands/catalogar.md # /catalogar slash command (from the template)
├── devops/
│   ├── README.md
│   ├── triar-saude-pods-kubernetes/                 # Checkpoint 01
│   ├── gerar-nota-triagem-alerta/                   # Checkpoint 02
│   ├── analisar-causa-raiz-degradacao-cerebro/      # Checkpoint 03
│   ├── decidir-estrategia-backpressure-relay/       # Checkpoint 04
│   ├── planejar-migracao-forge-batch-para-eventos/  # Checkpoint 05
│   └── endurecer-networkpolicy-sentinel/            # Checkpoint 06
│       ├── prompt.md
│       └── README.md
├── desenvolvimento/ produtividade/ financas/ criacao-conteudo/  # template categories, empty
├── executions/
│   ├── README.md
│   ├── _template.md
│   └── checkpoint-01/ … checkpoint-06/
└── docs/
    ├── course-context.md
    └── checkpoint-07-migration.md
```

Each execution file records the model, provider, effort or reasoning setting (when available), the prompt folder and version it ran against, input values, and actual output for that example. Use the model identifier and settings that were actually run; do not fill execution metadata with guesses. Checkpoints 08–10 can add their own infrastructure and evaluation artifacts under appropriately named non-category directories.

## Checkpoint index

| Checkpoint | Deliverable | Framework | Status |
| --- | --- | --- | --- |
| 01 | [Pod health triage prompt](../devops/triar-saude-pods-kubernetes/) and [three example executions](../executions/checkpoint-01/) | R-I-S-E | Prompt and executions recorded |
| 02 | [Standardized triage note prompt](../devops/gerar-nota-triagem-alerta/) and [three example executions](../executions/checkpoint-02/) | C-A-R-E | Prompt and executions recorded |
| 03 | [Cerebro root-cause prompt](../devops/analisar-causa-raiz-degradacao-cerebro/) and [Claude execution](../executions/checkpoint-03/claude-sonnet-5-5-medium.md) | R-I-S-E | Executed with Claude Sonnet 5.5, Medium effort |
| 04 | [Relay backpressure decision prompt](../devops/decidir-estrategia-backpressure-relay/) and [Claude execution](../executions/checkpoint-04/claude-sonnet-5-5-medium.md) | T-A-G | Executed with Claude Sonnet 5.5, Medium effort (placeholders left unfilled; pasted output truncated) |
| 05 | [Forge migration prompt chain](../devops/planejar-migracao-forge-batch-para-eventos/) and [three-link execution](../executions/checkpoint-05/chain-execution.md) | B-A-B | Executed with ChatGPT (GPT-6 Luna), Medium effort |
| 06 | [Sentinel NetworkPolicy hardening prompt](../devops/endurecer-networkpolicy-sentinel/) and [v1-to-v2 execution](../executions/checkpoint-06/gpt-6-luna-medium-iterations.md) | R-I-S-E | Executed with GPT-6 Luna, Medium effort |
| 07 | [Prompt registry migration](./checkpoint-07-migration.md) | — | Repository restructured to the prompt-registry template |
