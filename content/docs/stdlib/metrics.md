---
title: "std/metrics"
linkTitle: "metrics"
description: "Counters, gauges and histograms with label values, and their Prometheus text exposition (format version 0.0.4), with no dependency."
toc: true
module: "std/metrics"
source: "https://github.com/xo-lang/xo/blob/main/std/metrics.xo"
generated: "scripts/sync-content.py from `xo doc std/metrics`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD`](#DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD)
- const [`NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO`](#NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO)
- const [`EXEMPLAR_MAX_RUNES`](#EXEMPLAR_MAX_RUNES)
- const [`PROTOBUF_TYPE`](#PROTOBUF_TYPE)
- const [`RUNTIME_GAUGES`](#RUNTIME_GAUGES)
- const [`RUNTIME_COUNTERS`](#RUNTIME_COUNTERS)
- const [`SEP`](#SEP)
- const [`MAX_SERIES`](#MAX_SERIES)
- const [`QBUF`](#QBUF)
- type [`Series`](#Series)
- type [`Store`](#Store)
- type [`QSample`](#QSample)
- type [`QStream`](#QStream)
- type [`QState`](#QState)
- type [`Sample`](#Sample)
- type [`NativeHistogram`](#NativeHistogram)
- type [`Exemplar`](#Exemplar)
- type [`Kind`](#Kind)
- type [`Family`](#Family)
- type [`Registry`](#Registry)
  - method [`Registry.wrap`](#Registry.wrap)
  - method [`Registry.counter`](#Registry.counter)
  - method [`Registry.gauge`](#Registry.gauge)
  - method [`Registry.histogram`](#Registry.histogram)
  - method [`Registry.summary`](#Registry.summary)
  - method [`Registry.gauge_func`](#Registry.gauge_func)
  - method [`Registry.counter_func`](#Registry.counter_func)
  - method [`Registry.untyped_func`](#Registry.untyped_func)
  - method [`Registry.collector`](#Registry.collector)
  - method [`Registry.text`](#Registry.text)
  - method [`Registry.open_metrics`](#Registry.open_metrics)
  - method [`Registry.protobuf`](#Registry.protobuf)
  - method [`Registry.handler`](#Registry.handler)
  - method [`Registry.handler_at`](#Registry.handler_at)
  - method [`Registry.middleware`](#Registry.middleware)
  - method [`Registry.runtime_collector`](#Registry.runtime_collector)
  - method [`Registry.process_collector`](#Registry.process_collector)
  - method [`Registry.pid_collector`](#Registry.pid_collector)
  - method [`Registry.build_info`](#Registry.build_info)
  - method [`Registry.client_send`](#Registry.client_send)
- type [`Counter`](#Counter)
  - method [`Counter.inc`](#Counter.inc)
  - method [`Counter.add`](#Counter.add)
  - method [`Counter.child`](#Counter.child)
  - method [`Counter.remove`](#Counter.remove)
  - method [`Counter.reset`](#Counter.reset)
  - method [`Counter.curry_with`](#Counter.curry_with)
  - method [`Counter.must_curry_with`](#Counter.must_curry_with)
  - method [`Counter.delete_partial_match`](#Counter.delete_partial_match)
  - method [`Counter.add_with_exemplar`](#Counter.add_with_exemplar)
- type [`Gauge`](#Gauge)
  - method [`Gauge.set`](#Gauge.set)
  - method [`Gauge.add`](#Gauge.add)
  - method [`Gauge.child`](#Gauge.child)
  - method [`Gauge.remove`](#Gauge.remove)
  - method [`Gauge.reset`](#Gauge.reset)
  - method [`Gauge.curry_with`](#Gauge.curry_with)
  - method [`Gauge.must_curry_with`](#Gauge.must_curry_with)
  - method [`Gauge.delete_partial_match`](#Gauge.delete_partial_match)
- type [`Histogram`](#Histogram)
  - method [`Histogram.observe`](#Histogram.observe)
  - method [`Histogram.child`](#Histogram.child)
  - method [`Histogram.remove`](#Histogram.remove)
  - method [`Histogram.reset`](#Histogram.reset)
  - method [`Histogram.curry_with`](#Histogram.curry_with)
  - method [`Histogram.must_curry_with`](#Histogram.must_curry_with)
  - method [`Histogram.delete_partial_match`](#Histogram.delete_partial_match)
  - method [`Histogram.observe_with_exemplar`](#Histogram.observe_with_exemplar)
- type [`Summary`](#Summary)
  - method [`Summary.child`](#Summary.child)
  - method [`Summary.observe`](#Summary.observe)
  - method [`Summary.remove`](#Summary.remove)
  - method [`Summary.reset`](#Summary.reset)
  - method [`Summary.curry_with`](#Summary.curry_with)
  - method [`Summary.must_curry_with`](#Summary.must_curry_with)
  - method [`Summary.delete_partial_match`](#Summary.delete_partial_match)
- type [`CounterChild`](#CounterChild)
  - method [`CounterChild.inc`](#CounterChild.inc)
  - method [`CounterChild.add`](#CounterChild.add)
- type [`GaugeChild`](#GaugeChild)
  - method [`GaugeChild.set`](#GaugeChild.set)
  - method [`GaugeChild.add`](#GaugeChild.add)
- type [`HistogramChild`](#HistogramChild)
  - method [`HistogramChild.observe`](#HistogramChild.observe)
- type [`SummaryChild`](#SummaryChild)
  - method [`SummaryChild.observe`](#SummaryChild.observe)
- type [`MetricsErr`](#MetricsErr)
  - method [`MetricsErr.display`](#MetricsErr.display)
- type [`PbLabelPair`](#PbLabelPair)
- type [`PbTimestamp`](#PbTimestamp)
- type [`PbExemplar`](#PbExemplar)
- type [`PbGauge`](#PbGauge)
- type [`PbUntyped`](#PbUntyped)
- type [`PbCounter`](#PbCounter)
- type [`PbQuantile`](#PbQuantile)
- type [`PbSummary`](#PbSummary)
- type [`PbBucket`](#PbBucket)
- type [`PbSpan`](#PbSpan)
- type [`PbHistogram`](#PbHistogram)
- type [`PbMetric`](#PbMetric)
- type [`PbFamily`](#PbFamily)
- type [`MultiError`](#MultiError)
  - method [`MultiError.display`](#MultiError.display)
  - method [`MultiError.append`](#MultiError.append)
- type [`Compression`](#Compression)
- type [`ProcessCollector`](#ProcessCollector)
  - method [`ProcessCollector.update`](#ProcessCollector.update)
- type [`PidCollector`](#PidCollector)
  - method [`PidCollector.update`](#PidCollector.update)
- type [`InstrumentTrace`](#InstrumentTrace)
- fn [`native_histogram`](#native_histogram)
- fn [`registry`](#registry)
- fn [`latency_buckets`](#latency_buckets)
- fn [`plain`](#plain)
- fn [`counter_add`](#counter_add)
- fn [`gauge_set`](#gauge_set)
- fn [`gauge_add`](#gauge_add)
- fn [`histogram_observe`](#histogram_observe)
- fn [`summary_observe`](#summary_observe)
- fn [`exemplar`](#exemplar)
- fn [`keep_exemplar`](#keep_exemplar)
- fn [`linear_buckets`](#linear_buckets)
- fn [`exponential_buckets`](#exponential_buckets)
- fn [`exponential_buckets_range`](#exponential_buckets_range)
- fn [`curry_labels`](#curry_labels)
- fn [`label_values`](#label_values)
- fn [`constrained`](#constrained)
- fn [`delete_partial`](#delete_partial)
- fn [`om_num`](#om_num)
- fn [`om_exemplar`](#om_exemplar)
- fn [`summary_quantiles`](#summary_quantiles)
- fn [`expose_parts_summary`](#expose_parts_summary)
- fn [`om_family`](#om_family)
- fn [`uvarint`](#uvarint)
- fn [`pb_key`](#pb_key)
- fn [`pb_varint`](#pb_varint)
- fn [`zigzag`](#zigzag)
- fn [`pb_double`](#pb_double)
- fn [`pb_bytes`](#pb_bytes)
- fn [`pb_packed_zigzag`](#pb_packed_zigzag)
- fn [`pb_enc_labels`](#pb_enc_labels)
- fn [`pb_enc_time`](#pb_enc_time)
- fn [`pb_enc_exemplar`](#pb_enc_exemplar)
- fn [`pb_enc_spans`](#pb_enc_spans)
- fn [`pb_enc_metric`](#pb_enc_metric)
- fn [`pb_enc_family`](#pb_enc_family)
- fn [`pb_time`](#pb_time)
- fn [`pb_exemplar`](#pb_exemplar)
- fn [`pb_labels`](#pb_labels)
- fn [`pb_spans`](#pb_spans)
- fn [`pb_family`](#pb_family)
- fn [`gather`](#gather)
- fn [`kind_name`](#kind_name)
- fn [`series_pairs`](#series_pairs)
- fn [`sort_key`](#sort_key)
- fn [`series_id`](#series_id)
- fn [`wants_pb`](#wants_pb)
- fn [`wants_om`](#wants_om)
- fn [`encoded`](#encoded)
- fn [`encoded_as`](#encoded_as)
- fn [`negotiate`](#negotiate)
- fn [`runtime_one`](#runtime_one)
- fn [`runtime`](#runtime)
- fn [`pid_from_file`](#pid_from_file)
- fn [`proc_text`](#proc_text)
- fn [`parse_proc_stat`](#parse_proc_stat)
- fn [`parse_btime`](#parse_btime)
- fn [`parse_vmrss`](#parse_vmrss)
- fn [`size_buckets`](#size_buckets)
- fn [`request_size`](#request_size)
- fn [`instrument_round_tripper_trace`](#instrument_round_tripper_trace)
- fn [`valid_name`](#valid_name)
- fn [`make`](#make)
- fn [`summary_add`](#summary_add)
- fn [`remove_series`](#remove_series)
- fn [`reset_series`](#reset_series)
- fn [`key_of`](#key_of)
- fn [`series_snapshot`](#series_snapshot)
- fn [`qstream_new`](#qstream_new)
- fn [`qstate_new`](#qstate_new)
- fn [`qdrain`](#qdrain)
- fn [`qsort`](#qsort)
- fn [`gs_swap`](#gs_swap)
- fn [`ieee_lt`](#ieee_lt)
- fn [`gs_less`](#gs_less)
- fn [`go_sort_floats`](#go_sort_floats)
- fn [`gs_insertion`](#gs_insertion)
- fn [`gs_sift_down`](#gs_sift_down)
- fn [`gs_heap`](#gs_heap)
- fn [`gs_pdq`](#gs_pdq)
- fn [`gs_partition`](#gs_partition)
- fn [`gs_partition_equal`](#gs_partition_equal)
- fn [`gs_partial_insertion`](#gs_partial_insertion)
- fn [`gs_break_patterns`](#gs_break_patterns)
- fn [`gs_choose_pivot`](#gs_choose_pivot)
- fn [`gs_median`](#gs_median)
- fn [`gs_reverse`](#gs_reverse)
- fn [`qf`](#qf)
- fn [`qinsert`](#qinsert)
- fn [`qflush`](#qflush)
- fn [`qcompress`](#qcompress)
- fn [`qquery`](#qquery)
- fn [`qrotate`](#qrotate)
- fn [`new_series`](#new_series)
- fn [`child_series`](#child_series)
- fn [`series_of`](#series_of)
- fn [`cells_of`](#cells_of)
- fn [`counter_cells_add`](#counter_cells_add)
- fn [`unsigned_float`](#unsigned_float)
- fn [`counter_value`](#counter_value)
- fn [`hit_add`](#hit_add)
- fn [`load`](#load)
- fn [`add_float`](#add_float)
- fn [`histogram_add`](#histogram_add)
- fn [`bucket_of`](#bucket_of)
- fn [`histogram_cell_add`](#histogram_cell_add)
- fn [`num`](#num)
- fn [`escape_label`](#escape_label)
- fn [`escape_help`](#escape_help)
- fn [`sample_lines`](#sample_lines)
- fn [`head`](#head)
- fn [`expose`](#expose)
- fn [`expose_parts`](#expose_parts)
- fn [`expose_series`](#expose_series)

## Constants

### DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD {#DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD}

```xo
pub const DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD: Float = 2.938735877055719e-39
```

client_golang's DefNativeHistogramZeroThreshold: 2^-128.

[Source: `std/metrics.xo:115`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L115)

### NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO {#NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO}

```xo
pub const NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO: Float = -1.0
```

client_golang's NativeHistogramZeroThresholdZero: a zero threshold of
0 (a threshold of 0 itself picks the default in Go's options).

[Source: `std/metrics.xo:119`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L119)

### EXEMPLAR_MAX_RUNES {#EXEMPLAR_MAX_RUNES}

```xo
pub const EXEMPLAR_MAX_RUNES: Int = 128
```

The most runes an exemplar's label names and values hold together
(client_golang's ExemplarMaxRunes).

[Source: `std/metrics.xo:154`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L154)

### PROTOBUF_TYPE {#PROTOBUF_TYPE}

```xo
pub const PROTOBUF_TYPE: Str = "application/vnd.google.protobuf; proto=io.prometheus.client.MetricFamily; encoding=delimited"
```

The Accept and Content-Type of the protobuf exposition.

[Source: `std/metrics.xo:1045`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1045)

### RUNTIME_GAUGES {#RUNTIME_GAUGES}

```xo
const RUNTIME_GAUGES: List[(Str, Str, Str)] = [
  ("xo_tasks_live", "Live tasks, the root one included (Go's /sched/goroutines:goroutines).", "tasks_live"),
  ("xo_threads_workers", "The scheduler's worker threads (Go's /sched/gomaxprocs:threads).", "workers"),
  ("xo_heap_chunks", "The 4 MiB chunks the heap's size classes were carved from.", "heap_chunks"),
  ("xo_heap_cache_bytes", "Bytes of freed large blocks kept mapped for reuse.", "heap_cache_bytes"),
  ("xo_fds_open", "The process's open file descriptors (Linux and macOS).", "fds_open"),
  ("xo_timers_pending", "The event loop's pending timers (sleeps, deadlines, timeouts).", "timers_pending"),
]
```

The runtime's gauges always kept (decision 0638 step 3): name, help,
and the debug.runtime_stat or memory reader behind each.

[Source: `std/metrics.xo:1789`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1789)

### RUNTIME_COUNTERS {#RUNTIME_COUNTERS}

```xo
const RUNTIME_COUNTERS: List[(Str, Str, Str)] = [
  ("xo_sched_spawns_total", "Tasks spawned (XO_RTSTATS).", "spawn"),
  ("xo_sched_steals_total", "Tasks a worker took from another's queue (XO_RTSTATS).", "steal"),
  ("xo_sched_wakes_total", "Wakes of idle workers (XO_RTSTATS).", "wake"),
  ("xo_sched_parks_total", "Tasks parked to wait (XO_RTSTATS).", "fiber_park"),
  ("xo_lock_slow_total", "Lock acquisitions that had to wait (XO_RTSTATS).", "lock_slow"),
  ("xo_net_reads_total", "Socket reads (XO_RTSTATS).", "net_read"),
  ("xo_net_writes_total", "Socket writes (XO_RTSTATS).", "net_write"),
  ("xo_net_again_total", "Socket operations that would block and waited for the poller (XO_RTSTATS).", "net_again"),
  ("xo_poll_returns_total", "Returns from the poller's wait (XO_RTSTATS).", "poll_return"),
  ("xo_poll_events_total", "Events the poller delivered (XO_RTSTATS).", "poll_event"),
  ("xo_poll_wakes_total", "Wakes of the poller by another thread (XO_RTSTATS).", "poll_wake"),
]
```

The scheduler's counters, kept only while XO_RTSTATS is on: name,
help, and the /sched counter behind each.

[Source: `std/metrics.xo:1800`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1800)

### SEP {#SEP}

```xo
const SEP = "\x1f"
```

[Source: `std/metrics.xo:2112`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2112)

### MAX_SERIES {#MAX_SERIES}

```xo
const MAX_SERIES = 10000
```

[Source: `std/metrics.xo:2114`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2114)

### QBUF {#QBUF}

```xo
const QBUF = 500
```

perks' buffer size: a stream merges its buffer when it holds this many.

[Source: `std/metrics.xo:2244`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2244)

## Types

### Series {#Series}

```xo
pub struct Series {
  pub values: List[Str]
  pub cells: List[Atomic[Int]]
  pub q: List[Mutex[QState]]
}
```

One series of an instrument: its label values and its cells (atomic
integers in one list, so reading a series out of the registry shares
one object, not one per field): cell 0 a counter's or gauge's float (its
bits), 1 the observation count, 2 the sum (bits), 3 and on a
histogram's bucket counts, one bucket each. Internal: use the
instruments.

[Source: `std/metrics.xo:28`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L28)

### Store {#Store}

```xo
pub struct Store {
  pub at: Map[Str, Int]
  pub list: List[Series]
}
```

An instrument's series: `at` maps a key (series_of's) to the series'
index in `list`. A hit reads `list[i].cells` in place, where a
Map[Str, Series] get copied the Series: three shared lists counted up
and down, six atomic updates per labelled inc (2026-11-15). Internal.

[Source: `std/metrics.xo:39`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L39)

### QSample {#QSample}

```xo
pub struct QSample {
  pub v: Float
  pub w: Float
  pub d: Float
}
```

A CKMS targeted quantile stream (beorn7/perks, which Prometheus'
client uses): samples (value, width, delta), the unsorted buffer, and
the count. Internal.

[Source: `std/metrics.xo:47`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L47)

### QStream {#QStream}

```xo
pub struct QStream {
  pub l: List[QSample]
  pub b: List[Float]
  pub n: Float
  pub sorted: Bool = false
}
```

[Source: `std/metrics.xo:53`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L53)

### QState {#QState}

```xo
pub struct QState {
  pub streams: List[QStream]
  pub head: Int
  pub exp_ms: Int
  pub hot: List[Atomic[Int]]
  pub hot_n: Atomic[Int]
}
```

A summary series' age buckets (client_golang's streams): every
observation goes into each; the head one answers; at a scrape with a
time, the head is reset and the next becomes head once its time ran
out. Internal.

[Source: `std/metrics.xo:65`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L65)

### Sample {#Sample}

```xo
pub struct Sample {
  pub values: List[Str]
  pub value: Float = 0.0
  pub count: Int = 0
  pub sum: Float = 0.0
  pub buckets: List[(Float, Int)] = []
  pub quantiles: List[(Float, Float)] = []
  pub timestamp: Time? = None
  pub created: Time? = None
  pub exemplars: List[Exemplar] = []
  pub native: NativeHistogram? = None
}
```

A value read at scrape time from a collector: its label values and
value (decision 0411). A histogram collector's sample gives `count`,
`sum` and `buckets` (upper bound and cumulative count, as Go's
NewConstHistogram) instead of `value`; a summary's gives `count`, `sum`
and `quantiles` (quantile and value, NewConstSummary). `timestamp` is
written after the value (NewMetricWithTimestamp); `created`, the time
the series started counting, is a counter's, histogram's or summary's
(the *WithCreatedTimestamp constructors) and is OTLP's start time; the
0.0.4 text has no created times.

[Source: `std/metrics.xo:85`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L85)

### NativeHistogram {#NativeHistogram}

```xo
pub struct NativeHistogram {
  pub schema: Int
  pub zero_threshold: Float
  pub zero_count: Int
  pub positive: Map[Int, Int] = {}
  pub negative: Map[Int, Int] = {}
}
```

A native histogram's buckets (client_golang's NewConstNativeHistogram):
its schema (-4 to 8: bucket boundaries at powers of 2^(2^-schema)),
the zero bucket's threshold and count, and the counts of the positive
and negative buckets by index. Make one with `native_histogram`.

[Source: `std/metrics.xo:106`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L106)

### Exemplar {#Exemplar}

```xo
pub struct Exemplar {
  pub labels: Map[Str, Str]
  pub value: Float = 0.0
  pub at: Time? = None
}
```

A sample's exemplar in OpenMetrics (client_golang's Exemplar): its
labels (at most EXEMPLAR_MAX_RUNES runes of names and values), the
observed value, and when. Make one with `exemplar`, which checks it.

[Source: `std/metrics.xo:146`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L146)

### Kind {#Kind}

```xo
pub enum Kind { Counter, Gauge, Untyped, Histogram, Summary }
```

The kind of a collector's series.

[Source: `std/metrics.xo:157`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L157)

### Family {#Family}

```xo
pub struct Family {
  pub name: Str
  pub help: Str
  pub kind: Int
  pub labels: List[Str]
  pub bounds: List[Float]
  pub series: Mutex[Store]
  pub dropped: Atomic[Int]
  pub reads: List[fn() -> List[Sample] uses sync]
  pub objectives: List[(Float, Float)]
  pub max_age_ms: Int
  pub age_buckets: Int
  pub constrain: List[(Int, fn(Str) -> Str)] = []
  pub consts: List[(Str, Str)] = []
  pub ex: Mutex[Map[Str, Map[Int, Exemplar]]]
}
```

One instrument: kind 0 counter, 1 gauge, 2 histogram, 3 summary, 4
untyped (a reader only);
reads: a scrape time reader (gauge_func, counter_func, collector);
objectives, max_age_ms and age_buckets: a summary's. Internal.

[Source: `std/metrics.xo:163`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L163)

### Registry {#Registry}

```xo
pub struct Registry {
  pub families: Mutex[List[Family]]
  pub dropped: Atomic[Int]
  names: Mutex[Map[Str, Bool]]
  pub prefix: Str = ""
  pub consts: List[(Str, Str)] = []
}
```

A set of instruments. Cloning shares it. Its fields are internal.

[Source: `std/metrics.xo:186`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L186)

#### Registry.wrap {#Registry.wrap}

```xo
pub fn (r: Registry) wrap(prefix: Str = "", labels: Map[Str, Str] = {}) -> Registry
```

The registry with `prefix` put before the name of every instrument made
through it and the constant `labels` on each of its series
(client_golang's WrapRegistererWithPrefix, WrapRegistererWith and
WrapCollectorWith): it shares the registry's instruments, so they are
in its `text()`. Wrapping a wrapped registry puts the new prefix after
the old one, as Go's nested wrappers do, and adds the labels; an
invalid label name, or one the registry has already, is a fault. The
constant labels come before an instrument's own in the exposition,
sorted by name; an instrument with a label of the same name is a fault.

[Source: `std/metrics.xo:271`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L271)

#### Registry.counter {#Registry.counter}

```xo
pub fn (r: Registry) counter(name: Str, help: Str, labels: List[Str] = [], constraints: Map[Str, fn(Str) -> Str] = {}) -> Counter
```

Makes a counter named `name` (a Prometheus name: letters, digits, `_`
and `:`, not starting with a digit) with the label names `labels`. A
second instrument with the same name, an invalid name or label, or
buckets that do not increase is a fault: they are programmer errors,
found at start.

[Source: `std/metrics.xo:290`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L290)

#### Registry.gauge {#Registry.gauge}

```xo
pub fn (r: Registry) gauge(name: Str, help: Str, labels: List[Str] = [], constraints: Map[Str, fn(Str) -> Str] = {}) -> Gauge
```

[Source: `std/metrics.xo:294`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L294)

#### Registry.histogram {#Registry.histogram}

```xo
pub fn (r: Registry) histogram(name: Str, help: Str, labels: List[Str] = [], buckets: List[Float] = latency_buckets(), constraints: Map[Str, fn(Str) -> Str] = {}) -> Histogram
```

[Source: `std/metrics.xo:298`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L298)

#### Registry.summary {#Registry.summary}

```xo
pub fn (r: Registry) summary(name: Str, help: Str, labels: List[Str] = [], objectives: List[(Float, Float)] = [], max_age: Duration = 10m, age_buckets: Int = 5, constraints: Map[Str, fn(Str) -> Str] = {}) -> Summary
```

A summary (Prometheus client_golang's Summary, decision 0411): each
objective (quantile, allowed error) is reported as a `quantile` series
(CKMS targeted quantiles, beorn7/perks), with `_sum` and `_count`. The
quantiles cover the last `max_age` in `age_buckets` steps, aged when a
scrape passes the time (`text(now)`, `handler_at(clock)`): a summary
never scraped with a time keeps every observation.

[Source: `std/metrics.xo:464`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L464)

#### Registry.gauge_func {#Registry.gauge_func}

```xo
pub fn (r: Registry) gauge_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

A gauge (counter) whose value f returns at each scrape (GaugeFunc,
CounterFunc).

[Source: `std/metrics.xo:493`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L493)

#### Registry.counter_func {#Registry.counter_func}

```xo
pub fn (r: Registry) counter_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

[Source: `std/metrics.xo:497`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L497)

#### Registry.untyped_func {#Registry.untyped_func}

```xo
pub fn (r: Registry) untyped_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

A series of no type (`# TYPE name untyped`) whose value f returns at
each scrape (client_golang's UntypedFunc).

[Source: `std/metrics.xo:503`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L503)

#### Registry.collector {#Registry.collector}

```xo
pub fn (r: Registry) collector(name: Str, help: Str, kind: Kind, labels: List[Str], f: fn() -> List[Sample] uses sync)
```

An instrument whose series f returns at each scrape (a Collector, Go's
NewConstMetric, NewConstHistogram and NewConstSummary): one Sample per
series, its values one per label. A gauge or untyped sample's `created`
is ignored: such a series has no start (Go's constructor refuses one).

[Source: `std/metrics.xo:511`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L511)

#### Registry.text {#Registry.text}

```xo
pub fn (r: Registry) text(now: Time? = None) -> Str
```

The text exposition: `# HELP` and `# TYPE` lines and the series,
instruments in the order they were made, series sorted by label
values, histograms as cumulative `_bucket{le=...}`, `_sum` and
`_count`, and `xo_metrics_dropped_total`.

[Source: `std/metrics.xo:815`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L815)

#### Registry.open_metrics {#Registry.open_metrics}

```xo
pub fn (r: Registry) open_metrics(now: Time? = None) -> Str
```

The OpenMetrics 1.0 text exposition (expfmt's MetricFamilyToOpenMetrics,
as promhttp writes it with EnableOpenMetrics): a counter named
`x_total` is the family `x` of type counter, one without the suffix is
`unknown`; untyped series are `unknown`; floats are written with a `.0`
when they would have no point; timestamps are seconds; exemplars follow
their sample (`# {trace_id="1"} 0.5 1520879607.789`); it ends `# EOF`.

[Source: `std/metrics.xo:837`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L837)

#### Registry.protobuf {#Registry.protobuf}

```xo
pub fn (r: Registry) protobuf(now: Time? = None) -> Bytes
```

The protobuf exposition (client_model's MetricFamily messages, each
preceded by its length as a varint: expfmt's FmtProtoDelim), the only
one that carries native histograms. Families and series are as in
`text`, exemplars and created times included.

[Source: `std/metrics.xo:1021`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1021)

#### Registry.handler {#Registry.handler}

```xo
pub fn (r: Registry) handler(offer: List[Compression] = [Compression.Gzip, Compression.Identity], open_metrics: Bool = false) -> fn(http.Request) -> http.Response uses sync
```

A handler answering `text()` as `text/plain; version=0.0.4`:
`router.handle("GET /metrics", reg.handler())`. The body is gzip
compressed (`Content-Encoding: gzip`) when the request accepts gzip and
`offer` has it, as promhttp's handler negotiates (its default offers
gzip and identity); an encoding the request refuses (`q=0`) is not
picked, and identity is the fallback. With `open_metrics` (promhttp's
EnableOpenMetrics), a request whose Accept names
`application/openmetrics-text` gets `open_metrics()`, exemplars
included.

[Source: `std/metrics.xo:1639`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1639)

#### Registry.handler_at {#Registry.handler_at}

```xo
pub fn (r: Registry) handler_at(clock: Clock[clock], offer: List[Compression] = [Compression.Gzip, Compression.Identity], open_metrics: Bool = false) -> fn(http.Request) -> http.Response uses (clock, sync)
```

handler, each scrape passing the clock's time to text (summaries age).

[Source: `std/metrics.xo:1650`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1650)

#### Registry.middleware {#Registry.middleware}

```xo
pub fn (r: Registry) middleware(clock: Clock[clock], label: fn(http.Request) -> Str, sizes: Bool = false, exemplar_of: (fn(http.Request) -> Map[Str, Str])? = None) -> fn(http.Request, http.Next) -> http.Response uses (clock, sync)
```

A middleware (`router.wrap(reg.middleware(clock, label))`) that counts
every request in `http_requests_total{method,route,status}`, times it
in `http_request_seconds{route}` (the default buckets) and tracks
`http_in_flight`. `label` names the route of a request for the `route`
label: pass a function that returns a bounded set (the matched pattern,
or the path with ids cut), never the raw path of an API with ids.

With `exemplar_of`, the labels it gives a request (a trace id; none for
an empty map) are the exemplar of the request's count and latency
(promhttp's WithExemplarFromContext), seen in `open_metrics`.

With `sizes`, it also observes `http_request_size_bytes{route}` (Go's
approximate request size: URL, method, protocol, headers and body) and
`http_response_size_bytes{route}` (the body), as promhttp's
InstrumentHandlerRequestSize and InstrumentHandlerResponseSize, in
`size_buckets()`. A handler returns its whole response, so the time
to the header is `http_request_seconds` (InstrumentHandlerTimeToWriteHeader).

[Source: `std/metrics.xo:1736`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1736)

#### Registry.runtime_collector {#Registry.runtime_collector}

```xo
pub fn (r: Registry) runtime_collector()
```

The runtime's memory as gauges (client_golang's NewGoCollector, for
Xo's runtime): `xo_heap_bytes` (debug.mem_mapped, what the memory
budget measures) and `xo_heap_peak_bytes` (debug.mem_peak), 0 on the Go
backend.

[Source: `std/metrics.xo:1782`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1782)

#### Registry.process_collector {#Registry.process_collector}

```xo
pub fn (r: Registry) process_collector(clock: Clock[clock], namespace: Str = "") -> ProcessCollector uses clock
```

[Source: `std/metrics.xo:1879`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1879)

#### Registry.pid_collector {#Registry.pid_collector}

```xo
pub fn (r: Registry) pid_collector(namespace: Str = "") -> PidCollector
```

[Source: `std/metrics.xo:1923`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1923)

#### Registry.build_info {#Registry.build_info}

```xo
pub fn (r: Registry) build_info(path: Str = "unknown", version: Str = "unknown", checksum: Str = "unknown")
```

`xo_build_info{path,version,checksum} 1` (client_golang's
NewBuildInfoCollector, whose go_build_info reads the main module from
the binary): Xo's binaries hold no module record, so main passes it;
"unknown" for what it leaves out, as Go's.

[Source: `std/metrics.xo:2003`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2003)

#### Registry.client_send {#Registry.client_send}

```xo
pub fn (r: Registry) client_send(clock: Clock[clock]) -> fn(http.Client, http.Request) -> http.Response ! http.ClientErr uses (clock, net.dial, sync)
```

A client send that counts and times each request (promhttp's
InstrumentRoundTripperCounter, InstrumentRoundTripperDuration and
InstrumentRoundTripperInFlight; the returned function is the
RoundTripperFunc): `http_client_requests_total{method,code}` (code is
the status, or `error` when the send failed),
`http_client_request_seconds{method}` and `http_client_in_flight`.

[Source: `std/metrics.xo:2035`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2035)

### Counter {#Counter}

```xo
pub struct Counter {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

A value that only goes up.

[Source: `std/metrics.xo:205`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L205)

#### Counter.inc {#Counter.inc}

```xo
pub fn (c: Counter) inc(values: List[Str] = [])
```

Adds 1 to (or n >= 0 to) the series of the label `values` (one per
label name, in order; a wrong count is a fault). Safe from any task.
A registry holds at most `max_series` (10,000) series per instrument:
a new series past it is dropped and counted in
`xo_metrics_dropped_total`.

[Source: `std/metrics.xo:307`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L307)

#### Counter.add {#Counter.add}

```xo
pub fn (c: Counter) add(n: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:318`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L318)

#### Counter.child {#Counter.child}

```xo
pub fn (c: Counter) child(values0: List[Str] = []) -> CounterChild
```

The child of the series of the label `values` (one per label name; a
wrong count is a fault): the series is made if it is new. Past
`max_series` the child counts into a series nothing exposes, and the drop
is counted in `xo_metrics_dropped_total` as `inc` counts it.

[Source: `std/metrics.xo:410`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L410)

#### Counter.remove {#Counter.remove}

```xo
pub fn (c: Counter) remove(values: List[Str]) -> Bool
```

Removes the series of the label values (DeleteLabelValues): whether
there was one.

[Source: `std/metrics.xo:524`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L524)

#### Counter.reset {#Counter.reset}

```xo
pub fn (c: Counter) reset()
```

Removes every series (Reset).

[Source: `std/metrics.xo:533`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L533)

#### Counter.curry_with {#Counter.curry_with}

```xo
pub fn (c: Counter) curry_with(labels: Map[Str, Str]) -> Counter ! MetricsErr
```

The instrument with the label values in `labels` fixed (client_golang's
CurryWith): its methods then take the values of the other labels, in
their order. It shares the series with the instrument it came from;
`reset` still removes every series. A label curried already or not one
of the instrument's is an error (`label name "x" is already curried`,
`N unknown label(s) found during currying`).

[Source: `std/metrics.xo:554`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L554)

#### Counter.must_curry_with {#Counter.must_curry_with}

```xo
pub fn (c: Counter) must_curry_with(labels: Map[Str, Str]) -> Counter
```

curry_with, with an error as a fault (MustCurryWith).

[Source: `std/metrics.xo:571`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L571)

#### Counter.delete_partial_match {#Counter.delete_partial_match}

```xo
pub fn (c: Counter) delete_partial_match(labels: Map[Str, Str]) -> Int
```

Removes every series whose label values include all of `labels`
(DeletePartialMatch): how many. A label curried on this instrument never
matches (call it on the instrument it was curried from), as in
client_golang.

[Source: `std/metrics.xo:603`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L603)

#### Counter.add_with_exemplar {#Counter.add_with_exemplar}

```xo
pub fn (c: Counter) add_with_exemplar(n: Float, ex: Exemplar, values0: List[Str] = [])
```

add, keeping `ex` (with the value n) as the series' exemplar
(client_golang's ExemplarAdder.AddWithExemplar); an exemplar that
`exemplar` refuses is a fault, as Go's panic.

[Source: `std/metrics.xo:631`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L631)

### Gauge {#Gauge}

```xo
pub struct Gauge {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

A value that goes up and down.

[Source: `std/metrics.xo:212`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L212)

#### Gauge.set {#Gauge.set}

```xo
pub fn (g: Gauge) set(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:340`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L340)

#### Gauge.add {#Gauge.add}

```xo
pub fn (g: Gauge) add(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:354`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L354)

#### Gauge.child {#Gauge.child}

```xo
pub fn (g: Gauge) child(values0: List[Str] = []) -> GaugeChild
```

[Source: `std/metrics.xo:415`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L415)

#### Gauge.remove {#Gauge.remove}

```xo
pub fn (g: Gauge) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:526`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L526)

#### Gauge.reset {#Gauge.reset}

```xo
pub fn (g: Gauge) reset()
```

[Source: `std/metrics.xo:535`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L535)

#### Gauge.curry_with {#Gauge.curry_with}

```xo
pub fn (g: Gauge) curry_with(labels: Map[Str, Str]) -> Gauge ! MetricsErr
```

[Source: `std/metrics.xo:558`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L558)

#### Gauge.must_curry_with {#Gauge.must_curry_with}

```xo
pub fn (g: Gauge) must_curry_with(labels: Map[Str, Str]) -> Gauge
```

[Source: `std/metrics.xo:578`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L578)

#### Gauge.delete_partial_match {#Gauge.delete_partial_match}

```xo
pub fn (g: Gauge) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:605`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L605)

### Histogram {#Histogram}

```xo
pub struct Histogram {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

Observations counted in buckets, with their count and sum.

[Source: `std/metrics.xo:219`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L219)

#### Histogram.observe {#Histogram.observe}

```xo
pub fn (h: Histogram) observe(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:371`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L371)

#### Histogram.child {#Histogram.child}

```xo
pub fn (h: Histogram) child(values0: List[Str] = []) -> HistogramChild
```

[Source: `std/metrics.xo:420`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L420)

#### Histogram.remove {#Histogram.remove}

```xo
pub fn (h: Histogram) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:528`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L528)

#### Histogram.reset {#Histogram.reset}

```xo
pub fn (h: Histogram) reset()
```

[Source: `std/metrics.xo:537`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L537)

#### Histogram.curry_with {#Histogram.curry_with}

```xo
pub fn (h: Histogram) curry_with(labels: Map[Str, Str]) -> Histogram ! MetricsErr
```

[Source: `std/metrics.xo:562`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L562)

#### Histogram.must_curry_with {#Histogram.must_curry_with}

```xo
pub fn (h: Histogram) must_curry_with(labels: Map[Str, Str]) -> Histogram
```

[Source: `std/metrics.xo:585`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L585)

#### Histogram.delete_partial_match {#Histogram.delete_partial_match}

```xo
pub fn (h: Histogram) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:607`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L607)

#### Histogram.observe_with_exemplar {#Histogram.observe_with_exemplar}

```xo
pub fn (h: Histogram) observe_with_exemplar(v: Float, ex: Exemplar, values0: List[Str] = [])
```

observe, keeping `ex` (with the value v) as the exemplar of the bucket
v falls in (ExemplarObserver.ObserveWithExemplar).

[Source: `std/metrics.xo:639`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L639)

### Summary {#Summary}

```xo
pub struct Summary {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

Observations summarized as quantiles (within each objective's error),
with their count and sum.

[Source: `std/metrics.xo:227`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L227)

#### Summary.child {#Summary.child}

```xo
pub fn (s: Summary) child(values0: List[Str] = []) -> SummaryChild
```

[Source: `std/metrics.xo:425`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L425)

#### Summary.observe {#Summary.observe}

```xo
pub fn (s: Summary) observe(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:477`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L477)

#### Summary.remove {#Summary.remove}

```xo
pub fn (s: Summary) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:530`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L530)

#### Summary.reset {#Summary.reset}

```xo
pub fn (s: Summary) reset()
```

[Source: `std/metrics.xo:539`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L539)

#### Summary.curry_with {#Summary.curry_with}

```xo
pub fn (s: Summary) curry_with(labels: Map[Str, Str]) -> Summary ! MetricsErr
```

[Source: `std/metrics.xo:566`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L566)

#### Summary.must_curry_with {#Summary.must_curry_with}

```xo
pub fn (s: Summary) must_curry_with(labels: Map[Str, Str]) -> Summary
```

[Source: `std/metrics.xo:592`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L592)

#### Summary.delete_partial_match {#Summary.delete_partial_match}

```xo
pub fn (s: Summary) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:609`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L609)

### CounterChild {#CounterChild}

```xo
pub struct CounterChild {
  pub s: Series
}
```

A held series (decision 0501, client_golang's WithLabelValues): made
once with `child(values)` and used in a hot loop with no label list,
key or lookup. A child shares the series' cells; cloning one shares them
again; it is safe from any task. `remove` and `reset` detach the series
from the exposition: a child made before keeps counting into the
detached series (take a new one after a remove), as in client_golang.

[Source: `std/metrics.xo:239`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L239)

#### CounterChild.inc {#CounterChild.inc}

```xo
pub fn (c: CounterChild) inc()
```

Adds 1 to (or n >= 0 to) the child's series.

[Source: `std/metrics.xo:431`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L431)

#### CounterChild.add {#CounterChild.add}

```xo
pub fn (c: CounterChild) add(n: Float)
```

[Source: `std/metrics.xo:435`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L435)

### GaugeChild {#GaugeChild}

```xo
pub struct GaugeChild {
  pub s: Series
}
```

[Source: `std/metrics.xo:243`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L243)

#### GaugeChild.set {#GaugeChild.set}

```xo
pub fn (g: GaugeChild) set(v: Float)
```

[Source: `std/metrics.xo:442`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L442)

#### GaugeChild.add {#GaugeChild.add}

```xo
pub fn (g: GaugeChild) add(v: Float)
```

[Source: `std/metrics.xo:446`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L446)

### HistogramChild {#HistogramChild}

```xo
pub struct HistogramChild {
  pub s: Series
  pub bounds: List[Float]
}
```

[Source: `std/metrics.xo:247`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L247)

#### HistogramChild.observe {#HistogramChild.observe}

```xo
pub fn (h: HistogramChild) observe(v: Float)
```

[Source: `std/metrics.xo:450`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L450)

### SummaryChild {#SummaryChild}

```xo
pub struct SummaryChild {
  pub s: Series
  pub objectives: List[(Float, Float)]
}
```

[Source: `std/metrics.xo:252`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L252)

#### SummaryChild.observe {#SummaryChild.observe}

```xo
pub fn (s: SummaryChild) observe(v: Float)
```

[Source: `std/metrics.xo:454`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L454)

### MetricsErr {#MetricsErr}

```xo
pub struct MetricsErr {
  pub msg: Str
}
```

An error of curry_with (client_golang's CurryWith texts).

[Source: `std/metrics.xo:542`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L542)

#### MetricsErr.display {#MetricsErr.display}

```xo
pub fn (e: MetricsErr) display() -> Str
```

[Source: `std/metrics.xo:546`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L546)

### PbLabelPair {#PbLabelPair}

```xo
struct PbLabelPair {
  name: Str? = None
  value: Str? = None
}
```

client_model's messages (metrics.proto), written by pb_* below: std/metrics
encodes them itself (its types are also the Go backend's, which has no
derive Proto codec for a std type file).

[Source: `std/metrics.xo:1059`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1059)

### PbTimestamp {#PbTimestamp}

```xo
struct PbTimestamp {
  seconds: Int = 0
  nanos: Int32 = 0
}
```

[Source: `std/metrics.xo:1064`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1064)

### PbExemplar {#PbExemplar}

```xo
struct PbExemplar {
  label: List[PbLabelPair] = []
  value: Float? = None
  timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1069`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1069)

### PbGauge {#PbGauge}

```xo
struct PbGauge { value: Float? = None }
```

[Source: `std/metrics.xo:1075`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1075)

### PbUntyped {#PbUntyped}

```xo
struct PbUntyped { value: Float? = None }
```

[Source: `std/metrics.xo:1077`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1077)

### PbCounter {#PbCounter}

```xo
struct PbCounter {
  value: Float? = None
  exemplar: PbExemplar? = None
  created_timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1079`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1079)

### PbQuantile {#PbQuantile}

```xo
struct PbQuantile {
  quantile: Float? = None
  value: Float? = None
}
```

[Source: `std/metrics.xo:1085`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1085)

### PbSummary {#PbSummary}

```xo
struct PbSummary {
  sample_count: UInt64? = None
  sample_sum: Float? = None
  quantile: List[PbQuantile] = []
  created_timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1090`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1090)

### PbBucket {#PbBucket}

```xo
struct PbBucket {
  cumulative_count: UInt64? = None
  upper_bound: Float? = None
  exemplar: PbExemplar? = None
}
```

[Source: `std/metrics.xo:1097`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1097)

### PbSpan {#PbSpan}

```xo
struct PbSpan {
  offset: Int32? = None
  length: UInt32? = None
}
```

[Source: `std/metrics.xo:1103`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1103)

### PbHistogram {#PbHistogram}

```xo
struct PbHistogram {
  sample_count: UInt64? = None
  sample_sum: Float? = None
  bucket: List[PbBucket] = []
  schema: Int32? = None
  zero_threshold: Float? = None
  zero_count: UInt64? = None
  negative_span: List[PbSpan] = []
  negative_delta: List[Int] = []
  positive_span: List[PbSpan] = []
  positive_delta: List[Int] = []
  created_timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1108`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1108)

### PbMetric {#PbMetric}

```xo
struct PbMetric {
  label: List[PbLabelPair] = []
  gauge: PbGauge? = None
  counter: PbCounter? = None
  summary: PbSummary? = None
  untyped: PbUntyped? = None
  timestamp_ms: Int? = None
  histogram: PbHistogram? = None
}
```

[Source: `std/metrics.xo:1122`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1122)

### PbFamily {#PbFamily}

```xo
struct PbFamily {
  name: Str? = None
  help: Str? = None
  kind: Int? = None
  metric: List[PbMetric] = []
}
```

[Source: `std/metrics.xo:1132`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1132)

### MultiError {#MultiError}

```xo
pub struct MultiError {
  pub errors: List[MetricsErr] = []
}
```

Errors gathered from several registries (client_golang's MultiError):
`display` is Go's text (`N error(s) occurred:` and a `* ` line each).

[Source: `std/metrics.xo:1506`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1506)

#### MultiError.display {#MultiError.display}

```xo
pub fn (m: MultiError) display() -> Str
```

[Source: `std/metrics.xo:1510`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1510)

#### MultiError.append {#MultiError.append}

```xo
pub fn (var m: MultiError) append(e: MetricsErr)
```

Adds an error (Append).

[Source: `std/metrics.xo:1522`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1522)

### Compression {#Compression}

```xo
pub enum Compression { Identity, Gzip }
```

A content encoding the handler offers (client_golang's promhttp
Compression): the request's Accept-Encoding picks one.

[Source: `std/metrics.xo:1628`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1628)

### ProcessCollector {#ProcessCollector}

```xo
pub struct ProcessCollector {
  pub cpu_ns: Atomic[Int]
  pub max_rss: Atomic[Int]
}
```

The process metrics of client_golang's NewProcessCollector that Xo can
read: `process_cpu_seconds_total` (user and system CPU time),
`process_max_resident_memory_bytes` (the peak resident set; Go reports
the current one, which Proc.usage does not give) and
`process_start_time_seconds`, each prefixed by `namespace_` when
`namespace` is set (ProcessCollectorOpts.Namespace). A scrape time
reader may use only `sync`, and reading the process needs `proc`, so
the values are what the last `update` read: call it before a scrape
or every few seconds from a task.

[Source: `std/metrics.xo:1874`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1874)

#### ProcessCollector.update {#ProcessCollector.update}

```xo
pub fn (pc: ProcessCollector) update(proc: Proc) uses proc
```

Reads the process's CPU time and peak memory for the next scrapes.

[Source: `std/metrics.xo:1892`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1892)

### PidCollector {#PidCollector}

```xo
pub struct PidCollector {
  pub cpu_ms: Atomic[Int]
  pub rss: Atomic[Int]
  pub vsize: Atomic[Int]
  pub start_ms: Atomic[Int]
}
```

Another process's metrics read from /proc (client_golang's process
collector with ProcessCollectorOpts.PidFn, through procfs; Linux only):
`process_cpu_seconds_total`, `process_resident_memory_bytes`,
`process_virtual_memory_bytes` and `process_start_time_seconds`, as of
the last `update(fs, pid)`.

[Source: `std/metrics.xo:1916`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1916)

#### PidCollector.update {#PidCollector.update}

```xo
pub fn (pc: PidCollector) update(fs: Fs, pid: Int) -> () ! MetricsErr uses fs.read
```

Reads /proc/PID/stat, /proc/PID/status and /proc/stat for the next
scrapes. Without /proc (an OS other than Linux) or for a pid with no
process, an error, and the values stay as they were.

[Source: `std/metrics.xo:1940`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1940)

### InstrumentTrace {#InstrumentTrace}

```xo
pub struct InstrumentTrace {
  pub got_conn: (fn(Float) uses sync)? = None
  pub put_idle_conn: (fn(Float) uses sync)? = None
  pub got_first_response_byte: (fn(Float) uses sync)? = None
  pub got_100_continue: (fn(Float) uses sync)? = None
  pub dns_start: (fn(Float) uses sync)? = None
  pub dns_done: (fn(Float) uses sync)? = None
  pub connect_start: (fn(Float) uses sync)? = None
  pub connect_done: (fn(Float) uses sync)? = None
  pub tls_handshake_start: (fn(Float) uses sync)? = None
  pub tls_handshake_done: (fn(Float) uses sync)? = None
  pub wrote_headers: (fn(Float) uses sync)? = None
  pub wrote_request: (fn(Float) uses sync)? = None
}
```

promhttp's InstrumentTrace (decision 0677): an observer for each client
trace event, given the seconds from the request's start to the event;
None leaves the event unobserved. Go's Wait100Continue has no event
here (std/http's TraceEvent leaves it out).

[Source: `std/metrics.xo:2063`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2063)

## Functions

### native_histogram {#native_histogram}

```xo
pub fn native_histogram(count: Int, sum: Float, positive: Map[Int, Int], negative: Map[Int, Int], zero_count: Int, schema: Int, zero_threshold: Float = DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD) -> NativeHistogram ! MetricsErr
```

The native buckets of a histogram sample with `count` observations
summing to `sum`, checked as NewConstNativeHistogram checks them: the
schema in -4 to 8, and the bucket counts (positive, negative and zero)
adding up to `count` (at most `count` when `sum` is NaN).

[Source: `std/metrics.xo:125`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L125)

### registry {#registry}

```xo
pub fn registry() -> Registry
```

A new empty registry. Xo has no program wide state: main makes one and
passes it to what registers or reads instruments.

[Source: `std/metrics.xo:200`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L200)

### latency_buckets {#latency_buckets}

```xo
pub fn latency_buckets() -> List[Float]
```

The buckets of request latencies in seconds: 0.005 to 10.

[Source: `std/metrics.xo:258`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L258)

### plain {#plain}

```xo
fn plain(f: Family, curry: List[(Int, Str)]) -> Bool
```

[Source: `std/metrics.xo:316`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L316)

### counter_add {#counter_add}

```xo
fn counter_add(f: Family, n: Float, values: List[Str])
```

[Source: `std/metrics.xo:331`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L331)

### gauge_set {#gauge_set}

```xo
fn gauge_set(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:348`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L348)

### gauge_add {#gauge_add}

```xo
fn gauge_add(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:362`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L362)

### histogram_observe {#histogram_observe}

```xo
fn histogram_observe(h: Histogram, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:379`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L379)

### summary_observe {#summary_observe}

```xo
fn summary_observe(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:485`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L485)

### exemplar {#exemplar}

```xo
pub fn exemplar(labels: Map[Str, Str], at: Time? = None) -> Exemplar ! MetricsErr
```

An exemplar with the labels (a trace id, say) at the time `at`, checked
as client_golang's newExemplar: each label name valid and at most
EXEMPLAR_MAX_RUNES runes of names and values.

[Source: `std/metrics.xo:614`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L614)

### keep_exemplar {#keep_exemplar}

```xo
fn keep_exemplar(f: Family, values: List[Str], cell: Int, v: Float, ex: Exemplar)
```

[Source: `std/metrics.xo:645`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L645)

### linear_buckets {#linear_buckets}

```xo
pub fn linear_buckets(start: Float, width: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `start`, `width` apart (LinearBuckets); a
count below 1 is a fault.

[Source: `std/metrics.xo:660`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L660)

### exponential_buckets {#exponential_buckets}

```xo
pub fn exponential_buckets(start: Float, factor: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `start`, each `factor` times the one before
(ExponentialBuckets); a count below 1, a start of 0 or less or a factor
of 1 or less is a fault.

[Source: `std/metrics.xo:676`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L676)

### exponential_buckets_range {#exponential_buckets_range}

```xo
pub fn exponential_buckets_range(min: Float, max: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `min` to `max`, growing by one factor
(ExponentialBucketsRange); a count below 1 or a min of 0 or less is a
fault.

[Source: `std/metrics.xo:698`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L698)

### curry_labels {#curry_labels}

```xo
fn curry_labels(f: Family, old: List[(Int, Str)], labels: Map[Str, Str]) -> List[(Int, Str)] ! MetricsErr
```

Go's curryWith over the label names: the new curry list, the old one's
entries kept in label order.

[Source: `std/metrics.xo:715`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L715)

### label_values {#label_values}

```xo
fn label_values(f: Family, curry: List[(Int, Str)], values: List[Str]) -> List[Str]
```

The label values of a call: its values with the curried ones put in
their places and the others constrained (constrainLabelValues); a wrong
count is a fault.

[Source: `std/metrics.xo:741`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L741)

### constrained {#constrained}

```xo
fn constrained(f: Family, i: Int, v: Str) -> Str
```

The value of label i after its constraint, if it has one.

[Source: `std/metrics.xo:765`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L765)

### delete_partial {#delete_partial}

```xo
fn delete_partial(f: Family, curry: List[(Int, Str)], labels: Map[Str, Str]) -> Int
```

Go's deleteByLabels with matchPartialLabels: the series whose values
hold every pair of labels, none of them curried here, removed.

[Source: `std/metrics.xo:776`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L776)

### om_num {#om_num}

```xo
fn om_num(v: Float) -> Str
```

writeOpenMetricsFloat.

[Source: `std/metrics.xo:857`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L857)

### om_exemplar {#om_exemplar}

```xo
fn om_exemplar(e: Exemplar?) -> Str
```

[Source: `std/metrics.xo:874`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L874)

### summary_quantiles {#summary_quantiles}

```xo
fn summary_quantiles(f: Family, s: Series, now_ms: Int) -> List[Float]
```

A summary series' quantile values, one per objective, aged to now_ms
when it is set.

[Source: `std/metrics.xo:896`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L896)

### expose_parts_summary {#expose_parts_summary}

```xo
fn expose_parts_summary(f: Family, s: Series, now_ms: Int) -> List[Str]
```

A summary series' quantile lines in OpenMetrics.

[Source: `std/metrics.xo:916`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L916)

### om_family {#om_family}

```xo
fn om_family(f: Family, now_ms: Int) -> List[Str]
```

[Source: `std/metrics.xo:925`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L925)

### uvarint {#uvarint}

```xo
fn uvarint(var b: BytesBuilder, n0: Int)
```

[Source: `std/metrics.xo:1047`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1047)

### pb_key {#pb_key}

```xo
fn pb_key(var b: BytesBuilder, field: Int, wt: Int)
```

A protobuf writer: a field's key, varints (a negative Int as its 64 bit
two's complement, as Go's int64), zigzag, doubles and messages.

[Source: `std/metrics.xo:1141`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1141)

### pb_varint {#pb_varint}

```xo
fn pb_varint(var b: BytesBuilder, field: Int, v: Int)
```

[Source: `std/metrics.xo:1145`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1145)

### zigzag {#zigzag}

```xo
fn zigzag(v: Int) -> Int
```

[Source: `std/metrics.xo:1157`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1157)

### pb_double {#pb_double}

```xo
fn pb_double(var b: BytesBuilder, field: Int, v: Float)
```

[Source: `std/metrics.xo:1161`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1161)

### pb_bytes {#pb_bytes}

```xo
fn pb_bytes(var b: BytesBuilder, field: Int, data: Bytes)
```

[Source: `std/metrics.xo:1166`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1166)

### pb_packed_zigzag {#pb_packed_zigzag}

```xo
fn pb_packed_zigzag(var b: BytesBuilder, field: Int, vs: List[Int])
```

A packed repeated field of zigzag varints (sint64).

[Source: `std/metrics.xo:1173`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1173)

### pb_enc_labels {#pb_enc_labels}

```xo
fn pb_enc_labels(var b: BytesBuilder, field: Int, ls: List[PbLabelPair])
```

[Source: `std/metrics.xo:1184`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1184)

### pb_enc_time {#pb_enc_time}

```xo
fn pb_enc_time(var b: BytesBuilder, field: Int, t: PbTimestamp?)
```

[Source: `std/metrics.xo:1197`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1197)

### pb_enc_exemplar {#pb_enc_exemplar}

```xo
fn pb_enc_exemplar(var b: BytesBuilder, field: Int, e: PbExemplar?)
```

[Source: `std/metrics.xo:1210`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1210)

### pb_enc_spans {#pb_enc_spans}

```xo
fn pb_enc_spans(var b: BytesBuilder, field: Int, spans: List[PbSpan])
```

[Source: `std/metrics.xo:1222`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1222)

### pb_enc_metric {#pb_enc_metric}

```xo
fn pb_enc_metric(m: PbMetric) -> Bytes
```

[Source: `std/metrics.xo:1235`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1235)

### pb_enc_family {#pb_enc_family}

```xo
fn pb_enc_family(f: PbFamily) -> Bytes
```

[Source: `std/metrics.xo:1323`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1323)

### pb_time {#pb_time}

```xo
fn pb_time(t: Time?) -> PbTimestamp?
```

[Source: `std/metrics.xo:1340`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1340)

### pb_exemplar {#pb_exemplar}

```xo
fn pb_exemplar(e: Exemplar?) -> PbExemplar?
```

[Source: `std/metrics.xo:1351`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1351)

### pb_labels {#pb_labels}

```xo
fn pb_labels(f: Family, values: List[Str]) -> List[PbLabelPair]
```

[Source: `std/metrics.xo:1364`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1364)

### pb_spans {#pb_spans}

```xo
fn pb_spans(buckets: Map[Int, Int]) -> (List[PbSpan], List[Int])
```

makeBucketsFromMap: spans (a gap of more than two buckets starts a new
one, smaller gaps are empty buckets) and the count deltas.

[Source: `std/metrics.xo:1374`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1374)

### pb_family {#pb_family}

```xo
fn pb_family(f: Family, now_ms: Int) -> PbFamily
```

[Source: `std/metrics.xo:1405`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1405)

### gather {#gather}

```xo
pub fn gather(registries: List[Registry], now: Time? = None) -> (Str, MultiError)
```

The text exposition of several registries as one scrape (client_golang's
Gatherers): families of one name are merged, the first of a name giving
its help and type
appear. A family whose help or
type differs from the first of its name is left out, and so is a series
whose label pairs (constant labels included) another registry gave
already: each is an error, with Go's texts, and the rest is still
gathered, so the text and the errors come back together. As Go's
Gather, the families are sorted by name and a family's series by their
label values (a series with fewer labels first). The registries'
`xo_metrics_dropped_total` are summed into one series.

[Source: `std/metrics.xo:1537`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1537)

### kind_name {#kind_name}

```xo
fn kind_name(kind: Int) -> Str
```

The type word of a family kind in the exposition.

[Source: `std/metrics.xo:1599`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1599)

### series_pairs {#series_pairs}

```xo
fn series_pairs(f: Family, key: Str) -> List[(Str, Str)]
```

The pairs of a series, constant labels included, sorted by name.

[Source: `std/metrics.xo:1604`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1604)

### sort_key {#sort_key}

```xo
fn sort_key(f: Family, key: Str) -> Str
```

Go's MetricSorter as a key: the label count, then the values in label
name order.

[Source: `std/metrics.xo:1615`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1615)

### series_id {#series_id}

```xo
fn series_id(f: Family, key: Str) -> Str
```

A series' label pairs, constant ones included, sorted by name: what
makes two registries' series the same (Go's checkMetricConsistency).

[Source: `std/metrics.xo:1622`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1622)

### wants_pb {#wants_pb}

```xo
fn wants_pb(req: http.Request) -> Bool
```

Whether the scraper asks for the protobuf exposition first: Prometheus
lists it first in Accept when native histograms are on.

[Source: `std/metrics.xo:1663`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1663)

### wants_om {#wants_om}

```xo
fn wants_om(req: http.Request) -> Bool
```

[Source: `std/metrics.xo:1668`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1668)

### encoded {#encoded}

```xo
fn encoded(req: http.Request, offer: List[Compression], body: Bytes, om: Bool) -> http.Response
```

The response with the body in the encoding negotiated for req.

[Source: `std/metrics.xo:1673`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1673)

### encoded_as {#encoded_as}

```xo
fn encoded_as(req: http.Request, offer: List[Compression], body: Bytes, ct: Str) -> http.Response
```

[Source: `std/metrics.xo:1677`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1677)

### negotiate {#negotiate}

```xo
fn negotiate(accept: Str, offer: List[Compression]) -> Compression
```

The offered encoding with the highest q in an Accept-Encoding value
(gddo's NegotiateContentEncoding, which promhttp uses): the first offer
on a tie, `*` matching any, identity when nothing else is acceptable.

[Source: `std/metrics.xo:1687`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1687)

### runtime_one {#runtime_one}

```xo
fn runtime_one(r: Registry, name: Str, help: Str, kind: Kind, stat: Str)
```

A collector of one sample from debug.runtime_stat(stat), none when the
runtime does not keep it now (so a dashboard reads no 0 as a fact).

[Source: `std/metrics.xo:1816`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1816)

### runtime {#runtime}

```xo
pub fn runtime(r: Registry, heap_counts: Bool = false)
```

Registers the runtime's metrics on r (decision 0638 step 3; Go's
runtime/metrics and the Prometheus Go client's collector, for Xo's
runtime), each read at scrape time:

- memory: `xo_heap_mapped_bytes` (debug.mem_mapped, what the memory
  budget measures), `xo_heap_peak_bytes` (debug.mem_peak),
  `xo_memory_total_bytes` (debug.mem_total; no sample when unknown);
- always kept: `xo_tasks_live`, `xo_threads_workers`, `xo_heap_chunks`,
  `xo_heap_cache_bytes`, `xo_fds_open`, `xo_timers_pending`;
- counters while `XO_RTSTATS` is on (no sample when off):
  `xo_sched_spawns_total`, `xo_sched_steals_total`,
  `xo_sched_wakes_total`, `xo_sched_parks_total`, `xo_lock_slow_total`,
  `xo_net_reads_total`, `xo_net_writes_total`, `xo_net_again_total`,
  `xo_poll_returns_total`, `xo_poll_events_total`, `xo_poll_wakes_total`;
- with `heap_counts` (which turns the heap's allocation counting on,
  2 to 3% on allocation heavy programs), or while it counts anyway:
  `xo_heap_allocs_total` and `xo_heap_frees_total` (since counting
  began) and `xo_heap_live_objects` (only when it counted from the
  start, so the figure is exact).

[Source: `std/metrics.xo:1844`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1844)

### pid_from_file {#pid_from_file}

```xo
pub fn pid_from_file(fs: Fs, path: Str) -> Int ! MetricsErr uses fs.read
```

The pid in a pid file, as client_golang's NewPidFileFn reads it: the
file's text, trimmed, as an Int.

[Source: `std/metrics.xo:1900`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1900)

### proc_text {#proc_text}

```xo
fn proc_text(fs: Fs, path: Str) -> Str ! MetricsErr uses fs.read
```

[Source: `std/metrics.xo:1953`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1953)

### parse_proc_stat {#parse_proc_stat}

```xo
fn parse_proc_stat(text: Str) -> (Int, Int, Int, Int) ! MetricsErr
```

/proc/PID/stat's utime, stime and starttime (clock ticks, 100 a second
as procfs takes them) and vsize (bytes): the fields after the command,
whose parentheses may hold spaces.

[Source: `std/metrics.xo:1963`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1963)

### parse_btime {#parse_btime}

```xo
fn parse_btime(text: Str) -> Int ! MetricsErr
```

The boot time (btime) of /proc/stat in seconds.

[Source: `std/metrics.xo:1975`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1975)

### parse_vmrss {#parse_vmrss}

```xo
fn parse_vmrss(text: Str) -> Int ! MetricsErr
```

VmRSS of /proc/PID/status in bytes (its kB times 1024).

[Source: `std/metrics.xo:1987`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1987)

### size_buckets {#size_buckets}

```xo
pub fn size_buckets() -> List[Float]
```

Byte size buckets, 100 to 100 MB by tens (exponential_buckets(100, 10, 7)).

[Source: `std/metrics.xo:2010`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2010)

### request_size {#request_size}

```xo
fn request_size(req: http.Request) -> Int
```

Go's computeApproximateRequestSize: the request URI (the path, and the
query as `?k=v&...`), method, protocol (counted as HTTP/1.1), header
names and values, and the body.

[Source: `std/metrics.xo:2017`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2017)

### instrument_round_tripper_trace {#instrument_round_tripper_trace}

```xo
pub fn instrument_round_tripper_trace(it: InstrumentTrace, clock: Clock[clock]) -> fn(http.Client, http.Request) -> http.Response ! http.ClientErr uses (clock, net.dial, sync)
```

A client send whose request traces its exchange into it (promhttp's
InstrumentRoundTripperTrace, decision 0677; the returned function is
the RoundTripperFunc): each event's observer gets the seconds from
clock.now() at the send's start to the event's at. An event's at is the
wall clock's, so clock is the system's (a fake clock's start is not on
the same scale). The observers run when send returns (std/http's
delivery), not during the exchange.

[Source: `std/metrics.xo:2085`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2085)

### valid_name {#valid_name}

```xo
fn valid_name(s: Str, colon: Bool) -> Bool
```

[Source: `std/metrics.xo:2116`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2116)

### make {#make}

```xo
fn make(r: Registry, kind: Int, name0: Str, help: Str, labels: List[Str], bounds: List[Float], reads: List[fn() -> List[Sample] uses sync] = [], objectives: List[(Float, Float)] = [], max_age_ms: Int = 0, age_buckets: Int = 0, constraints: Map[Str, fn(Str) -> Str] = {}) -> Family
```

[Source: `std/metrics.xo:2131`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2131)

### summary_add {#summary_add}

```xo
fn summary_add(x: Series, objs: List[(Float, Float)], v: Float)
```

One observation into the quantile buffer, the count and the sum of x.

[Source: `std/metrics.xo:2178`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2178)

### remove_series {#remove_series}

```xo
fn remove_series(f: Family, values: List[Str]) -> Bool
```

Removes the series of values from f: whether there was one.

[Source: `std/metrics.xo:2195`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2195)

### reset_series {#reset_series}

```xo
fn reset_series(f: Family)
```

[Source: `std/metrics.xo:2220`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2220)

### key_of {#key_of}

```xo
fn key_of(values: List[Str]) -> Str
```

The key of a series' label values: one label's value itself (what join
gives, without the copy), else the values joined with SEP.

[Source: `std/metrics.xo:2227`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2227)

### series_snapshot {#series_snapshot}

```xo
pub fn series_snapshot(f: Family) -> Map[Str, Series]
```

f's series by key, a copy taken under the share: the scrape's and
std/otlp's view. Internal.

[Source: `std/metrics.xo:2233`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2233)

### qstream_new {#qstream_new}

```xo
fn qstream_new() -> QStream
```

[Source: `std/metrics.xo:2246`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2246)

### qstate_new {#qstate_new}

```xo
fn qstate_new(k: Int) -> QState
```

[Source: `std/metrics.xo:2248`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2248)

### qdrain {#qdrain}

```xo
fn qdrain(var st: QState, objs: List[(Float, Float)])
```

Moves st's hot buffer into every stream, in the order observed (each
stream gets the qinsert calls an observation used to make at once);
the count is cleared last, so a fault leaves the buffer to drain again.

[Source: `std/metrics.xo:2263`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2263)

### qsort {#qsort}

```xo
fn qsort(var s: QStream)
```

perks' maybeSort: s.b sorted in place by Go's sort.Sort, once per
run of inserts.

[Source: `std/metrics.xo:2282`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2282)

### gs_swap {#gs_swap}

```xo
fn gs_swap(var xs: List[Float], i: Int, j: Int)
```

[Source: `std/metrics.xo:2297`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2297)

### ieee_lt {#ieee_lt}

```xo
fn ieee_lt(a: Float, b: Float) -> Bool
```

Go's IEEE a \< b: false when either is NaN (Xo's `<` is the total
order, NaN greatest; core 822).

[Source: `std/metrics.xo:2305`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2305)

### gs_less {#gs_less}

```xo
fn gs_less(xs: List[Float], i: Int, j: Int) -> Bool
```

[Source: `std/metrics.xo:2307`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2307)

### go_sort_floats {#go_sort_floats}

```xo
fn go_sort_floats(var xs: List[Float])
```

Go's sort.Sort of xs with Less xs[i] \< xs[j].

[Source: `std/metrics.xo:2310`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2310)

### gs_insertion {#gs_insertion}

```xo
fn gs_insertion(var xs: List[Float], a: Int, b: Int)
```

[Source: `std/metrics.xo:2318`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2318)

### gs_sift_down {#gs_sift_down}

```xo
fn gs_sift_down(var xs: List[Float], lo: Int, hi: Int, first: Int)
```

[Source: `std/metrics.xo:2328`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2328)

### gs_heap {#gs_heap}

```xo
fn gs_heap(var xs: List[Float], a: Int, b: Int)
```

[Source: `std/metrics.xo:2346`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2346)

### gs_pdq {#gs_pdq}

```xo
fn gs_pdq(var xs: List[Float], a0: Int, b0: Int, limit0: Int)
```

[Source: `std/metrics.xo:2361`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2361)

### gs_partition {#gs_partition}

```xo
fn gs_partition(var xs: List[Float], a: Int, b: Int, pivot: Int) -> (Int, Bool)
```

[Source: `std/metrics.xo:2413`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2413)

### gs_partition_equal {#gs_partition_equal}

```xo
fn gs_partition_equal(var xs: List[Float], a: Int, b: Int, pivot: Int) -> Int
```

[Source: `std/metrics.xo:2440`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2440)

### gs_partial_insertion {#gs_partial_insertion}

```xo
fn gs_partial_insertion(var xs: List[Float], a: Int, b: Int) -> Bool
```

[Source: `std/metrics.xo:2457`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2457)

### gs_break_patterns {#gs_break_patterns}

```xo
fn gs_break_patterns(var xs: List[Float], a: Int, b: Int)
```

[Source: `std/metrics.xo:2488`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2488)

### gs_choose_pivot {#gs_choose_pivot}

```xo
fn gs_choose_pivot(var xs: List[Float], a: Int, b: Int) -> (Int, Int)
```

(pivot, hint): hint 0 unknown, 1 increasing, 2 decreasing.

[Source: `std/metrics.xo:2509`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2509)

### gs_median {#gs_median}

```xo
fn gs_median(xs: List[Float], a0: Int, b0: Int, c0: Int, swaps0: Int) -> (Int, Int)
```

order2 then median: the index of the median of xs[a], xs[b], xs[c]
and the swap count after it.

[Source: `std/metrics.xo:2540`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2540)

### gs_reverse {#gs_reverse}

```xo
fn gs_reverse(var xs: List[Float], a: Int, b: Int)
```

[Source: `std/metrics.xo:2551`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2551)

### qf {#qf}

```xo
fn qf(objs: List[(Float, Float)], n: Float, r: Float) -> Float
```

NewTargeted's invariant: the allowed rank error at rank r.

[Source: `std/metrics.xo:2562`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2562)

### qinsert {#qinsert}

```xo
fn qinsert(var s: QStream, v: Float, objs: List[(Float, Float)])
```

[Source: `std/metrics.xo:2573`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2573)

### qflush {#qflush}

```xo
fn qflush(var s: QStream, objs: List[(Float, Float)])
```

[Source: `std/metrics.xo:2581`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2581)

### qcompress {#qcompress}

```xo
fn qcompress(l: List[QSample], n: Float, objs: List[(Float, Float)]) -> List[QSample]
```

[Source: `std/metrics.xo:2616`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2616)

### qquery {#qquery}

```xo
fn qquery(var s: QStream, q: Float, objs: List[(Float, Float)]) -> Float
```

The q quantile of s (NaN when it holds nothing): perks' Query.

[Source: `std/metrics.xo:2649`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2649)

### qrotate {#qrotate}

```xo
fn qrotate(var st: QState, now_ms: Int, max_age_ms: Int)
```

Rotates st's streams whose time ran out by now_ms (client_golang's
maybeRotateStreams), each step max_age / age_buckets.

[Source: `std/metrics.xo:2682`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2682)

### new_series {#new_series}

```xo
fn new_series(values: List[Str], nb: Int, kind: Int, age_buckets: Int) -> Series
```

A series of the label values with nb buckets (kind 3 gets its quantile
streams).

[Source: `std/metrics.xo:2707`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2707)

### child_series {#child_series}

```xo
fn child_series(f: Family, values: List[Str]) -> Series
```

The series of a child: the registered one, or, past the limit, one
nothing exposes (the drop is counted).

[Source: `std/metrics.xo:2718`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2718)

### series_of {#series_of}

```xo
fn series_of(f: Family, values: List[Str]) -> Series?
```

The series of the label values, made on first use; None when the
instrument holds MAX_SERIES already (counted as dropped).

[Source: `std/metrics.xo:2727`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2727)

### cells_of {#cells_of}

```xo
fn cells_of(f: Family, values: List[Str]) -> List[Atomic[Int]]?
```

The cells of the label values' series (series_of): a hit takes only
the cells from the map, so it shares and releases one list where the
whole Series was three, each an atomic count of a shared list
(2026-11-07: the Series' drop was 16% of bench/perf/metrics counter).

[Source: `std/metrics.xo:2780`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2780)

### counter_cells_add {#counter_cells_add}

```xo
fn counter_cells_add(cells: List[Atomic[Int]], n: Float)
```

Adds n >= 0 to a counter's cells: a whole n below 2^64 to cell 1, an
unsigned 64-bit count that wraps (unused by a counter otherwise), else
to cell 0's float with a compare and swap loop: client_golang's valInt
(a uint64 that wraps) and valBits; the value is their sum. Whole adds
went to the float from 2^53, so fractions after a 9e+17 rounded unlike
Go; then with a 2^63 limit and a plain Int add, 6e17 + 9e18 faulted
as an Int overflow (metricsfuzz seeds 3 and 7, task #261).

[Source: `std/metrics.xo:2807`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2807)

### unsigned_float {#unsigned_float}

```xo
fn unsigned_float(x: Int) -> Float
```

x's 64 bits read as an unsigned number, rounded once (Go's
float64(uint64)): halved with its low bit kept as a sticky bit, then
doubled, for x past Int.max.

[Source: `std/metrics.xo:2823`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2823)

### counter_value {#counter_value}

```xo
fn counter_value(cells: List[Atomic[Int]]) -> Float
```

A counter's value: cell 0's float plus cell 1's whole part.

[Source: `std/metrics.xo:2831`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2831)

### hit_add {#hit_add}

```xo
fn hit_add(f: Family, values: List[Str], counter: Bool, d: Float) -> Bool
```

Adds d to the label values' series (a counter's cells, else cell 0) when it exists, under
the share of with_read: the cells are read in place, so a hit shares
and releases no list (an atomic count each on a shared map: two of the
five atomic updates of a Counter.inc, 2026-11-08). False when there is
no such series yet or the label count is wrong (series_of then makes
the series or faults).

[Source: `std/metrics.xo:2841`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2841)

### load {#load}

```xo
fn load(a: Atomic[Int]) -> Float
```

The float whose bits a holds (the cells hold bits: the native
backends' atomics are integers).

[Source: `std/metrics.xo:2881`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2881)

### add_float {#add_float}

```xo
fn add_float(a: Atomic[Int], d: Float)
```

a.set(a.get() + d), atomically.

[Source: `std/metrics.xo:2886`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2886)

### histogram_add {#histogram_add}

```xo
fn histogram_add(cells: List[Atomic[Int]], bounds: List[Float], v: Float)
```

One observation into the first bucket that holds v (client_golang's
findBucket: the cells count one bucket each and a scrape adds them up),
the count and the sum.

[Source: `std/metrics.xo:2898`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2898)

### bucket_of {#bucket_of}

```xo
fn bucket_of(bounds: List[Float], v: Float) -> Int
```

The first bucket of bounds that holds v (bounds.len() when none does).

[Source: `std/metrics.xo:2903`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2903)

### histogram_cell_add {#histogram_cell_add}

```xo
fn histogram_cell_add(cells: List[Atomic[Int]], i: Int, nb: Int, v: Float)
```

histogram_add with its bucket i of nb found.

[Source: `std/metrics.xo:2912`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2912)

### num {#num}

```xo
fn num(v: Float) -> Str
```

A number as client_golang's text format writes it (expfmt writeFloat):
NaN, +Inf and -Inf, any zero as 0, else Go's shortest 'g' (1e+06,
123456, 1.2e-05). It printed whole numbers in full (800000000 for
8e+08) and every finite value past 1e300 as +Inf (metricsfuzz, task
#261).

[Source: `std/metrics.xo:2925`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2925)

### escape_label {#escape_label}

```xo
fn escape_label(s: Str) -> Str
```

[Source: `std/metrics.xo:2938`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2938)

### escape_help {#escape_help}

```xo
fn escape_help(s: Str) -> Str
```

[Source: `std/metrics.xo:2942`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2942)

### sample_lines {#sample_lines}

```xo
fn sample_lines(f: Family, x: Sample) -> List[Str]
```

The lines of a collector's sample, by the family's kind, each with the
sample's timestamp in milliseconds if it has one.

[Source: `std/metrics.xo:2948`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2948)

### head {#head}

```xo
fn head(name: Str, consts: List[(Str, Str)], labels: List[Str], values: List[Str], extra: Str) -> Str
```

name{l1="v1",l2="v2"} with extra (already formatted pairs) appended.

[Source: `std/metrics.xo:2975`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2975)

### expose {#expose}

```xo
fn expose(f: Family, now_ms: Int) -> List[Str]
```

A family's lines. As client_golang's Gather (internal
NormalizeMetricFamilies drops a family with no metrics), a family with
no series prints nothing, not even `# HELP` and `# TYPE`: a vec no
child of which was made, or a read that gave no samples. An instrument
without labels has its one series from the start, as Go's NewCounter
and NewHistogram: it prints its zero values before the first update.

[Source: `std/metrics.xo:2995`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2995)

### expose_parts {#expose_parts}

```xo
fn expose_parts(f: Family, now_ms: Int) -> List[(Str, List[Str])]
```

[Source: `std/metrics.xo:3006`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L3006)

### expose_series {#expose_series}

```xo
fn expose_series(f: Family, now_ms: Int) -> List[Str]
```

A family's series lines (expose_parts flattened).

[Source: `std/metrics.xo:3060`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L3060)
