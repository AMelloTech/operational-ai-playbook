---
nome: Decidir estratégia de backpressure no Relay
descricao: Compara estratégias de backpressure para proteger telemetria e respeitar os SLAs informados.
versao: 1.0.0
tags: [relay, backpressure, mensageria, capacidade, sre]
inputs:
  - nome: relay_state_and_load
    descricao: Estado atual do Relay e carga medida.
  - nome: consumers_and_slas
    descricao: Consumidores e requisitos de serviço.
  - nome: constraints
    descricao: Restrições de orçamento, confiabilidade e operação.
  - nome: candidate_strategies
    descricao: Estratégias candidatas consideradas pela equipe.
---

# Decidir estratégia de backpressure no Relay

## Objetivo
Comparar opções de controle de sobrecarga e recomendar uma estratégia compatível com os SLAs, durabilidade e orçamento fornecidos.

## Casos de uso
Use para decisões de capacidade e proteção do barramento Relay quando houver carga observada, requisitos dos consumidores e restrições explícitas.

## Exemplo
Forneça os dados de carga em `relay_state_and_load`, SLAs em `consumers_and_slas`, restrições em `constraints` e opções da equipe em `candidate_strategies`. A resposta compara abordagens e propõe validação e rollback.

## Limitações
Backlog, custo e capacidade não podem ser estimados precisamente sem taxa, duração e demais premissas necessárias. O modelo não verifica o sistema; thresholds e condições de rollout exigem validação operacional. Sanitize topologia e dados de clientes reais.

## Prompt
Veja [`prompt.md`](prompt.md).
