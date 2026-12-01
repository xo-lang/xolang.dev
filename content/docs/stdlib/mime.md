---
title: "std/mime"
linkTitle: "mime"
description: "Go's mime: media types (RFC 2045, 2231), the extension table (Go's builtin one only, the same on every OS), and content sniffing (net/http's DetectContentType)."
toc: true
module: "std/mime"
source: "https://github.com/xo-lang/xo/blob/main/std/mime.xo"
generated: "scripts/sync-content.py from `xo doc std/mime`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`UPPER_HEX`](#UPPER_HEX)
- const [`TOKEN_CHARS`](#TOKEN_CHARS)
- const [`OWN_MIN`](#OWN_MIN)
- const [`BUILTIN`](#BUILTIN)
- const [`SIGS`](#SIGS)
- const [`SIG_DATA`](#SIG_DATA)
- const [`SIG_TYPES`](#SIG_TYPES)
- const [`INVALID_WORD`](#INVALID_WORD)
- const [`MAX_CONTENT_LEN`](#MAX_CONTENT_LEN)
- const [`MAX_BASE64_LEN`](#MAX_BASE64_LEN)
- type [`MediaType`](#MediaType)
- type [`MimeErr`](#MimeErr)
  - method [`MimeErr.display`](#MimeErr.display)
- type [`Sig`](#Sig)
- type [`WordEncoding`](#WordEncoding)
- type [`QpWriter`](#QpWriter)
  - method [`QpWriter.release`](#QpWriter.release)
  - method [`QpWriter.run`](#QpWriter.run)
  - method [`QpWriter.put`](#QpWriter.put)
  - method [`QpWriter.encode`](#QpWriter.encode)
  - method [`QpWriter.check_last`](#QpWriter.check_last)
  - method [`QpWriter.soft_break`](#QpWriter.soft_break)
  - method [`QpWriter.crlf`](#QpWriter.crlf)
- fn [`parse_media_type`](#parse_media_type)
- fn [`format_media_type`](#format_media_type)
- fn [`type_by_extension`](#type_by_extension)
- fn [`extensions_by_type`](#extensions_by_type)
- fn [`detect_content_type`](#detect_content_type)
- fn [`err`](#err)
- fn [`is_tspecial`](#is_tspecial)
- fn [`is_token_char`](#is_token_char)
- fn [`token_case`](#token_case)
- fn [`write_cased`](#write_cased)
- fn [`is_token`](#is_token)
- fn [`value_class`](#value_class)
- fn [`consume_token`](#consume_token)
- fn [`check_media_type_disposition`](#check_media_type_disposition)
- fn [`consume_value`](#consume_value)
- fn [`consume_media_param`](#consume_media_param)
- fn [`is_hex`](#is_hex)
- fn [`unhex`](#unhex)
- fn [`percent_hex_unescape`](#percent_hex_unescape)
- fn [`percent_hex_bytes`](#percent_hex_bytes)
- fn [`decode_2231`](#decode_2231)
- fn [`decode_2231_bytes`](#decode_2231_bytes)
- fn [`own`](#own)
- fn [`builtin_type`](#builtin_type)
- fn [`sigs_of`](#sigs_of)
- fn [`is_ws`](#is_ws)
- fn [`has_prefix`](#has_prefix)
- fn [`sig_hit`](#sig_hit)
- fn [`sig_type`](#sig_type)
- fn [`encode_word`](#encode_word)
- fn [`decode_word`](#decode_word)
- fn [`word_parts`](#word_parts)
- fn [`decode_word_with`](#decode_word_with)
- fn [`decode_header`](#decode_header)
- fn [`decode_header_with`](#decode_header_with)
- fn [`decode_header_by`](#decode_header_by)
- fn [`find_from`](#find_from)
- fn [`needs_encoding`](#needs_encoding)
- fn [`is_utf8_name`](#is_utf8_name)
- fn [`enc_letter`](#enc_letter)
- fn [`open_word`](#open_word)
- fn [`split_word`](#split_word)
- fn [`rune_len_at`](#rune_len_at)
- fn [`b_encode`](#b_encode)
- fn [`q_plain`](#q_plain)
- fn [`q_encode`](#q_encode)
- fn [`write_q`](#write_q)
- fn [`count_q`](#count_q)
- fn [`word_content`](#word_content)
- fn [`q_decode`](#q_decode)
- fn [`from_hex`](#from_hex)
- fn [`hex_byte`](#hex_byte)
- fn [`convert_charset`](#convert_charset)
- fn [`known_charset`](#known_charset)
- fn [`to_text`](#to_text)
- fn [`has_non_ws`](#has_non_ws)
- fn [`b64_val`](#b64_val)
- fn [`b64_bad_at`](#b64_bad_at)
- fn [`qp_encode`](#qp_encode)
- fn [`qp_decode`](#qp_decode)
- fn [`qp_ws`](#qp_ws)
- fn [`qp_plain`](#qp_plain)
- fn [`qp_upper_hex`](#qp_upper_hex)
- fn [`qp_hex`](#qp_hex)
- fn [`qp_hex2`](#qp_hex2)
- fn [`qp_quote`](#qp_quote)

## Constants

### UPPER_HEX {#UPPER_HEX}

```xo
const UPPER_HEX: Str = "0123456789ABCDEF"
```

[Source: `std/mime.xo:275`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L275)

### TOKEN_CHARS {#TOKEN_CHARS}

```xo
const TOKEN_CHARS: Bytes = b"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x01\x01\x01\x01\x01\x00\x00\x01\x01\x00\x01\x01\x00\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x00\x00\x00\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00"
```

grammar.go isTokenChar: a US-ASCII character but space, controls, and tspecials.
One for each token character (the table of is_token_char).

[Source: `std/mime.xo:285`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L285)

### OWN_MIN {#OWN_MIN}

```xo
const OWN_MIN = 4096
```

A media type longer than this has its tokens copied (Str.clone). The rule
depends on the value being a small object of its own: the server's header
values are copies (http1 text_of, text_at), never slices of the read buffer.

[Source: `std/mime.xo:509`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L509)

### BUILTIN {#BUILTIN}

```xo
const BUILTIN: List[(Str, Str)] = [
  (".ai", "application/postscript"),
  (".apk", "application/vnd.android.package-archive"),
  (".apng", "image/apng"),
  (".avif", "image/avif"),
  (".bin", "application/octet-stream"),
  (".bmp", "image/bmp"),
  (".com", "application/octet-stream"),
  (".css", "text/css; charset=utf-8"),
  (".csv", "text/csv; charset=utf-8"),
  (".doc", "application/msword"),
  (".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
  (".ehtml", "text/html; charset=utf-8"),
  (".eml", "message/rfc822"),
  (".eps", "application/postscript"),
  (".exe", "application/octet-stream"),
  (".flac", "audio/flac"),
  (".gif", "image/gif"),
  (".gz", "application/gzip"),
  (".htm", "text/html; charset=utf-8"),
  (".html", "text/html; charset=utf-8"),
  (".ico", "image/vnd.microsoft.icon"),
  (".ics", "text/calendar; charset=utf-8"),
  (".jfif", "image/jpeg"),
  (".jpeg", "image/jpeg"),
  (".jpg", "image/jpeg"),
  (".js", "text/javascript; charset=utf-8"),
  (".json", "application/json"),
  (".m4a", "audio/mp4"),
  (".mjs", "text/javascript; charset=utf-8"),
  (".mp3", "audio/mpeg"),
  (".mp4", "video/mp4"),
  (".oga", "audio/ogg"),
  (".ogg", "audio/ogg"),
  (".ogv", "video/ogg"),
  (".opus", "audio/ogg"),
  (".pdf", "application/pdf"),
  (".pjp", "image/jpeg"),
  (".pjpeg", "image/jpeg"),
  (".png", "image/png"),
  (".ppt", "application/vnd.ms-powerpoint"),
  (".pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"),
  (".ps", "application/postscript"),
  (".rdf", "application/rdf+xml"),
  (".rtf", "application/rtf"),
  (".shtml", "text/html; charset=utf-8"),
  (".svg", "image/svg+xml"),
  (".text", "text/plain; charset=utf-8"),
  (".tif", "image/tiff"),
  (".tiff", "image/tiff"),
  (".txt", "text/plain; charset=utf-8"),
  (".vtt", "text/vtt; charset=utf-8"),
  (".wasm", "application/wasm"),
  (".wav", "audio/wav"),
  (".webm", "audio/webm"),
  (".webp", "image/webp"),
  (".xbl", "text/xml; charset=utf-8"),
  (".xbm", "image/x-xbitmap"),
  (".xht", "application/xhtml+xml"),
  (".xhtml", "application/xhtml+xml"),
  (".xls", "application/vnd.ms-excel"),
  (".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),
  (".xml", "text/xml; charset=utf-8"),
  (".xsl", "text/xml; charset=utf-8"),
  (".zip", "application/zip"),
]
```

Go's builtinTypesLower (type.go).

[Source: `std/mime.xo:514`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L514)

### SIGS {#SIGS}

```xo
const SIGS: List[Sig] = sigs_of(SIG_DATA)
```

sniff.go's sniffSignatures in order, made once (sigs() built the list,
and each HTML pattern's Bytes, on every call, which made
detect_content_type several times slower than Go's; the detect row of
std/evidence/mime/perf.md), decoded from
SIG_DATA (as 51 enum literals the list was 6 KB of a wasm module's code).

[Source: `std/mime.xo:668`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L668)

### SIG_DATA {#SIG_DATA}

```xo
const SIG_DATA: Bytes = b"\x00\x0E<!DOCTYPE HTML\x00\x05<HTML\x00\x05<HEAD\x00\x07<SCRIPT\x00\x07<IFRAME\x00\x03<H1\x00\x04<DIV\x00\x05<FONT\x00\x06<TABLE\x00\x02<A\x00\x06<STYLE\x00\x06<TITLE\x00\x02<B\x00\x05<BODY\x00\x03<BR\x00\x02<P\x00\x04<!--\x02\x05\xFF\xFF\xFF\xFF\xFF<?xml\x00\x03\x05%PDF-\x01\x03\x0B%!PS-Adobe-\x02\x01\x04\xFF\xFF\x00\x00\xFE\xFF\x00\x00\x03\x01\x04\xFF\xFF\x00\x00\xFF\xFE\x00\x00\x04\x01\x04\xFF\xFF\xFF\x00\xEF\xBB\xBF\x00\x05\x03\x04\x00\x00\x01\x00\x06\x03\x04\x00\x00\x02\x00\x06\x03\x02BM\x07\x03\x06GIF87a\x08\x03\x06GIF89a\x08\x01\x0E\xFF\xFF\xFF\xFF\x00\x00\x00\x00\xFF\xFF\xFF\xFF\xFF\xFFRIFF\x00\x00\x00\x00WEBPVP\x09\x03\x08\x89PNG\x0D\x0A\x1A\x0A\x0A\x03\x03\xFF\xD8\xFF\x0B\x01\x0C\xFF\xFF\xFF\xFF\x00\x00\x00\x00\xFF\xFF\xFF\xFFFORM\x00\x00\x00\x00AIFF\x0C\x01\x03\xFF\xFF\xFFID3\x0D\x01\x05\xFF\xFF\xFF\xFF\xFFOggS\x00\x0E\x01\x08\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFFMThd\x00\x00\x00\x06\x0F\x01\x0C\xFF\xFF\xFF\xFF\x00\x00\x00\x00\xFF\xFF\xFF\xFFRIFF\x00\x00\x00\x00AVI \x10\x01\x0C\xFF\xFF\xFF\xFF\x00\x00\x00\x00\xFF\xFF\xFF\xFFRIFF\x00\x00\x00\x00WAVE\x11\x04\x03\x04\x1AE\xDF\xA3\x12\x01\x24\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xFF\xFF\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LP\x13\x03\x04\x00\x01\x00\x00\x14\x03\x04OTTO\x15\x03\x04ttcf\x16\x03\x04wOFF\x17\x03\x04wOF2\x18\x03\x03\x1F\x8B\x08\x19\x03\x04PK\x03\x04\x1A\x03\x07Rar!\x1A\x07\x00\x1B\x03\x08Rar!\x1A\x07\x01\x00\x1B\x03\x04\x00asm\x1C\x05"
```

The signatures' records in sniff.go's order: a kind byte (0 Html,
1 Masked, 2 Masked after leading white space, 3 Exact, 4 Mp4, 5 Text);
for Html a length and the pattern; for Masked a length, the mask and the
pattern (each that long) and the index of the content type in
SIG_TYPES; for Exact a length, the signature and the type's index.

[Source: `std/mime.xo:675`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L675)

### SIG_TYPES {#SIG_TYPES}

```xo
const SIG_TYPES: List[Str] = "text/xml; charset=utf-8\napplication/pdf\napplication/postscript\ntext/plain; charset=utf-16be\ntext/plain; charset=utf-16le\ntext/plain; charset=utf-8\nimage/x-icon\nimage/bmp\nimage/gif\nimage/webp\nimage/png\nimage/jpeg\naudio/aiff\naudio/mpeg\napplication/ogg\naudio/midi\nvideo/avi\naudio/wave\nvideo/webm\napplication/vnd.ms-fontobject\nfont/ttf\nfont/otf\nfont/collection\nfont/woff\nfont/woff2\napplication/x-gzip\napplication/zip\napplication/x-rar-compressed\napplication/wasm".split("\n")
```

The content types SIG_DATA's records name, by index (one literal: as
a list literal, 29 elements were built one by one).

[Source: `std/mime.xo:679`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L679)

### INVALID_WORD {#INVALID_WORD}

```xo
const INVALID_WORD: Str = "mime: invalid RFC 2047 encoded-word"
```

[Source: `std/mime.xo:981`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L981)

### MAX_CONTENT_LEN {#MAX_CONTENT_LEN}

```xo
const MAX_CONTENT_LEN: Int = 63
```

[Source: `std/mime.xo:982`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L982)

### MAX_BASE64_LEN {#MAX_BASE64_LEN}

```xo
const MAX_BASE64_LEN: Int = 45
```

base64.StdEncoding.DecodedLen(63)

[Source: `std/mime.xo:984`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L984)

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

### Sig {#Sig}

```xo
enum Sig {
  Html(p: Bytes)
  Masked(mask: Bytes, pat: Bytes, skip_ws: Bool, ct: Str)
  Exact(sig: Bytes, ct: Str)
  Mp4
  Text
}
```

[Source: `std/mime.xo:655`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L655)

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

### QpWriter {#QpWriter}

```xo
struct QpWriter {
  out: BytesBuilder
  col: Int
  pend: Int
  cr: Bool
}
```

Go's Writer, with its line held as what went out: col bytes of the
line so far, the last of them a space or tab not yet written when pend
is that byte (checkLastByte may encode it), and whether the last byte
was CR.

[Source: `std/mime.xo:1386`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1386)

#### QpWriter.release {#QpWriter.release}

```xo
fn (var w: QpWriter) release()
```

The held space or tab, as itself.

[Source: `std/mime.xo:1399`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1399)

#### QpWriter.run {#QpWriter.run}

```xo
fn (var w: QpWriter) run(data: Bytes, i: Int, j: Int)
```

Go's write of data[i..j], all plain: as many as fit before column 75,
then a soft line break, as Go's byte loop does.

[Source: `std/mime.xo:1408`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1408)

#### QpWriter.put {#QpWriter.put}

```xo
fn (var w: QpWriter) put(b: UInt8)
```

Go's write, one byte: a line break, or a space or tab (held) after a
soft line break at 75.

[Source: `std/mime.xo:1425`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1425)

#### QpWriter.encode {#QpWriter.encode}

```xo
fn (var w: QpWriter) encode(b: UInt8)
```

[Source: `std/mime.xo:1448`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1448)

#### QpWriter.check_last {#QpWriter.check_last}

```xo
fn (var w: QpWriter) check_last()
```

checkLastByte: a space or tab at the end of a line is encoded.

[Source: `std/mime.xo:1460`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1460)

#### QpWriter.soft_break {#QpWriter.soft_break}

```xo
fn (var w: QpWriter) soft_break()
```

[Source: `std/mime.xo:1469`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1469)

#### QpWriter.crlf {#QpWriter.crlf}

```xo
fn (var w: QpWriter) crlf()
```

[Source: `std/mime.xo:1475`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1475)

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

### err {#err}

```xo
fn err(msg: Str) -> MimeErr
```

[Source: `std/mime.xo:273`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L273)

### is_tspecial {#is_tspecial}

```xo
fn is_tspecial(c: UInt8) -> Bool
```

grammar.go isTSpecial: ( ) \< > @ , ; : \ " / [ ] ? =

[Source: `std/mime.xo:278`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L278)

### is_token_char {#is_token_char}

```xo
fn is_token_char(c: UInt8) -> Bool
```

[Source: `std/mime.xo:287`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L287)

### token_case {#token_case}

```xo
fn token_case(s: Str) -> Int
```

-1 when s is not a token, else 1 when it has an upper case letter and 0
when not: is_token and the lower case test in one pass.

[Source: `std/mime.xo:294`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L294)

### write_cased {#write_cased}

```xo
fn write_cased(var b: StrBuilder, s: Str, upper: Int)
```

s (a token) in lower case, given its token_case.

[Source: `std/mime.xo:311`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L311)

### is_token {#is_token}

```xo
fn is_token(s: Str) -> Bool
```

[Source: `std/mime.xo:319`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L319)

### value_class {#value_class}

```xo
fn value_class(s: Str) -> Int
```

One scan of a parameter value: 2 when it needs encoding (mediatype.go needsEncoding),
else 1 when it is not a token, else 0.

[Source: `std/mime.xo:333`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L333)

### consume_token {#consume_token}

```xo
fn consume_token(v: Str) -> (Str, Str)
```

The token at the start of v and the rest (consumeToken).

[Source: `std/mime.xo:347`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L347)

### check_media_type_disposition {#check_media_type_disposition}

```xo
fn check_media_type_disposition(s: Str) -> () ! MimeErr
```

[Source: `std/mime.xo:356`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L356)

### consume_value {#consume_value}

```xo
fn consume_value(v: Str) -> (Str, Str)
```

consumeValue: a token or a quoted string; ("", v) when malformed.

[Source: `std/mime.xo:377`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L377)

### consume_media_param {#consume_media_param}

```xo
fn consume_media_param(v: Str) -> (Str, Str, Str)
```

consumeMediaParam: (name, value, rest), or ("", "", v) when v does not
start with a parameter.

[Source: `std/mime.xo:429`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L429)

### is_hex {#is_hex}

```xo
fn is_hex(c: UInt8) -> Bool
```

[Source: `std/mime.xo:452`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L452)

### unhex {#unhex}

```xo
fn unhex(c: UInt8) -> Int
```

[Source: `std/mime.xo:454`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L454)

### percent_hex_unescape {#percent_hex_unescape}

```xo
fn percent_hex_unescape(s: Str) -> Str?
```

percentHexUnescape; None for a bad escape.

[Source: `std/mime.xo:460`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L460)

### percent_hex_bytes {#percent_hex_bytes}

```xo
fn percent_hex_bytes(s: Str) -> Bytes?
```

percentHexUnescape's bytes; None for a bad escape.

[Source: `std/mime.xo:470`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L470)

### decode_2231 {#decode_2231}

```xo
fn decode_2231(v: Str) -> Str?
```

decode2231Enc: charset'language'value with utf-8 or us-ascii.

[Source: `std/mime.xo:490`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L490)

### decode_2231_bytes {#decode_2231_bytes}

```xo
fn decode_2231_bytes(v: Str) -> Bytes?
```

decode2231Enc's bytes.

[Source: `std/mime.xo:495`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L495)

### own {#own}

```xo
fn own(s: Str, big: Bool) -> Str
```

[Source: `std/mime.xo:511`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L511)

### builtin_type {#builtin_type}

```xo
fn builtin_type(ext: Str) -> Str?
```

BUILTIN's type of ext as it is (a match, since walking the list of tuples
was several times slower than Go's map lookup; the ext row of
std/evidence/mime/perf.md; generated from BUILTIN, which
extensions_by_type still walks).

[Source: `std/mime.xo:585`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L585)

### sigs_of {#sigs_of}

```xo
fn sigs_of(d: Bytes) -> List[Sig]
```

The signatures of SIG_DATA's records.

[Source: `std/mime.xo:682`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L682)

### is_ws {#is_ws}

```xo
fn is_ws(b: UInt8) -> Bool
```

[Source: `std/mime.xo:709`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L709)

### has_prefix {#has_prefix}

```xo
fn has_prefix(data: Bytes, p: Bytes) -> Bool
```

Whether data starts with p, compared in place (no slice: a view pays a
range check, a count and a drop).

[Source: `std/mime.xo:713`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L713)

### sig_hit {#sig_hit}

```xo
fn sig_hit(s: Sig, data: Bytes, first: Int) -> Bool
```

Whether data matches s (sniff.go's match); its type is sig_type's, made
only on a match (a Str result per signature released an empty Str ~40
times a call).

[Source: `std/mime.xo:728`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L728)

### sig_type {#sig_type}

```xo
fn sig_type(s: Sig) -> Str
```

[Source: `std/mime.xo:795`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L795)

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

### word_parts {#word_parts}

```xo
fn word_parts(word: Str) -> (Str, Bytes) ! MimeErr
```

An encoded word's charset (as written) and decoded bytes.

[Source: `std/mime.xo:846`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L846)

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

### decode_header_by {#decode_header_by}

```xo
fn decode_header_by[fx: Effects](header: Str, other: fn(Str, Bytes) -> Str ! MimeErr uses fx) -> Str ! MimeErr uses fx
```

DecodeHeader with other's text for a charset the three are not (given
as the word wrote it).

[Source: `std/mime.xo:890`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L890)

### find_from {#find_from}

```xo
fn find_from(s: Str, sub: Str, from: Int) -> Int?
```

The byte offset of the first sub in s at or after from (Go's
strings.Index(s[from:], sub) + from), found without slicing s

[Source: `std/mime.xo:961`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L961)

### needs_encoding {#needs_encoding}

```xo
fn needs_encoding(s: Str) -> Bool
```

[Source: `std/mime.xo:986`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L986)

### is_utf8_name {#is_utf8_name}

```xo
fn is_utf8_name(charset: Str) -> Bool
```

[Source: `std/mime.xo:995`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L995)

### enc_letter {#enc_letter}

```xo
fn enc_letter(e: WordEncoding) -> Str
```

[Source: `std/mime.xo:997`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L997)

### open_word {#open_word}

```xo
fn open_word(var buf: StrBuilder, charset: Str, e: WordEncoding)
```

[Source: `std/mime.xo:999`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L999)

### split_word {#split_word}

```xo
fn split_word(var buf: StrBuilder, charset: Str, e: WordEncoding)
```

[Source: `std/mime.xo:1007`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1007)

### rune_len_at {#rune_len_at}

```xo
fn rune_len_at(b: Bytes, i: Int) -> Int
```

[Source: `std/mime.xo:1012`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1012)

### b_encode {#b_encode}

```xo
fn b_encode(var buf: StrBuilder, charset: Str, e: WordEncoding, s: Bytes)
```

[Source: `std/mime.xo:1014`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1014)

### q_plain {#q_plain}

```xo
fn q_plain(c: UInt8) -> Bool
```

[Source: `std/mime.xo:1037`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1037)

### q_encode {#q_encode}

```xo
fn q_encode(var buf: StrBuilder, charset: Str, e: WordEncoding, s: Bytes)
```

[Source: `std/mime.xo:1039`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1039)

### write_q {#write_q}

```xo
fn write_q(var buf: StrBuilder, s: Bytes)
```

[Source: `std/mime.xo:1063`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1063)

### count_q {#count_q}

```xo
fn count_q(b: Bytes) -> Int
```

[Source: `std/mime.xo:1080`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1080)

### word_content {#word_content}

```xo
fn word_content(enc: UInt8, text: Str) -> Bytes ! MimeErr
```

[Source: `std/mime.xo:1090`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1090)

### q_decode {#q_decode}

```xo
fn q_decode(s: Bytes) -> Bytes ! MimeErr
```

[Source: `std/mime.xo:1103`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1103)

### from_hex {#from_hex}

```xo
fn from_hex(b: UInt8) -> Int ! MimeErr
```

[Source: `std/mime.xo:1128`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1128)

### hex_byte {#hex_byte}

```xo
fn hex_byte(b: UInt8) -> Str
```

Go's %#02x of a byte: 0x and two hex digits.

[Source: `std/mime.xo:1142`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1142)

### convert_charset {#convert_charset}

```xo
fn convert_charset(charset: Str, content: Bytes) -> Str ! MimeErr
```

[Source: `std/mime.xo:1147`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1147)

### known_charset {#known_charset}

```xo
fn known_charset(charset: Str, content: Bytes) -> Str?
```

content in UTF-8, ISO-8859-1 or US-ASCII as text; None for another
charset.

[Source: `std/mime.xo:1156`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1156)

### to_text {#to_text}

```xo
fn to_text(b: Bytes) -> Str
```

content as UTF-8, a U+FFFD for each byte that is not.

[Source: `std/mime.xo:1179`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1179)

### has_non_ws {#has_non_ws}

```xo
fn has_non_ws(s: Str) -> Bool
```

[Source: `std/mime.xo:1193`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1193)

### b64_val {#b64_val}

```xo
fn b64_val(c: UInt8) -> Int
```

The value of a standard base64 symbol, -1 for another byte.

[Source: `std/mime.xo:1203`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1203)

### b64_bad_at {#b64_bad_at}

```xo
fn b64_bad_at(src: Bytes) -> Int
```

Where Go's base64.StdEncoding.DecodeString reports a CorruptInputError
in src, which Bytes.from_base64 refused (std/base64 decode_with's walk,
padded, not strict; std/mime is compiled alone on the Go backend).

[Source: `std/mime.xo:1215`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1215)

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

### qp_ws {#qp_ws}

```xo
fn qp_ws(b: UInt8) -> Bool
```

[Source: `std/mime.xo:1393`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1393)

### qp_plain {#qp_plain}

```xo
fn qp_plain(b: UInt8) -> Bool
```

Go's batched bytes: `!` to `~` but `=`.

[Source: `std/mime.xo:1396`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1396)

### qp_upper_hex {#qp_upper_hex}

```xo
fn qp_upper_hex(d: Int) -> UInt8
```

Go's upperhex digit of d (0 to 15).

[Source: `std/mime.xo:1483`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1483)

### qp_hex {#qp_hex}

```xo
fn qp_hex(c: UInt8) -> Int
```

[Source: `std/mime.xo:1485`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1485)

### qp_hex2 {#qp_hex2}

```xo
fn qp_hex2(b: UInt8) -> Str
```

[Source: `std/mime.xo:1497`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1497)

### qp_quote {#qp_quote}

```xo
fn qp_quote(b: Bytes) -> Str
```

Go's %q of the bytes after a soft break's =: spaces, tabs, CR and LF.

[Source: `std/mime.xo:1503`](https://github.com/xo-lang/xo/blob/main/std/mime.xo#L1503)
