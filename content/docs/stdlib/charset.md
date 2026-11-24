---
title: "std/charset"
linkTitle: "charset"
description: "Text encodings other than UTF-8: UTF-16 (Excel's \"Unicode Text\" is UTF-16LE with a byte order mark), Latin-1 and Windows-1252, as decode and encode over a closed `Charset`, after golang.org/x/text's encoding/unicode and charmap packages and the WHATWG Encoding Standard's windows-1252 table, plus Go's unicode/utf16 code unit conversions."
toc: true
module: "std/charset"
source: "https://github.com/xo-lang/xo/blob/main/std/charset.xo"
generated: "scripts/sync-content.py from `xo doc std/charset`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`REPLACEMENT_CHAR`](#REPLACEMENT_CHAR)
- const [`W1252`](#W1252)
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
- fn [`bad`](#bad)
- fn [`w1252_rune`](#w1252_rune)
- fn [`w1252_byte`](#w1252_byte)
- fn [`hex4`](#hex4)
- fn [`name_of`](#name_of)
- fn [`utf8_str`](#utf8_str)
- fn [`put8`](#put8)
- fn [`decode_utf16`](#decode_utf16)
- fn [`put16`](#put16)
- fn [`encode_utf16`](#encode_utf16)
- fn [`is_ws`](#is_ws)
- fn [`utf8_rune_start`](#utf8_rune_start)
- fn [`utf8_first`](#utf8_first)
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

[Source: `std/charset.xo:225`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L225)

### W1252 {#W1252}

```xo
const W1252: List[Int] = [
  0x20AC,
  0x0081,
  0x201A,
  0x0192,
  0x201E,
  0x2026,
  0x2020,
  0x2021,
  0x02C6,
  0x2030,
  0x0160,
  0x2039,
  0x0152,
  0x008D,
  0x017D,
  0x008F,
  0x0090,
  0x2018,
  0x2019,
  0x201C,
  0x201D,
  0x2022,
  0x2013,
  0x2014,
  0x02DC,
  0x2122,
  0x0161,
  0x203A,
  0x0153,
  0x009D,
  0x017E,
  0x0178,
]
```

WHATWG's windows-1252 index for the bytes 0x80 to 0x9F.

[Source: `std/charset.xo:303`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L303)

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

[Source: `std/charset.xo:42`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L42)

#### CharsetErr.display {#CharsetErr.display}

```xo
pub fn (e: CharsetErr) display() -> Str
```

[Source: `std/charset.xo:47`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L47)

## Functions

### decode {#decode}

```xo
pub fn decode(data: Bytes, cs: Charset, lossy: Bool = false) -> Str ! CharsetErr
```

The text of data in cs. A byte sequence that is not valid in cs is a
CharsetErr at its first byte; with `lossy` it is U+FFFD instead (one for
each invalid UTF-8 byte, as Go ranges over a string; one for each
unpaired UTF-16 surrogate, as unicode/utf16, and one for an odd last
byte, as x/text; x/text itself gives one U+FFFD for a lone low surrogate
and the surrogate after it).
Latin1 and Windows1252 accept every byte.

[Source: `std/charset.xo:56`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L56)

### encode {#encode}

```xo
pub fn encode(text: Str, cs: Charset) -> Bytes ! CharsetErr
```

The bytes of text in cs. A character cs cannot hold is a CharsetErr at
its byte offset in text.

[Source: `std/charset.xo:127`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L127)

### lookup {#lookup}

```xo
pub fn lookup(label: Str) -> Charset?
```

The charset a label names, by the WHATWG Encoding Standard's labels,
case and surrounding ASCII space ignored: "utf-8", "utf8";
"utf-16" (`Utf16Bom`), "utf-16le", "ucs-2", "unicode" (`Utf16Le`),
"utf-16be"; "windows-1252", "cp1252", "iso-8859-1", "latin1" and "ascii"
(all `Windows1252`, as browsers read them). None for any other label.

[Source: `std/charset.xo:175`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L175)

### utf16_units {#utf16_units}

```xo
pub fn utf16_units(text: Str) -> List[Int]
```

Go's utf16.Encode: the UTF-16 code units of text (0 to 65535, a
surrogate pair for a character above U+FFFF).

[Source: `std/charset.xo:204`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L204)

### utf16_is_surrogate {#utf16_is_surrogate}

```xo
pub fn utf16_is_surrogate(u: Int) -> Bool
```

Whether code unit u is half of a surrogate pair, 0xD800 to 0xDFFF (Go's
utf16.IsSurrogate).

[Source: `std/charset.xo:229`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L229)

### utf16_rune_len {#utf16_rune_len}

```xo
pub fn utf16_rune_len(cp: Int) -> Int
```

The number of UTF-16 code units of code point cp (Go's utf16.RuneLen):
1 below U+10000, 2 up to U+10FFFF, -1 for a surrogate or a value that
is not a code point.

[Source: `std/charset.xo:234`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L234)

### utf16_encode_rune {#utf16_encode_rune}

```xo
pub fn utf16_encode_rune(cp: Int) -> (Int, Int)
```

The surrogate pair of code point cp (Go's utf16.EncodeRune); (0xFFFD,
0xFFFD) when cp needs no pair or is not a code point.

[Source: `std/charset.xo:246`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L246)

### utf16_decode_rune {#utf16_decode_rune}

```xo
pub fn utf16_decode_rune(u1: Int, u2: Int) -> Rune
```

The character of surrogate pair (u1, u2) (Go's utf16.DecodeRune);
U+FFFD when they are not a high then a low surrogate.

[Source: `std/charset.xo:256`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L256)

### utf16_append_rune {#utf16_append_rune}

```xo
pub fn utf16_append_rune(units: List[Int], cp: Int) -> List[Int]
```

units with the UTF-16 encoding of code point cp appended (Go's
utf16.AppendRune): one unit, a pair, or 0xFFFD for a surrogate or a
value that is not a code point.

[Source: `std/charset.xo:266`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L266)

### from_utf16_units {#from_utf16_units}

```xo
pub fn from_utf16_units(units: List[Int]) -> Str
```

Go's utf16.Decode: the text of code units; an unpaired surrogate or a
value outside 0 to 65535 is U+FFFD.

[Source: `std/charset.xo:282`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L282)

### bad {#bad}

```xo
fn bad(offset: Int, msg: Str) -> CharsetErr
```

[Source: `std/charset.xo:310`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L310)

### w1252_rune {#w1252_rune}

```xo
fn w1252_rune(b: Int) -> Int
```

The code point of a windows-1252 byte.

[Source: `std/charset.xo:313`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L313)

### w1252_byte {#w1252_byte}

```xo
fn w1252_byte(cp: Int) -> Int
```

The windows-1252 byte of a code point, or -1.

[Source: `std/charset.xo:316`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L316)

### hex4 {#hex4}

```xo
fn hex4(cp: Int) -> Str
```

[Source: `std/charset.xo:329`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L329)

### name_of {#name_of}

```xo
fn name_of(cs: Charset) -> Str
```

[Source: `std/charset.xo:341`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L341)

### utf8_str {#utf8_str}

```xo
fn utf8_str(out: BytesBuilder) -> Str
```

cp (0 to 0x10FFFF, not a surrogate) as UTF-8 bytes.
The Str of out, which holds only whole UTF-8 encodings of runes (each
decoder writes every rune it makes as its encoding, U+FFFD for what is
invalid): no second UTF-8 check (to_str's was 28% of a windows-1252
decode, 2026-11-16).

[Source: `std/charset.xo:357`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L357)

### put8 {#put8}

```xo
fn put8(var out: BytesBuilder, cp: Int)
```

[Source: `std/charset.xo:359`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L359)

### decode_utf16 {#decode_utf16}

```xo
fn decode_utf16(data: Bytes, start: Int, big: Bool, lossy: Bool) -> Str ! CharsetErr
```

[Source: `std/charset.xo:377`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L377)

### put16 {#put16}

```xo
fn put16(var out: BytesBuilder, u: Int, big: Bool)
```

[Source: `std/charset.xo:431`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L431)

### encode_utf16 {#encode_utf16}

```xo
fn encode_utf16(src: Bytes, big: Bool, bom: Bool) -> Bytes
```

text (valid UTF-8) as UTF-16 bytes, with a byte order mark when asked.

[Source: `std/charset.xo:442`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L442)

### is_ws {#is_ws}

```xo
fn is_ws(c: UInt8) -> Bool
```

[Source: `std/charset.xo:475`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L475)

### utf8_rune_start {#utf8_rune_start}

```xo
pub fn utf8_rune_start(b: Int) -> Bool
```

Whether b can be the first byte of a UTF-8 sequence (Go's
utf8.RuneStart): any byte but a continuation byte (0x80 to 0xBF).

[Source: `std/charset.xo:479`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L479)

### utf8_first {#utf8_first}

```xo
fn utf8_first(b: Int) -> (Int, Int)
```

Go's first table: the length of the sequence b leads (1 for ASCII and
for a byte that leads none) and the range its second byte must be in
(0: 80-BF, 1: A0-BF, 2: 80-9F, 3: 90-BF, 4: 80-8F).

[Source: `std/charset.xo:484`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L484)

### utf8_full_rune {#utf8_full_rune}

```xo
pub fn utf8_full_rune(b: Bytes) -> Bool
```

Whether b begins with a whole UTF-8 sequence (Go's utf8.FullRune): an
invalid sequence is whole too (it decodes as U+FFFD of width 1); only
a valid but cut short one is not. False for empty b.

[Source: `std/charset.xo:507`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L507)

### utf8_full_rune_str {#utf8_full_rune_str}

```xo
pub fn utf8_full_rune_str(s: Str) -> Bool
```

utf8_full_rune of s's bytes (Go's utf8.FullRuneInString).

[Source: `std/charset.xo:528`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L528)

### utf8_decode_last_rune {#utf8_decode_last_rune}

```xo
pub fn utf8_decode_last_rune(b: Bytes) -> (Rune, Int)
```

The last rune of b and its size in bytes (Go's utf8.DecodeLastRune):
(U+FFFD, 1) when b does not end with a valid sequence, (U+FFFD, 0) for
empty b.

[Source: `std/charset.xo:533`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L533)

### utf8_decode_last_rune_str {#utf8_decode_last_rune_str}

```xo
pub fn utf8_decode_last_rune_str(s: Str) -> (Rune, Int)
```

utf8_decode_last_rune of s's bytes (Go's
utf8.DecodeLastRuneInString); a Str is valid UTF-8, so only the empty
one gives (U+FFFD, 0).

[Source: `std/charset.xo:563`](https://github.com/xo-lang/xo/blob/main/std/charset.xo#L563)
