---
title: "std/protojson"
linkTitle: "protojson"
description: "Protocol Buffers' canonical JSON mapping as protobuf-go's encoding/protojson: a message is converted between its wire bytes and JSON text through its descriptor (std/protodesc), so no generated code is needed and the same functions serve reflection, Any and gateways. lowerCamelCase names (`json_name`), 64 bit integers as strings, bytes as base64, enums by name, NaN and Infinity as strings, maps as objects with sorted keys, oneofs as the member set, and the well known types of std/protowkt in their special forms (Timestamp and Duration as strings, FieldMask as one string, Struct, Value and ListValue as plain JSON, the wrappers as their value, Any as `@type` plus the packed message)."
toc: true
module: "std/protojson"
source: "https://github.com/xo-lang/xo/blob/main/std/protojson.xo"
generated: "scripts/sync-content.py from `xo doc std/protojson`; edit the doc comments in the Xo repo, not this file"
---
112 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`JsonErr`](#JsonErr)
  - method [`JsonErr.display`](#JsonErr.display)
- type [`Opts`](#Opts)
- type [`Registry`](#Registry)
- type [`MsgInfo`](#MsgInfo)
- fn [`registry`](#registry)
- fn [`registry_from_set`](#registry_from_set)
- fn [`marshal`](#marshal)
- fn [`unmarshal`](#unmarshal)
- fn [`normalize`](#normalize)

## Types

### JsonErr {#JsonErr}

```xo
pub struct JsonErr {
  pub text: Str
}
```

Why a conversion failed; `text` is protojson's message.

[Source: `std/protojson.xo:25`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L25)

#### JsonErr.display {#JsonErr.display}

```xo
pub fn (e: JsonErr) display() -> Str
```

[Source: `std/protojson.xo:29`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L29)

### Opts {#Opts}

```xo
pub struct Opts {
  pub proto_names: Bool = false
  pub emit_defaults: Bool = false
  pub emit_unpopulated: Bool = false
  pub allow_partial: Bool = false
  pub recursion_limit: Int = 0
  pub enum_numbers: Bool = false
  pub discard_unknown: Bool = false
  pub multiline: Bool = false
  pub indent: Str = ""
}
```

Go's MarshalOptions and UnmarshalOptions: `proto_names` writes the proto field names (UseProtoNames),
`emit_defaults` writes default valued fields (EmitDefaultValues), `enum_numbers` writes enums as numbers
(UseEnumNumbers); `discard_unknown` skips unknown fields and enum names when reading (DiscardUnknown).
`emit_unpopulated` (EmitUnpopulated) is `emit_defaults` plus `null` for an unset field with presence
(a message field, a proto2 scalar); unset oneof members, proto3 `optional` fields among them, stay out.
`allow_partial` (AllowPartial) lets a message miss proto2 required fields in both directions.
`recursion_limit` (UnmarshalOptions.RecursionLimit; 0 is protowire's default, 10000) is how deeply messages may
nest when reading: the top message counts one, an Any and the message in it one each. `marshal`
refuses a wire nested deeper than the limit as protobuf-go's proto.Unmarshal does.
`multiline` writes one member per line indented by `indent` (Multiline, Indent; two spaces when
indent is empty, and a non-empty indent is multiline too).

[Source: `std/protojson.xo:42`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L42)

### Registry {#Registry}

```xo
pub struct Registry {
  pub msgs: Map[Str, MsgInfo]
  pub enums: Map[Str, protodesc.EnumDesc]
  pub exts: Map[Str, protodesc.FieldDesc] = {}
  pub exts_of: Map[Str, List[Str]] = {}
}
```

The messages and enums of a set of files, by full name (no leading dot).

[Source: `std/protojson.xo:55`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L55)

### MsgInfo {#MsgInfo}

```xo
pub struct MsgInfo {
  pub d: protodesc.MessageDesc
  pub full: Str
  pub proto3: Bool
  pub is_map: Bool
  pub implicit_nums: List[Int] = []
  pub utf8: Bool = false
  pub utf8_flip: List[Int] = []
}
```

A message of a registry: its descriptor, full name, syntax and whether it is a map entry. Internal.

[Source: `std/protojson.xo:66`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L66)

## Functions

### registry {#registry}

```xo
pub fn registry(files: List[protodesc.FileDesc]) -> Registry
```

A registry of the files (a file's dependencies must be in the list).

[Source: `std/protojson.xo:80`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L80)

### registry_from_set {#registry_from_set}

```xo
pub fn registry_from_set(set: Bytes) -> Registry ! protobuf.ProtoErr
```

A registry of a serialized FileDescriptorSet.

[Source: `std/protojson.xo:141`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L141)

### marshal {#marshal}

```xo
pub fn marshal(r: Registry, name: Str, wire: Bytes, o: Opts = Opts{}) -> Str ! JsonErr
```

The JSON text (compact, no whitespace) of the wire bytes of message `name` (`pkg.Msg`).

[Source: `std/protojson.xo:152`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L152)

### unmarshal {#unmarshal}

```xo
pub fn unmarshal(r: Registry, name: Str, json: Str, o: Opts = Opts{}) -> Bytes ! JsonErr
```

The wire bytes (fields in field number order, maps in key order: Go's Deterministic marshaling) of the JSON
text as message `name`.

[Source: `std/protojson.xo:227`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L227)

### normalize {#normalize}

```xo
pub fn normalize(r: Registry, name: Str, wire: Bytes) -> Bytes ! JsonErr
```

The wire bytes of message `name` as protobuf-go writes it after parsing `wire` (proto.Unmarshal then
proto.Marshal on a dynamic message): the known fields in canonical form (field number order, repeated numbers
packed in proto3, maps in key order), then the message's own unknown fields (a number the descriptor lacks, or a
wire type it does not take) as they were on the wire. An invalid message, or one missing a proto2 required
field, is an error. The known fields go through the JSON mapping, so the result is exact only
for a message that mapping carries without loss, and unknown fields inside nested messages are not kept.

[Source: `std/protojson.xo:245`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L245)
