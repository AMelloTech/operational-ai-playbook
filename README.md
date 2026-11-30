# Operational AI Playbook — Catálogo de prompts

Coleção de prompts em Markdown organizados por categoria/área de domínio. Cada prompt vive em sua própria pasta, contendo o arquivo `prompt.md` (texto puro, pronto para copiar e colar) e um `README.md` com metadados, variáveis e exemplos de uso.

Este repositório é a entrega do **Aegis Operational AI Playbook**, projeto da pós-graduação em AIOps e Inteligência Artificial com Engenharia Cloud: [pos.veronez.io/pos-aiops](https://pos.veronez.io/pos-aiops/). A partir do checkpoint 07, ele segue as convenções do template [`fabricioveronez/prompt-registry`](https://github.com/fabricioveronez/prompt-registry). O contexto do curso, o cenário Aegis e as regras de entrega estão em [`docs/course-context.md`](./docs/course-context.md); a migração está documentada em [`docs/checkpoint-07-migration.md`](./docs/checkpoint-07-migration.md).

Convenções de estrutura, nomenclatura e manutenção estão em [`CLAUDE.md`](./CLAUDE.md).

## Como usar

1. Navegar até a categoria de interesse.
2. Abrir o `README.md` do prompt para entender objetivo, variáveis esperadas e limitações.
3. Copiar o conteúdo do `prompt.md` e substituir os placeholders `{{nome_variavel}}` pelos valores desejados.

## Adicionando um prompt

Use o slash command [`/catalogar`](./.claude/commands/catalogar.md) passando o texto do prompt como argumento. Ele analisa, propõe organização (categoria, slug, frontmatter) e, após sua aprovação, escreve os arquivos e atualiza os índices — sem commitar. Convenções completas em [`CLAUDE.md`](./CLAUDE.md).

## Categorias

### [Desenvolvimento](./desenvolvimento/)

Escrita, revisão e refatoração de código, design de APIs e arquitetura, debugging, testes e documentação técnica.

_Nenhum prompt cadastrado ainda._

### [DevOps](./devops/)

Pipelines de CI/CD, containers, orquestração, infraestrutura como código, observabilidade, SRE e segurança operacional.

- [triar-saude-pods-kubernetes](./devops/triar-saude-pods-kubernetes/) — Analisa snapshot, eventos e logs de pods de um namespace Kubernetes e gera uma triagem com achados, causa provável, confiança, próximas ações e lacunas de evidência.
- [gerar-nota-triagem-alerta](./devops/gerar-nota-triagem-alerta/) — Converte um alerta bruto em uma nota de triagem padronizada de cinco linhas (ALERTA, IMPACTO, HIPÓTESE INICIAL, AÇÃO IMEDIATA, ESCALAR PARA) sem inventar fatos.
- [analisar-causa-raiz-degradacao-cerebro](./devops/analisar-causa-raiz-degradacao-cerebro/) — Correlaciona configuração, métricas e logs de um cluster Elasticsearch para produzir análise de causa raiz com linha do tempo, cadeia causal, impacto, ações seguras, incertezas e necessidades de sanitização.
- [decidir-estrategia-backpressure-relay](./devops/decidir-estrategia-backpressure-relay/) — Compara estratégias de backpressure para o barramento de eventos Relay com análise quantitativa de capacidade e recomenda uma abordagem sem perda de telemetria, com premissas e questões em aberto explícitas.
- [planejar-migracao-forge-batch-para-eventos](./devops/planejar-migracao-forge-batch-para-eventos/) — Cadeia de três prompts (diagnóstico → estratégia → plano de execução reversível) para migrar o pipeline Forge de batch horário para consumo contínuo de eventos do Relay, sem cutover big-bang.
- [endurecer-networkpolicy-sentinel](./devops/endurecer-networkpolicy-sentinel/) — Gera NetworkPolicy Kubernetes de menor privilégio para o Sentinel, com default deny no namespace e verificação iterativa v1 → v2 (v3 se necessário), sem inventar portas, labels ou comportamento de CNI.

### [Produtividade](./produtividade/)

Organização pessoal, gestão de tempo e tarefas, rotina, hábitos, foco e decisões sobre fluxo de trabalho individual.

_Nenhum prompt cadastrado ainda._

### [Finanças](./financas/)

Orçamento, investimentos, planejamento financeiro, impostos e apoio a decisões financeiras.

_Nenhum prompt cadastrado ainda._

### [Criação de Conteúdo](./criacao-conteudo/)

Roteiros, artigos, posts para redes sociais, material didático e copy de divulgação.

_Nenhum prompt cadastrado ainda._

<!--
Ao adicionar um prompt, substituir "Nenhum prompt cadastrado ainda" pela lista:

- [nome-do-prompt](./<slug-da-categoria>/<slug-do-prompt>/) — o que o prompt faz, em uma linha.
-->

## Áreas fora das categorias

Além das pastas de categoria, a raiz tem duas áreas que **não** são categorias de prompts:

- [`executions/`](./executions/) — registros de execução dos checkpoints 01–06 (modelo, provedor, esforço, entradas e saída real), separados do prompt reutilizável. Ver [`executions/README.md`](./executions/README.md).
- [`docs/`](./docs/) — contexto do curso e do cenário Aegis, e a nota de migração do checkpoint 07.

## Índice de checkpoints

| Checkpoint | Prompt no catálogo | Framework | Execução registrada |
| --- | --- | --- | --- |
| 01 | [triar-saude-pods-kubernetes](./devops/triar-saude-pods-kubernetes/) | R-I-S-E | [3 exemplos](./executions/checkpoint-01/) — GPT-6 Luna, low |
| 02 | [gerar-nota-triagem-alerta](./devops/gerar-nota-triagem-alerta/) | C-A-R-E | [3 exemplos](./executions/checkpoint-02/) — GPT-6 Luna, low |
| 03 | [analisar-causa-raiz-degradacao-cerebro](./devops/analisar-causa-raiz-degradacao-cerebro/) | R-I-S-E | [Claude Sonnet 5.5, Medium](./executions/checkpoint-03/claude-sonnet-5-5-medium.md) |
| 04 | [decidir-estrategia-backpressure-relay](./devops/decidir-estrategia-backpressure-relay/) | T-A-G | [Claude Sonnet 5.5, Medium](./executions/checkpoint-04/claude-sonnet-5-5-medium.md) (placeholders não preenchidos; saída colada com truncamentos) |
| 05 | [planejar-migracao-forge-batch-para-eventos](./devops/planejar-migracao-forge-batch-para-eventos/) | B-A-B (cadeia de 3 links) | [Cadeia completa](./executions/checkpoint-05/chain-execution.md) — GPT-6 Luna, Medium |
| 06 | [endurecer-networkpolicy-sentinel](./devops/endurecer-networkpolicy-sentinel/) | R-I-S-E + verificação iterativa | [v1 → v2](./executions/checkpoint-06/gpt-6-luna-medium-iterations.md) — GPT-6 Luna, Medium |
| 07 | Estrutura do catálogo (este repositório) | — | [Nota de migração](./docs/checkpoint-07-migration.md) |

## Contribuindo

Antes de adicionar ou alterar um prompt, revisar [`CLAUDE.md`](./CLAUDE.md) — a seção **Manutenção da documentação** lista todos os arquivos que precisam ser atualizados junto com a mudança (este índice incluso).

## Entrega

O link deste repositório público no GitHub é a entrega final do curso.
