---
checkpoint: 05
prompt: devops/planejar-migracao-forge-batch-para-eventos
prompt_version: 1.0.0
provider: ChatGPT (provider details not exposed)
model: GPT-6 Luna (as identified in this session)
effort: Medium (user-reported)
status: executed
---

# Checkpoint 05 — Three-link execution

The links were run sequentially here. Link 2 consumed Link 1's output; Link 3 consumed both preceding outputs. Effort was Medium per user report. Provider details, per-run token costs, and latency were not exposed.

## Link 1 — Current-state diagnosis

- **Flow:** `forge-batch-ingest` runs hourly, processes accumulated telemetry through 14 chained Spark stages taking about 40 minutes, and writes to hourly-partitioned warehouse tables.
- **Consumers:** Sentinel reads aggregates; Cerebro indexes transformed events; Pepper's billing reports run overnight.
- **Risks:** A failed batch causes the next run to accumulate roughly twice the volume. Hourly scheduling plus 40-minute processing delays freshness. Schema, completeness, or timing changes can affect all three consumers.
- **Invariants:** Continuously consume Relay in small blocks; preserve consumer operation; migrate in reversible stages without big-bang cutover; maintain data completeness and billing semantics; retain hourly partitions or compatibility until consumers migrate.
- **Unknowns:** Relay retention/replay/ordering/partition guarantees; volumes and processing capacity; stateful/windowed stages; warehouse streaming/upsert/late-data support; consumer correctness/freshness SLAs; existing checkpoint, retry, idempotency and backfill behavior.

## Link 2 — Staged strategy

**Recommendation:** Parallel path with shadow processing. Keep batch as source of truth initially; build continuous ingestion and incremental transformation beside it; reconcile outputs; then move consumers gradually behind reversible routing. Preserve hourly partitions and compatibility tables/views during transition.

**Alternative compared:** In-place conversion is simpler at end state but harder to compare and roll back because the existing pipeline changes underneath its consumers. Parallel processing costs more temporarily and requires reconciliation, but creates safer validation and rollback boundaries.

**Stages:** (1) map all stages/contracts and resolve event semantics; (2) continuous Relay capture with checkpoints, replay, and no output changes; (3) convert compatible transformations incrementally and isolate/redesign windowed stages; (4) shadow-write versioned outputs and compare counts, keys, aggregates, lateness; (5) migrate Sentinel and Cerebro one at a time, keep billing on batch until overnight reconciliation passes; (6) retire batch only after acceptance, recovery rehearsal, and rollback window.

**Rollback:** Keep batch schedules/outputs. On parity, freshness, completeness, or downstream errors, route consumers back to batch; preserve/replay Relay events and reconcile overlaps before resuming.

## Link 3 — Reversible execution plan

| Phase | Work and exit evidence | Rollback |
| --- | --- | --- |
| 0. Discover | Inventory 14 stages, schemas, hourly windows, consumers, failure behavior; baseline freshness/completeness; define acceptance criteria and owners. | No production changes; remain on batch. |
| 1. Capture | Start isolated Relay consumer with durable checkpoints; monitor lag, errors, duplicates, retention; prove restart/replay without loss. | Stop new consumer; batch unchanged. |
| 2. Transform | Convert one Spark stage at a time, implementing idempotency/dedup/late-event handling where required; write isolated outputs. Pass stage tests and batch reconciliation, including replay/duplicates. | Disable affected path; batch continues. |
| 3. Shadow | Run full event path alongside hourly batch through representative peak and overnight billing cycle; compare counts, aggregates, partitions, queries. Require team-approved parity/freshness thresholds. | Stop shadow path; retain batch outputs. |
| 4. Canary consumers | Route limited Sentinel/Cerebro workload one consumer at a time; verify freshness/errors; keep billing on batch until financial reconciliation and owner signoff. | Switch routing back; preserve offsets for diagnosis/replay. |
| 5. Expand | Increase traffic gradually, retain dual-run/reconciliation, rehearse failure recovery and backfill. Require stable agreed observation window and billing cycle. | Revert last increment or all consumers to batch. |
| 6. Retire batch | Only after approvals, recovery rehearsal, and rollback window completion; archive runbooks and retain backfill capability. | Keep batch recoverable until retirement accepted. |

Monitor Relay offsets/lag/retention, per-stage throughput/failures/retries, duplicate and late events, batch-vs-new-path differences, partition completeness, Sentinel/Cerebro freshness/errors, billing reconciliation, and cost. The scenario provides no numerical acceptance thresholds beyond current cadence and job duration; owners must define thresholds before cutover.

**Go/no-go:** event semantics and contracts understood; replay proven; parity passes; each consumer owner signs off; billing passes an overnight cycle; rollback routing rehearsed. No big-bang cutover.
