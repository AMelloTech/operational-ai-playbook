---
nome: Endurecer NetworkPolicy do Sentinel
descricao: Gera e revisa iterativamente políticas Kubernetes NetworkPolicy de menor privilégio para o Sentinel.
versao: 1.0.1
tags: [kubernetes, seguranca, networkpolicy, sentinel, revisao]
inputs:
  - nome: permissive_manifest
    descricao: Manifesto permissivo atual que deve ser corrigido.
  - nome: security_requirements
    descricao: Requisitos de política e regras no nível do namespace.
  - nome: service_identity_map
    descricao: Mapa de namespaces, labels e portas conhecidas dos serviços.
  - nome: additional_confirmed_flows
    descricao: Portas confirmadas dos pods Sentinel ou outros fluxos necessários.
  - nome: platform_constraints
    descricao: Restrições conhecidas de versão do Kubernetes e CNI.
---

# Endurecer NetworkPolicy do Sentinel

## Objetivo
Produzir políticas Kubernetes de menor privilégio e revisar iterativamente os manifestos gerados, corrigindo defeitos verificáveis sem inventar fluxos.

## Casos de uso
Use para revisar um manifesto permissivo do Sentinel com requisitos, identidades de serviço e fluxos/portas confirmados disponíveis.

## Exemplo
Forneça o manifesto em `permissive_manifest`, os requisitos e mapa de identidades nos inputs correspondentes e registre restrições de plataforma conhecidas. A saída apresenta v1, revisão, v2 e verificação final, com cada versão em um bloco YAML completo e comentários imediatamente acima das regras de permissão.

## Limitações
O modelo não aplica nem valida os manifestos no cluster. A aplicação depende do suporte do CNI. Portas e fluxos não fornecidos permanecem questões abertas; valide em preprodução e confirme ordem e impacto da política default-deny.

## Prompt
Veja [`prompt.md`](prompt.md).
