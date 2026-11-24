---
title: "std/base64"
linkTitle: "base64"
description: "The four alphabets of RFC 4648 (port of Go's encoding/base64)."
toc: true
module: "std/base64"
source: "https://github.com/xo-lang/xo/blob/main/std/base64.xo"
generated: "scripts/sync-content.py from `xo doc std/base64`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`STD`](#STD)
- const [`URL`](#URL)
- const [`DEC_STD`](#DEC_STD)
- const [`DEC_URL`](#DEC_URL)
- type [`Base64`](#Base64)
- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.display`](#DecodeErr.display)
- type [`Encoding`](#Encoding)
  - method [`Encoding.strict`](#Encoding.strict)
  - method [`Encoding.encode`](#Encoding.encode)
  - method [`Encoding.decode`](#Encoding.decode)
- fn [`encode`](#encode)
- fn [`encode_with`](#encode_with)
- fn [`decode`](#decode)
- fn [`decode_with`](#decode_with)
- fn [`custom`](#custom)
- fn [`of`](#of)
- fn [`alphabet`](#alphabet)
- fn [`padded`](#padded)
- fn [`is_nl`](#is_nl)

## Constants

### STD {#STD}

```xo
const STD: Str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
```

[Source: `std/base64.xo:245`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L245)

### URL {#URL}

```xo
const URL: Str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
```

[Source: `std/base64.xo:247`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L247)

### DEC_STD {#DEC_STD}

```xo
const DEC_STD: Bytes = b"\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x3e\xff\xff\xff\x3f\x34\x35\x36\x37\x38\x39\x3a\x3b\x3c\x3d\xff\xff\xff\xff\xff\xff\xff\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\xff\xff\xff\xff\xff\xff\x1a\x1b\x1c\x1d\x1e\x1f\x20\x21\x22\x23\x24\x25\x26\x27\x28\x29\x2a\x2b\x2c\x2d\x2e\x2f\x30\x31\x32\x33\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff"
```

The value of each byte in the alphabet, or 255 (also for `=` and the
newlines, which decode handles itself).

[Source: `std/base64.xo:262`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L262)

### DEC_URL {#DEC_URL}

```xo
const DEC_URL: Bytes = b"\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x3e\xff\xff\x34\x35\x36\x37\x38\x39\x3a\x3b\x3c\x3d\xff\xff\xff\xff\xff\xff\xff\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\xff\xff\xff\xff\x3f\xff\x1a\x1b\x1c\x1d\x1e\x1f\x20\x21\x22\x23\x24\x25\x26\x27\x28\x29\x2a\x2b\x2c\x2d\x2e\x2f\x30\x31\x32\x33\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff"
```

[Source: `std/base64.xo:264`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L264)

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
pub struct Encoding {
  _alphabet: Bytes
  _table: Bytes
  _pad: Int
  _strict: Bool
}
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

### encode_with {#encode_with}

```xo
fn encode_with(data: Bytes, a: Bytes, pad: Int) -> Str
```

encode over alphabet a, with pad the padding byte (-1: none).

[Source: `std/base64.xo:39`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L39)

### decode {#decode}

```xo
pub fn decode(s: Str, enc: Base64 = Base64.Std) -> Bytes ! DecodeErr
```

`\r` and `\n` are skipped; anything else outside the alphabet, or
padding where the encoding has none, is DecodeErr at its byte offset.

[Source: `std/base64.xo:72`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L72)

### decode_with {#decode_with}

```xo
fn decode_with(s: Str, tbl: Bytes, pad: Int, strict: Bool) -> Bytes ! DecodeErr
```

decode with tbl the symbol values (255: not a symbol), pad the padding
byte (-1: none), and strict Go's Strict: the bits a final quantum
leaves over must be zero.

[Source: `std/base64.xo:87`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L87)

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

### alphabet {#alphabet}

```xo
fn alphabet(enc: Base64) -> Bytes
```

[Source: `std/base64.xo:249`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L249)

### padded {#padded}

```xo
fn padded(enc: Base64) -> Bool
```

[Source: `std/base64.xo:258`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L258)

### is_nl {#is_nl}

```xo
fn is_nl(c: UInt8) -> Bool
```

[Source: `std/base64.xo:266`](https://github.com/xo-lang/xo/blob/main/std/base64.xo#L266)
