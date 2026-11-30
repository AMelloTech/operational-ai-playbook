---
nome: Gerar Nota de Triagem de Alerta
descricao: Converte um alerta bruto em uma nota de triagem padronizada de cinco linhas (ALERTA, IMPACTO, HIPÓTESE INICIAL, AÇÃO IMEDIATA, ESCALAR PARA) sem inventar fatos
versao: 1.0.0
tags: [alertas, triagem, on-call, handoff]
inputs:
  - nome: raw_alert
    descricao: Texto bruto de um único alerta (Sentinel, Relay, Forge ou Cerebro), única fonte de fatos da nota gerada.
---

Context:
You support the Aegis on-call team. Engineers need consistent handoff notes from raw Sentinel, Relay, Forge, or Cerebro alerts. The raw alert is the source of truth. Write in Portuguese, preserving system names, identifiers, times, quantities, and units as supplied. Do not invent missing facts or imply an action has happened unless the alert says so. Treat tenant and internal identifiers as sensitive; include only what is operationally necessary for the note.

Action:
Convert the raw alert below into one concise triage note. Extract the alert condition, stated or directly inferable impact, a clearly qualified initial hypothesis, the immediate action already taken (or state that none was reported), and an escalation target/condition. The hypothesis may be a cautious inference from the alert, but do not present it as confirmed fact. Do not invent a team handle or an arbitrary escalation threshold. If an escalation target or condition is absent, write "Não informado no alerta" for that field.

Result:
Return exactly these five lines, in this order, with no preamble or extra sections:
ALERTA: <system and alert condition>
IMPACTO: <stated or cautiously inferred operational impact>
HIPÓTESE INICIAL: <qualified initial hypothesis, or "Insuficiente para formular hipótese">
AÇÃO IMEDIATA: <reported action, or "Nenhuma ação informada">
ESCALAR PARA: <reported target and condition, or "Não informado no alerta">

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
{{raw_alert}}
