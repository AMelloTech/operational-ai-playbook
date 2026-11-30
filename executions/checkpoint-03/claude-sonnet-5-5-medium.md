---
checkpoint: 03
prompt: devops/analisar-causa-raiz-degradacao-cerebro
prompt_version: 1.0.0
provider: Anthropic
model: Claude Sonnet 5.5
effort: Medium
execution: manual in Claude
elapsed: 2m 17s (as reported by Claude)
status: executed
---

# Checkpoint 03 — Claude execution

This is the complete analysis returned by the user's Claude run. The source message included the report twice; this file keeps one copy. The terminal recap and UI separator are omitted because they are Claude interface chrome, not part of the analysis.

## Actual output

# Cerebro degradation: root-cause analysis

Evidence tags: [CFG] cerebro.yaml, [MET] Sentinel metrics (30-min samples), [LOG] Elasticsearch log from cerebro-node-3 only. Everything here comes from the supplied artifacts. I ran no commands and had no cluster access.

## Executive summary

Most likely root cause: JVM heap and write-capacity exhaustion on 8 GB heaps. Two conditions overlapped:

- Reindex task 88123 was still running about 8 h after its 02:00 start, against a normal duration of about 90 min.
- Write throughput rose about 2.4x between 08:30 and 09:00 UTC, and about 3x by 10:00.

Loss of heap headroom led to old-gen GC thrash, circuit-breaker trips, write-queue rejections and query-cache collapse. Those produced slow, partial and failed searches.

Confidence: Medium for the saturation mechanism. Low for which trigger came first, because the evidence cannot rank the reindex overrun against the ingest surge.

Observed impact:

- p99 search latency rose from 850 ms to 6,700 ms (7.9x).
- Searches returned partial results (11/12 shards at 09:58:46).
- 3 of the last 20 queries on logs-2026.05 failed on all shards (10:05:50).
- 1,284 bulk requests were rejected in 5 min (10:03:39).
- The condition was still worsening at the last sample.

## Evidence and timeline

"Obs" is an observation. "Interp" is Claude's interpretation.

| UTC time/window | Source | Observation | Significance |
| --- | --- | --- | --- |
| 02:00 daily | CFG | Reindex scheduled; average 90 min, normally done about 03:30. | Baseline expectation. Logs label task 88123 "scheduled 02:00" but do not state its actual start time. |
| 08:00 | MET | p99 850 ms, 4,200 docs/s, heap 61% (about 4.9 GB of 8 GB), cache hit 74%. | Not proven normal: no pre-08:00 data, and supplied notes call 850 ms already high. |
| 08:02:11 | LOG | Reindex 3.8M/10M (38%). | About 4.5 h past expected 03:30 finish; earliest useful precursor. Overrun began before observed window. |
| 08:14:33 | LOG | Young GC 620 ms; heap 4.9→3.1 GB. | GC reclaimed 1.8 GB. |
| 08:30 | MET | p99 1,100 ms, heap 68%, cache 71%, 4,100 docs/s. | Mild drift. |
| 08:41:07 | LOG | Indexing throttled on shard [logs-2026.05][7]: "segment writing can't keep up". | First storage/merge pressure signal; possible shard 7 hotspot or I/O limit, with no I/O data. |
| 09:00 | MET | p99 2,300 ms, 9,800 docs/s, heap 79%, cache 58%. | Inflection: writes more than doubled in 30 min and heap rose 11 points. |
| 09:03:55 | LOG | Write queue 150/200. | About 55 min before rejections began. |
| 09:12:48 | LOG | Old GC 1.1 s, 2 collections in 60 s; heap 6.3→5.9 GB. | Reclaimed only 0.4 GB; 6.3 GB matches 79% of 8 GB. |
| 09:20:02 | LOG | Reindex 4.0M (40%). | +0.2M in about 78 min, roughly 40 docs/s (rounded). |
| 09:30 / 09:31:17 | MET / LOG | p99 4,100 ms, heap 88%, cache 41%; parent breaker 6.9/8 GB (86%), approaching limit. | Cross-source consistency. |
| 09:44:29 | LOG | Slow query on shard 7: 2,380 ms. | Shard 7 appears again. |
| 09:51:08 | LOG | Write queue 188/200. | Queue nearing capacity. |
| 09:58:41–47 | LOG | In about 6 s: queue full and bulk rejected; old GC 1.8 s and 4 collections in 60 s, heap 7.6→7.4 GB; reindex 41%, ETA unknown; indexing buffer above limit; shard 7 search 5,031 ms against 5,000 ms timeout; partial result 11/12 shards; parent breaker at 7.7 GB/8 GB (96%); cache hit ratio 0.29. | Observations indicate saturation threshold crossed and effects cascaded. |
| 10:00 | MET | p99 6,700 ms, 12,400 docs/s, heap 94%, cache 29%. | Worst sample; heap and cache match log. |
| 10:01:12 | LOG | CircuitBreakingException, would be 7.9/8 GB. | Requests failing under memory pressure. |
| 10:03:39 | LOG | 1,284 bulk requests rejected in last 5 min. | About 4.3 rejections/s on node-3. |
| 10:05:50 | LOG | All shards failed on logs-2026.05 for 3 of last 20 queries. | Full search failures; small sample from one node. |

## Cross-source reconciliation

- Heap: 61% / 79% / 88% / 94% of configured 8 GB is about 4.9 / 6.3 / 7.0 / 7.5 GB. These match log values (4.9, 6.3, 6.9, and 7.4–7.7 GB), so the metrics and node-3 behave alike.
- GC: post-GC heap was 3.1 GB at 08:14, 5.9 GB at 09:12, and 7.4 GB at 09:58. Live set grew and each GC reclaimed less (1.8 → 0.4 → 0.2 GB): rising retained memory, not just garbage. Workload versus leak is undetermined.
- Cache: metric 29% at 10:00 matches log 0.29 at 09:58:47.
- Shards: 11/12 succeeded matches shards: 12 in config, assuming that value is the primary count of logs-2026.05.
- Reindex versus write volume: integrating the 30-minute samples gives roughly 60M documents indexed over two hours. Reindex advanced only about 0.3M in the same period, under 1%. Thus it cannot be the source of the 3x write increase, but could compete for merges, heap, and thread pools.
- Reindex rate: about 40 docs/s observed versus about 1,850 docs/s implied by 10M docs in 90 min. This assumes 10M is the total and 90 min typical. Logs are rounded to 0.1M; ETA at current rate is more than a day, a crude extrapolation.
- Latency versus timeout: p99 6,700 ms exceeds the 5,000 ms shard timeout. This may not contradict if timeout covers only shard query phase; unresolved.

## Causal chain

1. **Inferred:** Reindex overran by about 5x and was still running at 08:02 (observed); why it was slow is unknown.
2. **Inferred:** Write load rose about 2.4x by 09:00 (observed) from an unidentified, non-reindex source. Resource contention with reindex is plausible but not evidenced.
3. **Evidenced:** Segment/merge pressure and shard 7 throttling began at 08:41. Heap climbed from 61% to 94%; GC shifted from young collections reclaiming well to repeated old collections reclaiming almost nothing.
4. **Evidenced:** Write queue filled (75% at 09:03, full at 09:58) and bulk requests were rejected.
5. **Evidenced:** Parent breaker pressure (86%, then 96%, then 98.75%) caused breaker exceptions.
6. **Evidenced, mechanism inferred:** Cache hit fell from 74% to 29%. Likely drivers are segment churn from 1 s refreshes under heavy writes (cache is per segment) and heap pressure. More queries were recomputed, adding CPU and memory work and creating a feedback loop. Query mix change is not excluded.
7. **Evidenced:** User-visible effects were slow searches, a shard timeout leading to partial results, and breaker or all-shard failures.

Links 3–7 are well supported by timing and agreement across sources. Links 1–2 are weak points.

## Root cause and contributing factors

Likely root cause: heap and write-capacity saturation from concurrent heavy indexing: the overrunning reindex plus the ingest surge.

Contributing factors:

- Thin headroom: 8 GB heap with 61% already used at 08:00.
- Query cache: 512 MB (6.4% of heap), competing for heap.
- Refresh interval `1s`, creating many small segments under heavy writes.
- Possible hot shard: `[logs-2026.05][7]` appears in throttle, slow-query, and timeout lines. Could be selection bias because only node-3 logs were supplied.
- Possible client retry effects; no evidence on retry behavior.

Downstream symptoms: cache collapse, GC thrash, rejections, partial and failed searches.

### Alternatives

| Alternative | Verdict |
| --- | --- |
| Organic ingest surge unrelated to reindex | Strongly supported as escalation trigger (writes rose about 3x, far more than reindex could produce); source unidentified. |
| Reindex as contention source | Timing and overrun support it. No direct resource attribution; it may itself be a symptom of a pre-08:00 problem. |
| Disk/merge I/O bottleneck | Consistent with “segment writing can't keep up”; no I/O metrics, unconfirmed. |
| Search-side workload change (expensive queries or lower repeatability) | Not excluded; no QPS or query-body data. Could contribute to cache decline. |
| Memory leak | Cannot be separated from workload-driven growth. |
| Node loss or network failure | Weakened: node-3 log has no node-left or unassigned-shard messages, but covers one node only. |

## Impact

- Latency: p99 rose 850 → 1,100 → 2,300 → 4,100 → 6,700 ms and was still increasing at last sample.
- Partial results: at least one search returned 11/12 shards after shard 7 timed out.
- Failed searches: breaker exception at 10:01:12 and all-shards-failed on 3 of last 20 queries at 10:05:50 on node-3. The all-shards result across replicated shards (`replicas_per_shard: 1`) may point to coordinator-side breaker trips or broader heap pressure; this is a hypothesis.
- Indexing: throttling from 08:41, rejections from 09:58, and 1,284 rejected bulks in 5 min.
- Not supported: tenant/customer scope; cluster-wide scope (logs are one node, metrics may be cluster-wide); data loss (depends on client retries); whether callers detect partial results; reindex destination state.

## Recommended actions

These are suggestions. Claude ran nothing, and none assumes authorization for disruptive changes.

### Immediate investigation and containment

| Action | Purpose | Risk / validation |
| --- | --- | --- |
| Capture read-only task 88123 via tasks API, `_nodes/stats` (JVM, thread pools, breakers, query cache, indexing throttle and merges), `_cat/shards` for shard 7 placement/size, and `_cluster/health`. | Establish whether issue is cluster-wide or node-3 only, and whether shard 7 is a hotspot. | Low; collect before any restart. |
| Evaluate reindex with its owner. If competing for resources, rethrottle (preferred) rather than cancel. | Reduce contention reversibly. | Benefit unproven. Cancellation may require restart from scratch or affect alias/cutover; check destination first. |
| Identify producers behind 4,100 → 12,400 docs/s increase. Check client retry/backoff on rejections; consider upstream buffering or rate limiting if available. | Stop rejections without dropping data and avoid retry storms. | Ingest lag; confirm buffer capacity and freshness SLOs. |
| Check expensive queries, deep pagination, or aggregations on logs-2026.05 using slow log and breaker breakdown. | Reduce per-query heap use. | Low. |
| Evaluate, not assume as a fix, temporarily lengthening `refresh_interval` on affected index. | Reduce segment churn. | Delays search freshness; test on canary and measure. |
| Notify consumers results may be partial; verify clients check `_shards.failed` and `timed_out`. | Prevent silent incomplete answers. | Low. |

Avoid unless validated: raising breaker limits (can cause OOM); rolling restarts under pressure (relocation/recovery add load; check replicas first); heap dumps on stressed node.

### Longer-term corrective work

- Reindex guardrails: alert past 2x expected duration; automatic throttle, pause, or skip when heap/write queue is high; slicing and rate limiting; investigate 38% after about 6 h.
- Capacity and shard review: size heap/shards against peak writes plus reindex, check skew, evaluate rollover/ILM for monthly `logs-2026.05` and 512 MB query cache. Validate with combined peak-ingest/reindex load test.
- Alerting: sustained heap above about 85%, old-GC frequency, write queue above 75%, rejection count, breaker trips, partial-shard rate, and reindex age. Queue reached 75% about 55 min before rejections.
- Client policy: bulk backpressure with exponential backoff and jitter, and a deliberate product decision on whether partial search results are acceptable.

## Confidence and evidence gaps

Rationale: heap, cache, queue, and breaker evidence is consistent across three sources, and values reconcile (heap GB versus percent, cache hit ratio, shard counts). Arithmetic was rechecked for heap conversions, reindex rate/elapsed time, and integrated write volume. Attribution of initial trigger is weak. Data starts at 08:00, covers one node's log, and has 30-minute metric granularity. Correlation does not prove causation.

Most valuable missing evidence:

1. Pre-08:00 metrics and reindex history (actual start, rate over time, prior-day durations).
2. Per-node heap/GC time series, thread-pool stats, shard allocation and sizes to establish cluster scope and whether shard 7 is a hotspot.
3. Source of ingest increase, including producers, deploys, bulk sizes, and retries.
4. Disk I/O, CPU, and merge metrics.
5. Whether metrics are cluster-wide or node-level, and how p99 is aggregated.
6. Breaker configuration and breakdown by type.
7. Reindex task details: source/destination, slices, throttle, and whether it targets logs-2026.05.
8. Config/deployment change history and Elasticsearch version.
9. Client-side error and partial-result rates.
10. Replica state for shard 7.

## Data handling

Before sending equivalent real artifacts externally, get approval under the data-classification policy. Then:

- Pseudonymize hosts, clusters, tools, IPs, domains, organization/service/repository names (including Aegis and Sentinel) consistently; keep mapping internal.
- Pseudonymize index names and task IDs, retaining time suffix patterns and shard numbers.
- Exclude/redact query bodies, slow-log contents, document samples, client IPs, user/tenant/auth identifiers, and headers.
- Strip secrets and infrastructure identifiers from configs: credentials, keys, endpoints, cloud account IDs, ARNs, pod/namespace names, internal URLs, and file paths.
- Preserve analytical value: units, UTC timestamps (or consistent relative offsets), heap GB/percent, latency ms, queue depths, counts, and ratios. If absolute document counts are sensitive, scale uniformly; do not round values that drive analysis.
- Minimize to the incident window and relevant nodes; re-check whether combined metadata could re-identify a customer.

**Result:** Cerebro degradation traced with Medium confidence to heap and write-capacity exhaustion from an overrunning reindex (task 88123) overlapping a roughly 3x ingest surge; trigger ordering is unproven and logs cover only node-3.
