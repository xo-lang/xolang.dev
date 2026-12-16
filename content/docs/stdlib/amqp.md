---
title: "std/amqp"
linkTitle: "amqp"
description: "AMQP 1.0 (ISO/IEC 19464, OASIS), a port of github.com/Azure/go-amqp v1.7.0."
toc: true
module: "std/amqp"
source: "https://github.com/xo-lang/xo/blob/main/std/amqp.xo"
generated: "scripts/sync-content.py from `xo doc std/amqp`; edit the doc comments in the Xo repo, not this file"
---
159 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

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
- fn [`encode_message`](#encode_message)
- fn [`decode_message`](#decode_message)
- fn [`cbs_put_token`](#cbs_put_token)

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

[Source: `std/amqp.xo:1051`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1051)

#### Connection.new_receiver {#Connection.new_receiver}

```xo
pub fn (c: Connection) new_receiver(s: Session, source: Str, opts: ReceiverOptions = ReceiverOptions{}) -> Receiver ! AmqpErr uses (net.dial, clock)
```

Attaches a receiving link on session `s` from `source` and grants the initial credit.

[Source: `std/amqp.xo:1059`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1059)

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

[Source: `std/amqp.xo:927`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L927)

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

[Source: `std/amqp.xo:944`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L944)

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

[Source: `std/amqp.xo:956`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L956)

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

[Source: `std/amqp.xo:1000`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1000)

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

[Source: `std/amqp.xo:1014`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1014)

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

[Source: `std/amqp.xo:1034`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1034)

#### Sender.send {#Sender.send}

```xo
pub fn (x: Sender) send(m: Message, settled: Bool = false, message_format: Int = 0) -> DeliveryState? ! AmqpErr uses (net.dial, clock)
```

Sends the message and returns the peer's outcome for it (`Accepted`, `Rejected`, ...), waiting for
link credit, session window and the settlement. With `settled` true the transfer is sent
pre-settled and the result is `None` right away. `message_format` is the Transfer's message-format
(0 for an AMQP message; Azure Service Bus batches use 0x80013700, a message whose data sections are
each an encoded message).

[Source: `std/amqp.xo:1072`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1072)

#### Sender.close {#Sender.close}

```xo
pub fn (x: Sender) close(error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Detaches the link (with `closed` set) and waits for the peer's Detach.

[Source: `std/amqp.xo:1103`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1103)

#### Sender.remote_attach {#Sender.remote_attach}

```xo
pub fn (x: Sender) remote_attach() -> Attach?
```

[Source: `std/amqp.xo:1121`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1121)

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

[Source: `std/amqp.xo:1042`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1042)

#### Receiver.receive {#Receiver.receive}

```xo
pub fn (r: Receiver) receive(timeout_ms: Int = 0) -> Delivery ! AmqpErr uses (net.dial, clock)
```

The next complete message, topping up credit as needed.

[Source: `std/amqp.xo:1108`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1108)

#### Receiver.remote_attach {#Receiver.remote_attach}

```xo
pub fn (r: Receiver) remote_attach() -> Attach?
```

The peer's Attach frame for this link (None until it arrives; `new_receiver` returns after it did):
its source with the filters the peer applied (Service Bus echoes `com.microsoft:session-filter`
with the session it chose), its target and its properties (`com.microsoft:locked-until-utc`).

[Source: `std/amqp.xo:1116`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1116)

#### Receiver.issue_credit {#Receiver.issue_credit}

```xo
pub fn (r: Receiver) issue_credit(n: Int) -> () ! AmqpErr uses (net.dial, clock)
```

Grants the peer `n` more credit (a Flow with the link credit raised by `n`). With
`ReceiverOptions.credit` 0 this is the only credit the link has.

[Source: `std/amqp.xo:1128`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1128)

#### Receiver.drain {#Receiver.drain}

```xo
pub fn (r: Receiver) drain(timeout_ms: Int = 0) -> List[Delivery] ! AmqpErr uses (net.dial, clock)
```

Asks the peer to use up or give up the credit (a Flow with `drain` set), waits for its answer and
returns every delivery that arrived before it, oldest first; the link then has no credit.
`timeout_ms` bounds the wait (0 for none; it needs `ConnOptions.clock`).

[Source: `std/amqp.xo:1136`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1136)

#### Receiver.accept {#Receiver.accept}

```xo
pub fn (r: Receiver) accept(d: Delivery) -> () ! AmqpErr uses (net.dial, clock)
```

Settles the delivery with the outcome. With `ReceiverSettleMode.Second` the outcome is sent
unsettled and the call waits for the peer's settlement: a peer that refuses it (a Rejected state
with an error, such as Service Bus's `com.microsoft:message-lock-lost`) makes the call `Peer`.

[Source: `std/amqp.xo:1145`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1145)

#### Receiver.reject {#Receiver.reject}

```xo
pub fn (r: Receiver) reject(d: Delivery, error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:1149`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1149)

#### Receiver.release {#Receiver.release}

```xo
pub fn (r: Receiver) release(d: Delivery) -> () ! AmqpErr uses (net.dial, clock)
```

[Source: `std/amqp.xo:1153`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1153)

#### Receiver.modify {#Receiver.modify}

```xo
pub fn (r: Receiver) modify(d: Delivery, delivery_failed: Bool = true, undeliverable_here: Bool = false, annotations: List[(Str, Value)] = []) -> () ! AmqpErr uses (net.dial, clock)
```

`annotations` are the Modified outcome's message-annotations to apply (Go's properties to modify;
the keys are symbols).

[Source: `std/amqp.xo:1159`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1159)

#### Receiver.close {#Receiver.close}

```xo
pub fn (r: Receiver) close(error: WireError? = None) -> () ! AmqpErr uses (net.dial, clock)
```

Detaches the link (with `closed` set) and waits for the peer's Detach.

[Source: `std/amqp.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1168)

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
encoding (TestAmqpFuzz, task #115). A header ttl above 4294967295 ms (the uint range of the
milliseconds type) is refused: go-amqp's encoding.Milliseconds reads any unsigned width into a
time.Duration and truncates it to uint32 (task #2276).

[Source: `std/amqp.xo:796`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L796)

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

[Source: `std/amqp.xo:1179`](https://github.com/xo-lang/xo/blob/main/std/amqp.xo#L1179)
