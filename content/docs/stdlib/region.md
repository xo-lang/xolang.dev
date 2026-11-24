---
title: "std/region"
linkTitle: "region"
description: "A Region is a read-only range of a file of any size: a Bytes holds under 4 GiB, a model file or one tensor of it may not."
toc: true
module: "std/region"
source: "https://github.com/xo-lang/xo/blob/main/std/region.xo"
generated: "scripts/sync-content.py from `xo doc std/region`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CHUNK`](#CHUNK)
- type [`Region`](#Region)
  - method [`Region.len`](#Region.len)
  - method [`Region.slice`](#Region.slice)
  - method [`Region.bytes`](#Region.bytes)
  - method [`Region.view`](#Region.view)
  - method [`Region.u8`](#Region.u8)
  - method [`Region.u16_le`](#Region.u16_le)
  - method [`Region.u32_le`](#Region.u32_le)
  - method [`Region.u64_le`](#Region.u64_le)
  - method [`Region.i32_le`](#Region.i32_le)
  - method [`Region.f32_le`](#Region.f32_le)
  - method [`Region.f64_le`](#Region.f64_le)
  - method [`Region.word`](#Region.word)
  - method [`Region.check`](#Region.check)
- fn [`map`](#map)

## Constants

### CHUNK {#CHUNK}

```xo
pub const CHUNK: Int = 1073741824
```

The size of one mapping. A Bytes taken within one piece is a view; one
that crosses pieces is copied.

[Source: `std/region.xo:20`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L20)

## Types

### Region {#Region}

```xo
pub struct Region {
  chunks: List[Bytes]
  base: Int
  size: Int
}
```

A read-only byte range of a mapped file. Immutable; copies share the
mappings.

[Source: `std/region.xo:24`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L24)

#### Region.len {#Region.len}

```xo
pub fn (r: Region) len() -> Int
```

The number of bytes.

[Source: `std/region.xo:47`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L47)

#### Region.slice {#Region.slice}

```xo
pub fn (r: Region) slice(offset: Int, n: Int) -> Region
```

The n bytes at offset as a Region sharing r's mappings. A fault
outside r.

[Source: `std/region.xo:51`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L51)

#### Region.bytes {#Region.bytes}

```xo
pub fn (r: Region) bytes(offset: Int, n: Int) -> Bytes
```

The n bytes at offset: a view of the mapping when they lie in one
piece, a copy when they cross pieces. A fault outside r, or for n of
4 GiB or more.

[Source: `std/region.xo:59`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L59)

#### Region.view {#Region.view}

```xo
pub fn (r: Region) view[T: Packed](offset: Int, count: Int) -> View[T]
```

count values of T from byte offset, as a View: the mapping's bytes in
place when the range lies in one chunk (bytes' rule), no value read.
A fault outside r, or for 4 GiB or more of bytes.

[Source: `std/region.xo:90`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L90)

#### Region.u8 {#Region.u8}

```xo
pub fn (r: Region) u8(i: Int) -> UInt8
```

The byte at i. A fault outside r.

[Source: `std/region.xo:95`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L95)

#### Region.u16_le {#Region.u16_le}

```xo
pub fn (r: Region) u16_le(i: Int) -> Int
```

The little endian unsigned 16 bit value at byte i (unaligned). A
fault outside r. u32_le, u64_le, i32_le, f32_le and f64_le likewise.

[Source: `std/region.xo:103`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L103)

#### Region.u32_le {#Region.u32_le}

```xo
pub fn (r: Region) u32_le(i: Int) -> Int
```

[Source: `std/region.xo:105`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L105)

#### Region.u64_le {#Region.u64_le}

```xo
pub fn (r: Region) u64_le(i: Int) -> Int
```

The 64 bits at byte i as an Int (a value from 2^63 up is negative).

[Source: `std/region.xo:108`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L108)

#### Region.i32_le {#Region.i32_le}

```xo
pub fn (r: Region) i32_le(i: Int) -> Int
```

[Source: `std/region.xo:110`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L110)

#### Region.f32_le {#Region.f32_le}

```xo
pub fn (r: Region) f32_le(i: Int) -> Float32
```

[Source: `std/region.xo:112`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L112)

#### Region.f64_le {#Region.f64_le}

```xo
pub fn (r: Region) f64_le(i: Int) -> Float
```

[Source: `std/region.xo:114`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L114)

#### Region.word {#Region.word}

```xo
fn (r: Region) word(i: Int, n: Int) -> Bytes
```

[Source: `std/region.xo:117`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L117)

#### Region.check {#Region.check}

```xo
fn (r: Region) check(offset: Int, n: Int)
```

[Source: `std/region.xo:127`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L127)

## Functions

### map {#map}

```xo
pub fn map(fs: Fs, path: Str) -> Region ! FsErr uses fs.read
```

The whole file at path as a Region.

[Source: `std/region.xo:31`](https://github.com/xo-lang/xo/blob/main/std/region.xo#L31)
