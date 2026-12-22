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

Keep one directory per checkpoint and one Markdown file per deliverable. Store reusable prompts separately from execution records so the prompt can be reused without confusing it with one particular run. Use YAML front matter to make framework and model metadata easy to scan, and maintain the checkpoint index as the playbook grows.

```text
.
├── README.md
├── prompts/
│   ├── checkpoint-01-pod-health-triage.md
│   ├── checkpoint-02-triage-note.md
│   ├── checkpoint-03-cerebro-root-cause.md
│   ├── checkpoint-04-relay-backpressure-decision.md
│   ├── checkpoint-05-forge-migration-chain.md
│   └── checkpoint-06-sentinel-networkpolicy-hardening.md
├── executions/
│   └── checkpoint-01/
│       ├── example-01-crashloop.md
│       ├── example-02-unscheduled-pods.md
│       └── example-03-healthy.md
│   └── checkpoint-02/
│       ├── example-01-autoscaler.md
│       ├── example-02-relay-rejections.md
│       └── example-03-forge-lag.md
│   └── checkpoint-03/
│       └── claude-sonnet-5-5-medium.md
├── docs/
│   └── checkpoints.md
└── templates/
    └── prompt-checkpoint.md
```

The prompt file records the parameterized prompt and its curation. Each execution file records the model, provider, effort or reasoning setting (when available), model selection rationale, input values, and actual output for that example. Use the model identifier and settings that were actually run; do not fill execution metadata with guesses. Checkpoints 07–10 can add their own infrastructure and evaluation artifacts under appropriately named directories.

## Checkpoint index

### Checkpoint 07 — migração piloto para biblioteca de prompts

Os seis prompts dos Checkpoints 01–06 foram organizados conforme a estrutura do template `prompt-registry`: categoria `devops/`, uma pasta por resultado e os arquivos `prompt.md` e `README.md` com frontmatter correspondente. Os placeholders de cada prompt estão documentados em `inputs`; cada versão inicial é `1.0.0`.

- [Triagem de pods — documentação](devops/triagem-de-pods/README.md)
- [Triagem de pods — prompt reutilizável](devops/triagem-de-pods/prompt.md)
- [Índice da categoria DevOps](devops/README.md)
- [Biblioteca completa dos seis prompts migrados](devops/README.md)

### Checkpoint 08 — testes determinísticos com Promptfoo

Os três prompts de saída estruturada possuem configurações de teste ao lado dos respectivos `prompt.md`. Foram executados os sete casos com dois fornecedores distintos, usando Promptfoo 0.128.0 e planos gratuitos:

- [Nota de triagem](devops/nota-de-triagem/promptfooconfig.yaml) — três alertas.
- [Triagem de pods](devops/triagem-de-pods/promptfooconfig.yaml) — três snapshots.
- [NetworkPolicy Sentinel](devops/networkpolicy-sentinel/promptfooconfig.yaml) — um manifesto.
- [Relatório final e curadoria](executions/checkpoint-08/cp08-final-2026-12-22.md) — comparação Google Gemini 3.5 Flash-Lite (3/7) e Cloudflare Workers AI / Mistral Small 3.1 24B (4/7).
- [Execução Gemini](executions/checkpoint-08/gemini-pilot-2026-12-15.md) e [pilotos adicionais](executions/checkpoint-08/gemini-comparison-2026-12-22.md).

Os limites de 5 s e US$ 0,01 por chamada foram preservados. As falhas de latência e de validade do YAML, bem como a tentativa de correção sem sucesso, estão registradas; completar a avaliação não significa aprovar todos os modelos para uso operacional.

| Checkpoint | Deliverable | Framework | Status |
| --- | --- | --- | --- |
| 01 | [Pod health triage prompt](prompts/checkpoint-01-pod-health-triage.md) and [three example executions](executions/checkpoint-01/) | R-I-S-E | Prompt and executions recorded |
| 02 | [Standardized triage note prompt](prompts/checkpoint-02-triage-note.md) and [three example executions](executions/checkpoint-02/) | C-A-R-E | Prompt and executions recorded |
| 03 | [Cerebro root-cause prompt](prompts/checkpoint-03-cerebro-root-cause.md) and [Claude execution](executions/checkpoint-03/claude-sonnet-5-5-medium.md) | R-I-S-E | Executed with Claude Sonnet 5.5, Medium effort |
| 04 | [Relay backpressure decision prompt](prompts/checkpoint-04-relay-backpressure-decision.md) and [Claude execution](executions/checkpoint-04/claude-sonnet-5-5-medium.md) | T-A-G | Executed with Claude Sonnet 5.5, Medium effort |
| 05 | [Forge migration prompt chain](prompts/checkpoint-05-forge-migration-chain.md) and [three-link execution](executions/checkpoint-05/chain-execution.md) | B-A-B | Executed with ChatGPT, Medium effort |
| 06 | [Sentinel NetworkPolicy hardening prompt](prompts/checkpoint-06-sentinel-networkpolicy-hardening.md) and [v1-to-v2 execution](executions/checkpoint-06/gpt-6-luna-medium-iterations.md) | R-I-S-E | Executed with GPT-6 Luna, Medium effort |
| 07 | [DevOps prompt library](devops/README.md) | Prompt registry | Six reusable prompts organized |
| 08 | [Deterministic Promptfoo tests and curation](executions/checkpoint-08/cp08-final-2026-12-22.md) | Deterministic evaluation | Executed with two providers; 7/14 passed, failures documented |
