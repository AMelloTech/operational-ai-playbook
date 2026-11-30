---
checkpoint: 05
title: Forge Batch-to-Event-Driven Migration Chain
framework: B-A-B
framework_components: Before, After, Bridge
artifact_type: parameterized-prompt-chain
status: executed
language: English
provider: ChatGPT (provider details not exposed in this interface)
model: GPT-6 Luna (as identified in this session)
effort: Medium (user-reported)
---

# Checkpoint 05 — Forge Batch-to-Event-Driven Migration Chain

This chain is intentionally decomposed: each link receives the prior link's output. Replace each `{{...}}` parameter before running that link.

## Link 1 — Diagnose current state

```text
Before:
You are assessing Forge before migration from hourly batch to event-driven processing.

Current-state artifacts:
{{forge_current_state}}

Analyze the current flow, cadence, transformation dependencies, consumers, failure behavior, and migration constraints. Separate facts from inferences. Do not invent Relay delivery semantics, event volume, schema/version details, or warehouse capabilities.

After:
Return (1) current data flow and dependencies, (2) operational pain points, (3) migration invariants, and (4) prioritized unknowns that could change the design.

Bridge:
Make this assessment concise and explicit about uncertainty. The complete output is passed as {{current_state_assessment}} to Link 2.
```

## Link 2 — Choose a staged strategy

```text
Before:
Design an incremental Forge migration to continuous consumption of Relay events.

Current-state assessment:
{{current_state_assessment}}

Original scenario:
{{forge_current_state}}

After:
Compare at least two transition patterns and recommend one. Preserve existing consumers during transition; consider shadow/dual-run processing, output reconciliation, consumer migration order, and rollback boundaries. Keep hourly warehouse partitions and overnight billing in view. Do not assume exactly-once delivery or immediate retirement of batch outputs.

Bridge:
Return the rationale, stages, entry/exit criteria, risks, and unresolved decisions. Distinguish design choices from assumptions. Pass this complete output as {{migration_strategy}} to Link 3.
```

## Link 3 — Build reversible execution plan

```text
Before:
Turn the approved strategy into a phased, reviewable execution plan.

Current-state assessment:
{{current_state_assessment}}

Selected strategy:
{{migration_strategy}}

After:
For each phase, give ordered work, dependencies, owner roles, readiness checks, measurable success criteria (mark thresholds the team must define), shadow processing and reconciliation, consumer compatibility/migration sequence (Sentinel, Cerebro, billing), failure/replay/idempotency handling, monitoring, and explicit rollback trigger/procedure. Keep the hourly batch path until evidence supports retirement.

Do not invent commands, product-specific features, throughput targets, or SLAs. Identify missing information. No big-bang cutover.

Bridge:
Return a reviewable plan separating facts, proposals, and open questions, ending with a go/no-go checklist.
```

## Framework mapping and curation

B-A-B (Before, After, Bridge) fits a migration from an existing system to a desired operating model. The chain adds bounded stages: diagnosis informs strategy, and strategy informs the reversible execution plan. This avoids a single broad prompt and passes explicit outputs forward. The prompts preserve consumer continuity, staged cutover, reconciliation, and rollback, while preventing invention of missing infrastructure semantics.

The meta-prompting approach was to direct an AI to decompose the migration into reusable prompts with explicit input/output contracts, then refine the chain to carry dependencies and rollback requirements through each link.

## Execution metadata

- Provider: ChatGPT; underlying provider details not exposed
- Model: GPT-6 Luna (as identified in this session)
- Effort: Medium (user-reported)
- Rationale: The available model handled a multistep planning task; Medium effort is appropriate for bounded strategy comparison. Token pricing and measured latency are not exposed. Scenario is fictional; sanitize real topology/customer details before external use.
- Outputs: [Chain execution](../executions/checkpoint-05/chain-execution.md)
