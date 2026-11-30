# Checkpoint 03 — Claude manual run

Copy the prompt below into Claude. Recommended settings: Claude Sonnet 5.5 (or the exact current Sonnet model shown in your app) and Medium effort. Record the actual displayed model and effort after running. This is a prepared run, not an execution; paste Claude's actual response into the execution record after it runs.

```text
Role:
You are a senior SRE investigating a production degradation in Aegis's Cerebro search and indexing service. Write for the on-call engineer and incident lead. Base conclusions only on the supplied artifacts. You do not have cluster access and must not claim to run commands or inspect external systems.

Input:
The incident package contains three evidence sources. Keep their provenance distinct:

1. Elasticsearch cluster configuration:
# cerebro.yaml — Elasticsearch cluster configuration (infra repository)
cerebro:
  shards: 12
  replicas_per_shard: 1
  jvm_heap: 8g
  refresh_interval: 1s
  reindex_job:
    schedule: "0 2 * * *"     # runs daily at 02:00
    avg_duration_min: 90      # normally completes around 03:30
  query_cache:
    enabled: true
    size_mb: 512

2. Metrics for the last two hours, collected by Sentinel every 30 minutes:
timestamp              search_p99_ms   indexed_docs_per_s   heap_used_pct   cache_hit_pct
2026-05-13 08:00 UTC   850             4200                 61              74
2026-05-13 08:30 UTC   1100            4100                 68              71
2026-05-13 09:00 UTC   2300            9800                 79              58
2026-05-13 09:30 UTC   4100            11200                88              41
2026-05-13 10:00 UTC   6700            12400                94              29

Metric definitions:
- search_p99_ms: p99 search latency in milliseconds; lower is better. 850 ms is already high; 6700 ms is critical.
- indexed_docs_per_s: indexed documents per second, representing index write throughput.
- heap_used_pct: percent of JVM heap in use; the configured heap is 8g.
- cache_hit_pct: percent of searches served by query_cache without recomputation; higher means less per-query work.

3. Native Elasticsearch logs from one Cerebro node, covering approximately 08:00–10:00 UTC:
[2026-05-13T08:02:11,540][INFO ][o.e.t.LoggingTaskListener              ][cerebro-node-3] reindex task [88123] (scheduled 02:00) progress, created [3.8M]/[10M] docs (38%)
[2026-05-13T08:14:33,019][WARN ][o.e.m.j.JvmGcMonitorService            ][cerebro-node-3] [gc][young] duration [620ms], collections [1] in [10s], heap [4.9gb]->[3.1gb]/[8gb]
[2026-05-13T08:41:07,222][INFO ][o.e.i.IndexingMemoryController         ][cerebro-node-3] now throttling indexing for shard [logs-2026.05][7]: segment writing can't keep up
[2026-05-13T09:03:55,810][WARN ][o.e.t.ThreadPool                       ][cerebro-node-3] write thread pool queue at [150/200]
[2026-05-13T09:12:48,402][WARN ][o.e.m.j.JvmGcMonitorService            ][cerebro-node-3] [gc][old] duration [1.1s], collections [2] in [60s], heap [6.3gb]->[5.9gb]/[8gb]
[2026-05-13T09:20:02,118][INFO ][o.e.t.LoggingTaskListener              ][cerebro-node-3] reindex task [88123] (scheduled 02:00) progress, created [4.0M]/[10M] docs (40%)
[2026-05-13T09:31:17,653][WARN ][o.e.i.b.HierarchyCircuitBreakerService ][cerebro-node-3] [parent] usage [6.9gb/8gb] (86%), approaching limit
[2026-05-13T09:44:29,901][WARN ][o.e.s.SearchService                    ][cerebro-node-3] slow query on shard [logs-2026.05][7] took [2380ms]
[2026-05-13T09:51:08,377][WARN ][o.e.t.ThreadPool                       ][cerebro-node-3] write thread pool queue at [188/200]
[2026-05-13T09:58:41,102][WARN ][o.e.t.ThreadPool                       ][cerebro-node-3] write thread pool queue full [200/200], rejecting bulk — EsRejectedExecutionException
[2026-05-13T09:58:43,210][WARN ][o.e.m.j.JvmGcMonitorService            ][cerebro-node-3] [gc][old] duration [1.8s], collections [4] in [60s], heap [7.6gb]->[7.4gb]/[8gb]
[2026-05-13T09:58:44,005][INFO ][o.e.t.LoggingTaskListener              ][cerebro-node-3] reindex task [88123] (scheduled 02:00) still running, created [4.1M]/[10M] docs (41%), ETA unknown
[2026-05-13T09:58:45,889][WARN ][o.e.i.IndexingMemoryController         ][cerebro-node-3] indexing buffer above limit, throttling shard [logs-2026.05][7]
[2026-05-13T09:58:46,330][DEBUG][o.e.s.query.QueryPhase                 ][cerebro-node-3] shard [logs-2026.05][7] search took [5031ms] (timeout [5000ms])
[2026-05-13T09:58:46,512][ERROR][o.e.s.SearchService                    ][cerebro-node-3] search returned partial results: 11/12 shards succeeded
[2026-05-13T09:58:46,701][WARN ][o.e.i.b.HierarchyCircuitBreakerService ][cerebro-node-3] [cerebro-node-3] [parent] circuit breaker tripped, usage [7.7gb/8gb] (96%) over limit
[2026-05-13T09:58:47,001][WARN ][o.e.i.cache.query.IndicesQueryCache    ][cerebro-node-3] query cache eviction rate spiking, hit_ratio dropped to 0.29
[2026-05-13T10:01:12,778][ERROR][o.e.s.SearchService                    ][cerebro-node-3] CircuitBreakingException: [parent] Data too large, would be [7.9gb/8gb]
[2026-05-13T10:03:39,255][WARN ][o.e.t.ThreadPool                       ][cerebro-node-3] write thread pool rejected [1284] bulk requests in last 5min
[2026-05-13T10:05:50,640][ERROR][o.e.s.SearchService                    ][cerebro-node-3] all shards failed for index [logs-2026.05] on 3 of last 20 queries

On-call reported symptoms: Cerebro searches became slow and sometimes returned incomplete results.

Steps:
1. Establish an incident timeline by aligning configuration, metric changes, and log events. Preserve relevant UTC timestamps and units.
2. Separate observed facts from interpretation and identify each fact's source.
3. Trace the likely causal chain from initiating condition through resource/queue pressure to user-visible symptoms. Separate root cause, contributing factors, and downstream effects. Consider plausible alternatives and explain whether the evidence supports them.
4. Reconcile related values across sources, including configured JVM heap, heap utilization, cache hit rate, indexing throughput, reindex progress, thread-pool rejections, circuit-breaker events, search latency, and shard success. Correlation alone is not proof of causation.
5. Assess impact, including slow searches, partial results, and failed searches. State the likely scope only as far as evidence supports.
6. Recommend immediate, low-risk investigation or containment and longer-term corrective actions. Do not prescribe unvalidated configuration changes as certain fixes. State risks and validation needed.
7. Identify evidence gaps that would materially improve confidence, such as cluster-wide shard/node data, reindex task history, workload changes, heap/GC time series, or deployment history.
8. These are fictional artifacts modeling production-sensitive data. State what should be sanitized or minimized before sending equivalent real artifacts to an external model, while preserving useful relationships and units.
9. Do not reveal private chain-of-thought. Provide concise conclusions with supporting evidence and uncertainty.

Expectation:
Return a structured incident analysis with these sections:

# Cerebro degradation — root-cause analysis

## Executive summary
State the most likely root cause in one or two sentences, confidence (High / Medium / Low), and observed user impact.

## Evidence and timeline
Use a table with columns: UTC time/window, source, observation, significance. Include the earliest useful precursor and final observed symptoms. Clearly mark observations versus interpretations.

## Causal chain
Show a concise ordered chain from likely trigger through contributing mechanisms to user-visible effects. Label links directly evidenced versus inferred.

## Root cause and contributing factors
Separate likely root cause from contributing factors and downstream symptoms. Mention credible alternatives and why the evidence supports or weakens them.

## Impact
Summarize evidence for latency, partial results, rejected indexing writes, or failed searches. Avoid unsupported claims about tenant scope or data loss.

## Recommended actions
Separate immediate investigation/containment from longer-term corrective work. State each action's purpose and any validation or risk. Do not assume authorization for disruptive actions.

## Confidence and evidence gaps
State the confidence rationale and list the most useful missing evidence.

## Data handling
List fields to sanitize or minimize before sending equivalent production artifacts to an external model.

Output only the structured analysis; do not include private chain-of-thought.
```

## After the run

Save the actual Claude response and the exact model and effort shown in the app. Also record observed latency if useful; do not estimate it. Confirm whether the answer distinguishes facts from inferences, identifies the unfinished reindex and rising index pressure as part of the likely causal chain, avoids unsupported claims, and proposes safe validation steps.
