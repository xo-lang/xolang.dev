---
title: "std/compress"
linkTitle: "compress"
description: "Go's compress/gzip, compress/flate, and compress/zlib over whole buffers: the bytes Go's writers write at each level, Go's error texts, and decoders bounded by max_size."
toc: true
module: "std/compress"
source: "https://github.com/xo-lang/xo/blob/main/std/compress.xo"
generated: "scripts/sync-content.py from `xo doc std/compress`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Level`](#Level)
- type [`CompressErr`](#CompressErr)
  - method [`CompressErr.display`](#CompressErr.display)
- type [`GzipHeader`](#GzipHeader)
- type [`Format`](#Format)
- type [`Compressor`](#Compressor)
  - method [`Compressor.write`](#Compressor.write)
  - method [`Compressor.flush`](#Compressor.flush)
  - method [`Compressor.finish`](#Compressor.finish)
- type [`Decompressor`](#Decompressor)
  - method [`Decompressor.write`](#Decompressor.write)
  - method [`Decompressor.finish`](#Decompressor.finish)
- type [`LzwOrder`](#LzwOrder)
- fn [`gzip`](#gzip)
- fn [`gunzip`](#gunzip)
- fn [`gzip_with`](#gzip_with)
- fn [`gzip_header`](#gzip_header)
- fn [`deflate`](#deflate)
- fn [`inflate`](#inflate)
- fn [`zlib`](#zlib)
- fn [`unzlib`](#unzlib)
- fn [`compressor`](#compressor)
- fn [`decompressor`](#decompressor)
- fn [`lzw_encode`](#lzw_encode)
- fn [`lzw_decode`](#lzw_decode)

## Types

### Level {#Level}

```xo
enum Level {
  NoCompression
  BestSpeed
  Default
  BestCompression
  HuffmanOnly
  Of(n: Int)
}
```

A compression level: Go's -2 (HuffmanOnly) to 9 (BestCompression);
`Of(n)` for any of them, a fault outside -2 to 9.

[Source: `std/compress.xo:9`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L9)

### CompressErr {#CompressErr}

```xo
struct CompressErr {
  msg: Str
}
```

Go's error texts (`gzip: invalid header`, `flate: corrupt input before
offset 5`, `zlib: invalid checksum`, `unexpected EOF`), or
`gzip: output exceeds max_size (N bytes)` (flate, zlib likewise).

[Source: `std/compress.xo:21`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L21)

#### CompressErr.display {#CompressErr.display}

```xo
fn (e: CompressErr) display() -> Str
```

[Source: `std/compress.xo:25`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L25)

### GzipHeader {#GzipHeader}

```xo
struct GzipHeader {
  name: Str = ""
  comment: Str = ""
  extra: Bytes = b""
  mtime: Int = 0
  os: Int = 255
} derive Eq, Debug
```

The fields of a gzip member's header (Go's gzip.Header): name and
comment are Latin-1 in the stream (every rune 1 to 255), extra is the
FEXTRA field (none when empty), mtime the modification time in Unix
seconds (none when 0), os the operating system byte (255: unknown).

[Source: `std/compress.xo:37`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L37)

### Format {#Format}

```xo
enum Format {
  Gzip
  Deflate
  Zlib
}
```

The stream formats of a Compressor or Decompressor.

[Source: `std/compress.xo:74`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L74)

### Compressor {#Compressor}

```xo
struct Compressor {}
```

A streaming compressor: bytes in, compressed bytes out, no I/O of its
own; `write` returns the output ready so far (it may be empty),
`flush` everything written so far (a sync block: a reader can decode
it all), `finish` the rest and the format's trailer. The concatenation
of its outputs is what gzip, deflate, or zlib gives for all the data.
@move_only

[Source: `std/compress.xo:86`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L86)

#### Compressor.write {#Compressor.write}

```xo
fn (var c: Compressor) write(data: Bytes) -> Bytes
```

[Source: `std/compress.xo:91`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L91)

#### Compressor.flush {#Compressor.flush}

```xo
fn (var c: Compressor) flush() -> Bytes
```

[Source: `std/compress.xo:92`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L92)

#### Compressor.finish {#Compressor.finish}

```xo
fn (var c: Compressor) finish() -> Bytes
```

@moves

[Source: `std/compress.xo:94`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L94)

### Decompressor {#Decompressor}

```xo
struct Decompressor {}
```

A streaming decompressor: compressed bytes in, decoded bytes out as
their input arrives (how much each write returns may differ between
backends: natively everything decoded so far, on the Go backend what Go's
reader returns); `finish` returns the rest, or `unexpected EOF` when
the stream did not end. The concatenation of the outputs is what
gunzip, inflate, or unzlib gives; more than max_size bytes in all is an
error at once.
@move_only

[Source: `std/compress.xo:104`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L104)

#### Decompressor.write {#Decompressor.write}

```xo
fn (var d: Decompressor) write(data: Bytes) -> Bytes ! CompressErr
```

[Source: `std/compress.xo:109`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L109)

#### Decompressor.finish {#Decompressor.finish}

```xo
fn (var d: Decompressor) finish() -> Bytes ! CompressErr
```

@moves

[Source: `std/compress.xo:111`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L111)

### LzwOrder {#LzwOrder}

```xo
enum LzwOrder {
  LSB
  MSB
} derive Eq, Display
```

The bit order of an LZW stream (Go's compress/lzw Order): LSB (GIF, and
TIFF's predecessor) packs codes from the low end of each byte, MSB (PDF,
TIFF) from the high end.

[Source: `std/compress.xo:116`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L116)

## Functions

### gzip {#gzip}

```xo
fn gzip(data: Bytes, level: Level = Level.Default) -> Bytes
```

A gzip member with no name and no time (the output depends on the data
and the level only).

[Source: `std/compress.xo:29`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L29)

### gunzip {#gunzip}

```xo
fn gunzip(data: Bytes, max_size: Int = 1073741824) -> Bytes ! CompressErr
```

Every concatenated member; more than max_size bytes of output is an
error.

[Source: `std/compress.xo:32`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L32)

### gzip_with {#gzip_with}

```xo
fn gzip_with(data: Bytes, header: GzipHeader, level: Level = Level.Default) -> Bytes ! CompressErr
```

gzip with header's fields (gzip.Writer with its Header set): gzip(data,
level) when header is GzipHeader{}. Errors are Go's texts:
`gzip.Write: non-Latin-1 header string` for a name or comment with a
rune of 0 or above 255, `gzip.Write: Extra data is too large` for an
extra of more than 65535 bytes.

[Source: `std/compress.xo:50`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L50)

### gzip_header {#gzip_header}

```xo
fn gzip_header(data: Bytes) -> GzipHeader ! CompressErr
```

The header of the first gzip member in data (gzip.NewReader's Header):
its errors are Go's (`EOF` for no data, `unexpected EOF`, `gzip:
invalid header`); the member's body is not read.

[Source: `std/compress.xo:54`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L54)

### deflate {#deflate}

```xo
fn deflate(data: Bytes, level: Level = Level.Default, dict: Bytes = b"") -> Bytes
```

Raw DEFLATE (RFC 1951). dict is a preset dictionary (Go's
flate.NewWriterDict): the data may refer back into its last 32 KB, and
the reader must be given the same one. Levels 2 to 9 use it; store,
BestSpeed, and HuffmanOnly ignore it, as Go's do.

[Source: `std/compress.xo:60`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L60)

### inflate {#inflate}

```xo
fn inflate(data: Bytes, max_size: Int = 1073741824, dict: Bytes = b"") -> Bytes ! CompressErr
```

flate.NewReaderDict when dict is not empty: back references reach into
it, and the output does not include it.

[Source: `std/compress.xo:63`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L63)

### zlib {#zlib}

```xo
fn zlib(data: Bytes, level: Level = Level.Default, dict: Bytes = b"") -> Bytes
```

zlib (RFC 1950): a two byte header, DEFLATE, and the Adler-32 sum. A
non-empty dict sets the header's FDICT bit and writes its Adler-32
after it (zlib.NewWriterLevelDict).

[Source: `std/compress.xo:67`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L67)

### unzlib {#unzlib}

```xo
fn unzlib(data: Bytes, max_size: Int = 1073741824, dict: Bytes = b"") -> Bytes ! CompressErr
```

zlib.NewReaderDict: a header that names a dictionary needs dict to be
it (`zlib: invalid dictionary` otherwise, Go's ErrDictionary); dict is
ignored when the header names none.

[Source: `std/compress.xo:71`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L71)

### compressor {#compressor}

```xo
fn compressor(format: Format, level: Level = Level.Default, dict: Bytes = b"") -> Compressor
```

dict: a preset dictionary for Deflate and Zlib as in deflate and zlib;
a fault for Gzip, which has none.

[Source: `std/compress.xo:90`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L90)

### decompressor {#decompressor}

```xo
fn decompressor(format: Format, max_size: Int = 1073741824, dict: Bytes = b"") -> Decompressor
```

dict: a preset dictionary for Deflate and Zlib as in inflate and
unzlib; a fault for Gzip, which has none.

[Source: `std/compress.xo:108`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L108)

### lzw_encode {#lzw_encode}

```xo
fn lzw_encode(data: Bytes, order: LzwOrder, lit_width: Int) -> Bytes ! CompressErr
```

Go's compress/lzw writer over a whole buffer: the codes Go writes for
the data, a leading clear code, a table reset when the 12 bit codes run
out, then the end code. lit_width (2 to 8) is the width of a literal code
and every byte must fit in it. Errors are Go's texts: `lzw: litWidth 9
out of range`, `lzw: input byte too large for the litWidth`.

[Source: `std/compress.xo:126`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L126)

### lzw_decode {#lzw_decode}

```xo
fn lzw_decode(data: Bytes, order: LzwOrder, lit_width: Int, max_size: Int = 1073741824) -> Bytes ! CompressErr
```

Go's compress/lzw reader over a whole buffer: the bytes up to the end
code (anything after it is ignored). Errors are Go's texts: `lzw: invalid
code`, `unexpected EOF` (no end code), `lzw: litWidth 1 out of range`, or
`lzw: output exceeds max_size (N bytes)`.

[Source: `std/compress.xo:132`](https://github.com/xo-lang/xo/blob/main/std/compress.xo#L132)
