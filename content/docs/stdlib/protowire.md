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

### fields {#fields}

```xo
pub fn fields(b: Bytes) -> List[Fld] ! protobuf.ProtoErr
```

A message's fields as proto.Unmarshal reads them: walk's, with every number at most 536870911
(protowire.MaxValidNumber; walk, as protowire.ConsumeField, reads numbers up to 2^31-1, and
protobuf-go's decoder fails a larger one with errDecode).

[Source: `std/protowire.xo:61`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L61)

### text {#text}

```xo
pub fn text(f: Fld) -> Str ! protobuf.ProtoErr
```

[Source: `std/protowire.xo:71`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L71)

### is_s {#is_s}

```xo
pub fn is_s(f: Fld) -> Bool
```

Whether f has the wire type its field number is declared with.

[Source: `std/protowire.xo:79`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L79)

### is_v {#is_v}

```xo
pub fn is_v(f: Fld) -> Bool
```

[Source: `std/protowire.xo:80`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L80)

### cat {#cat}

```xo
pub fn cat(a: Bytes, b: Bytes) -> Bytes
```

[Source: `std/protowire.xo:82`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L82)

### wv {#wv}

```xo
pub fn wv(var o: BytesBuilder, v: Int)
```

[Source: `std/protowire.xo:94`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L94)

### wtag {#wtag}

```xo
pub fn wtag(var o: BytesBuilder, num: Int, wire: Int)
```

[Source: `std/protowire.xo:103`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L103)

### ws {#ws}

```xo
pub fn ws(var o: BytesBuilder, num: Int, s: Str)
```

[Source: `std/protowire.xo:105`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L105)

### wsa {#wsa}

```xo
pub fn wsa(var o: BytesBuilder, num: Int, s: Str)
```

[Source: `std/protowire.xo:113`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L113)

### wi {#wi}

```xo
pub fn wi(var o: BytesBuilder, num: Int, v: Int)
```

[Source: `std/protowire.xo:119`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L119)

### wia {#wia}

```xo
pub fn wia(var o: BytesBuilder, num: Int, v: Int)
```

[Source: `std/protowire.xo:126`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L126)

### wbp {#wbp}

```xo
pub fn wbp(var o: BytesBuilder, num: Int, v: Bool, seen: Bool)
```

A bool written when true or when it was present on the wire (`seen`).

[Source: `std/protowire.xo:132`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L132)

### wm {#wm}

```xo
pub fn wm(var o: BytesBuilder, num: Int, m: Bytes)
```

A message-valued field (always written, even when empty).

[Source: `std/protowire.xo:140`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L140)

### wop {#wop}

```xo
pub fn wop(var o: BytesBuilder, num: Int, m: Bytes, seen: Bool)
```

Opaque bytes: an options message is written when it has any bytes.
An options message, written when non empty or when it was present on the wire (`seen`).

[Source: `std/protowire.xo:148`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L148)

### wo {#wo}

```xo
pub fn wo(var o: BytesBuilder, num: Int, m: Bytes)
```

[Source: `std/protowire.xo:154`](https://github.com/xo-lang/xo/blob/main/std/protowire.xo#L154)
