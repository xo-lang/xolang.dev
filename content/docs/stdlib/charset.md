---
title: "std/charset"
linkTitle: "charset"
description: "Text encodings other than UTF-8: UTF-16 (Excel's \"Unicode Text\" is UTF-16LE with a byte order mark), Latin-1 and Windows-1252, as decode and encode over a closed `Charset`, after golang.org/x/text's encoding/unicode and charmap packages and the WHATWG Encoding Standard's windows-1252 table, plus Go's unicode/utf16 code unit conversions."
toc: true
module: "std/charset"
source: "https://github.com/xo-lang/xo/blob/main/std/charset.xo"
generated: "scripts/sync-content.py from `xo doc std/charset`; edit the doc comments in the Xo repo, not this file"
---
35 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`REPLACEMENT_CHAR`](#REPLACEMENT_CHAR)
- type [`Charset`](#Charset)
- type [`CharsetErr`](#CharsetErr)
  - method [`CharsetErr.display`](#CharsetErr.display)
- fn [`decode`](#decode)
- fn [`encode`](#encode)
- fn [`lookup`](#lookup)
- fn [`utf16_units`](#utf16_units)
- fn [`utf16_is_surrogate`](#utf16_is_surrogate)
- fn [`utf16_rune_len`](#utf16_rune_len)
- fn [`utf16_encode_rune`](#utf16_encode_rune)
- fn [`utf16_decode_rune`](#utf16_decode_rune)
- fn [`utf16_append_rune`](#utf16_append_rune)
- fn [`from_utf16_units`](#from_utf16_units)
- fn [`utf8_rune_start`](#utf8_rune_start)
- fn [`utf8_full_rune`](#utf8_full_rune)
- fn [`utf8_full_rune_str`](#utf8_full_rune_str)
- fn [`utf8_decode_last_rune`](#utf8_decode_last_rune)
- fn [`utf8_decode_last_rune_str`](#utf8_decode_last_rune_str)

## Constants

### REPLACEMENT_CHAR {#REPLACEMENT_CHAR}

```xo
pub const REPLACEMENT_CHAR: Rune = '\u{FFFD}'
```

U+FFFD, the character a decoder writes for invalid input (Go's
unicode.ReplacementChar and utf8.RuneError).

[Source: `std/charset.xo:250`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L250)

## Types

### Charset {#Charset}

```xo
pub enum Charset {
  Utf8
  Utf16Le
  Utf16Be
  Utf16Bom
  Latin1
  Windows1252
  Sjis
  EucKr
  Gb18030
  Gbk
} derive Eq, Display
```

The encodings. `Utf16Le` and `Utf16Be` write and read no byte order mark
(a U+FEFF at the start is an ordinary character, x/text's IgnoreBOM).
`Utf16Bom` reads a mark (FF FE little endian, FE FF big endian) and
drops it, little endian when there is none, and writes little endian
with a mark (x/text's UseBOM and a little endian default; Excel's
Unicode Text). `Latin1` is ISO 8859-1 (a byte is the code point of the
same value); `Windows1252` is the WHATWG windows-1252 table (0x80 to
0x9F are the printable characters Microsoft put there, and the five it
left unassigned, 0x81, 0x8D, 0x8F, 0x90 and 0x9D, are U+0081, U+008D,
U+008F, U+0090 and U+009D).

[Source: `std/charset.xo:28`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L28)

### CharsetErr {#CharsetErr}

```xo
pub struct CharsetErr {
  pub offset: Int
  pub msg: Str
}
```

Where and why text could not be converted: the byte offset in the input
(`decode`: the bytes; `encode`: the text) and a message
(`invalid UTF-8`, `odd number of UTF-16 bytes`, `unpaired UTF-16
surrogate`, `character U+20AC is not in latin1`). Displays as
`charset: MSG at byte OFFSET`.

[Source: `std/charset.xo:53`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L53)

#### CharsetErr.display {#CharsetErr.display}

```xo
pub fn (e: CharsetErr) display() -> Str
```

[Source: `std/charset.xo:58`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L58)

## Functions

### decode {#decode}

```xo
pub fn decode(data: Bytes, cs: Charset, lossy: Bool = false) -> Str ! CharsetErr
```

The text of data in cs. A byte sequence that is not valid in cs is a
CharsetErr at its first byte; with `lossy` it is U+FFFD instead (one for
each maximal subpart of an invalid UTF-8 sequence, as the WHATWG
Encoding Standard and x/net/html/charset decode it; one for each
unpaired UTF-16 surrogate, as unicode/utf16, and one for an odd last
byte, as x/text; x/text itself gives one U+FFFD for a lone low surrogate
and the surrogate after it).
Latin1 and Windows1252 accept every byte.

[Source: `std/charset.xo:68`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L68)

### encode {#encode}

```xo
pub fn encode(text: Str, cs: Charset) -> Bytes ! CharsetErr
```

The bytes of text in cs. A character cs cannot hold is a CharsetErr at
its byte offset in text.

[Source: `std/charset.xo:144`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L144)

### lookup {#lookup}

```xo
pub fn lookup(label: Str) -> Charset?
```

The charset a label names, by the WHATWG Encoding Standard's labels,
case and surrounding ASCII space ignored: "utf-8", "utf8";
"utf-16" (`Utf16Bom`), "utf-16le", "ucs-2", "unicode" (`Utf16Le`),
"utf-16be"; "windows-1252", "cp1252", "iso-8859-1", "latin1" and "ascii"
(all `Windows1252`, as browsers read them). None for any other label.

[Source: `std/charset.xo:196`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L196)

### utf16_units {#utf16_units}

```xo
pub fn utf16_units(text: Str) -> List[Int]
```

Go's utf16.Encode: the UTF-16 code units of text (0 to 65535, a
surrogate pair for a character above U+FFFF).

[Source: `std/charset.xo:229`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L229)

### utf16_is_surrogate {#utf16_is_surrogate}

```xo
pub fn utf16_is_surrogate(u: Int) -> Bool
```

Whether code unit u is half of a surrogate pair, 0xD800 to 0xDFFF (Go's
utf16.IsSurrogate).

[Source: `std/charset.xo:254`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L254)

### utf16_rune_len {#utf16_rune_len}

```xo
pub fn utf16_rune_len(cp: Int) -> Int
```

The number of UTF-16 code units of code point cp (Go's utf16.RuneLen):
1 below U+10000, 2 up to U+10FFFF, -1 for a surrogate or a value that
is not a code point.

[Source: `std/charset.xo:259`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L259)

### utf16_encode_rune {#utf16_encode_rune}

```xo
pub fn utf16_encode_rune(cp: Int) -> (Int, Int)
```

The surrogate pair of code point cp (Go's utf16.EncodeRune); (0xFFFD,
0xFFFD) when cp needs no pair or is not a code point.

[Source: `std/charset.xo:271`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L271)

### utf16_decode_rune {#utf16_decode_rune}

```xo
pub fn utf16_decode_rune(u1: Int, u2: Int) -> Rune
```

The character of surrogate pair (u1, u2) (Go's utf16.DecodeRune);
U+FFFD when they are not a high then a low surrogate.

[Source: `std/charset.xo:281`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L281)

### utf16_append_rune {#utf16_append_rune}

```xo
pub fn utf16_append_rune(units: List[Int], cp: Int) -> List[Int]
```

units with the UTF-16 encoding of code point cp appended (Go's
utf16.AppendRune): one unit, a pair, or 0xFFFD for a surrogate or a
value that is not a code point.

[Source: `std/charset.xo:291`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L291)

### from_utf16_units {#from_utf16_units}

```xo
pub fn from_utf16_units(units: List[Int]) -> Str
```

Go's utf16.Decode: the text of code units; an unpaired surrogate or a
value outside 0 to 65535 is U+FFFD.

[Source: `std/charset.xo:307`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L307)

### utf8_rune_start {#utf8_rune_start}

```xo
pub fn utf8_rune_start(b: Int) -> Bool
```

Whether b can be the first byte of a UTF-8 sequence (Go's
utf8.RuneStart): any byte but a continuation byte (0x80 to 0xBF).

[Source: `std/charset.xo:851`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L851)

### utf8_full_rune {#utf8_full_rune}

```xo
pub fn utf8_full_rune(b: Bytes) -> Bool
```

Whether b begins with a whole UTF-8 sequence (Go's utf8.FullRune): an
invalid sequence is whole too (it decodes as U+FFFD of width 1); only
a valid but cut short one is not. False for empty b.

[Source: `std/charset.xo:879`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L879)

### utf8_full_rune_str {#utf8_full_rune_str}

```xo
pub fn utf8_full_rune_str(s: Str) -> Bool
```

utf8_full_rune of s's bytes (Go's utf8.FullRuneInString).

[Source: `std/charset.xo:900`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L900)

### utf8_decode_last_rune {#utf8_decode_last_rune}

```xo
pub fn utf8_decode_last_rune(b: Bytes) -> (Rune, Int)
```

The last rune of b and its size in bytes (Go's utf8.DecodeLastRune):
(U+FFFD, 1) when b does not end with a valid sequence, (U+FFFD, 0) for
empty b.

[Source: `std/charset.xo:905`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L905)

### utf8_decode_last_rune_str {#utf8_decode_last_rune_str}

```xo
pub fn utf8_decode_last_rune_str(s: Str) -> (Rune, Int)
```

utf8_decode_last_rune of s's bytes (Go's
utf8.DecodeLastRuneInString); a Str is valid UTF-8, so only the empty
one gives (U+FFFD, 0).

[Source: `std/charset.xo:935`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L935)
