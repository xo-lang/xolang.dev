---
title: "std/bufio"
linkTitle: "bufio"
description: "A buffered reader over any `Stream` (a Conn, a ServerConn, a TLS connection), after Go's bufio.Reader: the line, delimiter, exact-count and peek reads every line protocol needs, without the quadratic copy a hand written buffer over `read(max)` makes."
toc: true
module: "std/bufio"
source: "https://github.com/xo-lang/xo/blob/main/std/bufio.xo"
generated: "scripts/sync-content.py from `xo doc std/bufio`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`BufErr`](#BufErr)
  - method [`BufErr.display`](#BufErr.display)
- type [`Reader`](#Reader)
  - method [`Reader.read`](#Reader.read)
  - method [`Reader.read_until`](#Reader.read_until)
  - method [`Reader.read_line`](#Reader.read_line)
  - method [`Reader.read_exact`](#Reader.read_exact)
  - method [`Reader.peek`](#Reader.peek)
  - method [`Reader.buffered`](#Reader.buffered)
  - method [`Reader.next_chunk`](#Reader.next_chunk)
  - method [`Reader.fill_to`](#Reader.fill_to)
- fn [`reader`](#reader)
- fn [`one`](#one)
- fn [`lossy`](#lossy)

## Types

### BufErr {#BufErr}

```xo
pub open enum BufErr {
  Net(err: NetErr)
  TooLong
  UnexpectedEof
}
```

Why a read failed: the stream's own error (a timeout, a cancellation,
a reset), a record longer than the limit given (a caller closes the
connection), or the stream ending before `read_exact`
had its bytes. Displays as the stream's error text, `bufio: record too
long` and `bufio: unexpected EOF`.

[Source: `std/bufio.xo:20`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L20)

#### BufErr.display {#BufErr.display}

```xo
pub fn (e: BufErr) display() -> Str
```

[Source: `std/bufio.xo:26`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L26)

### Reader {#Reader}

```xo
pub struct Reader {
  s: Stream
  cur: Bytes
  pos: Int
  size: Int
  eof: Bool
}
```

A reader over a stream (move only: its buffer belongs to it, and bytes
it read are not given back to the stream).

[Source: `std/bufio.xo:36`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L36)

#### Reader.read {#Reader.read}

```xo
pub fn (var r: Reader) read(max: Int) -> Bytes? ! NetErr uses net
```

Up to max bytes: what is buffered, else one read of the stream; None at
the end of the stream (Go's Read).

[Source: `std/bufio.xo:53`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L53)

#### Reader.read_until {#Reader.read_until}

```xo
pub fn (var r: Reader) read_until(delim: UInt8, limit: Int = 1048576) -> Bytes? ! BufErr uses net
```

The bytes up to and including the next `delim` (Go's ReadBytes). None
at the end of the stream with nothing left; at its end with bytes left
and no delimiter, those bytes are the last record. `TooLong` when
`limit` bytes come without a delimiter, so a peer cannot grow it
without bound; the chunks of the record already gathered are dropped
and the current chunk stays buffered, so a caller closes the connection.

[Source: `std/bufio.xo:75`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L75)

#### Reader.read_line {#Reader.read_line}

```xo
pub fn (var r: Reader) read_line(limit: Int = 1048576) -> Str? ! BufErr uses net
```

The next line without its "\n" or "\r\n" (Go's ReadString('\n') with the
line ending trimmed), invalid UTF-8 replaced by U+FFFD; a last line
without an ending is a line, a "\r" at its end kept (bufio.Scanner's
ScanLines and Str.lines drop it). None at the end with nothing left.

[Source: `std/bufio.xo:123`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L123)

#### Reader.read_exact {#Reader.read_exact}

```xo
pub fn (var r: Reader) read_exact(n: Int) -> Bytes ! BufErr uses net
```

Exactly n bytes (Go's io.ReadFull); `UnexpectedEof` when the stream ends
first (what was read is lost); n 0 is empty.

[Source: `std/bufio.xo:140`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L140)

#### Reader.peek {#Reader.peek}

```xo
pub fn (var r: Reader) peek(n: Int) -> Bytes ! BufErr uses net
```

The next n bytes without consuming them (Go's Peek), fewer only when the
stream ends first. Reads from the stream to fill.

[Source: `std/bufio.xo:171`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L171)

#### Reader.buffered {#Reader.buffered}

```xo
pub fn (r: Reader) buffered() -> Int
```

The bytes buffered and not yet read (Go's Buffered).

[Source: `std/bufio.xo:185`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L185)

#### Reader.next_chunk {#Reader.next_chunk}

```xo
fn (var r: Reader) next_chunk() -> Bool ! NetErr uses net
```

The next chunk of the stream as cur (the unread part of the old one
dropped: callers use this only once cur is used up); false at the end.

[Source: `std/bufio.xo:189`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L189)

#### Reader.fill_to {#Reader.fill_to}

```xo
fn (var r: Reader) fill_to(want: Int) -> () ! NetErr uses net
```

Makes at least want unread bytes available in cur (fewer at the end of
the stream), by joining chunks.

[Source: `std/bufio.xo:230`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L230)

## Functions

### reader {#reader}

```xo
pub fn reader(s: Stream, size: Int = 4096) -> Reader
```

A reader over s that reads `size` bytes at a time (Go's NewReaderSize;
4096 is Go's default, and at least 16 is used).

[Source: `std/bufio.xo:47`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L47)

### one {#one}

```xo
fn one(delim: UInt8) -> Bytes
```

[Source: `std/bufio.xo:205`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L205)

### lossy {#lossy}

```xo
fn lossy(b: Bytes) -> Str
```

b as text, each invalid UTF-8 byte U+FFFD.

[Source: `std/bufio.xo:212`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L212)
