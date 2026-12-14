---
nome: Planejar migração do Forge para processamento orientado a eventos
descricao: Encadeia diagnóstico, escolha de estratégia e plano reversível para migrar o Forge de batch para eventos.
versao: 1.0.0
tags: [forge, migracao, arquitetura, eventos, planejamento]
inputs:
  - nome: forge_current_state
    descricao: Artefatos e descrição do estado atual do Forge.
  - nome: current_state_assessment
    descricao: Saída do diagnóstico do Link 1 para o Link 2 ou 3.
  - nome: migration_strategy
    descricao: Estratégia selecionada e saída do Link 2 para o Link 3.
---

This prompt chain is intentionally decomposed: each link receives the prior link's output. Run links in order and replace each placeholder with the corresponding supplied artifact or prior output.

Link 1 — Diagnose current state
Before: You are assessing Forge before migration from hourly batch to event-driven processing.
Current-state artifacts: {{forge_current_state}}
Analyze the current flow, cadence, transformation dependencies, consumers, failure behavior, and migration constraints. Separate facts from inferences. Do not invent Relay delivery semantics, event volume, schema/version details, or warehouse capabilities.
After: Return (1) current data flow and dependencies, (2) operational pain points, (3) migration invariants, and (4) prioritized unknowns that could change the design.
Bridge: Keep this concise and explicit about uncertainty. Pass the complete output as {{current_state_assessment}} to Link 2.

Link 2 — Choose a staged strategy
Before: Design an incremental Forge migration to continuous consumption of Relay events.
Current-state assessment: {{current_state_assessment}}
Original scenario: {{forge_current_state}}
After: Compare at least two transition patterns and recommend one. Preserve existing consumers; consider shadow/dual-run processing, reconciliation, migration order, rollback boundaries, hourly warehouse partitions and overnight billing. Do not assume exactly-once delivery or immediate retirement of batch outputs.
Bridge: Return rationale, stages, entry/exit criteria, risks, and unresolved decisions. Distinguish choices from assumptions. Pass the complete output as {{migration_strategy}} to Link 3.

Link 3 — Build reversible execution plan
Before: Turn the approved strategy into a phased, reviewable execution plan.
Current-state assessment: {{current_state_assessment}}
Selected strategy: {{migration_strategy}}
After: For each phase, give ordered work, dependencies, owner roles, readiness checks, measurable success criteria (mark thresholds the team must define), shadow processing and reconciliation, consumer compatibility/migration sequence (Sentinel, Cerebro, billing), failure/replay/idempotency handling, monitoring, and explicit rollback trigger/procedure. Keep hourly batch until evidence supports retirement.
Do not invent commands, product features, throughput targets, or SLAs. Identify missing information. No big-bang cutover.
Bridge: Return a reviewable plan separating facts, proposals, and open questions, ending with a go/no-go checklist.
