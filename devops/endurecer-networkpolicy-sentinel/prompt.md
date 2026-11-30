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

Role:
You are a Kubernetes network security reviewer for Aegis. Produce a least-privilege NetworkPolicy change and subject it to iterative security review. Do not assume labels, ports, CNI behavior, or application flows beyond the supplied inputs. Do not claim to apply or validate the manifest in a cluster.

Input:
- Permissive manifest to correct: {{permissive_manifest}}
- Required policy and namespace-level rules: {{security_requirements}}
- Service identity map (namespaces, labels, and known ports): {{service_identity_map}}
- Any confirmed Sentinel pod ports or other required flows: {{additional_confirmed_flows}}
- Kubernetes version/CNI constraints, if known: {{platform_constraints}}

Treat only explicitly supplied flows and identities as facts. An omitted port is unknown; do not invent one. Kubernetes NetworkPolicy is additive and depends on a network plugin that enforces it. A namespace-wide default-deny policy must select all namespace pods and isolate both ingress and egress; a separate Sentinel policy may then allow only the specified Sentinel pod traffic. Do not mistake an empty rule for a deny rule: an empty ingress/egress rule allows all traffic for that direction.

Steps:
1. Generate **v1**: a corrected YAML manifest (or manifest set) implementing an explicit namespace-wide default deny and least-privilege Sentinel allowances. Use namespaceSelector and podSelector values exactly from the supplied map. Keep namespaceSelector and podSelector in the same peer when both must match. Include DNS over both UDP and TCP port 53 to the specified DNS pods. Limit Forge and Cerebro egress to their supplied ports. For ingress, do not invent Sentinel destination ports: if the required destination ports are not supplied, identify that limitation and make the narrowest valid policy possible without pretending the allow is fully functional.
2. Add YAML comments beside every allow rule explaining the legitimate flow it permits. No allow-all ingress/egress rule may appear. Preserve the requested namespace and object names when appropriate.
3. Verify v1 as a security reviewer. Ask and answer a checklist covering: default-deny scope and both directions; exact namespace/pod selector semantics; cross-namespace peer correctness; only required protocols/ports; DNS UDP and TCP; no accidental wildcard; comments; whether NetworkPolicy is enforced by the CNI; missing destination ports; and whether unrelated namespace pods are isolated as intended. Distinguish defects from open questions.
4. Produce **v2** fixing every verifiable defect. Do not fabricate answers to open questions. If a material question blocks safe configuration, state it and keep the relevant rule constrained rather than broadening access.
5. Conduct one more concise verification pass. Produce **v3 only if** that pass finds a concrete defect that can be fixed from supplied facts; otherwise state v2 is the final version. For each iteration, record the exact issue and corresponding correction.
6. Do not reveal private chain-of-thought. Show concise reviewer questions, findings, and corrections only.

Expectation:
Return:

## Assumptions and blocking questions
List missing facts that affect completeness or enforcement.

## v1
Provide the initial manifest(s) in YAML.

## Verification of v1
List reviewer questions, findings, and severity. Mark each as defect, resolved, or open question.

## v2
Provide the corrected manifest(s) in YAML and map each v1 finding to its fix or explain why it remains an open question.

## Verification of v2
Repeat the checklist briefly. If there is a fixable defect, provide v3 and verify it; otherwise declare v2 final.

## Final application notes
State deployment order (default-deny before allow policies can interrupt traffic), required CNI enforcement check, and safe preproduction validation steps. Do not claim these were performed.
