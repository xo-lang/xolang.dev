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

[Source: `std/trace.xo:52`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L52)

### Attr {#Attr}

```xo
pub struct Attr {
  pub key: Str
  pub value: AttrValue
} derive Json
```

One attribute: a key and its value.

[Source: `std/trace.xo:60`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L60)

### Event {#Event}

```xo
pub struct Event {
  pub name: Str
  pub time_ns: Int
  pub attributes as ",omitempty": List[Attr] = []
} derive Json
```

A timestamped event inside a span (`time_ns` is Unix nanoseconds).

[Source: `std/trace.xo:66`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L66)

### Ring {#Ring}

```xo
pub struct Ring {
  pub buf: Mutex[RingSlots]
  pub cap: Int
}
```

A bounded ring of the last `cap` spans. Cloning shares it. Its fields
are internal.

[Source: `std/trace.xo:74`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L74)

#### Ring.middleware {#Ring.middleware}

```xo
pub fn (r: Ring) middleware(rand: Rand[rand], clock: Clock[clock]) -> fn(http.Request, http.Next) -> http.Response uses (rand, clock, sync)
```

The request id middleware (`router.wrap(ring.middleware(rand, clock))`):
takes the id from the `X-Request-Id` header (when it is 1 to 64
printable characters) or makes a random 64 bit one, puts it in the
request (`id(req)`), answers it in the `X-Request-Id` header, and
records a `request` span.

[Source: `std/trace.xo:96`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L96)

#### Ring.record {#Ring.record}

```xo
pub fn (r: Ring) record(id: Str, name: Str, start: Time, d: Duration)
```

Records a span of the work started at `start` that took `d`, for the
request `id`.

[Source: `std/trace.xo:116`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L116)

#### Ring.spans {#Ring.spans}

```xo
pub fn (r: Ring) spans(min: Duration, n: Int) -> List[Span]
```

The spans, newest first, of at most `n` (all when n \<= 0) whose
duration is at least `min`.

[Source: `std/trace.xo:122`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L122)

#### Ring.handler {#Ring.handler}

```xo
pub fn (r: Ring) handler(auth: fn(http.Request) -> Bool) -> fn(http.Request) -> http.Response uses sync
```

A handler answering the spans as JSON (`?slow=MILLIS&n=N`; defaults 0
and 100): `router.handle("GET /debug/requests", ring.handler(auth))`;
a request for which `auth` answers false gets 403.

[Source: `std/trace.xo:245`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L245)

### RingSlots {#RingSlots}

```xo
pub struct RingSlots {
  pub spans: List[Span]
  pub head: Int
}
```

A Ring's spans (internal): up to cap of them, the oldest at head once
it is full, where the next span goes.

[Source: `std/trace.xo:81`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L81)

### Recorder {#Recorder}

```xo
pub struct Recorder {
  pub ring: Ring
  pub clock: Clock[clock]
  pub rand: Rand[rand]
}
```

Starts and ends spans into a Ring with ids from `rand` and times from `clock`. Cloning shares it.

[Source: `std/trace.xo:144`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L144)

#### Recorder.start {#Recorder.start}

```xo
pub fn (r: Recorder) start(name: Str, parent: (Str, Str)? = None, kind: SpanKind = SpanKind.Internal, attributes: List[Attr] = [], scope: Str = "", scope_version: Str = "", schema_url: Str = "") -> Active uses (clock, rand)
```

Starts a span. `parent` is the (trace id, span id) of its parent; None starts a new trace (16
random bytes; span ids are 8; never all zero). The span's id (the request id of the Ring) is
its trace id.

[Source: `std/trace.xo:167`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L167)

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

[Source: `std/trace.xo:157`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L157)

#### Active.ids {#Active.ids}

```xo
pub fn (a: Active) ids() -> (Str, Str)
```

The (trace id, span id) of the span, as hex.

[Source: `std/trace.xo:193`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L193)

#### Active.set_attributes {#Active.set_attributes}

```xo
pub fn (a: Active) set_attributes(attrs: List[Attr])
```

Adds attributes; a key already set takes the new value (OpenTelemetry's last value wins).

[Source: `std/trace.xo:198`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L198)

#### Active.add_event {#Active.add_event}

```xo
pub fn (a: Active) add_event(name: Str, attributes: List[Attr] = []) uses clock
```

Adds an event stamped now.

[Source: `std/trace.xo:205`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L205)

#### Active.set_status {#Active.set_status}

```xo
pub fn (a: Active) set_status(code: StatusCode, message: Str = "")
```

Sets the status. A message is kept for Error only, as OpenTelemetry Go does.

[Source: `std/trace.xo:215`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L215)

#### Active.end {#Active.end}

```xo
pub fn (a: Active) end() uses clock
```

Ends the span now and records it into the Ring; ending again does nothing.

[Source: `std/trace.xo:222`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L222)

## Functions

### ring {#ring}

```xo
pub fn ring(cap: Int = 1000) -> Ring
```

A ring of the last `cap` spans (default 1000).

[Source: `std/trace.xo:87`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L87)

### id {#id}

```xo
pub fn id(req: http.Request) -> Str
```

The id of a request that passed through the middleware, else "".

[Source: `std/trace.xo:110`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L110)

### recorder {#recorder}

```xo
pub fn recorder(ring: Ring, clock: Clock[clock], rand: Rand[rand]) -> Recorder
```

A recorder writing into `ring`.

[Source: `std/trace.xo:151`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L151)

### key {#key}

```xo
fn key() -> http.Key[Str]
```

[Source: `std/trace.xo:256`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L256)

### valid_id {#valid_id}

```xo
fn valid_id(s: Str) -> Bool
```

1 to 64 printable ASCII characters, no spaces.

[Source: `std/trace.xo:261`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L261)

### push {#push}

```xo
fn push(r: Ring, s: Span)
```

[Source: `std/trace.xo:280`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L280)

### unix_nanos {#unix_nanos}

```xo
fn unix_nanos(t: Time) -> Int
```

Unix nanoseconds of an instant.

[Source: `std/trace.xo:295`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L295)

### rand_hex {#rand_hex}

```xo
fn rand_hex(rand: Rand, n: Int) -> Str uses rand
```

n random bytes (a multiple of 4) as hex, never all zero. The words
come from Rand.int, not Rand.bytes: an id needs no operating system
entropy (otel-go draws its ids from a math/rand seeded once), and
Rand.int reads the userspace ChaCha8 source (decision 0669) where
Rand.bytes is a system call each (2026-11-16).

[Source: `std/trace.xo:305`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L305)

### hex_words {#hex_words}

```xo
fn hex_words(rand: Rand, words: Int) -> (Bool, Str) uses rand
```

words random 32 bit words as hex, and whether any was not zero.

[Source: `std/trace.xo:316`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L316)

### merge_attrs {#merge_attrs}

```xo
fn merge_attrs(base: List[Attr], attrs: List[Attr]) -> List[Attr]
```

attrs merged into base: a key already there takes the new value in place.

[Source: `std/trace.xo:335`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L335)

### span_set_status {#span_set_status}

```xo
fn span_set_status(s: Span, code: StatusCode, message: Str) -> Span
```

OpenTelemetry Go's SetStatus: Unset changes nothing, Ok is final and drops its description, Error keeps the last message
(until an Ok).

[Source: `std/trace.xo:355`](https://github.com/xo-lang/xo/blob/main/std/trace.xo#L355)
