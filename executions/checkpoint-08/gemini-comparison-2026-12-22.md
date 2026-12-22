# CP08 — Comparação Gemini (22/12/2026)

Promptfoo 0.128.0; Google AI Studio gratuito; execução manual em Codespaces, sem cache.

## 3.8 Flash — piloto

### Caso 1: FAIL
- Latência: 149564 ms
- Custo estimado: 0.0011497500000000002 USD
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS regex: Assertion passed
- PASS javascript: Assertion passed
- FAIL latency: Latency 149564ms is greater than threshold 5000ms
- PASS cost: Assertion passed

```text
ALERTA: Sentinel - autoscaler atingiu limite máximo de réplicas (60/60) em sentinel-api, fila no Relay crescendo a 2k/min e CPU média em 88%
IMPACTO: saturação de capacidade de sentinel-api e acúmulo de processamento no Relay com risco de degradação
HIPÓTESE INICIAL: aumento para 4x o volume base pelo tenant stark-industries após onboarding de nova região sobrecarregou o serviço
AÇÃO IMEDIATA: Nenhuma ação informada
ESCALAR PARA: @on-call (sugestão; confirmar responsável)
```

## 3.8 Flash — 3 casos

### Caso 1: ERROR
- Latência: 178 ms
- Custo estimado: 0 USD
- Erro de disponibilidade do provedor (HTTP 503).

### Caso 2: ERROR
- Latência: 117 ms
- Custo estimado: 0 USD
- Erro de disponibilidade do provedor (HTTP 503).

### Caso 3: ERROR
- Latência: 116 ms
- Custo estimado: 0 USD
- Erro de disponibilidade do provedor (HTTP 503).

## 3.6 Flash — piloto

### Caso 1: FAIL
- Latência: 43894 ms
- Custo estimado: 0.0010860000000000002 USD
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS regex: Assertion passed
- PASS javascript: Assertion passed
- FAIL latency: Latency 43894ms is greater than threshold 5000ms
- PASS cost: Assertion passed

```text
ALERTA: Sentinel - autoscaler atingiu o máximo de réplicas (60/60) no sentinel-api
IMPACTO: profundidade da fila no Relay crescendo 2k/min com CPU média em 88%
HIPÓTESE INICIAL: pico de volume do tenant stark-industries (4x acima da linha de base após onboarding de nova região) sobrecarregou o sentinel-api
AÇÃO IMEDIATA: Nenhuma ação informada
ESCALAR PARA: @on-call (sugestão; confirmar responsável)
```

## 3.6 Flash — 3 casos

### Caso 1: FAIL
- Latência: 32130 ms
- Custo estimado: 0.0010710000000000001 USD
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS contains: Assertion passed
- PASS regex: Assertion passed
- PASS javascript: Assertion passed
- FAIL latency: Latency 32130ms is greater than threshold 5000ms
- PASS cost: Assertion passed

```text
ALERTA: Sentinel - autoscaler atingiu o máximo de réplicas (60/60) em sentinel-api
IMPACTO: profundidade da fila no Relay crescendo 2k/min com CPU média em 88%
HIPÓTESE INICIAL: o tenant stark-industries enviando 4x o volume baseline após onboarding de nova região pode estar sobrecarregando a API
AÇÃO IMEDIATA: Nenhuma ação informada
ESCALAR PARA: @on-call (sugestão; confirmar responsável)
```

### Caso 2: ERROR
- Latência: 562 ms
- Custo estimado: 0 USD
- Erro de disponibilidade do provedor (HTTP 503).

### Caso 3: ERROR
- Latência: 395 ms
- Custo estimado: 0 USD
- Erro de disponibilidade do provedor (HTTP 503).

## Curadoria

Os pilotos atenderam formato, conteúdo determinístico e custo, mas excederam 5 segundos. As duas execuções completas de triagem tiveram erros 503 por alta demanda. Os limites originais foram preservados. Custo informado é estimado, não cobrança real. A comparação permanece parcial e os modelos são do mesmo fornecedor.
