---
checkpoint: 04
prompt: devops/decidir-estrategia-backpressure-relay
prompt_version: 1.0.0
provider: Anthropic
model: Claude Sonnet 5.5
effort: Medium
execution: manual in Claude
elapsed: 2m 10s (as reported by Claude)
status: executed
---

# Checkpoint 04 — Claude execution

The run was made from the parameterized prompt while its four scenario placeholders remained unfilled. Claude reports it used the numerical facts supplied in the task and assumed the candidate options were the four listed in the task. It did not query systems and did not invent message size, partition count, or per-consumer throughput.

The text pasted into the conversation contains apparent mid-word truncations in multiple sections. This record preserves the complete substantive result available from the paste, but is not a byte-for-byte transcript of Claude's UI output. If an untruncated export is available, replace or append it.

## Actual output (recorded from the pasted response)

### Recommendation

Claude recommended a combination:

- Dedicated Sentinel priority lane with reserved capacity.
- Durable, bounded-age overflow buffer with rate-limited replay for Forge.
- Per-customer fair-share lane/isolation.
- Modest autoscaling as a capacity top-up, not the primary defense.

Confidence was moderate on the overall structure and low on sizing, which depends on Sentinel traffic share, baseline load, message size, and partition limits. Claude said to validate Sentinel peak rate `S`, durable/replayable buffer behavior, and whether effective capacity of at least `200k + 0.375·S msgs/s` is reachable within budget.

### Capacity analysis

- Sustained capacity: `μ = 180k msgs/s`; observed peak: `λ = 320k msgs/s` for `25 min = 1,500 s`.
- Excess: `140k msgs/s`, or 78% above sustained capacity.
- Under a flat-peak assumption, backlog is `B = (λ − μ) × T = 140,000 × 1,500 = 210M messages`.
- Storage estimate: `210M × average message size`; at 1 KB/message, about 210 GB.
- Shared-FIFO delay grows at `B(t)/μ = 140k·t/180k ≈ 0.78·t`. Sentinel's 60-second SLA is exceeded after about 77 seconds; Forge's 900-second allowance after about 1,157 seconds (19.3 minutes). At peak end, delay is about 1,167 seconds (19.4 minutes).
- Forge capacity bound with Sentinel rate `S`: `(320k − μ)·1,500 ≤ 900·(μ − S)`, yielding `μ ≥ 200k + 0.375·S msgs/s`. With `S = 0`, this is 200k, about 11% above current capacity. Without added capacity or shedding, the 15-minute Forge allowance cannot be met under the assumed flat peak.
- Drain time after the peak depends on unmeasured baseline load. Illustrations in the output: at 100k baseline, 80k headroom and ~44 minutes; at 150k, 30k headroom and ~117 minutes; at 170k, 10k headroom and ~5.8 hours. Near 180k baseline, backlog effectively does not drain.

### Options compared

The response compared Sentinel priority/reserved capacity, overflow buffer/DLQ with replay, per-customer isolation, autoscaling consumers, and producer-side shedding/sampling (not recommended except for explicitly agreed low-value classes). It identified priority alone as insufficient for Forge's 15-minute bound; buffering as dependent on durable replay and storage budget; isolation as not an SLA guarantee by itself; autoscaling as limited by scaling speed and partitions; and shedding as violating the no-loss requirement.

The preferred combination was A + B + C for Forge fairness, plus modest D. Claude noted no option is safe by default: priority needs headroom, and fairness/autoscaling have limits.

### Operating behavior and safeguards

- Normal load: both lanes drain within reserved capacity; Forge uses remaining capacity; buffer stays near zero.
- Overload: Sentinel's lane retains its reservation; Forge absorbs excess in a durable buffer with per-customer fair share; autoscaling adds consumers up to partition limits. Alert on Forge buffer age approaching 15 minutes.
- Recovery: replay at a controlled rate after Sentinel and live Forge are healthy; replay oldest-first within a customer subject to fairness; use exponential backoff and a retry budget; stop replay if Sentinel latency rises.
- Forge outage: continue buffering if lanes are isolated; escalate if buffer age nears 15 minutes; do not silently drop. Sentinel consumer outage is a separate incident.
- Requirements/controls included no-loss durability before producer acknowledgement, persisted offsets, sufficient retention, explicit policy at buffer limits, handling ordering and duplicates (at-least-once/idempotency keys), fairness and anti-starvation, bounded retries/jitter, and protection against retry storms and unbounded backlog.

### Validation and rollout

Claude proposed measuring real baseline rate, Sentinel rate/share, message size, and per-partition throughput; staging load at synthetic 320k msgs/s with Sentinel latency and Forge age; injecting consumer failures, Forge outage, and broker restart; then shadow, canary, and full rollout. Scenario-derived success criteria: Sentinel within 60 seconds at the specified peak and zero loss confirmed by end-to-end counts. Other thresholds should be validated by the team. Rollback triggers included Sentinel SLA breach attributable to the change, delivered-count mismatch/loss, buffer age nearing 15 minutes without a capacity path, uncontrolled duplicates/retries, or cost beyond approved overrun.

### Assumptions and data handling

Material unknowns listed: Sentinel rate/share, baseline load, whether peak was flat or spiky, whether capacity is Relay-wide or per consumer, message size, partitions/parallelism, durability/acknowledgement support, Forge replay absorption, budget headroom, buffer-limit policy, and actual candidate options (placeholders were blank).

For real data, Claude recommended removing/generalizing customer IDs and tenant volume patterns, hostnames/IPs/internal service/topic/cluster names, credentials/account IDs, exact contract SLAs or pricing, incident links/personal names, and raw telemetry payloads. Preserve rates, durations, ratios, and SLA structure.

Claude rechecked: `140k × 1,500 = 210M`, `210M/180k ≈ 1,167 s`, and the `μ ≥ 200k + 0.375·S` bound gives 900 s at `S = 0`.

**Result stated by Claude:** A Sentinel priority lane plus durable Forge buffer, per-customer fair share, and modest autoscaling. The shared FIFO would breach Sentinel's SLA after about 77 seconds; Forge's 15-minute allowance requires at least about `200k + 0.375·S msgs/s`. Sizing is provisional because scenario placeholders were unfilled.

## Curation follow-up

This run exposed a prompt usability issue: required placeholders can remain blank when a user pastes the prompt without populating them. For the next revision, either make the scenario inputs a single clearly labeled block to paste, or instruct the model to use only facts present in the prompt, explicitly identify unfilled placeholders, and proceed only when the task text itself supplies the scenario. Claude's response did use the task's named candidate options, but warned that the placeholders were blank.
