---
title: "std/amqptest"
linkTitle: "amqptest"
description: "An in-process AMQP 1.0 broker that behaves like Azure Service Bus for the parts a client library uses, for tests."
toc: true
module: "std/amqptest"
source: "https://github.com/xo-lang/xo/blob/main/std/amqptest.xo"
generated: "scripts/sync-content.py from `xo doc std/amqptest`; edit the doc comments in the Xo repo, not this file"
---
166 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`QueueOptions`](#QueueOptions)
- type [`FakeMsg`](#FakeMsg)
- type [`FakeSession`](#FakeSession)
- type [`FakeQueue`](#FakeQueue)
- type [`RuleFilter`](#RuleFilter)
- type [`CorrelationFilter`](#CorrelationFilter)
- type [`FakeFail`](#FakeFail)
- type [`FakePart`](#FakePart)
- type [`FakeHub`](#FakeHub)
- type [`HubOwner`](#HubOwner)
- type [`BrokerState`](#BrokerState)
- type [`Broker`](#Broker)
  - method [`Broker.serve`](#Broker.serve)
  - method [`Broker.queue`](#Broker.queue)
  - method [`Broker.event_hub`](#Broker.event_hub)
  - method [`Broker.event_hub_geo_factor`](#Broker.event_hub_geo_factor)
  - method [`Broker.events`](#Broker.events)
  - method [`Broker.topic`](#Broker.topic)
  - method [`Broker.subscription`](#Broker.subscription)
  - method [`Broker.add_rule`](#Broker.add_rule)
  - method [`Broker.remove_rule`](#Broker.remove_rule)
  - method [`Broker.rules`](#Broker.rules)
  - method [`Broker.put`](#Broker.put)
  - method [`Broker.ready`](#Broker.ready)
  - method [`Broker.locked`](#Broker.locked)
  - method [`Broker.dead_letters`](#Broker.dead_letters)
  - method [`Broker.scheduled`](#Broker.scheduled)
  - method [`Broker.deferred`](#Broker.deferred)
  - method [`Broker.tokens`](#Broker.tokens)
  - method [`Broker.attaches`](#Broker.attaches)
  - method [`Broker.reject_token`](#Broker.reject_token)
  - method [`Broker.require_token`](#Broker.require_token)
  - method [`Broker.session_state`](#Broker.session_state)
  - method [`Broker.fail_next`](#Broker.fail_next)
  - method [`Broker.fail`](#Broker.fail)
  - method [`Broker.clear_failures`](#Broker.clear_failures)
  - method [`Broker.slow_management`](#Broker.slow_management)
  - method [`Broker.detach_links`](#Broker.detach_links)
  - method [`Broker.disconnect_all`](#Broker.disconnect_all)
- type [`SvLink`](#SvLink)
- type [`SvSession`](#SvSession)
- type [`SvConn`](#SvConn)
- type [`FakeRule`](#FakeRule)
- type [`SqlNode`](#SqlNode)
- type [`SqlV`](#SqlV)
- type [`SqlFilter`](#SqlFilter)
- fn [`new`](#new)

## Types

### QueueOptions {#QueueOptions}

```xo
pub struct QueueOptions {
  pub sessions: Bool = false
  pub lock_ms: Int = 60000
  pub max_delivery_count: Int = 10
}
```

One entity's settings.

[Source: `std/amqptest.xo:13`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L13)

### FakeMsg {#FakeMsg}

```xo
pub struct FakeMsg {
  pub seq: Int
  pub m: amqp.Message
  pub delivery_count: Int = 0
  pub lock_token: Bytes = b""
  pub locked_until: Int = 0
  pub lock_conn: Int = 0
  pub scheduled_ms: Int = 0
  pub enqueued_ms: Int = 0
  pub session: Str = ""
  pub deferred: Bool = false
  pub dead_reason: Str = ""
  pub dead_description: Str = ""
  pub gone: Bool = false
}
```

A message held by a queue. Internal: use the Broker's methods.

[Source: `std/amqptest.xo:23`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L23)

### FakeSession {#FakeSession}

```xo
pub struct FakeSession {
  pub id: Str
  pub state: Bytes = b""
  pub locked_until: Int = 0
  pub owner: Int = 0
  pub updated_ms: Int = 0
}
```

A session of a session enabled queue. Internal.

[Source: `std/amqptest.xo:43`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L43)

### FakeQueue {#FakeQueue}

```xo
pub struct FakeQueue {
  pub name: Str
  pub opts: QueueOptions
  pub is_topic: Bool = false
  pub msgs: List[FakeMsg] = []
  pub dead: List[FakeMsg] = []
  pub next_seq: Int = 1
  pub sessions: List[FakeSession] = []
  pub rules: List[FakeRule]? = None
  pub lock_scan_at: Int = 0
  pub gone: Int = 0
  pub first_live: Int = 0
  pub locked_upto: Int = 0
  pub upto_min: Int = 0
}
```

A queue, or a topic's subscription (named `topic/Subscriptions/name`), or a topic (no messages).
Internal.

[Source: `std/amqptest.xo:54`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L54)

### RuleFilter {#RuleFilter}

```xo
pub enum RuleFilter {
  True
  False
  Sql(expr: Str)
  Correlation(c: CorrelationFilter)
}
```

A subscription rule's filter (Service Bus's TrueFilter, FalseFilter,
SqlFilter and CorrelationFilter).

[Source: `std/amqptest.xo:84`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L84)

### CorrelationFilter {#CorrelationFilter}

```xo
pub struct CorrelationFilter {
  pub correlation_id: Str? = None
  pub message_id: Str? = None
  pub to: Str? = None
  pub reply_to: Str? = None
  pub subject: Str? = None
  pub session_id: Str? = None
  pub reply_to_session_id: Str? = None
  pub content_type: Str? = None
  pub properties: List[(Str, amqp.Value)] = []
}
```

A correlation filter: a message matches when every field set here is
equal to its own (`subject` is Service Bus's label, `session_id` the
group id) and every property is one of its application properties
with an equal value.

[Source: `std/amqptest.xo:96`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L96)

### FakeFail {#FakeFail}

```xo
pub struct FakeFail {
  pub op: Str
  pub status: Int
  pub condition: Str
  pub description: Str
  pub left: Int
}
```

An injected failure. Internal.

[Source: `std/amqptest.xo:109`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L109)

### FakePart {#FakePart}

```xo
pub struct FakePart {
  pub events: List[amqp.Message] = []
}
```

One partition of an event hub: the events in order, each with its x-opt annotations. Internal.

[Source: `std/amqptest.xo:121`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L121)

### FakeHub {#FakeHub}

```xo
pub struct FakeHub {
  pub name: Str
  pub groups: List[Str]
  pub parts: List[FakePart]
  pub created_ms: Int
  pub rr: Int = 0
  pub geo_factor: Int = 1
}
```

An event hub (decision 0521). Internal.

[Source: `std/amqptest.xo:126`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L126)

### HubOwner {#HubOwner}

```xo
pub struct HubOwner {
  pub path: Str
  pub key: Str
  pub epoch: Int
}
```

A receiver link that owns a partition of a consumer group at an epoch. Internal.

[Source: `std/amqptest.xo:138`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L138)

### BrokerState {#BrokerState}

```xo
pub struct BrokerState {
  pub queues: List[FakeQueue] = []
  pub hubs: List[FakeHub] = []
  pub owners: List[HubOwner] = []
  pub tokens: List[(Str, Str)] = []
  pub attaches: List[(Str, Str, List[Str])] = []
  pub expiries: List[(Str, Int)] = []
  pub rejected: List[Str] = []
  pub require_token: Bool = false
  pub fails: List[FakeFail] = []
  pub wakes: List[(Int, Chan[Bool])] = []
  pub conns: List[(Int, ServerConn)] = []
  pub next_conn: Int = 1
  pub next_lock: Int = 1
  pub slow_mgmt_ms: Int = 0
  pub gen: Int = 0
  pub detaches: List[(Int, Str, amqp.WireError)] = []
  pub closes: List[(Int, amqp.WireError?)] = []
  pub link_credit: Int = 100000
}
```

The broker's state. Internal.

[Source: `std/amqptest.xo:147`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L147)

### Broker {#Broker}

```xo
pub struct Broker {
  pub st: Mutex[BrokerState]
  pub clock: Clock[clock]
}
```

A broker. A handle: copies share it.

[Source: `std/amqptest.xo:176`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L176)

#### Broker.serve {#Broker.serve}

```xo
pub fn (b: Broker) serve(g: task.Group, l: Listener) uses (net.listen, clock)
```

Serves the connections `l` accepts, each in a task of `g`; returns at once. The tasks end when
`g` is cancelled or `l` is closed.

[Source: `std/amqptest.xo:247`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L247)

#### Broker.queue {#Broker.queue}

```xo
pub fn (b: Broker) queue(name: Str, opts: QueueOptions = QueueOptions{})
```

Declares a queue (a queue is also created, with the defaults, by the first link to it).

[Source: `std/amqptest.xo:301`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L301)

#### Broker.event_hub {#Broker.event_hub}

```xo
pub fn (b: Broker) event_hub(name: Str, partitions: Int, consumer_groups: List[Str] = ["$Default"]) uses clock
```

Declares an event hub with `partitions` partitions (ids "0", "1", ...), receivable by each consumer group
at `hub/ConsumerGroups/cg/Partitions/id` and sendable at `hub` or `hub/Partitions/id`.

[Source: `std/amqptest.xo:316`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L316)

#### Broker.event_hub_geo_factor {#Broker.event_hub_geo_factor}

```xo
pub fn (b: Broker) event_hub_geo_factor(hub: Str, factor: Int)
```

Sets the georeplication_factor an event hub's READ reports (1 when declared; above 1 means
geo-replication is enabled, as Event Hubs v2 reads it).

[Source: `std/amqptest.xo:329`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L329)

#### Broker.events {#Broker.events}

```xo
pub fn (b: Broker) events(hub: Str, partition: Int) -> List[amqp.Message]
```

The events a partition holds, with their x-opt-sequence-number, x-opt-offset and x-opt-enqueued-time
message annotations.

[Source: `std/amqptest.xo:342`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L342)

#### Broker.topic {#Broker.topic}

```xo
pub fn (b: Broker) topic(name: Str)
```

Declares a topic: a message sent to it is copied to every subscription.

[Source: `std/amqptest.xo:351`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L351)

#### Broker.subscription {#Broker.subscription}

```xo
pub fn (b: Broker) subscription(topic: Str, name: Str, opts: QueueOptions = QueueOptions{})
```

Declares the subscription `topic/Subscriptions/name`, receivable at that address.

[Source: `std/amqptest.xo:361`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L361)

#### Broker.add_rule {#Broker.add_rule}

```xo
pub fn (b: Broker) add_rule(topic: Str, sub: Str, name: Str, filter: RuleFilter, action: Str = "") -> () ! Str uses clock
```

Adds a rule to the subscription `topic/Subscriptions/sub` (declared
as `subscription` does when new). A subscription starts with the rule
`$Default` (TrueFilter) and takes a message any rule matches. An
error is a SQL filter that does not parse or a name already used.

[Source: `std/amqptest.xo:370`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L370)

#### Broker.remove_rule {#Broker.remove_rule}

```xo
pub fn (b: Broker) remove_rule(topic: Str, sub: Str, name: Str) -> Bool
```

Removes a subscription's rule by name; false when it has none by that name.

[Source: `std/amqptest.xo:385`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L385)

#### Broker.rules {#Broker.rules}

```xo
pub fn (b: Broker) rules(topic: Str, sub: Str) -> List[(Str, RuleFilter)]
```

A subscription's rules in order: name and filter.

[Source: `std/amqptest.xo:394`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L394)

#### Broker.put {#Broker.put}

```xo
pub fn (b: Broker) put(queue: Str, m: amqp.Message) uses clock
```

Puts a message on a queue (or a topic) as if a client had sent it.

[Source: `std/amqptest.xo:403`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L403)

#### Broker.ready {#Broker.ready}

```xo
pub fn (b: Broker) ready(queue: Str) -> List[amqp.Message] uses clock
```

The messages that can be delivered now, in order, as a client would receive them.

[Source: `std/amqptest.xo:412`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L412)

#### Broker.locked {#Broker.locked}

```xo
pub fn (b: Broker) locked(queue: Str) -> Int uses clock
```

The number of messages locked by a receiver.

[Source: `std/amqptest.xo:437`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L437)

#### Broker.dead_letters {#Broker.dead_letters}

```xo
pub fn (b: Broker) dead_letters(queue: Str) -> List[amqp.Message]
```

The messages in the dead letter queue.

[Source: `std/amqptest.xo:452`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L452)

#### Broker.scheduled {#Broker.scheduled}

```xo
pub fn (b: Broker) scheduled(queue: Str) -> List[amqp.Message] uses clock
```

The messages scheduled for later.

[Source: `std/amqptest.xo:463`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L463)

#### Broker.deferred {#Broker.deferred}

```xo
pub fn (b: Broker) deferred(queue: Str) -> List[amqp.Message]
```

The deferred messages.

[Source: `std/amqptest.xo:477`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L477)

#### Broker.tokens {#Broker.tokens}

```xo
pub fn (b: Broker) tokens() -> List[(Str, Str)]
```

The `(audience, token)` pairs the broker accepted through $cbs, in order.

[Source: `std/amqptest.xo:490`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L490)

#### Broker.attaches {#Broker.attaches}

```xo
pub fn (b: Broker) attaches() -> List[(Str, Str, List[Str])]
```

Every link a client attached, in order: its address (a sender's target, a receiver's source),
the client's role ("sender" or "receiver") and the Attach's desired capabilities.

[Source: `std/amqptest.xo:496`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L496)

#### Broker.reject_token {#Broker.reject_token}

```xo
pub fn (b: Broker) reject_token(token: Str)
```

A put-token with this token is answered with 401.

[Source: `std/amqptest.xo:501`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L501)

#### Broker.require_token {#Broker.require_token}

```xo
pub fn (b: Broker) require_token(on: Bool)
```

Links to entities are refused (`amqp:unauthorized-access`) until a put-token whose audience
ends with the entity's name was accepted and has not expired.

[Source: `std/amqptest.xo:507`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L507)

#### Broker.session_state {#Broker.session_state}

```xo
pub fn (b: Broker) session_state(queue: Str, session: Str) -> Bytes
```

The state of a session of a session enabled queue, as set by a client.

[Source: `std/amqptest.xo:512`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L512)

#### Broker.fail_next {#Broker.fail_next}

```xo
pub fn (b: Broker) fail_next(op: Str, status: Int, condition: Str, description: Str)
```

The next use of operation `op` fails with an error: an attach, a transfer, a disposition or a
put-token is refused with `condition`; a management operation (`renew-lock`, `peek-message`,
`schedule-message`, `cancel-scheduled-message`, `receive-by-sequence-number`,
`update-disposition`, `renew-session-lock`, `get-session-state`, `set-session-state`) answers
`status` with `condition` and `description`.

[Source: `std/amqptest.xo:528`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L528)

#### Broker.fail {#Broker.fail}

```xo
pub fn (b: Broker) fail(op: Str, status: Int, condition: Str, description: Str)
```

Like `fail_next`, until `clear_failures`.

[Source: `std/amqptest.xo:533`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L533)

#### Broker.clear_failures {#Broker.clear_failures}

```xo
pub fn (b: Broker) clear_failures()
```

[Source: `std/amqptest.xo:537`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L537)

#### Broker.slow_management {#Broker.slow_management}

```xo
pub fn (b: Broker) slow_management(ms: Int)
```

Holds every management reply back by `ms` milliseconds.

[Source: `std/amqptest.xo:542`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L542)

#### Broker.detach_links {#Broker.detach_links}

```xo
pub fn (b: Broker) detach_links(queue: Str, error: amqp.WireError)
```

Detaches every link to `queue` with `error` (for example `amqp:link:detach-forced`).

[Source: `std/amqptest.xo:547`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L547)

#### Broker.disconnect_all {#Broker.disconnect_all}

```xo
pub fn (b: Broker) disconnect_all(error: amqp.WireError? = None)
```

Closes every connection, with `error` in the Close frame when given, otherwise by dropping the
transport.

[Source: `std/amqptest.xo:557`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L557)

### SvLink {#SvLink}

```xo
pub struct SvLink {
  pub handle: Int
  pub remote: Int
  pub channel: Int
  pub name: Str
  pub sends: Bool
  pub kind: Int
  pub queue: Str
  pub credit: Int = 0
  pub delivery_count: Int = 0
  pub presettled: Bool = false
  pub session_id: Str = ""
  pub partial: Bytes = b""
  pub partial_id: Int = 0
  pub partial_settled: Bool = false
  pub partial_active: Bool = false
  pub partial_format: Int = 0
  pub replies: List[amqp.Message] = []
  pub unsettled: List[(Int, Int, Bytes)] = []
  pub detached: Bool = false
  pub hub: Str = ""
  pub cg: Str = ""
  pub part: Int = -1
  pub pos: Int = 0
  pub epoch: Int = 0
  pub hkey: Str = ""
}
```

A link of one connection. Internal.

[Source: `std/amqptest.xo:182`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L182)

### SvSession {#SvSession}

```xo
pub struct SvSession {
  pub channel: Int
  pub next_in: Int = 0
  pub next_out: Int = 0
  pub remote_window: Int = 0
  pub ended: Bool = false
  pub in_used: Int = 0
}
```

A session of one connection. Internal.

[Source: `std/amqptest.xo:221`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L221)

### SvConn {#SvConn}

```xo
pub struct SvConn {
  pub id: Int
  pub max_frame: Int = 65536
  pub sess: List[SvSession] = []
  pub links: List[SvLink] = []
  pub seen_gen: Int = 0
}
```

One connection's state. Internal.

[Source: `std/amqptest.xo:232`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L232)

### FakeRule {#FakeRule}

```xo
pub struct FakeRule {
  pub name: Str
  pub filter: RuleFilter
  pub action: Str = ""
  pub created_ms: Int = 0
  pub sql: SqlFilter = SqlFilter{}
  pub act: SqlFilter = SqlFilter{}
  pub stmts: List[(Int, Int, Int)] = []
}
```

A rule of a subscription. Internal.

[Source: `std/amqptest.xo:2545`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2545)

### SqlNode {#SqlNode}

```xo
pub struct SqlNode {
  pub op: Str
  pub v: SqlV = SqlV{}
  pub sys: Bool = false
  pub name: Str = ""
  pub raw: Str = ""
  pub kids: List[Int] = []
}
```

A node of a parsed SQL filter. Internal.

[Source: `std/amqptest.xo:2567`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2567)

### SqlV {#SqlV}

```xo
pub struct SqlV {
  pub k: Int = 0
  pub b: Bool = false
  pub n: Int = 0
  pub d: Float = 0.0
  pub s: Str = ""
}
```

A SQL filter's value: kind 0 is unknown (a missing property or a
null), 1 a boolean, 2 a long, 3 a double, 4 a string. Internal.

[Source: `std/amqptest.xo:2581`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2581)

### SqlFilter {#SqlFilter}

```xo
pub struct SqlFilter {
  pub nodes: List[SqlNode] = []
  pub root: Int = -1
}
```

A parsed SQL filter: its nodes and the root's index. Internal.

[Source: `std/amqptest.xo:2601`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2601)

## Functions

### new {#new}

```xo
pub fn new(clock: Clock[clock]) -> Broker
```

A new broker; `clock` times message locks, scheduled messages and token expiry.

[Source: `std/amqptest.xo:241`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L241)
