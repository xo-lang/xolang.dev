---
title: "std/amqptest"
linkTitle: "amqptest"
description: "An in-process AMQP 1.0 broker that behaves like Azure Service Bus for the parts a client library uses, for tests."
toc: true
module: "std/amqptest"
source: "https://github.com/xo-lang/xo/blob/main/std/amqptest.xo"
generated: "scripts/sync-content.py from `xo doc std/amqptest`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`TIMER`](#TIMER)
- const [`SQL_KEYWORDS`](#SQL_KEYWORDS)
- const [`SQL_SYS`](#SQL_SYS)
- const [`RULE_DESC`](#RULE_DESC)
- const [`EMPTY_ACTION`](#EMPTY_ACTION)
- const [`SQL_ACTION`](#SQL_ACTION)
- const [`SQL_FILTER`](#SQL_FILTER)
- const [`TRUE_FILTER`](#TRUE_FILTER)
- const [`FALSE_FILTER`](#FALSE_FILTER)
- const [`CORR_FILTER`](#CORR_FILTER)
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
- type [`SqlTok`](#SqlTok)
- type [`SqlNode`](#SqlNode)
- type [`SqlV`](#SqlV)
- type [`SqlFilter`](#SqlFilter)
- type [`SqlP`](#SqlP)
  - method [`SqlP.peek`](#SqlP.peek)
  - method [`SqlP.at`](#SqlP.at)
  - method [`SqlP.eat`](#SqlP.eat)
  - method [`SqlP.want`](#SqlP.want)
  - method [`SqlP.node`](#SqlP.node)
  - method [`SqlP.or_expr`](#SqlP.or_expr)
  - method [`SqlP.and_expr`](#SqlP.and_expr)
  - method [`SqlP.not_expr`](#SqlP.not_expr)
  - method [`SqlP.cmp_expr`](#SqlP.cmp_expr)
  - method [`SqlP.add_expr`](#SqlP.add_expr)
  - method [`SqlP.mul_expr`](#SqlP.mul_expr)
  - method [`SqlP.unary`](#SqlP.unary)
  - method [`SqlP.primary`](#SqlP.primary)
- fn [`new`](#new)
- fn [`notify_timers`](#notify_timers)
- fn [`timer_loop`](#timer_loop)
- fn [`sweep`](#sweep)
- fn [`u32w`](#u32w)
- fn [`frame_on`](#frame_on)
- fn [`werr`](#werr)
- fn [`now_ms`](#now_ms)
- fn [`find_queue`](#find_queue)
- fn [`ensure_queue`](#ensure_queue)
- fn [`put_queue`](#put_queue)
- fn [`put_msg`](#put_msg)
- fn [`notify_all`](#notify_all)
- fn [`sym`](#sym)
- fn [`ann_get`](#ann_get)
- fn [`ann_set`](#ann_set)
- fn [`group_of`](#group_of)
- fn [`token_bytes`](#token_bytes)
- fn [`enqueue`](#enqueue)
- fn [`expire_locks`](#expire_locks)
- fn [`session_idx`](#session_idx)
- fn [`available_in`](#available_in)
- fn [`take`](#take)
- fn [`find_seq`](#find_seq)
- fn [`drop_at`](#drop_at)
- fn [`find_token`](#find_token)
- fn [`rejected_reason`](#rejected_reason)
- fn [`dead_letter`](#dead_letter)
- fn [`unlock`](#unlock)
- fn [`apply_modified`](#apply_modified)
- fn [`complete`](#complete)
- fn [`defer_msg`](#defer_msg)
- fn [`release_conn`](#release_conn)
- fn [`lock_session`](#lock_session)
- fn [`unlock_session`](#unlock_session)
- fn [`take_fail`](#take_fail)
- fn [`add_fail`](#add_fail)
- fn [`find_hub`](#find_hub)
- fn [`hub_parse`](#hub_parse)
- fn [`part_hash`](#part_hash)
- fn [`hub_store`](#hub_store)
- fn [`hub_offset`](#hub_offset)
- fn [`start_pos`](#start_pos)
- fn [`hub_selector`](#hub_selector)
- fn [`hub_epoch`](#hub_epoch)
- fn [`net_err`](#net_err)
- fn [`out`](#out)
- fn [`read_n`](#read_n)
- fn [`read_frame_sync`](#read_frame_sync)
- fn [`ss_idx`](#ss_idx)
- fn [`put_sess`](#put_sess)
- fn [`put_link`](#put_link)
- fn [`lk_remote`](#lk_remote)
- fn [`mget`](#mget)
- fn [`app_get`](#app_get)
- fn [`val_str`](#val_str)
- fn [`val_int`](#val_int)
- fn [`val_items`](#val_items)
- fn [`val_map`](#val_map)
- fn [`body_value`](#body_value)
- fn [`classify`](#classify)
- fn [`auth_ok`](#auth_ok)
- fn [`settle_reply`](#settle_reply)
- fn [`send_message`](#send_message)
- fn [`guid_order`](#guid_order)
- fn [`with_delivery_annotations`](#with_delivery_annotations)
- fn [`deliver_link`](#deliver_link)
- fn [`flush_replies`](#flush_replies)
- fn [`deliver_all`](#deliver_all)
- fn [`push_reply`](#push_reply)
- fn [`reply_message`](#reply_message)
- fn [`pair`](#pair)
- fn [`uuid_tokens`](#uuid_tokens)
- fn [`ok_out`](#ok_out)
- fn [`lock_lost`](#lock_lost)
- fn [`mgmt_op`](#mgmt_op)
- fn [`process_mgmt`](#process_mgmt)
- fn [`process_cbs`](#process_cbs)
- fn [`process_send`](#process_send)
- fn [`process_message`](#process_message)
- fn [`filter_key`](#filter_key)
- fn [`session_want`](#session_want)
- fn [`session_echo`](#session_echo)
- fn [`hub_link_match`](#hub_link_match)
- fn [`on_hub_attach`](#on_hub_attach)
- fn [`deliver_hub`](#deliver_hub)
- fn [`hub_mgmt`](#hub_mgmt)
- fn [`on_attach`](#on_attach)
- fn [`on_flow`](#on_flow)
- fn [`on_transfer`](#on_transfer)
- fn [`on_disposition`](#on_disposition)
- fn [`drop_link`](#drop_link)
- fn [`on_detach`](#on_detach)
- fn [`on_end`](#on_end)
- fn [`control`](#control)
- fn [`handle_frame`](#handle_frame)
- fn [`handshake`](#handshake)
- fn [`frame_reader`](#frame_reader)
- fn [`run_conn`](#run_conn)
- fn [`serve_conn`](#serve_conn)
- fn [`accept_loop`](#accept_loop)
- fn [`sv_bool`](#sv_bool)
- fn [`sv_long`](#sv_long)
- fn [`sv_double`](#sv_double)
- fn [`sv_str`](#sv_str)
- fn [`rune_text`](#rune_text)
- fn [`sql_lex`](#sql_lex)
- fn [`sql_tok_text`](#sql_tok_text)
- fn [`sql_unexpected`](#sql_unexpected)
- fn [`sql_parse_action`](#sql_parse_action)
- fn [`value_of_sql`](#value_of_sql)
- fn [`sql_text`](#sql_text)
- fn [`set_user_prop`](#set_user_prop)
- fn [`set_sys_prop`](#set_sys_prop)
- fn [`apply_action`](#apply_action)
- fn [`rule_copies`](#rule_copies)
- fn [`sql_parse`](#sql_parse)
- fn [`sql_of_value`](#sql_of_value)
- fn [`id_text`](#id_text)
- fn [`guid_text`](#guid_text)
- fn [`opt_sql`](#opt_sql)
- fn [`sys_prop`](#sys_prop)
- fn [`user_prop`](#user_prop)
- fn [`sql_num`](#sql_num)
- fn [`sql_cmp`](#sql_cmp)
- fn [`sql_ord`](#sql_ord)
- fn [`sql_arith`](#sql_arith)
- fn [`sql_like`](#sql_like)
- fn [`sql_bool`](#sql_bool)
- fn [`sql_tri`](#sql_tri)
- fn [`sql_eval`](#sql_eval)
- fn [`corr_match`](#corr_match)
- fn [`rule_match`](#rule_match)
- fn [`default_rules`](#default_rules)
- fn [`new_rule`](#new_rule)
- fn [`add_rule_at`](#add_rule_at)
- fn [`remove_rule_at`](#remove_rule_at)
- fn [`described`](#described)
- fn [`opt_val`](#opt_val)
- fn [`rule_value`](#rule_value)
- fn [`filter_of`](#filter_of)
- fn [`rule_op`](#rule_op)

## Constants

### TIMER {#TIMER}

```xo
const TIMER: Int = -1
```

The wake entry of a timer task (not a connection).

[Source: `std/amqptest.xo:248`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L248)

### SQL_KEYWORDS {#SQL_KEYWORDS}

```xo
const SQL_KEYWORDS: List[Str] = ["and", "or", "not", "is", "null", "in", "like", "escape", "exists", "true", "false"]
```

[Source: `std/amqptest.xo:2557`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2557)

### SQL_SYS {#SQL_SYS}

```xo
const SQL_SYS: List[Str] = ["messageid", "correlationid", "to", "replyto", "label", "subject", "sessionid", "replytosessionid", "contenttype", "deliverycount"]
```

The system properties a filter may name as `sys.Name` (lower case).

[Source: `std/amqptest.xo:2560`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2560)

### RULE_DESC {#RULE_DESC}

```xo
const RULE_DESC: Int = 0x0000013700000004
```

[Source: `std/amqptest.xo:3387`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3387)

### EMPTY_ACTION {#EMPTY_ACTION}

```xo
const EMPTY_ACTION: Int = 0x0000013700000005
```

[Source: `std/amqptest.xo:3388`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3388)

### SQL_ACTION {#SQL_ACTION}

```xo
const SQL_ACTION: Int = 0x0000013700000006
```

[Source: `std/amqptest.xo:3389`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3389)

### SQL_FILTER {#SQL_FILTER}

```xo
const SQL_FILTER: Int = 0x0000013700000006
```

[Source: `std/amqptest.xo:3390`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3390)

### TRUE_FILTER {#TRUE_FILTER}

```xo
const TRUE_FILTER: Int = 0x0000013700000007
```

[Source: `std/amqptest.xo:3391`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3391)

### FALSE_FILTER {#FALSE_FILTER}

```xo
const FALSE_FILTER: Int = 0x0000013700000008
```

[Source: `std/amqptest.xo:3392`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3392)

### CORR_FILTER {#CORR_FILTER}

```xo
const CORR_FILTER: Int = 0x0000013700000009
```

[Source: `std/amqptest.xo:3393`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3393)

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

[Source: `std/amqptest.xo:77`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L77)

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

[Source: `std/amqptest.xo:89`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L89)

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

[Source: `std/amqptest.xo:102`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L102)

### FakePart {#FakePart}

```xo
pub struct FakePart {
  pub events: List[amqp.Message] = []
}
```

One partition of an event hub: the events in order, each with its x-opt annotations. Internal.

[Source: `std/amqptest.xo:114`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L114)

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

[Source: `std/amqptest.xo:119`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L119)

### HubOwner {#HubOwner}

```xo
pub struct HubOwner {
  pub path: Str
  pub key: Str
  pub epoch: Int
}
```

A receiver link that owns a partition of a consumer group at an epoch. Internal.

[Source: `std/amqptest.xo:131`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L131)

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

[Source: `std/amqptest.xo:140`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L140)

### Broker {#Broker}

```xo
pub struct Broker {
  pub st: Mutex[BrokerState]
  pub clock: Clock[clock]
}
```

A broker. A handle: copies share it.

[Source: `std/amqptest.xo:169`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L169)

#### Broker.serve {#Broker.serve}

```xo
pub fn (b: Broker) serve(g: task.Group, l: Listener) uses (net.listen, clock)
```

Serves the connections `l` accepts, each in a task of `g`; returns at once. The tasks end when
`g` is cancelled or `l` is closed.

[Source: `std/amqptest.xo:240`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L240)

#### Broker.queue {#Broker.queue}

```xo
pub fn (b: Broker) queue(name: Str, opts: QueueOptions = QueueOptions{})
```

Declares a queue (a queue is also created, with the defaults, by the first link to it).

[Source: `std/amqptest.xo:294`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L294)

#### Broker.event_hub {#Broker.event_hub}

```xo
pub fn (b: Broker) event_hub(name: Str, partitions: Int, consumer_groups: List[Str] = ["$Default"]) uses clock
```

Declares an event hub with `partitions` partitions (ids "0", "1", ...), receivable by each consumer group
at `hub/ConsumerGroups/cg/Partitions/id` and sendable at `hub` or `hub/Partitions/id`.

[Source: `std/amqptest.xo:309`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L309)

#### Broker.event_hub_geo_factor {#Broker.event_hub_geo_factor}

```xo
pub fn (b: Broker) event_hub_geo_factor(hub: Str, factor: Int)
```

Sets the georeplication_factor an event hub's READ reports (1 when declared; above 1 means
geo-replication is enabled, as Event Hubs v2 reads it).

[Source: `std/amqptest.xo:322`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L322)

#### Broker.events {#Broker.events}

```xo
pub fn (b: Broker) events(hub: Str, partition: Int) -> List[amqp.Message]
```

The events a partition holds, with their x-opt-sequence-number, x-opt-offset and x-opt-enqueued-time
message annotations.

[Source: `std/amqptest.xo:335`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L335)

#### Broker.topic {#Broker.topic}

```xo
pub fn (b: Broker) topic(name: Str)
```

Declares a topic: a message sent to it is copied to every subscription.

[Source: `std/amqptest.xo:344`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L344)

#### Broker.subscription {#Broker.subscription}

```xo
pub fn (b: Broker) subscription(topic: Str, name: Str, opts: QueueOptions = QueueOptions{})
```

Declares the subscription `topic/Subscriptions/name`, receivable at that address.

[Source: `std/amqptest.xo:354`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L354)

#### Broker.add_rule {#Broker.add_rule}

```xo
pub fn (b: Broker) add_rule(topic: Str, sub: Str, name: Str, filter: RuleFilter, action: Str = "") -> () ! Str uses clock
```

Adds a rule to the subscription `topic/Subscriptions/sub` (declared
as `subscription` does when new). A subscription starts with the rule
`$Default` (TrueFilter) and takes a message any rule matches. An
error is a SQL filter that does not parse or a name already used.

[Source: `std/amqptest.xo:363`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L363)

#### Broker.remove_rule {#Broker.remove_rule}

```xo
pub fn (b: Broker) remove_rule(topic: Str, sub: Str, name: Str) -> Bool
```

Removes a subscription's rule by name; false when it has none by that name.

[Source: `std/amqptest.xo:378`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L378)

#### Broker.rules {#Broker.rules}

```xo
pub fn (b: Broker) rules(topic: Str, sub: Str) -> List[(Str, RuleFilter)]
```

A subscription's rules in order: name and filter.

[Source: `std/amqptest.xo:387`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L387)

#### Broker.put {#Broker.put}

```xo
pub fn (b: Broker) put(queue: Str, m: amqp.Message) uses clock
```

Puts a message on a queue (or a topic) as if a client had sent it.

[Source: `std/amqptest.xo:396`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L396)

#### Broker.ready {#Broker.ready}

```xo
pub fn (b: Broker) ready(queue: Str) -> List[amqp.Message] uses clock
```

The messages that can be delivered now, in order, as a client would receive them.

[Source: `std/amqptest.xo:405`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L405)

#### Broker.locked {#Broker.locked}

```xo
pub fn (b: Broker) locked(queue: Str) -> Int uses clock
```

The number of messages locked by a receiver.

[Source: `std/amqptest.xo:430`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L430)

#### Broker.dead_letters {#Broker.dead_letters}

```xo
pub fn (b: Broker) dead_letters(queue: Str) -> List[amqp.Message]
```

The messages in the dead letter queue.

[Source: `std/amqptest.xo:445`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L445)

#### Broker.scheduled {#Broker.scheduled}

```xo
pub fn (b: Broker) scheduled(queue: Str) -> List[amqp.Message] uses clock
```

The messages scheduled for later.

[Source: `std/amqptest.xo:456`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L456)

#### Broker.deferred {#Broker.deferred}

```xo
pub fn (b: Broker) deferred(queue: Str) -> List[amqp.Message]
```

The deferred messages.

[Source: `std/amqptest.xo:470`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L470)

#### Broker.tokens {#Broker.tokens}

```xo
pub fn (b: Broker) tokens() -> List[(Str, Str)]
```

The `(audience, token)` pairs the broker accepted through $cbs, in order.

[Source: `std/amqptest.xo:483`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L483)

#### Broker.attaches {#Broker.attaches}

```xo
pub fn (b: Broker) attaches() -> List[(Str, Str, List[Str])]
```

Every link a client attached, in order: its address (a sender's target, a receiver's source),
the client's role ("sender" or "receiver") and the Attach's desired capabilities.

[Source: `std/amqptest.xo:489`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L489)

#### Broker.reject_token {#Broker.reject_token}

```xo
pub fn (b: Broker) reject_token(token: Str)
```

A put-token with this token is answered with 401.

[Source: `std/amqptest.xo:494`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L494)

#### Broker.require_token {#Broker.require_token}

```xo
pub fn (b: Broker) require_token(on: Bool)
```

Links to entities are refused (`amqp:unauthorized-access`) until a put-token whose audience
ends with the entity's name was accepted and has not expired.

[Source: `std/amqptest.xo:500`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L500)

#### Broker.session_state {#Broker.session_state}

```xo
pub fn (b: Broker) session_state(queue: Str, session: Str) -> Bytes
```

The state of a session of a session enabled queue, as set by a client.

[Source: `std/amqptest.xo:505`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L505)

#### Broker.fail_next {#Broker.fail_next}

```xo
pub fn (b: Broker) fail_next(op: Str, status: Int, condition: Str, description: Str)
```

The next use of operation `op` fails with an error: an attach, a transfer, a disposition or a
put-token is refused with `condition`; a management operation (`renew-lock`, `peek-message`,
`schedule-message`, `cancel-scheduled-message`, `receive-by-sequence-number`,
`update-disposition`, `renew-session-lock`, `get-session-state`, `set-session-state`) answers
`status` with `condition` and `description`.

[Source: `std/amqptest.xo:521`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L521)

#### Broker.fail {#Broker.fail}

```xo
pub fn (b: Broker) fail(op: Str, status: Int, condition: Str, description: Str)
```

Like `fail_next`, until `clear_failures`.

[Source: `std/amqptest.xo:526`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L526)

#### Broker.clear_failures {#Broker.clear_failures}

```xo
pub fn (b: Broker) clear_failures()
```

[Source: `std/amqptest.xo:530`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L530)

#### Broker.slow_management {#Broker.slow_management}

```xo
pub fn (b: Broker) slow_management(ms: Int)
```

Holds every management reply back by `ms` milliseconds.

[Source: `std/amqptest.xo:535`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L535)

#### Broker.detach_links {#Broker.detach_links}

```xo
pub fn (b: Broker) detach_links(queue: Str, error: amqp.WireError)
```

Detaches every link to `queue` with `error` (for example `amqp:link:detach-forced`).

[Source: `std/amqptest.xo:540`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L540)

#### Broker.disconnect_all {#Broker.disconnect_all}

```xo
pub fn (b: Broker) disconnect_all(error: amqp.WireError? = None)
```

Closes every connection, with `error` in the Close frame when given, otherwise by dropping the
transport.

[Source: `std/amqptest.xo:550`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L550)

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

[Source: `std/amqptest.xo:175`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L175)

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

[Source: `std/amqptest.xo:214`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L214)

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

[Source: `std/amqptest.xo:225`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L225)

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

[Source: `std/amqptest.xo:2496`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2496)

### SqlTok {#SqlTok}

```xo
struct SqlTok {
  kind: Int
  text: Str
}
```

A token of a SQL filter: kind 0 end, 1 identifier, 2 string, 3 number,
4 operator, 5 delimited or quoted identifier.

[Source: `std/amqptest.xo:2512`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2512)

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

[Source: `std/amqptest.xo:2518`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2518)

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

[Source: `std/amqptest.xo:2532`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2532)

### SqlFilter {#SqlFilter}

```xo
pub struct SqlFilter {
  pub nodes: List[SqlNode] = []
  pub root: Int = -1
}
```

A parsed SQL filter: its nodes and the root's index. Internal.

[Source: `std/amqptest.xo:2552`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2552)

### SqlP {#SqlP}

```xo
struct SqlP {
  toks: List[SqlTok]
  i: Int
  nodes: List[SqlNode]
}
```

[Source: `std/amqptest.xo:2644`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2644)

#### SqlP.peek {#SqlP.peek}

```xo
fn (p: SqlP) peek() -> SqlTok
```

[Source: `std/amqptest.xo:2650`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2650)

#### SqlP.at {#SqlP.at}

```xo
fn (p: SqlP) at(w: Str) -> Bool
```

Whether the next token is the keyword or operator w (keywords in any case).

[Source: `std/amqptest.xo:2653`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2653)

#### SqlP.eat {#SqlP.eat}

```xo
fn (var p: SqlP) eat(w: Str) -> Bool
```

[Source: `std/amqptest.xo:2658`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2658)

#### SqlP.want {#SqlP.want}

```xo
fn (var p: SqlP) want(w: Str) -> () ! Str
```

[Source: `std/amqptest.xo:2666`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2666)

#### SqlP.node {#SqlP.node}

```xo
fn (var p: SqlP) node(n: SqlNode) -> Int
```

[Source: `std/amqptest.xo:2683`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2683)

#### SqlP.or_expr {#SqlP.or_expr}

```xo
fn (var p: SqlP) or_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2688`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2688)

#### SqlP.and_expr {#SqlP.and_expr}

```xo
fn (var p: SqlP) and_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2697`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2697)

#### SqlP.not_expr {#SqlP.not_expr}

```xo
fn (var p: SqlP) not_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2706`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2706)

#### SqlP.cmp_expr {#SqlP.cmp_expr}

```xo
fn (var p: SqlP) cmp_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2714`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2714)

#### SqlP.add_expr {#SqlP.add_expr}

```xo
fn (var p: SqlP) add_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2764`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2764)

#### SqlP.mul_expr {#SqlP.mul_expr}

```xo
fn (var p: SqlP) mul_expr() -> Int ! Str
```

[Source: `std/amqptest.xo:2775`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2775)

#### SqlP.unary {#SqlP.unary}

```xo
fn (var p: SqlP) unary() -> Int ! Str
```

[Source: `std/amqptest.xo:2786`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2786)

#### SqlP.primary {#SqlP.primary}

```xo
fn (var p: SqlP) primary() -> Int ! Str
```

[Source: `std/amqptest.xo:2797`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2797)

## Functions

### new {#new}

```xo
pub fn new(clock: Clock[clock]) -> Broker
```

A new broker; `clock` times message locks, scheduled messages and token expiry.

[Source: `std/amqptest.xo:234`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L234)

### notify_timers {#notify_timers}

```xo
fn notify_timers(s: BrokerState)
```

Wakes the timer tasks: a lock was taken, so there is a new instant to wake at.

[Source: `std/amqptest.xo:251`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L251)

### timer_loop {#timer_loop}

```xo
fn timer_loop(b: Broker, tick: Chan[Bool]) uses clock
```

Runs the broker's time: when a lock runs out or a scheduled message comes due, the queues are
brought up to date (a message past its maximum delivery count is dead lettered) and every
connection is woken to deliver, as Service Bus delivers to a waiting receiver. With nothing
pending it waits for a wake-up instead of sleeping, so a fake clock does not run on (a message
whose lock ran out reached no waiting receiver, TestAmqptestFuzz, 2026-11-16).

[Source: `std/amqptest.xo:264`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L264)

### sweep {#sweep}

```xo
fn sweep(b: Broker, queue: Str, now: Int)
```

Applies the locks that ran out by `now` to `queue` (a message past its maximum delivery count
goes to the dead letter queue), so what ready and locked report agrees with dead_letters.

[Source: `std/amqptest.xo:422`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L422)

### u32w {#u32w}

```xo
fn u32w(x: Int) -> UInt32
```

[Source: `std/amqptest.xo:558`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L558)

### frame_on {#frame_on}

```xo
fn frame_on(ch: Int, body: amqp.FrameBody) -> amqp.Frame
```

[Source: `std/amqptest.xo:560`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L560)

### werr {#werr}

```xo
fn werr(condition: Str, description: Str) -> amqp.WireError
```

[Source: `std/amqptest.xo:564`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L564)

### now_ms {#now_ms}

```xo
fn now_ms(b: Broker) -> Int uses clock
```

[Source: `std/amqptest.xo:568`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L568)

### find_queue {#find_queue}

```xo
fn find_queue(s: BrokerState, name: Str) -> Int
```

[Source: `std/amqptest.xo:570`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L570)

### ensure_queue {#ensure_queue}

```xo
fn ensure_queue(var s: BrokerState, name: Str) -> Int
```

The queue's index, creating it with the defaults when it does not exist.

[Source: `std/amqptest.xo:580`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L580)

### put_queue {#put_queue}

```xo
fn put_queue(var s: BrokerState, i: Int, q: FakeQueue)
```

[Source: `std/amqptest.xo:587`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L587)

### put_msg {#put_msg}

```xo
fn put_msg(var q: FakeQueue, i: Int, m: FakeMsg)
```

[Source: `std/amqptest.xo:593`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L593)

### notify_all {#notify_all}

```xo
fn notify_all(s: BrokerState)
```

[Source: `std/amqptest.xo:599`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L599)

### sym {#sym}

```xo
fn sym(k: Str) -> amqp.Value
```

[Source: `std/amqptest.xo:606`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L606)

### ann_get {#ann_get}

```xo
fn ann_get(m: amqp.Message, key: Str) -> amqp.Value?
```

[Source: `std/amqptest.xo:608`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L608)

### ann_set {#ann_set}

```xo
fn ann_set(m: amqp.Message, key: Str, v: amqp.Value) -> amqp.Message
```

[Source: `std/amqptest.xo:623`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L623)

### group_of {#group_of}

```xo
fn group_of(m: amqp.Message) -> Str
```

[Source: `std/amqptest.xo:642`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L642)

### token_bytes {#token_bytes}

```xo
fn token_bytes(n: Int) -> Bytes
```

A 16 byte lock token from a counter.

[Source: `std/amqptest.xo:650`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L650)

### enqueue {#enqueue}

```xo
fn enqueue(var s: BrokerState, qi: Int, m0: amqp.Message, now: Int) -> Int
```

Stores a message on queue `qi`: sequence number, enqueue time, scheduled time and session. A
topic copies it to every subscription.

[Source: `std/amqptest.xo:664`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L664)

### expire_locks {#expire_locks}

```xo
fn expire_locks(var s: BrokerState, qi: Int, now: Int)
```

Clears locks that ran out. A lock that runs out was a delivery attempt: a message that has had
the maximum delivery count goes to the dead letter queue, as an abandon past it does (Service
Bus; it was delivered once more instead, TestAmqptestFuzz, 2026-11-16).

[Source: `std/amqptest.xo:698`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L698)

### session_idx {#session_idx}

```xo
fn session_idx(q: FakeQueue, id: Str) -> Int
```

[Source: `std/amqptest.xo:724`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L724)

### available_in {#available_in}

```xo
fn available_in(sessions: Bool, m: FakeMsg, now: Int, sess: Str) -> Bool
```

Whether message `m` can be handed to a receiver with session `sess` (any message for a queue
without sessions) now.

[Source: `std/amqptest.xo:735`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L735)

### take {#take}

```xo
fn take(var s: BrokerState, qi: Int, conn: Int, now: Int, sess: Str, settle: Bool) -> FakeMsg?
```

Locks the next available message of queue `qi` for connection `conn`, or removes it when
`settle` is true (receive and delete).

[Source: `std/amqptest.xo:746`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L746)

### find_seq {#find_seq}

```xo
fn find_seq(q: FakeQueue, seq: Int) -> Int
```

The index of the message with sequence number `seq` in `q`, or -1. A queue's messages are in
sequence order (enqueue appends the next number; removals and filters keep the order), so this
is a binary search: a linear scan made every settle O(queue depth), and the stress run's
broker work per message grew with its backlog (task #323, 2026-11-18).

[Source: `std/amqptest.xo:776`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L776)

### drop_at {#drop_at}

```xo
fn drop_at(var s: BrokerState, qi: Int, i: Int) -> FakeMsg
```

Takes message i out of queue qi. Settling in order drops the oldest
messages, so a remove_at shifted the whole queue down on every settle
and draining a queue of n messages took O(n^2) (40,000 messages 32.5
times as long as 4,000, task #1573): the message is marked gone in its
place, which every reader skips, and the queue compacts once the gone
outnumber the rest, O(1) a drop amortized. find_seq's order holds, as
the gone keep their seq.

[Source: `std/amqptest.xo:795`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L795)

### find_token {#find_token}

```xo
fn find_token(q: FakeQueue, tok: Bytes) -> Int
```

[Source: `std/amqptest.xo:813`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L813)

### rejected_reason {#rejected_reason}

```xo
fn rejected_reason(var s: BrokerState, qi: Int, seq: Int, e: amqp.WireError) -> (Str, Str)
```

The dead letter reason and description of a rejected delivery. Go's azservicebus (and Xo's)
dead letters with the condition `com.microsoft:dead-letter` and the reason, the description and
any properties to modify in the error's info (messageSettler.go); the service takes another
condition as the reason and the error's description as the description. The reason was always
the condition, so a client's reason read `com.microsoft:dead-letter` (TestAmqptestFuzz,
2026-11-16).

[Source: `std/amqptest.xo:828`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L828)

### dead_letter {#dead_letter}

```xo
fn dead_letter(var s: BrokerState, qi: Int, seq: Int, reason: Str, description: Str)
```

Moves the message to the dead letter queue, with its reason and description in the application
properties DeadLetterReason and DeadLetterErrorDescription, where the service puts them and
azservicebus reads them (message.go; they were only in a delivery annotation, so a client read
none, TestAmqptestFuzz, 2026-11-16).

[Source: `std/amqptest.xo:856`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L856)

### unlock {#unlock}

```xo
fn unlock(var s: BrokerState, qi: Int, seq: Int, count_it: Bool)
```

Gives a locked message back; past the maximum delivery count it is dead lettered.

[Source: `std/amqptest.xo:875`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L875)

### apply_modified {#apply_modified}

```xo
fn apply_modified(var s: BrokerState, qi: Int, seq: Int, ann: List[(amqp.Value, amqp.Value)])
```

Service Bus applies an abandon or defer's properties to modify to the message's application
properties; a key is a symbol or a string, a later one replaces an earlier one.

[Source: `std/amqptest.xo:892`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L892)

### complete {#complete}

```xo
fn complete(var s: BrokerState, qi: Int, seq: Int)
```

[Source: `std/amqptest.xo:918`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L918)

### defer_msg {#defer_msg}

```xo
fn defer_msg(var s: BrokerState, qi: Int, seq: Int)
```

[Source: `std/amqptest.xo:927`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L927)

### release_conn {#release_conn}

```xo
fn release_conn(var s: BrokerState, conn: Int, now: Int)
```

Gives back everything connection `conn` holds locked (it went away).

[Source: `std/amqptest.xo:938`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L938)

### lock_session {#lock_session}

```xo
fn lock_session(var s: BrokerState, qi: Int, conn: Int, now: Int, want: Str) -> Str?
```

Picks and locks a session of a session enabled queue for connection `conn`: the named one, or
the first with an available message. Returns its id, or None when there is none.

[Source: `std/amqptest.xo:971`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L971)

### unlock_session {#unlock_session}

```xo
fn unlock_session(var s: BrokerState, qi: Int, conn: Int, id: Str)
```

Releases connection `conn`'s lock on a session.

[Source: `std/amqptest.xo:1007`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1007)

### take_fail {#take_fail}

```xo
fn take_fail(var s: BrokerState, op: Str) -> FakeFail?
```

The injected failure for `op`, if any (a `fail_next` one is used up).

[Source: `std/amqptest.xo:1023`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1023)

### add_fail {#add_fail}

```xo
fn add_fail(b: Broker, op: Str, status: Int, condition: Str, description: Str, left: Int)
```

[Source: `std/amqptest.xo:1046`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1046)

### find_hub {#find_hub}

```xo
fn find_hub(s: BrokerState, name: Str) -> Int
```

[Source: `std/amqptest.xo:1052`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1052)

### hub_parse {#hub_parse}

```xo
fn hub_parse(addr: Str) -> (Int, Str, Str, Int)
```

The kind, hub, consumer group and partition of an event hub address: 4 for
`hub/ConsumerGroups/cg/Partitions/id` (a receiver), 5 for `hub` or `hub/Partitions/id` (a sender, partition -1
for any), 0 for anything else.

[Source: `std/amqptest.xo:1064`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1064)

### part_hash {#part_hash}

```xo
fn part_hash(key: Str) -> Int
```

[Source: `std/amqptest.xo:1074`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1074)

### hub_store {#hub_store}

```xo
fn hub_store(var s: BrokerState, hi: Int, part: Int, msgs: List[amqp.Message], now: Int) -> amqp.DeliveryState
```

Stores events sent to hub `hi`: the partition is the link's, else by the partition key, else round robin.
Each event gets the x-opt-sequence-number, x-opt-offset and x-opt-enqueued-time annotations.

[Source: `std/amqptest.xo:1082`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1082)

### hub_offset {#hub_offset}

```xo
fn hub_offset(seq: Int) -> Int
```

[Source: `std/amqptest.xo:1109`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1109)

### start_pos {#start_pos}

```xo
fn start_pos(events: List[amqp.Message], expr: Str) -> Int
```

Where a receiver with selector `expr` starts in `events`: after the matching event (`>`) or at it (`>=`).

[Source: `std/amqptest.xo:1112`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1112)

### hub_selector {#hub_selector}

```xo
fn hub_selector(src: amqp.Source?) -> Str
```

[Source: `std/amqptest.xo:1144`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1144)

### hub_epoch {#hub_epoch}

```xo
fn hub_epoch(a: amqp.Attach) -> Int
```

[Source: `std/amqptest.xo:1161`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1161)

### net_err {#net_err}

```xo
fn net_err(e: NetErr) -> amqp.AmqpErr
```

[Source: `std/amqptest.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1168)

### out {#out}

```xo
fn out(sc: ServerConn, ch: Int, body: amqp.FrameBody) -> () ! amqp.AmqpErr uses net.listen
```

[Source: `std/amqptest.xo:1170`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1170)

### read_n {#read_n}

```xo
fn read_n(sc: ServerConn, buf: Bytes, n: Int) -> Bytes ! amqp.AmqpErr uses net.listen
```

[Source: `std/amqptest.xo:1178`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1178)

### read_frame_sync {#read_frame_sync}

```xo
fn read_frame_sync(sc: ServerConn, buf: Bytes) -> (amqp.Frame, Bytes) ! amqp.AmqpErr uses net.listen
```

[Source: `std/amqptest.xo:1190`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1190)

### ss_idx {#ss_idx}

```xo
fn ss_idx(c: SvConn, ch: Int) -> Int
```

[Source: `std/amqptest.xo:1200`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1200)

### put_sess {#put_sess}

```xo
fn put_sess(var c: SvConn, i: Int, z: SvSession)
```

[Source: `std/amqptest.xo:1209`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1209)

### put_link {#put_link}

```xo
fn put_link(var c: SvConn, l: SvLink)
```

[Source: `std/amqptest.xo:1215`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1215)

### lk_remote {#lk_remote}

```xo
fn lk_remote(c: SvConn, ch: Int, remote: Int) -> Int
```

[Source: `std/amqptest.xo:1221`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1221)

### mget {#mget}

```xo
fn mget(pairs: List[(amqp.Value, amqp.Value)], key: Str) -> amqp.Value?
```

[Source: `std/amqptest.xo:1231`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1231)

### app_get {#app_get}

```xo
fn app_get(m: amqp.Message, key: Str) -> amqp.Value?
```

[Source: `std/amqptest.xo:1241`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1241)

### val_str {#val_str}

```xo
fn val_str(v: amqp.Value?) -> Str
```

[Source: `std/amqptest.xo:1253`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1253)

### val_int {#val_int}

```xo
fn val_int(v: amqp.Value?) -> Int
```

[Source: `std/amqptest.xo:1261`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1261)

### val_items {#val_items}

```xo
fn val_items(v: amqp.Value?) -> List[amqp.Value]
```

[Source: `std/amqptest.xo:1275`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1275)

### val_map {#val_map}

```xo
fn val_map(v: amqp.Value) -> List[(amqp.Value, amqp.Value)]
```

[Source: `std/amqptest.xo:1283`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1283)

### body_value {#body_value}

```xo
fn body_value(m: amqp.Message) -> amqp.Value
```

[Source: `std/amqptest.xo:1290`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1290)

### classify {#classify}

```xo
fn classify(addr: Str) -> (Int, Str)
```

How the audience of a link is classified: the kind and the entity name.

[Source: `std/amqptest.xo:1301`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1301)

### auth_ok {#auth_ok}

```xo
fn auth_ok(s: BrokerState, entity: Str, now: Int) -> Bool
```

[Source: `std/amqptest.xo:1309`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1309)

### settle_reply {#settle_reply}

```xo
fn settle_reply(sc: ServerConn, ch: Int, id: Int, settled: Bool, state: amqp.DeliveryState) -> () ! amqp.AmqpErr uses net.listen
```

[Source: `std/amqptest.xo:1323`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1323)

### send_message {#send_message}

```xo
fn send_message(sc: ServerConn, var c: SvConn, li: Int, msg: amqp.Message, tag: Bytes, settled: Bool) -> Int ! amqp.AmqpErr uses net.listen
```

Sends a message to the client on sending link `li`, fragmented to the client's frame size. The
message is settled by the broker when `settled`.

[Source: `std/amqptest.xo:1330`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1330)

### guid_order {#guid_order}

```xo
fn guid_order(t: Bytes) -> Bytes
```

A 16 byte lock token in .NET GUID byte order (the first three groups little endian), which is how
Service Bus writes it as the delivery tag; the swap is its own inverse.

[Source: `std/amqptest.xo:1362`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1362)

### with_delivery_annotations {#with_delivery_annotations}

```xo
fn with_delivery_annotations(m: FakeMsg) -> amqp.Message
```

[Source: `std/amqptest.xo:1371`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1371)

### deliver_link {#deliver_link}

```xo
fn deliver_link(b: Broker, sc: ServerConn, var c: SvConn, li: Int) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

Sends the entity's deliverable messages while the link has credit and the client's window allows.

[Source: `std/amqptest.xo:1387`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1387)

### flush_replies {#flush_replies}

```xo
fn flush_replies(sc: ServerConn, var c: SvConn, li: Int) -> () ! amqp.AmqpErr uses net.listen
```

Sends the replies waiting on a $cbs or $management link while it has credit.

[Source: `std/amqptest.xo:1431`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1431)

### deliver_all {#deliver_all}

```xo
fn deliver_all(b: Broker, sc: ServerConn, var c: SvConn) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1446`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1446)

### push_reply {#push_reply}

```xo
fn push_reply(var c: SvConn, from: SvLink, m: amqp.Message)
```

Queues a reply on the connection's reply link of the same kind and entity.

[Source: `std/amqptest.xo:1460`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1460)

### reply_message {#reply_message}

```xo
fn reply_message(req: amqp.Message, status_key: Str, desc_key: Str, status: Int, desc: Str, cond: Str, body: amqp.Value) -> amqp.Message
```

[Source: `std/amqptest.xo:1474`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1474)

### pair {#pair}

```xo
fn pair(k: Str, v: amqp.Value) -> (amqp.Value, amqp.Value)
```

[Source: `std/amqptest.xo:1484`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1484)

### uuid_tokens {#uuid_tokens}

```xo
fn uuid_tokens(v: amqp.Value?) -> List[Bytes]
```

[Source: `std/amqptest.xo:1486`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1486)

### ok_out {#ok_out}

```xo
fn ok_out(body: amqp.Value) -> (Int, Str, Str, amqp.Value)
```

[Source: `std/amqptest.xo:1498`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1498)

### lock_lost {#lock_lost}

```xo
fn lock_lost() -> (Int, Str, Str, amqp.Value)
```

[Source: `std/amqptest.xo:1500`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1500)

### mgmt_op {#mgmt_op}

```xo
fn mgmt_op(var s: BrokerState, qi: Int, conn: Int, now: Int, op: Str, req: amqp.Message) -> (Int, Str, Str, amqp.Value)
```

One management operation on queue `qi`: status, error condition, description, body.

[Source: `std/amqptest.xo:1505`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1505)

### process_mgmt {#process_mgmt}

```xo
fn process_mgmt(b: Broker, sc: ServerConn, var c: SvConn, li: Int, req: amqp.Message) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1686`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1686)

### process_cbs {#process_cbs}

```xo
fn process_cbs(b: Broker, sc: ServerConn, var c: SvConn, li: Int, req: amqp.Message) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1703`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1703)

### process_send {#process_send}

```xo
fn process_send(b: Broker, sc: ServerConn, var c: SvConn, li: Int, id: Int, settled: Bool, msgs: List[amqp.Message]) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1729`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1729)

### process_message {#process_message}

```xo
fn process_message(b: Broker, sc: ServerConn, var c: SvConn, li: Int, id: Int, settled: Bool, fmt: Int, payload: Bytes) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1764`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1764)

### filter_key {#filter_key}

```xo
fn filter_key(src: amqp.Source?) -> (Str, amqp.Value)?
```

[Source: `std/amqptest.xo:1797`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1797)

### session_want {#session_want}

```xo
fn session_want(v: amqp.Value) -> Str
```

[Source: `std/amqptest.xo:1809`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1809)

### session_echo {#session_echo}

```xo
fn session_echo(v: amqp.Value, id: Str) -> amqp.Value
```

[Source: `std/amqptest.xo:1816`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1816)

### hub_link_match {#hub_link_match}

```xo
fn hub_link_match(l: SvLink, q: Str) -> Bool
```

[Source: `std/amqptest.xo:1823`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1823)

### on_hub_attach {#on_hub_attach}

```xo
fn on_hub_attach(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, a: amqp.Attach, client_sends: Bool, hp: (Int, Str, Str, Int)) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

Attaches a link to an event hub: a receiver of one partition of a consumer group (kind 4) or a sender to a
hub or one of its partitions (kind 5).

[Source: `std/amqptest.xo:1829`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1829)

### deliver_hub {#deliver_hub}

```xo
fn deliver_hub(b: Broker, sc: ServerConn, var c: SvConn, li: Int) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

Sends the events a hub receiver has not got yet while it has credit; reading removes nothing.

[Source: `std/amqptest.xo:1907`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1907)

### hub_mgmt {#hub_mgmt}

```xo
fn hub_mgmt(b: Broker, var c: SvConn, li: Int, req: amqp.Message) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1934`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1934)

### on_attach {#on_attach}

```xo
fn on_attach(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, a: amqp.Attach) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:1978`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L1978)

### on_flow {#on_flow}

```xo
fn on_flow(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, x: amqp.Flow) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2072`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2072)

### on_transfer {#on_transfer}

```xo
fn on_transfer(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, t: amqp.Transfer) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2123`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2123)

### on_disposition {#on_disposition}

```xo
fn on_disposition(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, d: amqp.Disposition) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2196`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2196)

### drop_link {#drop_link}

```xo
fn drop_link(b: Broker, var c: SvConn, li: Int) uses clock
```

Gives back what a link held: its unsettled deliveries and its session lock.

[Source: `std/amqptest.xo:2269`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2269)

### on_detach {#on_detach}

```xo
fn on_detach(b: Broker, sc: ServerConn, var c: SvConn, ch: Int, x: amqp.Detach) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2296`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2296)

### on_end {#on_end}

```xo
fn on_end(b: Broker, sc: ServerConn, var c: SvConn, ch: Int) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2304`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2304)

### control {#control}

```xo
fn control(b: Broker, sc: ServerConn, var c: SvConn) -> Bool ! amqp.AmqpErr uses (net.listen, clock)
```

Acts on forced detaches and closes the test asked for. Returns true when the connection ends.

[Source: `std/amqptest.xo:2320`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2320)

### handle_frame {#handle_frame}

```xo
fn handle_frame(b: Broker, sc: ServerConn, var c: SvConn, f: amqp.Frame) -> Bool ! amqp.AmqpErr uses (net.listen, clock)
```

Handles one frame; true when the connection ends.

[Source: `std/amqptest.xo:2350`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2350)

### handshake {#handshake}

```xo
fn handshake(sc: ServerConn, var c: SvConn) -> Bytes ! amqp.AmqpErr uses net.listen
```

[Source: `std/amqptest.xo:2385`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2385)

### frame_reader {#frame_reader}

```xo
fn frame_reader(sc: ServerConn, start: Bytes, frames: Chan[amqp.Frame]) uses net.listen
```

[Source: `std/amqptest.xo:2418`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2418)

### run_conn {#run_conn}

```xo
fn run_conn(b: Broker, g: task.Group, sc: ServerConn, id: Int, wake: Chan[Bool]) -> () ! amqp.AmqpErr uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2432`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2432)

### serve_conn {#serve_conn}

```xo
fn serve_conn(b: Broker, g: task.Group, sc: ServerConn, id: Int, wake: Chan[Bool]) uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2462`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2462)

### accept_loop {#accept_loop}

```xo
fn accept_loop(b: Broker, g: task.Group, l: Listener) uses (net.listen, clock)
```

[Source: `std/amqptest.xo:2472`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2472)

### sv_bool {#sv_bool}

```xo
fn sv_bool(b: Bool) -> SqlV
```

[Source: `std/amqptest.xo:2540`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2540)

### sv_long {#sv_long}

```xo
fn sv_long(n: Int) -> SqlV
```

[Source: `std/amqptest.xo:2541`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2541)

### sv_double {#sv_double}

```xo
fn sv_double(d: Float) -> SqlV
```

[Source: `std/amqptest.xo:2542`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2542)

### sv_str {#sv_str}

```xo
fn sv_str(s: Str) -> SqlV
```

[Source: `std/amqptest.xo:2543`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2543)

### rune_text {#rune_text}

```xo
fn rune_text(r: Rune) -> Str
```

[Source: `std/amqptest.xo:2545`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2545)

### sql_lex {#sql_lex}

```xo
fn sql_lex(src: Str) -> List[SqlTok] ! Str
```

[Source: `std/amqptest.xo:2562`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2562)

### sql_tok_text {#sql_tok_text}

```xo
fn sql_tok_text(t: SqlTok) -> Str
```

[Source: `std/amqptest.xo:2673`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2673)

### sql_unexpected {#sql_unexpected}

```xo
fn sql_unexpected(t: SqlTok) -> Str
```

"unexpected" and the token, or "unexpected end of the expression"
("unexpected the end" read wrong, task #148).

[Source: `std/amqptest.xo:2679`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2679)

### sql_parse_action {#sql_parse_action}

```xo
fn sql_parse_action(src: Str) -> (SqlFilter, List[(Int, Int, Int)]) ! Str
```

Parses a SQL rule action: statements `SET property = expression` and
`REMOVE property`, each ended by an optional `;`.

[Source: `std/amqptest.xo:2870`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2870)

### value_of_sql {#value_of_sql}

```xo
fn value_of_sql(v: SqlV) -> amqp.Value
```

A filter value as an AMQP value: a long, double, boolean or string;
unknown is null.

[Source: `std/amqptest.xo:2904`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2904)

### sql_text {#sql_text}

```xo
fn sql_text(v: SqlV) -> Str?
```

A value as a system property's text (C#'s ToString: True and False for
booleans); None for unknown.

[Source: `std/amqptest.xo:2914`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2914)

### set_user_prop {#set_user_prop}

```xo
fn set_user_prop(m: amqp.Message, raw: Str, v: amqp.Value?) -> amqp.Message
```

[Source: `std/amqptest.xo:2922`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2922)

### set_sys_prop {#set_sys_prop}

```xo
fn set_sys_prop(m: amqp.Message, name: Str, t: Str?) -> amqp.Message
```

[Source: `std/amqptest.xo:2946`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2946)

### apply_action {#apply_action}

```xo
fn apply_action(r: FakeRule, m0: amqp.Message) -> amqp.Message
```

The copy of m a rule with an action puts on its subscription: the
statements run in order on it, and the property RuleName names the rule.

[Source: `std/amqptest.xo:2975`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2975)

### rule_copies {#rule_copies}

```xo
fn rule_copies(rules: List[FakeRule], m: amqp.Message) -> List[amqp.Message]
```

The copies of m a subscription with these rules takes: one when a rule
without an action matches, and one per matching rule with an action.

[Source: `std/amqptest.xo:2992`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L2992)

### sql_parse {#sql_parse}

```xo
fn sql_parse(src: Str) -> SqlFilter ! Str
```

Parses a SQL filter, or the reason it is not one.

[Source: `std/amqptest.xo:3008`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3008)

### sql_of_value {#sql_of_value}

```xo
fn sql_of_value(v: amqp.Value) -> SqlV
```

[Source: `std/amqptest.xo:3017`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3017)

### id_text {#id_text}

```xo
fn id_text(v: amqp.Value) -> Str?
```

A message id or correlation id as text: a string, a number or a GUID.

[Source: `std/amqptest.xo:3038`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3038)

### guid_text {#guid_text}

```xo
fn guid_text(b: Bytes) -> Str
```

A UUID's 16 bytes in the 8-4-4-4-12 form.

[Source: `std/amqptest.xo:3050`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3050)

### opt_sql {#opt_sql}

```xo
fn opt_sql(s: Str?) -> SqlV
```

[Source: `std/amqptest.xo:3056`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3056)

### sys_prop {#sys_prop}

```xo
fn sys_prop(m: amqp.Message, name: Str) -> SqlV?
```

A system property of m: None when the message does not have it.

[Source: `std/amqptest.xo:3064`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3064)

### user_prop {#user_prop}

```xo
fn user_prop(m: amqp.Message, name: Str) -> amqp.Value?
```

A user property of m by name in any case: None when it is missing.

[Source: `std/amqptest.xo:3091`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3091)

### sql_num {#sql_num}

```xo
fn sql_num(v: SqlV) -> Float?
```

[Source: `std/amqptest.xo:3098`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3098)

### sql_cmp {#sql_cmp}

```xo
fn sql_cmp(op: Str, a: SqlV, b: SqlV) -> SqlV
```

= and the ordered comparisons, C# style: numbers by value (a long and
a double compare as doubles), strings and booleans only for = and \<>;
anything else is unknown.

[Source: `std/amqptest.xo:3107`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3107)

### sql_ord {#sql_ord}

```xo
fn sql_ord(op: Str, c: Int) -> Bool
```

[Source: `std/amqptest.xo:3128`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3128)

### sql_arith {#sql_arith}

```xo
fn sql_arith(op: Str, a: SqlV, b: SqlV) -> SqlV
```

[Source: `std/amqptest.xo:3137`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3137)

### sql_like {#sql_like}

```xo
fn sql_like(s: List[Rune], si: Int, p: List[Rune], pi: Int, esc: Str) -> Bool
```

LIKE: % any run of characters, _ one, esc (when not "") makes the
character after it literal.

[Source: `std/amqptest.xo:3166`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3166)

### sql_bool {#sql_bool}

```xo
fn sql_bool(v: SqlV) -> Int
```

[Source: `std/amqptest.xo:3187`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3187)

### sql_tri {#sql_tri}

```xo
fn sql_tri(t: Int) -> SqlV
```

[Source: `std/amqptest.xo:3192`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3192)

### sql_eval {#sql_eval}

```xo
fn sql_eval(f: SqlFilter, i: Int, m: amqp.Message) -> SqlV
```

Evaluates node i of f against m (three valued: Unknown is SQL's unknown).

[Source: `std/amqptest.xo:3197`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3197)

### corr_match {#corr_match}

```xo
fn corr_match(c: CorrelationFilter, m: amqp.Message) -> Bool
```

Whether a correlation filter matches m: every field it sets is equal
(a message or correlation id by its text), and every property it
lists is a user property of m with an equal value.

[Source: `std/amqptest.xo:3287`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3287)

### rule_match {#rule_match}

```xo
fn rule_match(r: FakeRule, m: amqp.Message) -> Bool
```

[Source: `std/amqptest.xo:3318`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3318)

### default_rules {#default_rules}

```xo
fn default_rules() -> List[FakeRule]
```

[Source: `std/amqptest.xo:3327`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3327)

### new_rule {#new_rule}

```xo
fn new_rule(name: Str, filter: RuleFilter, action: Str, now: Int) -> FakeRule ! Str
```

A rule from a filter: a SQL filter parsed (`1=1` and `1=0` are the true
and false filters, as Service Bus stores them).

[Source: `std/amqptest.xo:3331`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3331)

### add_rule_at {#add_rule_at}

```xo
fn add_rule_at(var s: BrokerState, qi: Int, r: FakeRule) -> () ! Str
```

Adds rule r to subscription qi: an error names a duplicate.

[Source: `std/amqptest.xo:3363`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3363)

### remove_rule_at {#remove_rule_at}

```xo
fn remove_rule_at(var s: BrokerState, qi: Int, name: Str) -> Bool
```

[Source: `std/amqptest.xo:3377`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3377)

### described {#described}

```xo
fn described(code: Int, items: List[amqp.Value]) -> amqp.Value
```

[Source: `std/amqptest.xo:3395`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3395)

### opt_val {#opt_val}

```xo
fn opt_val(s: Str?) -> amqp.Value
```

[Source: `std/amqptest.xo:3399`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3399)

### rule_value {#rule_value}

```xo
fn rule_value(r: FakeRule) -> amqp.Value
```

A rule as enumerate-rules gives it: a map holding `rule-description`,
the described list (filter, action, name, created time).

[Source: `std/amqptest.xo:3408`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3408)

### filter_of {#filter_of}

```xo
fn filter_of(desc: List[(amqp.Value, amqp.Value)]) -> RuleFilter ! Str
```

The filter of an add-rule request's rule-description map.

[Source: `std/amqptest.xo:3425`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3425)

### rule_op {#rule_op}

```xo
fn rule_op(var s: BrokerState, qi: Int, now: Int, op: Str, body: List[(amqp.Value, amqp.Value)]) -> (Int, Str, Str, amqp.Value)
```

add-rule, remove-rule and enumerate-rules on a subscription's management link.

[Source: `std/amqptest.xo:3457`](https://github.com/xo-lang/xo/blob/main/std/amqptest.xo#L3457)
