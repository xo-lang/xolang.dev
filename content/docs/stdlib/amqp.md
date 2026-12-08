---
title: "std/amqp"
linkTitle: "amqp"
description: "AMQP 1.0 (ISO/IEC 19464, OASIS), a port of github.com/Azure/go-amqp v1.7.0."
toc: true
module: "std/amqp"
source: "https://github.com/xo-lang/xo/blob/main/std/amqp.xo"
generated: "scripts/sync-content.py from `xo doc std/amqp`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`MAX_COMPOUND_COUNT`](#MAX_COMPOUND_COUNT)
- type [`Value`](#Value)
- type [`AmqpErr`](#AmqpErr)
- type [`Role`](#Role)
- type [`SenderSettleMode`](#SenderSettleMode)
- type [`ReceiverSettleMode`](#ReceiverSettleMode)
- type [`WireError`](#WireError)
- type [`DeliveryState`](#DeliveryState)
- type [`Source`](#Source)
- type [`Target`](#Target)
- type [`Open`](#Open)
- type [`Begin`](#Begin)
- type [`Attach`](#Attach)
- type [`Flow`](#Flow)
- type [`Transfer`](#Transfer)
- type [`Disposition`](#Disposition)
- type [`Detach`](#Detach)
- type [`End`](#End)
- type [`Close`](#Close)
- type [`SaslMechanisms`](#SaslMechanisms)
- type [`SaslInit`](#SaslInit)
- type [`SaslChallenge`](#SaslChallenge)
- type [`SaslResponse`](#SaslResponse)
- type [`SaslOutcome`](#SaslOutcome)
- type [`FrameBody`](#FrameBody)
- type [`Frame`](#Frame)
- type [`Sasl`](#Sasl)
- type [`ConnOptions`](#ConnOptions)
- type [`Transport`](#Transport)
- type [`ConnState`](#ConnState)
- type [`Connection`](#Connection)
  - method [`Connection.peer_container_id`](#Connection.peer_container_id)
  - method [`Connection.peer_max_frame_size`](#Connection.peer_max_frame_size)
  - method [`Connection.peer_channel_max`](#Connection.peer_channel_max)
  - method [`Connection.peer_idle_timeout_ms`](#Connection.peer_idle_timeout_ms)
  - method [`Connection.peer_properties`](#Connection.peer_properties)
  - method [`Connection.keepalive`](#Connection.keepalive)
  - method [`Connection.send`](#Connection.send)
  - method [`Connection.recv`](#Connection.recv)
  - method [`Connection.close`](#Connection.close)
  - method [`Connection.abort`](#Connection.abort)
  - method [`Connection.begin`](#Connection.begin)
  - method [`Connection.end_session`](#Connection.end_session)
  - method [`Connection.new_sender`](#Connection.new_sender)
  - method [`Connection.new_receiver`](#Connection.new_receiver)
- type [`SessionOptions`](#SessionOptions)
- type [`Session`](#Session)
- type [`Header`](#Header)
- type [`Properties`](#Properties)
- type [`Body`](#Body)
- type [`Message`](#Message)
- type [`SessState`](#SessState)
- type [`Delivery`](#Delivery)
- type [`LinkState`](#LinkState)
- type [`SenderOptions`](#SenderOptions)
- type [`ReceiverOptions`](#ReceiverOptions)
- type [`Sender`](#Sender)
  - method [`Sender.send`](#Sender.send)
  - method [`Sender.close`](#Sender.close)
  - method [`Sender.remote_attach`](#Sender.remote_attach)
- type [`Receiver`](#Receiver)
  - method [`Receiver.receive`](#Receiver.receive)
  - method [`Receiver.remote_attach`](#Receiver.remote_attach)
  - method [`Receiver.issue_credit`](#Receiver.issue_credit)
  - method [`Receiver.drain`](#Receiver.drain)
  - method [`Receiver.accept`](#Receiver.accept)
  - method [`Receiver.reject`](#Receiver.reject)
  - method [`Receiver.release`](#Receiver.release)
  - method [`Receiver.modify`](#Receiver.modify)
  - method [`Receiver.close`](#Receiver.close)
- fn [`encode`](#encode)
- fn [`decode`](#decode)
- fn [`encode_frame`](#encode_frame)
- fn [`decode_frame`](#decode_frame)
- fn [`dial`](#dial)
- fn [`sym_keys`](#sym_keys)
- fn [`encode_message`](#encode_message)
- fn [`decode_message`](#decode_message)
- fn [`cbs_put_token`](#cbs_put_token)
- fn [`enc_err`](#enc_err)
- fn [`dec_err`](#dec_err)
- fn [`be`](#be)
- fn [`put_code`](#put_code)
- fn [`put_var`](#put_var)
- fn [`put_value`](#put_value)
- fn [`u64_int`](#u64_int)
- fn [`kind`](#kind)
- fn [`small`](#small)
- fn [`put_array`](#put_array)
- fn [`put_byte_of`](#put_byte_of)
- fn [`put_int_body`](#put_int_body)
- fn [`fixed_bytes`](#fixed_bytes)
- fn [`var_bytes`](#var_bytes)
- fn [`need`](#need)
- fn [`get_be`](#get_be)
- fn [`get_signed`](#get_signed)
- fn [`composite_fields`](#composite_fields)
- fn [`get_value`](#get_value)
- fn [`hex2`](#hex2)
- fn [`get_body`](#get_body)
- fn [`fixed_width`](#fixed_width)
- fn [`fixed_value`](#fixed_value)
- fn [`vnull`](#vnull)
- fn [`vstr`](#vstr)
- fn [`vsym`](#vsym)
- fn [`vu32`](#vu32)
- fn [`vint32d`](#vint32d)
- fn [`vu32o`](#vu32o)
- fn [`vbool`](#vbool)
- fn [`vbin`](#vbin)
- fn [`vsyms`](#vsyms)
- fn [`vmap`](#vmap)
- fn [`composite`](#composite)
- fn [`error_value`](#error_value)
- fn [`error_opt`](#error_opt)
- fn [`state_value`](#state_value)
- fn [`state_opt`](#state_opt)
- fn [`source_opt`](#source_opt)
- fn [`target_opt`](#target_opt)
- fn [`role_value`](#role_value)
- fn [`ssm_value`](#ssm_value)
- fn [`rsm_value`](#rsm_value)
- fn [`unsettled_value`](#unsettled_value)
- fn [`body_value`](#body_value)
- fn [`is_sasl`](#is_sasl)
- fn [`in_range`](#in_range)
- fn [`check_ranges`](#check_ranges)
- fn [`at`](#at)
- fn [`want_str`](#want_str)
- fn [`want_u32`](#want_u32)
- fn [`want_u32o`](#want_u32o)
- fn [`want_bool`](#want_bool)
- fn [`want_bin`](#want_bin)
- fn [`want_syms`](#want_syms)
- fn [`want_smap`](#want_smap)
- fn [`want_role`](#want_role)
- fn [`want_ssm`](#want_ssm)
- fn [`want_rsm`](#want_rsm)
- fn [`parts`](#parts)
- fn [`want_error`](#want_error)
- fn [`want_state`](#want_state)
- fn [`want_source`](#want_source)
- fn [`want_target`](#want_target)
- fn [`want_unsettled`](#want_unsettled)
- fn [`want_ulong`](#want_ulong)
- fn [`want_ushort`](#want_ushort)
- fn [`want_int`](#want_int)
- fn [`want_millis`](#want_millis)
- fn [`body_of`](#body_of)
- fn [`net_err`](#net_err)
- fn [`proto_err`](#proto_err)
- fn [`t_read`](#t_read)
- fn [`t_write`](#t_write)
- fn [`t_close`](#t_close)
- fn [`parse_addr`](#parse_addr)
- fn [`t_read_dl`](#t_read_dl)
- fn [`first_of`](#first_of)
- fn [`heartbeat_frame`](#heartbeat_frame)
- fn [`fill`](#fill)
- fn [`take`](#take)
- fn [`st_send`](#st_send)
- fn [`read_frame`](#read_frame)
- fn [`st_recv`](#st_recv)
- fn [`proto_header`](#proto_header)
- fn [`exchange_header`](#exchange_header)
- fn [`run_sasl`](#run_sasl)
- fn [`xoauth2_bearer_ok`](#xoauth2_bearer_ok)
- fn [`hex_code`](#hex_code)
- fn [`handshake`](#handshake)
- fn [`st_close`](#st_close)
- fn [`st_abort`](#st_abort)
- fn [`begin_send`](#begin_send)
- fn [`release_channel`](#release_channel)
- fn [`begin_send_frame`](#begin_send_frame)
- fn [`begin_done`](#begin_done)
- fn [`pending_take`](#pending_take)
- fn [`step_begin`](#step_begin)
- fn [`free_channel`](#free_channel)
- fn [`st_begin`](#st_begin)
- fn [`st_begin_on`](#st_begin_on)
- fn [`step_end_session`](#step_end_session)
- fn [`st_end_session`](#st_end_session)
- fn [`mux_loop`](#mux_loop)
- fn [`mux_exit`](#mux_exit)
- fn [`vtext`](#vtext)
- fn [`vsymo`](#vsymo)
- fn [`vtime`](#vtime)
- fn [`section`](#section)
- fn [`put_section`](#put_section)
- fn [`want_pairs`](#want_pairs)
- fn [`want_strv`](#want_strv)
- fn [`want_timev`](#want_timev)
- fn [`m32`](#m32)
- fn [`u32w`](#u32w)
- fn [`ss_idx`](#ss_idx)
- fn [`lk_remote`](#lk_remote)
- fn [`lk_named`](#lk_named)
- fn [`put_link`](#put_link)
- fn [`put_sess`](#put_sess)
- fn [`frame_on`](#frame_on)
- fn [`send_session_flow`](#send_session_flow)
- fn [`send_link_flow`](#send_link_flow)
- fn [`peer_err`](#peer_err)
- fn [`notify_waiters`](#notify_waiters)
- fn [`await_cond`](#await_cond)
- fn [`pump`](#pump)
- fn [`apply_frame`](#apply_frame)
- fn [`take_pending`](#take_pending)
- fn [`send_link_flow_sender`](#send_link_flow_sender)
- fn [`check_link`](#check_link)
- fn [`new_link`](#new_link)
- fn [`grant_credit`](#grant_credit)
- fn [`tag_bytes`](#tag_bytes)
- fn [`transfer_frame`](#transfer_frame)
- fn [`st_new_sender`](#st_new_sender)
- fn [`st_new_receiver`](#st_new_receiver)
- fn [`step_attached`](#step_attached)
- fn [`step_send_begin`](#step_send_begin)
- fn [`step_send_chunk`](#step_send_chunk)
- fn [`st_send_done`](#st_send_done)
- fn [`step_result`](#step_result)
- fn [`step_receive`](#step_receive)
- fn [`st_issue_credit`](#st_issue_credit)
- fn [`st_drain_begin`](#st_drain_begin)
- fn [`step_drained`](#step_drained)
- fn [`st_settle`](#st_settle)
- fn [`step_ack`](#step_ack)
- fn [`st_link_close_begin`](#st_link_close_begin)
- fn [`step_detached`](#step_detached)
- fn [`fin_unit`](#fin_unit)
- fn [`fin`](#fin)
- fn [`locked`](#locked)
- fn [`link_close`](#link_close)
- fn [`settle`](#settle)
- fn [`cbs_exchange`](#cbs_exchange)

## Constants

### MAX_COMPOUND_COUNT {#MAX_COMPOUND_COUNT}

```xo
const MAX_COMPOUND_COUNT = 65536
```

go-amqp's maxCompoundCount (internal/encoding/decode.go): the most
elements a decoded list, map or array may declare.

[Source: `std/amqp.xo:1737`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1737)

## Types

### Value {#Value}

```xo
pub enum Value {
  Null
  Bool(v: Bool)
  UByte(v: UInt8)
  UShort(v: UInt16)
  UInt(v: UInt32)
  ULong(v: UInt64)
  Byte(v: Int8)
  Short(v: Int16)
  Int(v: Int32)
  Long(v: Int64)
  Float(v: Float32)
  Double(v: Float)
  Decimal32(bits: UInt32)
  Decimal64(bits: UInt64)
  Decimal128(bits: Bytes)
  Char(v: Rune)
  Timestamp(ms: Int)
  Uuid(bytes: Bytes)
  Binary(v: Bytes)
  Str(v: Str)
  Symbol(v: Str)
  List(items: List[Value])
  Map(pairs: List[(Value, Value)])
  Array(items: List[Value])
  Described(descriptor: Value, value: Value)
}
```

An AMQP 1.0 value (section 1.6 of the specification): the primitive
types, the compound types, and a described value.

[Source: `std/amqp.xo:20`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L20)

### AmqpErr {#AmqpErr}

```xo
pub open enum AmqpErr {
  Decode(msg: Str)
  Encode(msg: Str)
  Net(msg: Str)
  Protocol(msg: Str)
  Peer(error: WireError)
  Auth(code: Int, msg: Str)
}
```

[Source: `std/amqp.xo:53`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L53)

### Role {#Role}

```xo
pub enum Role {
  Sender
  Receiver
}
```

[Source: `std/amqp.xo:79`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L79)

### SenderSettleMode {#SenderSettleMode}

```xo
pub enum SenderSettleMode {
  Unsettled
  Settled
  Mixed
}
```

sender-settle-mode (ubyte)

[Source: `std/amqp.xo:85`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L85)

### ReceiverSettleMode {#ReceiverSettleMode}

```xo
pub enum ReceiverSettleMode {
  First
  Second
}
```

receiver-settle-mode (ubyte)

[Source: `std/amqp.xo:92`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L92)

### WireError {#WireError}

```xo
pub struct WireError {
  pub condition: Str
  pub description: Str = ""
  pub info: List[(Str, Value)] = []
}
```

An AMQP error: a symbolic condition (`amqp:link:detach-forced`), text,
and a map of details.

[Source: `std/amqp.xo:99`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L99)

### DeliveryState {#DeliveryState}

```xo
pub enum DeliveryState {
  Received(section_number: UInt32, section_offset: UInt64)
  Accepted
  Rejected(error: WireError?)
  Released
  Modified(delivery_failed: Bool, undeliverable_here: Bool, annotations: List[(Value, Value)])
}
```

The outcome or state of a delivery (section 3.4).

[Source: `std/amqp.xo:106`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L106)

### Source {#Source}

```xo
pub struct Source {
  pub address: Str = ""
  pub durable: Int = 0
  pub expiry_policy: Str = ""
  pub timeout: Int = 0
  pub dynamic: Bool = false
  pub dynamic_node_properties: List[(Str, Value)] = []
  pub distribution_mode: Str = ""
  pub filter: List[(Str, Value)] = []
  pub default_outcome: Value = Value.Null
  pub outcomes: List[Str] = []
  pub capabilities: List[Str] = []
}
```

A link's source (section 3.5.3).
Fields typed Int that hold an unsigned wire value (durable, timeout, max_frame_size,
channel_max, handle_max, initial_delivery_count, max_message_size) must be in range
for the wire type (0 to 2^32-1, 2^16-1, 2^63-1); encode_frame refuses one outside it.

[Source: `std/amqp.xo:118`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L118)

### Target {#Target}

```xo
pub struct Target {
  pub address: Str = ""
  pub durable: Int = 0
  pub expiry_policy: Str = ""
  pub timeout: Int = 0
  pub dynamic: Bool = false
  pub dynamic_node_properties: List[(Str, Value)] = []
  pub capabilities: List[Str] = []
}
```

A link's target (section 3.5.4).

[Source: `std/amqp.xo:133`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L133)

### Open {#Open}

```xo
pub struct Open {
  pub container_id: Str
  pub hostname: Str = ""
  pub max_frame_size: Int = 4294967295
  pub channel_max: Int = 65535
  pub idle_timeout_ms: Int = 0
  pub outgoing_locales: List[Str] = []
  pub incoming_locales: List[Str] = []
  pub offered_capabilities: List[Str] = []
  pub desired_capabilities: List[Str] = []
  pub properties: List[(Str, Value)] = []
}
```

[Source: `std/amqp.xo:143`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L143)

### Begin {#Begin}

```xo
pub struct Begin {
  pub remote_channel: UInt16?
  pub next_outgoing_id: UInt32
  pub incoming_window: UInt32
  pub outgoing_window: UInt32
  pub handle_max: Int = 4294967295
  pub offered_capabilities: List[Str] = []
  pub desired_capabilities: List[Str] = []
  pub properties: List[(Str, Value)] = []
}
```

[Source: `std/amqp.xo:157`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L157)

### Attach {#Attach}

```xo
pub struct Attach {
  pub name: Str
  pub handle: UInt32
  pub role: Role
  pub sender_settle_mode: SenderSettleMode?
  pub receiver_settle_mode: ReceiverSettleMode?
  pub source: Source?
  pub target: Target?
  pub unsettled: List[(Bytes, DeliveryState?)] = []
  pub incomplete_unsettled: Bool = false
  pub initial_delivery_count: Int = 0
  pub max_message_size: Int = 0
  pub offered_capabilities: List[Str] = []
  pub desired_capabilities: List[Str] = []
  pub properties: List[(Str, Value)] = []
}
```

[Source: `std/amqp.xo:168`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L168)

### Flow {#Flow}

```xo
pub struct Flow {
  pub next_incoming_id: UInt32?
  pub incoming_window: UInt32
  pub next_outgoing_id: UInt32
  pub outgoing_window: UInt32
  pub handle: UInt32?
  pub delivery_count: UInt32?
  pub link_credit: UInt32?
  pub available: UInt32?
  pub drain: Bool = false
  pub echo: Bool = false
  pub properties: List[(Str, Value)] = []
}
```

[Source: `std/amqp.xo:185`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L185)

### Transfer {#Transfer}

```xo
pub struct Transfer {
  pub handle: UInt32
  pub delivery_id: UInt32?
  pub delivery_tag: Bytes = b""
  pub message_format: UInt32?
  pub settled: Bool = false
  pub more: Bool = false
  pub receiver_settle_mode: ReceiverSettleMode?
  pub state: DeliveryState?
  pub resume: Bool = false
  pub aborted: Bool = false
  pub batchable: Bool = false
  pub payload: Bytes = b""
}
```

[Source: `std/amqp.xo:199`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L199)

### Disposition {#Disposition}

```xo
pub struct Disposition {
  pub role: Role
  pub first: UInt32
  pub last: UInt32?
  pub settled: Bool = false
  pub state: DeliveryState?
  pub batchable: Bool = false
}
```

[Source: `std/amqp.xo:215`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L215)

### Detach {#Detach}

```xo
pub struct Detach {
  pub handle: UInt32
  pub closed: Bool = false
  pub error: WireError?
}
```

[Source: `std/amqp.xo:224`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L224)

### End {#End}

```xo
pub struct End {
  pub error: WireError?
}
```

[Source: `std/amqp.xo:230`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L230)

### Close {#Close}

```xo
pub struct Close {
  pub error: WireError?
}
```

[Source: `std/amqp.xo:234`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L234)

### SaslMechanisms {#SaslMechanisms}

```xo
pub struct SaslMechanisms {
  pub mechanisms: List[Str]
}
```

[Source: `std/amqp.xo:238`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L238)

### SaslInit {#SaslInit}

```xo
pub struct SaslInit {
  pub mechanism: Str
  pub initial_response: Bytes = b""
  pub hostname: Str = ""
}
```

[Source: `std/amqp.xo:242`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L242)

### SaslChallenge {#SaslChallenge}

```xo
pub struct SaslChallenge {
  pub challenge: Bytes
}
```

[Source: `std/amqp.xo:248`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L248)

### SaslResponse {#SaslResponse}

```xo
pub struct SaslResponse {
  pub response: Bytes
}
```

[Source: `std/amqp.xo:252`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L252)

### SaslOutcome {#SaslOutcome}

```xo
pub struct SaslOutcome {
  pub code: UInt8
  pub additional_data: Bytes = b""
}
```

sasl-code (ubyte): 0 ok, 1 auth, 2 sys, 3 sys-perm, 4 sys-temp

[Source: `std/amqp.xo:257`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L257)

### FrameBody {#FrameBody}

```xo
pub enum FrameBody {
  Open(v: Open)
  Begin(v: Begin)
  Attach(v: Attach)
  Flow(v: Flow)
  Transfer(v: Transfer)
  Disposition(v: Disposition)
  Detach(v: Detach)
  End(v: End)
  Close(v: Close)
  SaslMechanisms(v: SaslMechanisms)
  SaslInit(v: SaslInit)
  SaslChallenge(v: SaslChallenge)
  SaslResponse(v: SaslResponse)
  SaslOutcome(v: SaslOutcome)
  Empty
}
```

The body of a frame.

[Source: `std/amqp.xo:263`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L263)

### Frame {#Frame}

```xo
pub struct Frame {
  pub channel: UInt16
  pub body: FrameBody
}
```

A frame: the channel it is for and its body. SASL frames are on channel 0.

[Source: `std/amqp.xo:283`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L283)

### Sasl {#Sasl}

```xo
pub enum Sasl {
  None
  Plain(user: Str, password: Str)
  Anonymous
  External(response: Str)
  Xoauth2(user: Str, bearer: Str)
}
```

How to authenticate during the SASL exchange (section 5.3).

[Source: `std/amqp.xo:345`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L345)

### ConnOptions {#ConnOptions}

```xo
pub struct ConnOptions {
  pub container_id: Str = ""
  pub hostname: Str = ""
  pub max_frame_size: Int = 65536
  pub channel_max: Int = 65535
  pub idle_timeout_ms: Int = 0
  pub properties: List[(Str, Value)] = []
  pub sasl: Sasl = Sasl.None
  pub tls_roots: tls.Roots? = None
  pub tls_verify: tls.Verify = tls.Verify.Full
  pub clock: Clock[clock]? = None
  pub timeout_ms: Int = 0
}
```

[Source: `std/amqp.xo:360`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L360)

### Transport {#Transport}

```xo
pub enum Transport {
  Plain(c: Conn)
  Tls(t: tls.TlsConn)
}
```

The transport, plain or TLS (as std/smtp's Link).

[Source: `std/amqp.xo:383`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L383)

### ConnState {#ConnState}

```xo
pub struct ConnState {
  pub link: Transport
  pub buf: Bytes = b""
  pub max_frame_size: Int = 65536
  pub peer_max_frame_size: Int = 65536
  pub peer_channel_max: Int = 65535
  pub peer_idle_timeout_ms: Int = 0
  pub peer_container_id: Str = ""
  pub peer_properties: List[(Str, Value)] = []
  pub channels: List[Int] = []
  pub pending: List[Frame] = []
  pub closed: Bool = false
  pub clock: Clock[clock]? = None
  pub timeout_ms: Int = 0
  pub idle_timeout_ms: Int = 0
  pub last_recv_ms: Int = 0
  pub last_send_ms: Int = 0
  pub broken: AmqpErr? = None
  pub mux: Bool = false
  pub closing: Bool = false
  pub close_done: Bool = false
  pub close_err: AmqpErr? = None
  pub waiters: List[Chan[Bool]] = []
  pub sess: List[SessState] = []
  pub links: List[LinkState] = []
}
```

A connection's state. Internal: use the methods of `Connection`.

[Source: `std/amqp.xo:389`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L389)

### Connection {#Connection}

```xo
pub struct Connection {
  pub st: Mutex[ConnState]
}
```

An open AMQP connection. A handle: copies share the connection, and its methods serialize on it.

[Source: `std/amqp.xo:429`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L429)

#### Connection.peer_container_id {#Connection.peer_container_id}

```xo
pub fn (c: Connection) peer_container_id() -> Str
```

The peer's container id from its Open.

[Source: `std/amqp.xo:434`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L434)

#### Connection.peer_max_frame_size {#Connection.peer_max_frame_size}

```xo
pub fn (c: Connection) peer_max_frame_size() -> Int
```

The largest frame the peer accepts, in bytes.

[Source: `std/amqp.xo:437`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L437)

#### Connection.peer_channel_max {#Connection.peer_channel_max}

```xo
pub fn (c: Connection) peer_channel_max() -> Int
```

The largest channel number usable (the lower of both sides' channel-max).

[Source: `std/amqp.xo:440`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L440)

#### Connection.peer_idle_timeout_ms {#Connection.peer_idle_timeout_ms}

```xo
pub fn (c: Connection) peer_idle_timeout_ms() -> Int
```

The peer's advertised idle timeout in milliseconds, 0 for none.

[Source: `std/amqp.xo:443`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L443)

#### Connection.peer_properties {#Connection.peer_properties}

```xo
pub fn (c: Connection) peer_properties() -> List[(Str, Value)]
```

The peer's Open properties.

[Source: `std/amqp.xo:446`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L446)

#### Connection.keepalive {#Connection.keepalive}

```xo
pub fn (c: Connection) keepalive(g: task.Group) -> () ! AmqpErr uses (net.dial, clock)
```

Starts a task in `g` that keeps the connection alive while no call is running: it sends an
empty frame at half the peer's idle timeout, reads and applies frames that arrive, and fails
the connection (later calls return the error) when the peer is silent for `idle_timeout_ms`.
While it runs it is the only reader: calls that wait (a receive, a send waiting for credit)
wait on their own channel without the connection lock, so tasks can receive on several links,
send and settle at the same time; `recv` is refused. It needs `ConnOptions.clock` and ends when
`g` is cancelled or the connection is closed. Without it, calls read while they wait.

[Source: `std/amqp.xo:455`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L455)

#### Connection.send {#Connection.send}

```xo
pub fn (c: Connection) send(f: Frame) -> () ! AmqpErr uses (net.dial, clock)
```

Writes one frame, as `encode_frame`'s bytes.

[Source: `std/amqp.xo:513`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L513)

#### Connection.recv {#Connection.recv}

```xo
pub fn (c: Connection) recv() -> Frame ! AmqpErr uses (net.dial, clock)
```

The next frame from the peer (an empty frame is returned as `FrameBody.Empty`).

[Source: `std/amqp.xo:527`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L527)

#### Connection.close {#Connection.close}

```xo
pub fn (c: Connection) close(error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Sends Close and waits for the peer's Close; a Close carrying an error is `Peer`.

[Source: `std/amqp.xo:546`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L546)

#### Connection.abort {#Connection.abort}

```xo
pub fn (c: Connection) abort()
```

Drops the transport without the Close exchange.

[Source: `std/amqp.xo:580`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L580)

#### Connection.begin {#Connection.begin}

```xo
pub fn (c: Connection) begin(opts: SessionOptions = SessionOptions{}) -> Session ! AmqpErr uses (net.dial, clock)
```

Begins a session on the lowest free channel and waits for the peer's Begin.

[Source: `std/amqp.xo:605`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L605)

#### Connection.end_session {#Connection.end_session}

```xo
pub fn (c: Connection) end_session(s: Session, error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Ends the session (End, then the peer's End); frames for other channels read while waiting
stay queued for recv.

[Source: `std/amqp.xo:638`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L638)

#### Connection.new_sender {#Connection.new_sender}

```xo
pub fn (c: Connection) new_sender(s: Session, target: Str, opts: SenderOptions = SenderOptions{}) -> Sender ! AmqpErr uses (net.dial, clock)
```

Attaches a sending link on session `s` to `target` and waits for the peer's Attach. A peer that
refuses the link answers with a Detach carrying an error, which is `Peer`.

[Source: `std/amqp.xo:1048`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1048)

#### Connection.new_receiver {#Connection.new_receiver}

```xo
pub fn (c: Connection) new_receiver(s: Session, source: Str, opts: ReceiverOptions = ReceiverOptions{}) -> Receiver ! AmqpErr uses (net.dial, clock)
```

Attaches a receiving link on session `s` from `source` and grants the initial credit.

[Source: `std/amqp.xo:1056`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1056)

### SessionOptions {#SessionOptions}

```xo
pub struct SessionOptions {
  pub incoming_window: Int = 2048
  pub outgoing_window: Int = 2048
  pub handle_max: Int = 4294967295
}
```

[Source: `std/amqp.xo:584`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L584)

### Session {#Session}

```xo
pub struct Session {
  pub channel: Int
  pub remote_channel: Int = 0
  pub next_outgoing_id: Int = 0
  pub remote_incoming_window: Int = 0
  pub remote_outgoing_window: Int = 0
  pub remote_next_outgoing_id: Int = 0
  pub incoming_window: Int
  pub outgoing_window: Int
  pub handle_max: Int
  pub remote_handle_max: Int = 0
}
```

A begun session: its channel and the windows both sides announced.

[Source: `std/amqp.xo:591`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L591)

### Header {#Header}

```xo
pub struct Header {
  pub durable: Bool = false
  pub priority: Int = 4
  pub ttl_ms: Int = 0
  pub first_acquirer: Bool = false
  pub delivery_count: Int = 0
}
```

The header section: delivery details.

[Source: `std/amqp.xo:658`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L658)

### Properties {#Properties}

```xo
pub struct Properties {
  pub message_id: Value = Value.Null
  pub user_id: Bytes = b""
  pub to: Str? = None
  pub subject: Str? = None
  pub reply_to: Str? = None
  pub correlation_id: Value = Value.Null
  pub content_type: Str? = None
  pub content_encoding: Str? = None
  pub absolute_expiry_ms: Int? = None
  pub creation_ms: Int? = None
  pub group_id: Str? = None
  pub group_sequence: Int? = None
  pub reply_to_group_id: Str? = None
}
```

The properties section: standard properties of the message.

[Source: `std/amqp.xo:669`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L669)

### Body {#Body}

```xo
pub enum Body {
  Empty
  Data(sections: List[Bytes])
  Sequence(sections: List[List[Value]])
  Value(v: Value)
}
```

The body: one or more data sections, one or more sequence sections, or one value.

[Source: `std/amqp.xo:689`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L689)

### Message {#Message}

```xo
pub struct Message {
  pub header: Header? = None
  pub delivery_annotations: List[(Value, Value)]? = None
  pub annotations: List[(Value, Value)]? = None
  pub properties: Properties? = None
  pub app_properties: List[(Str, Value)]? = None
  pub body: Body = Body.Empty
  pub footer: List[(Value, Value)]? = None
}
```

A message: the sections of the bare and annotated message. A `None` section is not written; a
`Some` section is written even when empty (go-amqp's rule for a non-nil map).

[Source: `std/amqp.xo:698`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L698)

### SessState {#SessState}

```xo
pub struct SessState {
  pub channel: Int
  pub next_outgoing_id: Int = 0
  pub next_incoming_id: Int = 0
  pub incoming_window: Int
  pub initial_incoming_window: Int
  pub remote_incoming_window: Int = 0
  pub ended: Bool = false
  pub next_handle: Int = 0
  pub sending: Bool = false
}
```

A session's flow control state. Internal: use the methods of `Connection`.

[Source: `std/amqp.xo:924`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L924)

### Delivery {#Delivery}

```xo
pub struct Delivery {
  pub message: Message
  pub id: Int
  pub tag: Bytes
  pub settled: Bool
  pub link: Int
}
```

A completed incoming delivery.

[Source: `std/amqp.xo:941`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L941)

### LinkState {#LinkState}

```xo
pub struct LinkState {
  pub id: Int
  pub name: Str
  pub channel: Int
  pub handle: Int
  pub role: Role
  pub remote_handle: Int = -1
  pub attached: Bool = false
  pub refused: Bool = false
  pub detached: Bool = false
  pub error: WireError? = None
  pub peer_max_message_size: Int = 0
  pub delivery_count: Int = 0
  pub credit: Int = 0
  pub credit_target: Int = 1
  pub remote_attach: Attach? = None
  pub draining: Bool = false
  pub second: Bool = false
  pub waiting: List[Int] = []
  pub acks: List[(Int, DeliveryState?)] = []
  pub tag_counter: Int = 0
  pub results: List[(Int, DeliveryState?)] = []
  pub partial: Bytes = b""
  pub partial_active: Bool = false
  pub partial_id: Int = 0
  pub partial_tag: Bytes = b""
  pub partial_settled: Bool = false
  pub unsettled: List[Int] = []
  pub inbox: List[Delivery] = []
}
```

A link's state. Internal: use `Sender` and `Receiver`.

[Source: `std/amqp.xo:953`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L953)

### SenderOptions {#SenderOptions}

```xo
pub struct SenderOptions {
  pub name: Str = ""
  pub settle_mode: SenderSettleMode? = None
  pub source: Str = ""
  pub max_message_size: Int = 0
  pub properties: List[(Str, Value)] = []
  pub capabilities: List[Str] = []
  pub target_capabilities: List[Str] = []
  pub desired_capabilities: List[Str] = []
}
```

[Source: `std/amqp.xo:997`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L997)

### ReceiverOptions {#ReceiverOptions}

```xo
pub struct ReceiverOptions {
  pub name: Str = ""
  pub credit: Int = 1
  pub settle_mode: ReceiverSettleMode? = None
  pub sender_settle_mode: SenderSettleMode? = None
  pub target: Str = ""
  pub filters: List[(Str, Value)] = []
  pub max_message_size: Int = 0
  pub properties: List[(Str, Value)] = []
  pub capabilities: List[Str] = []
  pub source_capabilities: List[Str] = []
  pub desired_capabilities: List[Str] = []
}
```

[Source: `std/amqp.xo:1011`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1011)

### Sender {#Sender}

```xo
pub struct Sender {
  pub conn: Connection
  pub id: Int
  pub name: Str
  pub target: Str
}
```

A sending link; a handle over its connection.

[Source: `std/amqp.xo:1031`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1031)

#### Sender.send {#Sender.send}

```xo
pub fn (x: Sender) send(m: Message, settled: Bool = false, message_format: Int = 0) -> DeliveryState? ! AmqpErr uses (net.dial, clock)
```

Sends the message and returns the peer's outcome for it (`Accepted`, `Rejected`, ...), waiting for
link credit, session window and the settlement. With `settled` true the transfer is sent
pre-settled and the result is `None` right away. `message_format` is the Transfer's message-format
(0 for an AMQP message; Azure Service Bus batches use 0x80013700, a message whose data sections are
each an encoded message).

[Source: `std/amqp.xo:1069`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1069)

#### Sender.close {#Sender.close}

```xo
pub fn (x: Sender) close(error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Detaches the link (with `closed` set) and waits for the peer's Detach.

[Source: `std/amqp.xo:1100`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1100)

#### Sender.remote_attach {#Sender.remote_attach}

```xo
pub fn (x: Sender) remote_attach() -> Attach?
```

[Source: `std/amqp.xo:1118`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1118)

### Receiver {#Receiver}

```xo
pub struct Receiver {
  pub conn: Connection
  pub id: Int
  pub name: Str
  pub source: Str
}
```

A receiving link; a handle over its connection.

[Source: `std/amqp.xo:1039`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1039)

#### Receiver.receive {#Receiver.receive}

```xo
pub fn (r: Receiver) receive(timeout_ms: Int = 0) -> Delivery ! AmqpErr uses (net.dial, clock)
```

The next complete message, topping up credit as needed.

[Source: `std/amqp.xo:1105`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1105)

#### Receiver.remote_attach {#Receiver.remote_attach}

```xo
pub fn (r: Receiver) remote_attach() -> Attach?
```

The peer's Attach frame for this link (None until it arrives; `new_receiver` returns after it did):
its source with the filters the peer applied (Service Bus echoes `com.microsoft:session-filter`
with the session it chose), its target and its properties (`com.microsoft:locked-until-utc`).

[Source: `std/amqp.xo:1113`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1113)

#### Receiver.issue_credit {#Receiver.issue_credit}

```xo
pub fn (r: Receiver) issue_credit(n: Int) -> () ! AmqpErr uses (net.dial, clock)
```

Grants the peer `n` more credit (a Flow with the link credit raised by `n`). With
`ReceiverOptions.credit` 0 this is the only credit the link has.

[Source: `std/amqp.xo:1125`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1125)

#### Receiver.drain {#Receiver.drain}

```xo
pub fn (r: Receiver) drain(timeout_ms: Int = 0) -> List[Delivery] ! AmqpErr uses (net.dial, clock)
```

Asks the peer to use up or give up the credit (a Flow with `drain` set), waits for its answer and
returns every delivery that arrived before it, oldest first; the link then has no credit.
`timeout_ms` bounds the wait (0 for none; it needs `ConnOptions.clock`).

[Source: `std/amqp.xo:1133`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1133)

#### Receiver.accept {#Receiver.accept}

```xo
pub fn (r: Receiver) accept(d: Delivery) -> () ! AmqpErr uses (net.dial, clock)
```

Settles the delivery with the outcome. With `ReceiverSettleMode.Second` the outcome is sent
unsettled and the call waits for the peer's settlement: a peer that refuses it (a Rejected state
with an error, such as Service Bus's `com.microsoft:message-lock-lost`) makes the call `Peer`.

[Source: `std/amqp.xo:1142`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1142)

#### Receiver.reject {#Receiver.reject}

```xo
pub fn (r: Receiver) reject(d: Delivery, error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:1146`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1146)

#### Receiver.release {#Receiver.release}

```xo
pub fn (r: Receiver) release(d: Delivery) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:1150`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1150)

#### Receiver.modify {#Receiver.modify}

```xo
pub fn (r: Receiver) modify(d: Delivery, delivery_failed: Bool = true, undeliverable_here: Bool = false, annotations: List[(Str, Value)] = []) -> () ! AmqpErr uses (net.dial, clock)
```

`annotations` are the Modified outcome's message-annotations to apply (Go's properties to modify;
the keys are symbols).

[Source: `std/amqp.xo:1156`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1156)

#### Receiver.close {#Receiver.close}

```xo
pub fn (r: Receiver) close(error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Detaches the link (with `closed` set) and waits for the peer's Detach.

[Source: `std/amqp.xo:1165`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1165)

## Functions

### encode {#encode}

```xo
pub fn encode(v: Value) -> Bytes ! AmqpErr
```

The encoding of v with the smallest constructors go-amqp's encoder picks
(smalluint, list8, str8 and so on).

[Source: `std/amqp.xo:70`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L70)

### decode {#decode}

```xo
pub fn decode(b: Bytes) -> (Value, Int) ! AmqpErr
```

The value at the start of b and the number of bytes it took.

[Source: `std/amqp.xo:75`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L75)

### encode_frame {#encode_frame}

```xo
pub fn encode_frame(f: Frame) -> Bytes ! AmqpErr
```

The frame as bytes: the 8 byte header (size, data offset 2, type 0 for
AMQP and 1 for SASL, channel) and the body.

[Source: `std/amqp.xo:290`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L290)

### decode_frame {#decode_frame}

```xo
pub fn decode_frame(b: Bytes, max_size: Int = 4294967295) -> (Frame, Int) ! AmqpErr
```

The frame at the start of b and the bytes it took; `max_size` is the
largest frame size accepted (a larger one is a Decode error).

[Source: `std/amqp.xo:315`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L315)

### dial {#dial}

```xo
pub fn dial(net: Net, addr: Str, opts: ConnOptions = ConnOptions{}) -> Connection ! AmqpErr uses (net.dial, clock)
```

Connects to `addr` (`host:port`, `amqp://host[:port]` or `amqps://host[:port]`; ports default
to 5672 and 5671; amqps runs TLS first), runs the SASL exchange when `opts.sasl` is not `None`,
and exchanges the Open frames.

[Source: `std/amqp.xo:476`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L476)

### sym_keys {#sym_keys}

```xo
fn sym_keys(p: List[(Value, Value)]) -> List[(Value, Value)]
```

The message as the bytes of a transfer's payload.
An annotations map (delivery-annotations, message-annotations, footer) with each str key written as a
sym: AMQP 3.2.10 keys an annotation by symbol or ulong, and go-amqp's Annotations reads a str key as a
Go string and writes it back as a symbol (task #1369).

[Source: `std/amqp.xo:712`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L712)

### encode_message {#encode_message}

```xo
pub fn encode_message(m: Message) -> Bytes ! AmqpErr
```

[Source: `std/amqp.xo:723`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L723)

### decode_message {#decode_message}

```xo
pub fn decode_message(b: Bytes) -> Message ! AmqpErr
```

The message in b (all of it); a section out of the specification's order is accepted, a repeated
header or properties section, or body sections of two kinds or a second value section, is a
Decode error. Departures from go-amqp, which accepts these (keeping the last header, properties
and value, and every data and sequence section): those errors; a str or sym that is not UTF-8
(go-amqp keeps the bytes); a section descriptor in the ulong form is its whole code (go-amqp reads
its last byte). std/amqp also decodes what go-amqp cannot: char and the decimals, a described
value in any place, a list, map or binary map key, a header or properties field in any integer
encoding (TestAmqpFuzz, task #115).

[Source: `std/amqp.xo:793`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L793)

### cbs_put_token {#cbs_put_token}

```xo
pub fn cbs_put_token(c: Connection, s: Session, audience: Str, token: Str, token_type: Str = "servicebus.windows.net:sastoken", expiry_ms: Int = 0, expiration: Value? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Authorizes the connection with a token: sends a `put-token` request on a `$cbs` sender and reads the
answer on a `$cbs` receiver (reply address `cbs`), then detaches both links. `token_type` is
`servicebus.windows.net:sastoken` for a SAS token and `jwt` for an Entra ID one. A status code
outside 200 to 299 is `Peer` with the condition `amqp:unauthorized-access` and the description the
server gave. `expiry_ms` (milliseconds since the Unix epoch) is sent as `expiration` when not 0.
`expiration`, when given, is sent as the `expiration` property as it is and wins over `expiry_ms` (Go's clients send
a string of Unix seconds).

[Source: `std/amqp.xo:1176`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1176)

### enc_err {#enc_err}

```xo
fn enc_err(msg: Str) -> AmqpErr
```

[Source: `std/amqp.xo:1199`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1199)

### dec_err {#dec_err}

```xo
fn dec_err(msg: Str) -> AmqpErr
```

[Source: `std/amqp.xo:1201`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1201)

### be {#be}

```xo
fn be(out: BytesBuilder, v: Int, n: Int) -> BytesBuilder
```

[Source: `std/amqp.xo:1203`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1203)

### put_code {#put_code}

```xo
fn put_code(out: BytesBuilder, c: Int) -> BytesBuilder
```

[Source: `std/amqp.xo:1213`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1213)

### put_var {#put_var}

```xo
fn put_var(out: BytesBuilder, code8: Int, code32: Int, b: Bytes) -> BytesBuilder
```

A variable length value (binary, string, symbol): code8 for up to 255
bytes, else code32.

[Source: `std/amqp.xo:1221`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1221)

### put_value {#put_value}

```xo
fn put_value(out: BytesBuilder, v: Value) -> BytesBuilder ! AmqpErr
```

[Source: `std/amqp.xo:1232`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1232)

### u64_int {#u64_int}

```xo
fn u64_int(x: UInt64) -> Int
```

u64's bits as an Int (wrapping above 2^63).

[Source: `std/amqp.xo:1337`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1337)

### kind {#kind}

```xo
fn kind(v: Value) -> Int
```

The kind of an array element: the constructor family.

[Source: `std/amqp.xo:1340`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1340)

### small {#small}

```xo
fn small(v: Value) -> Bool
```

The integer of an element, for the width choice.

[Source: `std/amqp.xo:1369`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1369)

### put_array {#put_array}

```xo
fn put_array(out: BytesBuilder, items: List[Value]) -> BytesBuilder ! AmqpErr
```

An array (go-amqp's arrayX Marshal): one constructor for all elements,
the narrow form when every element fits it.

[Source: `std/amqp.xo:1381`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1381)

### put_byte_of {#put_byte_of}

```xo
fn put_byte_of(out: BytesBuilder, v: Value) -> BytesBuilder
```

[Source: `std/amqp.xo:1509`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1509)

### put_int_body {#put_int_body}

```xo
fn put_int_body(out: BytesBuilder, v: Value, n: Int) -> BytesBuilder
```

The big endian body (n bytes) of an integer-like element.

[Source: `std/amqp.xo:1519`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1519)

### fixed_bytes {#fixed_bytes}

```xo
fn fixed_bytes(v: Value) -> Bytes
```

[Source: `std/amqp.xo:1539`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1539)

### var_bytes {#var_bytes}

```xo
fn var_bytes(v: Value) -> Bytes
```

[Source: `std/amqp.xo:1547`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1547)

### need {#need}

```xo
fn need(b: Bytes, pos: Int, n: Int) -> () ! AmqpErr
```

[Source: `std/amqp.xo:1556`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1556)

### get_be {#get_be}

```xo
fn get_be(b: Bytes, pos: Int, n: Int) -> Int
```

[Source: `std/amqp.xo:1563`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1563)

### get_signed {#get_signed}

```xo
fn get_signed(b: Bytes, pos: Int, n: Int) -> Int
```

A signed value of n bytes.

[Source: `std/amqp.xo:1572`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1572)

### composite_fields {#composite_fields}

```xo
fn composite_fields(c: Int) -> Int
```

The number of fields of a composite type whose descriptor code is c
and that a value may carry (error, the delivery states, the lifetime
policies), -1 for any other code.

[Source: `std/amqp.xo:1584`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1584)

### get_value {#get_value}

```xo
fn get_value(b: Bytes, pos: Int, depth: Int) -> (Value, Int) ! AmqpErr
```

The value at pos and the position after it.

[Source: `std/amqp.xo:1598`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1598)

### hex2 {#hex2}

```xo
fn hex2(c: Int) -> Str
```

[Source: `std/amqp.xo:1739`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1739)

### get_body {#get_body}

```xo
fn get_body(b: Bytes, ec: Int, q: Int, end: Int, depth: Int) -> (Value, Int) ! AmqpErr
```

An element of an array with constructor ec at q (ending by end).

[Source: `std/amqp.xo:1745`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1745)

### fixed_width {#fixed_width}

```xo
fn fixed_width(c: Int) -> Int
```

The body width of a fixed width constructor, or -1.

[Source: `std/amqp.xo:1793`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1793)

### fixed_value {#fixed_value}

```xo
fn fixed_value(b: Bytes, c: Int, p: Int) -> Value
```

[Source: `std/amqp.xo:1802`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1802)

### vnull {#vnull}

```xo
fn vnull() -> Value
```

[Source: `std/amqp.xo:1826`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1826)

### vstr {#vstr}

```xo
fn vstr(s: Str) -> Value
```

[Source: `std/amqp.xo:1828`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1828)

### vsym {#vsym}

```xo
fn vsym(s: Str) -> Value
```

[Source: `std/amqp.xo:1832`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1832)

### vu32 {#vu32}

```xo
fn vu32(x: UInt32) -> Value
```

[Source: `std/amqp.xo:1836`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1836)

### vint32d {#vint32d}

```xo
fn vint32d(x: Int, d: Int) -> Value
```

A uint that is null when it equals its default.

[Source: `std/amqp.xo:1839`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1839)

### vu32o {#vu32o}

```xo
fn vu32o(x: UInt32?) -> Value
```

[Source: `std/amqp.xo:1843`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1843)

### vbool {#vbool}

```xo
fn vbool(b: Bool) -> Value
```

[Source: `std/amqp.xo:1850`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1850)

### vbin {#vbin}

```xo
fn vbin(b: Bytes) -> Value
```

[Source: `std/amqp.xo:1854`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1854)

### vsyms {#vsyms}

```xo
fn vsyms(xs: List[Str]) -> Value
```

go-amqp's MultiSymbol: nothing for none, one symbol for one, else an array.

[Source: `std/amqp.xo:1859`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1859)

### vmap {#vmap}

```xo
fn vmap(xs: List[(Str, Value)], symbol_keys: Bool) -> Value
```

[Source: `std/amqp.xo:1867`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1867)

### composite {#composite}

```xo
fn composite(code: Int, fields: List[Value]) -> Value
```

A described list, trailing nulls trimmed (an empty list is list0).

[Source: `std/amqp.xo:1878`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1878)

### error_value {#error_value}

```xo
fn error_value(e: WireError) -> Value
```

[Source: `std/amqp.xo:1891`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1891)

### error_opt {#error_opt}

```xo
fn error_opt(e: WireError?) -> Value
```

[Source: `std/amqp.xo:1895`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1895)

### state_value {#state_value}

```xo
fn state_value(s: DeliveryState) -> Value
```

[Source: `std/amqp.xo:1902`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1902)

### state_opt {#state_opt}

```xo
fn state_opt(s: DeliveryState?) -> Value
```

[Source: `std/amqp.xo:1914`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1914)

### source_opt {#source_opt}

```xo
fn source_opt(s: Source?) -> Value
```

[Source: `std/amqp.xo:1921`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1921)

### target_opt {#target_opt}

```xo
fn target_opt(t: Target?) -> Value
```

[Source: `std/amqp.xo:1934`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1934)

### role_value {#role_value}

```xo
fn role_value(r: Role) -> Value
```

[Source: `std/amqp.xo:1946`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1946)

### ssm_value {#ssm_value}

```xo
fn ssm_value(m: SenderSettleMode?) -> Value
```

[Source: `std/amqp.xo:1953`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1953)

### rsm_value {#rsm_value}

```xo
fn rsm_value(m: ReceiverSettleMode?) -> Value
```

[Source: `std/amqp.xo:1962`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1962)

### unsettled_value {#unsettled_value}

```xo
fn unsettled_value(xs: List[(Bytes, DeliveryState?)]) -> Value
```

[Source: `std/amqp.xo:1970`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1970)

### body_value {#body_value}

```xo
fn body_value(b: FrameBody) -> Value
```

[Source: `std/amqp.xo:1977`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1977)

### is_sasl {#is_sasl}

```xo
fn is_sasl(b: FrameBody) -> Bool
```

[Source: `std/amqp.xo:2041`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2041)

### in_range {#in_range}

```xo
fn in_range(name: Str, x: Int, hi: Int) -> () ! AmqpErr
```

[Source: `std/amqp.xo:2052`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2052)

### check_ranges {#check_ranges}

```xo
fn check_ranges(b: FrameBody) -> () ! AmqpErr
```

[Source: `std/amqp.xo:2057`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2057)

### at {#at}

```xo
fn at(items: List[Value], i: Int) -> Value
```

[Source: `std/amqp.xo:2088`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2088)

### want_str {#want_str}

```xo
fn want_str(v: Value) -> Str ! AmqpErr
```

[Source: `std/amqp.xo:2092`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2092)

### want_u32 {#want_u32}

```xo
fn want_u32(v: Value, d: UInt32) -> UInt32 ! AmqpErr
```

[Source: `std/amqp.xo:2101`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2101)

### want_u32o {#want_u32o}

```xo
fn want_u32o(v: Value) -> UInt32? ! AmqpErr
```

[Source: `std/amqp.xo:2111`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2111)

### want_bool {#want_bool}

```xo
fn want_bool(v: Value) -> Bool ! AmqpErr
```

[Source: `std/amqp.xo:2118`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2118)

### want_bin {#want_bin}

```xo
fn want_bin(v: Value) -> Bytes ! AmqpErr
```

[Source: `std/amqp.xo:2126`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2126)

### want_syms {#want_syms}

```xo
fn want_syms(v: Value) -> List[Str] ! AmqpErr
```

[Source: `std/amqp.xo:2134`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2134)

### want_smap {#want_smap}

```xo
fn want_smap(v: Value) -> List[(Str, Value)] ! AmqpErr
```

[Source: `std/amqp.xo:2151`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2151)

### want_role {#want_role}

```xo
fn want_role(v: Value) -> Role ! AmqpErr
```

[Source: `std/amqp.xo:2163`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2163)

### want_ssm {#want_ssm}

```xo
fn want_ssm(v: Value) -> SenderSettleMode? ! AmqpErr
```

[Source: `std/amqp.xo:2167`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2167)

### want_rsm {#want_rsm}

```xo
fn want_rsm(v: Value) -> ReceiverSettleMode? ! AmqpErr
```

[Source: `std/amqp.xo:2180`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2180)

### parts {#parts}

```xo
fn parts(v: Value) -> (Int, List[Value]) ! AmqpErr
```

The code and fields of a described list.

[Source: `std/amqp.xo:2193`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2193)

### want_error {#want_error}

```xo
fn want_error(v: Value) -> WireError? ! AmqpErr
```

[Source: `std/amqp.xo:2205`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2205)

### want_state {#want_state}

```xo
fn want_state(v: Value) -> DeliveryState? ! AmqpErr
```

[Source: `std/amqp.xo:2216`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2216)

### want_source {#want_source}

```xo
fn want_source(v: Value) -> Source? ! AmqpErr
```

[Source: `std/amqp.xo:2245`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2245)

### want_target {#want_target}

```xo
fn want_target(v: Value) -> Target? ! AmqpErr
```

[Source: `std/amqp.xo:2261`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2261)

### want_unsettled {#want_unsettled}

```xo
fn want_unsettled(v: Value) -> List[(Bytes, DeliveryState?)] ! AmqpErr
```

[Source: `std/amqp.xo:2276`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2276)

### want_ulong {#want_ulong}

```xo
fn want_ulong(v: Value) -> UInt64 ! AmqpErr
```

[Source: `std/amqp.xo:2288`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2288)

### want_ushort {#want_ushort}

```xo
fn want_ushort(v: Value, d: UInt16) -> UInt16 ! AmqpErr
```

[Source: `std/amqp.xo:2297`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2297)

### want_int {#want_int}

```xo
fn want_int(v: Value, d: Int) -> Int ! AmqpErr
```

An unsigned wire integer (ubyte, ushort, uint or ulong) as an Int, d when null.

[Source: `std/amqp.xo:2307`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2307)

### want_millis {#want_millis}

```xo
fn want_millis(v: Value) -> Int ! AmqpErr
```

[Source: `std/amqp.xo:2322`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2322)

### body_of {#body_of}

```xo
fn body_of(c: Int, f: List[Value], rest: Bytes) -> FrameBody ! AmqpErr
```

[Source: `std/amqp.xo:2330`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2330)

### net_err {#net_err}

```xo
fn net_err(e: NetErr) -> AmqpErr
```

[Source: `std/amqp.xo:2405`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2405)

### proto_err {#proto_err}

```xo
fn proto_err(msg: Str) -> AmqpErr
```

[Source: `std/amqp.xo:2407`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2407)

### t_read {#t_read}

```xo
fn t_read(l: Transport, max: Int) -> Bytes? ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2409`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2409)

### t_write {#t_write}

```xo
fn t_write(l: Transport, data: Bytes) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2416`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2416)

### t_close {#t_close}

```xo
fn t_close(l: Transport)
```

[Source: `std/amqp.xo:2423`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2423)

### parse_addr {#parse_addr}

```xo
fn parse_addr(addr: Str) -> (Str, Str, Bool)
```

The host, `host:port` and whether TLS is used, from `host:port`, `amqp://...` or `amqps://...`.

[Source: `std/amqp.xo:2431`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2431)

### t_read_dl {#t_read_dl}

```xo
fn t_read_dl(l: Transport, k: Clock, at: Time?, max: Int) -> Bytes? ! NetErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2455`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2455)

### first_of {#first_of}

```xo
fn first_of(a: Int, b: Int) -> Int
```

The earlier of two deadlines in Unix milliseconds, 0 meaning none.

[Source: `std/amqp.xo:2469`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2469)

### heartbeat_frame {#heartbeat_frame}

```xo
fn heartbeat_frame() -> Frame
```

[Source: `std/amqp.xo:2475`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2475)

### fill {#fill}

```xo
fn fill(var c: ConnState, n: Int) -> () ! AmqpErr uses (net.dial, clock)
```

Reads until at least n bytes are buffered. With a clock it also gives up after `timeout_ms`
without bytes, sends an empty frame at half the peer's idle timeout and fails when the peer
sent nothing for our idle timeout.

[Source: `std/amqp.xo:2480`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2480)

### take {#take}

```xo
fn take(var c: ConnState, n: Int) -> Bytes ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2526`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2526)

### st_send {#st_send}

```xo
fn st_send(var c: ConnState, f: Frame) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2533`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2533)

### read_frame {#read_frame}

```xo
fn read_frame(var c: ConnState) -> Frame ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2547`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2547)

### st_recv {#st_recv}

```xo
fn st_recv(var c: ConnState) -> Frame ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2557`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2557)

### proto_header {#proto_header}

```xo
fn proto_header(kind: Int) -> Bytes
```

[Source: `std/amqp.xo:2567`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2567)

### exchange_header {#exchange_header}

```xo
fn exchange_header(var c: ConnState, kind: Int) -> () ! AmqpErr uses (net.dial, clock)
```

Sends our protocol header and checks the peer answers with the same one.

[Source: `std/amqp.xo:2578`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2578)

### run_sasl {#run_sasl}

```xo
fn run_sasl(var c: ConnState, sasl: Sasl, hostname: Str) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2587`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2587)

### xoauth2_bearer_ok {#xoauth2_bearer_ok}

```xo
fn xoauth2_bearer_ok(b: Str) -> Bool
```

go-amqp's check of an XOAUTH2 bearer: non-empty, every byte printable ASCII (0x20 to 0x7e).

[Source: `std/amqp.xo:2656`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2656)

### hex_code {#hex_code}

```xo
fn hex_code(n: Int) -> Str
```

Go's %#00x of a sasl-code: 0x1, 0x2 and so on.

[Source: `std/amqp.xo:2665`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2665)

### handshake {#handshake}

```xo
fn handshake(var c: ConnState, opts: ConnOptions, hostname: Str) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2667`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2667)

### st_close {#st_close}

```xo
fn st_close(var c: ConnState, error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2694`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2694)

### st_abort {#st_abort}

```xo
fn st_abort(var c: ConnState)
```

[Source: `std/amqp.xo:2722`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2722)

### begin_send {#begin_send}

```xo
fn begin_send(var c: ConnState, ch: Int, opts: SessionOptions) -> () ! AmqpErr uses (net.dial, clock)
```

Sends the Begin on channel `ch` and reserves the channel (in the same critical section that
picked it, so concurrent begins get distinct channels); a failure gives it back.

[Source: `std/amqp.xo:2729`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2729)

### release_channel {#release_channel}

```xo
fn release_channel(var c: ConnState, ch: Int)
```

[Source: `std/amqp.xo:2740`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2740)

### begin_send_frame {#begin_send_frame}

```xo
fn begin_send_frame(var c: ConnState, ch: Int, opts: SessionOptions) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2744`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2744)

### begin_done {#begin_done}

```xo
fn begin_done(var c: ConnState, ch: Int, b: Begin, opts: SessionOptions) -> Session
```

[Source: `std/amqp.xo:2751`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2751)

### pending_take {#pending_take}

```xo
fn pending_take(var c: ConnState, ch: Int, want_begin: Bool) -> Frame?
```

Takes the first queued frame on channel `ch` that is a Begin (`want_begin`) or an End.

[Source: `std/amqp.xo:2765`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2765)

### step_begin {#step_begin}

```xo
fn step_begin(var c: ConnState, ch: Int, opts: SessionOptions) -> Session? ! AmqpErr uses (net.dial, clock)
```

Waits (with the reader task) for the peer's Begin on `ch`.

[Source: `std/amqp.xo:2784`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2784)

### free_channel {#free_channel}

```xo
fn free_channel(c: ConnState) -> Int ! AmqpErr
```

[Source: `std/amqp.xo:2817`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2817)

### st_begin {#st_begin}

```xo
fn st_begin(var c: ConnState, opts: SessionOptions = SessionOptions{}) -> Session ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2824`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2824)

### st_begin_on {#st_begin_on}

```xo
fn st_begin_on(var c: ConnState, ch: Int, opts: SessionOptions) -> Session ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2835`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2835)

### step_end_session {#step_end_session}

```xo
fn step_end_session(var c: ConnState, s: Session) -> Bool? ! AmqpErr uses (net.dial, clock)
```

Waits (with the reader task) for the peer's End of session `s`.

[Source: `std/amqp.xo:2871`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2871)

### st_end_session {#st_end_session}

```xo
fn st_end_session(var c: ConnState, s: Session, error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:2891`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2891)

### mux_loop {#mux_loop}

```xo
fn mux_loop(c: Connection, k: Clock, link: Transport, start: Bytes, idle: Int, peer: Int, max_frame: Int) uses (net.dial, clock)
```

The reader task of a connection with a keepalive: it owns the transport read (the lock is held
only to apply a frame, never while waiting for bytes), keeps a heartbeat going, fails the
connection when the peer is silent, and wakes the calls waiting on their own channels.
On the way out it hands the unused bytes back to the connection.

[Source: `std/amqp.xo:2925`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L2925)

### mux_exit {#mux_exit}

```xo
fn mux_exit(c: Connection, why: AmqpErr?, rest: Bytes)
```

The reader task's last act: records why it stopped (a quiet stop after Close is no failure),
hands the unused bytes back and wakes everyone.

[Source: `std/amqp.xo:3020`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3020)

### vtext {#vtext}

```xo
fn vtext(s: Str?) -> Value
```

[Source: `std/amqp.xo:3034`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3034)

### vsymo {#vsymo}

```xo
fn vsymo(s: Str?) -> Value
```

[Source: `std/amqp.xo:3041`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3041)

### vtime {#vtime}

```xo
fn vtime(t: Int?) -> Value
```

[Source: `std/amqp.xo:3048`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3048)

### section {#section}

```xo
fn section(code: Int, v: Value) -> Value
```

[Source: `std/amqp.xo:3055`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3055)

### put_section {#put_section}

```xo
fn put_section(out: BytesBuilder, code: Int, v: Value) -> BytesBuilder ! AmqpErr
```

[Source: `std/amqp.xo:3059`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3059)

### want_pairs {#want_pairs}

```xo
fn want_pairs(v: Value) -> List[(Value, Value)] ! AmqpErr
```

[Source: `std/amqp.xo:3063`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3063)

### want_strv {#want_strv}

```xo
fn want_strv(v: Value) -> Str? ! AmqpErr
```

[Source: `std/amqp.xo:3070`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3070)

### want_timev {#want_timev}

```xo
fn want_timev(v: Value) -> Int? ! AmqpErr
```

[Source: `std/amqp.xo:3079`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3079)

### m32 {#m32}

```xo
fn m32(x: Int) -> Int
```

[Source: `std/amqp.xo:3087`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3087)

### u32w {#u32w}

```xo
fn u32w(x: Int) -> UInt32
```

[Source: `std/amqp.xo:3089`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3089)

### ss_idx {#ss_idx}

```xo
fn ss_idx(c: ConnState, ch: Int) -> Int
```

[Source: `std/amqp.xo:3091`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3091)

### lk_remote {#lk_remote}

```xo
fn lk_remote(c: ConnState, ch: Int, h: Int) -> Int
```

[Source: `std/amqp.xo:3100`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3100)

### lk_named {#lk_named}

```xo
fn lk_named(c: ConnState, ch: Int, name: Str) -> Int
```

[Source: `std/amqp.xo:3109`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3109)

### put_link {#put_link}

```xo
fn put_link(var c: ConnState, l: LinkState)
```

[Source: `std/amqp.xo:3118`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3118)

### put_sess {#put_sess}

```xo
fn put_sess(var c: ConnState, i: Int, z: SessState)
```

[Source: `std/amqp.xo:3120`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3120)

### frame_on {#frame_on}

```xo
fn frame_on(ch: Int, body: FrameBody) -> Frame
```

[Source: `std/amqp.xo:3122`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3122)

### send_session_flow {#send_session_flow}

```xo
fn send_session_flow(var c: ConnState, i: Int) -> () ! AmqpErr uses (net.dial, clock)
```

A session Flow after the incoming window was used up.

[Source: `std/amqp.xo:3127`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3127)

### send_link_flow {#send_link_flow}

```xo
fn send_link_flow(var c: ConnState, id: Int, drain: Bool = false) -> () ! AmqpErr uses (net.dial, clock)
```

A link Flow granting the receiver's credit.

[Source: `std/amqp.xo:3136`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3136)

### peer_err {#peer_err}

```xo
fn peer_err(e: WireError?, what: Str) -> AmqpErr
```

[Source: `std/amqp.xo:3145`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3145)

### notify_waiters {#notify_waiters}

```xo
fn notify_waiters(var c: ConnState)
```

Wakes every call waiting for a frame to be applied. The caller holds the lock.

[Source: `std/amqp.xo:3153`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3153)

### await_cond {#await_cond}

```xo
fn await_cond[R](c: Connection, timeout_ms: Int, step: fn(var ConnState) -> R? ! AmqpErr uses (net.dial, clock)) -> R ! AmqpErr uses (net.dial, clock)
```

Runs `step` under the lock until it returns a value. A step that is not done registers the call
as a waiter (with the reader task running: the call then waits on its own channel, outside the
lock, with its own deadline) or reads and applies one frame itself (no reader task). A step
must be safe to run again. `timeout_ms` bounds the whole wait, 0 for none.

[Source: `std/amqp.xo:3165`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3165)

### pump {#pump}

```xo
fn pump(var c: ConnState) -> () ! AmqpErr uses (net.dial, clock)
```

Reads one frame (queued ones first) and applies it to the sessions and links.

[Source: `std/amqp.xo:3242`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3242)

### apply_frame {#apply_frame}

```xo
fn apply_frame(var c: ConnState, f: Frame) -> () ! AmqpErr uses (net.dial, clock)
```

Applies one frame to the sessions and links (the reader task calls it under the lock).

[Source: `std/amqp.xo:3249`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3249)

### take_pending {#take_pending}

```xo
fn take_pending(var c: ConnState) -> Frame
```

[Source: `std/amqp.xo:3456`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3456)

### send_link_flow_sender {#send_link_flow_sender}

```xo
fn send_link_flow_sender(var c: ConnState, id: Int) -> () ! AmqpErr uses (net.dial, clock)
```

A sender's Flow in answer to the peer's echo request.

[Source: `std/amqp.xo:3463`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3463)

### check_link {#check_link}

```xo
fn check_link(c: ConnState, id: Int) -> () ! AmqpErr
```

Fails when the link, its session or the connection is gone.

[Source: `std/amqp.xo:3473`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3473)

### new_link {#new_link}

```xo
fn new_link(var c: ConnState, s: Session, name: Str, role: Role) -> Int ! AmqpErr
```

[Source: `std/amqp.xo:3482`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3482)

### grant_credit {#grant_credit}

```xo
fn grant_credit(var c: ConnState, id: Int, n: Int) -> () ! AmqpErr uses (net.dial, clock)
```

Sets the receiver's outstanding credit to n and tells the peer.

[Source: `std/amqp.xo:3496`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3496)

### tag_bytes {#tag_bytes}

```xo
fn tag_bytes(n: Int) -> Bytes
```

[Source: `std/amqp.xo:3503`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3503)

### transfer_frame {#transfer_frame}

```xo
fn transfer_frame(l: LinkState, id: Int, tag: Bytes, first: Bool, settled: Bool, more: Bool, payload: Bytes, fmt: Int = 0) -> Frame
```

[Source: `std/amqp.xo:3509`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3509)

### st_new_sender {#st_new_sender}

```xo
fn st_new_sender(var c: ConnState, s: Session, target: Str, opts: SenderOptions) -> Int ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3516`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3516)

### st_new_receiver {#st_new_receiver}

```xo
fn st_new_receiver(var c: ConnState, s: Session, source: Str, opts: ReceiverOptions) -> Int ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3528`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3528)

### step_attached {#step_attached}

```xo
fn step_attached(var c: ConnState, id: Int) -> Bool? ! AmqpErr uses (net.dial, clock)
```

Waits for the peer's Attach of link `id`.

[Source: `std/amqp.xo:3548`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3548)

### step_send_begin {#step_send_begin}

```xo
fn step_send_begin(var c: ConnState, id: Int, size: Int, fmt: Int) -> (Int, Bytes, Int)? ! AmqpErr uses (net.dial, clock)
```

Takes the session's send turn once the link has credit. Returns the transfer id, the tag and
the payload bytes per frame.

[Source: `std/amqp.xo:3557`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3557)

### step_send_chunk {#step_send_chunk}

```xo
fn step_send_chunk(var c: ConnState, id: Int, tid: Int, tag: Bytes, chunk: Int, payload: Bytes, off: Int, settled: Bool, fmt: Int) -> Int? ! AmqpErr uses (net.dial, clock)
```

Sends the frame of the payload that starts at `off` once the peer's window allows it; returns
where the next one starts.

[Source: `std/amqp.xo:3579`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3579)

### st_send_done {#st_send_done}

```xo
fn st_send_done(var c: ConnState, id: Int)
```

Ends the send turn (the delivery counted as sent with its last frame,
step_send_chunk).

[Source: `std/amqp.xo:3609`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3609)

### step_result {#step_result}

```xo
fn step_result(var c: ConnState, id: Int, tid: Int) -> DeliveryState?? ! AmqpErr uses (net.dial, clock)
```

Waits for the peer's outcome of transfer `tid`.

[Source: `std/amqp.xo:3618`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3618)

### step_receive {#step_receive}

```xo
fn step_receive(var c: ConnState, id: Int) -> Delivery? ! AmqpErr uses (net.dial, clock)
```

One pass over a receiver: the next delivery, topping up credit as it goes.

[Source: `std/amqp.xo:3635`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3635)

### st_issue_credit {#st_issue_credit}

```xo
fn st_issue_credit(var c: ConnState, id: Int, n: Int) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3658`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3658)

### st_drain_begin {#st_drain_begin}

```xo
fn st_drain_begin(var c: ConnState, id: Int) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3666`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3666)

### step_drained {#step_drained}

```xo
fn step_drained(var c: ConnState, id: Int) -> List[Delivery]? ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3674`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3674)

### st_settle {#st_settle}

```xo
fn st_settle(var c: ConnState, id: Int, d: Delivery, state: DeliveryState) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3684`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3684)

### step_ack {#step_ack}

```xo
fn step_ack(var c: ConnState, id: Int, did: Int) -> DeliveryState?? ! AmqpErr uses (net.dial, clock)
```

The peer's answer to the unsettled disposition of delivery `did` (mode Second).

[Source: `std/amqp.xo:3700`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3700)

### st_link_close_begin {#st_link_close_begin}

```xo
fn st_link_close_begin(var c: ConnState, id: Int, error: WireError?) -> () ! AmqpErr uses (net.dial, clock)
```

Starts a link's close: sends Detach when the peer has not detached it yet.

[Source: `std/amqp.xo:3721`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3721)

### step_detached {#step_detached}

```xo
fn step_detached(var c: ConnState, id: Int) -> Bool? ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3729`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3729)

### fin_unit {#fin_unit}

```xo
fn fin_unit(e: AmqpErr?) -> () ! AmqpErr
```

[Source: `std/amqp.xo:3735`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3735)

### fin {#fin}

```xo
fn fin[T](v: T?, e: AmqpErr?) -> T ! AmqpErr
```

[Source: `std/amqp.xo:3742`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3742)

### locked {#locked}

```xo
fn locked[R](c: Connection, f: fn(var ConnState) -> R ! AmqpErr uses (net.dial, clock)) -> R ! AmqpErr uses (net.dial, clock)
```

Runs `f` on the state under the lock; its error travels out of `with` as a value because the
state keeps the call's writes when it fails.

[Source: `std/amqp.xo:3756`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3756)

### link_close {#link_close}

```xo
fn link_close(c: Connection, id: Int, error: WireError?) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3766`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3766)

### settle {#settle}

```xo
fn settle(r: Receiver, d: Delivery, state: DeliveryState) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3776`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3776)

### cbs_exchange {#cbs_exchange}

```xo
fn cbs_exchange(snd: Sender, rcv: Receiver, req: Message) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:3801`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L3801)
