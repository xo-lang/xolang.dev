---
title: "std/ui"
linkTitle: "ui"
description: "Early: the API may change until decision 0659's stage 1 is done."
toc: true
module: "std/ui"
source: "https://github.com/xo-lang/xo/blob/main/std/ui.xo"
generated: "scripts/sync-content.py from `xo doc std/ui`; edit the doc comments in the Xo repo, not this file"
---
101 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`PATH_KEY`](#PATH_KEY)
- const [`SERVER_CLIENT`](#SERVER_CLIENT)
- type [`App`](#App)
  - method [`App.with_server`](#App.with_server)
  - method [`App.confirming`](#App.confirming)
  - method [`App.with_path_view`](#App.with_path_view)
  - method [`App.with_url_view`](#App.with_url_view)
  - method [`App.with_user`](#App.with_user)
  - method [`App.with_user_path_view`](#App.with_user_path_view)
- type [`Html`](#Html)
- type [`Attr`](#Attr)
- type [`Envelope`](#Envelope)
- type [`Entry`](#Entry)
- type [`Refusal`](#Refusal)
- type [`Up`](#Up)
- type [`UserUp`](#UserUp)
- type [`UserDown`](#UserDown)
- type [`Snapshot`](#Snapshot)
- type [`Down`](#Down)
- type [`Server`](#Server)
  - method [`Server.model`](#Server.model)
  - method [`Server.version`](#Server.version)
  - method [`Server.applied`](#Server.applied)
  - method [`Server.receive`](#Server.receive)
  - method [`Server.receive_as`](#Server.receive_as)
  - method [`Server.forget`](#Server.forget)
  - method [`Server.clients`](#Server.clients)
  - method [`Server.apply`](#Server.apply)
  - method [`Server.reply`](#Server.reply)
  - method [`Server.compact`](#Server.compact)
- type [`Batch`](#Batch)
- type [`Store`](#Store)
- type [`Scope`](#Scope)
  - method [`Scope.catch_up`](#Scope.catch_up)
  - method [`Scope.receive`](#Scope.receive)
  - method [`Scope.receive_as`](#Scope.receive_as)
  - method [`Scope.apply`](#Scope.apply)
  - method [`Scope.forget`](#Scope.forget)
  - method [`Scope.reply`](#Scope.reply)
  - method [`Scope.model`](#Scope.model)
  - method [`Scope.version`](#Scope.version)
  - method [`Scope.compact`](#Scope.compact)
- type [`Objects`](#Objects)
- type [`Bus`](#Bus)
- type [`Replica`](#Replica)
  - method [`Replica.send`](#Replica.send)
  - method [`Replica.model`](#Replica.model)
  - method [`Replica.awaiting`](#Replica.awaiting)
  - method [`Replica.confirmed`](#Replica.confirmed)
  - method [`Replica.version`](#Replica.version)
  - method [`Replica.pending`](#Replica.pending)
  - method [`Replica.outbox`](#Replica.outbox)
  - method [`Replica.receive`](#Replica.receive)
  - method [`Replica.forgotten`](#Replica.forgotten)
  - method [`Replica.renew`](#Replica.renew)
- type [`PageState`](#PageState)
- type [`Sync`](#Sync)
- type [`ClientIn`](#ClientIn)
- type [`ClientOut`](#ClientOut)
- type [`Lease`](#Lease)
- type [`Commands`](#Commands)
- type [`Host`](#Host)
  - method [`Host.live`](#Host.live)
  - method [`Host.apply`](#Host.apply)
  - method [`Host.try_apply`](#Host.try_apply)
  - method [`Host.commands_running`](#Host.commands_running)
  - method [`Host.model`](#Host.model)
  - method [`Host.forget`](#Host.forget)
  - method [`Host.poll`](#Host.poll)
  - method [`Host.poll_every`](#Host.poll_every)
  - method [`Host.mount`](#Host.mount)
- type [`RoomEvent`](#RoomEvent)
- type [`Game`](#Game)
- type [`Rooms`](#Rooms)
  - method [`Rooms.stats`](#Rooms.stats)
  - method [`Rooms.tick_of`](#Rooms.tick_of)
  - method [`Rooms.mount`](#Rooms.mount)
- type [`RoomStats`](#RoomStats)
- fn [`app`](#app)
- fn [`text`](#text)
- fn [`el`](#el)
- fn [`attr`](#attr)
- fn [`flag`](#flag)
- fn [`not_found`](#not_found)
- fn [`refusal`](#refusal)
- fn [`on`](#on)
- fn [`on_user`](#on_user)
- fn [`render`](#render)
- fn [`server`](#server)
- fn [`memory_store`](#memory_store)
- fn [`scope`](#scope)
- fn [`dir_store`](#dir_store)
- fn [`sql_store`](#sql_store)
- fn [`object_store`](#object_store)
- fn [`local_bus`](#local_bus)
- fn [`pg_bus`](#pg_bus)
- fn [`replica`](#replica)
- fn [`page`](#page)
- fn [`field`](#field)
- fn [`predict`](#predict)
- fn [`client_main`](#client_main)
- fn [`serve_runtime`](#serve_runtime)
- fn [`runtime_url`](#runtime_url)
- fn [`plain`](#plain)
- fn [`commands`](#commands)
- fn [`host`](#host)
- fn [`host_with`](#host_with)
- fn [`game`](#game)
- fn [`rooms`](#rooms)
- fn [`room_frame`](#room_frame)
- fn [`room_view`](#room_view)

## Constants

### PATH_KEY {#PATH_KEY}

```xo
pub const PATH_KEY = "xo-path"
```

The query key that carries the page's path under the Host's prefix
for with_path_view (decision 0787); the runtime and the Host add it,
and a view never sees it.

[Source: `std/ui.xo:61`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L61)

### SERVER_CLIENT {#SERVER_CLIENT}

```xo
pub const SERVER_CLIENT = "~server"
```

The client id of the Msgs the server applies itself (Server.apply,
Host.apply). The runtime's ids never take it, and a sync naming it is
refused.

[Source: `std/ui.xo:622`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L622)

## Types

### App {#App}

```xo
pub struct App[M, E, sx: Effects] {
  pub init: M
  pub update: fn(M, E) -> M
  pub view: fn(M) -> Html
  pub url_view: (fn(M, url.Values) -> Html)?
  pub confirm: fn(E) -> Bool
}
```

A UI program.

[Source: `std/ui.xo:34`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L34)

#### App.with_server {#App.with_server}

```xo
pub fn (a: App[M, E, ()]) with_server[sx: Effects](serve: fn(M, E) -> M uses sx) -> App[M, E, sx]
```

The same App with serve run after update for each Msg the server
applies, and only there: never in a client, predict or the wasm build.
serve may read and write the model's `server` fields, which update and
view cannot (decision 0659 point 5, task #200).

[Source: `std/ui.xo:104`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L104)

#### App.confirming {#App.confirming}

```xo
pub fn (a: App[M, E, sx]) confirming(confirm: fn(E) -> Bool) -> App[M, E, sx]
```

The same App with confirm deciding which Msgs wait for the server.

[Source: `std/ui.xo:123`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L123)

#### App.with_path_view {#App.with_path_view}

```xo
pub fn (a: App[M, E, sx]) with_path_view(view: fn(M, Str, url.Values) -> Html) -> App[M, E, sx]
```

The same App whose view reads the page's path under the Host's prefix
and its query (decision 0787): "/" for the prefix itself, "/item/1" for
prefix/item/1. A Host serves the page at every path under its prefix
(its routes before mount's, such as an API, still match first), and a
link to another path is followed in place by the page layer (decision
0670), as a query change is. For a path it does not know, a view
answers `not_found(page)`: the Host sends that page with status 404.

[Source: `std/ui.xo:134`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L134)

#### App.with_url_view {#App.with_url_view}

```xo
pub fn (a: App[M, E, sx]) with_url_view(view: fn(M, url.Values) -> Html) -> App[M, E, sx]
```

The same App whose view also reads the page's query: tab state (a
filter, a sort, a selected row, a step) kept in the URL, so reload,
back and forward and a shared link show it, and the server renders it
on a first load (decision 0672). A link or a GET form changes it (the
page layer of decision 0670 fetches the new URL and morphs the page);
the shared model is not touched, and other viewers see nothing.

[Source: `std/ui.xo:148`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L148)

#### App.with_user {#App.with_user}

```xo
pub fn (a: App[M, E, sx]) with_user[U: Json, UA: Json](init: U, update: fn(M, U, UA) -> (U, List[E]), view: fn(M, U, url.Values) -> Html) -> App[M, E, sx]
```

The same App with state of each signed in user (decision 0672): a
U per principal, the same on every device it signs in on, that other
principals never see (a draft, a cart, settings, what was last read).
An act (`on_user`) changes it with update, given the shared model,
and may emit shared Msgs, which go through `allow` as the principal's;
view shows the shared model, the user's state and the page's query.
A Host refuses user state without `auth` (a fault at host).

[Source: `std/ui.xo:159`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L159)

#### App.with_user_path_view {#App.with_user_path_view}

```xo
pub fn (a: App[M, E, sx]) with_user_path_view[U: Json, UA: Json](init: U, update: fn(M, U, UA) -> (U, List[E]), view: fn(M, U, Str, url.Values) -> Html) -> App[M, E, sx]
```

with_user whose view also gets the page's path under the Host's prefix,
as with_path_view's does (decision 0787, task #1508): per-user state on
an App with detail pages. The Host serves every path under its prefix,
and `not_found(page)` answers 404.

[Source: `std/ui.xo:167`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L167)

### Html {#Html}

```xo
pub enum Html {
  Text(s: Str)
  El(tag: Str, attrs: List[Attr], kids: List[Html])
}
```

A view: text or an element. There is no raw HTML: text and attribute
values are always escaped.

[Source: `std/ui.xo:211`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L211)

### Attr {#Attr}

```xo
pub struct Attr {
  pub name: Str
  pub value: Str
  pub off: Bool = false
}
```

An attribute; build one with `attr`, `flag` or `on`.

[Source: `std/ui.xo:217`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L217)

### Envelope {#Envelope}

```xo
pub struct Envelope[E] {
  pub seq: Int
  pub msg: E
} derive Json
```

One Msg from a client, numbered from 1 per client.

[Source: `std/ui.xo:399`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L399)

### Entry {#Entry}

```xo
pub struct Entry[E] {
  pub ver: Int
  pub client: Str
  pub seq: Int
  pub msg: E
  pub refused: Bool = false
  pub reason: Str = ""
} derive Json
```

A Msg the server applied: the log's entry `ver` (from 1).

[Source: `std/ui.xo:405`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L405)

### Refusal {#Refusal}

```xo
pub struct Refusal {
  pub seq: Int
  pub reason: Str
} derive Eq, Json
```

A Msg of this sync the server refused, and why (decision 0787): the
client runtime keeps the submitting form's input and shows reason in
the view's `ui.refusal()` element.

[Source: `std/ui.xo:420`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L420)

### Up {#Up}

```xo
pub struct Up[E] {
  pub client: Str
  pub ver: Int
  pub msgs: List[Envelope[E]]
  pub seen: Str = ""
  pub query: Str = ""
  pub user: UserUp? = None
} derive Json
```

A client's sync: its Msgs the server has not acknowledged, and the log
version it has.

[Source: `std/ui.xo:427`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L427)

### UserUp {#UserUp}

```xo
pub struct UserUp {
  pub ver: Int
  pub msgs: List[Envelope[Str]]
} derive Json
```

A client's sync of its principal's state (App.with_user): the user
version it has and its actions (each msg the action's JSON text),
numbered from 1 per client as Envelopes are.

[Source: `std/ui.xo:445`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L445)

### UserDown {#UserDown}

```xo
pub struct UserDown {
  pub ver: Int
  pub acked: Int
  pub state: Str
  pub forgotten: Bool = false
} derive Json
```

The principal's state after a sync: its version, the last seq of this
client the server applied, and the state as JSON text.

[Source: `std/ui.xo:452`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L452)

### Snapshot {#Snapshot}

```xo
pub struct Snapshot[M] {
  pub ver: Int
  pub model: M
  pub applied: Int
} derive Json
```

The model at a log version, sent to a client too far behind for the
log the server kept (or ahead of it). `applied` is the last seq of
this client's Msgs the snapshot includes.

[Source: `std/ui.xo:465`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L465)

### Down {#Down}

```xo
pub struct Down[M, E] {
  pub acked: Int
  pub reset: Snapshot[M]?
  pub entries: List[Entry[E]]
  pub refused: Int = 0
  pub refusals: List[Refusal] = []
  pub forgotten: Bool = false
} derive Json
```

The server's reply: the last seq of this client it applied, a
snapshot when the client must restart from one, and the log after the
client's version (at most the server's batch).

[Source: `std/ui.xo:474`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L474)

### Server {#Server}

```xo
pub struct Server[M, E, sx: Effects] {}
```

The authority: the model, the log, and each client's last seq.

[Source: `std/ui.xo:491`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L491)

#### Server.model {#Server.model}

```xo
pub fn (s: Server[M, E, sx]) model() -> M
```

The authoritative model.

[Source: `std/ui.xo:513`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L513)

#### Server.version {#Server.version}

```xo
pub fn (s: Server[M, E, sx]) version() -> Int
```

The log version of the model: the number of Msgs logged (applied, or
refused by `allow`).

[Source: `std/ui.xo:519`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L519)

#### Server.applied {#Server.applied}

```xo
pub fn (s: Server[M, E, sx]) applied(client: Str) -> Int
```

The last seq applied for a client (0 for none).

[Source: `std/ui.xo:524`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L524)

#### Server.receive {#Server.receive}

```xo
pub fn (var s: Server[M, E, sx]) receive(up: Up[E]) -> Down[M, E] uses sx
```

Applies the client's next Msgs (each seq once, in order: a duplicate
or one after a gap is skipped, and the client sends it again) and
returns the reply. A client id the server does not know whose first
Msg is not seq 1 (forget dropped it) gets a reply with forgotten set
and nothing applied.

[Source: `std/ui.xo:533`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L533)

#### Server.receive_as {#Server.receive_as}

```xo
pub fn (var s: Server[M, E, sx]) receive_as(up: Up[E], principal: Str, allow: fn(M, Str, E) -> Str?) -> Down[M, E]? uses sx
```

receive for a client acting as principal (decision 0664): a client id
belongs to the principal of its first call, and None answers another
principal using it. allow answers None to apply each next Msg, or
Some(reason) to refuse it (decisions 0664, 0787): a refused Msg is
acknowledged, counted in the reply's refused, named with its reason in
the reply's refusals and logged as refused with the reason, not applied.

[Source: `std/ui.xo:554`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L554)

#### Server.forget {#Server.forget}

```xo
pub fn (var s: Server[M, E, sx]) forget(client: Str)
```

Forgets a client id (task #888, decision #388): its last seq, its
principal and its seq at the log's base, so the server keeps nothing
per id for clients that left; the host decides when (an idle time, a
signed out session). The log's entries of the client stay until
compact drops them. The id's next sync with Msgs past seq 1 gets a
reply with forgotten set, and the client starts again under a new id;
a client still waiting on Msgs the server applied sends them again
under that id, so forget a client only once it has nothing in flight.
SERVER_CLIENT is never forgotten.

[Source: `std/ui.xo:604`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L604)

#### Server.clients {#Server.clients}

```xo
pub fn (s: Server[M, E, sx]) clients() -> Int
```

The number of client ids the server keeps a seq for (SERVER_CLIENT's
too, once it applied a Msg).

[Source: `std/ui.xo:615`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L615)

#### Server.apply {#Server.apply}

```xo
pub fn (var s: Server[M, E, sx]) apply(msg: E) uses sx
```

Applies a Msg of the server's own (data loaded from elsewhere, a
timer): logged as the next seq of SERVER_CLIENT, so every replica
applies it in order; `allow` is not asked.

[Source: `std/ui.xo:627`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L627)

#### Server.reply {#Server.reply}

```xo
pub fn (s: Server[M, E, sx]) reply(client: Str, ver: Int) -> Down[M, E]
```

The reply for a client at version ver, without new Msgs.

[Source: `std/ui.xo:635`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L635)

#### Server.compact {#Server.compact}

```xo
pub fn (var s: Server[M, E, sx]) compact(keep: Int) uses sx
```

Drops all but the newest keep log entries; a client older than the
rest gets a snapshot.

[Source: `std/ui.xo:651`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L651)

### Batch {#Batch}

```xo
pub struct Batch {
  pub after: Int
  pub count: Int
  pub data: Bytes
}
```

One append to a scope's log: count entries as the versions after
`after`, encoded by the Scope (a backend never reads them).

[Source: `std/ui.xo:674`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L674)

### Store {#Store}

```xo
pub struct Store[fx: Effects] {
  pub append: fn(Str, Batch) -> Bool ! Str uses fx
  pub read: fn(Str, Int) -> List[Batch] ! Str uses fx
  pub snapshot: fn(Str) -> Batch? ! Str uses fx
  pub put_snapshot: fn(Str, Batch) -> () ! Str uses fx
}
```

Where scoped logs are kept. append is the one atomic operation, a
conditional create that every durable backend has (memory, a
directory, Postgres, S3, ...): it writes the batch only if the
scope's log ends at `after`, and answers false when another writer
took that version first.

[Source: `std/ui.xo:685`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L685)

### Scope {#Scope}

```xo
pub struct Scope[M: Json, E: Json, fx: Effects, sx: Effects] {}
```

A Server kept in step with one scope of a store: any number of Scopes
(in one process or many) share a scope's log, and each Msg is applied
once whichever Scope receives it. Each change reads the batches the
Scope lacks, applies the Msgs, and appends the new entries after the
version it read; when another Scope appended first it reads that
batch and applies the Msgs again.

[Source: `std/ui.xo:769`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L769)

#### Scope.catch_up {#Scope.catch_up}

```xo
pub fn (var c: Scope[M, E, fx, sx]) catch_up() -> () ! Str uses (sync, fx) uses sx
```

Reads and applies the entries other Scopes appended (from the store's
snapshot first when this copy is older than the batches kept).

[Source: `std/ui.xo:821`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L821)

#### Scope.receive {#Scope.receive}

```xo
pub fn (var c: Scope[M, E, fx, sx]) receive(up: Up[E]) -> Down[M, E] ! Str uses (sync, fx, sx)
```

Server.receive through the store.

[Source: `std/ui.xo:946`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L946)

#### Scope.receive_as {#Scope.receive_as}

```xo
pub fn (var c: Scope[M, E, fx, sx]) receive_as(up: Up[E], principal: Str, allow: fn(M, Str, E) -> Str?) -> Down[M, E]? ! Str uses (sync, fx, sx)
```

Server.receive_as through the store.

[Source: `std/ui.xo:951`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L951)

#### Scope.apply {#Scope.apply}

```xo
pub fn (var c: Scope[M, E, fx, sx]) apply(msg: E) -> () ! Str uses (sync, fx, sx)
```

Server.apply through the store.

[Source: `std/ui.xo:956`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L956)

#### Scope.forget {#Scope.forget}

```xo
pub fn (var c: Scope[M, E, fx, sx]) forget(client: Str)
```

Server.forget on this Scope's copy (task #919). The store keeps the
forget with the scope's next append (or the next snapshot, which no
longer names the id), and every Scope that reads that append forgets
the id too, so a copy started later from the store does not take it
back. Until then only this copy forgot it; a Scope dropped before its
next append leaves the id known, which costs memory, not correctness.

[Source: `std/ui.xo:966`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L966)

#### Scope.reply {#Scope.reply}

```xo
pub fn (var c: Scope[M, E, fx, sx]) reply(client: Str, ver: Int) -> Down[M, E] ! Str uses (sync, fx) uses sx
```

Server.reply after catching up.

[Source: `std/ui.xo:977`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L977)

#### Scope.model {#Scope.model}

```xo
pub fn (c: Scope[M, E, fx, sx]) model() -> M
```

The model and version this Scope has read (catch_up first for the
store's newest).

[Source: `std/ui.xo:984`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L984)

#### Scope.version {#Scope.version}

```xo
pub fn (c: Scope[M, E, fx, sx]) version() -> Int
```

[Source: `std/ui.xo:988`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L988)

#### Scope.compact {#Scope.compact}

```xo
pub fn (var c: Scope[M, E, fx, sx]) compact(keep: Int) -> () ! Str uses (sync, fx) uses sx
```

Server.compact on this Scope's copy, and a snapshot at the new base
for the store (which may then drop the batches before it).

[Source: `std/ui.xo:994`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L994)

### Objects {#Objects}

```xo
pub struct Objects[fx: Effects] {
  pub create: fn(Str, Bytes) -> Bool ! Str uses fx
  pub put: fn(Str, Bytes) -> () ! Str uses fx
  pub get: fn(Str) -> Bytes? ! Str uses fx
  pub list: fn(Str, Str) -> List[Str] ! Str uses fx
}
```

Objects in a bucket (S3, R2, GCS, MinIO, ...): the four calls
object_store needs, which a program writes over its SDK.

[Source: `std/ui.xo:1188`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1188)

### Bus {#Bus}

```xo
pub struct Bus[fx: Effects] {
  pub publish: fn(Str, Int) uses fx
  pub subscribe: fn(fn(Str, Int) uses sync) uses fx
}
```

Notices of new versions between instances (decision 0686), chosen
apart from the store: an instance publishes after each append, and
every instance subscribed to the scope hears it (in process, Postgres
LISTEN/NOTIFY, Redis, NATS, or polling the store).
A subscriber hears each (scope, version) appended, for every scope (an
instance keeps the scopes it serves and skips the rest), and a negative
version when notices may have been missed (a reconnect): it then reads
the store before it trusts any copy again.

[Source: `std/ui.xo:1394`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1394)

### Replica {#Replica}

```xo
pub struct Replica[M, E] {}
```

A client's copy: the confirmed model at a log version and its own
Msgs not yet in the log.

[Source: `std/ui.xo:1543`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1543)

#### Replica.send {#Replica.send}

```xo
pub fn (var r: Replica[M, E]) send(msg: E)
```

Applies msg locally at once and queues it for the server.

[Source: `std/ui.xo:1562`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1562)

#### Replica.model {#Replica.model}

```xo
pub fn (r: Replica[M, E]) model() -> M
```

What the client shows: its pending Msgs over the confirmed model,
except those the App confirms (they wait for the server).

[Source: `std/ui.xo:1569`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1569)

#### Replica.awaiting {#Replica.awaiting}

```xo
pub fn (r: Replica[M, E]) awaiting() -> List[E]
```

The pending Msgs the App confirms, oldest first: the view shows them
as waiting, never as done.

[Source: `std/ui.xo:1577`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1577)

#### Replica.confirmed {#Replica.confirmed}

```xo
pub fn (r: Replica[M, E]) confirmed() -> M
```

The confirmed model, as the server had it at version().

[Source: `std/ui.xo:1583`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1583)

#### Replica.version {#Replica.version}

```xo
pub fn (r: Replica[M, E]) version() -> Int
```

The log version the confirmed model is at.

[Source: `std/ui.xo:1588`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1588)

#### Replica.pending {#Replica.pending}

```xo
pub fn (r: Replica[M, E]) pending() -> Int
```

The number of Msgs not yet confirmed.

[Source: `std/ui.xo:1593`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1593)

#### Replica.outbox {#Replica.outbox}

```xo
pub fn (r: Replica[M, E]) outbox() -> Up[E]
```

The sync to send: the Msgs the server has not acknowledged. Send it
whenever there is a connection; a lost one is sent again next time.

[Source: `std/ui.xo:1599`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1599)

#### Replica.receive {#Replica.receive}

```xo
pub fn (var r: Replica[M, E]) receive(d: Down[M, E])
```

Takes the server's reply: a snapshot if any, then the log entries that
follow the confirmed version (others are skipped); confirmed Msgs of
this client leave pending.

[Source: `std/ui.xo:1607`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1607)

#### Replica.forgotten {#Replica.forgotten}

```xo
pub fn (r: Replica[M, E]) forgotten() -> Bool
```

Whether the server's last reply said it forgot this client's id
(Down.forgotten): the replica waits for renew.

[Source: `std/ui.xo:1634`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1634)

#### Replica.renew {#Replica.renew}

```xo
pub fn (var r: Replica[M, E]) renew(client: Str)
```

Takes client as the replica's new id after the server forgot the old
one: the pending Msgs are numbered again from 1 and sent with the
next outbox.

[Source: `std/ui.xo:1641`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1641)

### PageState {#PageState}

```xo
pub struct PageState[M] {
  pub ver: Int
  pub model: M
  pub user: Str = ""
  pub uver: Int = 0
} derive Json
```

The page's state as the client runtime reads it.

[Source: `std/ui.xo:1665`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1665)

### Sync {#Sync}

```xo
pub struct Sync[M, E] {
  pub down: Down[M, E]
  pub ver: Int
  pub html: Str
  pub model: M? = None
  pub same: Bool = false
  pub build: Str = ""
  pub seen: Str = ""
  pub user: UserDown? = None
} derive Json
```

The reply to the browser runtime: the protocol reply, the log version
the server is at, and the view rendered for the server's model.

[Source: `std/ui.xo:1758`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1758)

### ClientIn {#ClientIn}

```xo
pub struct ClientIn[M, E] {
  pub model: M
  pub pending: List[E]
  pub query: Str = ""
  pub user: Str? = None
  pub upending: List[Str] = []
} derive Json
```

What a browser hands its App's client program: the server's confirmed
model and the Msgs it has sent that the server has not confirmed.

[Source: `std/ui.xo:1784`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1784)

### ClientOut {#ClientOut}

```xo
pub struct ClientOut {
  pub html: Str
  pub awaiting: Int
} derive Json
```

What the client program answers: the view of the predicted model, and
how many of the pending Msgs wait for the server (App.confirm).

[Source: `std/ui.xo:1800`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1800)

### Lease {#Lease}

```xo
pub struct Lease[fx: Effects] {
  pub me: Str
  pub forward: fn(Str, http.Request) -> http.Response ! Str uses fx
  pub now_ms: fn() -> Int uses fx
  pub term_ms: Int = 10000
}
```

How Hosts on one store share a hot scope (decision 0686). An instance
that loses an append race on a scope takes a lease on it, kept in the
store, and the other instances forward that scope's syncs to it while
the lease lasts: one instance appends, batching what arrives together,
instead of every instance racing for each version. A lease only routes
work: appends stay conditional, so an instance that has not heard of a
lease, or whose holder is unreachable, still writes correctly. The
Host performs what the calls do (they reach other instances and read
a clock).

[Source: `std/ui.xo:1941`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1941)

### Commands {#Commands}

```xo
pub struct Commands[M, E, cx: Effects] {}
```

Side effects a Msg asks for (decision 0692): the commands planned for
each Msg the Host commits, run once each, by the instance that
committed the Msg, after the append, in a task of `tasks`. A command's
result, if any, is applied as a server Msg (Host.apply), so every
replica sees it. At most once: a crash before a command finishes
loses it.

[Source: `std/ui.xo:1960`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1960)

### Host {#Host}

```xo
pub struct Host[M: Json, E: Json, fx: Effects, bx: Effects, lx: Effects, cx: Effects, sx: Effects] {}
```

An App served over HTTP (decision 0686): its state in scopes of a
store, each scope this instance serves cached here behind its own lock.

[Source: `std/ui.xo:2002`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2002)

#### Host.live {#Host.live}

```xo
pub fn (h: Host[M, E]) live() -> Int
```

The number of live connections.

[Source: `std/ui.xo:2330`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2330)

#### Host.apply {#Host.apply}

```xo
pub fn (h: Host[M, E]) apply(msg: E, scope: Str? = None) uses sync
```

Applies a Msg of the server's own (Server.apply) to a scope (the
Host's own by default) and wakes its live pages: how data from
elsewhere (a database, a queue, a timer) reaches the model.

[Source: `std/ui.xo:2337`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2337)

#### Host.try_apply {#Host.try_apply}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) try_apply(msg: E, scope: Str? = None) -> () ! Str uses (sync, fx, bx, lx, cx, sx)
```

Host.apply, with the store's error (decision 0686).

[Source: `std/ui.xo:2342`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2342)

#### Host.commands_running {#Host.commands_running}

```xo
pub fn (h: Host[M, E]) commands_running() -> Int
```

The commands started and not yet finished (their result applied).

[Source: `std/ui.xo:2410`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2410)

#### Host.model {#Host.model}

```xo
pub fn (h: Host[M, E]) model(scope: Str? = None) -> M uses sync
```

The model of a scope (the Host's own by default) now.

[Source: `std/ui.xo:2418`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2418)

#### Host.forget {#Host.forget}

```xo
pub fn (h: Host[M, E]) forget(client: Str) uses sync
```

Forgets a client id (Server.forget, task #919) in every scope this
instance holds and in each principal's own state it holds
(App.with_user): the host decides when (an idle time, a signed out
session), once the client has nothing in flight. Each scope's store
keeps the forget with that scope's next append, so other instances
and an instance started later from the store forget the id too. The
client's next sync with Msgs gets Down.forgotten (UserDown.forgotten
for its own state), and the browser runtime takes a new id and sends
its queued Msgs again, numbered from 1.

[Source: `std/ui.xo:2438`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2438)

#### Host.poll {#Host.poll}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) poll() -> Int uses (sync, fx)
```

Reads the store for each scope this instance holds (the polling bus of
decision 0686, for a store no notice service sits beside): a scope
another instance appended to since this one last read it wakes its
live pages, as a notice on a bus would. Answers how many scopes had
news; a scope the store cannot read now is tried at the next poll.

[Source: `std/ui.xo:2564`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2564)

#### Host.poll_every {#Host.poll_every}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) poll_every(tasks: task.Group, clock: Clock, every: Duration = 1s) uses (sync, fx, clock)
```

Polls (Host.poll) every `every` in a task of tasks until it is
canceled: with local_bus, Hosts on one store hear each other's appends
within `every`, at one store read per held scope each time.

[Source: `std/ui.xo:2607`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2607)

#### Host.mount {#Host.mount}

```xo
pub fn (h: Host[M, E, fx, bx, lx, cx, sx]) mount(var r: http.Router, prefix: Str = "") uses (bx, cx, fx, lx, sx)
```

Adds the routes to r under prefix ("" or a path like "/todo"): GET
prefix/ (the page), GET prefix/_xo/ui.js (the runtime), POST
prefix/_xo/sync (an Up as JSON, answered with a Sync) and GET
prefix/_xo/live (a websocket that sends the server's version as text
now and whenever it changes). The sync route
takes only `Content-Type: application/json`, which a cross-site form
cannot send without CORS (415 otherwise); a body that is not an Up is
400. `?thin=1` leaves the log entries out of the reply, for a client
that shows the rendered view; `?model=1` adds the model the client
predicts from, and `?model=1&view=0` leaves the rendered view out, for
a wasm client that renders its own (task #451).

[Source: `std/ui.xo:2781`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2781)

### RoomEvent {#RoomEvent}

```xo
pub enum RoomEvent[I] {
  Join(player: Str)
  Leave(player: Str)
  Input(player: Str, input: I)
}
```

What a room's step is given each tick (decision 0695): the events the
room received since the last tick, in the order it received them.

[Source: `std/ui.xo:3661`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3661)

### Game {#Game}

```xo
pub struct Game[S, I] {
  pub init: fn(Str) -> S
  pub step: fn(S, List[RoomEvent[I]]) -> S
  pub view: fn(S, Str) -> Bytes
}
```

A real-time game (decision 0695): a room's state S starts at init
(given the room's key) or the room's last snapshot, steps on a fixed
tick through step with the tick's events, and each player is sent
view's bytes of it, as a delta from the bytes they were last sent (a
fixed layout keeps deltas small).

[Source: `std/ui.xo:3675`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3675)

### Rooms {#Rooms}

```xo
pub struct Rooms[S: Json, I: Json, fx: Effects] {}
```

The rooms of a Game (decision 0695), each stepped hz times a second by
a task of the instance serving it while a player is connected, and
for idle_ms after the last leaves; its state is put in store as a
snapshot every snapshot_ms and when it closes, never per input, and a
room opened again starts from its snapshot. One instance serves a
room (route a room's connections to one instance until rooms take a
lease).

[Source: `std/ui.xo:3728`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3728)

#### Rooms.stats {#Rooms.stats}

```xo
pub fn (r: Rooms[S, I, fx]) stats() -> RoomStats uses sync
```

[Source: `std/ui.xo:3773`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3773)

#### Rooms.tick_of {#Rooms.tick_of}

```xo
pub fn (r: Rooms[S, I, fx]) tick_of(key: Str) -> Int? uses sync
```

The tick room key is at, None when it is not open.

[Source: `std/ui.xo:3778`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3778)

#### Rooms.mount {#Rooms.mount}

```xo
pub fn (r: Rooms[S, I, fx]) mount(var router: http.Router, prefix: Str = "") uses (sync, fx, clock)
```

Serves the rooms: a room's websocket at prefix/_xo/room?room=NAME,
and the browser's room client at prefix/_xo/room.js (xoRoom(url,
onframe) connects, calls onframe(view, tick, ack) with each view as a
Uint8Array, and answers an object whose send(input) sends an input
and answers its seq).

[Source: `std/ui.xo:4058`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L4058)

### RoomStats {#RoomStats}

```xo
pub struct RoomStats {
  pub open: Int
  pub ticks: Int
  pub step_us: Int
  pub late: Int
  pub snapshots: Int
}
```

What the rooms did: open rooms, ticks stepped, time in step and view
(microseconds), ticks that started late, and snapshots put.

[Source: `std/ui.xo:3765`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3765)

## Functions

### app {#app}

```xo
pub fn app[M, E](init: M, update: fn(M, E) -> M, view: fn(M) -> Html) -> App[M, E, ()]
```

An App whose Msgs all show at once (confirm says false for each).

[Source: `std/ui.xo:118`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L118)

### text {#text}

```xo
pub fn text(s: Str) -> Html
```

A text node.

[Source: `std/ui.xo:225`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L225)

### el {#el}

```xo
pub fn el(tag: Str, attrs: List[Attr] = [], kids: List[Html] = []) -> Html
```

An element. A tag is lower case letters, digits and `-`, starting with
a letter; `script`, `style`, `iframe`, `object` and `embed` are
refused (a fault at render), since a view never carries code.

[Source: `std/ui.xo:232`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L232)

### attr {#attr}

```xo
pub fn attr(name: Str, value: Str) -> Attr
```

An attribute. A name is lower case letters, digits and `-`, starting
with a letter, and never `on...` (event handlers are `on`); a fault at
render otherwise. A URL attribute (href, src, action, formaction)
whose scheme is not http, https, mailto or tel, or relative, renders
as `about:invalid#xo-unsafe` (html/template's rule).

[Source: `std/ui.xo:241`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L241)

### flag {#flag}

```xo
pub fn flag(name: Str, on: Bool) -> Attr
```

A boolean attribute (checked, disabled, selected, required, hidden,
open): rendered as `name=""` when on, left out when not (decision
0787). `ui.flag("checked", item.done)`. The client runtime keeps a
checkbox's, radio's and option's live state in step with it.

[Source: `std/ui.xo:249`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L249)

### not_found {#not_found}

```xo
pub fn not_found(page: Html) -> Html
```

The page for a path the view does not know (with_path_view,
with_user_path_view; task #1507): the Host answers it with status 404.
It marks page's root element (`data-xo-status="404"`); a text page is
wrapped in a div.

[Source: `std/ui.xo:257`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L257)

### refusal {#refusal}

```xo
pub fn refusal(attrs: List[Attr] = []) -> Html
```

Where the client runtime shows why the server refused this page's last
Msg (`refuse`, decision 0787): a `<p role="alert">` the runtime fills,
empty again after the next accepted Msg. The root element carries
`data-xo-refused-reason` too, for CSS.

[Source: `std/ui.xo:274`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L274)

### on {#on}

```xo
pub fn on[E: Json](event: Str, msg: E) -> Attr
```

An event that sends msg: `on("click", Msg.Add)` renders
`data-xo-click` holding msg as JSON, which the client runtime sends.

[Source: `std/ui.xo:287`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L287)

### on_user {#on_user}

```xo
pub fn on_user[UA: Json](event: Str, act: UA) -> Attr
```

An event that sends act to the principal's own state (App.with_user):
renders `data-xo-u` and the event (`data-xo-uclick`), queued apart from
shared Msgs and synced to every device of the principal. `field`
placeholders work as in `on`.

[Source: `std/ui.xo:295`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L295)

### render {#render}

```xo
pub fn render(h: Html) -> Str
```

The HTML text of a view.

[Source: `std/ui.xo:349`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L349)

### server {#server}

```xo
pub fn server[M, E, sx: Effects](app: App[M, E, sx], max_batch: Int = 256) -> Server[M, E, sx]
```

A server at the app's initial model. A reply carries at most
max_batch log entries (at least 1).

[Source: `std/ui.xo:508`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L508)

### memory_store {#memory_store}

```xo
pub fn memory_store() -> Store[sync]
```

A store in this process's memory: one instance, or tests of several
Scopes sharing it.

[Source: `std/ui.xo:700`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L700)

### scope {#scope}

```xo
pub fn scope[M: Json, E: Json, fx: Effects, sx: Effects](app: App[M, E, sx], store: Store[fx], key: Str = "", max_batch: Int = 256) -> Scope[M, E, fx, sx]
```

A Scope of store's log key, for app.

[Source: `std/ui.xo:788`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L788)

### dir_store {#dir_store}

```xo
pub fn dir_store(f: Fs, dir: Str) -> Store[fs]
```

A store in a directory (decision 0686): one directory per scope, a file
per batch named by its `after`, and `snapshot.json`. An append holds
the scope's file lock, checks the log ends at `after`, and renames the
batch into place, so processes on one host (or one shared file system
with working locks) share it and a reader never sees part of a batch.

[Source: `std/ui.xo:1021`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1021)

### sql_store {#sql_store}

```xo
pub fn sql_store[fx: Effects](db: sql.Db[fx], table: Str = "xo_ui_log") -> Store[(net.dial, fx)] ! Str uses (net.dial, fx)
```

A store in SQL tables (decision 0686): Postgres (or any std/sql
database), `table` for batches and `table_snap` for snapshots, both
created if missing. An append is one INSERT that writes the batch only
when the log ends at `after`; the key (scope, after) turns a race into
a lost append. Instances on any number of hosts share it.
Open db with max_idle at max_open: with sql.open's 2 a loaded Host
closes and redials connections until it runs out of local ports.

[Source: `std/ui.xo:1088`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1088)

### object_store {#object_store}

```xo
pub fn object_store[fx: Effects](o: Objects[fx], prefix: Str = "xo-ui/") -> Store[(sync, fx)]
```

A store in a bucket (decision 0686): an object per batch named by the
scope (in hex) and its `after`, zero padded, and one snapshot object
per scope. An append is a conditional create: a writer appends only at
the end of the log it read, so the name is free exactly when the log
still ends there, and instances on any number of hosts share it with
no lock. Batches stay after a snapshot (a deleted name could be taken
again by a writer that had not seen it, so a bucket lifecycle rule
must not expire them); readers start at the snapshot's batch, so the
old ones are not read.

[Source: `std/ui.xo:1212`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1212)

### local_bus {#local_bus}

```xo
pub fn local_bus() -> Bus[sync]
```

A bus within this process: every Host given it hears the others.

[Source: `std/ui.xo:1400`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1400)

### pg_bus {#pg_bus}

```xo
pub fn pg_bus[fx: Effects](db: sql.Db[fx], tasks: task.Group, clock: Clock[clock], channel: Str = "xo_ui") -> Bus[(sync, net.dial, fx, clock)]
```

A bus over Postgres LISTEN/NOTIFY (decision 0686): publish tells this
instance's subscribers at once and queues a NOTIFY on `channel`
("version:scope") that a task sends, so the writer waits no round trip;
what queues while one query goes out is sent in the next, the newest
version per scope and up to 100 NOTIFYs a query. Open db with max_idle
at max_open (sql.open keeps 2 idle, as Go does): under load the pool
otherwise redials Postgres on most queries. The first subscribe starts a
task in tasks holding one connection that LISTENs and hands each notice
to the scope's subscribers. After every LISTEN (the first and each
reconnect, a second apart while the database is away) the subscribers
hear -1 and read the store, since notices sent meanwhile are lost.

[Source: `std/ui.xo:1431`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1431)

### replica {#replica}

```xo
pub fn replica[M, E, sx: Effects](app: App[M, E, sx], client: Str, model: M, ver: Int) -> Replica[M, E]
```

A replica for client starting from model at log version ver (the
state a server rendered page carries).

[Source: `std/ui.xo:1557`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1557)

### page {#page}

```xo
pub fn page[M: Json, E, sx: Effects](app: App[M, E, sx], model: M, ver: Int, title: Str = "", runtime_src: Str = "/_xo/ui.js", sync_url: Str = "/_xo/sync", css: Str = "", live_url: Str = "", wasm_url: Str = "", build: Str = "", seen: Str = "", query: Str = "", user: Str = "", uver: Int = 0, subset: Bool = false, base: Str = "") -> Str
```

A whole HTML document for model at log version ver: the rendered view
in `<div id="xo-ui">`, so the page reads before any script runs, and
the state as JSON in `<script type="application/json" id="xo-state">`
for the client runtime at runtime_src, which syncs with sync_url and,
when live_url is not "", listens there for new versions. css,
if any, goes in a `<style>` element in the head.

[Source: `std/ui.xo:1680`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1680)

### field {#field}

```xo
pub fn field(name: Str) -> Str
```

A placeholder for the value of the form field `name`, filled in by the
client runtime when the event fires: `on("submit",
Msg.Add(title: field("title")))` sends the form's `title` field. A
field the form lacks is "". Only Str fields of a Msg can hold one.

[Source: `std/ui.xo:1750`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1750)

### predict {#predict}

```xo
pub fn predict[M, E, sx: Effects](app: App[M, E, sx], input: ClientIn[M, E]) -> ClientOut
```

The view of the pending Msgs folded over the confirmed model, leaving
out those the App confirms (they wait for the server, as in a
Replica). The browser runs this, built for wasm, on every event.

[Source: `std/ui.xo:1808`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1808)

### client_main {#client_main}

```xo
pub fn client_main[M: Json, E: Json, sx: Effects](stdio: Stdio, app: App[M, E, sx]) -> () ! Str uses stdio
```

The main of an App's client program, built with `--targets=wasip1/wasm`
and given to `host(client: ...)`: reads a ClientIn as JSON on stdin and
writes the ClientOut as JSON on stdout.

[Source: `std/ui.xo:1843`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1843)

### serve_runtime {#serve_runtime}

```xo
pub fn serve_runtime(var r: http.Router, prefix: Str = "")
```

Serves the runtime at prefix/_xo/ui.js (a Host's mount does this for
its prefix): for server pages that load it without an App
(decision 0670). The stamped URL is runtime_url(prefix).

[Source: `std/ui.xo:1853`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1853)

### runtime_url {#runtime_url}

```xo
pub fn runtime_url(prefix: Str = "") -> Str
```

The stamped URL of the runtime served under prefix, for a server
page's script element (decision 0670).

[Source: `std/ui.xo:1871`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1871)

### plain {#plain}

```xo
pub fn plain(title: Str, body: Html, css: Str = "", prefix: Str = "") -> Str
```

A server page the runtime takes over (decision 0670): links, forms and
frames on it, and links to it from other such pages, work without a
full load. body is the page's content; css goes in a style element;
prefix is where the runtime is served (serve_runtime, or a Host's
mount).

[Source: `std/ui.xo:1880`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1880)

### commands {#commands}

```xo
pub fn commands[M, E, C, cx: Effects](tasks: task.Group, of: fn(M, E) -> List[C], run: fn(C) -> E? uses cx) -> Commands[M, E, cx]
```

Commands: of names the commands for a Msg from the model before it
(pure, like update; clients and predictions never call it) and run
performs one, answering the Msg to apply with its result (None: none).
A Msg the server refuses plans none.

[Source: `std/ui.xo:1970`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L1970)

### host {#host}

```xo
pub fn host[M: Json, E: Json, cx: Effects, sx: Effects](app: App[M, E, sx], title: Str = "", css: Str = "", max_batch: Int = 256, client: Bytes = b"", auth: (fn(http.Request) -> Str? uses sync)? = None, allow: (fn(M, Str, E) -> Str?)? = None, redact: (fn(M, Str) -> M)? = None, signin_url: Str = "", keep: Int = 10000, scope_of: (fn(Str, Str) -> Str?)? = None, max_scopes: Int = 1000, commands: Commands[M, E, cx]? = None, subset: (fn(M, url.Values) -> M)? = None) -> Host[M, E, sync, sync, sync, cx, sx]
```

A host for app starting at app.init: one instance, its log in memory.
scope_of puts each page in a scope of its own (a room, a tenant, a
user), of which the instance keeps at most max_scopes.

[Source: `std/ui.xo:2108`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2108)

### host_with {#host_with}

```xo
pub fn host_with[M: Json, E: Json, fx: Effects, bx: Effects, lx: Effects, cx: Effects, sx: Effects](app: App[M, E, sx], store: Store[fx], bus: Bus[bx], scope: Str = "", title: Str = "", css: Str = "", max_batch: Int = 256, client: Bytes = b"", auth: (fn(http.Request) -> Str? uses sync)? = None, allow: (fn(M, Str, E) -> Str?)? = None, redact: (fn(M, Str) -> M)? = None, signin_url: Str = "", keep: Int = 10000, scope_of: (fn(Str, Str) -> Str?)? = None, max_scopes: Int = 1000, lease: Lease[lx]? = None, commands: Commands[M, E, cx]? = None, subset: (fn(M, url.Values) -> M)? = None) -> Host[M, E, fx, bx, lx, cx, sx] uses bx
```

A host whose scopes live in store, hearing other instances' appends on
bus (decision 0686): Hosts given one store and one bus act as one App
behind a load balancer. `scope` is the scope of every page without
scope_of. The Host performs what the store and bus perform (a memory
store: sync; a networked one: net).

[Source: `std/ui.xo:2121`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L2121)

### game {#game}

```xo
pub fn game[S, I](init: fn(Str) -> S, step: fn(S, List[RoomEvent[I]]) -> S, view: fn(S, Str) -> Bytes) -> Game[S, I]
```

[Source: `std/ui.xo:3681`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3681)

### rooms {#rooms}

```xo
pub fn rooms[S: Json, I: Json, fx: Effects](g: Game[S, I], store: Store[fx], tasks: task.Group, clock: Clock[clock], hz: Int = 20, snapshot_ms: Int = 5000, idle_ms: Int = 10000, auth: (fn(http.Request) -> Str? uses sync)? = None, room_of: (fn(Str, Str) -> Str?)? = None) -> Rooms[S, I, fx]
```

Rooms of g whose snapshots go to store and whose tick tasks run in
tasks.

[Source: `std/ui.xo:3752`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3752)

### room_frame {#room_frame}

```xo
pub fn room_frame(last: Bytes, tick: Int, ack: Int, view: Bytes) -> Bytes
```

One frame a room sends a connection (decision 0695): a kind byte (0:
the whole view, 1: a delta from last), the tick and the newest input
seq of the connection's the state includes (uvarints), then the view
or the delta: the view's length, then runs of (bytes kept from last,
bytes that follow, those bytes), the rest kept from last. The smaller
of the two is sent.

[Source: `std/ui.xo:3920`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3920)

### room_view {#room_view}

```xo
pub fn room_view(last: Bytes, frame: Bytes) -> (Int, Int, Bytes)?
```

A room frame read against the view last read (room_frame): its tick,
ack and view; None when it is not a frame of that view.

[Source: `std/ui.xo:3972`](https://github.com/xo-lang/xo/blob/main/std/ui.xo#L3972)
