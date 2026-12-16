---
title: "std/metrics"
linkTitle: "metrics"
description: "Counters, gauges and histograms with label values, and their Prometheus text exposition (format version 0.0.4), with no dependency."
toc: true
module: "std/metrics"
source: "https://github.com/xo-lang/xo/blob/main/std/metrics.xo"
generated: "scripts/sync-content.py from `xo doc std/metrics`; edit the doc comments in the Xo repo, not this file"
---
121 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD`](#DEF_NATIVE_HISTOGRAM_ZERO_THRESHOLD)
- const [`NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO`](#NATIVE_HISTOGRAM_ZERO_THRESHOLD_ZERO)
- const [`EXEMPLAR_MAX_RUNES`](#EXEMPLAR_MAX_RUNES)
- const [`PROTOBUF_TYPE`](#PROTOBUF_TYPE)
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
- fn [`exemplar`](#exemplar)
- fn [`linear_buckets`](#linear_buckets)
- fn [`exponential_buckets`](#exponential_buckets)
- fn [`exponential_buckets_range`](#exponential_buckets_range)
- fn [`gather`](#gather)
- fn [`runtime`](#runtime)
- fn [`pid_from_file`](#pid_from_file)
- fn [`size_buckets`](#size_buckets)
- fn [`instrument_round_tripper_trace`](#instrument_round_tripper_trace)
- fn [`series_snapshot`](#series_snapshot)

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

[Source: `std/metrics.xo:1926`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1926)

#### Registry.build_info {#Registry.build_info}

```xo
pub fn (r: Registry) build_info(path: Str = "unknown", version: Str = "unknown", checksum: Str = "unknown")
```

`xo_build_info{path,version,checksum} 1` (client_golang's
NewBuildInfoCollector, whose go_build_info reads the main module from
the binary): Xo's binaries hold no module record, so main passes it;
"unknown" for what it leaves out, as Go's.

[Source: `std/metrics.xo:2011`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2011)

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

[Source: `std/metrics.xo:2043`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2043)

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

[Source: `std/metrics.xo:1919`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1919)

#### PidCollector.update {#PidCollector.update}

```xo
pub fn (pc: PidCollector) update(fs: Fs, pid: Int) -> () ! MetricsErr uses fs.read
```

Reads /proc/PID/stat, /proc/PID/status and /proc/stat for the next
scrapes. On a system other than Linux the error "process metrics of
another process are supported only on Linux" (GitHub xo-lang/xo#12:
Windows got a missing-file error for /proc/PID/stat); for a pid with
no process, an error naming the file; the values stay as they were.

[Source: `std/metrics.xo:1945`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L1945)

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
  pub wait_100_continue: (fn(Float) uses sync)? = None
}
```

promhttp's InstrumentTrace (decision 0677): an observer for each client
trace event, given the seconds from the request's start to the event;
None leaves the event unobserved. Go's Wait100Continue has no event
here (std/http's TraceEvent leaves it out).

[Source: `std/metrics.xo:2071`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2071)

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

### exemplar {#exemplar}

```xo
pub fn exemplar(labels: Map[Str, Str], at: Time? = None) -> Exemplar ! MetricsErr
```

An exemplar with the labels (a trace id, say) at the time `at`, checked
as client_golang's newExemplar: each label name valid and at most
EXEMPLAR_MAX_RUNES runes of names and values.

[Source: `std/metrics.xo:614`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L614)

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

### size_buckets {#size_buckets}

```xo
pub fn size_buckets() -> List[Float]
```

Byte size buckets, 100 to 100 MB by tens (exponential_buckets(100, 10, 7)).

[Source: `std/metrics.xo:2018`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2018)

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

[Source: `std/metrics.xo:2096`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2096)

### series_snapshot {#series_snapshot}

```xo
pub fn series_snapshot(f: Family) -> Map[Str, Series]
```

f's series by key, a copy taken under the share: the scrape's and
std/otlp's view. Internal.

[Source: `std/metrics.xo:2247`](https://github.com/xo-lang/xo/blob/main/std/metrics.xo#L2247)
