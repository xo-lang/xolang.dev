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

[Source: `std/metrics.xo:111`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L111)

### NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO {#NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO}

```xo
pub const NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO: Float = -1.0
```

client_golang's NativeHistogramZeroThresholdZero: a zero threshold of
0 (a threshold of 0 itself picks the default in Go's options).

[Source: `std/metrics.xo:115`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L115)

### EXEMPLAR_MAX_RUNES {#EXEMPLAR_MAX_RUNES}

```xo
pub const EXEMPLAR_MAX_RUNES: Int = 128
```

The most runes an exemplar's label names and values hold together
(client_golang's ExemplarMaxRunes).

[Source: `std/metrics.xo:150`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L150)

### PROTOBUF_TYPE {#PROTOBUF_TYPE}

```xo
pub const PROTOBUF_TYPE: Str = "application/vnd.google.protobuf; proto=io.prometheus.client.MetricFamily; encoding=delimited"
```

The Accept and Content-Type of the protobuf exposition.

[Source: `std/metrics.xo:1038`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1038)

### SEP {#SEP}

```xo
const SEP = "\x1f"
```

[Source: `std/metrics.xo:2027`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2027)

### MAX_SERIES {#MAX_SERIES}

```xo
const MAX_SERIES = 10000
```

[Source: `std/metrics.xo:2029`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2029)

### QBUF {#QBUF}

```xo
const QBUF = 500
```

perks' buffer size: a stream merges its buffer when it holds this many.

[Source: `std/metrics.xo:2158`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2158)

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

[Source: `std/metrics.xo:26`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L26)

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

[Source: `std/metrics.xo:37`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L37)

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

[Source: `std/metrics.xo:45`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L45)

### QStream {#QStream}

```xo
pub struct QStream {
  pub l: List[QSample]
  pub b: List[Float]
  pub n: Float
}
```

[Source: `std/metrics.xo:51`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L51)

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

[Source: `std/metrics.xo:61`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L61)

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

[Source: `std/metrics.xo:81`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L81)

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

[Source: `std/metrics.xo:102`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L102)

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

[Source: `std/metrics.xo:142`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L142)

### Kind {#Kind}

```xo
pub enum Kind { Counter, Gauge, Untyped, Histogram, Summary }
```

The kind of a collector's series.

[Source: `std/metrics.xo:153`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L153)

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

[Source: `std/metrics.xo:159`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L159)

### Registry {#Registry}

```xo
pub struct Registry {
  pub families: Mutex[List[Family]]
  pub dropped: Atomic[Int]
  pub prefix: Str = ""
  pub consts: List[(Str, Str)] = []
}
```

A set of instruments. Cloning shares it. Its fields are internal.

[Source: `std/metrics.xo:182`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L182)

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

[Source: `std/metrics.xo:264`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L264)

#### Registry.counter {#Registry.counter}

```xo
pub fn (r: Registry) counter(name: Str, help: Str, labels: List[Str] = [], constraints: Map[Str, fn(Str) -> Str] = {}) -> Counter
```

Makes a counter named `name` (a Prometheus name: letters, digits, `_`
and `:`, not starting with a digit) with the label names `labels`. A
second instrument with the same name, an invalid name or label, or
buckets that do not increase is a fault: they are programmer errors,
found at start.

[Source: `std/metrics.xo:283`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L283)

#### Registry.gauge {#Registry.gauge}

```xo
pub fn (r: Registry) gauge(name: Str, help: Str, labels: List[Str] = [], constraints: Map[Str, fn(Str) -> Str] = {}) -> Gauge
```

[Source: `std/metrics.xo:287`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L287)

#### Registry.histogram {#Registry.histogram}

```xo
pub fn (r: Registry) histogram(name: Str, help: Str, labels: List[Str] = [], buckets: List[Float] = latency_buckets(), constraints: Map[Str, fn(Str) -> Str] = {}) -> Histogram
```

[Source: `std/metrics.xo:291`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L291)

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

[Source: `std/metrics.xo:457`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L457)

#### Registry.gauge_func {#Registry.gauge_func}

```xo
pub fn (r: Registry) gauge_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

A gauge (counter) whose value f returns at each scrape (GaugeFunc,
CounterFunc).

[Source: `std/metrics.xo:486`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L486)

#### Registry.counter_func {#Registry.counter_func}

```xo
pub fn (r: Registry) counter_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

[Source: `std/metrics.xo:490`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L490)

#### Registry.untyped_func {#Registry.untyped_func}

```xo
pub fn (r: Registry) untyped_func(name: Str, help: Str, f: fn() -> Float uses sync)
```

A series of no type (`# TYPE name untyped`) whose value f returns at
each scrape (client_golang's UntypedFunc).

[Source: `std/metrics.xo:496`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L496)

#### Registry.collector {#Registry.collector}

```xo
pub fn (r: Registry) collector(name: Str, help: Str, kind: Kind, labels: List[Str], f: fn() -> List[Sample] uses sync)
```

An instrument whose series f returns at each scrape (a Collector, Go's
NewConstMetric, NewConstHistogram and NewConstSummary): one Sample per
series, its values one per label. A gauge or untyped sample's `created`
is ignored: such a series has no start (Go's constructor refuses one).

[Source: `std/metrics.xo:504`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L504)

#### Registry.text {#Registry.text}

```xo
pub fn (r: Registry) text(now: Time? = None) -> Str
```

The text exposition: `# HELP` and `# TYPE` lines and the series,
instruments in the order they were made, series sorted by label
values, histograms as cumulative `_bucket{le=...}`, `_sum` and
`_count`, and `xo_metrics_dropped_total`.

[Source: `std/metrics.xo:808`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L808)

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

[Source: `std/metrics.xo:830`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L830)

#### Registry.protobuf {#Registry.protobuf}

```xo
pub fn (r: Registry) protobuf(now: Time? = None) -> Bytes
```

The protobuf exposition (client_model's MetricFamily messages, each
preceded by its length as a varint: expfmt's FmtProtoDelim), the only
one that carries native histograms. Families and series are as in
`text`, exemplars and created times included.

[Source: `std/metrics.xo:1014`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1014)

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

[Source: `std/metrics.xo:1632`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1632)

#### Registry.handler_at {#Registry.handler_at}

```xo
pub fn (r: Registry) handler_at(clock: Clock[clock], offer: List[Compression] = [Compression.Gzip, Compression.Identity], open_metrics: Bool = false) -> fn(http.Request) -> http.Response uses (clock, sync)
```

handler, each scrape passing the clock's time to text (summaries age).

[Source: `std/metrics.xo:1643`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1643)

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

[Source: `std/metrics.xo:1729`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1729)

#### Registry.runtime_collector {#Registry.runtime_collector}

```xo
pub fn (r: Registry) runtime_collector()
```

The runtime's memory as gauges (client_golang's NewGoCollector, for
Xo's runtime): `xo_heap_bytes` (debug.mem_mapped, what the memory
budget measures) and `xo_heap_peak_bytes` (debug.mem_peak), 0 on the Go
backend.

[Source: `std/metrics.xo:1775`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1775)

#### Registry.process_collector {#Registry.process_collector}

```xo
pub fn (r: Registry) process_collector(clock: Clock[clock], namespace: Str = "") -> ProcessCollector uses clock
```

[Source: `std/metrics.xo:1794`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1794)

#### Registry.pid_collector {#Registry.pid_collector}

```xo
pub fn (r: Registry) pid_collector(namespace: Str = "") -> PidCollector
```

[Source: `std/metrics.xo:1838`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1838)

#### Registry.build_info {#Registry.build_info}

```xo
pub fn (r: Registry) build_info(path: Str = "unknown", version: Str = "unknown", checksum: Str = "unknown")
```

`xo_build_info{path,version,checksum} 1` (client_golang's
NewBuildInfoCollector, whose go_build_info reads the main module from
the binary): Xo's binaries hold no module record, so main passes it;
"unknown" for what it leaves out, as Go's.

[Source: `std/metrics.xo:1918`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1918)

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

[Source: `std/metrics.xo:1950`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1950)

### Counter {#Counter}

```xo
pub struct Counter {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

A value that only goes up.

[Source: `std/metrics.xo:198`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L198)

#### Counter.inc {#Counter.inc}

```xo
pub fn (c: Counter) inc(values: List[Str] = [])
```

Adds 1 to (or n >= 0 to) the series of the label `values` (one per
label name, in order; a wrong count is a fault). Safe from any task.
A registry holds at most `max_series` (10,000) series per instrument:
a new series past it is dropped and counted in
`xo_metrics_dropped_total`.

[Source: `std/metrics.xo:300`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L300)

#### Counter.add {#Counter.add}

```xo
pub fn (c: Counter) add(n: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:311`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L311)

#### Counter.child {#Counter.child}

```xo
pub fn (c: Counter) child(values0: List[Str] = []) -> CounterChild
```

The child of the series of the label `values` (one per label name; a
wrong count is a fault): the series is made if it is new. Past
`max_series` the child counts into a series nothing exposes, and the drop
is counted in `xo_metrics_dropped_total` as `inc` counts it.

[Source: `std/metrics.xo:403`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L403)

#### Counter.remove {#Counter.remove}

```xo
pub fn (c: Counter) remove(values: List[Str]) -> Bool
```

Removes the series of the label values (DeleteLabelValues): whether
there was one.

[Source: `std/metrics.xo:517`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L517)

#### Counter.reset {#Counter.reset}

```xo
pub fn (c: Counter) reset()
```

Removes every series (Reset).

[Source: `std/metrics.xo:526`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L526)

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

[Source: `std/metrics.xo:547`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L547)

#### Counter.must_curry_with {#Counter.must_curry_with}

```xo
pub fn (c: Counter) must_curry_with(labels: Map[Str, Str]) -> Counter
```

curry_with, with an error as a fault (MustCurryWith).

[Source: `std/metrics.xo:564`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L564)

#### Counter.delete_partial_match {#Counter.delete_partial_match}

```xo
pub fn (c: Counter) delete_partial_match(labels: Map[Str, Str]) -> Int
```

Removes every series whose label values include all of `labels`
(DeletePartialMatch): how many. A label curried on this instrument never
matches (call it on the instrument it was curried from), as in
client_golang.

[Source: `std/metrics.xo:596`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L596)

#### Counter.add_with_exemplar {#Counter.add_with_exemplar}

```xo
pub fn (c: Counter) add_with_exemplar(n: Float, ex: Exemplar, values0: List[Str] = [])
```

add, keeping `ex` (with the value n) as the series' exemplar
(client_golang's ExemplarAdder.AddWithExemplar); an exemplar that
`exemplar` refuses is a fault, as Go's panic.

[Source: `std/metrics.xo:624`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L624)

### Gauge {#Gauge}

```xo
pub struct Gauge {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

A value that goes up and down.

[Source: `std/metrics.xo:205`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L205)

#### Gauge.set {#Gauge.set}

```xo
pub fn (g: Gauge) set(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:333`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L333)

#### Gauge.add {#Gauge.add}

```xo
pub fn (g: Gauge) add(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:347`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L347)

#### Gauge.child {#Gauge.child}

```xo
pub fn (g: Gauge) child(values0: List[Str] = []) -> GaugeChild
```

[Source: `std/metrics.xo:408`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L408)

#### Gauge.remove {#Gauge.remove}

```xo
pub fn (g: Gauge) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:519`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L519)

#### Gauge.reset {#Gauge.reset}

```xo
pub fn (g: Gauge) reset()
```

[Source: `std/metrics.xo:528`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L528)

#### Gauge.curry_with {#Gauge.curry_with}

```xo
pub fn (g: Gauge) curry_with(labels: Map[Str, Str]) -> Gauge ! MetricsErr
```

[Source: `std/metrics.xo:551`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L551)

#### Gauge.must_curry_with {#Gauge.must_curry_with}

```xo
pub fn (g: Gauge) must_curry_with(labels: Map[Str, Str]) -> Gauge
```

[Source: `std/metrics.xo:571`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L571)

#### Gauge.delete_partial_match {#Gauge.delete_partial_match}

```xo
pub fn (g: Gauge) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:598`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L598)

### Histogram {#Histogram}

```xo
pub struct Histogram {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

Observations counted in buckets, with their count and sum.

[Source: `std/metrics.xo:212`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L212)

#### Histogram.observe {#Histogram.observe}

```xo
pub fn (h: Histogram) observe(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:364`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L364)

#### Histogram.child {#Histogram.child}

```xo
pub fn (h: Histogram) child(values0: List[Str] = []) -> HistogramChild
```

[Source: `std/metrics.xo:413`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L413)

#### Histogram.remove {#Histogram.remove}

```xo
pub fn (h: Histogram) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:521`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L521)

#### Histogram.reset {#Histogram.reset}

```xo
pub fn (h: Histogram) reset()
```

[Source: `std/metrics.xo:530`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L530)

#### Histogram.curry_with {#Histogram.curry_with}

```xo
pub fn (h: Histogram) curry_with(labels: Map[Str, Str]) -> Histogram ! MetricsErr
```

[Source: `std/metrics.xo:555`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L555)

#### Histogram.must_curry_with {#Histogram.must_curry_with}

```xo
pub fn (h: Histogram) must_curry_with(labels: Map[Str, Str]) -> Histogram
```

[Source: `std/metrics.xo:578`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L578)

#### Histogram.delete_partial_match {#Histogram.delete_partial_match}

```xo
pub fn (h: Histogram) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:600`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L600)

#### Histogram.observe_with_exemplar {#Histogram.observe_with_exemplar}

```xo
pub fn (h: Histogram) observe_with_exemplar(v: Float, ex: Exemplar, values0: List[Str] = [])
```

observe, keeping `ex` (with the value v) as the exemplar of the bucket
v falls in (ExemplarObserver.ObserveWithExemplar).

[Source: `std/metrics.xo:632`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L632)

### Summary {#Summary}

```xo
pub struct Summary {
  pub f: Family
  pub curry: List[(Int, Str)] = []
}
```

Observations summarized as quantiles (within each objective's error),
with their count and sum.

[Source: `std/metrics.xo:220`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L220)

#### Summary.child {#Summary.child}

```xo
pub fn (s: Summary) child(values0: List[Str] = []) -> SummaryChild
```

[Source: `std/metrics.xo:418`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L418)

#### Summary.observe {#Summary.observe}

```xo
pub fn (s: Summary) observe(v: Float, values0: List[Str] = [])
```

[Source: `std/metrics.xo:470`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L470)

#### Summary.remove {#Summary.remove}

```xo
pub fn (s: Summary) remove(values: List[Str]) -> Bool
```

[Source: `std/metrics.xo:523`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L523)

#### Summary.reset {#Summary.reset}

```xo
pub fn (s: Summary) reset()
```

[Source: `std/metrics.xo:532`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L532)

#### Summary.curry_with {#Summary.curry_with}

```xo
pub fn (s: Summary) curry_with(labels: Map[Str, Str]) -> Summary ! MetricsErr
```

[Source: `std/metrics.xo:559`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L559)

#### Summary.must_curry_with {#Summary.must_curry_with}

```xo
pub fn (s: Summary) must_curry_with(labels: Map[Str, Str]) -> Summary
```

[Source: `std/metrics.xo:585`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L585)

#### Summary.delete_partial_match {#Summary.delete_partial_match}

```xo
pub fn (s: Summary) delete_partial_match(labels: Map[Str, Str]) -> Int
```

[Source: `std/metrics.xo:602`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L602)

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

[Source: `std/metrics.xo:232`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L232)

#### CounterChild.inc {#CounterChild.inc}

```xo
pub fn (c: CounterChild) inc()
```

Adds 1 to (or n >= 0 to) the child's series.

[Source: `std/metrics.xo:424`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L424)

#### CounterChild.add {#CounterChild.add}

```xo
pub fn (c: CounterChild) add(n: Float)
```

[Source: `std/metrics.xo:428`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L428)

### GaugeChild {#GaugeChild}

```xo
pub struct GaugeChild {
  pub s: Series
}
```

[Source: `std/metrics.xo:236`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L236)

#### GaugeChild.set {#GaugeChild.set}

```xo
pub fn (g: GaugeChild) set(v: Float)
```

[Source: `std/metrics.xo:435`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L435)

#### GaugeChild.add {#GaugeChild.add}

```xo
pub fn (g: GaugeChild) add(v: Float)
```

[Source: `std/metrics.xo:439`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L439)

### HistogramChild {#HistogramChild}

```xo
pub struct HistogramChild {
  pub s: Series
  pub bounds: List[Float]
}
```

[Source: `std/metrics.xo:240`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L240)

#### HistogramChild.observe {#HistogramChild.observe}

```xo
pub fn (h: HistogramChild) observe(v: Float)
```

[Source: `std/metrics.xo:443`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L443)

### SummaryChild {#SummaryChild}

```xo
pub struct SummaryChild {
  pub s: Series
  pub objectives: List[(Float, Float)]
}
```

[Source: `std/metrics.xo:245`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L245)

#### SummaryChild.observe {#SummaryChild.observe}

```xo
pub fn (s: SummaryChild) observe(v: Float)
```

[Source: `std/metrics.xo:447`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L447)

### MetricsErr {#MetricsErr}

```xo
pub struct MetricsErr {
  pub msg: Str
}
```

An error of curry_with (client_golang's CurryWith texts).

[Source: `std/metrics.xo:535`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L535)

#### MetricsErr.display {#MetricsErr.display}

```xo
pub fn (e: MetricsErr) display() -> Str
```

[Source: `std/metrics.xo:539`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L539)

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

[Source: `std/metrics.xo:1052`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1052)

### PbTimestamp {#PbTimestamp}

```xo
struct PbTimestamp {
  seconds: Int = 0
  nanos: Int32 = 0
}
```

[Source: `std/metrics.xo:1057`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1057)

### PbExemplar {#PbExemplar}

```xo
struct PbExemplar {
  label: List[PbLabelPair] = []
  value: Float? = None
  timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1062`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1062)

### PbGauge {#PbGauge}

```xo
struct PbGauge { value: Float? = None }
```

[Source: `std/metrics.xo:1068`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1068)

### PbUntyped {#PbUntyped}

```xo
struct PbUntyped { value: Float? = None }
```

[Source: `std/metrics.xo:1070`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1070)

### PbCounter {#PbCounter}

```xo
struct PbCounter {
  value: Float? = None
  exemplar: PbExemplar? = None
  created_timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1072`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1072)

### PbQuantile {#PbQuantile}

```xo
struct PbQuantile {
  quantile: Float? = None
  value: Float? = None
}
```

[Source: `std/metrics.xo:1078`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1078)

### PbSummary {#PbSummary}

```xo
struct PbSummary {
  sample_count: UInt64? = None
  sample_sum: Float? = None
  quantile: List[PbQuantile] = []
  created_timestamp: PbTimestamp? = None
}
```

[Source: `std/metrics.xo:1083`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1083)

### PbBucket {#PbBucket}

```xo
struct PbBucket {
  cumulative_count: UInt64? = None
  upper_bound: Float? = None
  exemplar: PbExemplar? = None
}
```

[Source: `std/metrics.xo:1090`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1090)

### PbSpan {#PbSpan}

```xo
struct PbSpan {
  offset: Int32? = None
  length: UInt32? = None
}
```

[Source: `std/metrics.xo:1096`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1096)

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

[Source: `std/metrics.xo:1101`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1101)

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

[Source: `std/metrics.xo:1115`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1115)

### PbFamily {#PbFamily}

```xo
struct PbFamily {
  name: Str? = None
  help: Str? = None
  kind: Int? = None
  metric: List[PbMetric] = []
}
```

[Source: `std/metrics.xo:1125`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1125)

### MultiError {#MultiError}

```xo
pub struct MultiError {
  pub errors: List[MetricsErr] = []
}
```

Errors gathered from several registries (client_golang's MultiError):
`display` is Go's text (`N error(s) occurred:` and a `* ` line each).

[Source: `std/metrics.xo:1499`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1499)

#### MultiError.display {#MultiError.display}

```xo
pub fn (m: MultiError) display() -> Str
```

[Source: `std/metrics.xo:1503`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1503)

#### MultiError.append {#MultiError.append}

```xo
pub fn (var m: MultiError) append(e: MetricsErr)
```

Adds an error (Append).

[Source: `std/metrics.xo:1515`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1515)

### Compression {#Compression}

```xo
pub enum Compression { Identity, Gzip }
```

A content encoding the handler offers (client_golang's promhttp
Compression): the request's Accept-Encoding picks one.

[Source: `std/metrics.xo:1621`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1621)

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

[Source: `std/metrics.xo:1789`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1789)

#### ProcessCollector.update {#ProcessCollector.update}

```xo
pub fn (pc: ProcessCollector) update(proc: Proc) uses proc
```

Reads the process's CPU time and peak memory for the next scrapes.

[Source: `std/metrics.xo:1807`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1807)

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

[Source: `std/metrics.xo:1831`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1831)

#### PidCollector.update {#PidCollector.update}

```xo
pub fn (pc: PidCollector) update(fs: Fs, pid: Int) -> () ! MetricsErr uses fs.read
```

Reads /proc/PID/stat, /proc/PID/status and /proc/stat for the next
scrapes. Without /proc (an OS other than Linux) or for a pid with no
process, an error, and the values stay as they were.

[Source: `std/metrics.xo:1855`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1855)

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

[Source: `std/metrics.xo:1978`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1978)

## Functions

### native_histogram {#native_histogram}

```xo
pub fn native_histogram(count: Int, sum: Float, positive: Map[Int, Int], negative: Map[Int, Int], zero_count: Int, schema: Int, zero_threshold: Float = DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD) -> NativeHistogram ! MetricsErr
```

The native buckets of a histogram sample with `count` observations
summing to `sum`, checked as NewConstNativeHistogram checks them: the
schema in -4 to 8, and the bucket counts (positive, negative and zero)
adding up to `count` (at most `count` when `sum` is NaN).

[Source: `std/metrics.xo:121`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L121)

### registry {#registry}

```xo
pub fn registry() -> Registry
```

A new empty registry. Xo has no program wide state: main makes one and
passes it to what registers or reads instruments.

[Source: `std/metrics.xo:193`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L193)

### latency_buckets {#latency_buckets}

```xo
pub fn latency_buckets() -> List[Float]
```

The buckets of request latencies in seconds: 0.005 to 10.

[Source: `std/metrics.xo:251`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L251)

### plain {#plain}

```xo
fn plain(f: Family, curry: List[(Int, Str)]) -> Bool
```

[Source: `std/metrics.xo:309`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L309)

### counter_add {#counter_add}

```xo
fn counter_add(f: Family, n: Float, values: List[Str])
```

[Source: `std/metrics.xo:324`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L324)

### gauge_set {#gauge_set}

```xo
fn gauge_set(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:341`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L341)

### gauge_add {#gauge_add}

```xo
fn gauge_add(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:355`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L355)

### histogram_observe {#histogram_observe}

```xo
fn histogram_observe(h: Histogram, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:372`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L372)

### summary_observe {#summary_observe}

```xo
fn summary_observe(f: Family, v: Float, values: List[Str])
```

[Source: `std/metrics.xo:478`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L478)

### exemplar {#exemplar}

```xo
pub fn exemplar(labels: Map[Str, Str], at: Time? = None) -> Exemplar ! MetricsErr
```

An exemplar with the labels (a trace id, say) at the time `at`, checked
as client_golang's newExemplar: each label name valid and at most
EXEMPLAR_MAX_RUNES runes of names and values.

[Source: `std/metrics.xo:607`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L607)

### keep_exemplar {#keep_exemplar}

```xo
fn keep_exemplar(f: Family, values: List[Str], cell: Int, v: Float, ex: Exemplar)
```

[Source: `std/metrics.xo:638`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L638)

### linear_buckets {#linear_buckets}

```xo
pub fn linear_buckets(start: Float, width: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `start`, `width` apart (LinearBuckets); a
count below 1 is a fault.

[Source: `std/metrics.xo:653`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L653)

### exponential_buckets {#exponential_buckets}

```xo
pub fn exponential_buckets(start: Float, factor: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `start`, each `factor` times the one before
(ExponentialBuckets); a count below 1, a start of 0 or less or a factor
of 1 or less is a fault.

[Source: `std/metrics.xo:669`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L669)

### exponential_buckets_range {#exponential_buckets_range}

```xo
pub fn exponential_buckets_range(min: Float, max: Float, count: Int) -> List[Float]
```

`count` bucket bounds from `min` to `max`, growing by one factor
(ExponentialBucketsRange); a count below 1 or a min of 0 or less is a
fault.

[Source: `std/metrics.xo:691`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L691)

### curry_labels {#curry_labels}

```xo
fn curry_labels(f: Family, old: List[(Int, Str)], labels: Map[Str, Str]) -> List[(Int, Str)] ! MetricsErr
```

Go's curryWith over the label names: the new curry list, the old one's
entries kept in label order.

[Source: `std/metrics.xo:708`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L708)

### label_values {#label_values}

```xo
fn label_values(f: Family, curry: List[(Int, Str)], values: List[Str]) -> List[Str]
```

The label values of a call: its values with the curried ones put in
their places and the others constrained (constrainLabelValues); a wrong
count is a fault.

[Source: `std/metrics.xo:734`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L734)

### constrained {#constrained}

```xo
fn constrained(f: Family, i: Int, v: Str) -> Str
```

The value of label i after its constraint, if it has one.

[Source: `std/metrics.xo:758`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L758)

### delete_partial {#delete_partial}

```xo
fn delete_partial(f: Family, curry: List[(Int, Str)], labels: Map[Str, Str]) -> Int
```

Go's deleteByLabels with matchPartialLabels: the series whose values
hold every pair of labels, none of them curried here, removed.

[Source: `std/metrics.xo:769`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L769)

### om_num {#om_num}

```xo
fn om_num(v: Float) -> Str
```

writeOpenMetricsFloat.

[Source: `std/metrics.xo:850`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L850)

### om_exemplar {#om_exemplar}

```xo
fn om_exemplar(e: Exemplar?) -> Str
```

[Source: `std/metrics.xo:867`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L867)

### summary_quantiles {#summary_quantiles}

```xo
fn summary_quantiles(f: Family, s: Series, now_ms: Int) -> List[Float]
```

A summary series' quantile values, one per objective, aged to now_ms
when it is set.

[Source: `std/metrics.xo:889`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L889)

### expose_parts_summary {#expose_parts_summary}

```xo
fn expose_parts_summary(f: Family, s: Series, now_ms: Int) -> List[Str]
```

A summary series' quantile lines in OpenMetrics.

[Source: `std/metrics.xo:909`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L909)

### om_family {#om_family}

```xo
fn om_family(f: Family, now_ms: Int) -> List[Str]
```

[Source: `std/metrics.xo:918`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L918)

### uvarint {#uvarint}

```xo
fn uvarint(var b: BytesBuilder, n0: Int)
```

[Source: `std/metrics.xo:1040`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1040)

### pb_key {#pb_key}

```xo
fn pb_key(var b: BytesBuilder, field: Int, wt: Int)
```

A protobuf writer: a field's key, varints (a negative Int as its 64 bit
two's complement, as Go's int64), zigzag, doubles and messages.

[Source: `std/metrics.xo:1134`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1134)

### pb_varint {#pb_varint}

```xo
fn pb_varint(var b: BytesBuilder, field: Int, v: Int)
```

[Source: `std/metrics.xo:1138`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1138)

### zigzag {#zigzag}

```xo
fn zigzag(v: Int) -> Int
```

[Source: `std/metrics.xo:1150`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1150)

### pb_double {#pb_double}

```xo
fn pb_double(var b: BytesBuilder, field: Int, v: Float)
```

[Source: `std/metrics.xo:1154`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1154)

### pb_bytes {#pb_bytes}

```xo
fn pb_bytes(var b: BytesBuilder, field: Int, data: Bytes)
```

[Source: `std/metrics.xo:1159`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1159)

### pb_packed_zigzag {#pb_packed_zigzag}

```xo
fn pb_packed_zigzag(var b: BytesBuilder, field: Int, vs: List[Int])
```

A packed repeated field of zigzag varints (sint64).

[Source: `std/metrics.xo:1166`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1166)

### pb_enc_labels {#pb_enc_labels}

```xo
fn pb_enc_labels(var b: BytesBuilder, field: Int, ls: List[PbLabelPair])
```

[Source: `std/metrics.xo:1177`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1177)

### pb_enc_time {#pb_enc_time}

```xo
fn pb_enc_time(var b: BytesBuilder, field: Int, t: PbTimestamp?)
```

[Source: `std/metrics.xo:1190`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1190)

### pb_enc_exemplar {#pb_enc_exemplar}

```xo
fn pb_enc_exemplar(var b: BytesBuilder, field: Int, e: PbExemplar?)
```

[Source: `std/metrics.xo:1203`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1203)

### pb_enc_spans {#pb_enc_spans}

```xo
fn pb_enc_spans(var b: BytesBuilder, field: Int, spans: List[PbSpan])
```

[Source: `std/metrics.xo:1215`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1215)

### pb_enc_metric {#pb_enc_metric}

```xo
fn pb_enc_metric(m: PbMetric) -> Bytes
```

[Source: `std/metrics.xo:1228`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1228)

### pb_enc_family {#pb_enc_family}

```xo
fn pb_enc_family(f: PbFamily) -> Bytes
```

[Source: `std/metrics.xo:1316`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1316)

### pb_time {#pb_time}

```xo
fn pb_time(t: Time?) -> PbTimestamp?
```

[Source: `std/metrics.xo:1333`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1333)

### pb_exemplar {#pb_exemplar}

```xo
fn pb_exemplar(e: Exemplar?) -> PbExemplar?
```

[Source: `std/metrics.xo:1344`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1344)

### pb_labels {#pb_labels}

```xo
fn pb_labels(f: Family, values: List[Str]) -> List[PbLabelPair]
```

[Source: `std/metrics.xo:1357`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1357)

### pb_spans {#pb_spans}

```xo
fn pb_spans(buckets: Map[Int, Int]) -> (List[PbSpan], List[Int])
```

makeBucketsFromMap: spans (a gap of more than two buckets starts a new
one, smaller gaps are empty buckets) and the count deltas.

[Source: `std/metrics.xo:1367`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1367)

### pb_family {#pb_family}

```xo
fn pb_family(f: Family, now_ms: Int) -> PbFamily
```

[Source: `std/metrics.xo:1398`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1398)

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

[Source: `std/metrics.xo:1530`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1530)

### kind_name {#kind_name}

```xo
fn kind_name(kind: Int) -> Str
```

The type word of a family kind in the exposition.

[Source: `std/metrics.xo:1592`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1592)

### series_pairs {#series_pairs}

```xo
fn series_pairs(f: Family, key: Str) -> List[(Str, Str)]
```

The pairs of a series, constant labels included, sorted by name.

[Source: `std/metrics.xo:1597`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1597)

### sort_key {#sort_key}

```xo
fn sort_key(f: Family, key: Str) -> Str
```

Go's MetricSorter as a key: the label count, then the values in label
name order.

[Source: `std/metrics.xo:1608`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1608)

### series_id {#series_id}

```xo
fn series_id(f: Family, key: Str) -> Str
```

A series' label pairs, constant ones included, sorted by name: what
makes two registries' series the same (Go's checkMetricConsistency).

[Source: `std/metrics.xo:1615`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1615)

### wants_pb {#wants_pb}

```xo
fn wants_pb(req: http.Request) -> Bool
```

Whether the scraper asks for the protobuf exposition first: Prometheus
lists it first in Accept when native histograms are on.

[Source: `std/metrics.xo:1656`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1656)

### wants_om {#wants_om}

```xo
fn wants_om(req: http.Request) -> Bool
```

[Source: `std/metrics.xo:1661`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1661)

### encoded {#encoded}

```xo
fn encoded(req: http.Request, offer: List[Compression], body: Bytes, om: Bool) -> http.Response
```

The response with the body in the encoding negotiated for req.

[Source: `std/metrics.xo:1666`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1666)

### encoded_as {#encoded_as}

```xo
fn encoded_as(req: http.Request, offer: List[Compression], body: Bytes, ct: Str) -> http.Response
```

[Source: `std/metrics.xo:1670`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1670)

### negotiate {#negotiate}

```xo
fn negotiate(accept: Str, offer: List[Compression]) -> Compression
```

The offered encoding with the highest q in an Accept-Encoding value
(gddo's NegotiateContentEncoding, which promhttp uses): the first offer
on a tie, `*` matching any, identity when nothing else is acceptable.

[Source: `std/metrics.xo:1680`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1680)

### pid_from_file {#pid_from_file}

```xo
pub fn pid_from_file(fs: Fs, path: Str) -> Int ! MetricsErr uses fs.read
```

The pid in a pid file, as client_golang's NewPidFileFn reads it: the
file's text, trimmed, as an Int.

[Source: `std/metrics.xo:1815`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1815)

### proc_text {#proc_text}

```xo
fn proc_text(fs: Fs, path: Str) -> Str ! MetricsErr uses fs.read
```

[Source: `std/metrics.xo:1868`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1868)

### parse_proc_stat {#parse_proc_stat}

```xo
fn parse_proc_stat(text: Str) -> (Int, Int, Int, Int) ! MetricsErr
```

/proc/PID/stat's utime, stime and starttime (clock ticks, 100 a second
as procfs takes them) and vsize (bytes): the fields after the command,
whose parentheses may hold spaces.

[Source: `std/metrics.xo:1878`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1878)

### parse_btime {#parse_btime}

```xo
fn parse_btime(text: Str) -> Int ! MetricsErr
```

The boot time (btime) of /proc/stat in seconds.

[Source: `std/metrics.xo:1890`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1890)

### parse_vmrss {#parse_vmrss}

```xo
fn parse_vmrss(text: Str) -> Int ! MetricsErr
```

VmRSS of /proc/PID/status in bytes (its kB times 1024).

[Source: `std/metrics.xo:1902`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1902)

### size_buckets {#size_buckets}

```xo
pub fn size_buckets() -> List[Float]
```

Byte size buckets, 100 to 100 MB by tens (exponential_buckets(100, 10, 7)).

[Source: `std/metrics.xo:1925`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1925)

### request_size {#request_size}

```xo
fn request_size(req: http.Request) -> Int
```

Go's computeApproximateRequestSize: the request URI (the path, and the
query as `?k=v&...`), method, protocol (counted as HTTP/1.1), header
names and values, and the body.

[Source: `std/metrics.xo:1932`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1932)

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

[Source: `std/metrics.xo:2000`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2000)

### valid_name {#valid_name}

```xo
fn valid_name(s: Str, colon: Bool) -> Bool
```

[Source: `std/metrics.xo:2031`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2031)

### make {#make}

```xo
fn make(r: Registry, kind: Int, name0: Str, help: Str, labels: List[Str], bounds: List[Float], reads: List[fn() -> List[Sample] uses sync] = [], objectives: List[(Float, Float)] = [], max_age_ms: Int = 0, age_buckets: Int = 0, constraints: Map[Str, fn(Str) -> Str] = {}) -> Family
```

[Source: `std/metrics.xo:2046`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2046)

### summary_add {#summary_add}

```xo
fn summary_add(x: Series, objs: List[(Float, Float)], v: Float)
```

One observation into the quantile buffer, the count and the sum of x.

[Source: `std/metrics.xo:2092`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2092)

### remove_series {#remove_series}

```xo
fn remove_series(f: Family, values: List[Str]) -> Bool
```

Removes the series of values from f: whether there was one.

[Source: `std/metrics.xo:2109`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2109)

### reset_series {#reset_series}

```xo
fn reset_series(f: Family)
```

[Source: `std/metrics.xo:2134`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2134)

### key_of {#key_of}

```xo
fn key_of(values: List[Str]) -> Str
```

The key of a series' label values: one label's value itself (what join
gives, without the copy), else the values joined with SEP.

[Source: `std/metrics.xo:2141`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2141)

### series_snapshot {#series_snapshot}

```xo
pub fn series_snapshot(f: Family) -> Map[Str, Series]
```

f's series by key, a copy taken under the share: the scrape's and
std/otlp's view. Internal.

[Source: `std/metrics.xo:2147`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2147)

### qstream_new {#qstream_new}

```xo
fn qstream_new() -> QStream
```

[Source: `std/metrics.xo:2160`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2160)

### qstate_new {#qstate_new}

```xo
fn qstate_new(k: Int) -> QState
```

[Source: `std/metrics.xo:2162`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2162)

### qdrain {#qdrain}

```xo
fn qdrain(var st: QState, objs: List[(Float, Float)])
```

Moves st's hot buffer into every stream, in the order observed (each
stream gets the qinsert calls an observation used to make at once);
the count is cleared last, so a fault leaves the buffer to drain again.

[Source: `std/metrics.xo:2177`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2177)

### qf {#qf}

```xo
fn qf(objs: List[(Float, Float)], n: Float, r: Float) -> Float
```

NewTargeted's invariant: the allowed rank error at rank r.

[Source: `std/metrics.xo:2195`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2195)

### qinsert {#qinsert}

```xo
fn qinsert(var s: QStream, v: Float, objs: List[(Float, Float)])
```

[Source: `std/metrics.xo:2206`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2206)

### qflush {#qflush}

```xo
fn qflush(var s: QStream, objs: List[(Float, Float)])
```

[Source: `std/metrics.xo:2213`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2213)

### qcompress {#qcompress}

```xo
fn qcompress(l: List[QSample], n: Float, objs: List[(Float, Float)]) -> List[QSample]
```

[Source: `std/metrics.xo:2245`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2245)

### qquery {#qquery}

```xo
fn qquery(var s: QStream, q: Float, objs: List[(Float, Float)]) -> Float
```

The q quantile of s (NaN when it holds nothing): perks' Query.

[Source: `std/metrics.xo:2278`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2278)

### qrotate {#qrotate}

```xo
fn qrotate(var st: QState, now_ms: Int, max_age_ms: Int)
```

Rotates st's streams whose time ran out by now_ms (client_golang's
maybeRotateStreams), each step max_age / age_buckets.

[Source: `std/metrics.xo:2308`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2308)

### new_series {#new_series}

```xo
fn new_series(values: List[Str], nb: Int, kind: Int, age_buckets: Int) -> Series
```

A series of the label values with nb buckets (kind 3 gets its quantile
streams).

[Source: `std/metrics.xo:2333`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2333)

### child_series {#child_series}

```xo
fn child_series(f: Family, values: List[Str]) -> Series
```

The series of a child: the registered one, or, past the limit, one
nothing exposes (the drop is counted).

[Source: `std/metrics.xo:2344`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2344)

### series_of {#series_of}

```xo
fn series_of(f: Family, values: List[Str]) -> Series?
```

The series of the label values, made on first use; None when the
instrument holds MAX_SERIES already (counted as dropped).

[Source: `std/metrics.xo:2353`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2353)

### cells_of {#cells_of}

```xo
fn cells_of(f: Family, values: List[Str]) -> List[Atomic[Int]]?
```

The cells of the label values' series (series_of): a hit takes only
the cells from the map, so it shares and releases one list where the
whole Series was three, each an atomic count of a shared list
(2026-11-07: the Series' drop was 16% of bench/perf/metrics counter).

[Source: `std/metrics.xo:2406`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2406)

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

[Source: `std/metrics.xo:2433`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2433)

### unsigned_float {#unsigned_float}

```xo
fn unsigned_float(x: Int) -> Float
```

x's 64 bits read as an unsigned number, rounded once (Go's
float64(uint64)): halved with its low bit kept as a sticky bit, then
doubled, for x past Int.max.

[Source: `std/metrics.xo:2449`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2449)

### counter_value {#counter_value}

```xo
fn counter_value(cells: List[Atomic[Int]]) -> Float
```

A counter's value: cell 0's float plus cell 1's whole part.

[Source: `std/metrics.xo:2457`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2457)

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

[Source: `std/metrics.xo:2467`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2467)

### load {#load}

```xo
fn load(a: Atomic[Int]) -> Float
```

The float whose bits a holds (the cells hold bits: the native
backends' atomics are integers).

[Source: `std/metrics.xo:2507`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2507)

### add_float {#add_float}

```xo
fn add_float(a: Atomic[Int], d: Float)
```

a.set(a.get() + d), atomically.

[Source: `std/metrics.xo:2512`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2512)

### histogram_add {#histogram_add}

```xo
fn histogram_add(cells: List[Atomic[Int]], bounds: List[Float], v: Float)
```

One observation into the first bucket that holds v (client_golang's
findBucket: the cells count one bucket each and a scrape adds them up),
the count and the sum.

[Source: `std/metrics.xo:2524`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2524)

### bucket_of {#bucket_of}

```xo
fn bucket_of(bounds: List[Float], v: Float) -> Int
```

The first bucket of bounds that holds v (bounds.len() when none does).

[Source: `std/metrics.xo:2529`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2529)

### histogram_cell_add {#histogram_cell_add}

```xo
fn histogram_cell_add(cells: List[Atomic[Int]], i: Int, nb: Int, v: Float)
```

histogram_add with its bucket i of nb found.

[Source: `std/metrics.xo:2538`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2538)

### num {#num}

```xo
fn num(v: Float) -> Str
```

A number as client_golang's text format writes it (expfmt writeFloat):
NaN, +Inf and -Inf, any zero as 0, else Go's shortest 'g' (1e+06,
123456, 1.2e-05). It printed whole numbers in full (800000000 for
8e+08) and every finite value past 1e300 as +Inf (metricsfuzz, task
#261).

[Source: `std/metrics.xo:2551`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2551)

### escape_label {#escape_label}

```xo
fn escape_label(s: Str) -> Str
```

[Source: `std/metrics.xo:2564`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2564)

### escape_help {#escape_help}

```xo
fn escape_help(s: Str) -> Str
```

[Source: `std/metrics.xo:2568`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2568)

### sample_lines {#sample_lines}

```xo
fn sample_lines(f: Family, x: Sample) -> List[Str]
```

The lines of a collector's sample, by the family's kind, each with the
sample's timestamp in milliseconds if it has one.

[Source: `std/metrics.xo:2574`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2574)

### head {#head}

```xo
fn head(name: Str, consts: List[(Str, Str)], labels: List[Str], values: List[Str], extra: Str) -> Str
```

name{l1="v1",l2="v2"} with extra (already formatted pairs) appended.

[Source: `std/metrics.xo:2601`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2601)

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

[Source: `std/metrics.xo:2621`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2621)

### expose_parts {#expose_parts}

```xo
fn expose_parts(f: Family, now_ms: Int) -> List[(Str, List[Str])]
```

[Source: `std/metrics.xo:2632`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2632)

### expose_series {#expose_series}

```xo
fn expose_series(f: Family, now_ms: Int) -> List[Str]
```

A family's series lines (expose_parts flattened).

[Source: `std/metrics.xo:2686`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2686)
