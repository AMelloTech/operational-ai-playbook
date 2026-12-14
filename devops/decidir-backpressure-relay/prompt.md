---
nome: Decidir estratégia de backpressure no Relay
descricao: Compara estratégias de backpressure para proteger telemetria e respeitar os SLAs informados.
versao: 1.0.0
tags: [relay, backpressure, mensageria, capacidade, sre]
inputs:
  - nome: relay_state_and_load
    descricao: Estado atual do Relay e carga medida.
  - nome: consumers_and_slas
    descricao: Consumidores e requisitos de serviço.
  - nome: constraints
    descricao: Restrições de orçamento, confiabilidade e operação.
  - nome: candidate_strategies
    descricao: Estratégias candidatas consideradas pela equipe.
---

Task:
Develop and compare defensible backpressure strategies for the event bus described in the supplied scenario. Recommend a strategy or combination that protects customer telemetry and honors the service constraints. Do not assume that any option is automatically safe or sufficient.

Action:
Analyze the supplied scenario parameters:
- Current system state and measured load: {{relay_state_and_load}}
- Consumers and their service requirements: {{consumers_and_slas}}
- Budget, reliability, and operational constraints: {{constraints}}
- Candidate strategies already considered by the team: {{candidate_strategies}}

Compare at least three materially different approaches, including all supplied candidate strategies. Assess overload behavior and affected consumers; the 60-second Sentinel alerting SLA and 15-minute Forge ingestion allowance; loss, duplication, reordering, starvation, durability and replay assumptions; cost and operational complexity; failure modes, scaling limits, signals and guardrails.

Use supplied throughput figures quantitatively where useful. Distinguish facts from assumptions. Do not invent queue capacity, message size, partitions, or consumer throughput. Address the observed 320k msgs/s peak versus 180k msgs/s sustained capacity over 25 minutes. Estimate backlog only with explicit assumptions and formula.

Do not expose private chain-of-thought or claim external access. Provide decision-relevant reasoning, trade-offs and uncertainty.

Goal:
Help the CTO and platform operations choose a practical approach that preserves telemetry, protects Sentinel's SLA, uses Forge's delay tolerance where helpful, and handles cost responsibly. Explain tests, metrics, rollback conditions, and additional data/capacity required if constraints cannot be met.

Return sections: Recommendation; Capacity implications; Options comparison table (include priority for Sentinel, separate/DLQ buffering and replay, per-customer isolation, autoscaling; combinations allowed); Proposed operating behavior for normal load, overload, recovery and downstream failure; Risks and safeguards; Validation and rollout; Assumptions and open questions; Data handling. Mark proposed thresholds for team validation and do not promise an SLA without evidence.
