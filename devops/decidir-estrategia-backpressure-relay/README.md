---
nome: Decidir Estratégia de Backpressure do Relay
descricao: Compara estratégias de backpressure para o barramento de eventos Relay com análise quantitativa de capacidade e recomenda uma abordagem sem perda de telemetria, com premissas e questões em aberto explícitas
versao: 1.0.0
tags: [backpressure, barramento-de-eventos, capacidade, decisao-arquitetural, sla]
inputs:
  - nome: relay_state_and_load
    descricao: Estado atual do Relay e carga medida (capacidade sustentada, picos observados e duração).
  - nome: consumers_and_slas
    descricao: Consumidores do barramento e seus requisitos de serviço (por exemplo, SLA de alerta do Sentinel, tolerância de atraso do Forge).
  - nome: constraints
    descricao: Restrições de orçamento, confiabilidade e operação (incluindo o requisito de não perder telemetria).
  - nome: candidate_strategies
    descricao: Estratégias de backpressure já consideradas pelo time.
---

# Decidir Estratégia de Backpressure do Relay

## Objetivo

Apoiar o CTO e a operação de plataforma na escolha de uma estratégia de backpressure para o Relay (barramento de eventos e borda de ingestão). O prompt compara pelo menos três abordagens materialmente diferentes — incluindo todas as candidatas fornecidas — quanto a aderência aos SLAs, risco de perda/duplicação/reordenação/starvation, custo, complexidade e modos de falha; quantifica o gap de capacidade com cálculos transparentes; preserva o requisito de não perder telemetria; e recomenda uma abordagem com plano de validação, rollout, gatilhos de rollback, premissas e questões em aberto explícitas.

## Quando usar

- Ao decidir como o barramento de eventos deve se comportar quando a carga de pico excede a capacidade sustentada.
- Quando há consumidores com SLAs diferentes (por exemplo, alerta com latência estrita vs. pipeline tolerante a atraso) disputando a mesma capacidade.
- Para registrar uma decisão arquitetural com alternativas comparadas, premissas e critérios de rollback.

## Exemplo de uso

Execução registrada (checkpoint 04). Trecho da análise de capacidade, conforme registrado a partir da resposta colada do Claude Sonnet 5.5 (esforço Medium):

```text
- Sustained capacity: μ = 180k msgs/s; observed peak: λ = 320k msgs/s for 25 min = 1,500 s.
- Excess: 140k msgs/s, or 78% above sustained capacity.
- Under a flat-peak assumption, backlog is B = (λ − μ) × T = 140,000 × 1,500 = 210M messages.
- ... Sentinel's 60-second SLA is exceeded after about 77 seconds; Forge's 900-second allowance after about 1,157 seconds (19.3 minutes).
```

Recomendação registrada: combinação de faixa prioritária dedicada para o Sentinel, buffer de overflow durável com replay limitado para o Forge, isolamento por cliente e autoscaling modesto como complemento. Registro completo: [claude-sonnet-5-5-medium.md](../../executions/checkpoint-04/claude-sonnet-5-5-medium.md).

## Limitações conhecidas

- **Valores do cenário embutidos no texto:** apesar dos quatro placeholders, o corpo do prompt cita valores do cenário Relay — SLA de 60 s do Sentinel, tolerância de 15 min do Forge, pico de 320k msgs/s por 25 min contra 180k msgs/s sustentados, estouro de orçamento e as estratégias de prioridade/DLQ/isolamento/autoscaling. Para reutilizar com outro barramento ou outros números, é preciso uma nova versão parametrizando esses valores (mudança `MAJOR`, pois altera o contrato de inputs). Isso foi mantido em `1.0.0` para corresponder exatamente ao texto executado.
- **A execução registrada não preencheu os placeholders:** segundo o registro, o Claude recebeu o prompt com os quatro placeholders vazios e usou os números citados no próprio texto, assumindo as quatro opções listadas como candidatas. O resultado vale como demonstração do comportamento com esses números, não como teste do preenchimento dos parâmetros.
- **Saída registrada com truncamentos:** o texto colado tinha truncamentos no meio de palavras em várias seções; o registro preserva o resultado substantivo, mas não é uma transcrição byte a byte.
- O prompt proíbe inventar capacidade de fila, tamanho de mensagem, número de partições ou throughput por consumidor; quando faltam, a recomendação fica condicionada a essas premissas.
- Limites numéricos propostos para rollout são marcados para validação do time, não são prescritivos.

## Framework e curadoria

- **Checkpoint de origem:** 04 · **Framework:** T-A-G (Task, Action, Goal).
- **Task:** comparar estratégias de backpressure e recomendar uma decisão. **Action:** analisar os inputs variáveis, comparar opções contra restrições explícitas, quantificar o impacto de capacidade e propor validação/guardrails. **Goal:** proteger a telemetria, manter o Sentinel no SLA mais estrito, usar a tolerância de atraso do Forge e deixar claros os trade-offs de custo e confiabilidade para quem decide.
- T-A-G foi escolhido porque a tarefa é uma decisão moldada por objetivos de stakeholders e restrições rígidas de serviço. A curadoria (via meta-prompting) exigiu comparação consistente entre opções, quantificação do gap de sobrecarga, separação entre fato e premissa, e critérios de validação e rollback — evitando falsa precisão nos cálculos de backlog.
- **Tratamento de dados (do checkpoint 04):** os valores são fictícios; com dados reais, minimizar ou pseudonimizar nomes de clientes, identificadores de tenant, nomes internos de sistemas/clusters e detalhes sensíveis de topologia ou capacidade. Preservar unidades de throughput, limites de SLA e as relações necessárias para comparar estratégias.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| Execução manual no app Claude (placeholders não preenchidos) | Anthropic | Claude Sonnet 5.5 | Medium | [claude-sonnet-5-5-medium.md](../../executions/checkpoint-04/claude-sonnet-5-5-medium.md) |

Tempo decorrido: 2m 10s, conforme relatado pelo Claude. Justificativa registrada: decisão de infraestrutura com múltiplos critérios se beneficia de comparação cuidadosa; esforço Medium equilibra profundidade, custo e latência. Execução manual no app Claude; custo por token não medido.

## Idioma

O corpo do `prompt.md` está em inglês, preservado integralmente da versão do checkpoint 04, para manter a correspondência com o registro em `executions/`.
