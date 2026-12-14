# Checkpoint 08 — Validação preliminar dos testes

**Status:** configuração e asserts revisados; execução real com os dois provedores ainda pendente.

## Controle sem chamadas de API (14/12/2026)

Foi usado Promptfoo 0.128.0 em um ambiente de nuvem. Os três arquivos passaram em `promptfoo validate config`, antes e depois da revisão. A validação de esquema não detecta todos os problemas de um assert, por isso foram usados controles com o provider `echo` e as saídas históricas dos CP01, CP02 e CP06. O Echo devolve o texto de controle, não gera uma nova resposta de LLM. Os asserts de latência/custo foram excluídos **somente dos controles**, pois esses valores não representariam uma chamada real.

| Controle | Antes | Depois |
| --- | --- | --- |
| Nota de triagem (3 saídas CP02) | 0/3: alertas sem handle | 3/3 com a substituição sintética do campo ESCALAR PARA por `@on-call (sugestão; confirmar responsável)` |
| Triagem de pods (3 saídas CP01) | 0/3: regex inválida nos casos 1 e 3; maiúscula obrigatória em Insufficient no caso 2 | 3/3 |
| NetworkPolicy (CP06) | 0/1: o assert rejeitou os comentários corretamente colocados antes das regras | 1/1, verificando o último bloco YAML, mesmo com a versão anterior e revisão na saída |

O controle sintético da nota **não** altera o histórico do CP02, nem constitui uma execução do prompt revisado. O prompt do CP07 já marca o handle genérico como sugestão a confirmar, não como contato real fornecido pelo alerta.

Cinco controles negativos de NetworkPolicy foram rejeitados pelo novo assert conforme esperado: (1) ausência de comentário de fluxo, (2) portas dos serviços invertidas, (3) YAML malformado, (4) allow-all e (5) v1 válida seguida por versão final com porta incorreta. O assert interpreta o YAML final e verifica os fluxos na estrutura, em vez de aceitar palavras desconectadas em texto de revisão. O script usa a dependência js-yaml do Promptfoo 0.128.0.

## Curadoria e modelos

- Nos testes de pods, a comparação case-insensitive usa regex JavaScript com a flag `i`, e as alternativas de causa previstas no enunciado são aceitas. O caso saudável exige indicação explícita de estado saudável e não aceita achados individuais de pods Sentinel ou estados de falha.
- A saída de NetworkPolicy preserva o processo iterativo do CP06, agora com cada versão em um único bloco YAML e os comentários imediatamente acima das regras. O assert valida Ingress/Egress, Relay, Forge TCP/5432, Cerebro TCP/9200 e ausência de regras vazias. Não substitui a validação do Kubernetes/CNI em um cluster.
- Mantido `openai:gpt-4o-mini`, modelo do esqueleto do exercício. A [documentação de depreciações da OpenAI](https://developers.openai.com/api/docs/deprecations) informa desligamento em 14/01/2027; deve ser atualizado caso a execução ocorra depois dessa data.
- Substituído Claude Haiku 3.5, aposentado em 19/02/2026, por `anthropic:messages:claude-haiku-5-5`. A [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) informa US$0,10/MTok de entrada (até 100 mil tokens de entrada) e US$0,50/MTok de saída; o [Promptfoo](https://www.promptfoo.dev/docs/providers/anthropic/) suporta o identificador escolhido. Thinking desativado e limites de saída distintos por tipo de tarefa (512, 1.500 e 4.096 tokens) buscam reduzir latência e custo, mas não garantem sucesso.
- Todos os 7 casos continuam nos 3 configs, com 2 provedores (14 chamadas) e asserts de custo de US$0,01 e latência de 5.000 ms por chamada. Esses asserts detectam ultrapassagem após a execução; **não são limites de cobrança nem timeout**. A saída iterativa de NetworkPolicy pode superar a latência mesmo nos modelos pequenos; precisa ser medida e, se necessário, refinada sem remover requisitos.

## Próxima etapa: execução real

Confirmar créditos/saldo de cada fornecedor separadamente antes de usar suas chaves. Não guardar chaves no repositório. Os comandos a partir da raiz do repo, depois de configurar as credenciais com segurança, são:

```bash
npx --yes promptfoo@0.128.0 eval -c devops/nota-de-triagem/promptfooconfig.yaml --no-cache --no-share --max-concurrency 1
npx --yes promptfoo@0.128.0 eval -c devops/triagem-de-pods/promptfooconfig.yaml --no-cache --no-share --max-concurrency 1
npx --yes promptfoo@0.128.0 eval -c devops/networkpolicy-sentinel/promptfooconfig.yaml --no-cache --no-share --max-concurrency 1
```

Registrar as saídas reais (pass/fail, custo e latência por chamada) e atualizar a curadoria se houver falhas. Nenhuma chamada externa de LLM foi feita neste controle; não há resultados de modelos, custo ou latência reais a reportar.
