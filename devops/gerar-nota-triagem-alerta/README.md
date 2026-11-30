---
nome: Gerar Nota de Triagem de Alerta
descricao: Converte um alerta bruto em uma nota de triagem padronizada de cinco linhas (ALERTA, IMPACTO, HIPÓTESE INICIAL, AÇÃO IMEDIATA, ESCALAR PARA) sem inventar fatos
versao: 1.0.0
tags: [alertas, triagem, on-call, handoff]
inputs:
  - nome: raw_alert
    descricao: Texto bruto de um único alerta (Sentinel, Relay, Forge ou Cerebro), única fonte de fatos da nota gerada.
---

# Gerar Nota de Triagem de Alerta

## Objetivo

Transformar um único alerta bruto de Sentinel, Relay, Forge ou Cerebro em uma nota de triagem padronizada, em português, com exatamente cinco linhas na ordem `ALERTA`, `IMPACTO`, `HIPÓTESE INICIAL`, `AÇÃO IMEDIATA` e `ESCALAR PARA`. O alerta é a única fonte de fatos: hipóteses são qualificadas, ações não relatadas não são inventadas e campos ausentes recebem fallbacks fixos (`Nenhuma ação informada`, `Não informado no alerta`, `Insuficiente para formular hipótese`).

## Quando usar

- Para padronizar notas de handoff de on-call a partir de alertas heterogêneos.
- Quando o time precisa de uma nota curta e consistente, colável em canal de incidente ou ticket.
- Quando é importante não "completar" o alerta com fatos plausíveis (time de escalonamento, limites, ações) que não constam nele.

## Exemplo de uso

Entrada (`raw_alert`, execução 02 do checkpoint 02):

```text
2026-05-13 03:11:00 UTC [Relay] ingest reject rate 6% for 8min, tenant wakanda-systems,
buffer saturated after deploy 02:55
```

Saída real (GPT-6 Luna, esforço low):

```text
ALERTA: Relay - taxa de rejeição de ingestão em 6% por 8min
IMPACTO: ingestão de telemetry degradada para o tenant wakanda-systems
HIPÓTESE INICIAL: saturação do buffer após o deploy das 02:55 pode estar causando as rejeições; relação causal ainda não confirmada
AÇÃO IMEDIATA: Nenhuma ação informada
ESCALAR PARA: Não informado no alerta
```

Note que nenhum handle (`@relay-core` etc.) ou ação das notas de referência foi transferido para a saída. Outras saídas: [exemplo 01 — autoscaler](../../executions/checkpoint-02/example-01-autoscaler.md), [exemplo 03 — lag do Forge](../../executions/checkpoint-02/example-03-forge-lag.md).

## Limitações conhecidas

- **Separação entre exemplos e entrada:** o prompt contém três notas de referência (com handles como `@relay-core`, `@data-platform`, `@search-infra` e ações como rollback via Argo CD). Elas servem só como referência de formato e ficam em seção separada do parâmetro `{{raw_alert}}`, rotulada como "the only input to transform". Ao editar o prompt, mantenha essa separação; nenhum fato dos exemplos deve aparecer na nota gerada.
- As notas de referência são específicas do cenário Aegis; outro time que queira outro estilo precisa substituí-las (isso é uma mudança de versão do prompt).
- Processa um alerta por execução.
- A hipótese e o impacto podem ser inferências cautelosas; a nota não substitui investigação.
- Identificadores de tenant e internos são tratados como sensíveis: o prompt pede para incluir só o operacionalmente necessário, mas a sanitização antes de envio a modelo externo continua responsabilidade de quem usa.
- Validado apenas com GPT-6 Luna (esforço low) em três alertas fictícios.

## Framework e curadoria

- **Checkpoint de origem:** 02 · **Framework:** C-A-R-E (Context, Action, Result, Example).
- **Context:** fluxo de on-call da Aegis, idioma, alerta como fonte da verdade e restrições de privacidade. **Action:** transformar um alerta em nota padronizada separando fato de inferência cautelosa. **Result:** exatamente cinco linhas rotuladas, ordem fixa, fallbacks explícitos. **Example:** três notas de referência apenas de saída, explicitamente excluídas como fatos de entrada.
- C-A-R-E foi escolhido porque o checkpoint pede imitar um formato consolidado da casa a partir de exemplos. A decisão central de curadoria foi colocar notas de referência e alerta bruto em seções rotuladas separadamente, eliminando o risco de misturar exemplos de formato com a entrada; também foram adicionadas regras estritas de cinco linhas e fallbacks para ação, escalonamento e evidência ausentes.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| Exemplo 01 — autoscaler | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-01-autoscaler.md](../../executions/checkpoint-02/example-01-autoscaler.md) |
| Exemplo 02 — rejeições no Relay | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-02-relay-rejections.md](../../executions/checkpoint-02/example-02-relay-rejections.md) |
| Exemplo 03 — lag do Forge | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-03-forge-lag.md](../../executions/checkpoint-02/example-03-forge-lag.md) |

Preço por token e latência por execução não foram expostos pela interface.

## Idioma

As instruções do `prompt.md` estão em inglês (preservadas da versão executada no checkpoint 02), mas a **saída** é em português com os cinco rótulos fixos. Manter as instruções como executadas preserva a correspondência com os registros de `executions/`.
