# Execuções

Registros de execução dos prompts do catálogo. Esta pasta **não é uma categoria de prompts**: ela guarda as evidências exigidas pelas regras de entrega do curso (modelo usado, motivo da escolha e saída real com os valores de exemplo), separadas do prompt reutilizável.

## Por que fora das pastas de prompt

O template `prompt-registry` define que cada pasta de prompt contém apenas `prompt.md` e `README.md`. As regras do curso exigem ainda registrar cada execução real. Para não poluir a pasta do prompt nem confundir o prompt reutilizável com uma execução específica, os registros ficam aqui, em uma pasta por checkpoint, e cada `README.md` de prompt aponta para eles na seção `Execuções registradas`.

## Formato

- Uma pasta por checkpoint (`checkpoint-NN/`), um arquivo Markdown por execução.
- Frontmatter com `checkpoint`, `prompt` (caminho da pasta no catálogo), `prompt_version` (versão do prompt usada), `provider`, `model`, `effort` e `status`; campos extras (`example`, `scenario`, `execution`, `elapsed`) quando aplicável.
- Corpo com entradas usadas e a saída real. Metadados não expostos pela interface são marcados como tal; nada é estimado.
- Modelo para novos registros: [`_template.md`](./_template.md).

Os campos `prompt` e `prompt_version` foram acrescentados no checkpoint 07; o restante dos registros foi preservado sem alterações. O texto dos prompts na versão `1.0.0` é idêntico ao texto executado nos checkpoints 01–06.

## Índice

| Checkpoint | Prompt (versão) | Registro | Provedor / modelo / esforço | Observações |
| --- | --- | --- | --- | --- |
| 01 | [triar-saude-pods-kubernetes](../devops/triar-saude-pods-kubernetes/) (1.0.0) | [example-01-crashloop.md](./checkpoint-01/example-01-crashloop.md) | ChatGPT (provedor não exposto) / GPT-6 Luna / low | CrashLoopBackOff com OOMKilled |
| 01 | idem | [example-02-unscheduled-pods.md](./checkpoint-01/example-02-unscheduled-pods.md) | idem | ImagePullBackOff e Pending |
| 01 | idem | [example-03-healthy.md](./checkpoint-01/example-03-healthy.md) | idem | Snapshot saudável com um restart antigo |
| 02 | [gerar-nota-triagem-alerta](../devops/gerar-nota-triagem-alerta/) (1.0.0) | [example-01-autoscaler.md](./checkpoint-02/example-01-autoscaler.md) | ChatGPT (provedor não exposto) / GPT-6 Luna / low | — |
| 02 | idem | [example-02-relay-rejections.md](./checkpoint-02/example-02-relay-rejections.md) | idem | — |
| 02 | idem | [example-03-forge-lag.md](./checkpoint-02/example-03-forge-lag.md) | idem | — |
| 03 | [analisar-causa-raiz-degradacao-cerebro](../devops/analisar-causa-raiz-degradacao-cerebro/) (1.0.0) | [claude-sonnet-5-5-medium.md](./checkpoint-03/claude-sonnet-5-5-medium.md) | Anthropic / Claude Sonnet 5.5 / Medium | Manual no app Claude; 2m 17s relatados. O prompt preenchido foi removido intencionalmente da entrega. |
| 04 | [decidir-estrategia-backpressure-relay](../devops/decidir-estrategia-backpressure-relay/) (1.0.0) | [claude-sonnet-5-5-medium.md](./checkpoint-04/claude-sonnet-5-5-medium.md) | Anthropic / Claude Sonnet 5.5 / Medium | Manual no app Claude; 2m 10s relatados; placeholders não preenchidos; saída colada com truncamentos. |
| 05 | [planejar-migracao-forge-batch-para-eventos](../devops/planejar-migracao-forge-batch-para-eventos/) (1.0.0) | [chain-execution.md](./checkpoint-05/chain-execution.md) | ChatGPT (provedor não exposto) / GPT-6 Luna / Medium (informado manualmente) | Três links em sequência |
| 06 | [endurecer-networkpolicy-sentinel](../devops/endurecer-networkpolicy-sentinel/) (1.0.0) | [gpt-6-luna-medium-iterations.md](./checkpoint-06/gpt-6-luna-medium-iterations.md) | ChatGPT (provedor não exposto) / GPT-6 Luna / Medium (informado manualmente) | v1 → verificação → v2 final; sem v3 |
