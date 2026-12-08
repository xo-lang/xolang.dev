---
title: "std/sse"
linkTitle: "sse"
description: "Server-sent events: the WHATWG `text/event-stream` format (HTML Living Standard 9.2.6, \"Event stream interpretation\"), both directions, over any byte source."
toc: true
module: "std/sse"
source: "https://github.com/xo-lang/xo/blob/main/std/sse.xo"
generated: "scripts/sync-content.py from `xo doc std/sse`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`MAX_LINE`](#MAX_LINE)
- type [`Event`](#Event)
- type [`SseErr`](#SseErr)
  - method [`SseErr.display`](#SseErr.display)
- type [`Parser`](#Parser)
  - method [`Parser.feed`](#Parser.feed)
  - method [`Parser.fail`](#Parser.fail)
  - method [`Parser.last_event_id`](#Parser.last_event_id)
  - method [`Parser.retry`](#Parser.retry)
  - method [`Parser.dispatched_id`](#Parser.dispatched_id)
  - method [`Parser.set_last_event_id`](#Parser.set_last_event_id)
  - method [`Parser.line`](#Parser.line)
- type [`ReadErr`](#ReadErr)
- type [`Reader`](#Reader)
  - method [`Reader.next`](#Reader.next)
  - method [`Reader.last_event_id`](#Reader.last_event_id)
  - method [`Reader.retry`](#Reader.retry)
  - method [`Reader.dispatched_id`](#Reader.dispatched_id)
- type [`Attempt`](#Attempt)
- type [`SourceErr`](#SourceErr)
  - method [`SourceErr.display`](#SourceErr.display)
- type [`Source`](#Source)
  - method [`Source.next`](#Source.next)
  - method [`Source.last_event_id`](#Source.last_event_id)
  - method [`Source.retry_ms`](#Source.retry_ms)
- fn [`parser`](#parser)
- fn [`utf8`](#utf8)
- fn [`digits`](#digits)
- fn [`reader`](#reader)
- fn [`encode`](#encode)
- fn [`no_break`](#no_break)
- fn [`comment`](#comment)
- fn [`send`](#send)
- fn [`headers`](#headers)
- fn [`source`](#source)
- fn [`subscribe`](#subscribe)

## Constants

### MAX_LINE {#MAX_LINE}

```xo
pub const MAX_LINE: Int = 1048576
```

The longest line a Parser takes by default (Go's bufio.Scanner limit
of 1 MiB, as azcore's and openai-go's readers); a longer one is
SseErr.TooLong. Several data lines make one event, so an event may be
longer.

[Source: `std/sse.xo:21`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L21)

## Types

### Event {#Event}

```xo
pub struct Event {
  pub event: Str = "message"
  pub data: Str = ""
  pub id: Str = ""
}
```

One dispatched event (the WHATWG MessageEvent's fields).

[Source: `std/sse.xo:24`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L24)

### SseErr {#SseErr}

```xo
pub open enum SseErr {
  TooLong(limit: Int)
}
```

Why a stream could not be read.

[Source: `std/sse.xo:37`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L37)

#### SseErr.display {#SseErr.display}

```xo
pub fn (e: SseErr) display() -> Str
```

[Source: `std/sse.xo:42`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L42)

### Parser {#Parser}

```xo
pub struct Parser {
  max_line: Int = MAX_LINE
  buf: Bytes = b""
  started: Bool = false
  skip_lf: Bool = false
  event: Str = ""
  data: BytesBuilder = BytesBuilder.new()
  have_data: Bool = false
  last_id: Str = ""
  pending: List[Bytes] = []
  pending_len: Int = 0
  dispatched_id: Str = ""
  retry_ms: Int? = None
  failed: SseErr? = None
}
```

The event-stream parser: bytes in, events out. Lines end at CRLF, LF or
a lone CR, also split across chunks; a UTF-8 BOM at the start is
dropped; field values are decoded as UTF-8 with replacement.

[Source: `std/sse.xo:51`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L51)

#### Parser.feed {#Parser.feed}

```xo
pub fn (var p: Parser) feed(chunk: Bytes) -> List[Event] ! SseErr
```

The events chunk completes, in order. A line over the limit is an
error, and every later feed returns it too.

[Source: `std/sse.xo:86`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L86)

#### Parser.fail {#Parser.fail}

```xo
fn (var p: Parser) fail(e: SseErr) -> List[Event] ! SseErr
```

[Source: `std/sse.xo:188`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L188)

#### Parser.last_event_id {#Parser.last_event_id}

```xo
pub fn (p: Parser) last_event_id() -> Str
```

The last event ID so far (the WHATWG last event ID buffer), "" before
any `id` field.

[Source: `std/sse.xo:198`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L198)

#### Parser.retry {#Parser.retry}

```xo
pub fn (p: Parser) retry() -> Int?
```

The reconnection time the latest valid `retry` field set, in
milliseconds; None before one.

[Source: `std/sse.xo:202`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L202)

#### Parser.dispatched_id {#Parser.dispatched_id}

```xo
pub fn (p: Parser) dispatched_id() -> Str
```

The last event ID as of the latest blank line, "" before one: the
WHATWG event source's last event ID string, which a reconnection sends
as Last-Event-ID. Unlike last_event_id, an `id` of an event not yet
ended (one a break cuts off) is not in it; an id-only event (a blank
line with no data, never dispatched as an Event) is.

[Source: `std/sse.xo:209`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L209)

#### Parser.set_last_event_id {#Parser.set_last_event_id}

```xo
pub fn (var p: Parser) set_last_event_id(id: Str)
```

Starts from a client's saved cursor (its Last-Event-ID), as a
reconnected stream does.

[Source: `std/sse.xo:213`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L213)

#### Parser.line {#Parser.line}

```xo
fn (var p: Parser) line(l: Bytes) -> Event?
```

One line, its terminator removed: a field, a comment, or the empty line
that dispatches.

[Source: `std/sse.xo:220`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L220)

### ReadErr {#ReadErr}

```xo
pub enum ReadErr[E] {
  Format(e: SseErr)
  Source(e: E)
}
```

Why a Reader stopped: the stream's format or its source.

[Source: `std/sse.xo:356`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L356)

### Reader {#Reader}

```xo
pub struct Reader[E, fx: Effects] {
  src: fn(Int) -> Bytes? ! E uses fx
  read_size: Int
  p: Parser
  pending: List[Event] = []
  at: Int = 0
  done: Bool = false
}
```

Events read from a byte source as they arrive: `next` until None. At
the end of the source an unfinished event is dropped, as the standard
says.

[Source: `std/sse.xo:364`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L364)

#### Reader.next {#Reader.next}

```xo
pub fn (var r: Reader[E, fx]) next() -> Event? ! ReadErr[E] uses fx
```

The next event; None at the end of the source. An error ends the
reader: `next` returns None after it.

[Source: `std/sse.xo:387`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L387)

#### Reader.last_event_id {#Reader.last_event_id}

```xo
pub fn (r: Reader[E, fx]) last_event_id() -> Str
```

The stream's last event ID so far (see Parser.last_event_id).

[Source: `std/sse.xo:420`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L420)

#### Reader.retry {#Reader.retry}

```xo
pub fn (r: Reader[E, fx]) retry() -> Int?
```

The latest `retry` in milliseconds (see Parser.retry).

[Source: `std/sse.xo:423`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L423)

#### Reader.dispatched_id {#Reader.dispatched_id}

```xo
pub fn (r: Reader[E, fx]) dispatched_id() -> Str
```

The last event ID as of the latest blank line read (see
Parser.dispatched_id): once next has returned every event, the
Last-Event-ID a reconnection sends.

[Source: `std/sse.xo:428`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L428)

### Attempt {#Attempt}

```xo
pub enum Attempt[E, fx: Effects] {
  Open(read: fn(Int) -> Bytes? ! E uses fx)
  Retry(e: E)
  Stop
  Fail(e: E)
}
```

One connection attempt of a Source: the stream's bytes, or why there
are none.

[Source: `std/sse.xo:493`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L493)

### SourceErr {#SourceErr}

```xo
pub enum SourceErr[E] {
  Format(e: SseErr)
  Failed(e: E)
  GaveUp(e: E)
}
```

Why a Source stopped.

[Source: `std/sse.xo:506`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L506)

#### SourceErr.display {#SourceErr.display}

```xo
pub fn (e: SourceErr[E]) display() -> Str
```

[Source: `std/sse.xo:515`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L515)

### Source {#Source}

```xo
pub struct Source[E, fx: Effects] {
  connect: fn(Str) -> Attempt[E, fx] uses fx
  clock: Clock[clock]
  retry_ms: Int
  max_retries: Int
  max_line: Int
  last_id: Str
  r: Reader[E, fx]? = None
  failures: Int = 0
  got: Bool = false
  done: Bool = false
}
```

An event stream that reconnects, as the standard's EventSource: when
the stream ends or breaks, it waits the reconnection time (retry_ms,
then each `retry` field's) and connects again with the last event ID,
which a stream event dispatched before the break left. An event cut
off by the break is dropped.

[Source: `std/sse.xo:528`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L528)

#### Source.next {#Source.next}

```xo
pub fn (var s: Source[E, fx]) next() -> Event? ! SourceErr[E] uses (fx, clock)
```

The next event, connecting and reconnecting as needed; None once the
server stopped the stream (Stop). An error ends the source.

[Source: `std/sse.xo:555`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L555)

#### Source.last_event_id {#Source.last_event_id}

```xo
pub fn (s: Source[E, fx]) last_event_id() -> Str
```

The last event ID so far (the next connection's Last-Event-ID).

[Source: `std/sse.xo:627`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L627)

#### Source.retry_ms {#Source.retry_ms}

```xo
pub fn (s: Source[E, fx]) retry_ms() -> Int
```

The reconnection time in milliseconds now.

[Source: `std/sse.xo:630`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L630)

## Functions

### parser {#parser}

```xo
pub fn parser(max_line: Int = MAX_LINE) -> Parser
```

A parser whose lines may be max_line bytes long (at least 1).

[Source: `std/sse.xo:77`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L77)

### utf8 {#utf8}

```xo
fn utf8(b: Bytes) -> Str
```

b decoded as the WHATWG Encoding Standard's UTF-8 decoder does: each
maximal subpart of an invalid sequence is one U+FFFD (`\xE2\x80a` is
one, then `a`), where Bytes.to_str_lossy, as Go's []rune, gives one per
byte.

[Source: `std/sse.xo:275`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L275)

### digits {#digits}

```xo
fn digits(b: Bytes) -> Bool
```

[Source: `std/sse.xo:343`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L343)

### reader {#reader}

```xo
pub fn reader[E, fx: Effects](src: fn(Int) -> Bytes? ! E uses fx, max_line: Int = MAX_LINE, read_size: Int = 32768, last_event_id: Str = "") -> Reader[E, fx]
```

A Reader over src, which returns at most its argument's bytes and None
at the end (http.BodyReader.read, http.ClientStream.read). last_event_id
starts the parser's cursor (a reconnection's).

[Source: `std/sse.xo:376`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L376)

### encode {#encode}

```xo
pub fn encode(data: Str, event: Str = "", id: Str? = None, retry: Int? = None) -> Str
```

An event's wire text: `event:` unless it is empty or `message`, `id:`
when given, `retry:` when given, one `data:` line for each line of data
(split at CRLF, LF and CR), then the empty line. A fault for an event
name or id with a line break, an id with NUL, or a negative retry:
each would change the stream's meaning.

[Source: `std/sse.xo:435`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L435)

### no_break {#no_break}

```xo
fn no_break(s: Str, what: Str)
```

[Source: `std/sse.xo:461`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L461)

### comment {#comment}

```xo
pub fn comment(text: Str = "") -> Str
```

A comment line (`: text`), which a reader ignores; a keep-alive that
stops an idle connection from timing out. Each line of text is its own
comment.

[Source: `std/sse.xo:470`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L470)

### send {#send}

```xo
pub fn send(w: http.BodyWriter, text: Str) -> () ! IoErr
```

Writes text (from encode or comment) to w and flushes it, so the event
leaves at once.

[Source: `std/sse.xo:480`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L480)

### headers {#headers}

```xo
pub fn headers() -> Map[Str, Str]
```

The response headers of an event stream: `Content-Type:
text/event-stream` and `Cache-Control: no-cache`.

[Source: `std/sse.xo:487`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L487)

### source {#source}

```xo
pub fn source[E, fx: Effects](clock: Clock[clock], connect: fn(Str) -> Attempt[E, fx] uses fx, retry_ms: Int = 3000, max_retries: Int = -1, last_event_id: Str = "", max_line: Int = MAX_LINE) -> Source[E, fx]
```

A Source calling connect with the last event ID ("" for none) for each
connection. max_retries: the failed attempts in a row (Retry, or a
stream that ended without an event) after which next gives up; -1 never.

[Source: `std/sse.xo:546`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L546)

### subscribe {#subscribe}

```xo
pub fn subscribe(c: http.Client, clock: Clock[clock], url: Str, headers: Map[Str, Str] = {}, retry_ms: Int = 3000, max_retries: Int = -1, last_event_id: Str = "") -> Source[http.ClientErr, net.dial]
```

A Source of GET url on c, as EventSource connects: Accept:
text/event-stream, Cache-Control: no-cache, Last-Event-ID when there is
one, and headers. A response other than 200 with a text/event-stream
content type fails it (Protocol with the status), 204 stops it; a
connection that fails, or a body cut short, is retried.

[Source: `std/sse.xo:637`](https://github.com/xo-lang/xo/blob/main/std/sse.xo#L637)
