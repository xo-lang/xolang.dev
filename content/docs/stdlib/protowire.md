---
title: "std/protowire"
linkTitle: "protowire"
description: "The protobuf wire reader and writers std/protodesc, std/protowkt and std/protojson share (internal; use std/protobuf for messages)."
toc: true
module: "std/protowire"
source: "https://github.com/xo-lang/xo/blob/main/std/protowire.xo"
generated: "scripts/sync-content.py from `xo doc std/protowire`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Fld`](#Fld)
- fn [`walk`](#walk)
- fn [`group_end_tag`](#group_end_tag)
- fn [`fields`](#fields)
- fn [`text`](#text)
- fn [`is_s`](#is_s)
- fn [`is_v`](#is_v)
- fn [`cat`](#cat)
- fn [`wv`](#wv)
- fn [`wtag`](#wtag)
- fn [`ws`](#ws)
- fn [`wsa`](#wsa)
- fn [`wi`](#wi)
- fn [`wia`](#wia)
- fn [`wbp`](#wbp)
- fn [`wm`](#wm)
- fn [`wop`](#wop)
- fn [`wo`](#wo)

## Types

### Fld {#Fld}

```xo
pub struct Fld {
  num: Int
  wire: Int
  v: Int
  data: Bytes
  raw: Bytes
}
```

One field of a message as read off the wire: its number and wire type, the value of a varint
field (`v`) or the bytes of a length delimited one (`data`), and the whole field (`raw`).

[Source: `std/protowire.xo:8`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L8)

## Functions

### walk {#walk}

```xo
pub fn walk(b: Bytes) -> List[Fld] ! protobuf.ProtoErr
```

[Source: `std/protowire.xo:16`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L16)

### group_end_tag {#group_end_tag}

```xo
fn group_end_tag(b: Bytes, next: Int, at: Int, num: Int) -> Int
```

The start of a group's END_GROUP tag: the closest tag ending exactly at `at`
that is field `num`'s and wire type 4. Its varint may be longer than the
shortest encoding, so the start is not `at` minus the canonical length
(protobuf-go's ConsumeGroup reads the same body; task #1261). Ten bytes
bound a tag varint.

[Source: `std/protowire.xo:57`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L57)

### fields {#fields}

```xo
pub fn fields(b: Bytes) -> List[Fld] ! protobuf.ProtoErr
```

A message's fields as proto.Unmarshal reads them: walk's, with every number at most 536870911
(protowire.MaxValidNumber; walk, as protowire.ConsumeField, reads numbers up to 2^31-1, and
protobuf-go's decoder fails a larger one with errDecode).

[Source: `std/protowire.xo:74`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L74)

### text {#text}

```xo
pub fn text(f: Fld) -> Str ! protobuf.ProtoErr
```

[Source: `std/protowire.xo:84`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L84)

### is_s {#is_s}

```xo
pub fn is_s(f: Fld) -> Bool
```

Whether f has the wire type its field number is declared with.

[Source: `std/protowire.xo:92`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L92)

### is_v {#is_v}

```xo
pub fn is_v(f: Fld) -> Bool
```

[Source: `std/protowire.xo:93`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L93)

### cat {#cat}

```xo
pub fn cat(a: Bytes, b: Bytes) -> Bytes
```

[Source: `std/protowire.xo:95`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L95)

### wv {#wv}

```xo
pub fn wv(var o: BytesBuilder, v: Int)
```

[Source: `std/protowire.xo:107`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L107)

### wtag {#wtag}

```xo
pub fn wtag(var o: BytesBuilder, num: Int, wire: Int)
```

[Source: `std/protowire.xo:116`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L116)

### ws {#ws}

```xo
pub fn ws(var o: BytesBuilder, num: Int, s: Str)
```

[Source: `std/protowire.xo:118`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L118)

### wsa {#wsa}

```xo
pub fn wsa(var o: BytesBuilder, num: Int, s: Str)
```

[Source: `std/protowire.xo:126`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L126)

### wi {#wi}

```xo
pub fn wi(var o: BytesBuilder, num: Int, v: Int)
```

[Source: `std/protowire.xo:132`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L132)

### wia {#wia}

```xo
pub fn wia(var o: BytesBuilder, num: Int, v: Int)
```

[Source: `std/protowire.xo:139`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L139)

### wbp {#wbp}

```xo
pub fn wbp(var o: BytesBuilder, num: Int, v: Bool, seen: Bool)
```

A bool written when true or when it was present on the wire (`seen`).

[Source: `std/protowire.xo:145`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L145)

### wm {#wm}

```xo
pub fn wm(var o: BytesBuilder, num: Int, m: Bytes)
```

A message-valued field (always written, even when empty).

[Source: `std/protowire.xo:153`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L153)

### wop {#wop}

```xo
pub fn wop(var o: BytesBuilder, num: Int, m: Bytes, seen: Bool)
```

Opaque bytes: an options message is written when it has any bytes.
An options message, written when non empty or when it was present on the wire (`seen`).

[Source: `std/protowire.xo:161`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L161)

### wo {#wo}

```xo
pub fn wo(var o: BytesBuilder, num: Int, m: Bytes)
```

[Source: `std/protowire.xo:167`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L167)
