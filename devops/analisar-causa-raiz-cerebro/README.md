---
nome: Analisar causa raiz de degradação no Cerebro
descricao: Correlaciona configuração, métricas e logs para produzir análise de incidente com evidências e incertezas explícitas.
versao: 1.0.0
tags: [cerebro, causa-raiz, elasticsearch, incidentes]
inputs:
  - nome: cluster_configuration
    descricao: Configuração do cluster Elasticsearch.
  - nome: metrics_snapshot
    descricao: Métricas da janela do incidente.
  - nome: elasticsearch_logs
    descricao: Logs nativos dos nós Elasticsearch na mesma janela.
  - nome: reported_symptoms
    descricao: Sintomas relatados pela equipe de plantão.
---

# Analisar causa raiz de degradação no Cerebro

## Objetivo
Construir uma análise de incidente que alinhe evidências de configuração, métricas e logs, distinguindo observações, hipóteses e lacunas.

## Casos de uso
Use para investigar degradação de busca ou indexação no Cerebro quando houver pacote de evidências desses três tipos e sintomas relatados.

## Exemplo
Preencha os quatro inputs com configuração, métricas, logs e sintomas do mesmo incidente. A saída traz resumo executivo, linha do tempo, cadeia causal, impacto, ações e lacunas.

## Limitações
A qualidade da análise depende da cobertura e sincronização dos artefatos. Correlação não comprova causalidade; impacto e escopo não devem exceder o que foi observado. Sanitize identificadores e topologia sensível antes de uso externo.

## Prompt
Veja [`prompt.md`](prompt.md).
