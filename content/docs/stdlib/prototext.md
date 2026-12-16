---
title: "std/prototext"
linkTitle: "prototext"
description: "Protocol Buffers' text format as protobuf-go's encoding/prototext, driven by descriptors as std/protojson is: a message is its wire bytes and its full name in a protojson.Registry built from std/protodesc files."
toc: true
module: "std/prototext"
source: "https://github.com/xo-lang/xo/blob/main/std/prototext.xo"
generated: "scripts/sync-content.py from `xo doc std/prototext`; edit the doc comments in the Xo repo, not this file"
---
141 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`TextErr`](#TextErr)
  - method [`TextErr.display`](#TextErr.display)
- type [`Opts`](#Opts)
- type [`UnmarshalOpts`](#UnmarshalOpts)
- fn [`marshal`](#marshal)
- fn [`format`](#format)
- fn [`unmarshal`](#unmarshal)
- fn [`unmarshal_bytes`](#unmarshal_bytes)

## Types

### TextErr {#TextErr}

```xo
pub struct TextErr {
  pub text: Str
}
```

A text format error, with protobuf-go's text.

[Source: `std/prototext.xo:22`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L22)

#### TextErr.display {#TextErr.display}

```xo
pub fn (e: TextErr) display() -> Str
```

[Source: `std/prototext.xo:26`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L26)

### Opts {#Opts}

```xo
pub struct Opts {
  pub multiline: Bool = false
  pub indent: Str = ""
  pub emit_ascii: Bool = false
  pub allow_partial: Bool = false
  pub emit_unknown: Bool = false
}
```

MarshalOptions: `multiline` writes one field per line indented by
`indent` (two spaces when empty; a non-empty indent is multiline too),
`emit_ascii` escapes every rune past ASCII (EmitASCII), `allow_partial`
lets a proto2 message miss required fields (AllowPartial), and
`emit_unknown` writes the fields the descriptor does not know by number
(EmitUnknown).

[Source: `std/prototext.xo:34`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L34)

### UnmarshalOpts {#UnmarshalOpts}

```xo
pub struct UnmarshalOpts {
  pub allow_partial: Bool = false
  pub discard_unknown: Bool = false
  pub recursion_limit: Int = 0
}
```

UnmarshalOptions: `allow_partial` lets a proto2 message miss required
fields (AllowPartial), `discard_unknown` skips fields the message does
not have and Any fields it does not know (DiscardUnknown), and
`recursion_limit` caps message nesting (RecursionLimit; 0 is protowire's
default of 10,000).

[Source: `std/prototext.xo:1036`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1036)

## Functions

### marshal {#marshal}

```xo
pub fn marshal(r: protojson.Registry, name: Str, wire: Bytes, o: Opts = Opts{}) -> Str ! TextErr
```

prototext.Marshal: the text format of the wire bytes of message `name`
(`pkg.Msg`) of `r`. Multiline output ends with a newline.

[Source: `std/prototext.xo:44`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L44)

### format {#format}

```xo
pub fn format(r: protojson.Registry, name: Str, wire: Bytes) -> Str
```

prototext.Format: multiline, with unknown fields, missing required
fields and invalid UTF-8 allowed; a message the wire bytes do not hold
(or a name `r` does not know) is "\<invalid>" (Go's Format of an invalid
message is "\<nil>"; it never sees wire bytes).

[Source: `std/prototext.xo:52`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L52)

### unmarshal {#unmarshal}

```xo
pub fn unmarshal(r: protojson.Registry, name: Str, text: Str, o: UnmarshalOpts = UnmarshalOpts{}) -> Bytes ! TextErr
```

prototext.Unmarshal: the wire bytes of the message `name` (`pkg.Msg`) of
`r` that `text` sets, as Go's deterministic proto.Marshal writes the
message: fields in number order (oneof members after the rest), repeated
scalars packed where the field is, map entries in key order with key and
value. An Any takes `type_url` and `value` or the expanded
`[host/pkg.Msg] {...}` form. Extension fields (`[pkg.ext]` outside an
Any) are not supported: they are unknown fields.

[Source: `std/prototext.xo:1049`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1049)

### unmarshal_bytes {#unmarshal_bytes}

```xo
pub fn unmarshal_bytes(r: protojson.Registry, name: Str, text: Bytes, o: UnmarshalOpts = UnmarshalOpts{}) -> Bytes ! TextErr
```

unmarshal of text as bytes (Go's Unmarshal takes []byte: invalid UTF-8
is an error inside a string and a syntax error outside one).

[Source: `std/prototext.xo:1055`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1055)
