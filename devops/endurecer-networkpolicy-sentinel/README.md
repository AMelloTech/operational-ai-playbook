---
nome: Endurecer NetworkPolicy do Sentinel
descricao: Gera NetworkPolicy Kubernetes de menor privilégio para o Sentinel, com default deny no namespace e verificação iterativa v1 → v2 (v3 se necessário), sem inventar portas, labels ou comportamento de CNI
versao: 1.0.0
tags: [kubernetes, networkpolicy, seguranca, hardening, menor-privilegio]
inputs:
  - nome: permissive_manifest
    descricao: Manifesto NetworkPolicy permissivo a ser corrigido.
  - nome: security_requirements
    descricao: Requisitos de política e regras de nível de namespace exigidos pela segurança.
  - nome: service_identity_map
    descricao: Mapa de identidade dos serviços (namespaces, labels e portas conhecidas).
  - nome: additional_confirmed_flows
    descricao: Portas de pods do Sentinel ou outros fluxos necessários já confirmados.
  - nome: platform_constraints
    descricao: Versão do Kubernetes e restrições do CNI, se conhecidas.
---

# Endurecer NetworkPolicy do Sentinel

## Objetivo

Corrigir um manifesto NetworkPolicy permissivo do Sentinel, produzindo uma política de menor privilégio e submetendo-a a revisão de segurança iterativa dentro do próprio prompt: **v1 → verificação → v2 → verificação**, com **v3 apenas se** a segunda verificação encontrar um defeito concreto corrigível a partir dos fatos fornecidos. O resultado inclui default deny em todo o namespace (ingress e egress), allows estreitos com seletores exatos de namespace/pod, DNS em UDP e TCP 53, comentários YAML justificando cada allow, perguntas de revisão de segurança, mapeamento defeito → correção e notas de aplicação.

## Quando usar

- Ao endurecer NetworkPolicies existentes que liberam tráfego demais.
- Quando é necessário um rascunho de política com revisão documentada, separando defeitos corrigíveis de questões em aberto.
- Antes de uma revisão humana de segurança, para chegar com manifesto, checklist e perguntas bloqueantes já levantadas.

## Exemplo de uso

Execução registrada (checkpoint 06). Trecho real da verificação da v2 (GPT-6 Luna, esforço Medium):

```text
- DNS uses both UDP and TCP port 53: **pass**.
- No wildcard allow rules; each allow rule has a comment: **pass**.
- Ingress ports and CNI enforcement remain open questions. No further correction can be made safely from supplied facts. Therefore **v2 is final given current inputs**; confirm ingress destination ports and CNI enforcement before production rollout.
```

A v1 tinha dois defeitos encontrados pela própria verificação (DNS sem TCP/53 e allows sem comentários), corrigidos na v2; portas de destino de ingress e enforcement do CNI ficaram como questões em aberto, sem v3. Registro completo: [gpt-6-luna-medium-iterations.md](../../executions/checkpoint-06/gpt-6-luna-medium-iterations.md).

## Limitações conhecidas

- **Nunca inventa portas, labels ou comportamento de CNI:** se as portas de destino do Sentinel não forem fornecidas, a política restringe por identidade de origem mas não por porta (na execução registrada, `ports` foi omitido para Relay e API gateway, liberando todas as portas apenas desses pods de origem). Confirme as portas antes de produção.
- NetworkPolicy só tem efeito se o plugin de rede a aplicar; o prompt trata enforcement do CNI como questão em aberto, não como fato.
- O texto do Step 1 é específico do cenário Sentinel (egress para Forge e Cerebro, DNS para pods específicos); para outro serviço seria necessária uma nova versão.
- O prompt não aplica nem valida o manifesto em cluster; as notas finais descrevem ordem de deploy e validação em pré-produção que precisam ser executadas por pessoas.
- Fluxos não informados (probes, monitoramento, service mesh, control plane) não são adicionados e podem ser bloqueados pelo default deny.
- Executado uma vez, com GPT-6 Luna.

## Framework e curadoria

- **Checkpoint de origem:** 06 · **Framework:** R-I-S-E (Role, Input, Steps, Expectation) com protocolo de verificação iterativa.
- **Role:** revisor de segurança de rede Kubernetes. **Input:** manifesto original, requisitos, mapa de serviços, portas/fluxos confirmados e restrições de plataforma. **Steps:** produzir v1, executar revisão definida, corrigir na v2 e produzir v3 só se restar defeito verificável. **Expectation:** manifestos versionados, achados da revisão, mapeamento de correções, questões em aberto e notas de aplicação/validação.
- R-I-S-E foi escolhido por ser uma revisão de segurança com entradas estruturadas e procedimento explícito; o ciclo de verificação/refinamento está embutido nos Steps, para que a primeira saída não seja tratada como final. Via meta-prompting, o prompt foi refinado em torno da semântica de seletores, escopo do default deny, comentários de fluxo, portas desconhecidas e correções versionadas.

## Execuções registradas

| Execução | Provedor | Modelo | Esforço | Registro |
| --- | --- | --- | --- | --- |
| v1 → verificação → v2 (final) | ChatGPT (provedor subjacente não exposto) | GPT-6 Luna | Medium (informado manualmente na execução) | [gpt-6-luna-medium-iterations.md](../../executions/checkpoint-06/gpt-6-luna-medium-iterations.md) |

Preço por token e latência não foram expostos.

## Idioma

O corpo do `prompt.md` está em inglês, preservado integralmente da versão executada no checkpoint 06; nomes de campos YAML e termos Kubernetes ficam em inglês por natureza.
