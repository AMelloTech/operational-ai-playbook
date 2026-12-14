---
nome: Triagem de saúde de pods
descricao: Analisa evidências fornecidas para identificar problemas atuais em pods Kubernetes e orientar a próxima investigação.
versao: 1.0.0
tags: [kubernetes, sre, triagem, observabilidade]
inputs:
  - nome: namespace
    descricao: Namespace Kubernetes dos pods analisados.
  - nome: collection_time
    descricao: Horário e fuso da coleta, ou indicação de que não foi informado.
  - nome: pods_snapshot
    descricao: Saída de kubectl get pods.
  - nome: pod_descriptions_and_events
    descricao: Saída de kubectl describe pod e eventos dos pods relevantes.
  - nome: application_logs
    descricao: Logs de aplicação dos pods relevantes, incluindo logs do container anterior quando disponíveis.
---

# Triagem de saúde de pods

## Objetivo

Analisar um snapshot e artefatos fornecidos para apontar problemas atuais de pods Kubernetes, evidências, causa provável e próxima ação para a pessoa de plantão.

## Quando usar

Use durante uma triagem inicial quando houver `kubectl get pods`, descrições/eventos e logs disponíveis. Cole os dados nos campos correspondentes do prompt. O prompt não acessa o cluster nem executa comandos.

## Exemplo de uso

Preencha `{{namespace}}` com `sentinel-prod`, `{{collection_time}}` com `2026-12-04 14:30 BRT` e os demais campos com as saídas coletadas. O resultado esperado é um relatório com resumo e urgência, achados por pod, evidências, confiança, próxima ação e lacunas de evidência. Se o snapshot estiver saudável, deve dizer explicitamente que não há problema atual evidente.

## Limitações

- A análise depende apenas dos dados colados; eventos ou logs ausentes não podem ser tratados como se tivessem sido coletados.
- Um reinício antigo em pod atualmente Ready não prova, sozinho, um problema atual.
- Causa raiz e confiança podem permanecer inconclusivas quando os artefatos são insuficientes ou conflitantes.
- Antes de usar com dados reais em um modelo externo, avalie e sanitize nomes de clientes, hosts e identificadores sensíveis.

## Prompt

Veja [`prompt.md`](prompt.md) para o texto reutilizável.
