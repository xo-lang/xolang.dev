---
title: "std/base32"
linkTitle: "base32"
description: "The alphabets of RFC 4648 (port of Go's encoding/base32)."
toc: true
module: "std/base32"
source: "https://github.com/xo-lang/xo/blob/main/std/base32.xo"
generated: "scripts/sync-content.py from `xo doc std/base32`; edit the doc comments in the Xo repo, not this file"
---
8 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Base32`](#Base32)
- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.display`](#DecodeErr.display)
- type [`Encoding`](#Encoding)
  - method [`Encoding.encode`](#Encoding.encode)
  - method [`Encoding.decode`](#Encoding.decode)
- fn [`encode`](#encode)
- fn [`decode`](#decode)
- fn [`custom`](#custom)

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
pub struct Encoding {}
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

### encode {#encode}

```xo
pub fn encode(data: Bytes, enc: Base32 = Base32.Std) -> Str
```

[Source: `std/base32.xo:43`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L43)

### decode {#decode}

```xo
pub fn decode(s: Str, enc: Base32 = Base32.Std) -> Bytes ! DecodeErr
```

`\r` and `\n` are removed first; anything else outside the alphabet,
or padding where the encoding has none, is DecodeErr at its byte
offset in the input without them.

[Source: `std/base32.xo:93`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L93)

### custom {#custom}

```xo
pub fn custom(alphabet: Str, padding: Str = "=") -> Encoding
```

The encoding over alphabet (32 distinct bytes, none of them `\r`, `\n`
or the padding), padded with `padding` (one byte, `=` as RFC 4648, or ""
for none: Go's WithPadding(NoPadding)). Anything else is a fault, as Go's
NewEncoding and WithPadding panic: a programmer error, found at start.

[Source: `std/base32.xo:205`](https://github.com/xo-lang/xo/blob/main/std/base32.xo#L205)
