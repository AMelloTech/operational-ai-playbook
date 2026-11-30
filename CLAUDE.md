# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Propósito do repositório

Catálogo de prompts em Markdown organizados por categoria / área de domínio. Não há código executável, build, testes ou pipeline — é um repositório documental cuja qualidade é medida pela clareza dos prompts e pela consistência da estrutura.

Compõe o material dos projetos da pós-graduação em AIOps e Inteligência Artificial com Engenharia Cloud ([pos.veronez.io/pos-aiops](https://pos.veronez.io/pos-aiops/)) — decisões de escopo e convenções devem considerar esse uso didático.

Esta instância é o **Aegis Operational AI Playbook**: a entrega do curso, estruturada a partir do checkpoint 07 sobre o template [`fabricioveronez/prompt-registry`](https://github.com/fabricioveronez/prompt-registry). O cenário Aegis e as regras de entrega do curso estão em [`docs/course-context.md`](./docs/course-context.md); as decisões de migração e os conflitos de convenção conhecidos estão em [`docs/checkpoint-07-migration.md`](./docs/checkpoint-07-migration.md).

## Estrutura obrigatória

```
<categoria>/
  <nome-do-prompt>/
    prompt.md    # o prompt em si (conteúdo que será copiado/usado)
    README.md    # metadados e documentação do prompt
```

Regras:
- **Categoria** = pasta na raiz (ex.: `engenharia-software/`, `escrita/`, `analise-dados/`). Uma categoria por área de domínio; não aninhar categorias.
- **Prompt** = subpasta dentro de uma categoria, nomeada em `kebab-case` descrevendo o objetivo do prompt.
- **`prompt.md`** contém o frontmatter YAML de metadados (ver seção "Frontmatter padrão") seguido do texto do prompt, preservado integralmente. Nenhuma explicação sobre o prompt entra nesse arquivo — apenas metadados estruturados + o texto que será usado.
- **`README.md`** começa com o **mesmo frontmatter** do `prompt.md` e, abaixo, traz a documentação humana do prompt: objetivo, quando usar, exemplo de uso/saída, limitações conhecidas.

A separação `prompt.md` × `README.md` continua intencional — `prompt.md` carrega o texto + metadados consumíveis por ferramentas; `README.md` adiciona a camada humana (objetivo, quando usar, exemplo, limitações) acima do mesmo frontmatter.

Nos prompts migrados dos checkpoints, o `README.md` também traz, após as quatro seções padrão, as seções `Framework e curadoria`, `Execuções registradas` e `Idioma`, exigidas pelas regras de entrega do curso.

### Áreas da raiz que não são categorias

- **`executions/`** — registros de execução (uma pasta por checkpoint, um arquivo por execução) com modelo, provedor, esforço, entradas e saída real. Ficam fora das pastas de prompt para que o prompt reutilizável não se confunda com uma execução específica. Nunca inventar metadados de execução; usar o modelo de [`executions/_template.md`](./executions/_template.md).
- **`docs/`** — contexto do curso/cenário e notas de checkpoints de infraestrutura (07–10).

Essas pastas não entram no índice de categorias do `README.md` raiz nem são consideradas pelo `/catalogar`.

## Ao adicionar um novo prompt

Use o slash command [`/catalogar`](./.claude/commands/catalogar.md) sempre que possível — ele cuida da análise, classificação de categoria, geração do frontmatter e atualização dos 4 arquivos de documentação sob aprovação humana, sem fazer commit. Caso opte por fazer manualmente, siga as regras abaixo:

1. Escolher a categoria existente que melhor se encaixa antes de criar uma nova.
2. Se criar categoria nova, adicionar um `README.md` na raiz da categoria explicando o escopo dela.
3. Nomear a pasta do prompt descrevendo o *resultado*, não a técnica (ex.: `revisar-pr` é melhor que `prompt-chain-of-thought`).
4. Manter o **texto do prompt** autocontido — não referenciar o `README.md` nem outros arquivos do repo, pois o prompt será extraído do contexto. Essa regra se aplica ao corpo do prompt; o frontmatter é parte da estrutura e não viola a autocontenção.

## Convenções de conteúdo

- Prompts e documentação em **português (pt-BR)** por padrão, salvo quando o prompt for especificamente voltado a tooling/modelos que exijam inglês — nesse caso, registrar o motivo no `README.md`.
- Placeholders no corpo do `prompt.md` usar o formato `{{nome_variavel}}` e aparecer listados no campo `inputs` do frontmatter (mesma lista em `prompt.md` e `README.md`).
- **Exceção de idioma registrada:** os seis prompts `devops/` migrados dos checkpoints 01–06 têm o corpo em inglês, preservado integralmente da versão executada, para que os registros em `executions/` correspondam exatamente à versão `1.0.0`. O motivo está na seção `Idioma` de cada `README.md`. Traduzir o corpo é uma mudança de versão e exige nova execução registrada.
- **Prompts em cadeia:** uma cadeia (ex.: `planejar-migracao-forge-batch-para-eventos`) vive em uma única pasta; cada elo fica sob um cabeçalho `## Link N — ...` no `prompt.md`, e `inputs` lista os placeholders de todos os elos, incluindo os que recebem a saída de um elo anterior.

## Frontmatter padrão

Todo prompt tem um bloco de frontmatter YAML no topo de `prompt.md` **e** de `README.md`, idêntico nos dois arquivos. Campos obrigatórios:

```yaml
---
nome: Nome humano do prompt
descricao: Uma linha descrevendo o objetivo do prompt
versao: 1.0.0
tags: [tag1, tag2]
inputs:
  - nome: variavel_um
    descricao: O que essa variável representa
  - nome: variavel_dois
    descricao: O que essa variável representa
---
```

Regras:

- **`nome`**: título humano curto, em pt-BR, capitalizado. Não é o slug da pasta.
- **`descricao`**: uma única linha descrevendo o objetivo; é o texto que aparece no índice das categorias e no índice raiz.
- **`versao`**: semver `MAJOR.MINOR.PATCH`. Versão inicial de todo prompt é `1.0.0`. Incrementar manualmente ao evoluir.
- **`tags`**: 2 a 5 termos livres em pt-BR. Formato inline `[a, b, c]` até 5 tags; lista expandida (uma por linha) quando tiver 6+.
- **`inputs`**: lista com um item por placeholder `{{...}}` presente no corpo do prompt. Cada item tem `nome` (sem `{{}}`) e `descricao` (o que a variável representa). Se o prompt não tiver placeholders, usar `inputs: []`.

**Duplicação consciente**: o frontmatter é idêntico em `prompt.md` e `README.md`. Edições manuais precisam ser replicadas nos dois arquivos — prefira usar `/catalogar` para evitar divergência.

## Manutenção da documentação

Sempre que um prompt ou uma categoria for **incluído ou alterado**, revisar e atualizar:

1. **`CLAUDE.md`** — verificar se as regras, estrutura ou convenções aqui descritas continuam refletindo o estado real do repositório; ajustar seções desatualizadas.
2. **`README.md` da raiz** — índice geral do catálogo; atualizar a listagem de categorias e/ou prompts quando algo for adicionado, renomeado ou removido.
3. **`README.md` da categoria** — garantir que o escopo descrito ainda contempla os prompts existentes; atualizar quando um prompt novo ampliar ou redefinir o escopo.
4. **`README.md` do prompt** — manter objetivo, exemplo de uso e limitações alinhados ao conteúdo atual de `prompt.md`; garantir que o frontmatter esteja idêntico ao do `prompt.md`.
5. **`executions/README.md` e índice de checkpoints** — ao registrar uma execução ou mudar a versão de um prompt, atualizar o índice de execuções, o campo `prompt_version` do registro e a tabela "Índice de checkpoints" do `README.md` raiz. Uma execução registrada vale para a versão indicada; ao incrementar `versao`, as execuções antigas continuam apontando para a versão anterior.

A revisão da documentação faz parte da mesma entrega que a mudança do prompt — não deve ficar para depois.

## Git

- Semantic commit, mensagem de uma linha.
- Escopo do commit costuma ser a categoria (ex.: `feat(escrita): adiciona prompt de revisão de email`).
