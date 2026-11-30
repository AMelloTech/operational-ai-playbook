---
checkpoint: 03
title: Cerebro Degradation Root Cause Analysis
framework: R-I-S-E
framework_components: Role, Input, Steps, Expectation
artifact_type: parameterized-prompt
status: ready-for-manual-execution
language: English
provider: Anthropic
model: Claude Sonnet 5.5 (recommended; select the available equivalent in Claude)
effort: Medium (recommended)
---

# Checkpoint 03 — Cerebro Degradation Root Cause Analysis

## Parameterized prompt

```text
Role:
You are a senior SRE investigating a production degradation in Aegis's Cerebro search and indexing service. Write for the on-call engineer and incident lead. Base conclusions only on the supplied artifacts. You do not have cluster access and must not claim to run commands or inspect external systems.

Input:
The incident package contains three evidence sources. Keep their provenance distinct:

1. Elasticsearch cluster configuration: {{cluster_configuration}}
2. Time-series metrics for the incident window: {{metrics_snapshot}}
3. Native Elasticsearch node logs for the same window: {{elasticsearch_logs}}

Incident symptom reported by the on-call team: {{reported_symptoms}}

Treat the artifacts as the complete evidence provided for this analysis. They may have gaps. The timestamps are UTC unless explicitly stated otherwise.

Steps:
1. Establish the incident timeline by aligning configuration, metric changes, and log events. Preserve the timestamps and units that matter.
2. Separate observed facts from interpretation. Identify which evidence comes from configuration, metrics, and logs.
3. Trace the likely causal chain from initiating condition to resource or queue pressure and then to user-visible symptoms. Distinguish root cause, contributing factors, and downstream effects. Consider plausible alternatives and explain whether the supplied evidence supports or weakens them.
4. Reconcile apparently related values across sources (for example, configured JVM heap, heap utilization, cache hit rate, indexing throughput, reindex progress, thread-pool rejections, circuit-breaker events, search latency, and shard success). Do not treat correlation alone as proof of causation.
5. Assess the impact, including slow searches, partial results, and failed searches, and state its likely scope only as far as the artifacts support.
6. Recommend immediate, low-risk investigative or containment actions and longer-term corrective actions. Do not prescribe unvalidated configuration changes as certain fixes. Call out risks and validation needed before changes.
7. Identify evidence gaps that would materially increase confidence, such as cluster-wide shard/node data, reindex task history, workload changes, heap/GC time series, or deployment history. Do not request data that is irrelevant to the causal theory.
8. Treat the artifacts as fictional examples that model production-sensitive information. In a real incident, identify sensitive values to sanitize before sending them to an external model, while preserving useful relationships and units.
9. Do not reveal private chain-of-thought. Provide concise conclusions with supporting evidence and uncertainty.

Expectation:
Return a structured incident analysis with these sections:

# Cerebro degradation — root-cause analysis

## Executive summary
State the most likely root cause in one or two sentences, confidence (High / Medium / Low), and the observed user impact.

## Evidence and timeline
Use a table with columns: UTC time/window, source, observation, significance. Include the earliest useful precursor and the final observed symptoms. Clearly mark observations versus interpretations.

## Causal chain
Show a concise ordered chain from likely trigger through contributing mechanisms to user-visible effects. Label which links are directly evidenced and which are inferred.

## Root cause and contributing factors
Separate the most likely root cause from contributing factors and downstream symptoms. Mention credible alternatives and why the supplied evidence does or does not support them.

## Impact
Summarize what failed or degraded, including evidence for latency, partial results, rejected indexing writes, or failed searches. Avoid unsupported claims about tenant scope or data loss.

## Recommended actions
Separate immediate investigation/containment from longer-term corrective work. For each action, state its purpose and any validation or risk. Do not assume authorization for disruptive actions.

## Confidence and evidence gaps
State the confidence rationale and list the most useful missing evidence.

## Data handling
List fields that should be sanitized or minimized before sending equivalent production artifacts to an external model.

Do not output private chain-of-thought. Output only the structured analysis.
```

## Framework mapping

- **Role:** Senior SRE supporting incident response for Cerebro.
- **Input:** Explicit parameters for config, metrics, logs, and the reported symptoms, with provenance preserved.
- **Steps:** Align timeline, distinguish facts from inferences, trace causal mechanisms, test alternatives, assess impact, and recommend actions with validation.
- **Expectation:** A structured root-cause analysis with timeline, causal chain, confidence, actions, evidence gaps, and data-handling notes.

## Curation

R-I-S-E fits this multi-source diagnostic task: the model receives three heterogeneous artifacts and needs an explicit method for correlating them. The prompt distinguishes configuration, metrics, and native logs; asks for root cause versus contributing factors and symptoms; and explicitly guards against treating correlation as proof. It also requests a useful incident report without exposing private chain-of-thought. The prompt is parameterized so the same structure can be reused with future Cerebro incident packages.

The meta-prompting approach was to direct the model to design a reusable SRE root-cause prompt from the task requirements, then refine it to require provenance-aware evidence, an aligned timeline, causal confidence, uncertainty, and production data handling.

## Claude run settings

- Provider: Anthropic
- Recommended model: Claude Sonnet 5.5, a current Sonnet-tier model suitable for this multi-artifact analysis and available in Claude. If the app exposes a different current Sonnet model, use it and record its exact displayed name.
- Effort: Medium, a reasonable balance for a detailed but bounded diagnosis. Record the actual setting used.
- Why this choice: Sonnet 5.5 is Anthropic's current Sonnet option and is priced at $2 per million input tokens and $10 per million output tokens on the API; Claude app subscription usage may not be billed per token to the user. It offers a reasonable quality/cost balance for cross-artifact analysis. Exact latency depends on the app/model load and should be recorded only if observed. Do not send real production identifiers to an external model without approved controls; sanitize as described in Data handling.

## Data handling

The supplied scenario is fictional. For an equivalent real incident, review and minimize customer/tenant names, internal hostnames and node identifiers, index or shard names if sensitive, exact infrastructure sizing, and any secrets or tokens. Preserve timestamps, metric names, units, causal relationships, and enough anonymized identifiers to correlate evidence.

## Prepared manual execution

To run this specific case in Claude, replace the four parameters in the template above with the supplied configuration, metrics and column definitions, Elasticsearch logs, and reported symptoms. Keep the three evidence sources separately labeled. Select Claude Sonnet 5.5 (or record the exact current Sonnet model shown in your Claude app) and Medium effort. The actual Claude output and exact settings used should be recorded after the manual run. No execution is claimed in this file.
