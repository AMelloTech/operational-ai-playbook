---
nome: Gerar nota de triagem
descricao: Converte um alerta operacional bruto em uma nota curta e padronizada para handoff.
versao: 1.0.0
tags: [triagem, incidentes, sre, alertas]
inputs:
  - nome: alerta_cru
    descricao: Texto integral do alerta que será transformado na nota.
---

# Gerar nota de triagem

## Objetivo
Converter um alerta operacional em nota de handoff consistente, separando fatos de hipóteses cautelosas. Quando não houver destinatário informado, sugere `@on-call` explicitamente como placeholder a confirmar.

## Casos de uso
Use quando a equipe de plantão precisar registrar um alerta do Sentinel, Relay, Forge ou Cerebro em formato conciso. Cole o alerta completo no parâmetro `alerta_cru`.

## Exemplo
Entrada: `{{alerta_cru}}` recebe o texto do alerta. A saída contém exatamente cinco linhas: ALERTA, IMPACTO, HIPÓTESE INICIAL, AÇÃO IMEDIATA e ESCALAR PARA.

## Limitações
O modelo não valida o alerta em sistemas externos. `@on-call` é apenas uma sugestão genérica, não um contato verificado; confirme o responsável antes de usar. Remova ou minimize identificadores sensíveis em uso real externo. As notas de referência no prompt são apenas exemplos de formato, não fatos do alerta atual.

## Prompt
Veja [`prompt.md`](prompt.md).
