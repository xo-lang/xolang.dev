---
title: "std/textproto"
linkTitle: "textproto"
description: "The text of line protocols and MIME headers: canonical header keys, a header of every value in field order, and a reader of lines, continued lines, header blocks, numbered reply lines and dot-encoded blocks over bytes held in memory."
toc: true
module: "std/textproto"
source: "https://github.com/xo-lang/xo/blob/main/std/textproto.xo"
generated: "scripts/sync-content.py from `xo doc std/textproto`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`TextErr`](#TextErr)
  - method [`TextErr.display`](#TextErr.display)
- type [`Header`](#Header)
  - method [`Header.index`](#Header.index)
  - method [`Header.get`](#Header.get)
  - method [`Header.values`](#Header.values)
  - method [`Header.keys`](#Header.keys)
  - method [`Header.len`](#Header.len)
  - method [`Header.add`](#Header.add)
  - method [`Header.set`](#Header.set)
  - method [`Header.del`](#Header.del)
  - method [`Header.to_map`](#Header.to_map)
- type [`Reader`](#Reader)
  - method [`Reader.rest`](#Reader.rest)
  - method [`Reader.header_truncated`](#Reader.header_truncated)
  - method [`Reader.line_bytes`](#Reader.line_bytes)
  - method [`Reader.read_line`](#Reader.read_line)
  - method [`Reader.skip_space`](#Reader.skip_space)
  - method [`Reader.continued`](#Reader.continued)
  - method [`Reader.read_continued_line`](#Reader.read_continued_line)
  - method [`Reader.read_header`](#Reader.read_header)
  - method [`Reader.read_code_line`](#Reader.read_code_line)
  - method [`Reader.read_response`](#Reader.read_response)
  - method [`Reader.read_dot_bytes`](#Reader.read_dot_bytes)
  - method [`Reader.read_dot_lines`](#Reader.read_dot_lines)
- type [`CodeLine`](#CodeLine)
- fn [`pad3`](#pad3)
- fn [`field_byte`](#field_byte)
- fn [`value_byte`](#value_byte)
- fn [`canonical_key`](#canonical_key)
- fn [`canon`](#canon)
- fn [`line_key`](#line_key)
- fn [`trim`](#trim)
- fn [`ascii_space`](#ascii_space)
- fn [`trim_bytes`](#trim_bytes)
- fn [`header`](#header)
- fn [`reader`](#reader)
- fn [`bad_line`](#bad_line)
- fn [`grouped`](#grouped)
- fn [`code_line`](#code_line)
- fn [`dot_encode`](#dot_encode)

## Types

### TextErr {#TextErr}

```xo
pub enum TextErr {
  Protocol(msg: Str)
  Code(code: Int, msg: Str)
  Eof
  UnexpectedEof
}
```

A protocol error: Go's ProtocolError (its text), Error (a reply's code
and message), io.EOF (the input ended where a line was expected) or
io.ErrUnexpectedEOF (it ended inside a dot-encoded block).

[Source: `std/textproto.xo:13`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L13)

#### TextErr.display {#TextErr.display}

```xo
pub fn (e: TextErr) display() -> Str
```

Go's text: the protocol error's own, `NNN "message"` for a reply's
code, `EOF` and `unexpected EOF`.

[Source: `std/textproto.xo:22`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L22)

### Header {#Header}

```xo
pub struct Header {
  keys: List[Str] = []
  vals: List[List[Str]] = []
}
```

A MIME header (Go's MIMEHeader): every value of every key, the keys
canonical, in the order their fields came. A value.

[Source: `std/textproto.xo:168`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L168)

#### Header.index {#Header.index}

```xo
fn (h: Header) index(key: Str) -> Int
```

[Source: `std/textproto.xo:176`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L176)

#### Header.get {#Header.get}

```xo
pub fn (h: Header) get(key: Str) -> Str?
```

The first value of key (canonicalized), None when it has none (Go's
Get, which gives "").

[Source: `std/textproto.xo:190`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L190)

#### Header.values {#Header.values}

```xo
pub fn (h: Header) values(key: Str) -> List[Str]
```

Every value of key (canonicalized) in order, [] for none (Values).

[Source: `std/textproto.xo:199`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L199)

#### Header.keys {#Header.keys}

```xo
pub fn (h: Header) keys() -> List[Str]
```

The canonical keys, in the order each first came.

[Source: `std/textproto.xo:208`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L208)

#### Header.len {#Header.len}

```xo
pub fn (h: Header) len() -> Int
```

The number of keys.

[Source: `std/textproto.xo:211`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L211)

#### Header.add {#Header.add}

```xo
pub fn (h: Header) add(key: Str, value: Str) -> Header
```

h with value added to key's values (Add).

[Source: `std/textproto.xo:214`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L214)

#### Header.set {#Header.set}

```xo
pub fn (h: Header) set(key: Str, value: Str) -> Header
```

h with key's values replaced by value (Set).

[Source: `std/textproto.xo:225`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L225)

#### Header.del {#Header.del}

```xo
pub fn (h: Header) del(key: Str) -> Header
```

h without key (Del).

[Source: `std/textproto.xo:236`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L236)

#### Header.to_map {#Header.to_map}

```xo
pub fn (h: Header) to_map() -> Map[Str, Str]
```

Each key's first value, in key order: the shape of std/http's and
std/multipart's `headers` maps.

[Source: `std/textproto.xo:250`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L250)

### Reader {#Reader}

```xo
pub struct Reader {
  b: Bytes
  at: Int = 0
  eof_header: Bool = false
}
```

A reader of a line protocol's text held in memory (Go's Reader over a
bufio.Reader that has it all): lines end at `\n` or `\r\n`, and the
last line may have no end. `eof_header` is whether the last
read_header ended at the end of the input instead of a blank line.

[Source: `std/textproto.xo:268`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L268)

#### Reader.rest {#Reader.rest}

```xo
pub fn (r: Reader) rest() -> Bytes
```

The bytes not read yet.

[Source: `std/textproto.xo:278`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L278)

#### Reader.header_truncated {#Reader.header_truncated}

```xo
pub fn (r: Reader) header_truncated() -> Bool
```

Whether the last read_header ended at the end of the input, not at a
blank line: Go's ReadMIMEHeader returns that header with io.EOF, which
net/mail accepts and a multipart part does not.

[Source: `std/textproto.xo:283`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L283)

#### Reader.line_bytes {#Reader.line_bytes}

```xo
fn (var r: Reader) line_bytes() -> Bytes?
```

The next line's bytes without its `\n` or `\r\n` (bufio's ReadLine),
None at the end of the input.

[Source: `std/textproto.xo:287`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L287)

#### Reader.read_line {#Reader.read_line}

```xo
pub fn (var r: Reader) read_line() -> Str ! TextErr
```

The next line (ReadLine), Err(Eof) at the end of the input.

[Source: `std/textproto.xo:310`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L310)

#### Reader.skip_space {#Reader.skip_space}

```xo
fn (var r: Reader) skip_space() -> Int
```

Spaces and tabs at the reader's position skipped, how many.

[Source: `std/textproto.xo:318`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L318)

#### Reader.continued {#Reader.continued}

```xo
fn (var r: Reader) continued(check: Bool) -> Bytes ! TextErr
```

A line and the lines after it that start with a space or a tab, each
trimmed and joined by one space (readContinuedLineSlice); an empty
line is returned as it is, unchecked; check tests the first line.

[Source: `std/textproto.xo:330`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L330)

#### Reader.read_continued_line {#Reader.read_continued_line}

```xo
pub fn (var r: Reader) read_continued_line() -> Str ! TextErr
```

A line and its continuation lines joined (ReadContinuedLine): leading
and trailing spaces and tabs of each removed, one space between them.

[Source: `std/textproto.xo:363`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L363)

#### Reader.read_header {#Reader.read_header}

```xo
pub fn (var r: Reader) read_header() -> Header ! TextErr
```

A MIME header block up to and including its blank line
(ReadMIMEHeader): continued lines joined, keys canonical, values with
leading spaces and tabs removed. A first line that starts with a space
or a tab, a line without a colon, a bad key and a control byte in a
value are Protocol errors with Go's text. The end of the input after
at least one field ends the block (header_truncated is then true);
with none it is Eof.

[Source: `std/textproto.xo:374`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L374)

#### Reader.read_code_line {#Reader.read_code_line}

```xo
pub fn (var r: Reader) read_code_line(expect: Int) -> (Int, Str) ! TextErr
```

One reply line (ReadCodeLine): its code and message; a line that
says more lines follow is a Protocol error.

[Source: `std/textproto.xo:506`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L506)

#### Reader.read_response {#Reader.read_response}

```xo
pub fn (var r: Reader) read_response(expect: Int) -> (Int, Str) ! TextErr
```

A reply of one or more lines (ReadResponse): `NNN-` lines then a
`NNN ` line of the same code, the messages joined by `\n`. A line in
between that is not of that code is kept whole in the message. The
first line's error is returned after the whole reply is read; for a
reply of several lines it becomes Code with the whole message.

[Source: `std/textproto.xo:523`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L523)

#### Reader.read_dot_bytes {#Reader.read_dot_bytes}

```xo
pub fn (var r: Reader) read_dot_bytes() -> Bytes ! TextErr
```

A dot-encoded block up to its `.` line (DotReader read whole, Go's
ReadDotBytes): a leading `.` of a line removed, `\r\n` read as `\n`;
the end of the input first is UnexpectedEof.

[Source: `std/textproto.xo:554`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L554)

#### Reader.read_dot_lines {#Reader.read_dot_lines}

```xo
pub fn (var r: Reader) read_dot_lines() -> List[Str] ! TextErr
```

The lines of a dot-encoded block up to its `.` line (ReadDotLines),
a leading `.` of each removed; the end of the input first is
UnexpectedEof.

[Source: `std/textproto.xo:620`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L620)

### CodeLine {#CodeLine}

```xo
struct CodeLine {
  code: Int
  more: Bool
  msg: Str
  raw: Bytes = b""
  err: TextErr?
}
```

A reply line `NNN message` or `NNN-message` (Go's parseCodeLine,
all its results): the code, whether more lines follow, the message,
and the error: a Protocol error for a short line or a code that is not
three digits of at least 100 (the code is then 0 or what parsed), Code
when the code does not match expect (1 to 9 its first digit, 10 to 99
its first two, 100 to 999 all of it; 0 or less any).
The errors quote the line's own bytes, as Go's %q of its string (an
invalid byte \xHH; they quoted its lossy text, U+FFFD).

[Source: `std/textproto.xo:479`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L479)

## Functions

### pad3 {#pad3}

```xo
fn pad3(n: Int) -> Str
```

[Source: `std/textproto.xo:31`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L31)

### field_byte {#field_byte}

```xo
fn field_byte(c: UInt8) -> Bool
```

Whether c may be in a header field name (RFC 7230 token: Go's
validHeaderFieldByte).

[Source: `std/textproto.xo:45`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L45)

### value_byte {#value_byte}

```xo
fn value_byte(c: UInt8) -> Bool
```

Whether c may be in a header value (Go's validHeaderValueByte: no
control byte but a tab; bytes past ASCII are allowed).

[Source: `std/textproto.xo:58`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L58)

### canonical_key {#canonical_key}

```xo
pub fn canonical_key(s: Str) -> Str
```

The canonical form of a header key (Go's CanonicalMIMEHeaderKey): the
first letter and each letter after a hyphen upper case, the rest lower
case (`accept-encoding` is `Accept-Encoding`). A key with a byte that
cannot be in a field name (a space) is returned unchanged.

[Source: `std/textproto.xo:64`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L64)

### canon {#canon}

```xo
fn canon(s: Str, b: Bytes, from: Int) -> Str
```

s with each word capitalized, from its first change at `from` (the
bytes before it are field bytes in canonical case); s unchanged when a
later byte cannot be in a field name.

[Source: `std/textproto.xo:89`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L89)

### line_key {#line_key}

```xo
fn line_key(k: Bytes) -> Str?
```

The key of a header line (Go's canonicalMIMEHeaderKey): None when it
is empty or has a byte that cannot be in a field name; a key with a
space is kept as it is.

[Source: `std/textproto.xo:115`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L115)

### trim {#trim}

```xo
pub fn trim(s: Str) -> Str
```

s without leading and trailing ASCII space: spaces, tabs, CR and LF
(Go's TrimString).

[Source: `std/textproto.xo:136`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L136)

### ascii_space {#ascii_space}

```xo
fn ascii_space(c: UInt8) -> Bool
```

Go's textproto isASCIISpace.

[Source: `std/textproto.xo:150`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L150)

### trim_bytes {#trim_bytes}

```xo
fn trim_bytes(b: Bytes) -> Bytes
```

[Source: `std/textproto.xo:152`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L152)

### header {#header}

```xo
pub fn header() -> Header
```

An empty header.

[Source: `std/textproto.xo:174`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L174)

### reader {#reader}

```xo
pub fn reader(b: Bytes) -> Reader
```

A reader of b.

[Source: `std/textproto.xo:275`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L275)

### bad_line {#bad_line}

```xo
fn bad_line(kv: Bytes) -> TextErr
```

[Source: `std/textproto.xo:439`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L439)

### grouped {#grouped}

```xo
fn grouped(keys: List[Str], fk: List[Int], fv: List[Str]) -> Header
```

The Header of keys whose field j has key fk[j] and value fv[j]: each
key's values in the order they came (a counting sort by key).

[Source: `std/textproto.xo:443`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L443)

### code_line {#code_line}

```xo
fn code_line(b: Bytes, expect: Int) -> CodeLine
```

[Source: `std/textproto.xo:487`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L487)

### dot_encode {#dot_encode}

```xo
pub fn dot_encode(b: Bytes) -> Bytes
```

b dot-encoded with its end line (Go's DotWriter given b, then
closed): `\n` written as `\r\n`, a `.` at a line's start doubled, and
`\r\n.\r\n` at the end (`.\r\n` alone after a line's end).

[Source: `std/textproto.xo:645`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L645)
