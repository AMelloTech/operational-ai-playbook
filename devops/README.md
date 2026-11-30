# DevOps

Prompts voltados a **infraestrutura, automação e operação** de sistemas: pipelines de CI/CD, containers, orquestração, provisionamento, observabilidade, confiabilidade e segurança operacional.

## Escopo

Entram aqui prompts relacionados a:

- Pipelines de CI/CD (GitHub Actions, GitLab CI, Jenkins etc.).
- Containers e orquestração (Docker, Kubernetes, Helm).
- Infraestrutura como código (Terraform, Pulumi, Ansible).
- Provedores de nuvem (AWS, GCP, Azure) e seus recursos.
- Observabilidade (logs, métricas, tracing, alertas, dashboards).
- Confiabilidade, SRE, postmortems e análise de incidentes.
- Segurança operacional (hardening, secrets, políticas de acesso).

## Fora de escopo

- Escrita de código de aplicação → usar `desenvolvimento/`.
- Conteúdo educacional sobre DevOps (aulas, artigos, vídeos) → usar `criacao-conteudo/`.

## Prompts

- [triar-saude-pods-kubernetes](./triar-saude-pods-kubernetes/) — Analisa snapshot, eventos e logs de pods de um namespace Kubernetes e gera uma triagem com achados, causa provável, confiança, próximas ações e lacunas de evidência.
- [gerar-nota-triagem-alerta](./gerar-nota-triagem-alerta/) — Converte um alerta bruto em uma nota de triagem padronizada de cinco linhas (ALERTA, IMPACTO, HIPÓTESE INICIAL, AÇÃO IMEDIATA, ESCALAR PARA) sem inventar fatos.
- [analisar-causa-raiz-degradacao-cerebro](./analisar-causa-raiz-degradacao-cerebro/) — Correlaciona configuração, métricas e logs de um cluster Elasticsearch para produzir análise de causa raiz com linha do tempo, cadeia causal, impacto, ações seguras, incertezas e necessidades de sanitização.
- [decidir-estrategia-backpressure-relay](./decidir-estrategia-backpressure-relay/) — Compara estratégias de backpressure para o barramento de eventos Relay com análise quantitativa de capacidade e recomenda uma abordagem sem perda de telemetria, com premissas e questões em aberto explícitas.
- [planejar-migracao-forge-batch-para-eventos](./planejar-migracao-forge-batch-para-eventos/) — Cadeia de três prompts (diagnóstico → estratégia → plano de execução reversível) para migrar o pipeline Forge de batch horário para consumo contínuo de eventos do Relay, sem cutover big-bang.
- [endurecer-networkpolicy-sentinel](./endurecer-networkpolicy-sentinel/) — Gera NetworkPolicy Kubernetes de menor privilégio para o Sentinel, com default deny no namespace e verificação iterativa v1 → v2 (v3 se necessário), sem inventar portas, labels ou comportamento de CNI.

Os registros de execução destes prompts (checkpoints 01–06) ficam em [`executions/`](../executions/).
