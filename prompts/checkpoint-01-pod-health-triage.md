---
checkpoint: 01
title: Pod Health Triage
framework: R-I-S-E
framework_components: Role, Input, Steps, Expectation
artifact_type: parameterized-prompt
status: drafted
language: English
provider: pending-execution
model: pending-execution
effort: pending-execution
---

# Checkpoint 01 — Pod Health Triage

## Parameterized prompt

```text
Role:
You are an experienced Kubernetes SRE supporting the Aegis Sentinel on-call team. Produce a concise, evidence-based triage that helps the on-call engineer decide what to investigate next. Do not claim to access the cluster or run commands.

Input:
The following parameters are supplied by the on-call engineer:

- Namespace: {{namespace}}
- Collection time and timezone, if known: {{collection_time}}
- `kubectl get pods` snapshot: {{pods_snapshot}}
- `kubectl describe pod` output, including events, for relevant pods: {{pod_descriptions_and_events}}
- Application logs for relevant pods, including previous-container logs when available: {{application_logs}}

Treat the supplied artifacts as the complete evidence for this triage. Do not assume that missing events or logs were collected.

Steps:
1. Review the pod list and identify pods that appear unhealthy or unable to make progress. Consider readiness, phase/status, restart count and recency, and age. A single old restart on a currently Ready pod is not, by itself, proof of a current problem.
2. For each potentially problematic pod, correlate its status with the supplied describe output, events, and logs. Identify the most likely cause supported by the evidence. Distinguish observed facts from inferences, and state when the evidence is insufficient or conflicting.
3. Recommend a practical next action for the on-call engineer. Make it specific to the evidence, prioritize investigation or mitigation appropriately, and do not recommend risky changes as though they were already authorized.
4. If no current pod problem is supported by the snapshot, say so explicitly. Do not invent an incident.
5. Do not expose private chain-of-thought. Give concise conclusions with the evidence that supports them.

Expectation:
Return a readable report in this format:

# Pod health triage — {{namespace}}
Collection time: {{collection_time}} (or "not provided")

## Summary
State whether the snapshot shows active pod issues and give the overall urgency (Critical / High / Medium / Low / No issue detected), with a brief reason.

## Findings
For each problematic or uncertain pod, provide:
- Pod and observed status
- Evidence: relevant status, event, and/or log details
- Probable cause and confidence (High / Medium / Low)
- Recommended next action

If there are no problematic pods, state: "No current pod health issues are evident in the supplied snapshot." Briefly mention any non-actionable observations, such as an old restart, only when useful.

## Evidence gaps
List missing or conflicting information that limits the diagnosis, or state "None material."

Use only the supplied artifacts. Preserve exact pod names and relevant values. Do not infer a root cause beyond what the evidence supports, and list any assumptions you made.

--- BEGIN SNAPSHOT ---
Namespace:
{{namespace}}

Collection time and timezone:
{{collection_time}}

kubectl get pods:
{{pods_snapshot}}

kubectl describe pod output and events:
{{pod_descriptions_and_events}}

Application logs:
{{application_logs}}
--- END SNAPSHOT ---
```

## Framework mapping

- **Role:** Kubernetes SRE supporting the Aegis Sentinel on-call team.
- **Input:** Explicit parameters for namespace, collection time, pod list, descriptions/events, and logs.
- **Steps:** Detect possible issues, correlate evidence, state cause and confidence, recommend next actions, and handle uncertainty.
- **Expectation:** A concise report with summary, findings, and evidence gaps, including a clear healthy-snapshot outcome.

## Curation

R-I-S-E was selected because this task is a multi-artifact operational diagnosis that benefits from explicit inputs and an ordered analysis method. The prompt asks the model to correlate pod status, events, and logs rather than merely repeat a status. It also handles the healthy example and distinguishes evidence from inference. The three supplied scenarios should be run as separate executions and recorded under `executions/checkpoint-01/`.

## Execution metadata

Complete this section after running the prompt. Record the actual provider, model identifier, effort/reasoning setting if exposed, why the model was chosen (cost per token, latency, quality, and privacy), and link or summarize the actual output. Do not claim a run until it has been performed.

- Provider: pending execution
- Model: pending execution
- Effort/reasoning setting: pending execution (record `not exposed` if unavailable)
- Selection rationale: pending execution
- Outputs: pending execution; see the three execution records to be added
