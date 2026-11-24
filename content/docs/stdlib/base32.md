---
title: "std/base32"
linkTitle: "base32"
description: "The alphabets of RFC 4648 (port of Go's encoding/base32)."
toc: true
module: "std/base32"
source: "https://github.com/xo-lang/xo/blob/main/std/base32.xo"
generated: "scripts/sync-content.py from `xo doc std/base32`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`STD`](#STD)
- const [`HEX`](#HEX)
- const [`DEC_STD`](#DEC_STD)
- const [`DEC_HEX`](#DEC_HEX)
- type [`Base32`](#Base32)
- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.display`](#DecodeErr.display)
- type [`Encoding`](#Encoding)
  - method [`Encoding.encode`](#Encoding.encode)
  - method [`Encoding.decode`](#Encoding.decode)
- fn [`alphabet`](#alphabet)
- fn [`padded`](#padded)
- fn [`encode`](#encode)
- fn [`encode_with`](#encode_with)
- fn [`decode`](#decode)
- fn [`decode_with`](#decode_with)
- fn [`custom`](#custom)

## Constants

### STD {#STD}

```xo
const STD: Str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
```

[Source: `std/base32.xo:25`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L25)

### HEX {#HEX}

```xo
const HEX: Str = "0123456789ABCDEFGHIJKLMNOPQRSTUV"
```

[Source: `std/base32.xo:26`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L26)

### DEC_STD {#DEC_STD}

```xo
const DEC_STD: Bytes = b"\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x1a\x1b\x1c\x1d\x1e\x1f\xff\xff\xff\xff\xff\xff\xff\xff\xff\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff"
```

The value of each byte in the alphabet, or 255 (also for `=`).

[Source: `std/base32.xo:40`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L40)

### DEC_HEX {#DEC_HEX}

```xo
const DEC_HEX: Bytes = b"\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\xff\xff\xff\xff\xff\xff\xff\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff"
```

[Source: `std/base32.xo:41`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L41)

## Types

### Base32 {#Base32}

```xo
pub enum Base32 {
  Std
  Hex
  RawStd
  RawHex
}
```

RFC 4648 section 6 (`Std`, `A-Z2-7`) and section 7 (`Hex`,
`0-9A-V`); the Raw forms write and read no `=` padding.

[Source: `std/base32.xo:10`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L10)

### DecodeErr {#DecodeErr}

```xo
pub struct DecodeErr {
  pub at: Int
}
```

Displays as Go's CorruptInputError: `illegal base32 data at input byte 4`.

[Source: `std/base32.xo:18`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L18)

#### DecodeErr.display {#DecodeErr.display}

```xo
pub fn (e: DecodeErr) display() -> Str
```

[Source: `std/base32.xo:23`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L23)

### Encoding {#Encoding}

```xo
pub struct Encoding {
  _alphabet: Bytes
  _table: Bytes
  _pad: Int
}
```

An encoding over an alphabet of the caller's (Go's NewEncoding, with
WithPadding): made by `custom`.

[Source: `std/base32.xo:195`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L195)

#### Encoding.encode {#Encoding.encode}

```xo
pub fn (e: Encoding) encode(data: Bytes) -> Str
```

data in the encoding (Go's Encoding.EncodeToString).

[Source: `std/base32.xo:237`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L237)

#### Encoding.decode {#Encoding.decode}

```xo
pub fn (e: Encoding) decode(s: Str) -> Bytes ! DecodeErr
```

s decoded, with `encode`'s rules for `\r`, `\n` and errors (Go's
Encoding.DecodeString).

[Source: `std/base32.xo:241`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L241)

## Functions

### alphabet {#alphabet}

```xo
fn alphabet(enc: Base32) -> Bytes
```

[Source: `std/base32.xo:28`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L28)

### padded {#padded}

```xo
fn padded(enc: Base32) -> Bool
```

[Source: `std/base32.xo:37`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L37)

### encode {#encode}

```xo
pub fn encode(data: Bytes, enc: Base32 = Base32.Std) -> Str
```

[Source: `std/base32.xo:43`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L43)

### encode_with {#encode_with}

```xo
fn encode_with(data: Bytes, a: Bytes, pad: Int) -> Str
```

encode over alphabet a, writing pad (a byte, or -1 for none) after a
partial block.

[Source: `std/base32.xo:49`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L49)

### decode {#decode}

```xo
pub fn decode(s: Str, enc: Base32 = Base32.Std) -> Bytes ! DecodeErr
```

`\r` and `\n` are removed first; anything else outside the alphabet,
or padding where the encoding has none, is DecodeErr at its byte
offset in the input without them.

[Source: `std/base32.xo:93`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L93)

### decode_with {#decode_with}

```xo
fn decode_with(s: Str, tbl: Bytes, pad_byte: Int) -> Bytes ! DecodeErr
```

decode with the value table tbl (255 outside the alphabet) and pad (a
byte, or -1 for none).

[Source: `std/base32.xo:99`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L99)

### custom {#custom}

```xo
pub fn custom(alphabet: Str, padding: Str = "=") -> Encoding
```

The encoding over alphabet (32 distinct bytes, none of them `\r`, `\n`
or the padding), padded with `padding` (one byte, `=` as RFC 4648, or ""
for none: Go's WithPadding(NoPadding)). Anything else is a fault, as Go's
NewEncoding and WithPadding panic: a programmer error, found at start.

[Source: `std/base32.xo:205`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L205)
