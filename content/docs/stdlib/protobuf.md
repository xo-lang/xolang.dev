---
title: "std/protobuf"
linkTitle: "protobuf"
description: "The Protocol Buffers wire format, as Go's google.golang.org/protobuf/encoding/protowire."
toc: true
module: "std/protobuf"
source: "https://github.com/xo-lang/xo/blob/main/std/protobuf.xo"
generated: "scripts/sync-content.py from `xo doc std/protobuf`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`VARINT`](#VARINT)
- const [`FIXED64`](#FIXED64)
- const [`BYTES`](#BYTES)
- const [`START_GROUP`](#START_GROUP)
- const [`END_GROUP`](#END_GROUP)
- const [`FIXED32`](#FIXED32)
- const [`MIN_VALID_NUMBER`](#MIN_VALID_NUMBER)
- const [`MAX_VALID_NUMBER`](#MAX_VALID_NUMBER)
- const [`FIRST_RESERVED_NUMBER`](#FIRST_RESERVED_NUMBER)
- const [`LAST_RESERVED_NUMBER`](#LAST_RESERVED_NUMBER)
- const [`MAX_GROUP_DEPTH`](#MAX_GROUP_DEPTH)
- type [`ProtoErr`](#ProtoErr)
- type [`UnmarshalOptions`](#UnmarshalOptions)
- type [`FieldKind`](#FieldKind)
- type [`Cardinality`](#Cardinality)
- type [`FieldDesc`](#FieldDesc)
- type [`MessageDesc`](#MessageDesc)
- fn [`valid_number`](#valid_number)
- fn [`append_varint`](#append_varint)
- fn [`append_tag`](#append_tag)
- fn [`append_fixed32`](#append_fixed32)
- fn [`append_fixed64`](#append_fixed64)
- fn [`append_bytes`](#append_bytes)
- fn [`put_varint`](#put_varint)
- fn [`put_tag`](#put_tag)
- fn [`put_fixed32`](#put_fixed32)
- fn [`put_fixed64`](#put_fixed64)
- fn [`put_bytes`](#put_bytes)
- fn [`put_key_varint`](#put_key_varint)
- fn [`put_key_fixed32`](#put_key_fixed32)
- fn [`put_key_bytes`](#put_key_bytes)
- fn [`size_varint`](#size_varint)
- fn [`encode_zigzag`](#encode_zigzag)
- fn [`decode_zigzag`](#decode_zigzag)
- fn [`read_varint`](#read_varint)
- fn [`read_tag`](#read_tag)
- fn [`read_fixed32`](#read_fixed32)
- fn [`read_fixed64`](#read_fixed64)
- fn [`read_bytes`](#read_bytes)
- fn [`skip_field`](#skip_field)
- fn [`read_group`](#read_group)
- fn [`marshal`](#marshal)
- fn [`unmarshal`](#unmarshal)
- fn [`descriptor`](#descriptor)
- fn [`message_name`](#message_name)
- fn [`unmarshal_with`](#unmarshal_with)
- fn [`size`](#size)
- fn [`merge_from`](#merge_from)

## Constants

### VARINT {#VARINT}

```xo
const VARINT: Int = 0
```

A field's wire type (the low three bits of its tag).

[Source: `std/protobuf.xo:5`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L5)

### FIXED64 {#FIXED64}

```xo
const FIXED64: Int = 1
```

[Source: `std/protobuf.xo:6`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L6)

### BYTES {#BYTES}

```xo
const BYTES: Int = 2
```

[Source: `std/protobuf.xo:7`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L7)

### START_GROUP {#START_GROUP}

```xo
const START_GROUP: Int = 3
```

[Source: `std/protobuf.xo:8`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L8)

### END_GROUP {#END_GROUP}

```xo
const END_GROUP: Int = 4
```

[Source: `std/protobuf.xo:9`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L9)

### FIXED32 {#FIXED32}

```xo
const FIXED32: Int = 5
```

[Source: `std/protobuf.xo:10`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L10)

### MIN_VALID_NUMBER {#MIN_VALID_NUMBER}

```xo
const MIN_VALID_NUMBER: Int = 1
```

The field numbers a message may use (protowire's MinValidNumber, MaxValidNumber) and the
range reserved for the protobuf implementation (FirstReservedNumber, LastReservedNumber).

[Source: `std/protobuf.xo:31`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L31)

### MAX_VALID_NUMBER {#MAX_VALID_NUMBER}

```xo
const MAX_VALID_NUMBER: Int = 536870911
```

[Source: `std/protobuf.xo:32`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L32)

### FIRST_RESERVED_NUMBER {#FIRST_RESERVED_NUMBER}

```xo
const FIRST_RESERVED_NUMBER: Int = 19000
```

[Source: `std/protobuf.xo:33`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L33)

### LAST_RESERVED_NUMBER {#LAST_RESERVED_NUMBER}

```xo
const LAST_RESERVED_NUMBER: Int = 19999
```

[Source: `std/protobuf.xo:34`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L34)

### MAX_GROUP_DEPTH {#MAX_GROUP_DEPTH}

```xo
const MAX_GROUP_DEPTH: Int = 10000
```

The greatest nesting of groups `skip_field` follows (protowire's 10000).

[Source: `std/protobuf.xo:42`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L42)

## Types

### ProtoErr {#ProtoErr}

```xo
open enum ProtoErr {
  Truncated
  Overflow
  BadTag
  BadWire(wire: Int)
  EndGroup
  Recursion
  BadLength
  Utf8
} derive Display
```

Why a wire read failed: the cases of protowire's error codes.
`Truncated` the input ends inside a value, `Overflow` a varint is longer than ten bytes or
its tenth byte is above 1, `BadTag` a field number outside 1..2^29-1 or a tag over 32 bits,
`BadWire` a wire type of 6 or 7 (or an end group with no start), `Recursion` groups nested
deeper than the limit, `BadLength` a length that does not fit the input, `Utf8` text that is
not valid UTF-8.

[Source: `std/protobuf.xo:18`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L18)

### UnmarshalOptions {#UnmarshalOptions}

```xo
struct UnmarshalOptions {
  discard_unknown: Bool = false
  recursion_limit: Int = 10000
  allow_partial: Bool = false
}
```

proto.UnmarshalOptions (decision 0683 item 1): `recursion_limit` the
nesting `unmarshal_with` accepts (protowire's DefaultRecursionLimit,
10000), `discard_unknown` drops unknown fields instead of keeping them
in the `proto "unknown"` field, `allow_partial` has no effect (derive
Proto has no proto2 required fields).

[Source: `std/protobuf.xo:99`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L99)

### FieldKind {#FieldKind}

```xo
enum FieldKind {
  Bool
  Enum
  Int32
  Sint32
  Uint32
  Int64
  Sint64
  Uint64
  Sfixed32
  Fixed32
  Float
  Sfixed64
  Fixed64
  Double
  String
  Bytes
  Message
} derive Eq, Display
```

The type of a message field (protoreflect.Kind): the wire form a
`derive Proto` field type maps to (decision 0683 item 2).

[Source: `std/protobuf.xo:107`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L107)

### Cardinality {#Cardinality}

```xo
enum Cardinality {
  Optional
  Repeated
  Map
} derive Eq, Display
```

Whether a field holds one value, a list or a map (protoreflect.Cardinality and IsMap).

[Source: `std/protobuf.xo:128`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L128)

### FieldDesc {#FieldDesc}

```xo
struct FieldDesc {
  name: Str
  json_name: Str
  number: Int
  kind: FieldKind
  cardinality: Cardinality
  oneof: Str?
  message: (fn() -> MessageDesc)?
}
```

One field of a message: its .proto name, protojson's lowerCamelCase name, its number, the kind
of its value (a map's value), its cardinality, the oneof it is a member of, and the descriptor
of a message (or map value message) field's type, a function so a recursive message needs no
cycle in data.

[Source: `std/protobuf.xo:138`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L138)

### MessageDesc {#MessageDesc}

```xo
struct MessageDesc {
  full_name: Str
  fields: List[FieldDesc]
}
```

A message: its full name (`derive Proto(name: "pkg.Msg")`, else the Xo module path and type
name) and its fields in declaration order, a oneof's members where the oneof is
(protoreflect.MessageDescriptor's names and fields; decision 0683 item 2).

[Source: `std/protobuf.xo:151`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L151)

## Functions

### valid_number {#valid_number}

```xo
fn valid_number(num: Int) -> Bool
```

Whether `num` is a field number the wire format can carry (protowire's Number.IsValid): in
1..=2^29-1. The reserved range 19000..=19999 is valid on the wire; only a .proto may not
declare it (Go's protodesc checks that, not protowire).

[Source: `std/protobuf.xo:39`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L39)

### append_varint {#append_varint}

```xo
fn append_varint(b: Bytes, v: UInt64) -> Bytes
```

The bytes of `v` as a varint appended to `b` (protowire.AppendVarint).

[Source: `std/protobuf.xo:45`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L45)

### append_tag {#append_tag}

```xo
fn append_tag(b: Bytes, num: Int, wire: Int) -> Bytes
```

The bytes of the tag of field `num` with wire type `wire` appended to `b` (AppendTag).

[Source: `std/protobuf.xo:47`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L47)

### append_fixed32 {#append_fixed32}

```xo
fn append_fixed32(b: Bytes, v: UInt32) -> Bytes
```

[Source: `std/protobuf.xo:48`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L48)

### append_fixed64 {#append_fixed64}

```xo
fn append_fixed64(b: Bytes, v: UInt64) -> Bytes
```

[Source: `std/protobuf.xo:49`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L49)

### append_bytes {#append_bytes}

```xo
fn append_bytes(b: Bytes, data: Bytes) -> Bytes
```

A length prefix then the bytes (AppendBytes).

[Source: `std/protobuf.xo:51`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L51)

### put_varint {#put_varint}

```xo
fn put_varint(out: BytesBuilder, v: UInt64) -> BytesBuilder
```

Builder forms of the append functions (the generated writers of `derive Proto` use them: one buffer, no copy per field).

[Source: `std/protobuf.xo:53`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L53)

### put_tag {#put_tag}

```xo
fn put_tag(out: BytesBuilder, num: Int, wire: Int) -> BytesBuilder
```

[Source: `std/protobuf.xo:54`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L54)

### put_fixed32 {#put_fixed32}

```xo
fn put_fixed32(out: BytesBuilder, v: UInt32) -> BytesBuilder
```

[Source: `std/protobuf.xo:55`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L55)

### put_fixed64 {#put_fixed64}

```xo
fn put_fixed64(out: BytesBuilder, v: UInt64) -> BytesBuilder
```

[Source: `std/protobuf.xo:56`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L56)

### put_bytes {#put_bytes}

```xo
fn put_bytes(out: BytesBuilder, data: Bytes) -> BytesBuilder
```

[Source: `std/protobuf.xo:57`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L57)

### put_key_varint {#put_key_varint}

```xo
fn put_key_varint(out: BytesBuilder, key: Int, v: UInt64) -> BytesBuilder
```

A field's key (`num << 3 | wire`, the tag's varint) and then its value, written together: one word
when the key is one byte and the value fits beside it (the generated writers of `derive Proto` call
these for every field: a tag pushed alone was a builder call per field).

[Source: `std/protobuf.xo:61`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L61)

### put_key_fixed32 {#put_key_fixed32}

```xo
fn put_key_fixed32(out: BytesBuilder, key: Int, v: UInt32) -> BytesBuilder
```

[Source: `std/protobuf.xo:62`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L62)

### put_key_bytes {#put_key_bytes}

```xo
fn put_key_bytes(out: BytesBuilder, key: Int, data: Bytes) -> BytesBuilder
```

The key, the length prefix, then the bytes.

[Source: `std/protobuf.xo:64`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L64)

### size_varint {#size_varint}

```xo
fn size_varint(v: UInt64) -> Int
```

The number of bytes `append_varint` writes for `v` (SizeVarint).

[Source: `std/protobuf.xo:66`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L66)

### encode_zigzag {#encode_zigzag}

```xo
fn encode_zigzag(v: Int) -> UInt64
```

The zigzag form of a signed value (EncodeZigZag) and its inverse (DecodeZigZag).

[Source: `std/protobuf.xo:68`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L68)

### decode_zigzag {#decode_zigzag}

```xo
fn decode_zigzag(v: UInt64) -> Int
```

[Source: `std/protobuf.xo:69`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L69)

### read_varint {#read_varint}

```xo
fn read_varint(b: Bytes, at: Int) -> (UInt64, Int) ! ProtoErr
```

The varint at offset `at` of `b` and the offset after it (ConsumeVarint).

[Source: `std/protobuf.xo:72`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L72)

### read_tag {#read_tag}

```xo
fn read_tag(b: Bytes, at: Int) -> (Int, Int, Int) ! ProtoErr
```

The field number, wire type and the offset after the tag at `at` (ConsumeTag).

[Source: `std/protobuf.xo:74`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L74)

### read_fixed32 {#read_fixed32}

```xo
fn read_fixed32(b: Bytes, at: Int) -> (UInt32, Int) ! ProtoErr
```

[Source: `std/protobuf.xo:75`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L75)

### read_fixed64 {#read_fixed64}

```xo
fn read_fixed64(b: Bytes, at: Int) -> (UInt64, Int) ! ProtoErr
```

[Source: `std/protobuf.xo:76`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L76)

### read_bytes {#read_bytes}

```xo
fn read_bytes(b: Bytes, at: Int) -> (Bytes, Int) ! ProtoErr
```

A length prefixed value: its bytes (a view) and the offset after it (ConsumeBytes).

[Source: `std/protobuf.xo:78`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L78)

### skip_field {#skip_field}

```xo
fn skip_field(b: Bytes, at: Int, num: Int, wire: Int) -> Int ! ProtoErr
```

The offset after the value of a field with tag number `num` and wire type `wire` starting at
`at`, groups included (ConsumeFieldValue).

[Source: `std/protobuf.xo:81`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L81)

### read_group {#read_group}

```xo
fn read_group(b: Bytes, at: Int, num: Int) -> (Bytes, Int) ! ProtoErr
```

A group's body (a view) and the offset after its END_GROUP tag: `at` is
just after the START_GROUP tag of field `num` (ConsumeGroup); an end tag of
another field is `ProtoErr.EndGroup`.

[Source: `std/protobuf.xo:85`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L85)

### marshal {#marshal}

```xo
fn marshal[T: Proto](v: T) -> Bytes
```

`v` as protobuf wire bytes, fields in declaration order, proto3 implicit presence (a zero
value is not written). `T` derives Proto (decision 0530).

[Source: `std/protobuf.xo:89`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L89)

### unmarshal {#unmarshal}

```xo
fn unmarshal[T: Proto](data: Bytes) -> T ! ProtoErr
```

The `T` that `data` encodes; unknown fields are skipped, a later value of a field wins.
Messages nested more than 10000 deep are `ProtoErr.Recursion` (protowire's RecursionLimit).

[Source: `std/protobuf.xo:92`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L92)

### descriptor {#descriptor}

```xo
fn descriptor[T: Proto]() -> MessageDesc
```

The descriptor of message type T, which derive Proto generates.

[Source: `std/protobuf.xo:157`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L157)

### message_name {#message_name}

```xo
fn message_name[T: Proto]() -> Str
```

T's full name (proto.MessageName).

[Source: `std/protobuf.xo:159`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L159)

### unmarshal_with {#unmarshal_with}

```xo
fn unmarshal_with[T: Proto](data: Bytes, opts: UnmarshalOptions) -> T ! ProtoErr
```

`unmarshal` with options (proto.UnmarshalOptions.Unmarshal): messages
nested past `opts.recursion_limit` are `ProtoErr.Recursion`.

[Source: `std/protobuf.xo:163`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L163)

### size {#size}

```xo
fn size[T: Proto](v: T) -> Int
```

proto.Size: the length of `marshal(v)`, from marshal's sizes pass without writing the bytes.

[Source: `std/protobuf.xo:165`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L165)

### merge_from {#merge_from}

```xo
fn merge_from[T: Proto](dst: T, src: T) -> T
```

proto.Merge: `src`'s populated fields merged into `dst`, as parsing `marshal(src)` onto `dst`
merges them: a scalar replaces, a nested message merges, a list appends, a map entry replaces,
unknown fields append.

[Source: `std/protobuf.xo:169`](https://github.com/xo-lang/xo/blob/main/std/protobuf.xo#L169)
