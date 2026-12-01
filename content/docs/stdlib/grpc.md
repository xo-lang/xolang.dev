---
title: "std/grpc"
linkTitle: "grpc"
description: "gRPC over std/http's HTTP/2."
toc: true
module: "std/grpc"
source: "https://github.com/xo-lang/xo/blob/main/std/grpc.xo"
generated: "scripts/sync-content.py from `xo doc std/grpc`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CODE_NAMES`](#CODE_NAMES)
- const [`RESOLVE_EVERY`](#RESOLVE_EVERY)
- type [`Code`](#Code)
  - method [`Code.number`](#Code.number)
- type [`FrameErr`](#FrameErr)
- type [`Status`](#Status)
  - method [`Status.display`](#Status.display)
- type [`Call`](#Call)
  - method [`Call.done`](#Call.done)
- type [`SecurityLevel`](#SecurityLevel)
  - method [`SecurityLevel.number`](#SecurityLevel.number)
  - method [`SecurityLevel.display`](#SecurityLevel.display)
- type [`AuthInfo`](#AuthInfo)
  - method [`AuthInfo.validate_authority`](#AuthInfo.validate_authority)
- type [`RequestInfo`](#RequestInfo)
- type [`PerRpcCreds`](#PerRpcCreds)
- type [`StreamNext`](#StreamNext)
- type [`UnaryNext`](#UnaryNext)
- type [`Interceptors`](#Interceptors)
- type [`RecvState`](#RecvState)
- type [`Recv`](#Recv)
  - method [`Recv.next`](#Recv.next)
- type [`Send`](#Send)
  - method [`Send.traced_head`](#Send.traced_head)
  - method [`Send.note_header`](#Send.note_header)
  - method [`Send.compressing`](#Send.compressing)
  - method [`Send.set_compressor`](#Send.set_compressor)
  - method [`Send.set_header`](#Send.set_header)
  - method [`Send.send_header`](#Send.send_header)
  - method [`Send.send`](#Send.send)
  - method [`Send.set_trailer`](#Send.set_trailer)
- type [`Server`](#Server)
  - method [`Server.with_stats_handler`](#Server.with_stats_handler)
  - method [`Server.intercept`](#Server.intercept)
  - method [`Server.intercept_unary`](#Server.intercept_unary)
  - method [`Server.services`](#Server.services)
  - method [`Server.with_max_recv`](#Server.with_max_recv)
  - method [`Server.with_max_send`](#Server.with_max_send)
  - method [`Server.unary`](#Server.unary)
  - method [`Server.stream`](#Server.stream)
  - method [`Server.unknown`](#Server.unknown)
  - method [`Server.router`](#Server.router)
- type [`ServerStats`](#ServerStats)
- type [`MethodInfo`](#MethodInfo)
- type [`ServiceInfo`](#ServiceInfo)
- type [`Client`](#Client)
  - method [`Client.with_default_metadata`](#Client.with_default_metadata)
  - method [`Client.with_default_timeout`](#Client.with_default_timeout)
  - method [`Client.with_on_finish`](#Client.with_on_finish)
  - method [`Client.with_stats_handler`](#Client.with_stats_handler)
  - method [`Client.tracer`](#Client.tracer)
  - method [`Client.opts`](#Client.opts)
  - method [`Client.finished`](#Client.finished)
  - method [`Client.with_unary_interceptor`](#Client.with_unary_interceptor)
  - method [`Client.with_stream_interceptor`](#Client.with_stream_interceptor)
  - method [`Client.with_message_interceptor`](#Client.with_message_interceptor)
  - method [`Client.with_keepalive`](#Client.with_keepalive)
  - method [`Client.with_idle_keepalive`](#Client.with_idle_keepalive)
  - method [`Client.with_service_config`](#Client.with_service_config)
  - method [`Client.with_disable_retry`](#Client.with_disable_retry)
  - method [`Client.with_max_call_attempts`](#Client.with_max_call_attempts)
  - method [`Client.with_max_retry_buffer`](#Client.with_max_retry_buffer)
  - method [`Client.method_config`](#Client.method_config)
  - method [`Client.backoff`](#Client.backoff)
  - method [`Client.throttle_fail`](#Client.throttle_fail)
  - method [`Client.throttle_ok`](#Client.throttle_ok)
  - method [`Client.with_health_watch`](#Client.with_health_watch)
  - method [`Client.with_balancer`](#Client.with_balancer)
  - method [`Client.with_addrs`](#Client.with_addrs)
  - method [`Client.with_dns`](#Client.with_dns)
  - method [`Client.with_resolver`](#Client.with_resolver)
  - method [`Client.with_lb_resolver`](#Client.with_lb_resolver)
  - method [`Client.target`](#Client.target)
  - method [`Client.canonical_target`](#Client.canonical_target)
  - method [`Client.with_gzip`](#Client.with_gzip)
  - method [`Client.with_max_recv`](#Client.with_max_recv)
  - method [`Client.with_max_send`](#Client.with_max_send)
  - method [`Client.with_per_rpc_creds`](#Client.with_per_rpc_creds)
  - method [`Client.with_authority`](#Client.with_authority)
  - method [`Client.with_call_authority`](#Client.with_call_authority)
  - method [`Client.with_call_creds`](#Client.with_call_creds)
  - method [`Client.unary`](#Client.unary)
  - method [`Client.unary_call`](#Client.unary_call)
  - method [`Client.unary_attempt`](#Client.unary_attempt)
  - method [`Client.unary_attempt_traced`](#Client.unary_attempt_traced)
  - method [`Client.call`](#Client.call)
  - method [`Client.call_opened`](#Client.call_opened)
- type [`Stats`](#Stats)
- type [`Tracer`](#Tracer)
  - method [`Tracer.on`](#Tracer.on)
  - method [`Tracer.emit`](#Tracer.emit)
  - method [`Tracer.time`](#Tracer.time)
  - method [`Tracer.begin`](#Tracer.begin)
  - method [`Tracer.out_header`](#Tracer.out_header)
  - method [`Tracer.in_header`](#Tracer.in_header)
  - method [`Tracer.out_payload`](#Tracer.out_payload)
  - method [`Tracer.in_payload`](#Tracer.in_payload)
  - method [`Tracer.in_trailer`](#Tracer.in_trailer)
  - method [`Tracer.out_trailer`](#Tracer.out_trailer)
  - method [`Tracer.end`](#Tracer.end)
- type [`CallOpts`](#CallOpts)
- type [`Invoker`](#Invoker)
- type [`ClientKeepalive`](#ClientKeepalive)
- type [`ServerKeepalive`](#ServerKeepalive)
- type [`MethodName`](#MethodName)
- type [`RetryPolicy`](#RetryPolicy)
- type [`RetryThrottling`](#RetryThrottling)
- type [`MethodConfig`](#MethodConfig)
- type [`ServiceConfig`](#ServiceConfig)
- type [`Balancer`](#Balancer)
- type [`LbState`](#LbState)
- type [`ClientCall`](#ClientCall)
  - method [`ClientCall.send`](#ClientCall.send)
  - method [`ClientCall.close_send`](#ClientCall.close_send)
  - method [`ClientCall.header`](#ClientCall.header)
  - method [`ClientCall.peer`](#ClientCall.peer)
  - method [`ClientCall.trailer`](#ClientCall.trailer)
  - method [`ClientCall.recv`](#ClientCall.recv)
  - method [`ClientCall.recv_raw`](#ClientCall.recv_raw)
- type [`CallState`](#CallState)
- fn [`code_from`](#code_from)
- fn [`frame`](#frame)
- fn [`unframe`](#unframe)
- fn [`encode_timeout`](#encode_timeout)
- fn [`decode_timeout`](#decode_timeout)
- fn [`encode_message`](#encode_message)
- fn [`encode_message_bytes`](#encode_message_bytes)
- fn [`decode_message`](#decode_message)
- fn [`decode_message_bytes`](#decode_message_bytes)
- fn [`bin_encode`](#bin_encode)
- fn [`bin_decode`](#bin_decode)
- fn [`insecure_info`](#insecure_info)
- fn [`tls_info`](#tls_info)
- fn [`validate_certs`](#validate_certs)
- fn [`authority_host`](#authority_host)
- fn [`check_security_level`](#check_security_level)
- fn [`pure1`](#pure1)
- fn [`run_stream`](#run_stream)
- fn [`run_unary`](#run_unary)
- fn [`illegal_header`](#illegal_header)
- fn [`send_framed`](#send_framed)
- fn [`server_tracer`](#server_tracer)
- fn [`server`](#server)
- fn [`run_invoke`](#run_invoke)
- fn [`keepalive_server`](#keepalive_server)
- fn [`balancer_named`](#balancer_named)
- fn [`json_duration`](#json_duration)
- fn [`json_num`](#json_num)
- fn [`json_int`](#json_int)
- fn [`json_code`](#json_code)
- fn [`service_config_json`](#service_config_json)
- fn [`min_timeout`](#min_timeout)
- fn [`client`](#client)
- fn [`health_backoff`](#health_backoff)
- fn [`lb_watch`](#lb_watch)
- fn [`set_healthy`](#set_healthy)
- fn [`health_watch`](#health_watch)
- fn [`health_serving`](#health_serving)
- fn [`varint_bytes`](#varint_bytes)
- fn [`target_host_port`](#target_host_port)
- fn [`unix_path`](#unix_path)
- fn [`has_scheme`](#has_scheme)
- fn [`target_url`](#target_url)
- fn [`call_authority_of`](#call_authority_of)
- fn [`conn_of`](#conn_of)
- fn [`conn_on`](#conn_on)
- fn [`open_call`](#open_call)
- fn [`plain_peer`](#plain_peer)
- fn [`lb_conn`](#lb_conn)
- fn [`lb_conn_http`](#lb_conn_http)
- fn [`lb_order`](#lb_order)
- fn [`lb_resolved`](#lb_resolved)
- fn [`lb_reresolve`](#lb_reresolve)
- fn [`lb_up`](#lb_up)
- fn [`open_err`](#open_err)
- fn [`creds_status`](#creds_status)
- fn [`creds_metadata`](#creds_metadata)
- fn [`send_too_large`](#send_too_large)
- fn [`await_head`](#await_head)
- fn [`metadata_of`](#metadata_of)
- fn [`frame_msg`](#frame_msg)
- fn [`hex_val`](#hex_val)
- fn [`status_new`](#status_new)
- fn [`reserved`](#reserved)
- fn [`head_status_fields`](#head_status_fields)
- fn [`finish`](#finish)
- fn [`pull`](#pull)
- fn [`trailers_only`](#trailers_only)
- fn [`serve_call`](#serve_call)
- fn [`from_client_err`](#from_client_err)
- fn [`call_headers`](#call_headers)
- fn [`http_to_code`](#http_to_code)
- fn [`grpc_content_type`](#grpc_content_type)
- fn [`go_quote`](#go_quote)
- fn [`head_status`](#head_status)
- fn [`parse_int32`](#parse_int32)
- fn [`final_status`](#final_status)
- fn [`malformed_status`](#malformed_status)

## Constants

### CODE_NAMES {#CODE_NAMES}

```xo
const CODE_NAMES: List[Str] = ["OK", "CANCELLED", "UNKNOWN", "INVALID_ARGUMENT", "DEADLINE_EXCEEDED", "NOT_FOUND", "ALREADY_EXISTS", "PERMISSION_DENIED", "RESOURCE_EXHAUSTED", "FAILED_PRECONDITION", "ABORTED", "OUT_OF_RANGE", "UNIMPLEMENTED", "INTERNAL", "UNAVAILABLE", "DATA_LOSS", "UNAUTHENTICATED"]
```

[Source: `std/grpc.xo:1211`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1211)

### RESOLVE_EVERY {#RESOLVE_EVERY}

```xo
const RESOLVE_EVERY: Duration = 30s
```

grpc-go's min resolution interval: a resolver runs again after every address failed, at most this often.

[Source: `std/grpc.xo:1624`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1624)

## Types

### Code {#Code}

```xo
pub enum Code {
  Ok
  Canceled
  Unknown
  InvalidArgument
  DeadlineExceeded
  NotFound
  AlreadyExists
  PermissionDenied
  ResourceExhausted
  FailedPrecondition
  Aborted
  OutOfRange
  Unimplemented
  Internal
  Unavailable
  DataLoss
  Unauthenticated
} derive Display
```

The 17 canonical status codes (their numbers are the wire values of `grpc-status`).

[Source: `std/grpc.xo:15`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L15)

#### Code.number {#Code.number}

```xo
pub fn (c: Code) number() -> Int
```

The wire number of a code (OK is 0, UNAUTHENTICATED is 16).

[Source: `std/grpc.xo:36`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L36)

### FrameErr {#FrameErr}

```xo
pub open enum FrameErr {
  Truncated
  BadFlag(flag: Int)
  TooLarge(len: Int)
} derive Display
```

Why a frame was refused.

[Source: `std/grpc.xo:68`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L68)

### Status {#Status}

```xo
pub struct Status {
  pub code: Code
  pub message: Str = ""
  pub details: Bytes = b""
}
```

A call's outcome that is not OK, the error of every call: the code, the status message and the raw
`grpc-status-details-bin` payload when the peer sent one.

[Source: `std/grpc.xo:226`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L226)

#### Status.display {#Status.display}

```xo
pub fn (s: Status) display() -> Str
```

Displays as `rpc error: code = NotFound desc = no such user` (grpc-go's text).

[Source: `std/grpc.xo:233`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L233)

### Call {#Call}

```xo
pub struct Call {
  pub method: Str
  pub metadata: Map[Str, Str]
  pub timeout: Duration?
  pub client_stream: Bool = true
  pub server_stream: Bool = true
  pub peer: Str = ""
  pub accept_encodings: List[Str] = []
  pub auth_info: AuthInfo = insecure_info()
  pub authority: Str = ""
  gone: Chan[()]? = None
}
```

The call a handler is serving.

[Source: `std/grpc.xo:238`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L238)

#### Call.done {#Call.done}

```xo
pub fn (c: Call) done() -> Chan[()]
```

A channel closed when the call's client is gone: it canceled the call (its stream reset), the connection
ended, or the call finished (grpc-go's `stream.Context().Done()`, decision 0718). Never closed for a call over
HTTP/1.1 or one built as a struct literal.

[Source: `std/grpc.xo:263`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L263)

### SecurityLevel {#SecurityLevel}

```xo
pub enum SecurityLevel {
  InvalidSecurityLevel
  NoSecurity
  IntegrityOnly
  PrivacyAndIntegrity
}
```

A connection's protection (grpc-go's credentials.SecurityLevel), ordered: a level below another is weaker.

[Source: `std/grpc.xo:266`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L266)

#### SecurityLevel.number {#SecurityLevel.number}

```xo
pub fn (l: SecurityLevel) number() -> Int
```

The level's number (0 to 3), its order.

[Source: `std/grpc.xo:275`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L275)

#### SecurityLevel.display {#SecurityLevel.display}

```xo
pub fn (l: SecurityLevel) display() -> Str
```

grpc-go's String: `NoSecurity`, `IntegrityOnly`, `PrivacyAndIntegrity`, `invalid SecurityLevel: 0`.

[Source: `std/grpc.xo:285`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L285)

### AuthInfo {#AuthInfo}

```xo
pub struct AuthInfo {
  pub auth_type: Str
  pub level: SecurityLevel
  pub tls: http.TlsState? = None
}
```

A connection's security as grpc-go's credentials.AuthInfo: `auth_type` "tls" (credentials.TLSInfo, its state
in `tls`) or "insecure"; `level` is its CommonAuthInfo.SecurityLevel.

[Source: `std/grpc.xo:296`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L296)

#### AuthInfo.validate_authority {#AuthInfo.validate_authority}

```xo
pub fn (a: AuthInfo) validate_authority(authority: Str) -> () ! Str
```

Whether the connection may carry a call whose `:authority` is authority (grpc-go's AuthorityValidator, TLSInfo's
and insecure's ValidateAuthority): over TLS one of the server's certificates must cover its host (x509's
VerifyHostname, the port left out), else Err "credentials: invalid authority \"A\": " and the certificates'
errors (`<nil>` for a "tls" AuthInfo without certificates); without TLS any authority is valid.

[Source: `std/grpc.xo:317`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L317)

### RequestInfo {#RequestInfo}

```xo
pub struct RequestInfo {
  pub method: Str
  pub audience: Str
  pub auth_info: AuthInfo
}
```

What per-RPC credentials see of a call (grpc-go's credentials.RequestInfo and GetRequestMetadata's uri).

[Source: `std/grpc.xo:370`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L370)

### PerRpcCreds {#PerRpcCreds}

```xo
pub struct PerRpcCreds {
  pub metadata: fn(RequestInfo) -> Map[Str, Str] ! Status uses sync
  pub require_tls: Bool = true
}
```

Per-RPC credentials (grpc-go's credentials.PerRPCCredentials): `metadata` gives the metadata each call
carries (GetRequestMetadata; names made lower case), and `require_tls` refuses a cleartext connection
(RequireTransportSecurity). The function may read shared state (`sync`: a token in a Mutex that another
task refreshes) but performs no other effect.

[Source: `std/grpc.xo:383`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L383)

### StreamNext {#StreamNext}

```xo
pub type StreamNext = fn(Call, Recv, Send) -> () ! Status
```

The rest of a stream interceptor's chain: the next interceptor or the method's handler (decision 0703). Like
`http.Next`, it has no effects in its type: they were counted where the interceptors and handlers were registered.

[Source: `std/grpc.xo:395`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L395)

### UnaryNext {#UnaryNext}

```xo
pub type UnaryNext = fn(Call, Bytes) -> Bytes ! Status
```

The rest of a unary interceptor's chain: the next unary interceptor or the method's handler.

[Source: `std/grpc.xo:398`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L398)

### Interceptors {#Interceptors}

```xo
pub struct Interceptors {
  pub stream: List[fn(Call, Recv, Send, StreamNext) -> () ! Status] = []
  pub unary: List[fn(Call, Bytes, UnaryNext) -> Bytes ! Status] = []
}
```

A server's interceptors, shared by every copy of the Server so that they reach methods registered before them.

[Source: `std/grpc.xo:401`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L401)

### RecvState {#RecvState}

```xo
pub struct RecvState {
  pub buf: Bytes = b""
  pub at: Int = 0
  pub done: Bool = false
  pub gzip: Bool = false
  pub last_wire: Int = 0
}
```

[Source: `std/grpc.xo:422`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L422)

### Recv {#Recv}

```xo
pub struct Recv {
  pub body: http.BodyReader
  pub st: Mutex[RecvState]
  pub max: Int
  tr: Tracer = Tracer{}
}
```

The messages of a call's request stream, as a handler reads them.

[Source: `std/grpc.xo:433`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L433)

#### Recv.next {#Recv.next}

```xo
pub fn (r: Recv) next() -> Bytes? ! Status
```

The next message; None when the client has finished sending. A message above the receive limit is
`ResourceExhausted`, a cut stream or a bad frame `Internal`, a compressed message `Unimplemented`.

[Source: `std/grpc.xo:443`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L443)

### Send {#Send}

```xo
pub struct Send {
  pub w: http.BodyWriter
  pub gzip: Bool = false
  pub max_send: Int = 2147483647
  pub head_sent: Mutex[Bool] = Mutex.new(false)
  pub enc: Mutex[Str] = Mutex.new("")
  pub accept: List[Str] = []
  tr: Tracer = Tracer{}
  method: Str = ""
  md: Mutex[Map[Str, Str]] = Mutex[Map[Str, Str]].new({})
  trl: Mutex[Map[Str, Str]] = Mutex[Map[Str, Str]].new({})
  late: Mutex[List[(Str, Str)]] = Mutex[List[(Str, Str)]].new([])
}
```

The messages a handler sends back.

[Source: `std/grpc.xo:465`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L465)

#### Send.traced_head {#Send.traced_head}

```xo
fn (s: Send) traced_head()
```

The head is going out now: OutHeader with the header metadata set.

[Source: `std/grpc.xo:488`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L488)

#### Send.note_header {#Send.note_header}

```xo
fn (s: Send) note_header(name: Str, value: Str)
```

[Source: `std/grpc.xo:496`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L496)

#### Send.compressing {#Send.compressing}

```xo
fn (s: Send) compressing() -> Bool
```

Whether this call's responses go gzip compressed: set_compressor's choice, else the request's encoding.

[Source: `std/grpc.xo:503`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L503)

#### Send.set_compressor {#Send.set_compressor}

```xo
pub fn (s: Send) set_compressor(name: Str) -> () ! Status
```

grpc-go's SetSendCompressor: the responses go compressed with name ("gzip", or "identity" for none) instead of
the request's encoding. Before the head goes out only; a name std/grpc has no compressor for, or one the
client did not list in grpc-accept-encoding (Call.accept_encodings), is refused with grpc-go's texts.

[Source: `std/grpc.xo:511`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L511)

#### Send.set_header {#Send.set_header}

```xo
pub fn (s: Send) set_header(name: Str, value: Str) -> () ! Status
```

Adds header metadata to the response head (grpc-go's grpc.SetHeader): sent with the first message, at
`send_header`, or with the status; Internal "transport: SendHeader called multiple times" once the head went out.
The name is made lower case; a `-bin` value is sent as given (encode it with `bin_encode`).

[Source: `std/grpc.xo:536`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L536)

#### Send.send_header {#Send.send_header}

```xo
pub fn (s: Send) send_header(md: Map[Str, Str] = {}) -> () ! Status
```

Sends the response head now with md added (grpc-go's grpc.SendHeader); a second call, or one after a message,
is Internal "transport: SendHeader called multiple times".

[Source: `std/grpc.xo:548`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L548)

#### Send.send {#Send.send}

```xo
pub fn (s: Send) send(msg: Bytes) -> () ! Status
```

Sends one message (a frame is flushed at once).

[Source: `std/grpc.xo:573`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L573)

#### Send.set_trailer {#Send.set_trailer}

```xo
pub fn (s: Send) set_trailer(name: Str, value: Str)
```

A trailer sent after the last message, next to `grpc-status` and `grpc-message`.

[Source: `std/grpc.xo:602`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L602)

### Server {#Server}

```xo
pub struct Server {
  pub routes: http.Router
  pub max_recv: Int
  pub methods: List[Str]
  pub clock: Clock[clock]
  pub max_send: Int = 2147483647
  pub infos: List[MethodInfo] = []
  pub has_unknown: Bool = false
  pub icpt: Mutex[Interceptors] = Mutex[Interceptors].new(Interceptors{})
  stats: Mutex[ServerStats] = Mutex[ServerStats].new(ServerStats{})
}
```

A gRPC server: methods registered on it are served through `router()` by an HTTP/2 `http.Server`.

[Source: `std/grpc.xo:610`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L610)

#### Server.with_stats_handler {#Server.with_stats_handler}

```xo
pub fn (s: Server) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx) -> Server uses (fx, clock)
```

The server giving f every stats event of its calls (grpc-go's StatsHandler server option, decision 0710):
Begin, InHeader, InPayload for each message received, OutHeader when the response head goes out, OutPayload for
each message sent, OutTrailer and End, for every method registered before or after it. The server's clock times
the events; several handlers run in the order added. f's effects are counted here.

[Source: `std/grpc.xo:648`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L648)

#### Server.intercept {#Server.intercept}

```xo
pub fn (var s: Server) intercept[fx: Effects](f: fn(Call, Recv, Send, StreamNext) -> () ! Status uses fx) uses fx
```

grpc-go's StreamInterceptor and ChainStreamInterceptor (decision 0703): f runs around every method's handler,
unary methods and `unknown`'s included, registered before or after it; it calls `next` to go on, with the call,
Recv and Send as they came or replaced, or returns without it. Several run in registration order, the first
outermost. f's effects are counted here, as `http.Router.wrap`'s.

[Source: `std/grpc.xo:663`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L663)

#### Server.intercept_unary {#Server.intercept_unary}

```xo
pub fn (var s: Server) intercept_unary[fx: Effects](f: fn(Call, Bytes, UnaryNext) -> Bytes ! Status uses fx) uses fx
```

grpc-go's UnaryInterceptor and ChainUnaryInterceptor: f runs around every unary method's handler with its request
message, inside the stream interceptors (grpc-go runs one kind or the other for a method; here a stream
interceptor sees unary calls too). Several run in registration order, the first outermost.

[Source: `std/grpc.xo:673`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L673)

#### Server.services {#Server.services}

```xo
pub fn (s: Server) services() -> List[ServiceInfo]
```

grpc-go's Server.GetServiceInfo: every service with a registered method, by name.

[Source: `std/grpc.xo:696`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L696)

#### Server.with_max_recv {#Server.with_max_recv}

```xo
pub fn (s: Server) with_max_recv(n: Int) -> Server
```

The server with another receive limit in bytes.

[Source: `std/grpc.xo:726`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L726)

#### Server.with_max_send {#Server.with_max_send}

```xo
pub fn (s: Server) with_max_send(n: Int) -> Server
```

The server with a send limit in bytes: a larger message is `ResourceExhausted` from `Send.send` (grpc-go's
MaxSendMsgSize, "grpc: trying to send message larger than max"). Set it before registering methods.

[Source: `std/grpc.xo:732`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L732)

#### Server.unary {#Server.unary}

```xo
pub fn (var s: Server) unary[fx: Effects](method: Str, f: fn(Call, Bytes) -> Bytes ! Status uses fx) uses (fx, clock)
```

Registers a unary method (`/package.Service/Method`).

[Source: `std/grpc.xo:737`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L737)

#### Server.stream {#Server.stream}

```xo
pub fn (var s: Server) stream[fx: Effects](method: Str, f: fn(Call, Recv, Send) -> () ! Status uses fx, client_stream: Bool = true, server_stream: Bool = true) uses (fx, clock)
```

Registers a method of any kind: a handler reads the request messages from `Recv` and writes the responses to
`Send`; returning Ok ends the call with OK, an error with its status. client_stream and server_stream are the
method's kind as `services` lists it (grpc-go's StreamDesc), a bidirectional stream by default.

[Source: `std/grpc.xo:755`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L755)

#### Server.unknown {#Server.unknown}

```xo
pub fn (var s: Server) unknown[fx: Effects](f: fn(Call, Recv, Send) -> () ! Status uses fx) uses (fx, clock)
```

grpc-go's UnknownServiceHandler: f serves every call to a method no service registered (an unknown service, or
an unknown method of a known one), as a stream method; `Call.method` is the method the client asked for. Without
it such a call is `Unimplemented`.

[Source: `std/grpc.xo:776`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L776)

#### Server.router {#Server.router}

```xo
pub fn (s: Server) router() -> http.Router
```

The routes to give `http.server`, with `http.Protocol.UnencryptedHttp2` (or TLS and ALPN h2) in its protocols.

[Source: `std/grpc.xo:800`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L800)

### ServerStats {#ServerStats}

```xo
struct ServerStats {
  hs: List[fn(Stats) -> ()] = []
  now: List[fn() -> Time] = []
  seq: Int = 0
}
```

[Source: `std/grpc.xo:627`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L627)

### MethodInfo {#MethodInfo}

```xo
pub struct MethodInfo {
  pub name: Str
  pub client_stream: Bool
  pub server_stream: Bool
}
```

A registered method as grpc-go's MethodInfo: its name within the service (`Method` of
`/package.Service/Method`) and whether the client and the server send streams.

[Source: `std/grpc.xo:682`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L682)

### ServiceInfo {#ServiceInfo}

```xo
pub struct ServiceInfo {
  pub name: Str
  pub methods: List[MethodInfo]
}
```

A registered service as grpc-go's ServiceInfo: its full name (`package.Service`) and its methods in
registration order.

[Source: `std/grpc.xo:690`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L690)

### Client {#Client}

```xo
pub struct Client {
  pub http: http.Client
  pub base: Str
  pub gzip: Bool = false
  pub max_recv: Int = 4194304
  pub max_send: Int = 2147483647
  pub unary_icpt: List[fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status] = []
  pub stream_icpt: List[fn(Str, CallOpts) -> CallOpts ! Status] = []
  pub send_icpt: List[fn(Str, Bytes) -> Bytes ! Status] = []
  pub recv_icpt: List[fn(Str, Bytes) -> Bytes ! Status] = []
  pub default_md: Map[Str, Str] = {}
  pub default_timeout: Duration? = None
  pub on_finish: List[fn(Str, Status?) -> ()] = []
  pub stats: List[fn(Stats) -> ()] = []
  pub stats_now: List[fn() -> Time] = []
  pub health_tasks: List[task.Group] = []
  pub health_sleep: List[fn(Duration) -> ()] = []
  stats_seq: Mutex[Int] = Mutex[Int].new(0)
  pub target: Str = ""
  pub balancer: Balancer = Balancer.PickFirst
  pub lb: Mutex[LbState]? = None
  pub creds: List[PerRpcCreds] = []
  pub call_creds: PerRpcCreds? = None
  pub svc: ServiceConfig? = None
  pub sleep: List[fn(Duration)] = []
  pub draw: List[fn(Int) -> Int] = []
  pub tokens: Mutex[Float] = Mutex[Float].new(0.0)
  pub retry_off: Bool = false
  pub max_attempts: Int = 5
  pub retry_buffer: Int = 262144
  pub authority: Str = ""
  pub call_authority: Str = ""
  checked: Mutex[Map[Str, http.Client]] = Mutex.new({})
}
```

A gRPC client over an `http.Client`.

[Source: `std/grpc.xo:826`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L826)

#### Client.with_default_metadata {#Client.with_default_metadata}

```xo
pub fn (c: Client) with_default_metadata(md: Map[Str, Str]) -> Client
```

The client sending md with every call (grpc-go's WithDefaultCallOptions with metadata): a call's own metadata
adds to it, and its value wins for a name in both.

[Source: `std/grpc.xo:884`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L884)

#### Client.with_default_timeout {#Client.with_default_timeout}

```xo
pub fn (c: Client) with_default_timeout(d: Duration) -> Client
```

The client giving every call without a timeout of its own this one (WithDefaultCallOptions for a deadline).

[Source: `std/grpc.xo:889`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L889)

#### Client.with_on_finish {#Client.with_on_finish}

```xo
pub fn (c: Client) with_on_finish[fx: Effects](f: fn(Str, Status?) -> () uses fx) -> Client uses fx
```

The client running f when each call ends (grpc-go's OnFinish), with the method and the call's status: None for
OK. A streaming call ends when `call`'s function returns. f's effects are counted here.

[Source: `std/grpc.xo:895`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L895)

#### Client.with_stats_handler {#Client.with_stats_handler}

```xo
pub fn (c: Client) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client giving f every stats event of its calls (grpc-go's WithStatsHandler, decision 0710): Begin, OutHeader,
OutPayload for each message sent, InHeader, InPayload for each message received, InTrailer and End, a retried
call's attempts each from Begin to End. clock times the events; several handlers run in the order added. f's
effects are counted here.

[Source: `std/grpc.xo:906`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L906)

#### Client.tracer {#Client.tracer}

```xo
fn (c: Client) tracer() -> Tracer
```

A call's tracer for the client's stats handlers; one that does nothing when there are none.

[Source: `std/grpc.xo:915`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L915)

#### Client.opts {#Client.opts}

```xo
fn (c: Client) opts(metadata: Map[Str, Str], timeout: Duration?) -> CallOpts
```

A call's metadata and timeout after the client's defaults.

[Source: `std/grpc.xo:927`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L927)

#### Client.finished {#Client.finished}

```xo
fn (c: Client) finished[T](method: Str, r: Result[T, Status])
```

Runs the on_finish functions for a call that ended with r.

[Source: `std/grpc.xo:936`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L936)

#### Client.with_unary_interceptor {#Client.with_unary_interceptor}

```xo
pub fn (c: Client) with_unary_interceptor[fx: Effects](f: fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status uses fx) -> Client uses fx
```

The client with f around each `unary` call (grpc-go's WithUnaryInterceptor and WithChainUnaryInterceptor): f
gets the method, the request and the options, and calls `invoker` to send it (as it came or changed) or returns
without it. Several run in the order added, the first outermost. f's effects are counted here.

[Source: `std/grpc.xo:1057`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1057)

#### Client.with_stream_interceptor {#Client.with_stream_interceptor}

```xo
pub fn (c: Client) with_stream_interceptor[fx: Effects](f: fn(Str, CallOpts) -> CallOpts ! Status uses fx) -> Client uses fx
```

The client with f before each streaming `call` opens (grpc-go's WithStreamInterceptor, in part): f gets the
method and the options and returns the options to open with, or an error that ends the call before it starts.
Several run in the order added. Unlike grpc-go's, f does not wrap the call's send and recv.

[Source: `std/grpc.xo:1067`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1067)

#### Client.with_message_interceptor {#Client.with_message_interceptor}

```xo
pub fn (c: Client) with_message_interceptor[fx: Effects](on_send: fn(Str, Bytes) -> Bytes ! Status uses fx, on_recv: fn(Str, Bytes) -> Bytes ! Status uses fx) -> Client uses fx
```

The client with on_send around each message a streaming `call` sends and on_recv around each it receives (the
rest of grpc-go's StreamClientInterceptor, decision 0709: the wrapped ClientStream's SendMsg and RecvMsg). Each
gets the method and the message, and returns the message to go on (as it came or changed) or an error: from
on_send, `send` returns it and sends nothing; from on_recv, `recv` returns it and the call ends with it. Several
run in the order added, the first outermost: on_send first to last, on_recv last to first. Unary calls take
with_unary_interceptor, as grpc-go's. Their effects are counted here.

[Source: `std/grpc.xo:1080`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1080)

#### Client.with_keepalive {#Client.with_keepalive}

```xo
pub fn (c: Client) with_keepalive(p: ClientKeepalive) -> Client
```

The client with keepalive pings (grpc-go's WithKeepaliveParams): `send_ping_timeout` and `ping_timeout` of its
http.Client's HTTP/2 settings, which this replaces.

[Source: `std/grpc.xo:1108`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1108)

#### Client.with_idle_keepalive {#Client.with_idle_keepalive}

```xo
pub fn (c: Client) with_idle_keepalive(tasks: task.Group, clock: Clock) -> Client uses clock
```

The client's keepalive pings go out with no call open too (grpc-go's keepalive.ClientParameters
PermitWithoutStream true): a task in `tasks` pings each idle connection after its `time` of silence and closes
one whose ack misses `timeout`, so a call does not pick a dead connection (std/http's Client.with_idle_pings).
A server whose policy does not permit pings without a call (grpc-go's default) ends such a connection with
GOAWAY too_many_pings after its third ping, as grpc-go's.

[Source: `std/grpc.xo:1118`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1118)

#### Client.with_service_config {#Client.with_service_config}

```xo
pub fn (c: Client) with_service_config(cfg: ServiceConfig, clock: Clock, rand: Rand) -> Client uses (clock, rand)
```

The client with a service config (grpc-go's WithDefaultServiceConfig, decision 0705): per-method timeouts, message
limits and retries. clock times the backoff and rand draws its jitter; their effects are counted here.

[Source: `std/grpc.xo:1389`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1389)

#### Client.with_disable_retry {#Client.with_disable_retry}

```xo
pub fn (c: Client) with_disable_retry() -> Client
```

The client without retries (grpc-go's WithDisableRetry); timeouts and limits of its service config still apply.

[Source: `std/grpc.xo:1400`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1400)

#### Client.with_max_call_attempts {#Client.with_max_call_attempts}

```xo
pub fn (c: Client) with_max_call_attempts(n: Int) -> Client
```

The most attempts a retry policy may ask (grpc-go's WithMaxCallAttempts; 5 by default, below 2 is 5).

[Source: `std/grpc.xo:1405`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1405)

#### Client.with_max_retry_buffer {#Client.with_max_retry_buffer}

```xo
pub fn (c: Client) with_max_retry_buffer(n: Int) -> Client
```

The largest request a call keeps to send again (grpc-go's MaxRetryRPCBufferSize; 256 KiB): a larger one is
not retried.

[Source: `std/grpc.xo:1411`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1411)

#### Client.method_config {#Client.method_config}

```xo
pub fn (c: Client) method_config(method: Str) -> MethodConfig?
```

grpc-go's ClientConn.GetMethodConfig: the config of method (`/service/method`): its own entry, else its service's,
else the default one (both names empty).

[Source: `std/grpc.xo:1417`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1417)

#### Client.backoff {#Client.backoff}

```xo
fn (c: Client) backoff(p: RetryPolicy, n: Int) -> Duration
```

The wait before retry n since the last pushback (grpc-go's withRetry): a uniform draw below
initial_backoff x multiplier^n, capped at max_backoff.

[Source: `std/grpc.xo:1439`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1439)

#### Client.throttle_fail {#Client.throttle_fail}

```xo
fn (c: Client) throttle_fail(t: RetryThrottling?) -> Bool
```

A retry throttle step: a failed attempt takes a token and says whether retries may go on; None without
throttling.

[Source: `std/grpc.xo:1451`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1451)

#### Client.throttle_ok {#Client.throttle_ok}

```xo
fn (c: Client) throttle_ok(t: RetryThrottling?)
```

[Source: `std/grpc.xo:1461`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1461)

#### Client.with_health_watch {#Client.with_health_watch}

```xo
pub fn (c: Client) with_health_watch(tasks: task.Group, clock: Clock) -> Client uses clock
```

The client watching the health of each of its addresses (grpc-go's client health checking, decision 0711): with
a service config's healthCheckConfig and the RoundRobin balancer, the first call starts in tasks one
grpc.health.v1.Health/Watch stream per address (and per address a resolver adds later), and calls go only to
the addresses whose last reading was SERVING, or not read yet; a call when every address reads otherwise is
Unavailable. A server without the Health service (Unimplemented) counts as healthy, as in grpc-go; a watch that
fails starts again after grpc-go's backoff, timed by clock. The watches end with the scope tasks belongs to.

[Source: `std/grpc.xo:1532`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1532)

#### Client.with_balancer {#Client.with_balancer}

```xo
pub fn (c: Client) with_balancer(b: Balancer) -> Client
```

The client spreading its calls with b (grpc-go's loadBalancingConfig through WithDefaultServiceConfig; a service
config's balancer wins). Only a client with several addresses (with_addrs, with_dns, with_resolver) balances.

[Source: `std/grpc.xo:1628`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1628)

#### Client.with_addrs {#Client.with_addrs}

```xo
pub fn (c: Client) with_addrs(addrs: List[Str]) -> Client
```

The client calling addrs, each "host:port" or "unix:PATH" (grpc-go's manual resolver): the target stays the
:authority and the TLS server name. An empty list fails each call Unavailable.

[Source: `std/grpc.xo:1634`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1634)

#### Client.with_dns {#Client.with_dns}

```xo
pub fn (c: Client) with_dns(n: Net, clock: Clock) -> Client uses (net.dial, clock)
```

The client resolving its target's host with n.lookup_host (grpc-go's dns resolver; port 443 when the target
has none) on its first call, and again after every address failed, at most every 30 s (clock's time).

[Source: `std/grpc.xo:1640`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1640)

#### Client.with_resolver {#Client.with_resolver}

```xo
pub fn (c: Client) with_resolver[fx: Effects](f: fn() -> List[Str] ! Status uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client asking f for its addresses (grpc-go's resolver.Builder and WithResolvers), when with_dns would
resolve: on its first call, and after every address failed at most every 30 s. f's error fails the call.

[Source: `std/grpc.xo:1653`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1653)

#### Client.with_lb_resolver {#Client.with_lb_resolver}

```xo
fn (c: Client) with_lb_resolver(f: fn() -> List[Str] ! Status, clock: Clock) -> Client uses clock
```

[Source: `std/grpc.xo:1658`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1658)

#### Client.target {#Client.target}

```xo
pub fn (c: Client) target() -> Str
```

grpc-go's ClientConn.Target: the target as given to `client`.

[Source: `std/grpc.xo:1688`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1688)

#### Client.canonical_target {#Client.canonical_target}

```xo
pub fn (c: Client) canonical_target() -> Str
```

grpc-go's ClientConn.CanonicalTarget: a target name without a scheme gets grpc-go's default, `dns:///`; a URL or a
target with a scheme is as given.

[Source: `std/grpc.xo:1694`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1694)

#### Client.with_gzip {#Client.with_gzip}

```xo
pub fn (c: Client) with_gzip() -> Client
```

The client sending its messages gzip compressed (`grpc-encoding: gzip`); responses are read compressed or not.

[Source: `std/grpc.xo:1772`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1772)

#### Client.with_max_recv {#Client.with_max_recv}

```xo
pub fn (c: Client) with_max_recv(n: Int) -> Client
```

The client with a receive limit in bytes: a larger response message is `ResourceExhausted` (grpc-go's
MaxCallRecvMsgSize).

[Source: `std/grpc.xo:1778`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1778)

#### Client.with_max_send {#Client.with_max_send}

```xo
pub fn (c: Client) with_max_send(n: Int) -> Client
```

The client with a send limit in bytes: a larger request message is `ResourceExhausted` and is not sent
(grpc-go's MaxCallSendMsgSize).

[Source: `std/grpc.xo:1784`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1784)

#### Client.with_per_rpc_creds {#Client.with_per_rpc_creds}

```xo
pub fn (c: Client) with_per_rpc_creds(cr: PerRpcCreds) -> Client
```

Every call carries cr's metadata (grpc-go's WithPerRPCCredentials; several add up, later names win). With
`require_tls` over `http://`, each call fails with Unauthenticated (grpc-go refuses the dial).

[Source: `std/grpc.xo:1790`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1790)

#### Client.with_authority {#Client.with_authority}

```xo
pub fn (c: Client) with_authority(a: Str) -> Client
```

Every call's `:authority` is a (grpc-go's WithAuthority, in place of the base URL's host), and over https a is the
server name the handshake checks the certificate against (unless the http.Client has its own,
`with_server_name`); per-RPC credentials see it in their audience.

[Source: `std/grpc.xo:1799`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1799)

#### Client.with_call_authority {#Client.with_call_authority}

```xo
pub fn (c: Client) with_call_authority(a: Str) -> Client
```

The calls of the returned client carry `:authority` a (grpc-go's CallAuthority, the AuthorityOverrideCallOption),
over the client's own. Over https a must be valid for the server's certificate (`AuthInfo.validate_authority`),
checked on the connection before any request byte is sent; else the call fails Unavailable "failed to validate
authority" and the server never sees it. Over http:// any authority goes.

[Source: `std/grpc.xo:1811`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1811)

#### Client.with_call_creds {#Client.with_call_creds}

```xo
pub fn (c: Client) with_call_creds(cr: PerRpcCreds) -> Client
```

The calls of the returned client carry cr's metadata (grpc-go's PerRPCCredsCallOption, the grpc.PerRPCCredentials
call option), after the client's own credentials. With `require_tls` over `http://` a call is Unauthenticated.

[Source: `std/grpc.xo:2042`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2042)

#### Client.unary {#Client.unary}

```xo
pub fn (c: Client) unary(method: Str, req: Bytes, metadata: Map[Str, Str] = {}, timeout: Duration? = None) -> Bytes ! Status uses net.dial
```

One unary call: the request message, the response message, or the call's status. `timeout` is sent as
`grpc-timeout` and bounds the call (DeadlineExceeded).

[Source: `std/grpc.xo:2101`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2101)

#### Client.unary_call {#Client.unary_call}

```xo
fn (c: Client) unary_call(method: Str, req: Bytes, metadata: Map[Str, Str], timeout0: Duration?) -> Bytes ! Status uses net.dial
```

One unary call, after the interceptors: its method config's timeout and limits, and its retries (decision 0705).

[Source: `std/grpc.xo:2115`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2115)

#### Client.unary_attempt {#Client.unary_attempt}

```xo
fn (c: Client) unary_attempt(method: Str, req: Bytes, metadata0: Map[Str, Str], timeout: Duration?) -> (Result[Bytes, Status], Bool, Str?) uses net.dial
```

One attempt of a unary call: its outcome, whether a response head came (the call is then committed, grpc-go's
rule, and not retried), and the server's grpc-retry-pushback-ms.

[Source: `std/grpc.xo:2182`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2182)

#### Client.unary_attempt_traced {#Client.unary_attempt_traced}

```xo
fn (c: Client) unary_attempt_traced(t: Tracer, method: Str, req: Bytes, metadata0: Map[Str, Str], timeout: Duration?) -> (Result[Bytes, Status], Bool, Str?) uses net.dial
```

[Source: `std/grpc.xo:2195`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2195)

#### Client.call {#Client.call}

```xo
pub fn (c: Client) call[R, fx: Effects](method: Str, metadata: Map[Str, Str], timeout: Duration?, f: fn(ClientCall) -> R ! Status uses fx) -> R ! Status uses (fx, net.dial)
```

Runs `f` on a streaming call: `f` sends with `send`, ends the request with `close_send` and reads with `recv`.
The call's status is the result of `recv` after the last message (an error when it is not OK).

[Source: `std/grpc.xo:2288`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2288)

#### Client.call_opened {#Client.call_opened}

```xo
fn (c: Client) call_opened[R, fx: Effects](method: Str, metadata0: Map[Str, Str], timeout: Duration?, f: fn(ClientCall) -> R ! Status uses fx) -> R ! Status uses (fx, net.dial)
```

One streaming call, after the interceptors.

[Source: `std/grpc.xo:2305`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2305)

### Stats {#Stats}

```xo
pub enum Stats {
  Begin(call: Int, client: Bool, method: Str, client_stream: Bool, server_stream: Bool, at: Time)
  OutHeader(call: Int, client: Bool, method: Str, header: Map[Str, Str], compression: Str, remote: Str)
  InHeader(call: Int, client: Bool, method: Str, header: Map[Str, Str], compression: Str, remote: Str)
  OutPayload(call: Int, client: Bool, length: Int, compressed_length: Int, wire_length: Int, at: Time)
  InPayload(call: Int, client: Bool, length: Int, compressed_length: Int, wire_length: Int, at: Time)
  OutTrailer(call: Int, client: Bool, trailer: Map[Str, Str])
  InTrailer(call: Int, client: Bool, trailer: Map[Str, Str])
  End(call: Int, client: Bool, status: Status?, trailer: Map[Str, Str], begin: Time, end: Time)
}
```

A stats event (grpc-go's stats package, decision 0710), given to a client's or server's stats handlers. call
numbers a call within its client or server, so a handler can pair its events (grpc-go's TagRPC context); client
is true on the client side. Lengths: length is the message, compressed_length its bytes as sent (compressed or
not), wire_length those plus the 5-byte message prefix. Metadata is as ClientCall.header gives it.

[Source: `std/grpc.xo:950`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L950)

### Tracer {#Tracer}

```xo
struct Tracer {
  hs: List[fn(Stats) -> ()] = []
  now: List[fn() -> Time] = []
  id: Int = 0
  client: Bool = true
  trailer: Mutex[Map[Str, Str]] = Mutex[Map[Str, Str]].new({})
}
```

One call's view of the stats handlers: off (no handlers) costs one empty-list check per event.

[Source: `std/grpc.xo:962`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L962)

#### Tracer.on {#Tracer.on}

```xo
fn (t: Tracer) on() -> Bool
```

[Source: `std/grpc.xo:971`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L971)

#### Tracer.emit {#Tracer.emit}

```xo
fn (t: Tracer) emit(e: Stats)
```

[Source: `std/grpc.xo:975`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L975)

#### Tracer.time {#Tracer.time}

```xo
fn (t: Tracer) time() -> Time
```

[Source: `std/grpc.xo:981`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L981)

#### Tracer.begin {#Tracer.begin}

```xo
fn (t: Tracer) begin(method: Str, client_stream: Bool, server_stream: Bool) -> Time?
```

Begin; the time it gave, for End (None when off).

[Source: `std/grpc.xo:987`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L987)

#### Tracer.out_header {#Tracer.out_header}

```xo
fn (t: Tracer) out_header(method: Str, md: Map[Str, Str], compression: Str, remote: Str)
```

[Source: `std/grpc.xo:996`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L996)

#### Tracer.in_header {#Tracer.in_header}

```xo
fn (t: Tracer) in_header(method: Str, md: Map[Str, Str], compression: Str, remote: Str)
```

[Source: `std/grpc.xo:1002`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1002)

#### Tracer.out_payload {#Tracer.out_payload}

```xo
fn (t: Tracer) out_payload(len: Int, framed: Int)
```

OutPayload for a message of len bytes sent as a frame of framed bytes.

[Source: `std/grpc.xo:1009`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1009)

#### Tracer.in_payload {#Tracer.in_payload}

```xo
fn (t: Tracer) in_payload(len: Int, wire: Int)
```

InPayload for a message of len bytes that came as wire bytes after its prefix.

[Source: `std/grpc.xo:1016`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1016)

#### Tracer.in_trailer {#Tracer.in_trailer}

```xo
fn (t: Tracer) in_trailer(md: Map[Str, Str])
```

[Source: `std/grpc.xo:1022`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1022)

#### Tracer.out_trailer {#Tracer.out_trailer}

```xo
fn (t: Tracer) out_trailer(md: Map[Str, Str])
```

[Source: `std/grpc.xo:1029`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1029)

#### Tracer.end {#Tracer.end}

```xo
fn (t: Tracer) end(begin: Time?, st: Status?)
```

End, for a call that began at begin.

[Source: `std/grpc.xo:1037`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1037)

### CallOpts {#CallOpts}

```xo
pub struct CallOpts {
  pub metadata: Map[Str, Str] = {}
  pub timeout: Duration? = None
}
```

A call's options as a client interceptor sees them: the request metadata and the timeout.

[Source: `std/grpc.xo:1045`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1045)

### Invoker {#Invoker}

```xo
pub type Invoker = fn(Str, Bytes, CallOpts) -> Bytes ! Status
```

The rest of a client unary interceptor's chain (grpc-go's UnaryInvoker): the next interceptor or the call itself,
with the method, request and options to send. No effects in its type (decision 0703).

[Source: `std/grpc.xo:1052`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1052)

### ClientKeepalive {#ClientKeepalive}

```xo
pub struct ClientKeepalive {
  pub time: Duration = 0s
  pub timeout: Duration = 20s
}
```

grpc-go's keepalive.ClientParameters: after `time` with nothing read on the connection the client sends an HTTP/2
PING, and closes the connection when no ack comes within `timeout` (its calls fail `Unavailable`). A time of 0
sends none; below 10 s it is 10 s, as grpc-go's (keepalive.go's minimum). The pings go out only while a call is
open (grpc-go's PermitWithoutStream false, its default) unless the client has `with_idle_keepalive`.

[Source: `std/grpc.xo:1101`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1101)

### ServerKeepalive {#ServerKeepalive}

```xo
pub struct ServerKeepalive {
  pub max_connection_idle: Duration = 0s
  pub time: Duration = 7200s
  pub timeout: Duration = 20s
  pub min_time: Duration = 300s
  pub permit_without_stream: Bool = false
  pub max_connection_age: Duration = 0s
  pub max_connection_age_grace: Duration = 0s
}
```

grpc-go's keepalive.ServerParameters: a connection with no call for `max_connection_idle` is closed (0 never),
and after `time` with nothing read the server sends a PING and closes the connection when no ack comes within
`timeout`. Times below 1 s are 1 s, as grpc-go's. MaxConnectionAge and MaxConnectionAgeGrace are not supported.
`min_time` and `permit_without_stream` are grpc-go's keepalive.EnforcementPolicy: a client PING sooner than
`min_time` after its last (2 hours while no call is open, unless `permit_without_stream`), with no response
sent between them, is a strike, and the third closes the connection with GOAWAY ENHANCE_YOUR_CALM
"too_many_pings" (http.H2Config `min_ping_interval`; the native backends only).

[Source: `std/grpc.xo:1129`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1129)

### MethodName {#MethodName}

```xo
pub struct MethodName {
  pub service: Str = ""
  pub method: Str = ""
} derive Eq
```

A method name in a service config (grpc-go's name entry): `service` and `method` both, the service's every method
with an empty method, or every method with both empty.

[Source: `std/grpc.xo:1152`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1152)

### RetryPolicy {#RetryPolicy}

```xo
pub struct RetryPolicy {
  pub max_attempts: Int
  pub initial_backoff: Duration
  pub max_backoff: Duration
  pub backoff_multiplier: Float
  pub retryable_codes: List[Code]
} derive Eq
```

grpc-go's retryPolicy (decision 0705).

[Source: `std/grpc.xo:1158`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1158)

### RetryThrottling {#RetryThrottling}

```xo
pub struct RetryThrottling {
  pub max_tokens: Float
  pub token_ratio: Float
} derive Eq
```

grpc-go's retryThrottling: a retry is allowed while the tokens are above half of max_tokens; a failed attempt
takes one, a successful call adds token_ratio.

[Source: `std/grpc.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1168)

### MethodConfig {#MethodConfig}

```xo
pub struct MethodConfig {
  pub names: List[MethodName] = []
  pub timeout: Duration? = None
  pub retry: RetryPolicy? = None
  pub max_request_bytes: Int? = None
  pub max_response_bytes: Int? = None
} derive Eq
```

grpc-go's MethodConfig: the timeout, retry policy and message limits of the methods named.

[Source: `std/grpc.xo:1174`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1174)

### ServiceConfig {#ServiceConfig}

```xo
pub struct ServiceConfig {
  pub methods: List[MethodConfig] = []
  pub retry_throttling: RetryThrottling? = None
  pub balancer: Balancer? = None
  pub health_service: Str? = None
} derive Eq
```

grpc-go's ServiceConfig, the parts std/grpc uses (decision 0705).

[Source: `std/grpc.xo:1183`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1183)

### Balancer {#Balancer}

```xo
pub enum Balancer {
  PickFirst
  RoundRobin
} derive Eq, Debug
```

How a client with several addresses (with_addrs, with_dns, with_resolver) spreads its calls, as grpc-go's
built-in balancers (decision 0707): PickFirst sends every call to the first address that connects and moves on
when it fails; RoundRobin turns per call over the addresses whose last connect did not fail.

[Source: `std/grpc.xo:1197`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1197)

### LbState {#LbState}

```xo
pub struct LbState {
  addrs: List[Str] = []
  conns: Map[Str, http.Client] = {}
  down: Set[Str] = #{}
  cur: Int = 0
  next: Int = 0
  resolve: List[fn() -> List[Str] ! Status] = []
  elapsed: List[fn() -> Duration] = []
  at: Duration? = None
  healthy: Map[Str, Bool] = {}
  watched: Set[Str] = #{}
}
```

A balancing client's shared state (decision 0707).

[Source: `std/grpc.xo:1494`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1494)

### ClientCall {#ClientCall}

```xo
pub struct ClientCall {
  pub w: http.PipeWriter
  pub head: Chan[(http.ClientStream?, Status?, Str)]
  pub st: Mutex[CallState]
  pub max: Int
  pub gzip: Bool = false
  pub max_send: Int = 2147483647
  pub method: Str = ""
  pub send_icpt: List[fn(Str, Bytes) -> Bytes ! Status] = []
  pub recv_icpt: List[fn(Str, Bytes) -> Bytes ! Status] = []
  tr: Tracer = Tracer{}
}
```

The client side of a streaming call, valid inside `Client.call`.

[Source: `std/grpc.xo:2257`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2257)

#### ClientCall.send {#ClientCall.send}

```xo
pub fn (c: ClientCall) send(msg0: Bytes) -> () ! Status
```

Sends one message.

[Source: `std/grpc.xo:2363`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2363)

#### ClientCall.close_send {#ClientCall.close_send}

```xo
pub fn (c: ClientCall) close_send()
```

Ends the request stream.

[Source: `std/grpc.xo:2382`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2382)

#### ClientCall.header {#ClientCall.header}

```xo
pub fn (c: ClientCall) header() -> Map[Str, Str] ! Status
```

The response's header metadata, waiting for the head: grpc-go's `grpc.Header` call option and
`ClientStream.Header`. Empty for a trailers only response (its metadata is the trailer's).

[Source: `std/grpc.xo:2438`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2438)

#### ClientCall.peer {#ClientCall.peer}

```xo
pub fn (c: ClientCall) peer() -> Str ! Status
```

The server address the call went to, waiting for the head (grpc-go's `grpc.Peer` call option, its Addr): with
addresses (with_addrs, with_dns, with_resolver) the one the balancer picked and connected to, "host:port" or
"unix:PATH"; else the base URL's host:port (443 or 80 when it names no port), or "unix:PATH" for a unix
target. As grpc-go's, a call that failed to open has none: its status is the error.

[Source: `std/grpc.xo:2457`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2457)

#### ClientCall.trailer {#ClientCall.trailer}

```xo
pub fn (c: ClientCall) trailer() -> Map[Str, Str]
```

The response's trailer metadata (grpc-go's `grpc.Trailer` call option and `ClientStream.Trailer`): complete once
`recv` returned None or the call's status; empty before.

[Source: `std/grpc.xo:2474`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2474)

#### ClientCall.recv {#ClientCall.recv}

```xo
pub fn (c: ClientCall) recv() -> Bytes? ! Status uses net.dial
```

[Source: `std/grpc.xo:2478`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2478)

#### ClientCall.recv_raw {#ClientCall.recv_raw}

```xo
fn (c: ClientCall) recv_raw() -> Bytes? ! Status uses net.dial
```

recv before the message interceptors.

[Source: `std/grpc.xo:2497`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2497)

### CallState {#CallState}

```xo
pub struct CallState {
  pub stream: http.ClientStream? = None
  pub failed: Status? = None
  pub recv: RecvState = RecvState{}
  pub final: Status? = None
  pub header: Map[Str, Str] = {}
  pub trailer: Map[Str, Str] = {}
  pub peer: Str = ""
}
```

[Source: `std/grpc.xo:2274`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2274)

## Functions

### code_from {#code_from}

```xo
pub fn code_from(n: Int) -> Code?
```

The code of a `grpc-status` number; None above 16.

[Source: `std/grpc.xo:59`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L59)

### frame {#frame}

```xo
pub fn frame(payload: Bytes, compressed: Bool = false) -> Bytes
```

One message frame: a flag byte (1 for a compressed payload), a 4 byte big endian length, the payload.

[Source: `std/grpc.xo:75`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L75)

### unframe {#unframe}

```xo
pub fn unframe(data: Bytes, at: Int, max_len: Int = 4194304) -> (Bool, Bytes, Int) ! FrameErr
```

Reads the frame at `at`: (compressed, payload, next offset). A length above `max_len` is `TooLarge` (grpc-go's
default receive limit is 4 MiB).

[Source: `std/grpc.xo:88`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L88)

### encode_timeout {#encode_timeout}

```xo
pub fn encode_timeout(ns: Int) -> Str
```

The `grpc-timeout` header value for a duration in nanoseconds: at most 8 digits and the largest unit that keeps
it (`n`, `u`, `m`, `S`, `M`, `H`), as grpc-go's encodeTimeout.

[Source: `std/grpc.xo:110`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L110)

### decode_timeout {#decode_timeout}

```xo
pub fn decode_timeout(s: Str) -> Int?
```

The nanoseconds of a `grpc-timeout` value; None for a value that is not 1 to 8 digits and one unit letter.

[Source: `std/grpc.xo:127`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L127)

### encode_message {#encode_message}

```xo
pub fn encode_message(s: Str) -> Str
```

`grpc-message` encoding: bytes outside 0x20 to 0x7e and `%` are written as `%XX` (upper case hex).

[Source: `std/grpc.xo:160`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L160)

### encode_message_bytes {#encode_message_bytes}

```xo
pub fn encode_message_bytes(b: Bytes) -> Str
```

`encode_message` of arbitrary bytes (a status message from another language need not be UTF-8).

[Source: `std/grpc.xo:165`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L165)

### decode_message {#decode_message}

```xo
pub fn decode_message(s: Str) -> Str
```

The inverse; a malformed escape is kept as written (grpc-go), and bytes that are not UTF-8 become U+FFFD.

[Source: `std/grpc.xo:184`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L184)

### decode_message_bytes {#decode_message_bytes}

```xo
pub fn decode_message_bytes(s: Str) -> Bytes
```

The inverse as raw bytes, exactly what grpc-go's client reports.

[Source: `std/grpc.xo:189`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L189)

### bin_encode {#bin_encode}

```xo
pub fn bin_encode(data: Bytes) -> Str
```

A binary metadata value as grpc-go sends it: unpadded standard base64, for a name that ends in `-bin`.

[Source: `std/grpc.xo:210`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L210)

### bin_decode {#bin_decode}

```xo
pub fn bin_decode(value: Str) -> Bytes?
```

The bytes of a `-bin` metadata value, padded or not (grpc-go accepts both); None when it is not base64.

[Source: `std/grpc.xo:213`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L213)

### insecure_info {#insecure_info}

```xo
pub fn insecure_info() -> AuthInfo
```

The AuthInfo of a cleartext connection (grpc-go's insecure credentials).

[Source: `std/grpc.xo:304`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L304)

### tls_info {#tls_info}

```xo
pub fn tls_info(state: http.TlsState?) -> AuthInfo
```

The AuthInfo of a TLS connection (grpc-go's TLSInfo: PrivacyAndIntegrity).

[Source: `std/grpc.xo:309`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L309)

### validate_certs {#validate_certs}

```xo
fn validate_certs(certs: List[x509.Certificate], authority: Str) -> () ! Str
```

[Source: `std/grpc.xo:327`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L327)

### authority_host {#authority_host}

```xo
fn authority_host(authority: Str) -> Str
```

authority's host: net.SplitHostPort's, the whole authority when it has no port (or is not host:port).

[Source: `std/grpc.xo:341`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L341)

### check_security_level {#check_security_level}

```xo
pub fn check_security_level(ai: AuthInfo?, level: SecurityLevel) -> () ! Str
```

Whether ai meets level (grpc-go's credentials.CheckSecurityLevel): Err "AuthInfo is nil" for None, Ok for an
InvalidSecurityLevel connection, else Err "requires SecurityLevel L; connection has M" when weaker.

[Source: `std/grpc.xo:358`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L358)

### pure1 {#pure1}

```xo
fn pure1[A, R, fx: Effects](f: fn(A) -> R uses fx) -> (fn(A) -> R) uses fx
```

f with its effects counted at this call, as a function whose type has none: interceptors and handlers are stored
that way (decision 0703, as http's middleware). std/native/grpc_native.xo on the native backends, std/rt/grpc.go on
the Go backend.

[Source: `std/grpc.xo:391`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L391)

### run_stream {#run_stream}

```xo
fn run_stream(ics: List[fn(Call, Recv, Send, StreamNext) -> () ! Status], i: Int, call: Call, recv: Recv, send: Send, h: StreamNext) -> () ! Status
```

The stream interceptors from the i-th on, around h.

[Source: `std/grpc.xo:407`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L407)

### run_unary {#run_unary}

```xo
fn run_unary(ics: List[fn(Call, Bytes, UnaryNext) -> Bytes ! Status], i: Int, call: Call, req: Bytes, h: UnaryNext) -> Bytes ! Status
```

The unary interceptors from the i-th on, around h.

[Source: `std/grpc.xo:415`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L415)

### illegal_header {#illegal_header}

```xo
fn illegal_header() -> Status
```

grpc-go's ErrIllegalHeaderWrite: header metadata after the head went out.

[Source: `std/grpc.xo:531`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L531)

### send_framed {#send_framed}

```xo
fn send_framed(s: Send, f: Bytes, prefix: Str) -> () ! Status
```

Writes frame f; one above the send limit is ResourceExhausted with grpc-go's text, which a unary method's
response prefixes with "grpc: " (server.go sendResponse) and a stream's does not (serverStream.SendMsg).

[Source: `std/grpc.xo:579`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L579)

### server_tracer {#server_tracer}

```xo
fn server_tracer(m: Mutex[ServerStats]) -> Tracer
```

A call's tracer for the server's stats handlers; one that does nothing when there are none.

[Source: `std/grpc.xo:634`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L634)

### server {#server}

```xo
pub fn server(clock: Clock[clock]) -> Server
```

A server with grpc-go's 4 MiB receive limit. `clock` times the deadlines clients send: a handler still running at
its `grpc-timeout` is cancelled and the call ends with `DeadlineExceeded`.

[Source: `std/grpc.xo:721`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L721)

### run_invoke {#run_invoke}

```xo
fn run_invoke(ics: List[fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status], i: Int, method: Str, req: Bytes, o: CallOpts, last: Invoker) -> Bytes ! Status
```

[Source: `std/grpc.xo:1090`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1090)

### keepalive_server {#keepalive_server}

```xo
pub fn keepalive_server(h: http.Server, p: ServerKeepalive) -> http.Server
```

h with grpc-go's server keepalive (KeepaliveParams and KeepaliveEnforcementPolicy): its HTTP/2 settings'
`send_ping_timeout`, `ping_timeout`, `min_ping_interval` and `ping_without_stream`, which this replaces, and
`with_idle_timeout` for `max_connection_idle`.

[Source: `std/grpc.xo:1144`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1144)

### balancer_named {#balancer_named}

```xo
fn balancer_named(n: Str) -> Balancer?
```

grpc-go's registered name of a balancer policy ("pick_first", "round_robin"), None for one std/grpc lacks.

[Source: `std/grpc.xo:1203`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1203)

### json_duration {#json_duration}

```xo
fn json_duration(v: json.Value) -> Duration ! Str
```

A protobuf JSON Duration ("1.5s", "0.000000001s").

[Source: `std/grpc.xo:1214`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1214)

### json_num {#json_num}

```xo
fn json_num(v: json.Value) -> Float?
```

[Source: `std/grpc.xo:1241`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1241)

### json_int {#json_int}

```xo
fn json_int(v: json.Value) -> Int?
```

[Source: `std/grpc.xo:1249`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1249)

### json_code {#json_code}

```xo
fn json_code(v: json.Value) -> Code ! Str
```

[Source: `std/grpc.xo:1258`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1258)

### service_config_json {#service_config_json}

```xo
pub fn service_config_json(text: Str) -> ServiceConfig ! Str
```

grpc-go's service config JSON (WithDefaultServiceConfig): `methodConfig` (`name`, `timeout`, `retryPolicy`,
`maxRequestMessageBytes`, `maxResponseMessageBytes`) and `retryThrottling`; other fields (load balancing, health
checking, hedging) are read past. A retry policy needs maxAttempts above 1, both backoffs and the multiplier
above 0 and a retryable code, as grpc-go's; a name with a method needs its service, and a name may appear once.

[Source: `std/grpc.xo:1277`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1277)

### min_timeout {#min_timeout}

```xo
fn min_timeout(a: Duration?, b: Duration?) -> Duration?
```

The shorter of a call's own timeout and its method's.

[Source: `std/grpc.xo:1470`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1470)

### client {#client}

```xo
pub fn client(c: http.Client, base: Str) -> Client
```

A client of `base`: an `http://host:port` URL (plain HTTP/2 with prior knowledge), an `https://host:port` one, or a
grpc-go target name (grpc.NewClient's): `dns:///host:port` (an authority, `dns://server/host:port`, is the DNS
server grpc-go asks; std/http's resolver is used), `passthrough:///host:port`, `unix:///abs/path` or `unix:path`
(a Unix domain socket, the authority localhost), or `host:port` with no scheme, which grpc-go reads as
`dns:///host:port`. A target name is called over plain HTTP/2; TLS takes an https URL.

[Source: `std/grpc.xo:1483`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1483)

### health_backoff {#health_backoff}

```xo
fn health_backoff(tries: Int) -> Duration
```

grpc-go's DefaultExponential backoff without its jitter: 1 s, then 1.6 times longer each try, at most 120 s.

[Source: `std/grpc.xo:1515`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1515)

### lb_watch {#lb_watch}

```xo
fn lb_watch(c: Client, m: Mutex[LbState], service: Str) uses (sync, net.dial)
```

Starts the health watches open_call's client needs: for each address none runs for yet.

[Source: `std/grpc.xo:1538`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1538)

### set_healthy {#set_healthy}

```xo
fn set_healthy(m: Mutex[LbState], a: Str, ok: Bool)
```

[Source: `std/grpc.xo:1553`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1553)

### health_watch {#health_watch}

```xo
fn health_watch(c: Client, m: Mutex[LbState], a: Str, service: Str) uses (sync, net.dial)
```

One address's health watch (grpc-go's clientHealthCheck): Watch, each answer its reading, again after a backoff
when the stream fails; it ends when the address is gone from the client's list or the server has no Health
service.

[Source: `std/grpc.xo:1560`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1560)

### health_serving {#health_serving}

```xo
fn health_serving(msg: Bytes) -> Bool
```

Whether a HealthCheckResponse's status (field 1) is SERVING (1).

[Source: `std/grpc.xo:1608`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1608)

### varint_bytes {#varint_bytes}

```xo
fn varint_bytes(n0: Int) -> Bytes
```

[Source: `std/grpc.xo:1612`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1612)

### target_host_port {#target_host_port}

```xo
fn target_host_port(base: Str) -> (Str, Str)
```

The host and port of a base URL (`http://host:port`, `https://[::1]:port`); port 443 when it has none, as
grpc-go's dns resolver.

[Source: `std/grpc.xo:1666`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1666)

### unix_path {#unix_path}

```xo
fn unix_path(t: Str) -> Str?
```

The socket path of a `unix:` target (grpc-go's unix resolver): `unix:///abs/path` or `unix:path`; None for
another target or `unix://authority/...`, which grpc-go refuses.

[Source: `std/grpc.xo:1701`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1701)

### has_scheme {#has_scheme}

```xo
fn has_scheme(t: Str) -> Bool
```

Whether t starts with a target or URL scheme (`dns:`, `passthrough:`, `unix:`, `http:`, ...): letters, digits,
`+`, `-` or `.` after a letter, then `:` and not a port's digits (`host:443` has none).

[Source: `std/grpc.xo:1717`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1717)

### target_url {#target_url}

```xo
fn target_url(t: Str) -> Str
```

The URL a target is called at: http and https URLs as they are; `dns:` and `passthrough:` names and a bare
`host:port` as `http://host:port`; any other scheme as given (the call then fails as an invalid URL).

[Source: `std/grpc.xo:1747`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1747)

### call_authority_of {#call_authority_of}

```xo
fn call_authority_of(c: Client) -> Str
```

The `:authority` of c's calls, "" for the base URL's host.

[Source: `std/grpc.xo:1816`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1816)

### conn_of {#conn_of}

```xo
fn conn_of(c: Client) -> http.Client
```

The http.Client a call goes on: with a call authority over https, one whose new connections check it.

[Source: `std/grpc.xo:1821`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1821)

### conn_on {#conn_on}

```xo
fn conn_on(c: Client, base: http.Client, addr: Str) -> http.Client
```

conn_of over base, the http.Client of the balanced address addr ("" for the client's own).

[Source: `std/grpc.xo:1826`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1826)

### open_call {#open_call}

```xo
fn open_call(c: Client, r: http.Request) -> (http.ClientStream, Str) ! Status uses net.dial
```

Opens r for a call: on the client's connection, or with addresses (decision 0707) on the balancer's choice,
moving on to the next address when one fails to connect (no byte of the call went out), and resolving again
once (at most every 30 s) when every address failed.

[Source: `std/grpc.xo:1847`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1847)

### plain_peer {#plain_peer}

```xo
fn plain_peer(c: Client) -> Str
```

The server address a client without balancing calls: "unix:PATH" for a unix target, else the base URL's
host:port (its scheme's port when it names none).

[Source: `std/grpc.xo:1896`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1896)

### lb_conn {#lb_conn}

```xo
fn lb_conn(c: Client, m: Mutex[LbState], a: Str) -> http.Client
```

The http.Client dialing a (made once, kept in the shared state), with conn_of's authority check.

[Source: `std/grpc.xo:1911`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1911)

### lb_conn_http {#lb_conn_http}

```xo
fn lb_conn_http(c: Client, m: Mutex[LbState], a: Str) -> http.Client
```

The http.Client dialing a, made once and kept in the shared state.

[Source: `std/grpc.xo:1916`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1916)

### lb_order {#lb_order}

```xo
fn lb_order(m: Mutex[LbState], bal: Balancer, tried: Set[Str]) -> List[Str] ! Status
```

The addresses a call tries, in turn, leaving out those it tried: PickFirst from its address on; RoundRobin from
its next turn over the addresses whose last connect did not fail (all when every one failed), then those. The
first call resolves.

[Source: `std/grpc.xo:1934`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1934)

### lb_resolved {#lb_resolved}

```xo
fn lb_resolved(st0: LbState) -> LbState ! Status
```

st after its resolver ran (none: as it is), the time noted; a resolver's error or no address fails the call.

[Source: `std/grpc.xo:1975`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1975)

### lb_reresolve {#lb_reresolve}

```xo
fn lb_reresolve(m: Mutex[LbState]) -> Bool
```

Resolves again after every address failed, when the resolver last ran at least 30 s ago; whether it did.

[Source: `std/grpc.xo:1994`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1994)

### lb_up {#lb_up}

```xo
fn lb_up(m: Mutex[LbState], bal: Balancer, a: Str)
```

a connected: it is up again, and PickFirst's address.

[Source: `std/grpc.xo:2015`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2015)

### open_err {#open_err}

```xo
fn open_err(c: Client, e: http.ClientErr) -> Status
```

A failed open as the call's status: a call authority the connection refused is grpc-go's Unavailable
"failed to validate authority".

[Source: `std/grpc.xo:2030`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2030)

### creds_status {#creds_status}

```xo
fn creds_status(e: Status) -> Status
```

A status a per-RPC credentials function returned, as grpc-go passes it on: the codes the control plane may not
send (gRFC A54) become Internal.

[Source: `std/grpc.xo:2048`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2048)

### creds_metadata {#creds_metadata}

```xo
fn creds_metadata(c: Client, method: Str, md: Map[Str, Str]) -> Map[Str, Str] ! Status
```

The call's metadata with the credentials' added (grpc-go's getTrAuthData and getCallAuthData): the client's,
then the call's, then md (md wins on a shared name).

[Source: `std/grpc.xo:2057`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2057)

### send_too_large {#send_too_large}

```xo
fn send_too_large(n: Int, max: Int) -> Status
```

[Source: `std/grpc.xo:2095`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2095)

### await_head {#await_head}

```xo
fn await_head(c: ClientCall, var s: CallState) -> () ! Status uses sync
```

The next response message; None at the end of an OK call, the status as an error otherwise.
Waits for the response's head when it has not come yet: the stream, or the call's failure.

[Source: `std/grpc.xo:2388`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2388)

### metadata_of {#metadata_of}

```xo
fn metadata_of(h: Map[Str, Str]) -> Map[Str, Str]
```

The metadata of a response's head or trailers as grpc-go's client gives it: lower case names, without the
reserved ones (`grpc-status`, `grpc-message`, `grpc-encoding`, `grpc-timeout`, `te`; `content-type` kept).
`-bin` values stay base64 (`bin_decode`).

[Source: `std/grpc.xo:2424`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2424)

### frame_msg {#frame_msg}

```xo
fn frame_msg(msg: Bytes, gzip: Bool) -> Bytes
```

The frame of msg, gzip compressed when gzip.

[Source: `std/grpc.xo:2552`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2552)

### hex_val {#hex_val}

```xo
fn hex_val(c: Int) -> Int
```

[Source: `std/grpc.xo:2559`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2559)

### status_new {#status_new}

```xo
fn status_new(code: Code, message: Str) -> Status
```

[Source: `std/grpc.xo:2571`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2571)

### reserved {#reserved}

```xo
fn reserved(name: Str) -> Bool
```

[Source: `std/grpc.xo:2575`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2575)

### head_status_fields {#head_status_fields}

```xo
fn head_status_fields(w: http.BodyWriter, st: Status) -> Bool
```

The status as head fields of a response whose head has not gone out (a trailers-only response); false when the
head was already sent.

[Source: `std/grpc.xo:2581`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2581)

### finish {#finish}

```xo
fn finish(w: http.BodyWriter, st: Status)
```

[Source: `std/grpc.xo:2594`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2594)

### pull {#pull}

```xo
fn pull[fx: Effects](st: RecvState, max: Int, more: fn() -> Bytes? ! Status uses fx) -> (Bytes?, RecvState) ! Status uses fx
```

The next message of the stream whose buffered state is `st`, reading more with `more` (None at its end).

[Source: `std/grpc.xo:2605`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2605)

### trailers_only {#trailers_only}

```xo
fn trailers_only(st: Status) -> http.Response
```

[Source: `std/grpc.xo:2683`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2683)

### serve_call {#serve_call}

```xo
fn serve_call[fx: Effects](f: fn(Call, Recv, Send) -> () ! Status uses fx, clock: Clock, max: Int, max_send: Int, method: Str, req: http.Request, body: http.BodyReader, stats: Mutex[ServerStats], client_stream: Bool, server_stream: Bool) -> http.Response uses (fx, clock)
```

[Source: `std/grpc.xo:2689`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2689)

### from_client_err {#from_client_err}

```xo
fn from_client_err(e: http.ClientErr) -> Status
```

[Source: `std/grpc.xo:2774`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2774)

### call_headers {#call_headers}

```xo
fn call_headers(metadata: Map[Str, Str], timeout: Duration?, gzip: Bool) -> Map[Str, Str]
```

[Source: `std/grpc.xo:2792`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2792)

### http_to_code {#http_to_code}

```xo
fn http_to_code(status: Int) -> Code
```

[Source: `std/grpc.xo:2810`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2810)

### grpc_content_type {#grpc_content_type}

```xo
fn grpc_content_type(ct: Str) -> Bool
```

Whether ct is a gRPC content-type (grpc-go's grpcutil.ContentSubtype): `application/grpc`, alone or followed
by `+` or `;`, compared as written (case and all).

[Source: `std/grpc.xo:2828`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2828)

### go_quote {#go_quote}

```xo
fn go_quote(s: Str) -> Str
```

s as Go's %q writes an ASCII string.

[Source: `std/grpc.xo:2840`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2840)

### head_status {#head_status}

```xo
fn head_status(head: http.ResponseHead) -> Status?
```

The status of a response that is not gRPC, None for one that is (grpc-go's operateHeaders): a response whose
content-type is not gRPC's ends the call with the code of its HTTP status (Unknown for one with none, 200
among them) and grpc-go's text, whatever its grpc-status says, and with no message read; a gRPC response's
HTTP status is not looked at.

[Source: `std/grpc.xo:2865`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2865)

### parse_int32 {#parse_int32}

```xo
fn parse_int32(s: Str) -> Int ! Str
```

Go's strconv.ParseInt(s, 10, 32): the value, or the error's text after `parsing "S": `.

[Source: `std/grpc.xo:2885`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2885)

### final_status {#final_status}

```xo
fn final_status(st: http.ClientStream) -> Status
```

The call's status from a finished stream (its head already found to be gRPC's): its trailers, or the head of
a trailers only response, as grpc-go reads them: no grpc-status is Unknown with the grpc-message, one that
ParseInt refuses is Unknown with its error, and a number past the 17 codes is Unknown (grpc-go keeps the
number as its code; Code has no case for it).

[Source: `std/grpc.xo:2921`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2921)

### malformed_status {#malformed_status}

```xo
fn malformed_status(gs: Str, e: Str) -> Status
```

[Source: `std/grpc.xo:2941`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2941)
