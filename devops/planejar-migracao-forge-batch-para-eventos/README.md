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

# Planejar Migração do Forge de Batch para Eventos

## Objetivo

Planejar a migração do Forge (pipeline e data warehouse) de processamento batch horário para consumo contínuo de eventos do Relay por meio de uma cadeia de três prompts, cada um consumindo explicitamente a saída do anterior:

1. **Link 1 — Diagnose current state:** fluxo atual, dependências, dores operacionais, invariantes da migração e incógnitas priorizadas.
2. **Link 2 — Choose a staged strategy:** compara ao menos dois padrões de transição e recomenda um, com estágios, critérios de entrada/saída, riscos e fronteiras de rollback.
3. **Link 3 — Build reversible execution plan:** plano faseado com checagens de prontidão, critérios de sucesso, shadow processing e reconciliação, sequência de migração dos consumidores, replay/idempotência, monitoramento, rollback por fase e checklist go/no-go.

A cadeia preserva a continuidade dos consumidores (Sentinel, Cerebro, faturamento), proíbe cutover big-bang e exige validação e rollback em todas as etapas.

## Quando usar

- Ao planejar a transição de um pipeline batch para event-driven sem interromper consumidores existentes.
- Quando a decisão precisa ser decomposta (diagnóstico → estratégia → execução) e revisada por etapa, em vez de um único prompt amplo.
- Para gerar um plano revisável com rollback explícito antes de qualquer mudança em produção.

### Como executar a cadeia

1. Rode o **Link 1** preenchendo `{{forge_current_state}}`.
2. Rode o **Link 2** preenchendo `{{current_state_assessment}}` com a saída completa do Link 1 e `{{forge_current_state}}` com o cenário original.
3. Rode o **Link 3** preenchendo `{{current_state_assessment}}` (saída do Link 1) e `{{migration_strategy}}` (saída completa do Link 2).

Copie apenas o bloco do link que está sendo executado (o texto abaixo de cada cabeçalho `## Link N`). Na seção `Bridge` dos Links 1 e 2, a menção a `{{current_state_assessment}}`/`{{migration_strategy}}` indica para onde a saída vai; **não** substitua essas menções ao rodar aquele link.

## Exemplo de uso

Execução registrada (checkpoint 05), com os links rodados em sequência. Trecho real da saída do Link 2 (GPT-6 Luna, esforço Medium):

```text
**Recommendation:** Parallel path with shadow processing. Keep batch as source of truth initially; build continuous ingestion and incremental transformation beside it; reconcile outputs; then move consumers gradually behind reversible routing. Preserve hourly partitions and compatibility tables/views during transition.
```

E o checklist final do Link 3:

```text
**Go/no-go:** event semantics and contracts understood; replay proven; parity passes; each consumer owner signs off; billing passes an overnight cycle; rollback routing rehearsed. No big-bang cutover.
```

Registro completo dos três links: [chain-execution.md](../../executions/checkpoint-05/chain-execution.md).

## Limitações conhecidas

- Os Links 2 e 3 citam elementos do cenário Aegis no próprio texto (partições horárias do warehouse, faturamento noturno, consumidores Sentinel, Cerebro e billing); para outro pipeline seria necessária uma nova versão.
- A cadeia é manual: o encadeamento depende de quem executa colar a saída completa de cada link no seguinte. Resumir a saída antes de repassá-la reduz a qualidade dos links seguintes.
- O prompt proíbe inventar semântica de entrega do Relay, volumes, detalhes de schema, comandos, recursos de produto, metas de throughput ou SLAs; por isso, limites de aceitação ficam marcados para definição do time.
- Não assume entrega exactly-once nem desativação imediata das saídas batch.
- Executado uma vez, com GPT-6 Luna; não há comparação registrada com outro provedor.

## Framework e curadoria

- **Checkpoint de origem:** 05 · **Framework:** B-A-B (Before, After, Bridge) em cadeia de prompts.
- B-A-B se encaixa numa migração de um sistema existente para um modelo operacional desejado. A cadeia adiciona estágios delimitados: o diagnóstico alimenta a estratégia, e a estratégia alimenta o plano reversível, evitando um único prompt amplo e passando saídas explícitas adiante.
- Via meta-prompting, a migração foi decomposta em prompts reutilizáveis com contratos explícitos de entrada/saída e refinada para carregar dependências e requisitos de rollback por todos os links, impedindo a invenção de semântica de infraestrutura ausente.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| Cadeia completa (Links 1 → 2 → 3) | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | Medium (informado manualmente na execução) | [chain-execution.md](../../executions/checkpoint-05/chain-execution.md) |

Preço por token e latência medida não foram expostos. O cenário é fictício; sanitize topologia real e detalhes de clientes antes de uso externo.

## Idioma

O corpo do `prompt.md` está em inglês, preservado integralmente da versão executada no checkpoint 05. Os cabeçalhos `## Link N — ...` foram mantidos como delimitadores dos três prompts da cadeia.
