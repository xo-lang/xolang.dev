---
title: "std/fnv"
linkTitle: "fnv"
description: "The Fowler-Noll-Vo hashes FNV-1 and FNV-1a, 32, 64 and 128 bits (port of Go's hash/fnv)."
toc: true
module: "std/fnv"
source: "https://github.com/xo-lang/xo/blob/main/std/fnv.xo"
generated: "scripts/sync-content.py from `xo doc std/fnv`; edit the doc comments in the Xo repo, not this file"
---
12 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- fn [`sum32`](#sum32)
- fn [`sum32a`](#sum32a)
- fn [`sum64`](#sum64)
- fn [`sum64a`](#sum64a)
- fn [`sum128`](#sum128)
- fn [`sum128a`](#sum128a)
- fn [`update32`](#update32)
- fn [`update32a`](#update32a)
- fn [`update64`](#update64)
- fn [`update64a`](#update64a)
- fn [`update128`](#update128)
- fn [`update128a`](#update128a)

## Functions

### sum32 {#sum32}

```xo
pub fn sum32(data: Bytes) -> Int
```

FNV-1 of data, 0 to 2^32 - 1 (Go's New32().Sum32()).

[Source: `std/fnv.xo:16`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L16)

### sum32a {#sum32a}

```xo
pub fn sum32a(data: Bytes) -> Int
```

FNV-1a of data, 0 to 2^32 - 1 (Go's New32a).

[Source: `std/fnv.xo:19`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L19)

### sum64 {#sum64}

```xo
pub fn sum64(data: Bytes) -> Int
```

FNV-1 of data, 64 bits: the Int's bits are Go's uint64, so a sum past
2^63 is negative (Go's New64).

[Source: `std/fnv.xo:23`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L23)

### sum64a {#sum64a}

```xo
pub fn sum64a(data: Bytes) -> Int
```

FNV-1a of data, 64 bits as sum64 (Go's New64a).

[Source: `std/fnv.xo:26`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L26)

### sum128 {#sum128}

```xo
pub fn sum128(data: Bytes) -> Bytes
```

FNV-1 of data, the 16 byte big endian sum (Go's New128().Sum(nil)).

[Source: `std/fnv.xo:29`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L29)

### sum128a {#sum128a}

```xo
pub fn sum128a(data: Bytes) -> Bytes
```

FNV-1a of data, 16 bytes as sum128 (Go's New128a).

[Source: `std/fnv.xo:32`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L32)

### update32 {#update32}

```xo
pub fn update32(sum: Int, data: Bytes) -> Int
```

The sum of what sum was the hash of, followed by data, for hashing a
piece at a time (Go's Write on the same hash):
`update32(sum32(a), b) == sum32(a + b)`.

[Source: `std/fnv.xo:37`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L37)

### update32a {#update32a}

```xo
pub fn update32a(sum: Int, data: Bytes) -> Int
```

[Source: `std/fnv.xo:47`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L47)

### update64 {#update64}

```xo
pub fn update64(sum: Int, data: Bytes) -> Int
```

[Source: `std/fnv.xo:55`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L55)

### update64a {#update64a}

```xo
pub fn update64a(sum: Int, data: Bytes) -> Int
```

[Source: `std/fnv.xo:63`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L63)

### update128 {#update128}

```xo
pub fn update128(sum: Bytes, data: Bytes, at: rt.Loc) -> Bytes
```

update128 and update128a: sum is 16 bytes (faults otherwise).

[Source: `std/fnv.xo:72`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L72)

### update128a {#update128a}

```xo
pub fn update128a(sum: Bytes, data: Bytes, at: rt.Loc) -> Bytes
```

[Source: `std/fnv.xo:77`](https://github.com/xo-lang/xo/blob/main/std/fnv.xo#L77)
