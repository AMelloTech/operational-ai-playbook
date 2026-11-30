# Checkpoint 07 — Migração para o padrão prompt-registry

Este documento registra como o Aegis Operational AI Playbook foi transformado em catálogo de prompts seguindo o template [`fabricioveronez/prompt-registry`](https://github.com/fabricioveronez/prompt-registry) (inspecionado no commit `e32d679`, incluindo `CLAUDE.md`, `README.md`, `.claude/commands/catalogar.md` e os READMEs das cinco categorias). Onde o resumo do enunciado e o template divergem, prevalece o template.

## Mapeamento de convenções

| Convenção do template | Como foi aplicada aqui |
| --- | --- |
| Categoria = pasta de raiz em kebab-case, sem aninhamento | Os seis prompts estão em `devops/`, cujo escopo (Kubernetes, observabilidade, SRE/incidentes, segurança operacional) cobre todos eles. As outras quatro categorias do template (`desenvolvimento/`, `produtividade/`, `financas/`, `criacao-conteudo/`) foram importadas vazias, porque o `/catalogar` lê os cinco READMEs e a ordem fixa do índice raiz. |
| Pasta do prompt nomeada pelo resultado, não pela técnica | Slugs em pt-BR com verbo de resultado (`triar-…`, `gerar-…`, `analisar-…`, `decidir-…`, `planejar-…`, `endurecer-…`); nenhum slug cita R-I-S-E, C-A-R-E, T-A-G ou B-A-B. |
| `prompt.md` = frontmatter + texto do prompt, sem explicações | Corpo extraído byte a byte dos blocos ```` ```text ```` dos arquivos originais. Framework mapping, curadoria e metadados de execução saíram do arquivo e foram para o `README.md`. |
| `README.md` = mesmo frontmatter + objetivo, quando usar, exemplo, limitações | Seções padrão preenchidas a partir dos arquivos originais e dos registros reais de execução (exemplos são trechos literais das saídas). Seções extras após as padrão: `Framework e curadoria`, `Execuções registradas`, `Idioma`. |
| Frontmatter `nome`, `descricao`, `versao`, `tags`, `inputs` | Idêntico nos dois arquivos de cada prompt. `versao: 1.0.0` em todos. Tags em pt-BR (4–5). `inputs` lista cada `{{placeholder}}` do corpo, verificado por script (sem faltas nem sobras). |
| Placeholders `{{nome_variavel}}` | Os originais já usavam `{{snake_case}}`; os nomes foram mantidos para não alterar o texto executado. |
| `descricao` em uma linha, usada nos índices | Os índices de `devops/README.md` e do `README.md` raiz usam o formato `- [slug](caminho) — descricao.` do `/catalogar`. |
| Manutenção: `CLAUDE.md`, README raiz, README da categoria, README do prompt | Os quatro foram atualizados. O `CLAUDE.md` foi adaptado para descrever as áreas `executions/` e `docs/`, a exceção de idioma e a convenção para cadeias. |
| Semantic commit com escopo de categoria | Commit `feat(devops): …`. |

## Mapeamento de arquivos

| Antes (checkpoint 06) | Depois (checkpoint 07) |
| --- | --- |
| `prompts/checkpoint-01-pod-health-triage.md` | `devops/triar-saude-pods-kubernetes/{prompt.md,README.md}` |
| `prompts/checkpoint-02-triage-note.md` | `devops/gerar-nota-triagem-alerta/{prompt.md,README.md}` |
| `prompts/checkpoint-03-cerebro-root-cause.md` | `devops/analisar-causa-raiz-degradacao-cerebro/{prompt.md,README.md}` |
| `prompts/checkpoint-04-relay-backpressure-decision.md` | `devops/decidir-estrategia-backpressure-relay/{prompt.md,README.md}` |
| `prompts/checkpoint-05-forge-migration-chain.md` | `devops/planejar-migracao-forge-batch-para-eventos/{prompt.md,README.md}` |
| `prompts/checkpoint-06-sentinel-networkpolicy-hardening.md` | `devops/endurecer-networkpolicy-sentinel/{prompt.md,README.md}` |
| `README.md` (contexto do curso, cenário, regras) | `docs/course-context.md` (conteúdo preservado; seções "Repository organization" e "Checkpoint index" atualizadas) |
| `templates/prompt-checkpoint.md` | `executions/_template.md` (agora modelo de registro de execução) |
| `executions/checkpoint-0N/*.md` | Mesmo caminho; acrescentados apenas `prompt` e `prompt_version` ao frontmatter |
| — | `README.md` (índice do catálogo), `CLAUDE.md`, `.claude/commands/catalogar.md`, `.gitignore`, READMEs de categoria, `executions/README.md`, este documento |

Os arquivos de prompt foram movidos com `git mv`, então `git log --follow devops/<slug>/prompt.md` mostra o histórico dos checkpoints. As versões originais completas, com curadoria em inglês, continuam no histórico do Git (commit `82b7e3f` e anteriores).

## Decisões

- **Execuções fora das pastas de prompt.** O template não prevê registros de execução, e as regras do curso os exigem. Eles continuam em `executions/` na raiz, com índice próprio, e cada README de prompt aponta para eles. `executions/` e `docs/` estão documentadas no `CLAUDE.md` como áreas que não são categorias.
- **Texto dos prompts preservado.** O `/catalogar` trata a integridade do texto como inviolável, e os registros de execução dos checkpoints 01–06 foram gerados com esse texto exato. Por isso a versão `1.0.0` corresponde byte a byte ao texto executado, e nenhum "ajuste" foi feito durante a migração.
- **Cadeia B-A-B em uma pasta.** O checkpoint 05 é um único resultado (plano de migração) produzido em três elos. Ficou em uma pasta, com os três elos sob cabeçalhos `## Link N — …` e `inputs` cobrindo os três placeholders, incluindo os que recebem saídas anteriores. O README explica a ordem de execução.
- **Metadados de modelo fora do frontmatter do prompt.** O template restringe o frontmatter a cinco campos. Provedor, modelo e esforço ficam no frontmatter dos registros de execução e na tabela `Execuções registradas` de cada README, copiados dos registros reais: o que não foi exposto continua marcado como não exposto.
- **Prompt preenchido do checkpoint 03 continua excluído.** Ele não foi recuperado do histórico nem republicado; o README só descreve as entradas em termos gerais.
- **Status desatualizados corrigidos.** Os arquivos originais dos checkpoints 03 e 04 ainda diziam "ready for manual execution" e "pending manual Claude run", embora as execuções tivessem sido registradas depois. Os READMEs agora apontam para os registros existentes.

## Conflitos de convenção não resolvidos

1. **Idioma.** O template define pt-BR por padrão; os corpos dos seis prompts estão em inglês. Mantidos assim para preservar a correspondência com as execuções, com o motivo registrado na seção `Idioma` de cada README e no `CLAUDE.md`. O conteúdo preservado (`docs/course-context.md`, `executions/`) também continua em inglês. Traduzir exigiria uma nova versão e nova execução.
2. **Parametrização incompleta em três prompts.** `decidir-estrategia-backpressure-relay` traz valores do cenário no corpo (SLA de 60 s, tolerância de 15 min, 320k/180k msgs/s, 25 min, estratégias nomeadas). `planejar-migracao-forge-batch-para-eventos` e `endurecer-networkpolicy-sentinel` citam consumidores e serviços Aegis específicos. Isso entra em conflito com "prompts reutilizáveis e parametrizados" das regras do curso, e está registrado em `Limitações conhecidas`. Candidatos a `2.0.0` (mudança no contrato de `inputs`) com nova execução.
3. **Execução do checkpoint 04 com placeholders vazios.** O registro mostra que o modelo recebeu o prompt sem preencher os quatro parâmetros. A execução foi mantida como está e não foi refeita.
4. **Seções extras no README do prompt.** O template lista quatro seções; foram acrescentadas três exigidas pelo curso, depois das quatro padrão. O `/catalogar` não gera essas seções, então prompts novos criados com ele precisam completá-las à mão.
5. **Placeholders duplicados ou citados como referência.** `triar-saude-pods-kubernetes` repete os cinco placeholders (seção `Input` e bloco de snapshot). No elo 1 da cadeia do Forge, `{{current_state_assessment}}` aparece citado na seção `Bridge` sem precisar ser preenchido ali. Os dois casos estão documentados nos READMEs.
6. **Categorias vazias.** Quatro categorias do template não têm prompts nesta entrega. Foram mantidas para compatibilidade com o `/catalogar` e com a ordem fixa do índice raiz.

## Verificação feita

- Para cada prompt: o frontmatter é idêntico em `prompt.md` e `README.md`, e o conjunto de `{{placeholders}}` do corpo é igual ao de `inputs`.
- O corpo de cada `prompt.md` é igual ao conteúdo dos blocos ```` ```text ```` do arquivo original no commit `82b7e3f`.
- O frontmatter de todos os `prompt.md`/`README.md` e dos registros de execução é YAML válido (validado com parser); os prompts têm exatamente os cinco campos obrigatórios.
- Todos os links Markdown relativos do repositório apontam para arquivos existentes (exceto o exemplo dentro do comentário HTML herdado do template no `README.md` raiz).
