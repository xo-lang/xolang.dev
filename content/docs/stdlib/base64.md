---
title: "std/base64"
linkTitle: "base64"
description: "The four alphabets of RFC 4648 (port of Go's encoding/base64)."
toc: true
module: "std/base64"
source: "https://github.com/xo-lang/xo/blob/main/std/base64.xo"
generated: "scripts/sync-content.py from `xo doc std/base64`; edit the doc comments in the Xo repo, not this file"
---
9 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Base64`](#Base64)
- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.display`](#DecodeErr.display)
- type [`Encoding`](#Encoding)
  - method [`Encoding.strict`](#Encoding.strict)
  - method [`Encoding.encode`](#Encoding.encode)
  - method [`Encoding.decode`](#Encoding.decode)
- fn [`encode`](#encode)
- fn [`decode`](#decode)
- fn [`custom`](#custom)
- fn [`of`](#of)

## Types

### Base64 {#Base64}

```xo
pub enum Base64 {
  Std
  Url
  RawStd
  RawUrl
}
```

RFC 4648 section 4 (`Std`, `+/`) and section 5 (`Url`, `-_`); the Raw
forms write and read no `=` padding.

[Source: `std/base64.xo:15`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L15)

### DecodeErr {#DecodeErr}

```xo
pub struct DecodeErr {
  pub at: Int
}
```

Displays as Go's CorruptInputError: `illegal base64 data at input byte 4`.

[Source: `std/base64.xo:23`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L23)

#### DecodeErr.display {#DecodeErr.display}

```xo
pub fn (e: DecodeErr) display() -> Str
```

[Source: `std/base64.xo:27`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L27)

### Encoding {#Encoding}

```xo
pub struct Encoding {}
```

An encoding over an alphabet of the caller's (Go's NewEncoding, with
WithPadding and Strict), made by `custom` or `of`.

[Source: `std/base64.xo:184`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L184)

#### Encoding.strict {#Encoding.strict}

```xo
pub fn (e: Encoding) strict() -> Encoding
```

The same encoding decoding strictly (Go's Encoding.Strict): a final
quantum whose unused bits are not zero is DecodeErr, so each text has
one decoding (`\r` and `\n` are still skipped).

[Source: `std/base64.xo:236`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L236)

#### Encoding.encode {#Encoding.encode}

```xo
pub fn (e: Encoding) encode(data: Bytes) -> Str
```

data in the encoding (Go's Encoding.EncodeToString).

[Source: `std/base64.xo:239`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L239)

#### Encoding.decode {#Encoding.decode}

```xo
pub fn (e: Encoding) decode(s: Str) -> Bytes ! DecodeErr
```

The bytes of s in the encoding, skipping `\r` and `\n` (Go's
Encoding.DecodeString).

[Source: `std/base64.xo:243`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L243)

## Functions

### encode {#encode}

```xo
pub fn encode(data: Bytes, enc: Base64 = Base64.Std) -> Str
```

[Source: `std/base64.xo:29`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L29)

### decode {#decode}

```xo
pub fn decode(s: Str, enc: Base64 = Base64.Std) -> Bytes ! DecodeErr
```

`\r` and `\n` are skipped; anything else outside the alphabet, or
padding where the encoding has none, is DecodeErr at its byte offset.

[Source: `std/base64.xo:72`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L72)

### custom {#custom}

```xo
pub fn custom(alphabet: Str, padding: Str = "=") -> Encoding
```

The encoding of a 64 byte alphabet (Go's NewEncoding) padded with
`padding`, one byte, or none for "" (WithPadding(NoPadding)). An
alphabet that is not 64 bytes, holds `\r`, `\n` or a byte twice, or
holds the padding, and a padding of `\r`, `\n` or more than one byte,
fault with Go's panic text: a programmer error, found at start.

[Source: `std/base64.xo:196`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L196)

### of {#of}

```xo
pub fn of(enc: Base64) -> Encoding
```

One of the four RFC 4648 encodings as an Encoding (Go's StdEncoding,
URLEncoding, RawStdEncoding, RawURLEncoding), to make strict.

[Source: `std/base64.xo:229`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L229)
