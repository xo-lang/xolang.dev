---
title: "std/mmap"
linkTitle: "mmap"
description: "Safe, effect-tracked, zero-copy memory-mapped file views."
toc: true
module: "std/mmap"
source: "https://github.com/xo-lang/xo/blob/main/std/mmap.xo"
generated: "scripts/sync-content.py from `xo doc std/mmap`; edit the doc comments in the Xo repo, not this file"
---
2 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`CHUNK`](#CHUNK)
- type [`Mmap`](#Mmap)
  - method [`Mmap.close`](#Mmap.close)
  - method [`Mmap.is_closed`](#Mmap.is_closed)
  - method [`Mmap.is_mapped`](#Mmap.is_mapped)
  - method [`Mmap.path`](#Mmap.path)
  - method [`Mmap.offset`](#Mmap.offset)
  - method [`Mmap.len`](#Mmap.len)
  - method [`Mmap.is_empty`](#Mmap.is_empty)
  - method [`Mmap.slice`](#Mmap.slice)
  - method [`Mmap.bytes`](#Mmap.bytes)
  - method [`Mmap.all_bytes`](#Mmap.all_bytes)
  - method [`Mmap.view`](#Mmap.view)
  - method [`Mmap.u8`](#Mmap.u8)
  - method [`Mmap.u32_le`](#Mmap.u32_le)
  - method [`Mmap.u64_le`](#Mmap.u64_le)
  - method [`Mmap.f32_le`](#Mmap.f32_le)
- fn [`open`](#open)
- fn [`open_range`](#open_range)

## Constants

### CHUNK {#CHUNK}

```xo
pub const CHUNK: Int = 1073741824
```

Size of one mapping chunk (1 GiB). Slices within one chunk are zero-copy.

[Source: `std/mmap.xo:16`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L16)

## Types

### Mmap {#Mmap}

```xo
pub struct Mmap {}
```

A read-only memory-mapped file view with deterministic `close()` support.

[Source: `std/mmap.xo:19`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L19)

#### Mmap.close {#Mmap.close}

```xo
pub fn (var m: Mmap) close()
```

Deterministically releases references to mapped pages. Safe to call multiple
times (including via `defer m.close()`).

[Source: `std/mmap.xo:96`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L96)

#### Mmap.is_closed {#Mmap.is_closed}

```xo
pub fn (m: Mmap) is_closed() -> Bool
```

Reports whether `close()` has been called on this handle.

[Source: `std/mmap.xo:104`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L104)

#### Mmap.is_mapped {#Mmap.is_mapped}

```xo
pub fn (m: Mmap) is_mapped() -> Bool
```

Reports whether this handle is backed by OS memory mapping (true on native
macOS/Linux real `Fs`; false on buffered fallback).

[Source: `std/mmap.xo:108`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L108)

#### Mmap.path {#Mmap.path}

```xo
pub fn (m: Mmap) path() -> Str
```

Original file path passed to `open` / `open_range`.

[Source: `std/mmap.xo:111`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L111)

#### Mmap.offset {#Mmap.offset}

```xo
pub fn (m: Mmap) offset() -> Int
```

Starting byte offset in the underlying file.

[Source: `std/mmap.xo:114`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L114)

#### Mmap.len {#Mmap.len}

```xo
pub fn (m: Mmap) len() -> Int
```

Mapped byte length.

[Source: `std/mmap.xo:117`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L117)

#### Mmap.is_empty {#Mmap.is_empty}

```xo
pub fn (m: Mmap) is_empty() -> Bool
```

Reports whether the mapped length is zero.

[Source: `std/mmap.xo:120`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L120)

#### Mmap.slice {#Mmap.slice}

```xo
pub fn (m: Mmap) slice(offset: Int, len: Int) -> Mmap ! Str
```

O(1) bounds-checked sub-view sharing the same mapped pages.

[Source: `std/mmap.xo:137`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L137)

#### Mmap.bytes {#Mmap.bytes}

```xo
pub fn (m: Mmap) bytes(offset: Int, len: Int) -> Bytes ! Str
```

Returns `len` bytes starting at `offset` as a `Bytes` view (zero-copy when
contained within a single 1 GiB chunk).

[Source: `std/mmap.xo:152`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L152)

#### Mmap.all_bytes {#Mmap.all_bytes}

```xo
pub fn (m: Mmap) all_bytes() -> Bytes ! Str
```

Returns the entire mapped range as `Bytes` (zero-copy within one chunk).

[Source: `std/mmap.xo:181`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L181)

#### Mmap.view {#Mmap.view}

```xo
pub fn (m: Mmap) view[T: Packed](offset: Int, count: Int) -> View[T] ! Str
```

Returns a zero-copy typed `View[T]` over `count` elements of `T` starting at
byte `offset`.

[Source: `std/mmap.xo:187`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L187)

#### Mmap.u8 {#Mmap.u8}

```xo
pub fn (m: Mmap) u8(offset: Int) -> UInt8 ! Str
```

Reads a single byte at `offset`.

[Source: `std/mmap.xo:198`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L198)

#### Mmap.u32_le {#Mmap.u32_le}

```xo
pub fn (m: Mmap) u32_le(offset: Int) -> UInt32 ! Str
```

Reads a little-endian `UInt32` at `offset`.

[Source: `std/mmap.xo:204`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L204)

#### Mmap.u64_le {#Mmap.u64_le}

```xo
pub fn (m: Mmap) u64_le(offset: Int) -> UInt64 ! Str
```

Reads a little-endian `UInt64` at `offset`.

[Source: `std/mmap.xo:210`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L210)

#### Mmap.f32_le {#Mmap.f32_le}

```xo
pub fn (m: Mmap) f32_le(offset: Int) -> Float32 ! Str
```

Reads a little-endian `Float32` at `offset`.

[Source: `std/mmap.xo:216`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L216)

## Functions

### open {#open}

```xo
pub fn open(fs: Fs, path: Str) -> Mmap ! FsErr uses fs.read
```

Maps the entire file at `path` for read-only zero-copy access (`uses fs.read`).

[Source: `std/mmap.xo:30`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L30)

### open_range {#open_range}

```xo
pub fn open_range(fs: Fs, path: Str, offset: Int, len: Int) -> Mmap ! FsErr uses fs.read
```

Maps `[offset, offset + len)` bytes of `path` for read-only zero-copy access
(`uses fs.read`). Fails if `offset` or `len` is negative or extends past EOF.

[Source: `std/mmap.xo:57`](https://github.com/xo-lang/xo/blob/main/std/mmap.xo#L57)
