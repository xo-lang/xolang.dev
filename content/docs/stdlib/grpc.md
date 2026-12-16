---
title: "std/grpc"
linkTitle: "grpc"
description: "gRPC over std/http's HTTP/2."
toc: true
module: "std/grpc"
source: "https://github.com/xo-lang/xo/blob/main/std/grpc.xo"
generated: "scripts/sync-content.py from `xo doc std/grpc`; edit the doc comments in the Xo repo, not this file"
---
125 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Code`](#Code)
  - method [`Code.number`](#Code.number)
- type [`FrameErr`](#FrameErr)
- type [`Status`](#Status)
  - method [`Status.display`](#Status.display)
  - method [`Status.grpc_status`](#Status.grpc_status)
  - method [`Status.with_details`](#Status.with_details)
  - method [`Status.detail_list`](#Status.detail_list)
- type [`GrpcStatus`](#GrpcStatus)
- type [`Md`](#Md)
  - method [`Md.get`](#Md.get)
  - method [`Md.set`](#Md.set)
  - method [`Md.append`](#Md.append)
  - method [`Md.delete`](#Md.delete)
  - method [`Md.len`](#Md.len)
  - method [`Md.copy`](#Md.copy)
  - method [`Md.to_map`](#Md.to_map)
- type [`Call`](#Call)
  - method [`Call.done`](#Call.done)
- type [`SecurityLevel`](#SecurityLevel)
  - method [`SecurityLevel.number`](#SecurityLevel.number)
  - method [`SecurityLevel.display`](#SecurityLevel.display)
- type [`AuthInfo`](#AuthInfo)
  - method [`AuthInfo.spiffe_id`](#AuthInfo.spiffe_id)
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
- type [`MethodInfo`](#MethodInfo)
- type [`ServiceInfo`](#ServiceInfo)
- type [`Client`](#Client)
  - method [`Client.with_default_metadata`](#Client.with_default_metadata)
  - method [`Client.with_outgoing_md`](#Client.with_outgoing_md)
  - method [`Client.append_outgoing_md`](#Client.append_outgoing_md)
  - method [`Client.outgoing_md`](#Client.outgoing_md)
  - method [`Client.with_max_header_list_size`](#Client.with_max_header_list_size)
  - method [`Client.with_default_timeout`](#Client.with_default_timeout)
  - method [`Client.with_on_finish`](#Client.with_on_finish)
  - method [`Client.with_stats_handler`](#Client.with_stats_handler)
  - method [`Client.with_unary_interceptor`](#Client.with_unary_interceptor)
  - method [`Client.with_stream_interceptor`](#Client.with_stream_interceptor)
  - method [`Client.with_message_interceptor`](#Client.with_message_interceptor)
  - method [`Client.with_keepalive`](#Client.with_keepalive)
  - method [`Client.with_idle_keepalive`](#Client.with_idle_keepalive)
  - method [`Client.with_service_config`](#Client.with_service_config)
  - method [`Client.with_disable_retry`](#Client.with_disable_retry)
  - method [`Client.with_connect_params`](#Client.with_connect_params)
  - method [`Client.connect`](#Client.connect)
  - method [`Client.reset_connect_backoff`](#Client.reset_connect_backoff)
  - method [`Client.with_max_call_attempts`](#Client.with_max_call_attempts)
  - method [`Client.with_max_retry_buffer`](#Client.with_max_retry_buffer)
  - method [`Client.method_config`](#Client.method_config)
  - method [`Client.with_health_watch`](#Client.with_health_watch)
  - method [`Client.with_balancer`](#Client.with_balancer)
  - method [`Client.with_addrs`](#Client.with_addrs)
  - method [`Client.with_dns`](#Client.with_dns)
  - method [`Client.with_resolver`](#Client.with_resolver)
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
  - method [`Client.call`](#Client.call)
- type [`Backoff`](#Backoff)
- type [`ConnectParams`](#ConnectParams)
- type [`Stats`](#Stats)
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
  - method [`ClientCall.auth_info`](#ClientCall.auth_info)
  - method [`ClientCall.peer`](#ClientCall.peer)
  - method [`ClientCall.trailer`](#ClientCall.trailer)
  - method [`ClientCall.recv`](#ClientCall.recv)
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
- fn [`status`](#status)
- fn [`status_err`](#status_err)
- fn [`from_error`](#from_error)
- fn [`code_of`](#code_of)
- fn [`convert`](#convert)
- fn [`from_deadline`](#from_deadline)
- fn [`from_canceled`](#from_canceled)
- fn [`md_pairs`](#md_pairs)
- fn [`md_join`](#md_join)
- fn [`insecure_info`](#insecure_info)
- fn [`tls_info`](#tls_info)
- fn [`spiffe_id_from_uris`](#spiffe_id_from_uris)
- fn [`check_security_level`](#check_security_level)
- fn [`server`](#server)
- fn [`max_header_list_server`](#max_header_list_server)
- fn [`keepalive_server`](#keepalive_server)
- fn [`service_config_json`](#service_config_json)
- fn [`client`](#client)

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

[Source: `std/grpc.xo:18`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L18)

#### Code.number {#Code.number}

```xo
pub fn (c: Code) number() -> Int
```

The wire number of a code (OK is 0, UNAUTHENTICATED is 16).

[Source: `std/grpc.xo:39`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L39)

### FrameErr {#FrameErr}

```xo
pub open enum FrameErr {
  Truncated
  BadFlag(flag: Int)
  TooLarge(len: Int)
} derive Display
```

Why a frame was refused.

[Source: `std/grpc.xo:71`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L71)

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

[Source: `std/grpc.xo:229`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L229)

#### Status.display {#Status.display}

```xo
pub fn (s: Status) display() -> Str
```

Displays as `rpc error: code = NotFound desc = no such user` (grpc-go's text).

[Source: `std/grpc.xo:236`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L236)

#### Status.grpc_status {#Status.grpc_status}

```xo
pub fn (s: Status) grpc_status() -> Status?
```

A status carries itself.

[Source: `std/grpc.xo:270`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L270)

#### Status.with_details {#Status.with_details}

```xo
pub fn (s: Status) with_details(ds: List[protowkt.Any]) -> Status ! Str
```

The status with ds appended to its details (grpc-go's Status.WithDetails; decision 0802 item 2): an OK status
has no details, as grpc-go's error says.

[Source: `std/grpc.xo:309`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L309)

#### Status.detail_list {#Status.detail_list}

```xo
pub fn (s: Status) detail_list() -> List[protowkt.Any] ! Str
```

The status's details (grpc-go's Status.Details before it unpacks them): each a google.protobuf.Any, for
`Any.unpack` with the message's full name; an empty list when the peer sent none.

[Source: `std/grpc.xo:329`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L329)

### GrpcStatus {#GrpcStatus}

```xo
pub interface GrpcStatus {
  fn display(self) -> Str
  fn grpc_status(self) -> Status?
}
```

An error that carries a gRPC status (grpc-go's GRPCStatus interface); None, grpc-go's nil, carries none. Xo has
no run time type test, so from_error, code_of and convert take an error type that implements it: Status does,
and an application's own error type may (decision 0802 item 1).

[Source: `std/grpc.xo:264`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L264)

### Md {#Md}

```xo
pub struct Md {
  pub m: Map[Str, List[Str]] = {}
} derive Eq
```

Call metadata with several values a key (grpc-go's metadata.MD; decision 0802 item 3): keys are lower case,
values keep their order. A call's metadata stays `Map[Str, Str]`; `to_map` and Client.with_outgoing_md join an
Md into it.

[Source: `std/grpc.xo:342`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L342)

#### Md.get {#Md.get}

```xo
pub fn (md: Md) get(k: Str) -> List[Str]
```

The values of key k, any case (MD.Get).

[Source: `std/grpc.xo:361`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L361)

#### Md.set {#Md.set}

```xo
pub fn (md: Md) set(k: Str, vs: List[Str]) -> Md
```

md with key k's values replaced by vs (MD.Set); an empty vs leaves md as it is, as grpc-go.

[Source: `std/grpc.xo:366`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L366)

#### Md.append {#Md.append}

```xo
pub fn (md: Md) append(k: Str, vs: List[Str]) -> Md
```

md with vs added after key k's values (MD.Append); an empty vs leaves md as it is.

[Source: `std/grpc.xo:376`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L376)

#### Md.delete {#Md.delete}

```xo
pub fn (md: Md) delete(k: Str) -> Md
```

md without key k (MD.Delete).

[Source: `std/grpc.xo:391`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L391)

#### Md.len {#Md.len}

```xo
pub fn (md: Md) len() -> Int
```

The number of keys (MD.Len).

[Source: `std/grpc.xo:398`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L398)

#### Md.copy {#Md.copy}

```xo
pub fn (md: Md) copy() -> Md
```

A copy (MD.Copy): an Md is a value, so this is md itself; kept for ports.

[Source: `std/grpc.xo:403`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L403)

#### Md.to_map {#Md.to_map}

```xo
pub fn (md: Md) to_map() -> Map[Str, Str]
```

The single-valued metadata a call sends: a key's values joined with ",", as an HTTP field list.

[Source: `std/grpc.xo:419`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L419)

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
}
```

The call a handler is serving.

[Source: `std/grpc.xo:428`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L428)

#### Call.done {#Call.done}

```xo
pub fn (c: Call) done() -> Chan[()]
```

A channel closed when the call's client is gone: it canceled the call (its stream reset), the connection
ended, or the call finished (grpc-go's `stream.Context().Done()`, decision 0718). Never closed for a call over
HTTP/1.1 or one built as a struct literal.

[Source: `std/grpc.xo:453`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L453)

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

[Source: `std/grpc.xo:456`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L456)

#### SecurityLevel.number {#SecurityLevel.number}

```xo
pub fn (l: SecurityLevel) number() -> Int
```

The level's number (0 to 3), its order.

[Source: `std/grpc.xo:465`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L465)

#### SecurityLevel.display {#SecurityLevel.display}

```xo
pub fn (l: SecurityLevel) display() -> Str
```

grpc-go's String: `NoSecurity`, `IntegrityOnly`, `PrivacyAndIntegrity`, `invalid SecurityLevel: 0`.

[Source: `std/grpc.xo:475`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L475)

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

[Source: `std/grpc.xo:486`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L486)

#### AuthInfo.spiffe_id {#AuthInfo.spiffe_id}

```xo
pub fn (a: AuthInfo) spiffe_id() -> url.Url?
```

The peer's SPIFFE ID (grpc-go's TLSInfo.SPIFFEID): the spiffe:// URI SAN of the leaf of `tls`'s
peer_certificates (the client's on a server, the server's on a client), or None: over cleartext, with no peer
certificate, or when the leaf's URI SANs are not exactly one valid SPIFFE ID (spiffe_id_from_uris).

[Source: `std/grpc.xo:506`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L506)

#### AuthInfo.validate_authority {#AuthInfo.validate_authority}

```xo
pub fn (a: AuthInfo) validate_authority(authority: Str) -> () ! Str
```

Whether the connection may carry a call whose `:authority` is authority (grpc-go's AuthorityValidator, TLSInfo's
and insecure's ValidateAuthority): over TLS one of the server's certificates must cover its host (x509's
VerifyHostname, the port left out), else Err "credentials: invalid authority \"A\": " and the certificates'
errors (`<nil>` for a "tls" AuthInfo without certificates); without TLS any authority is valid.

[Source: `std/grpc.xo:552`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L552)

### RequestInfo {#RequestInfo}

```xo
pub struct RequestInfo {
  pub method: Str
  pub audience: Str
  pub auth_info: AuthInfo
}
```

What per-RPC credentials see of a call (grpc-go's credentials.RequestInfo and GetRequestMetadata's uri).

[Source: `std/grpc.xo:605`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L605)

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

[Source: `std/grpc.xo:618`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L618)

### StreamNext {#StreamNext}

```xo
pub type StreamNext = fn(Call, Recv, Send) -> () ! Status
```

The rest of a stream interceptor's chain: the next interceptor or the method's handler (decision 0703). Like
`http.Next`, it has no effects in its type: they were counted where the interceptors and handlers were registered.

[Source: `std/grpc.xo:630`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L630)

### UnaryNext {#UnaryNext}

```xo
pub type UnaryNext = fn(Call, Bytes) -> Bytes ! Status
```

The rest of a unary interceptor's chain: the next unary interceptor or the method's handler.

[Source: `std/grpc.xo:633`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L633)

### Interceptors {#Interceptors}

```xo
pub struct Interceptors {
  pub stream: List[fn(Call, Recv, Send, StreamNext) -> () ! Status] = []
  pub unary: List[fn(Call, Bytes, UnaryNext) -> Bytes ! Status] = []
}
```

A server's interceptors, shared by every copy of the Server so that they reach methods registered before them.

[Source: `std/grpc.xo:636`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L636)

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

[Source: `std/grpc.xo:657`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L657)

### Recv {#Recv}

```xo
pub struct Recv {
  pub body: http.BodyReader
  pub st: Mutex[RecvState]
  pub max: Int
}
```

The messages of a call's request stream, as a handler reads them.

[Source: `std/grpc.xo:668`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L668)

#### Recv.next {#Recv.next}

```xo
pub fn (r: Recv) next() -> Bytes? ! Status
```

The next message; None when the client has finished sending. A message above the receive limit is
`ResourceExhausted`, a cut stream or a bad frame `Internal`, a compressed message `Unimplemented`.

[Source: `std/grpc.xo:678`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L678)

### Send {#Send}

```xo
pub struct Send {
  pub w: http.BodyWriter
  pub gzip: Bool = false
  pub max_send: Int = 2147483647
  pub head_sent: Mutex[Bool] = Mutex.new(false)
  pub enc: Mutex[Str] = Mutex.new("")
  pub accept: List[Str] = []
}
```

The messages a handler sends back.

[Source: `std/grpc.xo:700`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L700)

#### Send.set_compressor {#Send.set_compressor}

```xo
pub fn (s: Send) set_compressor(name: Str) -> () ! Status
```

grpc-go's SetSendCompressor: the responses go compressed with name ("gzip", or "identity" for none) instead of
the request's encoding. Before the head goes out only; a name std/grpc has no compressor for, or one the
client did not list in grpc-accept-encoding (Call.accept_encodings), is refused with grpc-go's texts.

[Source: `std/grpc.xo:746`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L746)

#### Send.set_header {#Send.set_header}

```xo
pub fn (s: Send) set_header(name: Str, value: Str) -> () ! Status
```

Adds header metadata to the response head (grpc-go's grpc.SetHeader): sent with the first message, at
`send_header`, or with the status; Internal "transport: SendHeader called multiple times" once the head went out.
The name is made lower case; a `-bin` value is sent as given (encode it with `bin_encode`).

[Source: `std/grpc.xo:771`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L771)

#### Send.send_header {#Send.send_header}

```xo
pub fn (s: Send) send_header(md: Map[Str, Str] = {}) -> () ! Status
```

Sends the response head now with md added (grpc-go's grpc.SendHeader); a second call, or one after a message,
is Internal "transport: SendHeader called multiple times".

[Source: `std/grpc.xo:783`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L783)

#### Send.send {#Send.send}

```xo
pub fn (s: Send) send(msg: Bytes) -> () ! Status
```

Sends one message (a frame is flushed at once).

[Source: `std/grpc.xo:808`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L808)

#### Send.set_trailer {#Send.set_trailer}

```xo
pub fn (s: Send) set_trailer(name: Str, value: Str)
```

A trailer sent after the last message, next to `grpc-status` and `grpc-message`.

[Source: `std/grpc.xo:837`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L837)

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
}
```

A gRPC server: methods registered on it are served through `router()` by an HTTP/2 `http.Server`.

[Source: `std/grpc.xo:845`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L845)

#### Server.with_stats_handler {#Server.with_stats_handler}

```xo
pub fn (s: Server) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx) -> Server uses (fx, clock)
```

The server giving f every stats event of its calls (grpc-go's StatsHandler server option, decision 0710):
Begin, InHeader, InPayload for each message received, OutHeader when the response head goes out, OutPayload for
each message sent, OutTrailer and End, for every method registered before or after it. The server's clock times
the events; several handlers run in the order added. f's effects are counted here.

[Source: `std/grpc.xo:883`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L883)

#### Server.intercept {#Server.intercept}

```xo
pub fn (var s: Server) intercept[fx: Effects](f: fn(Call, Recv, Send, StreamNext) -> () ! Status uses fx) uses fx
```

grpc-go's StreamInterceptor and ChainStreamInterceptor (decision 0703): f runs around every method's handler,
unary methods and `unknown`'s included, registered before or after it; it calls `next` to go on, with the call,
Recv and Send as they came or replaced, or returns without it. Several run in registration order, the first
outermost. f's effects are counted here, as `http.Router.wrap`'s.

[Source: `std/grpc.xo:898`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L898)

#### Server.intercept_unary {#Server.intercept_unary}

```xo
pub fn (var s: Server) intercept_unary[fx: Effects](f: fn(Call, Bytes, UnaryNext) -> Bytes ! Status uses fx) uses fx
```

grpc-go's UnaryInterceptor and ChainUnaryInterceptor: f runs around every unary method's handler with its request
message, inside the stream interceptors (grpc-go runs one kind or the other for a method; here a stream
interceptor sees unary calls too). Several run in registration order, the first outermost.

[Source: `std/grpc.xo:908`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L908)

#### Server.services {#Server.services}

```xo
pub fn (s: Server) services() -> List[ServiceInfo]
```

grpc-go's Server.GetServiceInfo: every service with a registered method, by name.

[Source: `std/grpc.xo:931`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L931)

#### Server.with_max_recv {#Server.with_max_recv}

```xo
pub fn (s: Server) with_max_recv(n: Int) -> Server
```

The server with another receive limit in bytes.

[Source: `std/grpc.xo:961`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L961)

#### Server.with_max_send {#Server.with_max_send}

```xo
pub fn (s: Server) with_max_send(n: Int) -> Server
```

The server with a send limit in bytes: a larger message is `ResourceExhausted` from `Send.send` (grpc-go's
MaxSendMsgSize, "grpc: trying to send message larger than max"). Set it before registering methods.

[Source: `std/grpc.xo:967`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L967)

#### Server.unary {#Server.unary}

```xo
pub fn (var s: Server) unary[fx: Effects](method: Str, f: fn(Call, Bytes) -> Bytes ! Status uses fx) uses (fx, clock)
```

Registers a unary method (`/package.Service/Method`).

[Source: `std/grpc.xo:972`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L972)

#### Server.stream {#Server.stream}

```xo
pub fn (var s: Server) stream[fx: Effects](method: Str, f: fn(Call, Recv, Send) -> () ! Status uses fx, client_stream: Bool = true, server_stream: Bool = true) uses (fx, clock)
```

Registers a method of any kind: a handler reads the request messages from `Recv` and writes the responses to
`Send`; returning Ok ends the call with OK, an error with its status. client_stream and server_stream are the
method's kind as `services` lists it (grpc-go's StreamDesc), a bidirectional stream by default.

[Source: `std/grpc.xo:990`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L990)

#### Server.unknown {#Server.unknown}

```xo
pub fn (var s: Server) unknown[fx: Effects](f: fn(Call, Recv, Send) -> () ! Status uses fx) uses (fx, clock)
```

grpc-go's UnknownServiceHandler: f serves every call to a method no service registered (an unknown service, or
an unknown method of a known one), as a stream method; `Call.method` is the method the client asked for. Without
it such a call is `Unimplemented`.

[Source: `std/grpc.xo:1011`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1011)

#### Server.router {#Server.router}

```xo
pub fn (s: Server) router() -> http.Router
```

The routes to give `http.server`, with `http.Protocol.UnencryptedHttp2` (or TLS and ALPN h2) in its protocols.

[Source: `std/grpc.xo:1035`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1035)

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

[Source: `std/grpc.xo:917`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L917)

### ServiceInfo {#ServiceInfo}

```xo
pub struct ServiceInfo {
  pub name: Str
  pub methods: List[MethodInfo]
}
```

A registered service as grpc-go's ServiceInfo: its full name (`package.Service`) and its methods in
registration order.

[Source: `std/grpc.xo:925`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L925)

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
  pub out_md: Md = Md{}
  pub max_header_list: Int? = None
  pub on_finish: List[fn(Str, Status?) -> ()] = []
  pub stats: List[fn(Stats) -> ()] = []
  pub stats_now: List[fn() -> Time] = []
  pub health_tasks: List[task.Group] = []
  pub health_sleep: List[fn(Duration) -> ()] = []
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
  pub connect_params: ConnectParams = ConnectParams{}
}
```

A gRPC client over an `http.Client`.

[Source: `std/grpc.xo:1061`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1061)

#### Client.with_default_metadata {#Client.with_default_metadata}

```xo
pub fn (c: Client) with_default_metadata(md: Map[Str, Str]) -> Client
```

The client sending md with every call (grpc-go's WithDefaultCallOptions with metadata): a call's own metadata
adds to it, and its value wins for a name in both.

[Source: `std/grpc.xo:1143`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1143)

#### Client.with_outgoing_md {#Client.with_outgoing_md}

```xo
pub fn (c: Client) with_outgoing_md(md: Md) -> Client
```

The client giving every call without a timeout of its own this one (WithDefaultCallOptions for a deadline).
The client with md as the metadata every call sends (grpc-go's NewOutgoingContext), replacing earlier outgoing
metadata; a call's own metadata wins for a key it sets.

[Source: `std/grpc.xo:1150`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1150)

#### Client.append_outgoing_md {#Client.append_outgoing_md}

```xo
pub fn (c: Client) append_outgoing_md(kv: List[Str]) -> Client ! Str
```

The client with kv (key, value, ...) appended to its outgoing metadata (grpc-go's AppendToOutgoingContext).

[Source: `std/grpc.xo:1155`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1155)

#### Client.outgoing_md {#Client.outgoing_md}

```xo
pub fn (c: Client) outgoing_md() -> Md
```

The client's outgoing metadata (grpc-go's FromOutgoingContext).

[Source: `std/grpc.xo:1160`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1160)

#### Client.with_max_header_list_size {#Client.with_max_header_list_size}

```xo
pub fn (c: Client) with_max_header_list_size(n: Int) -> Client
```

The client with a limit on the header list a response may carry (grpc-go's WithMaxHeaderListSize; decision 0802
item 8): std/http's response header limit.

[Source: `std/grpc.xo:1166`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1166)

#### Client.with_default_timeout {#Client.with_default_timeout}

```xo
pub fn (c: Client) with_default_timeout(d: Duration) -> Client
```

[Source: `std/grpc.xo:1176`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1176)

#### Client.with_on_finish {#Client.with_on_finish}

```xo
pub fn (c: Client) with_on_finish[fx: Effects](f: fn(Str, Status?) -> () uses fx) -> Client uses fx
```

The client running f when each call ends (grpc-go's OnFinish), with the method and the call's status: None for
OK. A streaming call ends when `call`'s function returns. f's effects are counted here.

[Source: `std/grpc.xo:1182`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1182)

#### Client.with_stats_handler {#Client.with_stats_handler}

```xo
pub fn (c: Client) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client giving f every stats event of its calls (grpc-go's WithStatsHandler, decision 0710): Begin, OutHeader,
OutPayload for each message sent, InHeader, InPayload for each message received, InTrailer and End, a retried
call's attempts each from Begin to End. clock times the events; several handlers run in the order added. f's
effects are counted here.

[Source: `std/grpc.xo:1193`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1193)

#### Client.with_unary_interceptor {#Client.with_unary_interceptor}

```xo
pub fn (c: Client) with_unary_interceptor[fx: Effects](f: fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status uses fx) -> Client uses fx
```

The client with f around each `unary` call (grpc-go's WithUnaryInterceptor and WithChainUnaryInterceptor): f
gets the method, the request and the options, and calls `invoker` to send it (as it came or changed) or returns
without it. Several run in the order added, the first outermost. f's effects are counted here.

[Source: `std/grpc.xo:1347`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1347)

#### Client.with_stream_interceptor {#Client.with_stream_interceptor}

```xo
pub fn (c: Client) with_stream_interceptor[fx: Effects](f: fn(Str, CallOpts) -> CallOpts ! Status uses fx) -> Client uses fx
```

The client with f before each streaming `call` opens (grpc-go's WithStreamInterceptor, in part): f gets the
method and the options and returns the options to open with, or an error that ends the call before it starts.
Several run in the order added. Unlike grpc-go's, f does not wrap the call's send and recv.

[Source: `std/grpc.xo:1357`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1357)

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

[Source: `std/grpc.xo:1370`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1370)

#### Client.with_keepalive {#Client.with_keepalive}

```xo
pub fn (c: Client) with_keepalive(p: ClientKeepalive) -> Client
```

The client with keepalive pings (grpc-go's WithKeepaliveParams): `send_ping_timeout` and `ping_timeout` of its
http.Client's HTTP/2 settings, which this replaces.

[Source: `std/grpc.xo:1398`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1398)

#### Client.with_idle_keepalive {#Client.with_idle_keepalive}

```xo
pub fn (c: Client) with_idle_keepalive(tasks: task.Group, clock: Clock) -> Client uses clock
```

The client's keepalive pings go out with no call open too (grpc-go's keepalive.ClientParameters
PermitWithoutStream true): a task in `tasks` pings each idle connection after its `time` of silence and closes
one whose ack misses `timeout`, so a call does not pick a dead connection (std/http's Client.with_idle_pings).
A server whose policy does not permit pings without a call (grpc-go's default) ends such a connection with
GOAWAY too_many_pings after its third ping, as grpc-go's.

[Source: `std/grpc.xo:1408`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1408)

#### Client.with_service_config {#Client.with_service_config}

```xo
pub fn (c: Client) with_service_config(cfg: ServiceConfig, clock: Clock, rand: Rand) -> Client uses (clock, rand)
```

The client with a service config (grpc-go's WithDefaultServiceConfig, decision 0705): per-method timeouts, message
limits and retries. clock times the backoff and rand draws its jitter; their effects are counted here.

[Source: `std/grpc.xo:1940`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1940)

#### Client.with_disable_retry {#Client.with_disable_retry}

```xo
pub fn (c: Client) with_disable_retry() -> Client
```

The client without retries (grpc-go's WithDisableRetry); timeouts and limits of its service config still apply.

[Source: `std/grpc.xo:1951`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1951)

#### Client.with_connect_params {#Client.with_connect_params}

```xo
pub fn (c: Client) with_connect_params(p: ConnectParams) -> Client
```

The client's connect backoff and least attempt time (grpc-go's WithConnectParams; ADR 0802 item 4).

[Source: `std/grpc.xo:1956`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1956)

#### Client.connect {#Client.connect}

```xo
pub fn (c: Client) connect(clock: Clock, timeout: Duration) -> () ! Status uses (net.dial, clock)
```

Connects before the first call (grpc-go's Dial with WithBlock and a timeout; ADR 0802 item 4): an HTTP/2
connection to the client's target, ready once the server's SETTINGS came, which the calls then share. An
attempt gets the larger of min_connect_timeout and its backoff; a failed one waits out the backoff (from its
start) and tries again. It fails with DeadlineExceeded "context deadline exceeded" once timeout passes, and
with Canceled when its task is canceled.

[Source: `std/grpc.xo:1990`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1990)

#### Client.reset_connect_backoff {#Client.reset_connect_backoff}

```xo
pub fn (c: Client) reset_connect_backoff()
```

Lets the next connect attempt start at once (grpc-go's ResetConnectBackoff): the failed attempts are
forgotten.

[Source: `std/grpc.xo:2037`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2037)

#### Client.with_max_call_attempts {#Client.with_max_call_attempts}

```xo
pub fn (c: Client) with_max_call_attempts(n: Int) -> Client
```

The most attempts a retry policy may ask (grpc-go's WithMaxCallAttempts; 5 by default, below 2 is 5).

[Source: `std/grpc.xo:2042`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2042)

#### Client.with_max_retry_buffer {#Client.with_max_retry_buffer}

```xo
pub fn (c: Client) with_max_retry_buffer(n: Int) -> Client
```

The largest request a call keeps to send again (grpc-go's MaxRetryRPCBufferSize; 256 KiB): a larger one is
not retried.

[Source: `std/grpc.xo:2048`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2048)

#### Client.method_config {#Client.method_config}

```xo
pub fn (c: Client) method_config(method: Str) -> MethodConfig?
```

grpc-go's ClientConn.GetMethodConfig: the config of method (`/service/method`): its own entry, else its service's,
else the default one (both names empty).

[Source: `std/grpc.xo:2054`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2054)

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

[Source: `std/grpc.xo:2186`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2186)

#### Client.with_balancer {#Client.with_balancer}

```xo
pub fn (c: Client) with_balancer(b: Balancer) -> Client
```

The client spreading its calls with b (grpc-go's loadBalancingConfig through WithDefaultServiceConfig; a service
config's balancer wins). Only a client with several addresses (with_addrs, with_dns, with_resolver) balances.

[Source: `std/grpc.xo:2282`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2282)

#### Client.with_addrs {#Client.with_addrs}

```xo
pub fn (c: Client) with_addrs(addrs: List[Str]) -> Client
```

The client calling addrs, each "host:port" or "unix:PATH" (grpc-go's manual resolver): the target stays the
:authority and the TLS server name. An empty list fails each call Unavailable.

[Source: `std/grpc.xo:2288`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2288)

#### Client.with_dns {#Client.with_dns}

```xo
pub fn (c: Client) with_dns(n: Net, clock: Clock) -> Client uses (net.dial, clock)
```

The client resolving its target's host with n.lookup_host (grpc-go's dns resolver; port 443 when the target
has none) on its first call, and again after every address failed, at most every 30 s (clock's time).

[Source: `std/grpc.xo:2294`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2294)

#### Client.with_resolver {#Client.with_resolver}

```xo
pub fn (c: Client) with_resolver[fx: Effects](f: fn() -> List[Str] ! Status uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client asking f for its addresses (grpc-go's resolver.Builder and WithResolvers), when with_dns would
resolve: on its first call, and after every address failed at most every 30 s. f's error fails the call.

[Source: `std/grpc.xo:2307`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2307)

#### Client.target {#Client.target}

```xo
pub fn (c: Client) target() -> Str
```

grpc-go's ClientConn.Target: the target as given to `client` (an empty one included).

[Source: `std/grpc.xo:2342`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2342)

#### Client.canonical_target {#Client.canonical_target}

```xo
pub fn (c: Client) canonical_target() -> Str
```

grpc-go's ClientConn.CanonicalTarget (resolver.Target.String): a target of a scheme grpc-go registers (`dns`,
`passthrough`, `unix`, `unix-abstract`) as `scheme://authority/endpoint`, its query and fragment dropped
(`dns:host:1` is `dns:///host:1`); any other target, an unregistered scheme's included (`a:b`), under grpc-go's
default `dns:///`. An http or https URL, which only std/grpc takes, is as given.

[Source: `std/grpc.xo:2348`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2348)

#### Client.with_gzip {#Client.with_gzip}

```xo
pub fn (c: Client) with_gzip() -> Client
```

The client sending its messages gzip compressed (`grpc-encoding: gzip`); responses are read compressed or not.

[Source: `std/grpc.xo:2456`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2456)

#### Client.with_max_recv {#Client.with_max_recv}

```xo
pub fn (c: Client) with_max_recv(n: Int) -> Client
```

The client with a receive limit in bytes: a larger response message is `ResourceExhausted` (grpc-go's
MaxCallRecvMsgSize).

[Source: `std/grpc.xo:2462`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2462)

#### Client.with_max_send {#Client.with_max_send}

```xo
pub fn (c: Client) with_max_send(n: Int) -> Client
```

The client with a send limit in bytes: a larger request message is `ResourceExhausted` and is not sent
(grpc-go's MaxCallSendMsgSize).

[Source: `std/grpc.xo:2468`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2468)

#### Client.with_per_rpc_creds {#Client.with_per_rpc_creds}

```xo
pub fn (c: Client) with_per_rpc_creds(cr: PerRpcCreds) -> Client
```

Every call carries cr's metadata (grpc-go's WithPerRPCCredentials; several add up, later names win). With
`require_tls` over `http://`, each call fails with Unauthenticated (grpc-go refuses the dial).

[Source: `std/grpc.xo:2474`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2474)

#### Client.with_authority {#Client.with_authority}

```xo
pub fn (c: Client) with_authority(a: Str) -> Client
```

Every call's `:authority` is a (grpc-go's WithAuthority, in place of the base URL's host), and over https a is the
server name the handshake checks the certificate against (unless the http.Client has its own,
`with_server_name`); per-RPC credentials see it in their audience.

[Source: `std/grpc.xo:2483`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2483)

#### Client.with_call_authority {#Client.with_call_authority}

```xo
pub fn (c: Client) with_call_authority(a: Str) -> Client
```

The calls of the returned client carry `:authority` a (grpc-go's CallAuthority, the AuthorityOverrideCallOption),
over the client's own. Over https a must be valid for the server's certificate (`AuthInfo.validate_authority`),
checked on the connection before any request byte is sent; else the call fails Unavailable "failed to validate
authority" and the server never sees it. Over http:// any authority goes.

[Source: `std/grpc.xo:2495`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2495)

#### Client.with_call_creds {#Client.with_call_creds}

```xo
pub fn (c: Client) with_call_creds(cr: PerRpcCreds) -> Client
```

The calls of the returned client carry cr's metadata (grpc-go's PerRPCCredsCallOption, the grpc.PerRPCCredentials
call option), after the client's own credentials. With `require_tls` over `http://` a call is Unauthenticated.

[Source: `std/grpc.xo:2726`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2726)

#### Client.unary {#Client.unary}

```xo
pub fn (c: Client) unary(method: Str, req: Bytes, metadata: Map[Str, Str] = {}, timeout: Duration? = None) -> Bytes ! Status uses net.dial
```

One unary call: the request message, the response message, or the call's status. `timeout` is sent as
`grpc-timeout` and bounds the call (DeadlineExceeded).

[Source: `std/grpc.xo:2785`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2785)

#### Client.call {#Client.call}

```xo
pub fn (c: Client) call[R, fx: Effects](method: Str, metadata: Map[Str, Str], timeout: Duration?, f: fn(ClientCall) -> R ! Status uses fx) -> R ! Status uses (fx, net.dial)
```

Runs `f` on a streaming call: `f` sends with `send`, ends the request with `close_send` and reads with `recv`.
The call's status is the result of `recv` after the last message (an error when it is not OK).

[Source: `std/grpc.xo:2984`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2984)

### Backoff {#Backoff}

```xo
pub struct Backoff {
  pub base_delay: Duration = 1s
  pub multiplier: Float = 1.6
  pub jitter: Float = 0.2
  pub max_delay: Duration = 120s
}
```

grpc-go's backoff.Config: the wait after n failed connect attempts is base_delay x multiplier^n, at most
max_delay, spread by plus or minus jitter of itself (backoff.DefaultConfig: 1 s, 1.6, 0.2, 120 s).

[Source: `std/grpc.xo:1127`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1127)

### ConnectParams {#ConnectParams}

```xo
pub struct ConnectParams {
  pub backoff: Backoff = Backoff{}
  pub min_connect_timeout: Duration = 20s
}
```

grpc-go's ConnectParams (WithConnectParams): the backoff between connect attempts, and the least time one
attempt gets (MinConnectTimeout, 20 s).

[Source: `std/grpc.xo:1136`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1136)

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

[Source: `std/grpc.xo:1240`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1240)

### CallOpts {#CallOpts}

```xo
pub struct CallOpts {
  pub metadata: Map[Str, Str] = {}
  pub timeout: Duration? = None
}
```

A call's options as a client interceptor sees them: the request metadata and the timeout.

[Source: `std/grpc.xo:1335`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1335)

### Invoker {#Invoker}

```xo
pub type Invoker = fn(Str, Bytes, CallOpts) -> Bytes ! Status
```

The rest of a client unary interceptor's chain (grpc-go's UnaryInvoker): the next interceptor or the call itself,
with the method, request and options to send. No effects in its type (decision 0703).

[Source: `std/grpc.xo:1342`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1342)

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

[Source: `std/grpc.xo:1391`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1391)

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

[Source: `std/grpc.xo:1419`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1419)

### MethodName {#MethodName}

```xo
pub struct MethodName {
  pub service: Str = ""
  pub method: Str = ""
} derive Eq
```

A method name in a service config (grpc-go's name entry): `service` and `method` both, the service's every method
with an empty method, or every method with both empty.

[Source: `std/grpc.xo:1442`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1442)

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

[Source: `std/grpc.xo:1448`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1448)

### RetryThrottling {#RetryThrottling}

```xo
pub struct RetryThrottling {
  pub max_tokens: Float
  pub token_ratio: Float
} derive Eq
```

grpc-go's retryThrottling: a retry is allowed while the tokens are above half of max_tokens; a failed attempt
takes one, a successful call adds token_ratio.

[Source: `std/grpc.xo:1458`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1458)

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

[Source: `std/grpc.xo:1464`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1464)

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

[Source: `std/grpc.xo:1473`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1473)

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

[Source: `std/grpc.xo:1487`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1487)

### LbState {#LbState}

```xo
pub struct LbState {}
```

A balancing client's shared state (decision 0707).

[Source: `std/grpc.xo:2148`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2148)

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
}
```

The client side of a streaming call, valid inside `Client.call`.

[Source: `std/grpc.xo:2953`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2953)

#### ClientCall.send {#ClientCall.send}

```xo
pub fn (c: ClientCall) send(msg0: Bytes) -> () ! Status
```

Sends one message.

[Source: `std/grpc.xo:3062`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3062)

#### ClientCall.close_send {#ClientCall.close_send}

```xo
pub fn (c: ClientCall) close_send()
```

Ends the request stream.

[Source: `std/grpc.xo:3081`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3081)

#### ClientCall.header {#ClientCall.header}

```xo
pub fn (c: ClientCall) header() -> Map[Str, Str] ! Status
```

The response's header metadata, waiting for the head: grpc-go's `grpc.Header` call option and
`ClientStream.Header`. Empty for a trailers only response (its metadata is the trailer's).

[Source: `std/grpc.xo:3137`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3137)

#### ClientCall.auth_info {#ClientCall.auth_info}

```xo
pub fn (c: ClientCall) auth_info() -> AuthInfo ! Status
```

The connection's security as the client sees it, waiting for the head (grpc-go's AuthInfo from the transport
credentials' ClientHandshake, the client side of `grpc.Peer`; decision 0802 item 7): "tls" with the
connection's TLS state (the server's certificates in its peer_certificates) over TLS, else insecure. A call
that failed to open has none: its status is the error.

[Source: `std/grpc.xo:3156`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3156)

#### ClientCall.peer {#ClientCall.peer}

```xo
pub fn (c: ClientCall) peer() -> Str ! Status
```

The server address the call went to, waiting for the head (grpc-go's `grpc.Peer` call option, its Addr): with
addresses (with_addrs, with_dns, with_resolver) the one the balancer picked and connected to, "host:port" or
"unix:PATH"; else the base URL's host:port (443 or 80 when it names no port), or "unix:PATH" for a unix
target. As grpc-go's, a call that failed to open has none: its status is the error.

[Source: `std/grpc.xo:3182`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3182)

#### ClientCall.trailer {#ClientCall.trailer}

```xo
pub fn (c: ClientCall) trailer() -> Map[Str, Str]
```

The response's trailer metadata (grpc-go's `grpc.Trailer` call option and `ClientStream.Trailer`): complete once
`recv` returned None or the call's status; empty before.

[Source: `std/grpc.xo:3199`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3199)

#### ClientCall.recv {#ClientCall.recv}

```xo
pub fn (c: ClientCall) recv() -> Bytes? ! Status uses net.dial
```

[Source: `std/grpc.xo:3203`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3203)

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

[Source: `std/grpc.xo:2970`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2970)

## Functions

### code_from {#code_from}

```xo
pub fn code_from(n: Int) -> Code?
```

The code of a `grpc-status` number; None above 16.

[Source: `std/grpc.xo:62`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L62)

### frame {#frame}

```xo
pub fn frame(payload: Bytes, compressed: Bool = false) -> Bytes
```

One message frame: a flag byte (1 for a compressed payload), a 4 byte big endian length, the payload.

[Source: `std/grpc.xo:78`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L78)

### unframe {#unframe}

```xo
pub fn unframe(data: Bytes, at: Int, max_len: Int = 4194304) -> (Bool, Bytes, Int) ! FrameErr
```

Reads the frame at `at`: (compressed, payload, next offset). A length above `max_len` is `TooLarge` (grpc-go's
default receive limit is 4 MiB).

[Source: `std/grpc.xo:91`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L91)

### encode_timeout {#encode_timeout}

```xo
pub fn encode_timeout(ns: Int) -> Str
```

The `grpc-timeout` header value for a duration in nanoseconds: at most 8 digits and the largest unit that keeps
it (`n`, `u`, `m`, `S`, `M`, `H`), as grpc-go's encodeTimeout.

[Source: `std/grpc.xo:113`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L113)

### decode_timeout {#decode_timeout}

```xo
pub fn decode_timeout(s: Str) -> Int?
```

The nanoseconds of a `grpc-timeout` value; None for a value that is not 1 to 8 digits and one unit letter.

[Source: `std/grpc.xo:130`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L130)

### encode_message {#encode_message}

```xo
pub fn encode_message(s: Str) -> Str
```

`grpc-message` encoding: bytes outside 0x20 to 0x7e and `%` are written as `%XX` (upper case hex).

[Source: `std/grpc.xo:163`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L163)

### encode_message_bytes {#encode_message_bytes}

```xo
pub fn encode_message_bytes(b: Bytes) -> Str
```

`encode_message` of arbitrary bytes (a status message from another language need not be UTF-8).

[Source: `std/grpc.xo:168`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L168)

### decode_message {#decode_message}

```xo
pub fn decode_message(s: Str) -> Str
```

The inverse; a malformed escape is kept as written (grpc-go), and bytes that are not UTF-8 become U+FFFD.

[Source: `std/grpc.xo:187`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L187)

### decode_message_bytes {#decode_message_bytes}

```xo
pub fn decode_message_bytes(s: Str) -> Bytes
```

The inverse as raw bytes, exactly what grpc-go's client reports.

[Source: `std/grpc.xo:192`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L192)

### bin_encode {#bin_encode}

```xo
pub fn bin_encode(data: Bytes) -> Str
```

A binary metadata value as grpc-go sends it: unpadded standard base64, for a name that ends in `-bin`.

[Source: `std/grpc.xo:213`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L213)

### bin_decode {#bin_decode}

```xo
pub fn bin_decode(value: Str) -> Bytes?
```

The bytes of a `-bin` metadata value, padded or not (grpc-go accepts both); None when it is not base64.

[Source: `std/grpc.xo:216`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L216)

### status {#status}

```xo
pub fn status(code: Code, message: Str) -> Status
```

The status of code and message, with no details (grpc-go's status.New; decision 0802 item 1).

[Source: `std/grpc.xo:249`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L249)

### status_err {#status_err}

```xo
pub fn status_err(code: Code, message: Str) -> () ! Status
```

The status as a call's error (grpc-go's status.Error): Ok(()) for Code.Ok, where grpc-go returns a nil error.

[Source: `std/grpc.xo:254`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L254)

### from_error {#from_error}

```xo
pub fn from_error[E: GrpcStatus](e: E?) -> (Status, Bool)
```

grpc-go's status.FromError: no error is an OK status and true; an error with a status gives it and true; one
whose grpc_status is None gives Unknown with the error's text and false.

[Source: `std/grpc.xo:276`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L276)

### code_of {#code_of}

```xo
pub fn code_of[E: GrpcStatus](e: E?) -> Code
```

grpc-go's status.Code: the code from_error gives.

[Source: `std/grpc.xo:288`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L288)

### convert {#convert}

```xo
pub fn convert[E: GrpcStatus](e: E?) -> Status
```

grpc-go's status.Convert: the status from_error gives.

[Source: `std/grpc.xo:293`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L293)

### from_deadline {#from_deadline}

```xo
pub fn from_deadline() -> Status
```

grpc-go's status.FromContextError for a deadline that passed: DeadlineExceeded with Go's context text.

[Source: `std/grpc.xo:298`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L298)

### from_canceled {#from_canceled}

```xo
pub fn from_canceled() -> Status
```

grpc-go's status.FromContextError for a canceled call: Canceled with Go's context text.

[Source: `std/grpc.xo:303`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L303)

### md_pairs {#md_pairs}

```xo
pub fn md_pairs(kv: List[Str]) -> Md ! Str
```

grpc-go's metadata.Pairs: kv is key, value, key, value...; an odd count is an error (grpc-go panics).

[Source: `std/grpc.xo:347`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L347)

### md_join {#md_join}

```xo
pub fn md_join(mds: List[Md]) -> Md
```

grpc-go's metadata.Join: every key's values, in the order of mds.

[Source: `std/grpc.xo:408`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L408)

### insecure_info {#insecure_info}

```xo
pub fn insecure_info() -> AuthInfo
```

The AuthInfo of a cleartext connection (grpc-go's insecure credentials).

[Source: `std/grpc.xo:494`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L494)

### tls_info {#tls_info}

```xo
pub fn tls_info(state: http.TlsState?) -> AuthInfo
```

The AuthInfo of a TLS connection (grpc-go's TLSInfo: PrivacyAndIntegrity).

[Source: `std/grpc.xo:499`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L499)

### spiffe_id_from_uris {#spiffe_id_from_uris}

```xo
pub fn spiffe_id_from_uris(uris: List[url.Url]) -> url.Url?
```

The SPIFFE ID among a certificate's URI SANs, or None. A spiffe URI (not opaque, no user name) is the ID when it
is at most 2048 bytes, has a trust domain (host, at most 255 bytes) and a path, and is the certificate's only
URI SAN; any other spiffe URI means no ID. Ported from grpc-go's internal/credentials SPIFFEIDFromCert
(spiffe.go, v1.85.0; Copyright 2020 gRPC authors, Apache License 2.0).

[Source: `std/grpc.xo:529`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L529)

### check_security_level {#check_security_level}

```xo
pub fn check_security_level(ai: AuthInfo?, level: SecurityLevel) -> () ! Str
```

Whether ai meets level (grpc-go's credentials.CheckSecurityLevel): Err "AuthInfo is nil" for None, Ok for an
InvalidSecurityLevel connection, else Err "requires SecurityLevel L; connection has M" when weaker.

[Source: `std/grpc.xo:593`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L593)

### server {#server}

```xo
pub fn server(clock: Clock[clock]) -> Server
```

A server with grpc-go's 4 MiB receive limit. `clock` times the deadlines clients send: a handler still running at
its `grpc-timeout` is cancelled and the call ends with `DeadlineExceeded`.

[Source: `std/grpc.xo:956`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L956)

### max_header_list_server {#max_header_list_server}

```xo
pub fn max_header_list_server(h: http.Server, n: Int) -> http.Server
```

h with a limit on the header list a request may carry (grpc-go's MaxHeaderListSize server option): std/http's
server header limit, as keepalive_server sets the server's HTTP/2 options.

[Source: `std/grpc.xo:1172`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1172)

### keepalive_server {#keepalive_server}

```xo
pub fn keepalive_server(h: http.Server, p: ServerKeepalive) -> http.Server
```

h with grpc-go's server keepalive (KeepaliveParams and KeepaliveEnforcementPolicy): its HTTP/2 settings'
`send_ping_timeout`, `ping_timeout`, `min_ping_interval` and `ping_without_stream`, which this replaces, and
`with_idle_timeout` for `max_connection_idle`.

[Source: `std/grpc.xo:1434`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1434)

### service_config_json {#service_config_json}

```xo
pub fn service_config_json(text: Str) -> ServiceConfig ! Str
```

grpc-go's service config JSON (parseServiceConfig, as WithDefaultServiceConfig and a resolver's config are
parsed), decoded with encoding/json's rules: keys matched by their case fold, unknown keys skipped, null leaving
a value or clearing a pointer, a key written twice decoded into the first's value, a wrong JSON type an error.
`methodConfig` (`name`, `timeout`, `retryPolicy`, `maxRequestMessageBytes`, `maxResponseMessageBytes`),
`retryThrottling`, `loadBalancingConfig` and `loadBalancingPolicy`, and `healthCheckConfig` are read. A method
config without a name is skipped; a retry policy needs maxAttempts above 1, both backoffs and the multiplier
above 0 and a retryable code; a name with a method needs its service, and a name may appear once; retryThrottling
(maxTokens in (0, 1000], tokenRatio above 0) is read only beside a methodConfig, as grpc-go's.

[Source: `std/grpc.xo:1847`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1847)

### client {#client}

```xo
pub fn client(c: http.Client, base: Str) -> Client
```

A client of `base`: an `http://host:port` URL (plain HTTP/2 with prior knowledge), an `https://host:port` one, or a
grpc-go target name (grpc.NewClient's): `dns:///host:port` (an authority, `dns://server/host:port`, is the DNS
server grpc-go asks; std/http's resolver is used), `passthrough:///host:port`, `unix:///abs/path` or `unix:path`
(a Unix domain socket, the authority localhost), or `host:port` with no scheme, which grpc-go reads as
`dns:///host:port`. A target name is called over plain HTTP/2; TLS takes an https URL.

[Source: `std/grpc.xo:2134`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2134)
