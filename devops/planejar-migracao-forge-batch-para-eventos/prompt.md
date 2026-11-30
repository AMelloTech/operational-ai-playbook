---
nome: Planejar Migração do Forge de Batch para Eventos
descricao: Cadeia de três prompts (diagnóstico → estratégia → plano de execução reversível) para migrar o pipeline Forge de batch horário para consumo contínuo de eventos do Relay, sem cutover big-bang
versao: 1.0.0
tags: [migracao, pipeline-de-dados, event-driven, cadeia-de-prompts, rollback]
inputs:
  - nome: forge_current_state
    descricao: Artefatos do estado atual do Forge (fluxo, cadência, estágios, consumidores, comportamento de falha e restrições); usado nos elos 1 e 2.
  - nome: current_state_assessment
    descricao: Saída completa do elo 1 (diagnóstico do estado atual); usada nos elos 2 e 3.
  - nome: migration_strategy
    descricao: Saída completa do elo 2 (estratégia de migração escolhida); usada no elo 3.
---

## Link 1 — Diagnose current state

Before:
You are assessing Forge before migration from hourly batch to event-driven processing.

Current-state artifacts:
{{forge_current_state}}

Analyze the current flow, cadence, transformation dependencies, consumers, failure behavior, and migration constraints. Separate facts from inferences. Do not invent Relay delivery semantics, event volume, schema/version details, or warehouse capabilities.

After:
Return (1) current data flow and dependencies, (2) operational pain points, (3) migration invariants, and (4) prioritized unknowns that could change the design.

Bridge:
Make this assessment concise and explicit about uncertainty. The complete output is passed as {{current_state_assessment}} to Link 2.

## Link 2 — Choose a staged strategy

Before:
Design an incremental Forge migration to continuous consumption of Relay events.

Current-state assessment:
{{current_state_assessment}}

Original scenario:
{{forge_current_state}}

After:
Compare at least two transition patterns and recommend one. Preserve existing consumers during transition; consider shadow/dual-run processing, output reconciliation, consumer migration order, and rollback boundaries. Keep hourly warehouse partitions and overnight billing in view. Do not assume exactly-once delivery or immediate retirement of batch outputs.

Bridge:
Return the rationale, stages, entry/exit criteria, risks, and unresolved decisions. Distinguish design choices from assumptions. Pass this complete output as {{migration_strategy}} to Link 3.

## Link 3 — Build reversible execution plan

Before:
Turn the approved strategy into a phased, reviewable execution plan.

Current-state assessment:
{{current_state_assessment}}

Selected strategy:
{{migration_strategy}}

After:
For each phase, give ordered work, dependencies, owner roles, readiness checks, measurable success criteria (mark thresholds the team must define), shadow processing and reconciliation, consumer compatibility/migration sequence (Sentinel, Cerebro, billing), failure/replay/idempotency handling, monitoring, and explicit rollback trigger/procedure. Keep the hourly batch path until evidence supports retirement.

Do not invent commands, product-specific features, throughput targets, or SLAs. Identify missing information. No big-bang cutover.

Bridge:
Return a reviewable plan separating facts, proposals, and open questions, ending with a go/no-go checklist.
