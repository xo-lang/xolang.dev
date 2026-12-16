---
title: "std/mime"
linkTitle: "mime"
description: "Go's mime: media types (RFC 2045, 2231), the extension table (Go's builtin one only, the same on every OS), and content sniffing (net/http's DetectContentType)."
toc: true
module: "std/mime"
source: "https://github.com/xo-lang/xo/blob/main/std/mime.xo"
generated: "scripts/sync-content.py from `xo doc std/mime`; edit the doc comments in the Xo repo, not this file"
---
73 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`MediaType`](#MediaType)
- type [`MimeErr`](#MimeErr)
  - method [`MimeErr.display`](#MimeErr.display)
- type [`WordEncoding`](#WordEncoding)
- fn [`parse_media_type`](#parse_media_type)
- fn [`format_media_type`](#format_media_type)
- fn [`type_by_extension`](#type_by_extension)
- fn [`extensions_by_type`](#extensions_by_type)
- fn [`detect_content_type`](#detect_content_type)
- fn [`encode_word`](#encode_word)
- fn [`decode_word`](#decode_word)
- fn [`decode_word_with`](#decode_word_with)
- fn [`decode_header`](#decode_header)
- fn [`decode_header_with`](#decode_header_with)
- fn [`qp_encode`](#qp_encode)
- fn [`qp_decode`](#qp_decode)

## Types

### MediaType {#MediaType}

```xo
pub struct MediaType {
  pub kind: Str
  pub params: Map[Str, Str]
}
```

A media type: the type and subtype in lower case ("text/html") and its
parameters, names in lower case.

[Source: `std/mime.xo:16`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L16)

### MimeErr {#MimeErr}

```xo
pub struct MimeErr {
  pub msg: Str
}
```

Go's error texts: `mime: no media type`, `mime: invalid media parameter`, ...

[Source: `std/mime.xo:22`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L22)

#### MimeErr.display {#MimeErr.display}

```xo
pub fn (e: MimeErr) display() -> Str
```

[Source: `std/mime.xo:26`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L26)

### WordEncoding {#WordEncoding}

```xo
pub enum WordEncoding {
  B
  Q
}
```

The encoding of an encoded word (Go's WordEncoder): base64 (`b`) or
quoted-printable (`q`).

[Source: `std/mime.xo:809`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L809)

## Functions

### parse_media_type {#parse_media_type}

```xo
pub fn parse_media_type(v: Str) -> MediaType ! MimeErr
```

`text/html; charset=utf-8` into its parts (mime.ParseMediaType): RFC
2231 continuations and charsets (utf-8, us-ascii) decoded.

[Source: `std/mime.xo:30`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L30)

### format_media_type {#format_media_type}

```xo
pub fn format_media_type(kind: Str, params: Map[Str, Str]) -> Str
```

The text of a media type and its parameters, sorted by name, quoted or
RFC 2231 encoded as needed (mime.FormatMediaType); "" when the type or
a name is not a token.

[Source: `std/mime.xo:134`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L134)

### type_by_extension {#type_by_extension}

```xo
pub fn type_by_extension(ext: Str) -> Str?
```

The type of an extension (".png" -> "image/png"), from Go's builtin
table: an exact match, else without ASCII case.

[Source: `std/mime.xo:225`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L225)

### extensions_by_type {#extensions_by_type}

```xo
pub fn extensions_by_type(kind: Str) -> List[Str] ! MimeErr
```

The extensions of a media type, sorted (mime.ExtensionsByType).

[Source: `std/mime.xo:245`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L245)

### detect_content_type {#detect_content_type}

```xo
pub fn detect_content_type(data: Bytes) -> Str
```

The media type of data from its first 512 bytes (WHATWG MIME Sniffing,
net/http's DetectContentType); "application/octet-stream" when nothing
matches.

[Source: `std/mime.xo:259`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L259)

### encode_word {#encode_word}

```xo
pub fn encode_word(s: Str, charset: Str = "utf-8", encoding: WordEncoding = WordEncoding.Q) -> Str
```

s as RFC 2047 encoded words (WordEncoder.Encode): s itself when every
rune is printable ASCII or a tab, else `=?charset?q?...?=` words of
at most 75 bytes, split between runes when charset is UTF-8 in any
case, joined by a space. The bytes of s are written as they are, the
charset only labels them.

[Source: `std/mime.xo:819`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L819)

### decode_word {#decode_word}

```xo
pub fn decode_word(word: Str) -> Str ! MimeErr
```

One encoded word decoded (WordDecoder.Decode with no CharsetReader):
the charsets UTF-8, ISO-8859-1 and US-ASCII in any case (a byte above
127 in US-ASCII, and bytes that are not UTF-8 in UTF-8, become U+FFFD:
a Str holds UTF-8, decision 0259). Go's errors: `mime: invalid RFC 2047
encoded-word`, base64's `illegal base64 data at input byte N`, `mime:
invalid hex byte 0x..`, `mime: unhandled charset "x"`.

[Source: `std/mime.xo:840`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L840)

### decode_word_with {#decode_word_with}

```xo
pub fn decode_word_with[fx: Effects](word: Str, reader: fn(Str, Bytes) -> Str ! MimeErr uses fx) -> Str ! MimeErr uses fx
```

decode_word with Go's WordDecoder.CharsetReader: a charset other than
UTF-8, ISO-8859-1 and US-ASCII goes to reader, in lower case, with the
word's bytes, and its text (or error) is the result.

[Source: `std/mime.xo:866`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L866)

### decode_header {#decode_header}

```xo
pub fn decode_header(header: Str) -> Str ! MimeErr
```

A header with its encoded words decoded (WordDecoder.DecodeHeader):
text between two encoded words that is only white space is dropped, a
word that does not decode is kept as written; an unhandled charset is
the error, as decode_word's.

[Source: `std/mime.xo:878`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L878)

### decode_header_with {#decode_header_with}

```xo
pub fn decode_header_with[fx: Effects](header: Str, reader: fn(Str, Bytes) -> Str ! MimeErr uses fx) -> Str ! MimeErr uses fx
```

decode_header with Go's WordDecoder.CharsetReader (decode_word_with's
reader for the other charsets).

[Source: `std/mime.xo:884`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L884)

### qp_encode {#qp_encode}

```xo
pub fn qp_encode(data: Bytes, binary: Bool = false) -> Bytes
```

Go's quotedprintable.Writer: data in quoted-printable, lines of at most
76 bytes broken by a soft line break (`=` CRLF), `=` and the bytes
outside `!` to `~` (but space and tab) as `=XX`, a line break as CRLF,
and a space or tab before a line break or at the end as `=20` or
`=09`. With binary (Go's Writer.Binary) CR and LF are bytes like any
other (`=0D`, `=0A`).

[Source: `std/mime.xo:1269`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1269)

### qp_decode {#qp_decode}

```xo
pub fn qp_decode(data: Bytes) -> Bytes ! MimeErr
```

Go's quotedprintable.Reader over all of data: `=XX` (upper or lower
case hex) is the byte, a soft line break (`=` then CRLF or LF, spaces
and tabs between) is nothing, a line's trailing spaces, tabs and CR are
dropped (its LF or CRLF kept), and a `=` not followed by two hex digits
is itself unless the line ends there. Bytes from 128 up pass through.
Go's errors: `quotedprintable: invalid unescaped byte 0x00 in body`,
`quotedprintable: invalid hex byte 0x0d`, `quotedprintable: invalid
bytes after =: "\r"`, `unexpected EOF`, and `bufio: buffer full` for a
line of 4096 bytes or more before its LF (the Reader's bufio buffer).

[Source: `std/mime.xo:1305`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1305)
