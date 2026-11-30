---
nome: Triar Saúde de Pods Kubernetes
descricao: Analisa snapshot, eventos e logs de pods de um namespace Kubernetes e gera uma triagem com achados, causa provável, confiança, próximas ações e lacunas de evidência
versao: 1.0.0
tags: [kubernetes, triagem, on-call, sre, diagnostico]
inputs:
  - nome: namespace
    descricao: Namespace Kubernetes analisado (por exemplo, sentinel-prod).
  - nome: collection_time
    descricao: Horário e fuso da coleta dos artefatos, se conhecidos; pode ser "não informado".
  - nome: pods_snapshot
    descricao: Saída de `kubectl get pods` do namespace no momento da coleta.
  - nome: pod_descriptions_and_events
    descricao: Saída de `kubectl describe pod`, incluindo eventos, dos pods relevantes.
  - nome: application_logs
    descricao: Logs de aplicação dos pods relevantes, incluindo logs do container anterior quando disponíveis.
---

# Triar Saúde de Pods Kubernetes

## Objetivo

Gerar, a partir de artefatos coletados manualmente (`kubectl get pods`, `kubectl describe pod` com eventos e logs de aplicação), uma triagem concisa e baseada em evidências para o engenheiro de on-call decidir o que investigar a seguir. O relatório traz resumo com urgência, pods problemáticos com evidências, causa provável com nível de confiança, próxima ação recomendada e lacunas de evidência — inclusive um resultado explícito de "nenhum problema" quando o snapshot está saudável.

## Quando usar

- Ao receber um alerta de saúde de pods e precisar de uma primeira leitura correlacionando status, eventos e logs.
- Em handoffs de on-call, para padronizar como a triagem de um namespace é registrada.
- Para confirmar que um snapshot aparentemente ruidoso (por exemplo, um restart antigo) não indica problema atual.
- Quando o modelo **não** tem acesso ao cluster e todos os dados precisam ser colados no prompt.

## Exemplo de uso

Entrada (execução 03 do checkpoint 01): `namespace` = `sentinel-prod`; `collection_time` não informado; snapshot com todos os pods `1/1 Running` e um restart de três dias atrás em `sentinel-worker-5b8f9c8d-jq7rs`; sem `describe`/eventos; três linhas de log de `sentinel-api-7d9c8b6f4-2xk9p`.

Trecho da saída real (GPT-6 Luna, esforço low):

```text
## Summary
No current pod health issues are evident in the supplied snapshot. Urgency: **No issue detected**. All listed pods are `1/1` Ready and `Running`.

## Findings
No problematic pods identified. `sentinel-worker-5b8f9c8d-jq7rs` has one restart recorded from three days ago, but it is currently `1/1 Running`; this old restart alone does not indicate a current issue. ...
```

Saídas completas: [CrashLoopBackOff/OOMKilled](../../executions/checkpoint-01/example-01-crashloop.md), [ImagePullBackOff e Pending](../../executions/checkpoint-01/example-02-unscheduled-pods.md), [snapshot saudável](../../executions/checkpoint-01/example-03-healthy.md).

## Limitações conhecidas

- O diagnóstico se limita aos artefatos colados; o prompt proíbe alegar acesso ao cluster ou execução de comandos. Sem `describe`/eventos ou logs, a causa provável fica restrita e aparece em "Evidence gaps".
- Os placeholders aparecem duas vezes no corpo (na seção `Input` e no bloco `BEGIN/END SNAPSHOT`); preencha os dois com os mesmos valores.
- Validado apenas com GPT-6 Luna (esforço low) em três cenários fictícios; não há registro de execução com outro provedor.
- Recomenda próximas ações, mas não autoriza mudanças: ações de mitigação arriscadas precisam de aprovação humana.
- Dados reais (hostnames, identificadores de tenant, dados de clientes) devem ser sanitizados antes de envio a um modelo externo.

## Framework e curadoria

- **Checkpoint de origem:** 01 · **Framework:** R-I-S-E (Role, Input, Steps, Expectation).
- **Role:** SRE Kubernetes experiente apoiando o on-call do Sentinel. **Input:** parâmetros explícitos para namespace, horário de coleta, lista de pods, describe/eventos e logs. **Steps:** detectar problemas, correlacionar evidências, indicar causa e confiança, recomendar próximas ações e tratar incerteza. **Expectation:** relatório com resumo, achados e lacunas, incluindo o resultado de snapshot saudável.
- R-I-S-E foi escolhido por ser um diagnóstico operacional com múltiplos artefatos, que se beneficia de entradas explícitas e de um método de análise ordenado. A curadoria fez o prompt correlacionar status, eventos e logs (em vez de repetir o status), tratar o exemplo saudável e separar evidência de inferência.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| Exemplo 01 — CrashLoopBackOff com OOMKilled | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-01-crashloop.md](../../executions/checkpoint-01/example-01-crashloop.md) |
| Exemplo 02 — ImagePullBackOff e Pending | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-02-unscheduled-pods.md](../../executions/checkpoint-01/example-02-unscheduled-pods.md) |
| Exemplo 03 — saudável com um restart antigo | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna (conforme identificado na sessão) | low | [example-03-healthy.md](../../executions/checkpoint-01/example-03-healthy.md) |

Preço por token e latência por execução não foram expostos pela interface; nenhum valor numérico de custo ou latência é declarado.

## Idioma

O corpo do `prompt.md` está em inglês, preservado integralmente da versão executada no checkpoint 01, para que os registros em `executions/` continuem correspondendo exatamente ao texto da versão `1.0.0`. Metadados e documentação seguem a convenção pt-BR do catálogo.
