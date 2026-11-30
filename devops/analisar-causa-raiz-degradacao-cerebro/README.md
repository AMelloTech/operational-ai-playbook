---
nome: Analisar Causa Raiz de Degradação no Cerebro
descricao: Correlaciona configuração, métricas e logs de um cluster Elasticsearch para produzir análise de causa raiz com linha do tempo, cadeia causal, impacto, ações seguras, incertezas e necessidades de sanitização
versao: 1.0.0
tags: [elasticsearch, causa-raiz, incidentes, sre, observabilidade]
inputs:
  - nome: cluster_configuration
    descricao: Configuração do cluster Elasticsearch (por exemplo, heap da JVM, nós, shards, agendamento de reindex).
  - nome: metrics_snapshot
    descricao: Métricas em série temporal da janela do incidente, com definição das colunas e unidades.
  - nome: elasticsearch_logs
    descricao: Logs nativos dos nós Elasticsearch na mesma janela do incidente.
  - nome: reported_symptoms
    descricao: Sintomas do incidente relatados pelo time de on-call.
---

# Analisar Causa Raiz de Degradação no Cerebro

## Objetivo

Conduzir uma análise de causa raiz de uma degradação do Cerebro (busca e indexação sobre Elasticsearch) a partir de três fontes de evidência mantidas com proveniência distinta — configuração do cluster, métricas em série temporal e logs nativos dos nós — mais os sintomas relatados. O relatório alinha a linha do tempo, separa fatos de interpretação, traça a cadeia causal (gatilho → pressão de recursos/filas → sintomas), avalia alternativas, impacto, ações seguras de contenção e correção, confiança, lacunas de evidência e o que sanitizar antes de enviar dados de produção a um modelo externo.

## Quando usar

- Durante ou após um incidente de latência, resultados parciais ou falhas de busca no Elasticsearch, com artefatos já coletados.
- Para produzir um rascunho de análise de incidente com proveniência explícita para o incident lead.
- Quando é preciso diferenciar causa raiz, fatores contribuintes e efeitos downstream sem tratar correlação como causalidade.
- Para preparar um pacote de incidente real para análise externa, identificando campos a sanitizar.

## Exemplo de uso

Entrada (checkpoint 03): `cerebro.yaml` (heap de 8 GB, reindex diário às 02:00), métricas em amostras de 30 min do Sentinel, logs de `cerebro-node-3` e o sintoma de buscas lentas/parciais relatado pelo on-call. O prompt preenchido usado na execução foi removido intencionalmente da entrega e não é republicado aqui.

Trecho da saída real (Claude Sonnet 5.5, esforço Medium):

```text
Most likely root cause: JVM heap and write-capacity exhaustion on 8 GB heaps. Two conditions overlapped:

- Reindex task 88123 was still running about 8 h after its 02:00 start, against a normal duration of about 90 min.
- Write throughput rose about 2.4x between 08:30 and 09:00 UTC, and about 3x by 10:00.
...
Confidence: Medium for the saturation mechanism. Low for which trigger came first, because the evidence cannot rank the reindex overrun against the ingest surge.
```

Saída completa: [claude-sonnet-5-5-medium.md](../../executions/checkpoint-03/claude-sonnet-5-5-medium.md).

## Limitações conhecidas

- O texto do prompt é específico do Cerebro/Elasticsearch (por exemplo, heap da JVM, thread pools, circuit breakers, reindex); para outro motor de busca seria necessária uma nova versão.
- A qualidade depende da cobertura das evidências: na execução registrada, os logs eram de um único nó, o que limitou a confiança sobre qual gatilho veio primeiro.
- Não substitui validação: o prompt proíbe prescrever mudanças de configuração não validadas como correção certa e não assume autorização para ações disruptivas.
- A saída é longa (tabela de linha do tempo e várias seções); considere o custo de tokens de saída.
- Executado uma única vez, com Claude Sonnet 5.5; não há comparação registrada com outro provedor.

## Framework e curadoria

- **Checkpoint de origem:** 03 · **Framework:** R-I-S-E (Role, Input, Steps, Expectation).
- **Role:** SRE sênior em resposta a incidente no Cerebro. **Input:** parâmetros explícitos para configuração, métricas, logs e sintomas, com proveniência preservada. **Steps:** alinhar linha do tempo, separar fato de inferência, traçar mecanismos causais, testar alternativas, avaliar impacto e recomendar ações com validação. **Expectation:** análise estruturada com linha do tempo, cadeia causal, confiança, ações, lacunas e tratamento de dados.
- R-I-S-E foi escolhido porque o modelo recebe três artefatos heterogêneos e precisa de um método explícito para correlacioná-los. Via meta-prompting, o prompt foi refinado para exigir evidência com proveniência, linha do tempo alinhada, confiança causal, incerteza e tratamento de dados de produção.
- **Tratamento de dados (do checkpoint 03):** o cenário é fictício; num incidente real, minimizar nomes de clientes/tenants, hostnames internos e identificadores de nós, nomes de índices ou shards sensíveis, dimensionamento exato de infraestrutura e quaisquer secrets ou tokens. Preservar timestamps, nomes de métricas, unidades, relações causais e identificadores anonimizados suficientes para correlacionar as evidências.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| Execução manual no app Claude | Anthropic | Claude Sonnet 5.5 | Medium | [claude-sonnet-5-5-medium.md](../../executions/checkpoint-03/claude-sonnet-5-5-medium.md) |

Tempo decorrido: 2m 17s, conforme relatado pelo Claude. Justificativa registrada no checkpoint 03: modelo da camada Sonnet com bom equilíbrio qualidade/custo para análise entre artefatos; o checkpoint citava preço de API de US$ 2 por milhão de tokens de entrada e US$ 10 por milhão de saída, mas a execução foi manual no app Claude e o custo por token não foi medido.

## Idioma

O corpo do `prompt.md` está em inglês, preservado integralmente da versão executada no checkpoint 03, para manter a correspondência com o registro em `executions/`.
