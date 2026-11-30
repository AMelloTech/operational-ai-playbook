---
checkpoint: 06
title: Sentinel NetworkPolicy Hardening and Iterative Verification
framework: R-I-S-E
framework_components: Role, Input, Steps, Expectation
artifact_type: parameterized-prompt-with-iteration-protocol
status: prepared-execution-pending-model-switch
language: English
provider: pending
model: pending
effort: pending
---

# Checkpoint 06 — Sentinel NetworkPolicy Hardening

## Parameterized prompt

```text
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
```

## Framework mapping

- **Role:** Kubernetes network security reviewer.
- **Input:** The original manifest, security requirements, service map, any confirmed ports/flows, and platform constraints.
- **Steps:** Produce v1, perform a defined security review, correct findings in v2, and produce v3 only if another verifiable defect remains.
- **Expectation:** Versioned manifests, review findings, correction mapping, open questions, and application/validation notes.

## Curation

R-I-S-E fits because this is a security review with structured inputs and an explicit procedure. The verification/refinement cycle is built into Steps, ensuring the first output is not treated as final. The prompt distinguishes namespace-wide default deny from the narrower Sentinel allow policy, prevents wildcard rules, and treats unspecified ports and CNI enforcement as open questions rather than invented facts.

The meta-prompting approach was to direct an AI to create a reusable security-hardening and self-review prompt, then refine it around selector semantics, default-deny scope, flow comments, unknown ports, and versioned corrections.

## Execution metadata

- Alternate callable model availability: No separate Claude or other provider inference endpoint is exposed in this session's tools. This prompt can be executed here after the user changes the active model; no run is being performed now.
- Current model: GPT-6 Luna (as identified in this session)
- Current effort: Medium (user-reported)
- Planned execution: pending user model switch
- Outputs/iterations: pending execution
