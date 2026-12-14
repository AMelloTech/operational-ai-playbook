---
nome: Planejar migração do Forge para processamento orientado a eventos
descricao: Encadeia diagnóstico, escolha de estratégia e plano reversível para migrar o Forge de batch para eventos.
versao: 1.0.0
tags: [forge, migracao, arquitetura, eventos, planejamento]
inputs:
  - nome: forge_current_state
    descricao: Artefatos e descrição do estado atual do Forge.
  - nome: current_state_assessment
    descricao: Saída do diagnóstico do Link 1 para o Link 2 ou 3.
  - nome: migration_strategy
    descricao: Estratégia selecionada e saída do Link 2 para o Link 3.
---

# Planejar migração do Forge para processamento orientado a eventos

## Objetivo
Transformar uma migração de batch horário para consumo contínuo em cadeia de diagnóstico, estratégia e plano de execução reversível.

## Casos de uso
Use os três links em sequência. O primeiro recebe artefatos atuais; copie sua avaliação para o segundo e os resultados dos dois primeiros para o terceiro.

## Exemplo
`{{forge_current_state}}` contém fluxo atual, dependências e restrições. As saídas dos Links 1 e 2 preenchem `{{current_state_assessment}}` e `{{migration_strategy}}`. A saída final inclui fases e checklist go/no-go.

## Limitações
Cada link depende da qualidade da saída anterior. Entrega, ordenação, idempotência, capacidades do warehouse e SLAs não devem ser presumidos quando não fornecidos. O plano é proposta para revisão, não execução validada.

## Prompt
Veja [`prompt.md`](prompt.md).
