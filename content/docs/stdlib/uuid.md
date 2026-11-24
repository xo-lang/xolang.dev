---
title: "std/uuid"
linkTitle: "uuid"
description: "RFC 9562 UUIDs, following github.com/google/uuid: random (v4) and time ordered (v7) ones from the Rand and Clock capabilities, and parsing."
toc: true
module: "std/uuid"
source: "https://github.com/xo-lang/xo/blob/main/std/uuid.xo"
generated: "scripts/sync-content.py from `xo doc std/uuid`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`TOP`](#TOP)
- const [`NAMESPACE_DNS`](#NAMESPACE_DNS)
- const [`NAMESPACE_URL`](#NAMESPACE_URL)
- const [`NAMESPACE_OID`](#NAMESPACE_OID)
- const [`NAMESPACE_X500`](#NAMESPACE_X500)
- const [`G1582`](#G1582)
- type [`Uuid`](#Uuid)
  - method [`Uuid.bytes`](#Uuid.bytes)
  - method [`Uuid.version`](#Uuid.version)
  - method [`Uuid.display`](#Uuid.display)
  - method [`Uuid.debug`](#Uuid.debug)
  - method [`Uuid.variant`](#Uuid.variant)
  - method [`Uuid.urn`](#Uuid.urn)
  - method [`Uuid.time`](#Uuid.time)
  - method [`Uuid.unix_time`](#Uuid.unix_time)
  - method [`Uuid.clock_sequence`](#Uuid.clock_sequence)
  - method [`Uuid.node_id`](#Uuid.node_id)
- type [`UuidErr`](#UuidErr)
  - method [`UuidErr.display`](#UuidErr.display)
- type [`Variant`](#Variant)
  - method [`Variant.display`](#Variant.display)
- fn [`json_text`](#json_text)
- fn [`fail`](#fail)
- fn [`of_words`](#of_words)
- fn [`word_of`](#word_of)
- fn [`with_bits`](#with_bits)
- fn [`v4`](#v4)
- fn [`v7`](#v7)
- fn [`urn_at`](#urn_at)
- fn [`decode`](#decode)
- fn [`parse`](#parse)
- fn [`from_bytes`](#from_bytes)
- fn [`nil`](#nil)
- fn [`max`](#max)
- fn [`hash`](#hash)
- fn [`v3`](#v3)
- fn [`v5`](#v5)
- fn [`seq_node`](#seq_node)
- fn [`ticks`](#ticks)
- fn [`v1`](#v1)
- fn [`v6`](#v6)

## Constants

### TOP {#TOP}

```xo
const TOP: Int = Int.min
```

The top bit of a word: flipped in a Uuid's stored words so that their
signed order is the bytes' order.

[Source: `std/uuid.xo:42`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L42)

### NAMESPACE_DNS {#NAMESPACE_DNS}

```xo
pub const NAMESPACE_DNS: Uuid = Uuid{hi: -1466000772181454383, lo: 50666321780945096}
```

The namespaces of RFC 9562 appendix C (google/uuid's NameSpaceDNS,
NameSpaceURL, NameSpaceOID, NameSpaceX500), stored as Uuid keeps its
words (the top bit flipped).

[Source: `std/uuid.xo:144`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L144)

### NAMESPACE_URL {#NAMESPACE_URL}

```xo
pub const NAMESPACE_URL: Uuid = Uuid{hi: -1466000767886487087, lo: 50666321780945096}
```

[Source: `std/uuid.xo:145`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L145)

### NAMESPACE_OID {#NAMESPACE_OID}

```xo
pub const NAMESPACE_OID: Uuid = Uuid{hi: -1466000763591519791, lo: 50666321780945096}
```

[Source: `std/uuid.xo:146`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L146)

### NAMESPACE_X500 {#NAMESPACE_X500}

```xo
pub const NAMESPACE_X500: Uuid = Uuid{hi: -1466000755001585199, lo: 50666321780945096}
```

[Source: `std/uuid.xo:147`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L147)

### G1582 {#G1582}

```xo
const G1582: Int = 122192928000000000
```

100 nanosecond intervals from 1582-10-15 (the Gregorian reform) to the
Unix epoch (google/uuid's g1582ns100).

[Source: `std/uuid.xo:174`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L174)

## Types

### Uuid {#Uuid}

```xo
pub struct Uuid {
  hi: Int
  lo: Int
} derive Ord, Json(via: Str, to: json_text, from: parse)
```

A UUID: its 16 bytes as two words. `u.display()` (or `"${u}"`) is its
canonical text, `u.bytes()` its bytes, `u < v` the order of its bytes.
@internal: use `u.bytes()` and `uuid.from_bytes(b)`, `u.display()` and `uuid.parse(s)`, or `u < v`

[Source: `std/uuid.xo:17`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L17)

#### Uuid.bytes {#Uuid.bytes}

```xo
pub fn (u: Uuid) bytes() -> Bytes
```

[Source: `std/uuid.xo:127`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L127)

#### Uuid.version {#Uuid.version}

```xo
pub fn (u: Uuid) version() -> Int
```

[Source: `std/uuid.xo:129`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L129)

#### Uuid.display {#Uuid.display}

```xo
pub fn (u: Uuid) display() -> Str
```

[Source: `std/uuid.xo:131`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L131)

#### Uuid.debug {#Uuid.debug}

```xo
pub fn (u: Uuid) debug() -> Str
```

`Uuid("<its text>")`, as when a Uuid was its text.

[Source: `std/uuid.xo:134`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L134)

#### Uuid.variant {#Uuid.variant}

```xo
pub fn (u: Uuid) variant() -> Variant
```

[Source: `std/uuid.xo:225`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L225)

#### Uuid.urn {#Uuid.urn}

```xo
pub fn (u: Uuid) urn() -> Str
```

urn:uuid: and the text (RFC 9562 4; google/uuid's URN).

[Source: `std/uuid.xo:240`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L240)

#### Uuid.time {#Uuid.time}

```xo
pub fn (u: Uuid) time() -> Int
```

The time of a time based UUID in 100 ns intervals since 1582-10-15
(google/uuid's UUID.Time): version 7's milliseconds, version 1's layout
for the rest but 6, whose first 8 bytes google/uuid v1.6.0 returns as
they are (so a v6 UUID's time() is not its creation time; unix_time
of v1 and v7 UUIDs is).

[Source: `std/uuid.xo:247`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L247)

#### Uuid.unix_time {#Uuid.unix_time}

```xo
pub fn (u: Uuid) unix_time() -> (Int, Int)
```

The time as Unix seconds and nanoseconds (google/uuid's Time.UnixTime).

[Source: `std/uuid.xo:262`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L262)

#### Uuid.clock_sequence {#Uuid.clock_sequence}

```xo
pub fn (u: Uuid) clock_sequence() -> Int
```

The clock sequence of a version 1, 2 or 6 UUID: 14 bits (google/uuid's
UUID.ClockSequence).

[Source: `std/uuid.xo:269`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L269)

#### Uuid.node_id {#Uuid.node_id}

```xo
pub fn (u: Uuid) node_id() -> Bytes
```

The node of a version 1, 2 or 6 UUID: its last 6 bytes (google/uuid's
UUID.NodeID).

[Source: `std/uuid.xo:273`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L273)

### UuidErr {#UuidErr}

```xo
pub struct UuidErr {
  pub msg: Str
}
```

Displays as google/uuid's texts: `invalid UUID length: 35`,
`invalid UUID format`, `invalid urn prefix: "urn:uid::"`.

[Source: `std/uuid.xo:32`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L32)

#### UuidErr.display {#UuidErr.display}

```xo
pub fn (e: UuidErr) display() -> Str
```

[Source: `std/uuid.xo:36`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L36)

### Variant {#Variant}

```xo
pub enum Variant {
  Invalid
  Rfc4122
  Reserved
  Microsoft
  Future
} derive Eq, Debug
```

A UUID's variant: the layout its bits 64 to 66 name (google/uuid's
Variant; `Invalid` is never a UUID's).

[Source: `std/uuid.xo:206`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L206)

#### Variant.display {#Variant.display}

```xo
pub fn (v: Variant) display() -> Str
```

Invalid, RFC4122, Reserved, Microsoft or Future (google/uuid's String).

[Source: `std/uuid.xo:215`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L215)

## Functions

### json_text {#json_text}

```xo
fn json_text(u: Uuid) -> Str
```

A Uuid's JSON form: its canonical text as a string (google/uuid's
MarshalText, pgx pgtype.UUID's MarshalJSON); decoding takes any form
`parse` does.

[Source: `std/uuid.xo:28`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L28)

### fail {#fail}

```xo
fn fail(msg: Str) -> UuidErr
```

[Source: `std/uuid.xo:38`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L38)

### of_words {#of_words}

```xo
fn of_words(hi: Int, lo: Int) -> Uuid
```

The Uuid of the words hi and lo (the bytes, the first highest).

[Source: `std/uuid.xo:45`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L45)

### word_of {#word_of}

```xo
fn word_of(b: Bytes, i: Int) -> Int
```

The word of b[i..i + 8], the first byte highest (one load natively).

[Source: `std/uuid.xo:48`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L48)

### with_bits {#with_bits}

```xo
fn with_bits(hi: Int, lo: Int, version: Int) -> Uuid
```

The version and the RFC 9562 variant (10xx) set in the words.

[Source: `std/uuid.xo:51`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L51)

### v4 {#v4}

```xo
pub fn v4(r: Rand) -> Uuid uses rand
```

A random UUID (version 4): 122 random bits.

[Source: `std/uuid.xo:58`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L58)

### v7 {#v7}

```xo
pub fn v7(r: Rand, c: Clock) -> Uuid uses (rand, clock)
```

A time ordered UUID (version 7): the Unix time in milliseconds, then 74
random bits, so keys made later sort later (to the millisecond).

[Source: `std/uuid.xo:65`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L65)

### urn_at {#urn_at}

```xo
fn urn_at(s: Bytes, off: Int) -> Bool
```

Whether s[off..off + 9] is "urn:uuid:" in any case.

[Source: `std/uuid.xo:73`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L73)

### decode {#decode}

```xo
fn decode(s: Bytes, off: Int, dashed: Bool) -> Uuid ! UuidErr
```

The Uuid of the text in s from off (internal.uuid_half), or the error.

[Source: `std/uuid.xo:88`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L88)

### parse {#parse}

```xo
pub fn parse(s0: Str) -> Uuid ! UuidErr
```

xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx, urn:uuid:..., {...}, or 32 hex
digits (google/uuid's Parse), in either case.

[Source: `std/uuid.xo:96`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L96)

### from_bytes {#from_bytes}

```xo
pub fn from_bytes(b: Bytes) -> Uuid ! UuidErr
```

The 16 bytes.

[Source: `std/uuid.xo:117`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L117)

### nil {#nil}

```xo
pub fn nil() -> Uuid
```

00000000-0000-0000-0000-000000000000.

[Source: `std/uuid.xo:125`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L125)

### max {#max}

```xo
pub fn max() -> Uuid
```

ffffffff-ffff-ffff-ffff-ffffffffffff (RFC 9562's Max UUID).

[Source: `std/uuid.xo:150`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L150)

### hash {#hash}

```xo
pub fn hash(h: crypto.Hash, space: Uuid, data: Bytes, version: Int) -> Uuid
```

A name based UUID: the first 16 bytes of h over the namespace's bytes
and then data, with the version's 4 bits and the RFC 9562 variant
(google/uuid's NewHash).

[Source: `std/uuid.xo:155`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L155)

### v3 {#v3}

```xo
pub fn v3(space: Uuid, name: Bytes) -> Uuid
```

A version 3 UUID: MD5 of the namespace and name (google/uuid's NewMD5).

[Source: `std/uuid.xo:166`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L166)

### v5 {#v5}

```xo
pub fn v5(space: Uuid, name: Bytes) -> Uuid
```

A version 5 UUID: SHA-1 of the namespace and name (google/uuid's
NewSHA1), the name based version RFC 9562 prefers.

[Source: `std/uuid.xo:170`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L170)

### seq_node {#seq_node}

```xo
fn seq_node(r: Rand) -> Int uses rand
```

The clock sequence (with the variant's bits) and node of a v1 or v6
UUID: random for each, the node's multicast bit set (RFC 9562 6.10), as
there is no package state to keep a sequence or a hardware address in.

[Source: `std/uuid.xo:179`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L179)

### ticks {#ticks}

```xo
fn ticks(c: Clock) -> Int uses clock
```

[Source: `std/uuid.xo:185`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L185)

### v1 {#v1}

```xo
pub fn v1(r: Rand, c: Clock) -> Uuid uses (rand, clock)
```

A version 1 UUID: the time in 100 ns intervals since 1582-10-15, low
word first, then a random clock sequence and node (google/uuid's
NewUUID, whose node is a hardware address).

[Source: `std/uuid.xo:190`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L190)

### v6 {#v6}

```xo
pub fn v6(r: Rand, c: Clock) -> Uuid uses (rand, clock)
```

A version 6 UUID: version 1's time with its high bits first, so later
UUIDs sort later (google/uuid's NewV6).

[Source: `std/uuid.xo:198`](https://github.com/xo-lang/xo/blob/main/std/uuid.xo#L198)
