---
title: "std/websocket"
linkTitle: "websocket"
description: "WebSockets (RFC 6455) with gorilla/websocket's behavior: a handler upgrades its request, a client dials, and either side reads and writes messages."
toc: true
module: "std/websocket"
source: "https://github.com/xo-lang/xo/blob/main/std/websocket.xo"
generated: "scripts/sync-content.py from `xo doc std/websocket`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Message`](#Message)
- type [`Kind`](#Kind)
- type [`WsErr`](#WsErr)
  - method [`WsErr.display`](#WsErr.display)
- type [`WsConn`](#WsConn)
  - method [`WsConn.read`](#WsConn.read)
  - method [`WsConn.write`](#WsConn.write)
  - method [`WsConn.write_text`](#WsConn.write_text)
  - method [`WsConn.ping`](#WsConn.ping)
  - method [`WsConn.close`](#WsConn.close)
  - method [`WsConn.subprotocol`](#WsConn.subprotocol)
  - method [`WsConn.set_deadline`](#WsConn.set_deadline)
  - method [`WsConn.set_read_deadline`](#WsConn.set_read_deadline)
  - method [`WsConn.set_write_deadline`](#WsConn.set_write_deadline)
  - method [`WsConn.on_ping`](#WsConn.on_ping)
  - method [`WsConn.on_pong`](#WsConn.on_pong)
  - method [`WsConn.pong`](#WsConn.pong)
  - method [`WsConn.on_close`](#WsConn.on_close)
  - method [`WsConn.local_addr`](#WsConn.local_addr)
  - method [`WsConn.remote_addr`](#WsConn.remote_addr)
  - method [`WsConn.writer`](#WsConn.writer)
  - method [`WsConn.set_write_compression`](#WsConn.set_write_compression)
  - method [`WsConn.set_compression_level`](#WsConn.set_compression_level)
  - method [`WsConn.write_prepared`](#WsConn.write_prepared)
- type [`MsgWriter`](#MsgWriter)
  - method [`MsgWriter.write`](#MsgWriter.write)
  - method [`MsgWriter.close`](#MsgWriter.close)
- type [`Prepared`](#Prepared)
- type [`Joined`](#Joined)
  - method [`Joined.read`](#Joined.read)
- fn [`prepare`](#prepare)
- fn [`join`](#join)
- fn [`is_upgrade`](#is_upgrade)
- fn [`upgrade`](#upgrade)
- fn [`dial`](#dial)

## Types

### Message {#Message}

```xo
struct Message {
  kind: Kind
  data: Bytes
}
```

A whole message: its kind and data (a text message's data is valid
UTF-8).

[Source: `std/websocket.xo:10`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L10)

### Kind {#Kind}

```xo
enum Kind {
  Text
  Binary
}
```

[Source: `std/websocket.xo:15`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L15)

### WsErr {#WsErr}

```xo
enum WsErr {
  Closed(code: Int, reason: Str)
  Protocol(msg: Str)
  TooBig(limit: Int)
  Net(err: NetErr)
  Handshake(status: Int, msg: Str)
}
```

Why a connection stopped or an operation failed. Displays as
gorilla's errors: `websocket: close 1001 (going away): bye`,
`websocket: unknown opcode 3`, `websocket: read limit exceeded`,
`websocket: bad handshake`.

[Source: `std/websocket.xo:24`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L24)

#### WsErr.display {#WsErr.display}

```xo
fn (e: WsErr) display() -> Str
```

[Source: `std/websocket.xo:39`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L39)

### WsConn {#WsConn}

```xo
struct WsConn {}
```

A WebSocket connection, either side. One task may read while another
writes; writes are whole messages, one at a time.

[Source: `std/websocket.xo:43`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L43)

#### WsConn.read {#WsConn.read}

```xo
fn (c: WsConn) read() -> Message ! WsErr
```

The next whole message. Pings are answered with pongs and pongs
skipped; a close frame is answered and is `Closed`.

[Source: `std/websocket.xo:47`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L47)

#### WsConn.write {#WsConn.write}

```xo
fn (c: WsConn) write(m: Message) -> () ! WsErr
```

[Source: `std/websocket.xo:48`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L48)

#### WsConn.write_text {#WsConn.write_text}

```xo
fn (c: WsConn) write_text(s: Str) -> () ! WsErr
```

[Source: `std/websocket.xo:49`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L49)

#### WsConn.ping {#WsConn.ping}

```xo
fn (c: WsConn) ping(data: Bytes = b"") -> () ! WsErr
```

[Source: `std/websocket.xo:50`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L50)

#### WsConn.close {#WsConn.close}

```xo
fn (c: WsConn) close(code: Int = 1000, reason: Str = "") -> () ! WsErr
```

Sends a close frame with code and reason (none for 1005) and closes
the connection; later writes fail.

[Source: `std/websocket.xo:53`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L53)

#### WsConn.subprotocol {#WsConn.subprotocol}

```xo
fn (c: WsConn) subprotocol() -> Str
```

The subprotocol the server chose ("" for none).

[Source: `std/websocket.xo:55`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L55)

#### WsConn.set_deadline {#WsConn.set_deadline}

```xo
fn (c: WsConn) set_deadline(clock: Clock, t: Time?) uses clock
```

Deadlines (decision 0430), gorilla's SetReadDeadline and
SetWriteDeadline: a read or write past its deadline fails with
Net(Timeout), and the connection stays failed. None clears it.

[Source: `std/websocket.xo:59`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L59)

#### WsConn.set_read_deadline {#WsConn.set_read_deadline}

```xo
fn (c: WsConn) set_read_deadline(clock: Clock, t: Time?) uses clock
```

[Source: `std/websocket.xo:60`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L60)

#### WsConn.set_write_deadline {#WsConn.set_write_deadline}

```xo
fn (c: WsConn) set_write_deadline(clock: Clock, t: Time?) uses clock
```

[Source: `std/websocket.xo:61`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L61)

#### WsConn.on_ping {#WsConn.on_ping}

```xo
fn (c: WsConn) on_ping[fx: Effects](f: fn(Bytes) -> () uses fx) uses fx
```

gorilla's SetPingHandler (decision 0430): f runs for each ping that
read() reads, in place of the automatic pong (send one with `pong`).
A later call replaces f. f runs inside read(), so it must not call
read().

[Source: `std/websocket.xo:66`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L66)

#### WsConn.on_pong {#WsConn.on_pong}

```xo
fn (c: WsConn) on_pong[fx: Effects](f: fn(Bytes) -> () uses fx) uses fx
```

gorilla's SetPongHandler (decision 0430): f runs for each pong that
read() reads (a keepalive moves the read deadline here).

[Source: `std/websocket.xo:69`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L69)

#### WsConn.pong {#WsConn.pong}

```xo
fn (c: WsConn) pong(data: Bytes = b"") -> () ! WsErr
```

A pong control frame, as gorilla's WriteControl(PongMessage).

[Source: `std/websocket.xo:71`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L71)

#### WsConn.on_close {#WsConn.on_close}

```xo
fn (c: WsConn) on_close[fx: Effects](f: fn(Int, Str) -> () uses fx) uses fx
```

gorilla's SetCloseHandler: f runs with the code and reason of the
peer's close frame that read() reads, in place of the automatic close
reply (send one with `close`); read() still returns `Closed`. A later
call replaces f. f runs inside read(), so it must not call read().

[Source: `std/websocket.xo:76`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L76)

#### WsConn.local_addr {#WsConn.local_addr}

```xo
fn (c: WsConn) local_addr() -> Str
```

gorilla's LocalAddr and RemoteAddr: the connection's "host:port".

[Source: `std/websocket.xo:78`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L78)

#### WsConn.remote_addr {#WsConn.remote_addr}

```xo
fn (c: WsConn) remote_addr() -> Str
```

[Source: `std/websocket.xo:79`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L79)

#### WsConn.writer {#WsConn.writer}

```xo
fn (c: WsConn) writer(kind: Kind) -> MsgWriter
```

gorilla's NextWriter: one message of kind written in pieces, as
frames of up to 4096 bytes; as gorilla's, the data of a text message
is not checked as UTF-8 (write_text's Str is). Other writes do not
wait for the writer: use one writer or whole messages at a time.

[Source: `std/websocket.xo:84`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L84)

#### WsConn.set_write_compression {#WsConn.set_write_compression}

```xo
fn (c: WsConn) set_write_compression(on: Bool)
```

gorilla's EnableWriteCompression: whether this side compresses the
messages it writes from now on (on by default; nothing changes when
permessage-deflate was not agreed: upgrade's and dial's compress).

[Source: `std/websocket.xo:88`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L88)

#### WsConn.set_compression_level {#WsConn.set_compression_level}

```xo
fn (c: WsConn) set_compression_level(level: compress.Level)
```

gorilla's SetCompressionLevel: the level of the messages this side
compresses from now on (BestSpeed by default, as gorilla's).

[Source: `std/websocket.xo:91`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L91)

#### WsConn.write_prepared {#WsConn.write_prepared}

```xo
fn (c: WsConn) write_prepared(p: Prepared) -> () ! WsErr
```

gorilla's WritePreparedMessage: the prepared message as one frame.

[Source: `std/websocket.xo:93`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L93)

### MsgWriter {#MsgWriter}

```xo
struct MsgWriter {}
```

A message being written in pieces (WsConn.writer).

[Source: `std/websocket.xo:96`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L96)

#### MsgWriter.write {#MsgWriter.write}

```xo
fn (w: MsgWriter) write(data: Bytes) -> () ! WsErr
```

Appends data to the message; full 4096 byte frames go out.

[Source: `std/websocket.xo:99`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L99)

#### MsgWriter.close {#MsgWriter.close}

```xo
fn (w: MsgWriter) close() -> () ! WsErr
```

Sends what is left as the final frame; later writes fail.

[Source: `std/websocket.xo:101`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L101)

### Prepared {#Prepared}

```xo
struct Prepared {}
```

A message framed once for many connections (gorilla's
PreparedMessage): written as WsConn.write writes it, compressed when
the connection compresses.

[Source: `std/websocket.xo:106`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L106)

### Joined {#Joined}

```xo
struct Joined {}
```

The messages c reads as one stream of bytes, each message's data
followed by term (gorilla's JoinMessages): `read` gives the next bytes.
One task reads it at a time; c's own reads take whole messages from
the same stream.

[Source: `std/websocket.xo:115`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L115)

#### Joined.read {#Joined.read}

```xo
fn (j: Joined) read(max: Int = 32768) -> Bytes ! WsErr
```

The next 1 to max bytes of the stream, reading the next message when
the last is used up (an empty message with an empty term gives
nothing, so the read goes on). A close or failure is read()'s error.

[Source: `std/websocket.xo:123`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L123)

## Functions

### prepare {#prepare}

```xo
fn prepare(m: Message) -> Prepared
```

gorilla's NewPreparedMessage.

[Source: `std/websocket.xo:109`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L109)

### join {#join}

```xo
fn join(c: WsConn, term: Str = "") -> Joined
```

gorilla's JoinMessages.

[Source: `std/websocket.xo:118`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L118)

### is_upgrade {#is_upgrade}

```xo
fn is_upgrade(req: http.Request) -> Bool
```

gorilla's IsWebSocketUpgrade: whether req asks for a WebSocket
(`Connection: upgrade` and `Upgrade: websocket`), without upgrading.

[Source: `std/websocket.xo:127`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L127)

### upgrade {#upgrade}

```xo
fn upgrade[fx: Effects](req: http.Request, f: fn(WsConn) -> () uses fx, protocols: List[Str] = [], origins: List[Str] = [], max_message: Int = 1048576, compress: Bool = false) -> http.Response uses fx
```

The response that upgrades req to a WebSocket and runs f with it (the
connection closes when f returns), as gorilla's Upgrader: GET,
`Connection: upgrade`, `Upgrade: websocket`, `Sec-WebSocket-Version:
13`, a key of 16 bytes, and an `Origin` whose host and port are the
request's Host (or one of origins; `["*"]` allows any); else 400, 405,
or 403 with
the status text. The first of protocols the client offers is the
subprotocol. compress (gorilla's EnableCompression) answers a client's
permessage-deflate offer (RFC 7692) with no context takeover either
way: each message is deflated alone.

[Source: `std/websocket.xo:139`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L139)

### dial {#dial}

```xo
fn dial(net: Net, url: Str, headers: Map[Str, Str] = {}, protocols: List[Str] = [], max_message: Int = 1048576, roots: Bytes = b"", compress: Bool = false, proxy: http.Url? = None) -> WsConn ! WsErr uses net.dial
```

A client connection to url (`ws://host[:port]/path?query`, or
`wss://` over TLS through std/tls, verified against roots, a PEM
bundle, when given, else the system's), as gorilla's Dialer: the
handshake with headers and the protocols offered, the 101 and its
Sec-WebSocket-Accept checked. compress (gorilla's EnableCompression)
offers permessage-deflate with no context takeover; an answer whose
server keeps context (no server_no_context_takeover) is
Handshake(101, "websocket: invalid compression negotiation"), one
without client_no_context_takeover is taken (gorilla refuses it).
proxy (gorilla's Dialer.Proxy) connects through a proxy: `http://`
with a CONNECT tunnel (Proxy-Authorization: Basic when the URL has a
password), `socks5://` (RFC 1928, with RFC 1929's user and password);
another scheme is Net(`proxy: unknown scheme: S`). A refused CONNECT
is Net with the proxy's reason phrase, as gorilla's. For gorilla's
default ProxyFromEnvironment pass `httpproxy.proxy_from_env(env)` of
the URL with ws mapped to http and wss to https.

[Source: `std/websocket.xo:157`](https://github.com/xo-lang/xo/blob/main/std/websocket.xo#L157)
