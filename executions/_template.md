---
checkpoint: NN
prompt: <categoria>/<slug-do-prompt>
prompt_version: <versao do prompt usada, ex.: 1.0.0>
example: <NN, se houver mais de uma execução>
scenario: <cenário curto>
provider: <provedor real, ou "not exposed">
model: <identificador do modelo exatamente como exibido>
effort: <configuração de esforço/raciocínio, ou "not exposed">
status: executed
---

# Checkpoint NN — <título da execução>

<!--
Modelo de registro de execução (substitui o antigo templates/prompt-checkpoint.md).
O prompt reutilizável, o mapeamento de framework e a curadoria vivem em
<categoria>/<slug>/prompt.md e README.md; este arquivo registra UMA execução real.
Nunca preencher metadados com suposições: o que não foi exposto fica "not exposed",
o que não foi executado não ganha registro.
-->

## Execution metadata

- Provider:
- Model identifier:
- Effort/reasoning setting (or `not exposed`):
- Model selection rationale (cost per token, latency, quality, privacy):
- Elapsed time / tokens (only if observed):

## Input parameters

<!-- Valores usados para cada placeholder do prompt (ou referência ao material do checkpoint). -->

## Actual output

<!-- Saída real do modelo. Indicar se é transcrição integral ou registro parcial/colado. -->
