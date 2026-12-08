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
  - method [`Status.grpc_status`](#Status.grpc_status)
  - method [`Status.with_details`](#Status.with_details)
  - method [`Status.detail_list`](#Status.detail_list)
- type [`RpcStatus`](#RpcStatus)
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
  - method [`Client.with_outgoing_md`](#Client.with_outgoing_md)
  - method [`Client.append_outgoing_md`](#Client.append_outgoing_md)
  - method [`Client.outgoing_md`](#Client.outgoing_md)
  - method [`Client.with_max_header_list_size`](#Client.with_max_header_list_size)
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
- type [`ScRetry`](#ScRetry)
- type [`ScMc`](#ScMc)
- type [`LbState`](#LbState)
- type [`ClientCall`](#ClientCall)
  - method [`ClientCall.send`](#ClientCall.send)
  - method [`ClientCall.close_send`](#ClientCall.close_send)
  - method [`ClientCall.header`](#ClientCall.header)
  - method [`ClientCall.auth_info`](#ClientCall.auth_info)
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
- fn [`max_header_list_server`](#max_header_list_server)
- fn [`run_invoke`](#run_invoke)
- fn [`keepalive_server`](#keepalive_server)
- fn [`balancer_named`](#balancer_named)
- fn [`scj_fold`](#scj_fold)
- fn [`scj_parse_int`](#scj_parse_int)
- fn [`scj_duration`](#scj_duration)
- fn [`scj_dur`](#scj_dur)
- fn [`scj_fields`](#scj_fields)
- fn [`scj_float`](#scj_float)
- fn [`scj_int`](#scj_int)
- fn [`scj_bool`](#scj_bool)
- fn [`scj_str`](#scj_str)
- fn [`scj_code`](#scj_code)
- fn [`scj_list`](#scj_list)
- fn [`scj_name`](#scj_name)
- fn [`scj_retry`](#scj_retry)
- fn [`scj_mc`](#scj_mc)
- fn [`scj_throttle`](#scj_throttle)
- fn [`scj_health`](#scj_health)
- fn [`scj_lb`](#scj_lb)
- fn [`service_config_json`](#service_config_json)
- fn [`past_deadline`](#past_deadline)
- fn [`deadline_passed`](#deadline_passed)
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
- fn [`proto_zero__RpcStatus`](#proto_zero__RpcStatus)
- fn [`proto_sizes__RpcStatus`](#proto_sizes__RpcStatus)
- fn [`proto_size__RpcStatus`](#proto_size__RpcStatus)
- fn [`proto_csize__RpcStatus`](#proto_csize__RpcStatus)
- fn [`proto_write__RpcStatus`](#proto_write__RpcStatus)
- fn [`proto_cwrite__RpcStatus`](#proto_cwrite__RpcStatus)
- fn [`proto_kwrite__RpcStatus`](#proto_kwrite__RpcStatus)
- fn [`proto_marshal__RpcStatus`](#proto_marshal__RpcStatus)
- fn [`proto_unmarshal__RpcStatus`](#proto_unmarshal__RpcStatus)
- fn [`proto_desc__RpcStatus`](#proto_desc__RpcStatus)
- fn [`proto_descriptor__RpcStatus`](#proto_descriptor__RpcStatus)
- fn [`proto_message_name__RpcStatus`](#proto_message_name__RpcStatus)
- fn [`proto_unmarshal_with__RpcStatus`](#proto_unmarshal_with__RpcStatus)
- fn [`proto_merge_from__RpcStatus`](#proto_merge_from__RpcStatus)
- fn [`proto_merge__RpcStatus`](#proto_merge__RpcStatus)
- fn [`proto_mergedepth__RpcStatus`](#proto_mergedepth__RpcStatus)

## Constants

### CODE_NAMES {#CODE_NAMES}

```xo
const CODE_NAMES: List[Str] = ["OK", "CANCELLED", "UNKNOWN", "INVALID_ARGUMENT", "DEADLINE_EXCEEDED", "NOT_FOUND", "ALREADY_EXISTS", "PERMISSION_DENIED", "RESOURCE_EXHAUSTED", "FAILED_PRECONDITION", "ABORTED", "OUT_OF_RANGE", "UNIMPLEMENTED", "INTERNAL", "UNAVAILABLE", "DATA_LOSS", "UNAUTHENTICATED"]
```

[Source: `std/grpc.xo:1435`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1435)

### RESOLVE_EVERY {#RESOLVE_EVERY}

```xo
const RESOLVE_EVERY: Duration = 30s
```

grpc-go's min resolution interval: a resolver runs again after every address failed, at most this often.

[Source: `std/grpc.xo:2123`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2123)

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

[Source: `std/grpc.xo:17`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L17)

#### Code.number {#Code.number}

```xo
pub fn (c: Code) number() -> Int
```

The wire number of a code (OK is 0, UNAUTHENTICATED is 16).

[Source: `std/grpc.xo:38`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L38)

### FrameErr {#FrameErr}

```xo
pub open enum FrameErr {
  Truncated
  BadFlag(flag: Int)
  TooLarge(len: Int)
} derive Display
```

Why a frame was refused.

[Source: `std/grpc.xo:70`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L70)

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

[Source: `std/grpc.xo:228`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L228)

#### Status.display {#Status.display}

```xo
pub fn (s: Status) display() -> Str
```

Displays as `rpc error: code = NotFound desc = no such user` (grpc-go's text).

[Source: `std/grpc.xo:235`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L235)

#### Status.grpc_status {#Status.grpc_status}

```xo
pub fn (s: Status) grpc_status() -> Status?
```

A status carries itself.

[Source: `std/grpc.xo:269`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L269)

#### Status.with_details {#Status.with_details}

```xo
pub fn (s: Status) with_details(ds: List[protowkt.Any]) -> Status ! Str
```

The status with ds appended to its details (grpc-go's Status.WithDetails; decision 0802 item 2): an OK status
has no details, as grpc-go's error says.

[Source: `std/grpc.xo:308`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L308)

#### Status.detail_list {#Status.detail_list}

```xo
pub fn (s: Status) detail_list() -> List[protowkt.Any] ! Str
```

The status's details (grpc-go's Status.Details before it unpacks them): each a google.protobuf.Any, for
`Any.unpack` with the message's full name; an empty list when the peer sent none.

[Source: `std/grpc.xo:328`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L328)

### RpcStatus {#RpcStatus}

```xo
struct RpcStatus {
  code proto "1": Int = 0
  message proto "2": Str = ""
  details proto "3": List[protowkt.Any] = []
} derive Proto(name: "google.rpc.Status")
```

google.rpc.Status, the message a status's `details` holds (the `grpc-status-details-bin` payload). code is an
int32 on the wire; a code's number is never negative, so Int's varint is the same bytes.

[Source: `std/grpc.xo:241`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L241)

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

[Source: `std/grpc.xo:263`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L263)

### Md {#Md}

```xo
pub struct Md {
  pub m: Map[Str, List[Str]] = {}
} derive Eq
```

Call metadata with several values a key (grpc-go's metadata.MD; decision 0802 item 3): keys are lower case,
values keep their order. A call's metadata stays `Map[Str, Str]`; `to_map` and Client.with_outgoing_md join an
Md into it.

[Source: `std/grpc.xo:341`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L341)

#### Md.get {#Md.get}

```xo
pub fn (md: Md) get(k: Str) -> List[Str]
```

The values of key k, any case (MD.Get).

[Source: `std/grpc.xo:360`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L360)

#### Md.set {#Md.set}

```xo
pub fn (md: Md) set(k: Str, vs: List[Str]) -> Md
```

md with key k's values replaced by vs (MD.Set); an empty vs leaves md as it is, as grpc-go.

[Source: `std/grpc.xo:365`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L365)

#### Md.append {#Md.append}

```xo
pub fn (md: Md) append(k: Str, vs: List[Str]) -> Md
```

md with vs added after key k's values (MD.Append); an empty vs leaves md as it is.

[Source: `std/grpc.xo:375`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L375)

#### Md.delete {#Md.delete}

```xo
pub fn (md: Md) delete(k: Str) -> Md
```

md without key k (MD.Delete).

[Source: `std/grpc.xo:390`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L390)

#### Md.len {#Md.len}

```xo
pub fn (md: Md) len() -> Int
```

The number of keys (MD.Len).

[Source: `std/grpc.xo:397`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L397)

#### Md.copy {#Md.copy}

```xo
pub fn (md: Md) copy() -> Md
```

A copy (MD.Copy): an Md is a value, so this is md itself; kept for ports.

[Source: `std/grpc.xo:402`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L402)

#### Md.to_map {#Md.to_map}

```xo
pub fn (md: Md) to_map() -> Map[Str, Str]
```

The single-valued metadata a call sends: a key's values joined with ",", as an HTTP field list.

[Source: `std/grpc.xo:418`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L418)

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

[Source: `std/grpc.xo:427`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L427)

#### Call.done {#Call.done}

```xo
pub fn (c: Call) done() -> Chan[()]
```

A channel closed when the call's client is gone: it canceled the call (its stream reset), the connection
ended, or the call finished (grpc-go's `stream.Context().Done()`, decision 0718). Never closed for a call over
HTTP/1.1 or one built as a struct literal.

[Source: `std/grpc.xo:452`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L452)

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

[Source: `std/grpc.xo:455`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L455)

#### SecurityLevel.number {#SecurityLevel.number}

```xo
pub fn (l: SecurityLevel) number() -> Int
```

The level's number (0 to 3), its order.

[Source: `std/grpc.xo:464`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L464)

#### SecurityLevel.display {#SecurityLevel.display}

```xo
pub fn (l: SecurityLevel) display() -> Str
```

grpc-go's String: `NoSecurity`, `IntegrityOnly`, `PrivacyAndIntegrity`, `invalid SecurityLevel: 0`.

[Source: `std/grpc.xo:474`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L474)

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

[Source: `std/grpc.xo:485`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L485)

#### AuthInfo.validate_authority {#AuthInfo.validate_authority}

```xo
pub fn (a: AuthInfo) validate_authority(authority: Str) -> () ! Str
```

Whether the connection may carry a call whose `:authority` is authority (grpc-go's AuthorityValidator, TLSInfo's
and insecure's ValidateAuthority): over TLS one of the server's certificates must cover its host (x509's
VerifyHostname, the port left out), else Err "credentials: invalid authority \"A\": " and the certificates'
errors (`<nil>` for a "tls" AuthInfo without certificates); without TLS any authority is valid.

[Source: `std/grpc.xo:506`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L506)

### RequestInfo {#RequestInfo}

```xo
pub struct RequestInfo {
  pub method: Str
  pub audience: Str
  pub auth_info: AuthInfo
}
```

What per-RPC credentials see of a call (grpc-go's credentials.RequestInfo and GetRequestMetadata's uri).

[Source: `std/grpc.xo:559`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L559)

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

[Source: `std/grpc.xo:572`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L572)

### StreamNext {#StreamNext}

```xo
pub type StreamNext = fn(Call, Recv, Send) -> () ! Status
```

The rest of a stream interceptor's chain: the next interceptor or the method's handler (decision 0703). Like
`http.Next`, it has no effects in its type: they were counted where the interceptors and handlers were registered.

[Source: `std/grpc.xo:584`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L584)

### UnaryNext {#UnaryNext}

```xo
pub type UnaryNext = fn(Call, Bytes) -> Bytes ! Status
```

The rest of a unary interceptor's chain: the next unary interceptor or the method's handler.

[Source: `std/grpc.xo:587`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L587)

### Interceptors {#Interceptors}

```xo
pub struct Interceptors {
  pub stream: List[fn(Call, Recv, Send, StreamNext) -> () ! Status] = []
  pub unary: List[fn(Call, Bytes, UnaryNext) -> Bytes ! Status] = []
}
```

A server's interceptors, shared by every copy of the Server so that they reach methods registered before them.

[Source: `std/grpc.xo:590`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L590)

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

[Source: `std/grpc.xo:611`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L611)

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

[Source: `std/grpc.xo:622`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L622)

#### Recv.next {#Recv.next}

```xo
pub fn (r: Recv) next() -> Bytes? ! Status
```

The next message; None when the client has finished sending. A message above the receive limit is
`ResourceExhausted`, a cut stream or a bad frame `Internal`, a compressed message `Unimplemented`.

[Source: `std/grpc.xo:632`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L632)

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

[Source: `std/grpc.xo:654`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L654)

#### Send.traced_head {#Send.traced_head}

```xo
fn (s: Send) traced_head()
```

The head is going out now: OutHeader with the header metadata set.

[Source: `std/grpc.xo:677`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L677)

#### Send.note_header {#Send.note_header}

```xo
fn (s: Send) note_header(name: Str, value: Str)
```

[Source: `std/grpc.xo:685`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L685)

#### Send.compressing {#Send.compressing}

```xo
fn (s: Send) compressing() -> Bool
```

Whether this call's responses go gzip compressed: set_compressor's choice, else the request's encoding.

[Source: `std/grpc.xo:692`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L692)

#### Send.set_compressor {#Send.set_compressor}

```xo
pub fn (s: Send) set_compressor(name: Str) -> () ! Status
```

grpc-go's SetSendCompressor: the responses go compressed with name ("gzip", or "identity" for none) instead of
the request's encoding. Before the head goes out only; a name std/grpc has no compressor for, or one the
client did not list in grpc-accept-encoding (Call.accept_encodings), is refused with grpc-go's texts.

[Source: `std/grpc.xo:700`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L700)

#### Send.set_header {#Send.set_header}

```xo
pub fn (s: Send) set_header(name: Str, value: Str) -> () ! Status
```

Adds header metadata to the response head (grpc-go's grpc.SetHeader): sent with the first message, at
`send_header`, or with the status; Internal "transport: SendHeader called multiple times" once the head went out.
The name is made lower case; a `-bin` value is sent as given (encode it with `bin_encode`).

[Source: `std/grpc.xo:725`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L725)

#### Send.send_header {#Send.send_header}

```xo
pub fn (s: Send) send_header(md: Map[Str, Str] = {}) -> () ! Status
```

Sends the response head now with md added (grpc-go's grpc.SendHeader); a second call, or one after a message,
is Internal "transport: SendHeader called multiple times".

[Source: `std/grpc.xo:737`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L737)

#### Send.send {#Send.send}

```xo
pub fn (s: Send) send(msg: Bytes) -> () ! Status
```

Sends one message (a frame is flushed at once).

[Source: `std/grpc.xo:762`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L762)

#### Send.set_trailer {#Send.set_trailer}

```xo
pub fn (s: Send) set_trailer(name: Str, value: Str)
```

A trailer sent after the last message, next to `grpc-status` and `grpc-message`.

[Source: `std/grpc.xo:791`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L791)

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

[Source: `std/grpc.xo:799`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L799)

#### Server.with_stats_handler {#Server.with_stats_handler}

```xo
pub fn (s: Server) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx) -> Server uses (fx, clock)
```

The server giving f every stats event of its calls (grpc-go's StatsHandler server option, decision 0710):
Begin, InHeader, InPayload for each message received, OutHeader when the response head goes out, OutPayload for
each message sent, OutTrailer and End, for every method registered before or after it. The server's clock times
the events; several handlers run in the order added. f's effects are counted here.

[Source: `std/grpc.xo:837`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L837)

#### Server.intercept {#Server.intercept}

```xo
pub fn (var s: Server) intercept[fx: Effects](f: fn(Call, Recv, Send, StreamNext) -> () ! Status uses fx) uses fx
```

grpc-go's StreamInterceptor and ChainStreamInterceptor (decision 0703): f runs around every method's handler,
unary methods and `unknown`'s included, registered before or after it; it calls `next` to go on, with the call,
Recv and Send as they came or replaced, or returns without it. Several run in registration order, the first
outermost. f's effects are counted here, as `http.Router.wrap`'s.

[Source: `std/grpc.xo:852`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L852)

#### Server.intercept_unary {#Server.intercept_unary}

```xo
pub fn (var s: Server) intercept_unary[fx: Effects](f: fn(Call, Bytes, UnaryNext) -> Bytes ! Status uses fx) uses fx
```

grpc-go's UnaryInterceptor and ChainUnaryInterceptor: f runs around every unary method's handler with its request
message, inside the stream interceptors (grpc-go runs one kind or the other for a method; here a stream
interceptor sees unary calls too). Several run in registration order, the first outermost.

[Source: `std/grpc.xo:862`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L862)

#### Server.services {#Server.services}

```xo
pub fn (s: Server) services() -> List[ServiceInfo]
```

grpc-go's Server.GetServiceInfo: every service with a registered method, by name.

[Source: `std/grpc.xo:885`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L885)

#### Server.with_max_recv {#Server.with_max_recv}

```xo
pub fn (s: Server) with_max_recv(n: Int) -> Server
```

The server with another receive limit in bytes.

[Source: `std/grpc.xo:915`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L915)

#### Server.with_max_send {#Server.with_max_send}

```xo
pub fn (s: Server) with_max_send(n: Int) -> Server
```

The server with a send limit in bytes: a larger message is `ResourceExhausted` from `Send.send` (grpc-go's
MaxSendMsgSize, "grpc: trying to send message larger than max"). Set it before registering methods.

[Source: `std/grpc.xo:921`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L921)

#### Server.unary {#Server.unary}

```xo
pub fn (var s: Server) unary[fx: Effects](method: Str, f: fn(Call, Bytes) -> Bytes ! Status uses fx) uses (fx, clock)
```

Registers a unary method (`/package.Service/Method`).

[Source: `std/grpc.xo:926`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L926)

#### Server.stream {#Server.stream}

```xo
pub fn (var s: Server) stream[fx: Effects](method: Str, f: fn(Call, Recv, Send) -> () ! Status uses fx, client_stream: Bool = true, server_stream: Bool = true) uses (fx, clock)
```

Registers a method of any kind: a handler reads the request messages from `Recv` and writes the responses to
`Send`; returning Ok ends the call with OK, an error with its status. client_stream and server_stream are the
method's kind as `services` lists it (grpc-go's StreamDesc), a bidirectional stream by default.

[Source: `std/grpc.xo:944`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L944)

#### Server.unknown {#Server.unknown}

```xo
pub fn (var s: Server) unknown[fx: Effects](f: fn(Call, Recv, Send) -> () ! Status uses fx) uses (fx, clock)
```

grpc-go's UnknownServiceHandler: f serves every call to a method no service registered (an unknown service, or
an unknown method of a known one), as a stream method; `Call.method` is the method the client asked for. Without
it such a call is `Unimplemented`.

[Source: `std/grpc.xo:965`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L965)

#### Server.router {#Server.router}

```xo
pub fn (s: Server) router() -> http.Router
```

The routes to give `http.server`, with `http.Protocol.UnencryptedHttp2` (or TLS and ALPN h2) in its protocols.

[Source: `std/grpc.xo:989`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L989)

### ServerStats {#ServerStats}

```xo
struct ServerStats {
  hs: List[fn(Stats) -> ()] = []
  now: List[fn() -> Time] = []
  seq: Int = 0
}
```

[Source: `std/grpc.xo:816`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L816)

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

[Source: `std/grpc.xo:871`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L871)

### ServiceInfo {#ServiceInfo}

```xo
pub struct ServiceInfo {
  pub name: Str
  pub methods: List[MethodInfo]
}
```

A registered service as grpc-go's ServiceInfo: its full name (`package.Service`) and its methods in
registration order.

[Source: `std/grpc.xo:879`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L879)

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

[Source: `std/grpc.xo:1015`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1015)

#### Client.with_default_metadata {#Client.with_default_metadata}

```xo
pub fn (c: Client) with_default_metadata(md: Map[Str, Str]) -> Client
```

The client sending md with every call (grpc-go's WithDefaultCallOptions with metadata): a call's own metadata
adds to it, and its value wins for a name in both.

[Source: `std/grpc.xo:1077`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1077)

#### Client.with_outgoing_md {#Client.with_outgoing_md}

```xo
pub fn (c: Client) with_outgoing_md(md: Md) -> Client
```

The client giving every call without a timeout of its own this one (WithDefaultCallOptions for a deadline).
The client with md as the metadata every call sends (grpc-go's NewOutgoingContext), replacing earlier outgoing
metadata; a call's own metadata wins for a key it sets.

[Source: `std/grpc.xo:1084`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1084)

#### Client.append_outgoing_md {#Client.append_outgoing_md}

```xo
pub fn (c: Client) append_outgoing_md(kv: List[Str]) -> Client ! Str
```

The client with kv (key, value, ...) appended to its outgoing metadata (grpc-go's AppendToOutgoingContext).

[Source: `std/grpc.xo:1089`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1089)

#### Client.outgoing_md {#Client.outgoing_md}

```xo
pub fn (c: Client) outgoing_md() -> Md
```

The client's outgoing metadata (grpc-go's FromOutgoingContext).

[Source: `std/grpc.xo:1094`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1094)

#### Client.with_max_header_list_size {#Client.with_max_header_list_size}

```xo
pub fn (c: Client) with_max_header_list_size(n: Int) -> Client
```

The client with a limit on the header list a response may carry (grpc-go's WithMaxHeaderListSize; decision 0802
item 8): std/http's response header limit.

[Source: `std/grpc.xo:1100`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1100)

#### Client.with_default_timeout {#Client.with_default_timeout}

```xo
pub fn (c: Client) with_default_timeout(d: Duration) -> Client
```

[Source: `std/grpc.xo:1110`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1110)

#### Client.with_on_finish {#Client.with_on_finish}

```xo
pub fn (c: Client) with_on_finish[fx: Effects](f: fn(Str, Status?) -> () uses fx) -> Client uses fx
```

The client running f when each call ends (grpc-go's OnFinish), with the method and the call's status: None for
OK. A streaming call ends when `call`'s function returns. f's effects are counted here.

[Source: `std/grpc.xo:1116`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1116)

#### Client.with_stats_handler {#Client.with_stats_handler}

```xo
pub fn (c: Client) with_stats_handler[fx: Effects](f: fn(Stats) -> () uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client giving f every stats event of its calls (grpc-go's WithStatsHandler, decision 0710): Begin, OutHeader,
OutPayload for each message sent, InHeader, InPayload for each message received, InTrailer and End, a retried
call's attempts each from Begin to End. clock times the events; several handlers run in the order added. f's
effects are counted here.

[Source: `std/grpc.xo:1127`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1127)

#### Client.tracer {#Client.tracer}

```xo
fn (c: Client) tracer() -> Tracer
```

A call's tracer for the client's stats handlers; one that does nothing when there are none.

[Source: `std/grpc.xo:1136`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1136)

#### Client.opts {#Client.opts}

```xo
fn (c: Client) opts(metadata: Map[Str, Str], timeout: Duration?) -> CallOpts
```

A call's metadata and timeout after the client's defaults.

[Source: `std/grpc.xo:1148`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1148)

#### Client.finished {#Client.finished}

```xo
fn (c: Client) finished[T](method: Str, r: Result[T, Status])
```

Runs the on_finish functions for a call that ended with r.

[Source: `std/grpc.xo:1160`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1160)

#### Client.with_unary_interceptor {#Client.with_unary_interceptor}

```xo
pub fn (c: Client) with_unary_interceptor[fx: Effects](f: fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status uses fx) -> Client uses fx
```

The client with f around each `unary` call (grpc-go's WithUnaryInterceptor and WithChainUnaryInterceptor): f
gets the method, the request and the options, and calls `invoker` to send it (as it came or changed) or returns
without it. Several run in the order added, the first outermost. f's effects are counted here.

[Source: `std/grpc.xo:1281`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1281)

#### Client.with_stream_interceptor {#Client.with_stream_interceptor}

```xo
pub fn (c: Client) with_stream_interceptor[fx: Effects](f: fn(Str, CallOpts) -> CallOpts ! Status uses fx) -> Client uses fx
```

The client with f before each streaming `call` opens (grpc-go's WithStreamInterceptor, in part): f gets the
method and the options and returns the options to open with, or an error that ends the call before it starts.
Several run in the order added. Unlike grpc-go's, f does not wrap the call's send and recv.

[Source: `std/grpc.xo:1291`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1291)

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

[Source: `std/grpc.xo:1304`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1304)

#### Client.with_keepalive {#Client.with_keepalive}

```xo
pub fn (c: Client) with_keepalive(p: ClientKeepalive) -> Client
```

The client with keepalive pings (grpc-go's WithKeepaliveParams): `send_ping_timeout` and `ping_timeout` of its
http.Client's HTTP/2 settings, which this replaces.

[Source: `std/grpc.xo:1332`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1332)

#### Client.with_idle_keepalive {#Client.with_idle_keepalive}

```xo
pub fn (c: Client) with_idle_keepalive(tasks: task.Group, clock: Clock) -> Client uses clock
```

The client's keepalive pings go out with no call open too (grpc-go's keepalive.ClientParameters
PermitWithoutStream true): a task in `tasks` pings each idle connection after its `time` of silence and closes
one whose ack misses `timeout`, so a call does not pick a dead connection (std/http's Client.with_idle_pings).
A server whose policy does not permit pings without a call (grpc-go's default) ends such a connection with
GOAWAY too_many_pings after its third ping, as grpc-go's.

[Source: `std/grpc.xo:1342`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1342)

#### Client.with_service_config {#Client.with_service_config}

```xo
pub fn (c: Client) with_service_config(cfg: ServiceConfig, clock: Clock, rand: Rand) -> Client uses (clock, rand)
```

The client with a service config (grpc-go's WithDefaultServiceConfig, decision 0705): per-method timeouts, message
limits and retries. clock times the backoff and rand draws its jitter; their effects are counted here.

[Source: `std/grpc.xo:1874`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1874)

#### Client.with_disable_retry {#Client.with_disable_retry}

```xo
pub fn (c: Client) with_disable_retry() -> Client
```

The client without retries (grpc-go's WithDisableRetry); timeouts and limits of its service config still apply.

[Source: `std/grpc.xo:1885`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1885)

#### Client.with_max_call_attempts {#Client.with_max_call_attempts}

```xo
pub fn (c: Client) with_max_call_attempts(n: Int) -> Client
```

The most attempts a retry policy may ask (grpc-go's WithMaxCallAttempts; 5 by default, below 2 is 5).

[Source: `std/grpc.xo:1890`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1890)

#### Client.with_max_retry_buffer {#Client.with_max_retry_buffer}

```xo
pub fn (c: Client) with_max_retry_buffer(n: Int) -> Client
```

The largest request a call keeps to send again (grpc-go's MaxRetryRPCBufferSize; 256 KiB): a larger one is
not retried.

[Source: `std/grpc.xo:1896`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1896)

#### Client.method_config {#Client.method_config}

```xo
pub fn (c: Client) method_config(method: Str) -> MethodConfig?
```

grpc-go's ClientConn.GetMethodConfig: the config of method (`/service/method`): its own entry, else its service's,
else the default one (both names empty).

[Source: `std/grpc.xo:1902`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1902)

#### Client.backoff {#Client.backoff}

```xo
fn (c: Client) backoff(p: RetryPolicy, n: Int) -> Duration
```

The wait before retry n since the last pushback (grpc-go's withRetry): a uniform draw below
initial_backoff x multiplier^n, capped at max_backoff.

[Source: `std/grpc.xo:1924`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1924)

#### Client.throttle_fail {#Client.throttle_fail}

```xo
fn (c: Client) throttle_fail(t: RetryThrottling?) -> Bool
```

A retry throttle step: a failed attempt takes a token and says whether retries may go on; None without
throttling.

[Source: `std/grpc.xo:1936`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1936)

#### Client.throttle_ok {#Client.throttle_ok}

```xo
fn (c: Client) throttle_ok(t: RetryThrottling?)
```

[Source: `std/grpc.xo:1946`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1946)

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

[Source: `std/grpc.xo:2031`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2031)

#### Client.with_balancer {#Client.with_balancer}

```xo
pub fn (c: Client) with_balancer(b: Balancer) -> Client
```

The client spreading its calls with b (grpc-go's loadBalancingConfig through WithDefaultServiceConfig; a service
config's balancer wins). Only a client with several addresses (with_addrs, with_dns, with_resolver) balances.

[Source: `std/grpc.xo:2127`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2127)

#### Client.with_addrs {#Client.with_addrs}

```xo
pub fn (c: Client) with_addrs(addrs: List[Str]) -> Client
```

The client calling addrs, each "host:port" or "unix:PATH" (grpc-go's manual resolver): the target stays the
:authority and the TLS server name. An empty list fails each call Unavailable.

[Source: `std/grpc.xo:2133`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2133)

#### Client.with_dns {#Client.with_dns}

```xo
pub fn (c: Client) with_dns(n: Net, clock: Clock) -> Client uses (net.dial, clock)
```

The client resolving its target's host with n.lookup_host (grpc-go's dns resolver; port 443 when the target
has none) on its first call, and again after every address failed, at most every 30 s (clock's time).

[Source: `std/grpc.xo:2139`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2139)

#### Client.with_resolver {#Client.with_resolver}

```xo
pub fn (c: Client) with_resolver[fx: Effects](f: fn() -> List[Str] ! Status uses fx, clock: Clock) -> Client uses (fx, clock)
```

The client asking f for its addresses (grpc-go's resolver.Builder and WithResolvers), when with_dns would
resolve: on its first call, and after every address failed at most every 30 s. f's error fails the call.

[Source: `std/grpc.xo:2152`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2152)

#### Client.with_lb_resolver {#Client.with_lb_resolver}

```xo
fn (c: Client) with_lb_resolver(f: fn() -> List[Str] ! Status, clock: Clock) -> Client uses clock
```

[Source: `std/grpc.xo:2157`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2157)

#### Client.target {#Client.target}

```xo
pub fn (c: Client) target() -> Str
```

grpc-go's ClientConn.Target: the target as given to `client` (an empty one included).

[Source: `std/grpc.xo:2187`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2187)

#### Client.canonical_target {#Client.canonical_target}

```xo
pub fn (c: Client) canonical_target() -> Str
```

grpc-go's ClientConn.CanonicalTarget (resolver.Target.String): a target of a scheme grpc-go registers (`dns`,
`passthrough`, `unix`, `unix-abstract`) as `scheme://authority/endpoint`, its query and fragment dropped
(`dns:host:1` is `dns:///host:1`); any other target, an unregistered scheme's included (`a:b`), under grpc-go's
default `dns:///`. An http or https URL, which only std/grpc takes, is as given.

[Source: `std/grpc.xo:2193`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2193)

#### Client.with_gzip {#Client.with_gzip}

```xo
pub fn (c: Client) with_gzip() -> Client
```

The client sending its messages gzip compressed (`grpc-encoding: gzip`); responses are read compressed or not.

[Source: `std/grpc.xo:2301`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2301)

#### Client.with_max_recv {#Client.with_max_recv}

```xo
pub fn (c: Client) with_max_recv(n: Int) -> Client
```

The client with a receive limit in bytes: a larger response message is `ResourceExhausted` (grpc-go's
MaxCallRecvMsgSize).

[Source: `std/grpc.xo:2307`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2307)

#### Client.with_max_send {#Client.with_max_send}

```xo
pub fn (c: Client) with_max_send(n: Int) -> Client
```

The client with a send limit in bytes: a larger request message is `ResourceExhausted` and is not sent
(grpc-go's MaxCallSendMsgSize).

[Source: `std/grpc.xo:2313`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2313)

#### Client.with_per_rpc_creds {#Client.with_per_rpc_creds}

```xo
pub fn (c: Client) with_per_rpc_creds(cr: PerRpcCreds) -> Client
```

Every call carries cr's metadata (grpc-go's WithPerRPCCredentials; several add up, later names win). With
`require_tls` over `http://`, each call fails with Unauthenticated (grpc-go refuses the dial).

[Source: `std/grpc.xo:2319`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2319)

#### Client.with_authority {#Client.with_authority}

```xo
pub fn (c: Client) with_authority(a: Str) -> Client
```

Every call's `:authority` is a (grpc-go's WithAuthority, in place of the base URL's host), and over https a is the
server name the handshake checks the certificate against (unless the http.Client has its own,
`with_server_name`); per-RPC credentials see it in their audience.

[Source: `std/grpc.xo:2328`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2328)

#### Client.with_call_authority {#Client.with_call_authority}

```xo
pub fn (c: Client) with_call_authority(a: Str) -> Client
```

The calls of the returned client carry `:authority` a (grpc-go's CallAuthority, the AuthorityOverrideCallOption),
over the client's own. Over https a must be valid for the server's certificate (`AuthInfo.validate_authority`),
checked on the connection before any request byte is sent; else the call fails Unavailable "failed to validate
authority" and the server never sees it. Over http:// any authority goes.

[Source: `std/grpc.xo:2340`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2340)

#### Client.with_call_creds {#Client.with_call_creds}

```xo
pub fn (c: Client) with_call_creds(cr: PerRpcCreds) -> Client
```

The calls of the returned client carry cr's metadata (grpc-go's PerRPCCredsCallOption, the grpc.PerRPCCredentials
call option), after the client's own credentials. With `require_tls` over `http://` a call is Unauthenticated.

[Source: `std/grpc.xo:2571`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2571)

#### Client.unary {#Client.unary}

```xo
pub fn (c: Client) unary(method: Str, req: Bytes, metadata: Map[Str, Str] = {}, timeout: Duration? = None) -> Bytes ! Status uses net.dial
```

One unary call: the request message, the response message, or the call's status. `timeout` is sent as
`grpc-timeout` and bounds the call (DeadlineExceeded).

[Source: `std/grpc.xo:2630`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2630)

#### Client.unary_call {#Client.unary_call}

```xo
fn (c: Client) unary_call(method: Str, req: Bytes, metadata: Map[Str, Str], timeout0: Duration?) -> Bytes ! Status uses net.dial
```

One unary call, after the interceptors: its method config's timeout and limits, and its retries (decision 0705).

[Source: `std/grpc.xo:2644`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2644)

#### Client.unary_attempt {#Client.unary_attempt}

```xo
fn (c: Client) unary_attempt(method: Str, req: Bytes, metadata0: Map[Str, Str], timeout: Duration?) -> (Result[Bytes, Status], Bool, Str?) uses net.dial
```

One attempt of a unary call: its outcome, whether a response head came (the call is then committed, grpc-go's
rule, and not retried), and the server's grpc-retry-pushback-ms.

[Source: `std/grpc.xo:2714`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2714)

#### Client.unary_attempt_traced {#Client.unary_attempt_traced}

```xo
fn (c: Client) unary_attempt_traced(t: Tracer, method: Str, req: Bytes, metadata0: Map[Str, Str], timeout: Duration?) -> (Result[Bytes, Status], Bool, Str?) uses net.dial
```

[Source: `std/grpc.xo:2727`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2727)

#### Client.call {#Client.call}

```xo
pub fn (c: Client) call[R, fx: Effects](method: Str, metadata: Map[Str, Str], timeout: Duration?, f: fn(ClientCall) -> R ! Status uses fx) -> R ! Status uses (fx, net.dial)
```

Runs `f` on a streaming call: `f` sends with `send`, ends the request with `close_send` and reads with `recv`.
The call's status is the result of `recv` after the last message (an error when it is not OK).

[Source: `std/grpc.xo:2829`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2829)

#### Client.call_opened {#Client.call_opened}

```xo
fn (c: Client) call_opened[R, fx: Effects](method: Str, metadata0: Map[Str, Str], timeout: Duration?, f: fn(ClientCall) -> R ! Status uses fx) -> R ! Status uses (fx, net.dial)
```

One streaming call, after the interceptors.

[Source: `std/grpc.xo:2846`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2846)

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

[Source: `std/grpc.xo:1174`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1174)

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

[Source: `std/grpc.xo:1186`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1186)

#### Tracer.on {#Tracer.on}

```xo
fn (t: Tracer) on() -> Bool
```

[Source: `std/grpc.xo:1195`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1195)

#### Tracer.emit {#Tracer.emit}

```xo
fn (t: Tracer) emit(e: Stats)
```

[Source: `std/grpc.xo:1199`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1199)

#### Tracer.time {#Tracer.time}

```xo
fn (t: Tracer) time() -> Time
```

[Source: `std/grpc.xo:1205`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1205)

#### Tracer.begin {#Tracer.begin}

```xo
fn (t: Tracer) begin(method: Str, client_stream: Bool, server_stream: Bool) -> Time?
```

Begin; the time it gave, for End (None when off).

[Source: `std/grpc.xo:1211`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1211)

#### Tracer.out_header {#Tracer.out_header}

```xo
fn (t: Tracer) out_header(method: Str, md: Map[Str, Str], compression: Str, remote: Str)
```

[Source: `std/grpc.xo:1220`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1220)

#### Tracer.in_header {#Tracer.in_header}

```xo
fn (t: Tracer) in_header(method: Str, md: Map[Str, Str], compression: Str, remote: Str)
```

[Source: `std/grpc.xo:1226`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1226)

#### Tracer.out_payload {#Tracer.out_payload}

```xo
fn (t: Tracer) out_payload(len: Int, framed: Int)
```

OutPayload for a message of len bytes sent as a frame of framed bytes.

[Source: `std/grpc.xo:1233`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1233)

#### Tracer.in_payload {#Tracer.in_payload}

```xo
fn (t: Tracer) in_payload(len: Int, wire: Int)
```

InPayload for a message of len bytes that came as wire bytes after its prefix.

[Source: `std/grpc.xo:1240`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1240)

#### Tracer.in_trailer {#Tracer.in_trailer}

```xo
fn (t: Tracer) in_trailer(md: Map[Str, Str])
```

[Source: `std/grpc.xo:1246`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1246)

#### Tracer.out_trailer {#Tracer.out_trailer}

```xo
fn (t: Tracer) out_trailer(md: Map[Str, Str])
```

[Source: `std/grpc.xo:1253`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1253)

#### Tracer.end {#Tracer.end}

```xo
fn (t: Tracer) end(begin: Time?, st: Status?)
```

End, for a call that began at begin.

[Source: `std/grpc.xo:1261`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1261)

### CallOpts {#CallOpts}

```xo
pub struct CallOpts {
  pub metadata: Map[Str, Str] = {}
  pub timeout: Duration? = None
}
```

A call's options as a client interceptor sees them: the request metadata and the timeout.

[Source: `std/grpc.xo:1269`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1269)

### Invoker {#Invoker}

```xo
pub type Invoker = fn(Str, Bytes, CallOpts) -> Bytes ! Status
```

The rest of a client unary interceptor's chain (grpc-go's UnaryInvoker): the next interceptor or the call itself,
with the method, request and options to send. No effects in its type (decision 0703).

[Source: `std/grpc.xo:1276`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1276)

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

[Source: `std/grpc.xo:1325`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1325)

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

[Source: `std/grpc.xo:1353`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1353)

### MethodName {#MethodName}

```xo
pub struct MethodName {
  pub service: Str = ""
  pub method: Str = ""
} derive Eq
```

A method name in a service config (grpc-go's name entry): `service` and `method` both, the service's every method
with an empty method, or every method with both empty.

[Source: `std/grpc.xo:1376`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1376)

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

[Source: `std/grpc.xo:1382`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1382)

### RetryThrottling {#RetryThrottling}

```xo
pub struct RetryThrottling {
  pub max_tokens: Float
  pub token_ratio: Float
} derive Eq
```

grpc-go's retryThrottling: a retry is allowed while the tokens are above half of max_tokens; a failed attempt
takes one, a successful call adds token_ratio.

[Source: `std/grpc.xo:1392`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1392)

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

[Source: `std/grpc.xo:1398`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1398)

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

[Source: `std/grpc.xo:1407`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1407)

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

[Source: `std/grpc.xo:1421`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1421)

### ScRetry {#ScRetry}

```xo
struct ScRetry {
  att: Int = 0
  ib: Duration = 0s
  mb: Duration = 0s
  mult: Float = 0.0
  codes: List[Code] = []
}
```

grpc-go's jsonRetryPolicy as decoded, before its checks.

[Source: `std/grpc.xo:1642`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1642)

### ScMc {#ScMc}

```xo
struct ScMc {
  names: List[MethodName]? = None
  timeout: Duration? = None
  req: Int? = None
  resp: Int? = None
  retry: ScRetry? = None
}
```

grpc-go's jsonMC as decoded: each field a pointer (None, not given or null).

[Source: `std/grpc.xo:1666`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1666)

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

[Source: `std/grpc.xo:1993`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1993)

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

[Source: `std/grpc.xo:2798`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2798)

#### ClientCall.send {#ClientCall.send}

```xo
pub fn (c: ClientCall) send(msg0: Bytes) -> () ! Status
```

Sends one message.

[Source: `std/grpc.xo:2907`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2907)

#### ClientCall.close_send {#ClientCall.close_send}

```xo
pub fn (c: ClientCall) close_send()
```

Ends the request stream.

[Source: `std/grpc.xo:2926`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2926)

#### ClientCall.header {#ClientCall.header}

```xo
pub fn (c: ClientCall) header() -> Map[Str, Str] ! Status
```

The response's header metadata, waiting for the head: grpc-go's `grpc.Header` call option and
`ClientStream.Header`. Empty for a trailers only response (its metadata is the trailer's).

[Source: `std/grpc.xo:2982`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2982)

#### ClientCall.auth_info {#ClientCall.auth_info}

```xo
pub fn (c: ClientCall) auth_info() -> AuthInfo ! Status
```

The connection's security as the client sees it, waiting for the head (grpc-go's AuthInfo from the transport
credentials' ClientHandshake, the client side of `grpc.Peer`; decision 0802 item 7): "tls" with the
connection's TLS state (the server's certificates in its peer_certificates) over TLS, else insecure. A call
that failed to open has none: its status is the error.

[Source: `std/grpc.xo:3001`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3001)

#### ClientCall.peer {#ClientCall.peer}

```xo
pub fn (c: ClientCall) peer() -> Str ! Status
```

The server address the call went to, waiting for the head (grpc-go's `grpc.Peer` call option, its Addr): with
addresses (with_addrs, with_dns, with_resolver) the one the balancer picked and connected to, "host:port" or
"unix:PATH"; else the base URL's host:port (443 or 80 when it names no port), or "unix:PATH" for a unix
target. As grpc-go's, a call that failed to open has none: its status is the error.

[Source: `std/grpc.xo:3027`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3027)

#### ClientCall.trailer {#ClientCall.trailer}

```xo
pub fn (c: ClientCall) trailer() -> Map[Str, Str]
```

The response's trailer metadata (grpc-go's `grpc.Trailer` call option and `ClientStream.Trailer`): complete once
`recv` returned None or the call's status; empty before.

[Source: `std/grpc.xo:3044`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3044)

#### ClientCall.recv {#ClientCall.recv}

```xo
pub fn (c: ClientCall) recv() -> Bytes? ! Status uses net.dial
```

[Source: `std/grpc.xo:3048`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3048)

#### ClientCall.recv_raw {#ClientCall.recv_raw}

```xo
fn (c: ClientCall) recv_raw() -> Bytes? ! Status uses net.dial
```

recv before the message interceptors.

[Source: `std/grpc.xo:3067`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3067)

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

[Source: `std/grpc.xo:2815`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2815)

## Functions

### code_from {#code_from}

```xo
pub fn code_from(n: Int) -> Code?
```

The code of a `grpc-status` number; None above 16.

[Source: `std/grpc.xo:61`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L61)

### frame {#frame}

```xo
pub fn frame(payload: Bytes, compressed: Bool = false) -> Bytes
```

One message frame: a flag byte (1 for a compressed payload), a 4 byte big endian length, the payload.

[Source: `std/grpc.xo:77`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L77)

### unframe {#unframe}

```xo
pub fn unframe(data: Bytes, at: Int, max_len: Int = 4194304) -> (Bool, Bytes, Int) ! FrameErr
```

Reads the frame at `at`: (compressed, payload, next offset). A length above `max_len` is `TooLarge` (grpc-go's
default receive limit is 4 MiB).

[Source: `std/grpc.xo:90`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L90)

### encode_timeout {#encode_timeout}

```xo
pub fn encode_timeout(ns: Int) -> Str
```

The `grpc-timeout` header value for a duration in nanoseconds: at most 8 digits and the largest unit that keeps
it (`n`, `u`, `m`, `S`, `M`, `H`), as grpc-go's encodeTimeout.

[Source: `std/grpc.xo:112`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L112)

### decode_timeout {#decode_timeout}

```xo
pub fn decode_timeout(s: Str) -> Int?
```

The nanoseconds of a `grpc-timeout` value; None for a value that is not 1 to 8 digits and one unit letter.

[Source: `std/grpc.xo:129`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L129)

### encode_message {#encode_message}

```xo
pub fn encode_message(s: Str) -> Str
```

`grpc-message` encoding: bytes outside 0x20 to 0x7e and `%` are written as `%XX` (upper case hex).

[Source: `std/grpc.xo:162`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L162)

### encode_message_bytes {#encode_message_bytes}

```xo
pub fn encode_message_bytes(b: Bytes) -> Str
```

`encode_message` of arbitrary bytes (a status message from another language need not be UTF-8).

[Source: `std/grpc.xo:167`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L167)

### decode_message {#decode_message}

```xo
pub fn decode_message(s: Str) -> Str
```

The inverse; a malformed escape is kept as written (grpc-go), and bytes that are not UTF-8 become U+FFFD.

[Source: `std/grpc.xo:186`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L186)

### decode_message_bytes {#decode_message_bytes}

```xo
pub fn decode_message_bytes(s: Str) -> Bytes
```

The inverse as raw bytes, exactly what grpc-go's client reports.

[Source: `std/grpc.xo:191`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L191)

### bin_encode {#bin_encode}

```xo
pub fn bin_encode(data: Bytes) -> Str
```

A binary metadata value as grpc-go sends it: unpadded standard base64, for a name that ends in `-bin`.

[Source: `std/grpc.xo:212`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L212)

### bin_decode {#bin_decode}

```xo
pub fn bin_decode(value: Str) -> Bytes?
```

The bytes of a `-bin` metadata value, padded or not (grpc-go accepts both); None when it is not base64.

[Source: `std/grpc.xo:215`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L215)

### status {#status}

```xo
pub fn status(code: Code, message: Str) -> Status
```

The status of code and message, with no details (grpc-go's status.New; decision 0802 item 1).

[Source: `std/grpc.xo:248`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L248)

### status_err {#status_err}

```xo
pub fn status_err(code: Code, message: Str) -> () ! Status
```

The status as a call's error (grpc-go's status.Error): Ok(()) for Code.Ok, where grpc-go returns a nil error.

[Source: `std/grpc.xo:253`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L253)

### from_error {#from_error}

```xo
pub fn from_error[E: GrpcStatus](e: E?) -> (Status, Bool)
```

grpc-go's status.FromError: no error is an OK status and true; an error with a status gives it and true; one
whose grpc_status is None gives Unknown with the error's text and false.

[Source: `std/grpc.xo:275`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L275)

### code_of {#code_of}

```xo
pub fn code_of[E: GrpcStatus](e: E?) -> Code
```

grpc-go's status.Code: the code from_error gives.

[Source: `std/grpc.xo:287`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L287)

### convert {#convert}

```xo
pub fn convert[E: GrpcStatus](e: E?) -> Status
```

grpc-go's status.Convert: the status from_error gives.

[Source: `std/grpc.xo:292`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L292)

### from_deadline {#from_deadline}

```xo
pub fn from_deadline() -> Status
```

grpc-go's status.FromContextError for a deadline that passed: DeadlineExceeded with Go's context text.

[Source: `std/grpc.xo:297`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L297)

### from_canceled {#from_canceled}

```xo
pub fn from_canceled() -> Status
```

grpc-go's status.FromContextError for a canceled call: Canceled with Go's context text.

[Source: `std/grpc.xo:302`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L302)

### md_pairs {#md_pairs}

```xo
pub fn md_pairs(kv: List[Str]) -> Md ! Str
```

grpc-go's metadata.Pairs: kv is key, value, key, value...; an odd count is an error (grpc-go panics).

[Source: `std/grpc.xo:346`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L346)

### md_join {#md_join}

```xo
pub fn md_join(mds: List[Md]) -> Md
```

grpc-go's metadata.Join: every key's values, in the order of mds.

[Source: `std/grpc.xo:407`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L407)

### insecure_info {#insecure_info}

```xo
pub fn insecure_info() -> AuthInfo
```

The AuthInfo of a cleartext connection (grpc-go's insecure credentials).

[Source: `std/grpc.xo:493`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L493)

### tls_info {#tls_info}

```xo
pub fn tls_info(state: http.TlsState?) -> AuthInfo
```

The AuthInfo of a TLS connection (grpc-go's TLSInfo: PrivacyAndIntegrity).

[Source: `std/grpc.xo:498`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L498)

### validate_certs {#validate_certs}

```xo
fn validate_certs(certs: List[x509.Certificate], authority: Str) -> () ! Str
```

[Source: `std/grpc.xo:516`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L516)

### authority_host {#authority_host}

```xo
fn authority_host(authority: Str) -> Str
```

authority's host: net.SplitHostPort's, the whole authority when it has no port (or is not host:port).

[Source: `std/grpc.xo:530`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L530)

### check_security_level {#check_security_level}

```xo
pub fn check_security_level(ai: AuthInfo?, level: SecurityLevel) -> () ! Str
```

Whether ai meets level (grpc-go's credentials.CheckSecurityLevel): Err "AuthInfo is nil" for None, Ok for an
InvalidSecurityLevel connection, else Err "requires SecurityLevel L; connection has M" when weaker.

[Source: `std/grpc.xo:547`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L547)

### pure1 {#pure1}

```xo
fn pure1[A, R, fx: Effects](f: fn(A) -> R uses fx) -> (fn(A) -> R) uses fx
```

f with its effects counted at this call, as a function whose type has none: interceptors and handlers are stored
that way (decision 0703, as http's middleware). std/native/grpc_native.xo on the native backends, std/rt/grpc.go on
the Go backend.

[Source: `std/grpc.xo:580`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L580)

### run_stream {#run_stream}

```xo
fn run_stream(ics: List[fn(Call, Recv, Send, StreamNext) -> () ! Status], i: Int, call: Call, recv: Recv, send: Send, h: StreamNext) -> () ! Status
```

The stream interceptors from the i-th on, around h.

[Source: `std/grpc.xo:596`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L596)

### run_unary {#run_unary}

```xo
fn run_unary(ics: List[fn(Call, Bytes, UnaryNext) -> Bytes ! Status], i: Int, call: Call, req: Bytes, h: UnaryNext) -> Bytes ! Status
```

The unary interceptors from the i-th on, around h.

[Source: `std/grpc.xo:604`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L604)

### illegal_header {#illegal_header}

```xo
fn illegal_header() -> Status
```

grpc-go's ErrIllegalHeaderWrite: header metadata after the head went out.

[Source: `std/grpc.xo:720`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L720)

### send_framed {#send_framed}

```xo
fn send_framed(s: Send, f: Bytes, prefix: Str) -> () ! Status
```

Writes frame f; one above the send limit is ResourceExhausted with grpc-go's text, which a unary method's
response prefixes with "grpc: " (server.go sendResponse) and a stream's does not (serverStream.SendMsg).

[Source: `std/grpc.xo:768`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L768)

### server_tracer {#server_tracer}

```xo
fn server_tracer(m: Mutex[ServerStats]) -> Tracer
```

A call's tracer for the server's stats handlers; one that does nothing when there are none.

[Source: `std/grpc.xo:823`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L823)

### server {#server}

```xo
pub fn server(clock: Clock[clock]) -> Server
```

A server with grpc-go's 4 MiB receive limit. `clock` times the deadlines clients send: a handler still running at
its `grpc-timeout` is cancelled and the call ends with `DeadlineExceeded`.

[Source: `std/grpc.xo:910`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L910)

### max_header_list_server {#max_header_list_server}

```xo
pub fn max_header_list_server(h: http.Server, n: Int) -> http.Server
```

h with a limit on the header list a request may carry (grpc-go's MaxHeaderListSize server option): std/http's
server header limit, as keepalive_server sets the server's HTTP/2 options.

[Source: `std/grpc.xo:1106`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1106)

### run_invoke {#run_invoke}

```xo
fn run_invoke(ics: List[fn(Str, Bytes, CallOpts, Invoker) -> Bytes ! Status], i: Int, method: Str, req: Bytes, o: CallOpts, last: Invoker) -> Bytes ! Status
```

[Source: `std/grpc.xo:1314`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1314)

### keepalive_server {#keepalive_server}

```xo
pub fn keepalive_server(h: http.Server, p: ServerKeepalive) -> http.Server
```

h with grpc-go's server keepalive (KeepaliveParams and KeepaliveEnforcementPolicy): its HTTP/2 settings'
`send_ping_timeout`, `ping_timeout`, `min_ping_interval` and `ping_without_stream`, which this replaces, and
`with_idle_timeout` for `max_connection_idle`.

[Source: `std/grpc.xo:1368`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1368)

### balancer_named {#balancer_named}

```xo
fn balancer_named(n: Str) -> Balancer?
```

grpc-go's registered name of a balancer policy ("pick_first", "round_robin"; case-sensitive, as balancer.Get), None for one std/grpc lacks.

[Source: `std/grpc.xo:1427`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1427)

### scj_fold {#scj_fold}

```xo
fn scj_fold(k: Str) -> Str
```

An object key as encoding/json matches it to a field of grpc-go's config structs (its foldName): ASCII letters
upper case, U+017F and U+212A as their fold (S, K); a key with another non-ASCII rune matches no field ("").

[Source: `std/grpc.xo:1439`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1439)

### scj_parse_int {#scj_parse_int}

```xo
fn scj_parse_int(s: Str) -> Int?
```

strconv.ParseInt(s, 10, 64): an optional sign and at least one digit; None past Int's range.

[Source: `std/grpc.xo:1450`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1450)

### scj_duration {#scj_duration}

```xo
fn scj_duration(t: Str) -> Duration ! Str
```

grpc-go's Duration.UnmarshalJSON (internal/serviceconfig) of a JSON string: "1.5s", "-1s", ".5s", "1.s", "+1s";
whole seconds at most 315576000000 and at most 9 fraction digits, each part read by ParseInt (a sign allowed);
past Duration's range it saturates.

[Source: `std/grpc.xo:1485`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1485)

### scj_dur {#scj_dur}

```xo
fn scj_dur(v: json.Value) -> Duration ! Str
```

A Duration field: a JSON string; null is an error too (UnmarshalJSON reads it as "", no seconds unit).

[Source: `std/grpc.xo:1542`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1542)

### scj_fields {#scj_fields}

```xo
fn scj_fields(v: json.Value) -> List[(Str, json.Value)] ! Str
```

The members of an object, none for null (decoding null into a struct leaves it); else a type error.

[Source: `std/grpc.xo:1550`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1550)

### scj_float {#scj_float}

```xo
fn scj_float(v: json.Value, base: Float) -> Float ! Str
```

[Source: `std/grpc.xo:1558`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1558)

### scj_int {#scj_int}

```xo
fn scj_int(v: json.Value, base: Int) -> Int ! Str
```

An integer field (Go's int64): a number without fraction or exponent in Int's range ("-0" too, which parses as
a Num); 1e3, 2.0 and 2^63 are errors, as ParseInt's.

[Source: `std/grpc.xo:1569`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1569)

### scj_bool {#scj_bool}

```xo
fn scj_bool(v: json.Value, base: Bool) -> Bool ! Str
```

[Source: `std/grpc.xo:1578`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1578)

### scj_str {#scj_str}

```xo
fn scj_str(v: json.Value, base: Str) -> Str ! Str
```

[Source: `std/grpc.xo:1586`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1586)

### scj_code {#scj_code}

```xo
fn scj_code(v: json.Value, base: Code) -> Code ! Str
```

codes.Code.UnmarshalJSON: a number below 17, or a name exactly as grpc-go spells it ("UNAVAILABLE"); null leaves
the element as it was.

[Source: `std/grpc.xo:1596`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1596)

### scj_list {#scj_list}

```xo
fn scj_list[T](v: json.Value, base: List[T]?, zero: T, item: fn(json.Value, T) -> T ! Str) -> List[T]? ! Str
```

A list decoded into an existing one as encoding/json does: element i into the old element i (a struct's members
merge, null leaves it), past the old length into a zero element, the rest cut; null is None.

[Source: `std/grpc.xo:1614`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1614)

### scj_name {#scj_name}

```xo
fn scj_name(v: json.Value, base: MethodName) -> MethodName ! Str
```

[Source: `std/grpc.xo:1629`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1629)

### scj_retry {#scj_retry}

```xo
fn scj_retry(v: json.Value, base: ScRetry) -> ScRetry ! Str
```

[Source: `std/grpc.xo:1650`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1650)

### scj_mc {#scj_mc}

```xo
fn scj_mc(v: json.Value, base: ScMc) -> ScMc ! Str
```

[Source: `std/grpc.xo:1674`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1674)

### scj_throttle {#scj_throttle}

```xo
fn scj_throttle(v: json.Value, base: RetryThrottling) -> RetryThrottling ! Str
```

[Source: `std/grpc.xo:1710`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1710)

### scj_health {#scj_health}

```xo
fn scj_health(v: json.Value, base: Str) -> Str ! Str
```

[Source: `std/grpc.xo:1722`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1722)

### scj_lb {#scj_lb}

```xo
fn scj_lb(c: json.Value) -> Balancer ! Str
```

gracefulswitch.ParseConfig: a list of objects of one policy each (a key written twice is one entry, its last
value), the first registered name chosen (case-sensitive); pick_first's config must decode (shuffleAddressList a
bool); none registered is an error.

[Source: `std/grpc.xo:1735`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1735)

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

[Source: `std/grpc.xo:1781`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1781)

### past_deadline {#past_deadline}

```xo
fn past_deadline(timeout: Duration?) -> Bool
```

Whether a call's timeout is already over: 0 or less, a deadline grpc-go's context has passed before the call starts
(std/http reads a timeout of 0 as none, so the call would otherwise run unbounded; task #1333).

[Source: `std/grpc.xo:1956`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1956)

### deadline_passed {#deadline_passed}

```xo
fn deadline_passed() -> Status
```

The status of a call whose deadline passed before it started, grpc-go's for an expired context.

[Source: `std/grpc.xo:1964`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1964)

### min_timeout {#min_timeout}

```xo
fn min_timeout(a: Duration?, b: Duration?) -> Duration?
```

The shorter of a call's own timeout and its method's.

[Source: `std/grpc.xo:1969`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1969)

### client {#client}

```xo
pub fn client(c: http.Client, base: Str) -> Client
```

A client of `base`: an `http://host:port` URL (plain HTTP/2 with prior knowledge), an `https://host:port` one, or a
grpc-go target name (grpc.NewClient's): `dns:///host:port` (an authority, `dns://server/host:port`, is the DNS
server grpc-go asks; std/http's resolver is used), `passthrough:///host:port`, `unix:///abs/path` or `unix:path`
(a Unix domain socket, the authority localhost), or `host:port` with no scheme, which grpc-go reads as
`dns:///host:port`. A target name is called over plain HTTP/2; TLS takes an https URL.

[Source: `std/grpc.xo:1982`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L1982)

### health_backoff {#health_backoff}

```xo
fn health_backoff(tries: Int) -> Duration
```

grpc-go's DefaultExponential backoff without its jitter: 1 s, then 1.6 times longer each try, at most 120 s.

[Source: `std/grpc.xo:2014`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2014)

### lb_watch {#lb_watch}

```xo
fn lb_watch(c: Client, m: Mutex[LbState], service: Str) uses (sync, net.dial)
```

Starts the health watches open_call's client needs: for each address none runs for yet.

[Source: `std/grpc.xo:2037`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2037)

### set_healthy {#set_healthy}

```xo
fn set_healthy(m: Mutex[LbState], a: Str, ok: Bool)
```

[Source: `std/grpc.xo:2052`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2052)

### health_watch {#health_watch}

```xo
fn health_watch(c: Client, m: Mutex[LbState], a: Str, service: Str) uses (sync, net.dial)
```

One address's health watch (grpc-go's clientHealthCheck): Watch, each answer its reading, again after a backoff
when the stream fails; it ends when the address is gone from the client's list or the server has no Health
service.

[Source: `std/grpc.xo:2059`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2059)

### health_serving {#health_serving}

```xo
fn health_serving(msg: Bytes) -> Bool
```

Whether a HealthCheckResponse's status (field 1) is SERVING (1).

[Source: `std/grpc.xo:2107`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2107)

### varint_bytes {#varint_bytes}

```xo
fn varint_bytes(n0: Int) -> Bytes
```

[Source: `std/grpc.xo:2111`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2111)

### target_host_port {#target_host_port}

```xo
fn target_host_port(base: Str) -> (Str, Str)
```

The host and port of a base URL (`http://host:port`, `https://[::1]:port`); port 443 when it has none, as
grpc-go's dns resolver.

[Source: `std/grpc.xo:2165`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2165)

### unix_path {#unix_path}

```xo
fn unix_path(t: Str) -> Str?
```

The socket path of a `unix:` target (grpc-go's unix resolver): `unix:///abs/path` or `unix:path`; None for
another target or `unix://authority/...`, which grpc-go refuses.

[Source: `std/grpc.xo:2230`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2230)

### has_scheme {#has_scheme}

```xo
fn has_scheme(t: Str) -> Bool
```

Whether t starts with a target or URL scheme (`dns:`, `passthrough:`, `unix:`, `http:`, ...): letters, digits,
`+`, `-` or `.` after a letter, then `:` and not a port's digits (`host:443` has none).

[Source: `std/grpc.xo:2246`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2246)

### target_url {#target_url}

```xo
fn target_url(t: Str) -> Str
```

The URL a target is called at: http and https URLs as they are; `dns:` and `passthrough:` names and a bare
`host:port` as `http://host:port`; any other scheme as given (the call then fails as an invalid URL).

[Source: `std/grpc.xo:2276`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2276)

### call_authority_of {#call_authority_of}

```xo
fn call_authority_of(c: Client) -> Str
```

The `:authority` of c's calls, "" for the base URL's host.

[Source: `std/grpc.xo:2345`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2345)

### conn_of {#conn_of}

```xo
fn conn_of(c: Client) -> http.Client
```

The http.Client a call goes on: with a call authority over https, one whose new connections check it.

[Source: `std/grpc.xo:2350`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2350)

### conn_on {#conn_on}

```xo
fn conn_on(c: Client, base: http.Client, addr: Str) -> http.Client
```

conn_of over base, the http.Client of the balanced address addr ("" for the client's own).

[Source: `std/grpc.xo:2355`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2355)

### open_call {#open_call}

```xo
fn open_call(c: Client, r: http.Request) -> (http.ClientStream, Str) ! Status uses net.dial
```

Opens r for a call: on the client's connection, or with addresses (decision 0707) on the balancer's choice,
moving on to the next address when one fails to connect (no byte of the call went out), and resolving again
once (at most every 30 s) when every address failed.

[Source: `std/grpc.xo:2376`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2376)

### plain_peer {#plain_peer}

```xo
fn plain_peer(c: Client) -> Str
```

The server address a client without balancing calls: "unix:PATH" for a unix target, else the base URL's
host:port (its scheme's port when it names none).

[Source: `std/grpc.xo:2425`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2425)

### lb_conn {#lb_conn}

```xo
fn lb_conn(c: Client, m: Mutex[LbState], a: Str) -> http.Client
```

The http.Client dialing a (made once, kept in the shared state), with conn_of's authority check.

[Source: `std/grpc.xo:2440`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2440)

### lb_conn_http {#lb_conn_http}

```xo
fn lb_conn_http(c: Client, m: Mutex[LbState], a: Str) -> http.Client
```

The http.Client dialing a, made once and kept in the shared state.

[Source: `std/grpc.xo:2445`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2445)

### lb_order {#lb_order}

```xo
fn lb_order(m: Mutex[LbState], bal: Balancer, tried: Set[Str]) -> List[Str] ! Status
```

The addresses a call tries, in turn, leaving out those it tried: PickFirst from its address on; RoundRobin from
its next turn over the addresses whose last connect did not fail (all when every one failed), then those. The
first call resolves.

[Source: `std/grpc.xo:2463`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2463)

### lb_resolved {#lb_resolved}

```xo
fn lb_resolved(st0: LbState) -> LbState ! Status
```

st after its resolver ran (none: as it is), the time noted; a resolver's error or no address fails the call.

[Source: `std/grpc.xo:2504`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2504)

### lb_reresolve {#lb_reresolve}

```xo
fn lb_reresolve(m: Mutex[LbState]) -> Bool
```

Resolves again after every address failed, when the resolver last ran at least 30 s ago; whether it did.

[Source: `std/grpc.xo:2523`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2523)

### lb_up {#lb_up}

```xo
fn lb_up(m: Mutex[LbState], bal: Balancer, a: Str)
```

a connected: it is up again, and PickFirst's address.

[Source: `std/grpc.xo:2544`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2544)

### open_err {#open_err}

```xo
fn open_err(c: Client, e: http.ClientErr) -> Status
```

A failed open as the call's status: a call authority the connection refused is grpc-go's Unavailable
"failed to validate authority".

[Source: `std/grpc.xo:2559`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2559)

### creds_status {#creds_status}

```xo
fn creds_status(e: Status) -> Status
```

A status a per-RPC credentials function returned, as grpc-go passes it on: the codes the control plane may not
send (gRFC A54) become Internal.

[Source: `std/grpc.xo:2577`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2577)

### creds_metadata {#creds_metadata}

```xo
fn creds_metadata(c: Client, method: Str, md: Map[Str, Str]) -> Map[Str, Str] ! Status
```

The call's metadata with the credentials' added (grpc-go's getTrAuthData and getCallAuthData): the client's,
then the call's, then md (md wins on a shared name).

[Source: `std/grpc.xo:2586`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2586)

### send_too_large {#send_too_large}

```xo
fn send_too_large(n: Int, max: Int) -> Status
```

[Source: `std/grpc.xo:2624`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2624)

### await_head {#await_head}

```xo
fn await_head(c: ClientCall, var s: CallState) -> () ! Status uses sync
```

The next response message; None at the end of an OK call, the status as an error otherwise.
Waits for the response's head when it has not come yet: the stream, or the call's failure.

[Source: `std/grpc.xo:2932`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2932)

### metadata_of {#metadata_of}

```xo
fn metadata_of(h: Map[Str, Str]) -> Map[Str, Str]
```

The metadata of a response's head or trailers as grpc-go's client gives it: lower case names, without the
reserved ones (`grpc-status`, `grpc-message`, `grpc-encoding`, `grpc-timeout`, `te`; `content-type` kept).
`-bin` values stay base64 (`bin_decode`).

[Source: `std/grpc.xo:2968`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L2968)

### frame_msg {#frame_msg}

```xo
fn frame_msg(msg: Bytes, gzip: Bool) -> Bytes
```

The frame of msg, gzip compressed when gzip.

[Source: `std/grpc.xo:3122`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3122)

### hex_val {#hex_val}

```xo
fn hex_val(c: Int) -> Int
```

[Source: `std/grpc.xo:3129`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3129)

### status_new {#status_new}

```xo
fn status_new(code: Code, message: Str) -> Status
```

[Source: `std/grpc.xo:3141`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3141)

### reserved {#reserved}

```xo
fn reserved(name: Str) -> Bool
```

[Source: `std/grpc.xo:3145`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3145)

### head_status_fields {#head_status_fields}

```xo
fn head_status_fields(w: http.BodyWriter, st: Status) -> Bool
```

The status as head fields of a response whose head has not gone out (a trailers-only response); false when the
head was already sent.

[Source: `std/grpc.xo:3151`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3151)

### finish {#finish}

```xo
fn finish(w: http.BodyWriter, st: Status)
```

[Source: `std/grpc.xo:3164`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3164)

### pull {#pull}

```xo
fn pull[fx: Effects](st: RecvState, max: Int, more: fn() -> Bytes? ! Status uses fx) -> (Bytes?, RecvState) ! Status uses fx
```

The next message of the stream whose buffered state is `st`, reading more with `more` (None at its end).

[Source: `std/grpc.xo:3175`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3175)

### trailers_only {#trailers_only}

```xo
fn trailers_only(st: Status) -> http.Response
```

[Source: `std/grpc.xo:3253`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3253)

### serve_call {#serve_call}

```xo
fn serve_call[fx: Effects](f: fn(Call, Recv, Send) -> () ! Status uses fx, clock: Clock, max: Int, max_send: Int, method: Str, req: http.Request, body: http.BodyReader, stats: Mutex[ServerStats], client_stream: Bool, server_stream: Bool) -> http.Response uses (fx, clock)
```

[Source: `std/grpc.xo:3259`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3259)

### from_client_err {#from_client_err}

```xo
fn from_client_err(e: http.ClientErr) -> Status
```

[Source: `std/grpc.xo:3344`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3344)

### call_headers {#call_headers}

```xo
fn call_headers(metadata: Map[Str, Str], timeout: Duration?, gzip: Bool) -> Map[Str, Str]
```

[Source: `std/grpc.xo:3362`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3362)

### http_to_code {#http_to_code}

```xo
fn http_to_code(status: Int) -> Code
```

[Source: `std/grpc.xo:3380`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3380)

### grpc_content_type {#grpc_content_type}

```xo
fn grpc_content_type(ct: Str) -> Bool
```

Whether ct is a gRPC content-type (grpc-go's grpcutil.ContentSubtype): `application/grpc`, alone or followed
by `+` or `;`, compared as written (case and all).

[Source: `std/grpc.xo:3398`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3398)

### go_quote {#go_quote}

```xo
fn go_quote(s: Str) -> Str
```

s as Go's %q writes an ASCII string.

[Source: `std/grpc.xo:3410`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3410)

### head_status {#head_status}

```xo
fn head_status(head: http.ResponseHead) -> Status?
```

The status of a response that is not gRPC, None for one that is (grpc-go's operateHeaders): a response whose
content-type is not gRPC's ends the call with the code of its HTTP status (Unknown for one with none, 200
among them) and grpc-go's text, whatever its grpc-status says, and with no message read; a gRPC response's
HTTP status is not looked at.

[Source: `std/grpc.xo:3435`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3435)

### parse_int32 {#parse_int32}

```xo
fn parse_int32(s: Str) -> Int ! Str
```

Go's strconv.ParseInt(s, 10, 32): the value, or the error's text after `parsing "S": `.

[Source: `std/grpc.xo:3455`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3455)

### final_status {#final_status}

```xo
fn final_status(st: http.ClientStream) -> Status
```

The call's status from a finished stream (its head already found to be gRPC's): its trailers, or the head of
a trailers only response, as grpc-go reads them: no grpc-status is Unknown with the grpc-message, one that
ParseInt refuses is Unknown with its error, and a number past the 17 codes is Unknown (grpc-go keeps the
number as its code; Code has no case for it).
The stream's final status (grpc-go's, from the trailers). Two edges differ from grpc-go by design: a grpc-status
number `Code` does not name is `Code.Unknown` (grpc-go keeps it as a codes.Code), and a grpc-message that is not
UTF-8 becomes U+FFFD, since a Status message is a Str (grpc-go keeps the bytes).

[Source: `std/grpc.xo:3494`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3494)

### malformed_status {#malformed_status}

```xo
fn malformed_status(gs: Str, e: Str) -> Status
```

[Source: `std/grpc.xo:3514`](https://github.com/xo-lang/xo/blob/main/std/grpc.xo#L3514)

### proto_zero__RpcStatus {#proto_zero__RpcStatus}

```xo
fn proto_zero__RpcStatus() -> RpcStatus
```

Defined at std/grpc.xo#derive:9:4.

### proto_sizes__RpcStatus {#proto_sizes__RpcStatus}

```xo
fn proto_sizes__RpcStatus(v: RpcStatus, var sz__: List[Int]) -> Int
```

Defined at std/grpc.xo#derive:10:4.

### proto_size__RpcStatus {#proto_size__RpcStatus}

```xo
fn proto_size__RpcStatus(v: RpcStatus) -> Int
```

Defined at std/grpc.xo#derive:18:4.

### proto_csize__RpcStatus {#proto_csize__RpcStatus}

```xo
fn proto_csize__RpcStatus(v: RpcStatus, var sz__: List[Int]) -> Int
```

Defined at std/grpc.xo#derive:22:4.

### proto_write__RpcStatus {#proto_write__RpcStatus}

```xo
fn proto_write__RpcStatus(b0: BytesBuilder, v: RpcStatus, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/grpc.xo#derive:29:4.

### proto_cwrite__RpcStatus {#proto_cwrite__RpcStatus}

```xo
fn proto_cwrite__RpcStatus(b: BytesBuilder, v: RpcStatus, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/grpc.xo#derive:37:4.

### proto_kwrite__RpcStatus {#proto_kwrite__RpcStatus}

```xo
fn proto_kwrite__RpcStatus(b: BytesBuilder, key: Int, v: RpcStatus, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/grpc.xo#derive:42:4.

### proto_marshal__RpcStatus {#proto_marshal__RpcStatus}

```xo
fn proto_marshal__RpcStatus(v: RpcStatus) -> Bytes
```

Defined at std/grpc.xo#derive:47:4.

### proto_unmarshal__RpcStatus {#proto_unmarshal__RpcStatus}

```xo
fn proto_unmarshal__RpcStatus(data: Bytes) -> RpcStatus ! protobuf.ProtoErr
```

Defined at std/grpc.xo#derive:53:4.

### proto_desc__RpcStatus {#proto_desc__RpcStatus}

```xo
fn proto_desc__RpcStatus() -> protobuf.MessageDesc
```

Defined at std/grpc.xo#derive:54:4.

### proto_descriptor__RpcStatus {#proto_descriptor__RpcStatus}

```xo
fn proto_descriptor__RpcStatus() -> protobuf.MessageDesc
```

Defined at std/grpc.xo#derive:57:4.

### proto_message_name__RpcStatus {#proto_message_name__RpcStatus}

```xo
fn proto_message_name__RpcStatus() -> Str
```

Defined at std/grpc.xo#derive:58:4.

### proto_unmarshal_with__RpcStatus {#proto_unmarshal_with__RpcStatus}

```xo
fn proto_unmarshal_with__RpcStatus(data: Bytes, o: protobuf.UnmarshalOptions) -> RpcStatus ! protobuf.ProtoErr
```

Defined at std/grpc.xo#derive:59:4.

### proto_merge_from__RpcStatus {#proto_merge_from__RpcStatus}

```xo
fn proto_merge_from__RpcStatus(dst: RpcStatus, src: RpcStatus) -> RpcStatus
```

Defined at std/grpc.xo#derive:60:4.

### proto_merge__RpcStatus {#proto_merge__RpcStatus}

```xo
fn proto_merge__RpcStatus(r0: RpcStatus, data: Bytes) -> RpcStatus ! protobuf.ProtoErr
```

Defined at std/grpc.xo#derive:61:4.

### proto_mergedepth__RpcStatus {#proto_mergedepth__RpcStatus}

```xo
fn proto_mergedepth__RpcStatus(r0: RpcStatus, data: Bytes, d__: Int, du__: Bool) -> RpcStatus ! protobuf.ProtoErr
```

Defined at std/grpc.xo#derive:62:4.
