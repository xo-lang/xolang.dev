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

- const [`MAX_EMPTY_READS`](#MAX_EMPTY_READS)
- const [`ERR_NO_PROGRESS`](#ERR_NO_PROGRESS)
- type [`BufErr`](#BufErr)
  - method [`BufErr.display`](#BufErr.display)
- type [`Reader`](#Reader)
  - method [`Reader.read`](#Reader.read)
  - method [`Reader.read_until`](#Reader.read_until)
  - method [`Reader.read_until_in`](#Reader.read_until_in)
  - method [`Reader.read_line`](#Reader.read_line)
  - method [`Reader.read_exact`](#Reader.read_exact)
  - method [`Reader.read_exact_in`](#Reader.read_exact_in)
  - method [`Reader.peek`](#Reader.peek)
  - method [`Reader.buffered`](#Reader.buffered)
  - method [`Reader.size`](#Reader.size)
  - method [`Reader.read_byte`](#Reader.read_byte)
  - method [`Reader.unread_byte`](#Reader.unread_byte)
  - method [`Reader.read_rune`](#Reader.read_rune)
  - method [`Reader.unread_rune`](#Reader.unread_rune)
  - method [`Reader.discard`](#Reader.discard)
  - method [`Reader.write_to`](#Reader.write_to)
  - method [`Reader.reset`](#Reader.reset)
  - method [`Reader.next_chunk`](#Reader.next_chunk)
  - method [`Reader.fill_to`](#Reader.fill_to)
- type [`SplitEnd`](#SplitEnd)
- type [`SplitFn`](#SplitFn)
- type [`Split`](#Split)
- type [`Scanner`](#Scanner)
  - method [`Scanner.split`](#Scanner.split)
  - method [`Scanner.max_token`](#Scanner.max_token)
  - method [`Scanner.scan`](#Scanner.scan)
  - method [`Scanner.bytes`](#Scanner.bytes)
  - method [`Scanner.text`](#Scanner.text)
  - method [`Scanner.err`](#Scanner.err)
- type [`Writer`](#Writer)
  - method [`Writer.size`](#Writer.size)
  - method [`Writer.buffered`](#Writer.buffered)
  - method [`Writer.available`](#Writer.available)
  - method [`Writer.flush`](#Writer.flush)
  - method [`Writer.write`](#Writer.write)
  - method [`Writer.write_byte`](#Writer.write_byte)
  - method [`Writer.write_rune`](#Writer.write_rune)
  - method [`Writer.write_str`](#Writer.write_str)
  - method [`Writer.read_from`](#Writer.read_from)
  - method [`Writer.reset`](#Writer.reset)
- fn [`reader`](#reader)
- fn [`one`](#one)
- fn [`lossy`](#lossy)
- fn [`scanner`](#scanner)
- fn [`split_at`](#split_at)
- fn [`split_bytes`](#split_bytes)
- fn [`split_runes`](#split_runes)
- fn [`utf8_full`](#utf8_full)
- fn [`split_lines`](#split_lines)
- fn [`split_words`](#split_words)
- fn [`drop_cr`](#drop_cr)
- fn [`writer`](#writer)

## Constants

### MAX_EMPTY_READS {#MAX_EMPTY_READS}

```xo
const MAX_EMPTY_READS = 100
```

Go's bufio maxConsecutiveEmptyReads and io.ErrNoProgress.

[Source: `std/bufio.xo:378`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L378)

### ERR_NO_PROGRESS {#ERR_NO_PROGRESS}

```xo
const ERR_NO_PROGRESS = "multiple Read calls return no data or error"
```

[Source: `std/bufio.xo:379`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L379)

## Types

### BufErr {#BufErr}

```xo
pub open enum BufErr {
  Net(err: NetErr)
  TooLong
  UnexpectedEof
  InvalidUnreadByte
  InvalidUnreadRune
  NegativeCount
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

[Source: `std/bufio.xo:32`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L32)

### Reader {#Reader}

```xo
pub struct Reader {
  s: Stream
  cur: Bytes
  pos: Int
  size: Int
  eof: Bool
  unread_ok: Bool = false
  last_rune: Int = -1
}
```

A reader over a stream (move only: its buffer belongs to it, and bytes
it read are not given back to the stream).

[Source: `std/bufio.xo:45`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L45)

#### Reader.read {#Reader.read}

```xo
pub fn (var r: Reader) read(max: Int) -> Bytes? ! NetErr uses net
```

Up to max bytes: what is buffered, else one read of the stream; None at
the end of the stream (Go's Read).

[Source: `std/bufio.xo:68`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L68)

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

[Source: `std/bufio.xo:92`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L92)

#### Reader.read_until_in {#Reader.read_until_in}

```xo
fn (var r: Reader) read_until_in(delim: UInt8, limit: Int) -> Bytes? ! BufErr uses net
```

[Source: `std/bufio.xo:100`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L100)

#### Reader.read_line {#Reader.read_line}

```xo
pub fn (var r: Reader) read_line(limit: Int = 1048576) -> Str? ! BufErr uses net
```

The next line without its "\n" or "\r\n" (Go's ReadString('\n') with the
line ending trimmed), invalid UTF-8 replaced by U+FFFD; a last line
without an ending is a line, a "\r" at its end kept (bufio.Scanner's
ScanLines and Str.lines drop it). None at the end with nothing left.

[Source: `std/bufio.xo:148`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L148)

#### Reader.read_exact {#Reader.read_exact}

```xo
pub fn (var r: Reader) read_exact(n: Int) -> Bytes ! BufErr uses net
```

Exactly n bytes (Go's io.ReadFull); `UnexpectedEof` when the stream ends
first (what was read is lost); n 0 is empty.

[Source: `std/bufio.xo:165`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L165)

#### Reader.read_exact_in {#Reader.read_exact_in}

```xo
fn (var r: Reader) read_exact_in(n: Int) -> Bytes ! BufErr uses net
```

[Source: `std/bufio.xo:176`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L176)

#### Reader.peek {#Reader.peek}

```xo
pub fn (var r: Reader) peek(n: Int) -> Bytes ! BufErr uses net
```

The next n bytes without consuming them (Go's Peek), fewer only when the
stream ends first. Reads from the stream to fill.

[Source: `std/bufio.xo:204`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L204)

#### Reader.buffered {#Reader.buffered}

```xo
pub fn (r: Reader) buffered() -> Int
```

The bytes buffered and not yet read (Go's Buffered).

[Source: `std/bufio.xo:220`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L220)

#### Reader.size {#Reader.size}

```xo
pub fn (r: Reader) size() -> Int
```

The size of a read from the stream (Go's Size).

[Source: `std/bufio.xo:223`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L223)

#### Reader.read_byte {#Reader.read_byte}

```xo
pub fn (var r: Reader) read_byte() -> UInt8? ! NetErr uses net
```

The next byte; None at the end of the stream (Go's ReadByte).

[Source: `std/bufio.xo:226`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L226)

#### Reader.unread_byte {#Reader.unread_byte}

```xo
pub fn (var r: Reader) unread_byte() -> () ! BufErr
```

Steps back over the last byte read, so the next read returns it again
(Go's UnreadByte); `InvalidUnreadByte` unless the last call was a read
(peek, discard, write_to and the unreads are not).

[Source: `std/bufio.xo:243`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L243)

#### Reader.read_rune {#Reader.read_rune}

```xo
pub fn (var r: Reader) read_rune() -> (Rune, Int)? ! NetErr uses net
```

The next UTF-8 rune and its size in bytes; an invalid encoding is
(U+FFFD, 1); None at the end of the stream (Go's ReadRune).

[Source: `std/bufio.xo:255`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L255)

#### Reader.unread_rune {#Reader.unread_rune}

```xo
pub fn (var r: Reader) unread_rune() -> () ! BufErr
```

Steps back over the rune read_rune just read (Go's UnreadRune);
`InvalidUnreadRune` when the last call was not read_rune.

[Source: `std/bufio.xo:275`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L275)

#### Reader.discard {#Reader.discard}

```xo
pub fn (var r: Reader) discard(n: Int) -> Int ! BufErr uses net
```

Skips the next n bytes; the number skipped, fewer only when the stream
ends first (Go's Discard, whose io.EOF is the short count here);
`NegativeCount` for n below 0.

[Source: `std/bufio.xo:288`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L288)

#### Reader.write_to {#Reader.write_to}

```xo
pub fn (var r: Reader) write_to(dst: Stream) -> Int ! CopyErr[NetErr, NetErr] uses net
```

Writes what is buffered and then the rest of the stream to dst; the
bytes written (Go's WriteTo).

[Source: `std/bufio.xo:315`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L315)

#### Reader.reset {#Reader.reset}

```xo
pub fn (var r: Reader) reset(s: Stream)
```

Drops what is buffered and reads s from now on, keeping the size (Go's
Reset).

[Source: `std/bufio.xo:342`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L342)

#### Reader.next_chunk {#Reader.next_chunk}

```xo
fn (var r: Reader) next_chunk() -> Bool ! NetErr uses net
```

The next chunk of the stream as cur (the unread part of the old one
dropped: callers use this only once cur is used up); false at the end.
A stream answering empty bytes 100 times in a row fails with Go's
io.ErrNoProgress text (bufio's maxConsecutiveEmptyReads) instead of
spinning.

[Source: `std/bufio.xo:356`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L356)

#### Reader.fill_to {#Reader.fill_to}

```xo
fn (var r: Reader) fill_to(want: Int) -> () ! NetErr uses net
```

Makes at least want unread bytes available in cur (fewer at the end of
the stream), by joining chunks.

[Source: `std/bufio.xo:406`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L406)

### SplitEnd {#SplitEnd}

```xo
pub enum SplitEnd {
  More
  Final
}
```

Whether a split's token ends the scan (Go's ErrFinalToken); More keeps
scanning.

[Source: `std/bufio.xo:422`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L422)

### SplitFn {#SplitFn}

```xo
pub type SplitFn = fn(Bytes, Bool) -> (Int, Bytes?, SplitEnd)
```

A token splitter (Go's SplitFunc, without its error return): the bytes
not yet consumed, whether the stream has ended, and (advance, token,
end): the first advance bytes are consumed, token is the next token
(Some(b"") is an empty token), and Final marks it the last one.

[Source: `std/bufio.xo:431`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L431)

### Split {#Split}

```xo
pub enum Split {
  Lines
  Words
  Runes
  Bytes
  Custom(f: SplitFn)
}
```

The splitters of Go's bufio, and a caller's SplitFn.

[Source: `std/bufio.xo:434`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L434)

### Scanner {#Scanner}

```xo
pub struct Scanner {
  r: Reader
  spl: Split
  max: Int
  buf: Bytes
  tok: Bytes
  eof: Bool
  err: BufErr?
  done: Bool
}
```

A token reader over a stream (xw decision #762; Go's bufio.Scanner): tokens
of the split at most max_token (1 MiB, read_line's limit) bytes each,
TooLong past it, moved out of the buffer once. A Scanner reads its
stream as it scans, so its `Stream` cannot be used for anything else
meanwhile.
@move_only

[Source: `std/bufio.xo:452`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L452)

#### Scanner.split {#Scanner.split}

```xo
pub fn (var s: Scanner) split(split: Split) -> ()
```

The splitter of s.

[Source: `std/bufio.xo:469`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L469)

#### Scanner.max_token {#Scanner.max_token}

```xo
pub fn (var s: Scanner) max_token(n: Int) -> ()
```

The longest token s takes; Go's MaxTokenSize.

[Source: `std/bufio.xo:474`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L474)

#### Scanner.scan {#Scanner.scan}

```xo
pub fn (var s: Scanner) scan() -> Bool ! BufErr uses net
```

Advances to the next token: true when bytes() and text() hold one, false
at the end of the stream; `TooLong` when a token grows past max_token
(later calls answer false).

[Source: `std/bufio.xo:481`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L481)

#### Scanner.bytes {#Scanner.bytes}

```xo
pub fn (s: Scanner) bytes() -> Bytes
```

The current token's bytes (empty before the first scan).

[Source: `std/bufio.xo:542`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L542)

#### Scanner.text {#Scanner.text}

```xo
pub fn (s: Scanner) text() -> Str
```

The current token as text, invalid UTF-8 replaced by U+FFFD.

[Source: `std/bufio.xo:547`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L547)

#### Scanner.err {#Scanner.err}

```xo
pub fn (s: Scanner) err() -> BufErr?
```

The error that ended the scan (TooLong, or the stream's): None when it
ended cleanly.

[Source: `std/bufio.xo:553`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L553)

### Writer {#Writer}

```xo
pub struct Writer {
  s: Stream
  buf: BytesBuilder
  size: Int
  err: NetErr? = None
}
```

A buffered writer over a stream, after Go's bufio.Writer: small writes
gather in a buffer of `size` bytes and reach the stream in one write
when it fills or on flush (move only). Once a write to the stream
fails, every later write and flush returns that error (Go keeps it
too); reset clears it. Call flush before the stream is closed.

[Source: `std/bufio.xo:699`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L699)

#### Writer.size {#Writer.size}

```xo
pub fn (w: Writer) size() -> Int
```

The buffer's size (Go's Size).

[Source: `std/bufio.xo:714`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L714)

#### Writer.buffered {#Writer.buffered}

```xo
pub fn (w: Writer) buffered() -> Int
```

The bytes written to the buffer and not yet to the stream (Go's
Buffered).

[Source: `std/bufio.xo:718`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L718)

#### Writer.available {#Writer.available}

```xo
pub fn (w: Writer) available() -> Int
```

The room left in the buffer (Go's Available).

[Source: `std/bufio.xo:721`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L721)

#### Writer.flush {#Writer.flush}

```xo
pub fn (var w: Writer) flush() -> () ! NetErr uses net
```

Writes the buffer to the stream (Go's Flush).

[Source: `std/bufio.xo:724`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L724)

#### Writer.write {#Writer.write}

```xo
pub fn (var w: Writer) write(data: Bytes) -> () ! NetErr uses net
```

Writes data (Go's Write): into the buffer, flushing it as it fills; a
piece at least as large as the buffer goes to the stream directly when
the buffer is empty, as Go's.

[Source: `std/bufio.xo:751`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L751)

#### Writer.write_byte {#Writer.write_byte}

```xo
pub fn (var w: Writer) write_byte(c: UInt8) -> () ! NetErr uses net
```

Writes one byte (Go's WriteByte).

[Source: `std/bufio.xo:782`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L782)

#### Writer.write_rune {#Writer.write_rune}

```xo
pub fn (var w: Writer) write_rune(r: Rune) -> Int ! NetErr uses net
```

Writes r's UTF-8 encoding (Go's WriteRune); the bytes written. A rune
that is not a valid scalar value is written as U+FFFD, as Go's.

[Source: `std/bufio.xo:796`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L796)

#### Writer.write_str {#Writer.write_str}

```xo
pub fn (var w: Writer) write_str(s: Str) -> () ! NetErr uses net
```

Writes s's bytes (Go's WriteString).

[Source: `std/bufio.xo:810`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L810)

#### Writer.read_from {#Writer.read_from}

```xo
pub fn (var w: Writer) read_from(src: Stream) -> Int ! CopyErr[NetErr, NetErr] uses net
```

Copies src to the writer until src ends, through the buffer (Go's
ReadFrom); the bytes copied. The buffer is not flushed at the end.
A stream answering empty bytes 100 times in a row fails with Go's
io.ErrNoProgress text (as Reader.next_chunk does) instead of spinning.

[Source: `std/bufio.xo:816`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L816)

#### Writer.reset {#Writer.reset}

```xo
pub fn (var w: Writer) reset(s: Stream)
```

Drops what is buffered and any error, and writes to s from now on,
keeping the size (Go's Reset).

[Source: `std/bufio.xo:845`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L845)

## Functions

### reader {#reader}

```xo
pub fn reader(s: Stream, size: Int = 4096) -> Reader
```

A reader over s that reads `size` bytes at a time (Go's NewReaderSize;
4096 is Go's default, and at least 16 is used).

[Source: `std/bufio.xo:62`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L62)

### one {#one}

```xo
fn one(delim: UInt8) -> Bytes
```

[Source: `std/bufio.xo:381`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L381)

### lossy {#lossy}

```xo
fn lossy(b: Bytes) -> Str
```

b as text, each invalid UTF-8 byte U+FFFD.

[Source: `std/bufio.xo:388`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L388)

### scanner {#scanner}

```xo
pub fn scanner(s: Stream) -> Scanner
```

A scanner over s, splitting lines at first (Go's NewScanner + ScanLines).

[Source: `std/bufio.xo:464`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L464)

### split_at {#split_at}

```xo
fn split_at(split: Split, data: Bytes, at_eof: Bool) -> (Int, Bytes?, SplitEnd)
```

[Source: `std/bufio.xo:557`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L557)

### split_bytes {#split_bytes}

```xo
fn split_bytes(data: Bytes, at_eof: Bool) -> (Int, Bytes?, SplitEnd)
```

[Source: `std/bufio.xo:567`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L567)

### split_runes {#split_runes}

```xo
fn split_runes(data: Bytes, at_eof: Bool) -> (Int, Bytes?, SplitEnd)
```

Go's ScanRunes: a valid rune, one U+FFFD for an encoding error (one byte
consumed), and an incomplete rune waits for the rest unless the stream
has ended.

[Source: `std/bufio.xo:577`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L577)

### utf8_full {#utf8_full}

```xo
fn utf8_full(data: Bytes) -> Bool
```

Go's utf8.FullRune: the first rune is complete, valid or (once an
impossible continuation appears) an error.

[Source: `std/bufio.xo:596`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L596)

### split_lines {#split_lines}

```xo
fn split_lines(data: Bytes, at_eof: Bool) -> (Int, Bytes?, SplitEnd)
```

Go's ScanLines: dropCR, and at the end the rest is the last line.

[Source: `std/bufio.xo:648`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L648)

### split_words {#split_words}

```xo
fn split_words(data: Bytes, at_eof: Bool) -> (Int, Bytes?, SplitEnd)
```

Go's ScanWords: Unicode spaces separate; a trailing run at the end is
the last word.

[Source: `std/bufio.xo:664`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L664)

### drop_cr {#drop_cr}

```xo
fn drop_cr(b: Bytes) -> Bytes
```

[Source: `std/bufio.xo:687`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L687)

### writer {#writer}

```xo
pub fn writer(s: Stream, size: Int = 4096) -> Writer
```

A writer over s with a buffer of size bytes (Go's NewWriterSize; 4096
is Go's default; a size under 1 is 4096).

[Source: `std/bufio.xo:708`](https://github.com/xo-lang/xo/blob/main/std/bufio.xo#L708)
