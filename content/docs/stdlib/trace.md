---
title: "std/trace"
linkTitle: "trace"
description: "Request ids and a bounded ring of spans (what took how long inside a request), with no exporter: a handler reads the ring."
toc: true
module: "std/trace"
source: "https://github.com/xo-lang/xo/blob/main/std/trace.xo"
generated: "scripts/sync-content.py from `xo doc std/trace`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Span`](#Span)
- type [`SpanKind`](#SpanKind)
- type [`StatusCode`](#StatusCode)
- type [`TraceParent`](#TraceParent)
- type [`AttrValue`](#AttrValue)
- type [`Attr`](#Attr)
- type [`Event`](#Event)
- type [`Ring`](#Ring)
  - method [`Ring.middleware`](#Ring.middleware)
  - method [`Ring.record`](#Ring.record)
  - method [`Ring.spans`](#Ring.spans)
  - method [`Ring.handler`](#Ring.handler)
- type [`RingSlots`](#RingSlots)
- type [`Recorder`](#Recorder)
  - method [`Recorder.start`](#Recorder.start)
- type [`Active`](#Active)
  - method [`Active.ids`](#Active.ids)
  - method [`Active.set_attributes`](#Active.set_attributes)
  - method [`Active.add_event`](#Active.add_event)
  - method [`Active.set_status`](#Active.set_status)
  - method [`Active.end`](#Active.end)
- fn [`cut_rest`](#cut_rest)
- fn [`hex_value`](#hex_value)
- fn [`is_lower_hex`](#is_lower_hex)
- fn [`is_nonzero_hex`](#is_nonzero_hex)
- fn [`hex_u8`](#hex_u8)
- fn [`ts_key_rest`](#ts_key_rest)
- fn [`ts_simple_key`](#ts_simple_key)
- fn [`ts_tenant`](#ts_tenant)
- fn [`ts_system`](#ts_system)
- fn [`ts_key`](#ts_key)
- fn [`ts_value`](#ts_value)
- fn [`parse_tracestate`](#parse_tracestate)
- fn [`parse_traceparent`](#parse_traceparent)
- fn [`format_traceparent`](#format_traceparent)
- fn [`ring`](#ring)
- fn [`id`](#id)
- fn [`recorder`](#recorder)
- fn [`key`](#key)
- fn [`valid_id`](#valid_id)
- fn [`push`](#push)
- fn [`unix_nanos`](#unix_nanos)
- fn [`rand_hex`](#rand_hex)
- fn [`hex_words`](#hex_words)
- fn [`merge_attrs`](#merge_attrs)
- fn [`span_set_status`](#span_set_status)

## Types

### Span {#Span}

```xo
pub struct Span {
  pub id: Str
  pub name: Str
  pub start_ms: Int
  pub micros: Int
  pub status: Int
  pub trace_id as ",omitempty": Str = ""
  pub span_id as ",omitempty": Str = ""
  pub parent_id as ",omitempty": Str = ""
  pub kind as ",omitempty": SpanKind? = None
  pub attributes as ",omitempty": List[Attr] = []
  pub events as ",omitempty": List[Event] = []
  pub status_code as ",omitempty": StatusCode? = None
  pub status_message as ",omitempty": Str = ""
  pub start_ns as ",omitempty": Int = 0
  pub end_ns as ",omitempty": Int = 0
  pub scope as ",omitempty": Str = ""
  pub scope_version as ",omitempty": Str = ""
  pub schema_url as ",omitempty": Str = ""
} derive Json
```

One timed piece of work of a request: the request's id, the span's name
(`request` for the whole request, a program's own for the rest), when it
started (Unix milliseconds), how long it took (microseconds), and the
response status for `request` spans (0 otherwise).

The fields after `status` are OpenTelemetry's (decision 0580); all default to "as before" and
are left out of the JSON when empty, so a span that sets none of them reads and writes as it
did. `trace_id` (32 hex digits), `span_id` and `parent_id` (16; "root" makes a root span) name
the span; "" derives them as std/otlp always has. `kind` None keeps the request/internal rule,
`status_code` None the HTTP status rule. `start_ns` and `end_ns` (Unix nanoseconds, when
above 0) replace `start_ms` and `micros` in an export. `scope`, `scope_version` and
`schema_url` name the instrumentation scope ("" is the exporter's Resource scope).

[Source: `std/trace.xo:24`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L24)

### SpanKind {#SpanKind}

```xo
pub enum SpanKind { Unspecified, Internal, Server, Client, Producer, Consumer } derive Json
```

OTLP's SpanKind (the declaration order is OTLP's numbers).

[Source: `std/trace.xo:46`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L46)

### StatusCode {#StatusCode}

```xo
pub enum StatusCode { Unset, Ok, Error } derive Json
```

OTLP's Status.code.

[Source: `std/trace.xo:49`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L49)

### TraceParent {#TraceParent}

```xo
pub struct TraceParent {
  pub version: Int
  pub trace_id: Str
  pub span_id: Str
  pub flags: Int
  pub trace_state: Str = ""
} derive Json
```

A parsed W3C `traceparent` header: its version, the trace id (32
lowercase hex digits), the span id (16), the sampled (1) and random (2)
flag bits, and the `tracestate` header that came with it, its members
trimmed and joined as Go re-serializes them ("" when absent or invalid).

[Source: `std/trace.xo:60`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L60)

### AttrValue {#AttrValue}

```xo
pub enum AttrValue {
  Str(v: Str)
  Int(v: Int)
  Float(v: Float)
  Bool(v: Bool)
} derive Json
```

An attribute value: OTLP's scalar AnyValue kinds.

[Source: `std/trace.xo:280`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L280)

### Attr {#Attr}

```xo
pub struct Attr {
  pub key: Str
  pub value: AttrValue
} derive Json
```

One attribute: a key and its value.

[Source: `std/trace.xo:288`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L288)

### Event {#Event}

```xo
pub struct Event {
  pub name: Str
  pub time_ns: Int
  pub attributes as ",omitempty": List[Attr] = []
} derive Json
```

A timestamped event inside a span (`time_ns` is Unix nanoseconds).

[Source: `std/trace.xo:294`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L294)

### Ring {#Ring}

```xo
pub struct Ring {
  pub buf: Mutex[RingSlots]
  pub cap: Int
}
```

A bounded ring of the last `cap` spans. Cloning shares it. Its fields
are internal.

[Source: `std/trace.xo:302`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L302)

#### Ring.middleware {#Ring.middleware}

```xo
pub fn (r: Ring) middleware(rand: Rand[rand], clock: Clock[clock]) -> fn(http.Request, http.Next) -> http.Response uses (rand, clock, sync)
```

The request id middleware (`router.wrap(ring.middleware(rand, clock))`):
takes the id from the `X-Request-Id` header (when it is 1 to 64
printable characters) or makes a random 64 bit one, puts it in the
request (`id(req)`), answers it in the `X-Request-Id` header, and
records a `request` span.

[Source: `std/trace.xo:324`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L324)

#### Ring.record {#Ring.record}

```xo
pub fn (r: Ring) record(id: Str, name: Str, start: Time, d: Duration)
```

Records a span of the work started at `start` that took `d`, for the
request `id`.

[Source: `std/trace.xo:344`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L344)

#### Ring.spans {#Ring.spans}

```xo
pub fn (r: Ring) spans(min: Duration, n: Int) -> List[Span]
```

The spans, newest first, of at most `n` (all when n \<= 0) whose
duration is at least `min`.

[Source: `std/trace.xo:350`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L350)

#### Ring.handler {#Ring.handler}

```xo
pub fn (r: Ring) handler(auth: fn(http.Request) -> Bool) -> fn(http.Request) -> http.Response uses sync
```

A handler answering the spans as JSON (`?slow=MILLIS&n=N`; defaults 0
and 100): `router.handle("GET /debug/requests", ring.handler(auth))`;
a request for which `auth` answers false gets 403.

[Source: `std/trace.xo:473`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L473)

### RingSlots {#RingSlots}

```xo
pub struct RingSlots {
  pub spans: List[Span]
  pub head: Int
}
```

A Ring's spans (internal): up to cap of them, the oldest at head once
it is full, where the next span goes.

[Source: `std/trace.xo:309`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L309)

### Recorder {#Recorder}

```xo
pub struct Recorder {
  pub ring: Ring
  pub clock: Clock[clock]
  pub rand: Rand[rand]
}
```

Starts and ends spans into a Ring with ids from `rand` and times from `clock`. Cloning shares it.

[Source: `std/trace.xo:372`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L372)

#### Recorder.start {#Recorder.start}

```xo
pub fn (r: Recorder) start(name: Str, parent: (Str, Str)? = None, kind: SpanKind = SpanKind.Internal, attributes: List[Attr] = [], scope: Str = "", scope_version: Str = "", schema_url: Str = "") -> Active uses (clock, rand)
```

Starts a span. `parent` is the (trace id, span id) of its parent; None starts a new trace (16
random bytes; span ids are 8; never all zero). The span's id (the request id of the Ring) is
its trace id.

[Source: `std/trace.xo:395`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L395)

### Active {#Active}

```xo
pub struct Active {
  pub ring: Ring
  pub clock: Clock[clock]
  pub span: Mutex[Span]
  pub done: Mutex[Bool]
}
```

A span in progress. Its ids are known at start, so a caller can hand them to children. Cloning
shares it. Its fields are internal.

[Source: `std/trace.xo:385`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L385)

#### Active.ids {#Active.ids}

```xo
pub fn (a: Active) ids() -> (Str, Str)
```

The (trace id, span id) of the span, as hex.

[Source: `std/trace.xo:421`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L421)

#### Active.set_attributes {#Active.set_attributes}

```xo
pub fn (a: Active) set_attributes(attrs: List[Attr])
```

Adds attributes; a key already set takes the new value (OpenTelemetry's last value wins).

[Source: `std/trace.xo:426`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L426)

#### Active.add_event {#Active.add_event}

```xo
pub fn (a: Active) add_event(name: Str, attributes: List[Attr] = []) uses clock
```

Adds an event stamped now.

[Source: `std/trace.xo:433`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L433)

#### Active.set_status {#Active.set_status}

```xo
pub fn (a: Active) set_status(code: StatusCode, message: Str = "")
```

Sets the status. A message is kept for Error only, as OpenTelemetry Go does.

[Source: `std/trace.xo:443`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L443)

#### Active.end {#Active.end}

```xo
pub fn (a: Active) end() uses clock
```

Ends the span now and records it into the Ring; ending again does nothing.

[Source: `std/trace.xo:450`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L450)

## Functions

### cut_rest {#cut_rest}

```xo
fn cut_rest(s: Str, sep: Str) -> (Str, Str)
```

The byte s cut at its first sep, the rest "" when sep does not occur, as
Go's strings.Cut reports it.

[Source: `std/trace.xo:70`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L70)

### hex_value {#hex_value}

```xo
fn hex_value(c: UInt8) -> Int
```

The value of a lowercase hex digit, or -1 (the W3C format allows no
uppercase, and OpenTelemetry Go rejects it: hextable.Rev).

[Source: `std/trace.xo:79`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L79)

### is_lower_hex {#is_lower_hex}

```xo
fn is_lower_hex(s: Str, n: Int) -> Bool
```

Whether s is exactly n lowercase hex digits.

[Source: `std/trace.xo:90`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L90)

### is_nonzero_hex {#is_nonzero_hex}

```xo
fn is_nonzero_hex(s: Str) -> Bool
```

Whether s (lowercase hex) holds a digit other than '0'.

[Source: `std/trace.xo:103`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L103)

### hex_u8 {#hex_u8}

```xo
fn hex_u8(s: Str) -> Int
```

The value of a two digit lowercase hex number, -1 when not one.

[Source: `std/trace.xo:113`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L113)

### ts_key_rest {#ts_key_rest}

```xo
fn ts_key_rest(c: UInt8) -> Bool
```

Whether c may follow a tracestate key's first character: lowercase
alpha, digit, `_`, `-`, `*` or `/` (W3C trace-context-1, key).

[Source: `std/trace.xo:123`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L123)

### ts_simple_key {#ts_simple_key}

```xo
fn ts_simple_key(k: Str) -> Bool
```

A simple-key: a lowercase alpha, then up to 255 of the key's characters.

[Source: `std/trace.xo:128`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L128)

### ts_tenant {#ts_tenant}

```xo
fn ts_tenant(k: Str) -> Bool
```

A multi-tenant key's tenant-id: alpha or digit, then up to 240.

[Source: `std/trace.xo:142`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L142)

### ts_system {#ts_system}

```xo
fn ts_system(k: Str) -> Bool
```

A multi-tenant key's system-id: a lowercase alpha, then up to 13.

[Source: `std/trace.xo:156`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L156)

### ts_key {#ts_key}

```xo
fn ts_key(k: Str) -> Bool
```

A tracestate key: simple-key or tenant-id@system-id.

[Source: `std/trace.xo:170`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L170)

### ts_value {#ts_value}

```xo
fn ts_value(v: Str) -> Bool
```

A tracestate value: 1 to 256 characters, printable ASCII but `,` and
`=`, the last one not a space.

[Source: `std/trace.xo:179`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L179)

### parse_tracestate {#parse_tracestate}

```xo
pub fn parse_tracestate(ts: Str) -> Str?
```

Parses a `tracestate` header as Go's trace.ParseTraceState does: Some of
its members (keys trimmed of spaces and tabs, empty members dropped)
joined by "," as Go's TraceState.String writes them, None when a member
is malformed, a key repeats, or there are more than 32.

[Source: `std/trace.xo:201`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L201)

### parse_traceparent {#parse_traceparent}

```xo
pub fn parse_traceparent(h: Str, tracestate: Str = "") -> TraceParent?
```

Parses a W3C `traceparent` header (with its optional `tracestate`) as
OpenTelemetry Go's propagation.TraceContext.Extract does: None unless
the header is lowercase hex in the W3C shape, version 0 is 55 characters
with no extra fields and no reserved flag bits (a later version may carry
extra fields), and both ids are non-zero. A tracestate that is invalid
leaves trace_state "" but does not invalidate the parent.

[Source: `std/trace.xo:235`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L235)

### format_traceparent {#format_traceparent}

```xo
pub fn format_traceparent(trace_id: Str, span_id: Str, flags: Int) -> Str?
```

Formats a `traceparent` header from a trace id, span id and flags as
OpenTelemetry Go's TraceContext.Inject writes it: version 00, lowercase
hex ids (Go's TraceIDFromHex and SpanIDFromHex read no uppercase), and
the two flag digits of the sampled and random bits. None when either id
is not lowercase hex or is all zeros (Go's Inject writes no header for an
invalid span context).

[Source: `std/trace.xo:269`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L269)

### ring {#ring}

```xo
pub fn ring(cap: Int = 1000) -> Ring
```

A ring of the last `cap` spans (default 1000).

[Source: `std/trace.xo:315`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L315)

### id {#id}

```xo
pub fn id(req: http.Request) -> Str
```

The id of a request that passed through the middleware, else "".

[Source: `std/trace.xo:338`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L338)

### recorder {#recorder}

```xo
pub fn recorder(ring: Ring, clock: Clock[clock], rand: Rand[rand]) -> Recorder
```

A recorder writing into `ring`.

[Source: `std/trace.xo:379`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L379)

### key {#key}

```xo
fn key() -> http.Key[Str]
```

[Source: `std/trace.xo:484`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L484)

### valid_id {#valid_id}

```xo
fn valid_id(s: Str) -> Bool
```

1 to 64 printable ASCII characters, no spaces.

[Source: `std/trace.xo:489`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L489)

### push {#push}

```xo
fn push(r: Ring, s: Span)
```

[Source: `std/trace.xo:508`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L508)

### unix_nanos {#unix_nanos}

```xo
fn unix_nanos(t: Time) -> Int
```

Unix nanoseconds of an instant.

[Source: `std/trace.xo:523`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L523)

### rand_hex {#rand_hex}

```xo
fn rand_hex(rand: Rand, n: Int) -> Str uses rand
```

n random bytes (a multiple of 4) as hex, never all zero. The words
come from Rand.int, not Rand.bytes: an id needs no operating system
entropy (otel-go draws its ids from a math/rand seeded once), and
Rand.int reads the userspace ChaCha8 source (decision 0669) where
Rand.bytes is a system call each (2026-11-16).

[Source: `std/trace.xo:533`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L533)

### hex_words {#hex_words}

```xo
fn hex_words(rand: Rand, words: Int) -> (Bool, Str) uses rand
```

words random 32 bit words as hex, and whether any was not zero.

[Source: `std/trace.xo:544`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L544)

### merge_attrs {#merge_attrs}

```xo
fn merge_attrs(base: List[Attr], attrs: List[Attr]) -> List[Attr]
```

attrs merged into base: a key already there takes the new value in place.

[Source: `std/trace.xo:563`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L563)

### span_set_status {#span_set_status}

```xo
fn span_set_status(s: Span, code: StatusCode, message: Str) -> Span
```

OpenTelemetry Go's SetStatus: Unset changes nothing, Ok is final and drops its description, Error keeps the last message
(until an Ok).

[Source: `std/trace.xo:583`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L583)
