---
title: "std/otlp"
linkTitle: "otlp"
description: "OTLP export of std/trace spans and std/metrics registries, as the opentelemetry-proto 1.x messages (ExportTraceServiceRequest, ExportMetricsServiceRequest) written straight onto std/protobuf's builder, the body of OTLP/HTTP's POST /v1/traces and /v1/metrics (Content-Type application/x-protobuf)."
toc: true
module: "std/otlp"
source: "https://github.com/xo-lang/xo/blob/main/std/otlp.xo"
generated: "scripts/sync-content.py from `xo doc std/otlp`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Resource`](#Resource)
- type [`ExportErr`](#ExportErr)
  - method [`ExportErr.display`](#ExportErr.display)
- type [`Encoding`](#Encoding)
- type [`Protocol`](#Protocol)
- type [`Compression`](#Compression)
- type [`Exporter`](#Exporter)
  - method [`Exporter.with_headers`](#Exporter.with_headers)
  - method [`Exporter.with_backoff`](#Exporter.with_backoff)
  - method [`Exporter.with_encoding`](#Exporter.with_encoding)
  - method [`Exporter.with_compression`](#Exporter.with_compression)
  - method [`Exporter.with_max_request_size`](#Exporter.with_max_request_size)
  - method [`Exporter.with_max_response_size`](#Exporter.with_max_response_size)
  - method [`Exporter.send_traces`](#Exporter.send_traces)
  - method [`Exporter.send_metrics`](#Exporter.send_metrics)
  - method [`Exporter.send_logs`](#Exporter.send_logs)
- fn [`encode_traces`](#encode_traces)
- fn [`encode_traces_json`](#encode_traces_json)
- fn [`encode_metrics`](#encode_metrics)
- fn [`encode_logs`](#encode_logs)
- fn [`exporter`](#exporter)
- fn [`grpc_exporter`](#grpc_exporter)

## Types

### Resource {#Resource}

```xo
struct Resource {
  service: Str
  attributes: List[(Str, Str)] = []
  scope: Str = "std/trace"
  version: Str = ""
}
```

What an export says about the program that made the spans: the `service.name` resource attribute, more
resource attributes, and the instrumentation scope name (and version) the spans are filed under.

[Source: `std/otlp.xo:13`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L13)

### ExportErr {#ExportErr}

```xo
open enum ExportErr {
  Transport(msg: Str)
  Rejected(status: Int, body: Str)
  GaveUp(status: Int, tries: Int)
  RequestTooLarge(limit: Int)
  ResponseTooLarge(limit: Int)
  Partial(rejected: Int, msg: Str, kind: Str)
  Grpc(code: Int, message: Str, tries: Int)
}
```

Why an export failed: the transport (no response), a status the collector will not take (400 and the like: a
retry would send the same bytes), or retries that ran out with the last answer.
A body over the exporter's size limits fails before it is sent (`RequestTooLarge`) or when it comes back
(`ResponseTooLarge`). A 2xx answer whose ExportTraceServiceResponse (or ExportMetricsServiceResponse) reports
a partial success, rejected items or a message, is `Partial`: the rest of the request was taken, so it is
never retried; `kind` is `spans` or `metric data points`.

[Source: `std/otlp.xo:56`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L56)

#### ExportErr.display {#ExportErr.display}

```xo
fn (e: ExportErr) display() -> Str
```

`export: MSG`, `export rejected: STATUS BODY`, `export gave up after N tries: STATUS`, `request body too large:
exceeded N bytes`, `response body too large: exceeded N bytes`, and `OTLP partial success: MSG (N KIND
rejected)` (MSG `empty message` when the collector gave none), the last three as OpenTelemetry Go writes them;
a gRPC status is grpc-go's `rpc error: code = CODE desc = MSG`, after `export gave up after N tries: ` when
it was retried.

[Source: `std/otlp.xo:74`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L74)

### Encoding {#Encoding}

```xo
enum Encoding {
  Protobuf
  Json
}
```

How an Exporter writes its trace requests: protobuf (`application/x-protobuf`, the default) or OTLP's JSON
mapping (`application/json`, `encode_traces_json`). Metrics are always protobuf, as Go's otlpmetrichttp sends.

[Source: `std/otlp.xo:78`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L78)

### Protocol {#Protocol}

```xo
enum Protocol {
  Http
  Grpc
}
```

The transport an Exporter sends with: OTLP/HTTP (the default, `exporter`) or OTLP/gRPC (`grpc_exporter`).

[Source: `std/otlp.xo:84`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L84)

### Compression {#Compression}

```xo
enum Compression {
  Off
  Gzip
}
```

Whether an Exporter gzips its request bodies (`Content-Encoding: gzip`); off by default, as in Go.

[Source: `std/otlp.xo:90`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L90)

### Exporter {#Exporter}

```xo
struct Exporter {
  client: http.Client
  endpoint: Str
  resource: Resource
  headers: Map[Str, Str]
  backoff: backoff.Backoff
  clock: Clock[clock]
  rand: Rand[rand]
  encoding: Encoding = Encoding.Protobuf
  compression: Compression = Compression.Off
  max_request: Int = 67108864
  max_response: Int = 4194304
  protocol: Protocol = Protocol.Http
}
```

Sends OTLP/HTTP requests (`POST {endpoint}/v1/traces` and `/v1/metrics`, `Content-Type: application/x-protobuf`,
or `application/json` for traces with `Encoding.Json`) to a collector. A 2xx answer's body is read as the
collector's response when its Content-Type is one of those two (any other is ignored): a partial success
is `ExportErr.Partial`. 429, 502, 503 and 504 are retried with the schedule of `backoff`, waiting at least the
`Retry-After` the collector asks for (in seconds); any other non 2xx status is not retried, as the OTLP
specification says.

[Source: `std/otlp.xo:101`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L101)

#### Exporter.with_headers {#Exporter.with_headers}

```xo
fn (e: Exporter) with_headers(h: Map[Str, Str]) -> Exporter
```

The exporter sending these headers on every request (an API key, `Authorization`).

[Source: `std/otlp.xo:131`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L131)

#### Exporter.with_backoff {#Exporter.with_backoff}

```xo
fn (e: Exporter) with_backoff(b: backoff.Backoff) -> Exporter
```

The exporter retrying on schedule b (5 tries by default).

[Source: `std/otlp.xo:133`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L133)

#### Exporter.with_encoding {#Exporter.with_encoding}

```xo
fn (e: Exporter) with_encoding(enc: Encoding) -> Exporter
```

The exporter writing its trace requests in `enc` (otlptracehttp.WithEncoding).

[Source: `std/otlp.xo:135`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L135)

#### Exporter.with_compression {#Exporter.with_compression}

```xo
fn (e: Exporter) with_compression(c: Compression) -> Exporter
```

The exporter compressing its request bodies with `c` (otlptracehttp.WithCompression).

[Source: `std/otlp.xo:137`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L137)

#### Exporter.with_max_request_size {#Exporter.with_max_request_size}

```xo
fn (e: Exporter) with_max_request_size(n: Int) -> Exporter
```

The exporter refusing a request body over `n` bytes before compression, `RequestTooLarge`; 0 or less is no
limit (otlptracehttp.WithMaxRequestSize).

[Source: `std/otlp.xo:140`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L140)

#### Exporter.with_max_response_size {#Exporter.with_max_response_size}

```xo
fn (e: Exporter) with_max_response_size(n: Int) -> Exporter
```

The exporter failing on a response body over `n` bytes, `ResponseTooLarge`; 0 or less keeps the limit it
had, as Go ignores it (otlptracehttp.WithMaxResponseSize).

[Source: `std/otlp.xo:143`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L143)

#### Exporter.send_traces {#Exporter.send_traces}

```xo
fn (e: Exporter) send_traces(spans: List[trace.Span]) -> () ! ExportErr uses net.dial, clock, rand
```

Exports `spans` (one request; an empty list sends nothing).

[Source: `std/otlp.xo:145`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L145)

#### Exporter.send_metrics {#Exporter.send_metrics}

```xo
fn (e: Exporter) send_metrics(reg: metrics.Registry, start_ms: Int) -> () ! ExportErr uses net.dial, clock, rand
```

Exports the registry's metrics (one request), every point cumulative since `start_ms`, stamped now.

[Source: `std/otlp.xo:147`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L147)

#### Exporter.send_logs {#Exporter.send_logs}

```xo
fn (e: Exporter) send_logs(records: List[log.Record]) -> () ! ExportErr uses net.dial, clock, rand
```

Exports `records` (one request, `encode_logs`; an empty list sends nothing): OTLP/HTTP posts protobuf to
`/v1/logs` (Go's otlploghttp has no JSON), gRPC calls LogsService/Export; a partial success is
`PartialSuccess` naming the rejected logs.

[Source: `std/otlp.xo:151`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L151)

## Functions

### encode_traces {#encode_traces}

```xo
fn encode_traces(res: Resource, spans: List[trace.Span]) -> Bytes
```

The body of an ExportTraceServiceRequest for `spans` (one ResourceSpans, one ScopeSpans). A span's
trace id is its request id when that is 32 hex digits, else the first 16 bytes of the SHA-256 of the id;
the `request` span of an id is a server span with the id as its trace, its other spans are internal
spans whose parent is that `request` span; span ids are the first 8 bytes of a SHA-256 of the span's
request id, name and start, so an export repeated after a retry names the same spans. A `request` span's
HTTP status becomes the span status (500 and above is an error) and the attribute `http.response.status_code`.

[Source: `std/otlp.xo:26`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L26)

### encode_traces_json {#encode_traces_json}

```xo
fn encode_traces_json(res: Resource, spans: List[trace.Span]) -> Bytes
```

The same ExportTraceServiceRequest in OTLP's JSON mapping (the body of OTLP/HTTP with `Content-Type:
application/json`), written as OpenTelemetry Go's otlptracehttp writes it: lowerCamelCase field names, trace
and span ids as upper case hex (as Go's otlpjson writes them), 64 bit integers as strings, empty fields left out, an all zero parent span id
left out, and NaN and the infinities as the strings `NaN`, `Infinity` and `-Infinity`.

[Source: `std/otlp.xo:32`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L32)

### encode_metrics {#encode_metrics}

```xo
fn encode_metrics(res: Resource, reg: metrics.Registry, start_ms: Int, now_ms: Int) -> Bytes
```

The body of an ExportMetricsServiceRequest for the families of `reg` (one ResourceMetrics, one ScopeMetrics),
every point cumulative since `start_ms` and stamped `now_ms` (Unix milliseconds): a counter is a monotonic Sum,
a gauge a Gauge, a histogram a Histogram (bucket counts per bucket, not cumulative, as OTLP has them), a summary
a Summary with its count and sum (no quantile values); a label becomes a string attribute of the point.

[Source: `std/otlp.xo:38`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L38)

### encode_logs {#encode_logs}

```xo
fn encode_logs(res: Resource, records: List[log.Record]) -> Bytes
```

The body of an ExportLogsServiceRequest for `records` (one ResourceLogs), as OpenTelemetry Go's otelslog bridge
and otlploghttp write log/slog records: a record of the main module goes in the ScopeLogs of the Resource's
scope and version, another module's in one named by its path and version (`module` split at `@`), the groups
in order of first appearance. A record's severity is Go's slog level plus 9 (DEBUG 5, INFO 9, WARN 13, ERROR
17) with its text, its body the message, its time and observed time the time it was written, and its
attributes its values in order: strings, Ints, Floats and Bools as themselves, a UInt past Int's range as a
double, a Duration as Int nanoseconds, a Time as Int Unix nanoseconds, a group as a key-value list (a group
with an empty key inlined). A record with no `values` has its `fields` as string attributes.

[Source: `std/otlp.xo:48`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L48)

### exporter {#exporter}

```xo
fn exporter(client: http.Client, endpoint: Str, res: Resource, clock: Clock[clock], rand: Rand[rand]) -> Exporter
```

An exporter to the collector at `endpoint` (`http://host:4318`, no path), for the spans and metrics of `res`.

[Source: `std/otlp.xo:119`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L119)

### grpc_exporter {#grpc_exporter}

```xo
fn grpc_exporter(client: http.Client, endpoint: Str, res: Resource, clock: Clock[clock], rand: Rand[rand]) -> Exporter
```

An OTLP/gRPC exporter to the collector at `endpoint` (`http://host:4317` for plain HTTP/2, or `https://`),
as OpenTelemetry Go's otlptracegrpc and otlpmetricgrpc: unary calls to
`/opentelemetry.proto.collector.trace.v1.TraceService/Export` and `.../metrics.v1.MetricsService/Export`
carrying the same protobuf messages, the headers sent as metadata (lower cased), `Compression.Gzip` as
`grpc-encoding: gzip`, and the response's partial success read as `ExportErr.Partial`. Canceled,
DeadlineExceeded, Aborted, OutOfRange, Unavailable (a connection that fails is Unavailable) and DataLoss
are retried on the schedule of `backoff`, ResourceExhausted only when the status carries a
google.rpc.RetryInfo, waiting at least the RetryInfo's delay; any other status is `ExportErr.Grpc`. The
encoding is always protobuf.

[Source: `std/otlp.xo:129`](https://github.com/xo-lang/xo/blob/main/std/otlp.xo#L129)
