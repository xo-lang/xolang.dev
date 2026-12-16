---
title: "std/textproto"
linkTitle: "textproto"
description: "The text of line protocols and MIME headers: canonical header keys, a header of every value in field order, and a reader of lines, continued lines, header blocks, numbered reply lines and dot-encoded blocks over bytes held in memory."
toc: true
module: "std/textproto"
source: "https://github.com/xo-lang/xo/blob/main/std/textproto.xo"
generated: "scripts/sync-content.py from `xo doc std/textproto`; edit the doc comments in the Xo repo, not this file"
---
15 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`TextErr`](#TextErr)
  - method [`TextErr.display`](#TextErr.display)
- type [`Header`](#Header)
  - method [`Header.get`](#Header.get)
  - method [`Header.values`](#Header.values)
  - method [`Header.keys`](#Header.keys)
  - method [`Header.entries`](#Header.entries)
  - method [`Header.len`](#Header.len)
  - method [`Header.add`](#Header.add)
  - method [`Header.set`](#Header.set)
  - method [`Header.del`](#Header.del)
  - method [`Header.to_map`](#Header.to_map)
- type [`Reader`](#Reader)
  - method [`Reader.rest`](#Reader.rest)
  - method [`Reader.header_truncated`](#Reader.header_truncated)
  - method [`Reader.read_line`](#Reader.read_line)
  - method [`Reader.read_continued_line`](#Reader.read_continued_line)
  - method [`Reader.read_header`](#Reader.read_header)
  - method [`Reader.read_code_line`](#Reader.read_code_line)
  - method [`Reader.read_response`](#Reader.read_response)
  - method [`Reader.read_dot_bytes`](#Reader.read_dot_bytes)
  - method [`Reader.read_dot_lines`](#Reader.read_dot_lines)
- fn [`canonical_key`](#canonical_key)
- fn [`trim`](#trim)
- fn [`header`](#header)
- fn [`reader`](#reader)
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
pub struct Header {}
```

A MIME header (Go's MIMEHeader): every value of every key, the keys
canonical, in the order their fields came. A value.

[Source: `std/textproto.xo:168`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L168)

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

#### Header.entries {#Header.entries}

```xo
pub fn (h: Header) entries() -> List[(Str, List[Str])]
```

Every key with its values, in the order the keys came: one pass for a
caller that walks the header, where keys() then values(key) per key
canonicalizes and scans the keys again (Go ranges its map).

[Source: `std/textproto.xo:213`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L213)

#### Header.len {#Header.len}

```xo
pub fn (h: Header) len() -> Int
```

The number of keys.

[Source: `std/textproto.xo:222`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L222)

#### Header.add {#Header.add}

```xo
pub fn (h: Header) add(key: Str, value: Str) -> Header
```

h with value added to key's values (Add).

[Source: `std/textproto.xo:225`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L225)

#### Header.set {#Header.set}

```xo
pub fn (h: Header) set(key: Str, value: Str) -> Header
```

h with key's values replaced by value (Set).

[Source: `std/textproto.xo:236`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L236)

#### Header.del {#Header.del}

```xo
pub fn (h: Header) del(key: Str) -> Header
```

h without key (Del).

[Source: `std/textproto.xo:247`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L247)

#### Header.to_map {#Header.to_map}

```xo
pub fn (h: Header) to_map() -> Map[Str, Str]
```

Each key's first value, in key order: the shape of std/http's and
std/multipart's `headers` maps.

[Source: `std/textproto.xo:261`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L261)

### Reader {#Reader}

```xo
pub struct Reader {}
```

A reader of a line protocol's text held in memory (Go's Reader over a
bufio.Reader that has it all): lines end at `\n` or `\r\n`, and the
last line may have no end. `eof_header` is whether the last
read_header ended at the end of the input instead of a blank line.

[Source: `std/textproto.xo:279`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L279)

#### Reader.rest {#Reader.rest}

```xo
pub fn (r: Reader) rest() -> Bytes
```

The bytes not read yet.

[Source: `std/textproto.xo:289`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L289)

#### Reader.header_truncated {#Reader.header_truncated}

```xo
pub fn (r: Reader) header_truncated() -> Bool
```

Whether the last read_header ended at the end of the input, not at a
blank line: Go's ReadMIMEHeader returns that header with io.EOF, which
net/mail accepts and a multipart part does not.

[Source: `std/textproto.xo:294`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L294)

#### Reader.read_line {#Reader.read_line}

```xo
pub fn (var r: Reader) read_line() -> Str ! TextErr
```

The next line (ReadLine), Err(Eof) at the end of the input.

[Source: `std/textproto.xo:321`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L321)

#### Reader.read_continued_line {#Reader.read_continued_line}

```xo
pub fn (var r: Reader) read_continued_line() -> Str ! TextErr
```

A line and its continuation lines joined (ReadContinuedLine): leading
and trailing spaces and tabs of each removed, one space between them.

[Source: `std/textproto.xo:374`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L374)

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

[Source: `std/textproto.xo:385`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L385)

#### Reader.read_code_line {#Reader.read_code_line}

```xo
pub fn (var r: Reader) read_code_line(expect: Int) -> (Int, Str) ! TextErr
```

One reply line (ReadCodeLine): its code and message; a line that
says more lines follow is a Protocol error.

[Source: `std/textproto.xo:517`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L517)

#### Reader.read_response {#Reader.read_response}

```xo
pub fn (var r: Reader) read_response(expect: Int) -> (Int, Str) ! TextErr
```

A reply of one or more lines (ReadResponse): `NNN-` lines then a
`NNN ` line of the same code, the messages joined by `\n`. A line in
between that is not of that code is kept whole in the message. The
first line's error is returned after the whole reply is read; for a
reply of several lines it becomes Code with the whole message.

[Source: `std/textproto.xo:534`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L534)

#### Reader.read_dot_bytes {#Reader.read_dot_bytes}

```xo
pub fn (var r: Reader) read_dot_bytes() -> Bytes ! TextErr
```

A dot-encoded block up to its `.` line (DotReader read whole, Go's
ReadDotBytes): a leading `.` of a line removed, `\r\n` read as `\n`;
the end of the input first is UnexpectedEof.

[Source: `std/textproto.xo:565`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L565)

#### Reader.read_dot_lines {#Reader.read_dot_lines}

```xo
pub fn (var r: Reader) read_dot_lines() -> List[Str] ! TextErr
```

The lines of a dot-encoded block up to its `.` line (ReadDotLines),
a leading `.` of each removed; the end of the input first is
UnexpectedEof.

[Source: `std/textproto.xo:631`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L631)

## Functions

### canonical_key {#canonical_key}

```xo
pub fn canonical_key(s: Str) -> Str
```

The canonical form of a header key (Go's CanonicalMIMEHeaderKey): the
first letter and each letter after a hyphen upper case, the rest lower
case (`accept-encoding` is `Accept-Encoding`). A key with a byte that
cannot be in a field name (a space) is returned unchanged.

[Source: `std/textproto.xo:64`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L64)

### trim {#trim}

```xo
pub fn trim(s: Str) -> Str
```

s without leading and trailing ASCII space: spaces, tabs, CR and LF
(Go's TrimString).

[Source: `std/textproto.xo:136`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L136)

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

[Source: `std/textproto.xo:286`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L286)

### dot_encode {#dot_encode}

```xo
pub fn dot_encode(b: Bytes) -> Bytes
```

b dot-encoded with its end line (Go's DotWriter given b, then
closed): `\n` written as `\r\n`, a `.` at a line's start doubled, and
`\r\n.\r\n` at the end (`.\r\n` alone after a line's end).

[Source: `std/textproto.xo:656`](https://github.com/xo-lang/xo/blob/main/std/textproto.xo#L656)
