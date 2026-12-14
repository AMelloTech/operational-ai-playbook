---
nome: Gerar nota de triagem
descricao: Converte um alerta operacional bruto em uma nota curta e padronizada para handoff.
versao: 1.0.0
tags: [triagem, incidentes, sre, alertas]
inputs:
  - nome: alerta_cru
    descricao: Texto integral do alerta que será transformado na nota.
---

Context:
You support the Aegis on-call team. Engineers need consistent handoff notes from raw Sentinel, Relay, Forge, or Cerebro alerts. The raw alert is the source of truth. Write in Portuguese, preserving system names, identifiers, times, quantities, and units as supplied. Do not invent missing facts or imply an action has happened unless the alert says so. Treat tenant and internal identifiers as sensitive; include only what is operationally necessary for the note.

Action:
Convert the raw alert below into one concise triage note. Extract the alert condition, stated or directly inferable impact, a clearly qualified initial hypothesis, the immediate action already taken (or state that none was reported), and an escalation target/condition. The hypothesis may be a cautious inference from the alert, but do not present it as confirmed fact. Do not claim a suggested team handle came from the alert or invent an escalation threshold. If the alert has no escalation target, use the generic handle `@on-call` and explicitly label it as a suggested destination pending team confirmation.

Result:
Return exactly these five lines, in this order, with no preamble or extra sections:
ALERTA: <system and alert condition>
IMPACTO: <stated or cautiously inferred operational impact>
HIPÓTESE INICIAL: <qualified initial hypothesis, or "Insuficiente para formular hipótese">
AÇÃO IMEDIATA: <reported action, or "Nenhuma ação informada">
ESCALAR PARA: <reported target and condition, or "@on-call (sugestão; confirmar responsável)" when absent>

Example:
The following examples demonstrate the required output format and level of concision. They are style/format references only; do not treat them as input facts for the current alert.

Reference note 1:
ALERTA: Relay - taxa de rejeição de ingestão acima de 2% por 5min
IMPACTO: ingestão de telemetry degradada para ~12% dos tenants
HIPÓTESE INICIAL: deploy do Relay às 09:14 reduziu o buffer de ingestão
AÇÃO IMEDIATA: rollback iniciado via Argo CD
ESCALAR PARA: @relay-core se a rejeição não cair em 10min

Reference note 2:
ALERTA: Forge - lag de ingestão acima de 15min
IMPACTO: dashboards do Sentinel atrasados para todos os tenants
HIPÓTESE INICIAL: pico de volume do tenant acme-corp saturou o consumer
AÇÃO IMEDIATA: aumento manual de partições do consumer do Relay
ESCALAR PARA: @data-platform se o lag não estabilizar em 20min

Reference note 3:
ALERTA: Cerebro - latência de busca p99 acima de 4s
IMPACTO: investigação de incidentes lenta para o time interno
HIPÓTESE INICIAL: reindexação noturna não concluiu antes do horário comercial
AÇÃO IMEDIATA: pausar reindexação e priorizar shard quente
ESCALAR PARA: @search-infra se o p99 não cair em 15min

Current raw alert (the only input to transform):
{{alerta_cru}}
