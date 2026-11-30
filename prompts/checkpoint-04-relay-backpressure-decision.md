---
checkpoint: 04
title: Relay Backpressure Strategy Decision
framework: T-A-G
framework_components: Task, Action, Goal
artifact_type: parameterized-prompt
status: ready-for-manual-execution
language: English
provider: Anthropic (planned)
model: Claude Sonnet 5.5 (planned; record exact app model after run)
effort: Medium (planned)
---

# Checkpoint 04 — Relay Backpressure Strategy Decision

## Parameterized prompt

```text
Task:
Develop and compare defensible backpressure strategies for the event bus described in the supplied scenario. Recommend a strategy or combination that protects customer telemetry and honors the service constraints. Do not assume that any option is automatically safe or sufficient.

Action:
Analyze the supplied scenario parameters:

- Current system state and measured load: {{relay_state_and_load}}
- Consumers and their service requirements: {{consumers_and_slas}}
- Budget, reliability, and operational constraints: {{constraints}}
- Candidate strategies already considered by the team: {{candidate_strategies}}

Compare at least three materially different approaches, including all candidate strategies supplied. For each, assess:
- How it handles overload and which consumer/customer benefits or waits.
- Effect on the 60-second Sentinel alerting SLA and 15-minute Forge ingestion allowance.
- Risk of message loss, duplication, reordering, or starvation; state assumptions about durability and replay.
- Cost and operational complexity, especially given the budget overrun.
- Failure modes, scaling limits, and what signals or guardrails are needed.

Use the supplied throughput figures quantitatively where useful. Make calculations transparent, distinguish measured facts from assumptions, and do not invent missing queue capacity, message size, partition count, or consumer throughput. Explicitly address that the observed 320k msgs/s peak exceeds sustained 180k msgs/s capacity and lasted 25 minutes. If estimating accumulated backlog, state the assumptions and show the formula.

Do not expose private chain-of-thought. Provide decision-relevant reasoning, trade-offs, uncertainty, and evidence, not hidden internal reasoning. Do not claim to query the system or use external tools.

Goal:
Help the CTO and platform operations choose a practical approach that preserves telemetry without violating Sentinel's alerting SLA, uses Forge's 15-minute delay tolerance where beneficial, and stays responsible about cost. The recommendation must explain why it is preferred over alternatives, what should be tested before rollout, and which metrics/rollback conditions should govern operation. If no option can satisfy all constraints with the available information, say what additional capacity or data is required rather than promising an SLA.

Return the analysis in this format:

# Relay backpressure strategy decision

## Recommendation
State the recommended approach or combination, the main rationale, confidence, and any condition that must be validated before rollout.

## Capacity implications
Summarize the 180k msgs/s sustained rate versus the 320k msgs/s, 25-minute observed peak. Estimate backlog only if you state assumptions and show the calculation.

## Options comparison
Use a table comparing each option on SLA fit, loss/durability risk, cost, complexity, and key failure mode. Include priority for Sentinel, separate/DLQ buffering and replay, per-customer isolation, and autoscaling consumers; combinations are allowed.

## Proposed operating behavior
Describe how the chosen strategy should behave during normal load, overload, recovery, and downstream failure. Make clear how Sentinel is protected while Forge uses its allowed delay.

## Risks and safeguards
Address no-loss guarantees, retention limits, retries/replay, ordering, fairness/noisy neighbors, and protection against retry storms or unbounded backlog, as applicable. Separate requirements from assumptions.

## Validation and rollout
Give a staged test/rollout outline, required measurements, success criteria, and rollback triggers. Do not invent numeric thresholds where the scenario provides none; mark proposed thresholds for team validation.

## Assumptions and open questions
List only material unknowns that could change the recommendation, such as message size, partitioning, per-consumer throughput, current backlog, durability configuration, and budget headroom.

## Data handling
State what should be sanitized before sending equivalent real operational details to an external model.
```

## Framework mapping

- **Task:** Compare backpressure strategies and recommend a decision.
- **Action:** Analyze the variable scenario inputs, compare the supplied options against explicit constraints, quantify capacity implications, and propose validation/guardrails.
- **Goal:** Protect telemetry, keep Sentinel within its stricter latency SLA, use Forge's delay tolerance, and make cost and reliability trade-offs clear to decision-makers.

## Curation

T-A-G fits because the task is a decision shaped by stakeholder goals and hard service constraints. The Task defines the decision, Action forces a consistent comparison across alternatives, and Goal makes the priorities explicit: no telemetry loss, timely Sentinel alerts, acceptable Forge delay, and cost awareness. The prompt requires alternatives and failure modes rather than a single unsupported answer. It also prevents false precision by requiring assumptions for backlog calculations and marking unknown capacity inputs.

The meta-prompting approach was to direct an AI to turn the case brief into a reusable decision prompt, then refine it to compare options consistently, quantify the overload gap, distinguish facts from assumptions, and require rollout validation and rollback criteria.

## Planned Claude execution

- Provider: Anthropic
- Suggested model: Claude Sonnet 5.5
- Suggested effort: Medium
- Rationale: A multi-criteria infrastructure decision benefits from careful comparison; Medium effort should provide enough analysis while keeping cost and latency moderate. Record the exact model/settings shown in Claude. For API pricing, Anthropic lists Sonnet 5.5 at $2 per million input tokens and $10 per million output tokens; Claude app subscription billing may differ. Exact latency is not known before the run.
- Execution output: pending manual Claude run

## Data handling

The scenario values are fictional. For real operational data, minimize or pseudonymize customer names, tenant identifiers, internal system/cluster names, and any sensitive topology or capacity details before sending to an external model. Preserve throughput units, SLA limits, and the relationships needed to compare strategies.
