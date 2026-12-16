---
title: "std/random"
linkTitle: "random"
description: "Random values of the normal and exponential distributions, random permutations and the Zipf distribution, over any Rand."
toc: true
module: "std/random"
source: "https://github.com/xo-lang/xo/blob/main/std/random.xo"
generated: "scripts/sync-content.py from `xo doc std/random`; edit the doc comments in the Xo repo, not this file"
---
16 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Zipf`](#Zipf)
  - method [`Zipf.draw`](#Zipf.draw)
- type [`Seeded`](#Seeded)
  - method [`Seeded.word`](#Seeded.word)
  - method [`Seeded.int`](#Seeded.int)
  - method [`Seeded.float`](#Seeded.float)
  - method [`Seeded.bool`](#Seeded.bool)
  - method [`Seeded.bytes`](#Seeded.bytes)
  - method [`Seeded.shuffle`](#Seeded.shuffle)
- type [`Fixed`](#Fixed)
  - method [`Fixed.bytes`](#Fixed.bytes)
  - method [`Fixed.word`](#Fixed.word)
  - method [`Fixed.int`](#Fixed.int)
  - method [`Fixed.float`](#Fixed.float)
  - method [`Fixed.bool`](#Fixed.bool)
  - method [`Fixed.shuffle`](#Fixed.shuffle)
- fn [`normal`](#normal)
- fn [`exp`](#exp)
- fn [`perm`](#perm)
- fn [`zipf`](#zipf)
- fn [`seeded`](#seeded)
- fn [`fixed`](#fixed)

## Types

### Zipf {#Zipf}

```xo
pub struct Zipf {}
```

A Zipf distribution (Go's Zipf, math/rand/v2 zipf.go, go1.26): values
k in 0..=imax with P(k) proportional to (v + k) ^ -s, drawn by
rejection-inversion (Hörmann and Derflinger). Make one with `zipf`.

[Source: `std/random.xo:97`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L97)

#### Zipf.draw {#Zipf.draw}

```xo
pub fn (z: Zipf) draw(r: Rand) -> Int uses rand
```

A value of the distribution (Go's Zipf.Uint64): each try draws one
`r.float()`, as Go's draws one Float64.

[Source: `std/random.xo:131`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L131)

### Seeded {#Seeded}

```xo
pub struct Seeded {}
```

A Rand over a ChaCha8 stream seeded with 32 bytes: Go's math/rand/v2
ChaCha8 (internal/chacha8rand, the generator decision 0669 gives the
runtime), its Uint64 words in the same order. Pure: a `Rand[()]`
(decision 0652), for simulations and tests that want a reproducible
source without `uses rand`. `int`, `float`, `bool`, `bytes` and
`shuffle` map the words as the runtime's Rand does (std.md 3.4).

[Source: `std/random.xo:181`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L181)

#### Seeded.word {#Seeded.word}

```xo
pub fn (s: Seeded) word() -> Int
```

The next word of the stream (Go's ChaCha8.Uint64), as an Int's bits.

[Source: `std/random.xo:255`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L255)

#### Seeded.int {#Seeded.int}

```xo
pub fn (s: Seeded) int(lo: Int, hi: Int) -> Int
```

[Source: `std/random.xo:309`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L309)

#### Seeded.float {#Seeded.float}

```xo
pub fn (s: Seeded) float() -> Float
```

[Source: `std/random.xo:310`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L310)

#### Seeded.bool {#Seeded.bool}

```xo
pub fn (s: Seeded) bool() -> Bool
```

[Source: `std/random.xo:311`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L311)

#### Seeded.bytes {#Seeded.bytes}

```xo
pub fn (s: Seeded) bytes(n: Int) -> Bytes
```

n bytes, each the low byte of one word (the runtime's seeded Rand in a
test).

[Source: `std/random.xo:314`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L314)

#### Seeded.shuffle {#Seeded.shuffle}

```xo
pub fn (s: Seeded) shuffle[T](xs: List[T]) -> List[T]
```

[Source: `std/random.xo:321`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L321)

### Fixed {#Fixed}

```xo
pub struct Fixed {}
```

A Rand that answers from given bytes, then faults: `bytes(n)` the next
n of them, the other methods one 8 byte little endian word each, mapped
as Seeded maps its words. Pure: a `Rand[()]` (decision 0652), for tests
that replay known randomness (a protocol's test vectors).

[Source: `std/random.xo:327`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L327)

#### Fixed.bytes {#Fixed.bytes}

```xo
pub fn (f: Fixed) bytes(n: Int) -> Bytes
```

The next n bytes; faults past the end.

[Source: `std/random.xo:335`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L335)

#### Fixed.word {#Fixed.word}

```xo
pub fn (f: Fixed) word() -> Int
```

The next 8 bytes as a little endian word.

[Source: `std/random.xo:347`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L347)

#### Fixed.int {#Fixed.int}

```xo
pub fn (f: Fixed) int(lo: Int, hi: Int) -> Int
```

[Source: `std/random.xo:356`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L356)

#### Fixed.float {#Fixed.float}

```xo
pub fn (f: Fixed) float() -> Float
```

[Source: `std/random.xo:357`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L357)

#### Fixed.bool {#Fixed.bool}

```xo
pub fn (f: Fixed) bool() -> Bool
```

[Source: `std/random.xo:358`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L358)

#### Fixed.shuffle {#Fixed.shuffle}

```xo
pub fn (f: Fixed) shuffle[T](xs: List[T]) -> List[T]
```

[Source: `std/random.xo:359`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L359)

## Functions

### normal {#normal}

```xo
pub fn normal(r: Rand) -> Float uses rand
```

A normally distributed Float, mean 0 and standard deviation 1 (Go's
NormFloat64): `mean + sd * random.normal(r)` for another distribution.
Each try draws one `r.int(Int.min, Int.max)` and splits it as Go splits
its Uint64, then `r.float()` where Go calls Float64.

[Source: `std/random.xo:13`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L13)

### exp {#exp}

```xo
pub fn exp(r: Rand) -> Float uses rand
```

An exponentially distributed Float, rate 1 (Go's ExpFloat64):
`random.exp(r) / rate` for another rate. Each try draws one
`r.int(Int.min, Int.max)` and splits it as Go splits its Uint64.

[Source: `std/random.xo:52`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L52)

### perm {#perm}

```xo
pub fn perm(r: Rand, n: Int) -> List[Int] uses rand
```

A random permutation of 0..n (Go's Perm): Fisher-Yates from the end,
`r.int(0, i + 1)` for each i from n - 1 down to 1, as Go's Shuffle.
A negative n faults (`invalid argument to Shuffle`).

[Source: `std/random.xo:75`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L75)

### zipf {#zipf}

```xo
pub fn zipf(s: Float, v: Float, imax: Int) -> Zipf?
```

The Zipf distribution of s > 1 and v >= 1 over 0..=imax (Go's NewZipf),
None where Go returns nil (s \<= 1 or v \< 1). A negative imax faults
(Go's imax is a uint64).

[Source: `std/random.xo:111`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L111)

### seeded {#seeded}

```xo
pub fn seeded(seed: Bytes) -> Seeded
```

The Seeded source of seed (Go's NewChaCha8); faults unless seed has 32
bytes.

[Source: `std/random.xo:187`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L187)

### fixed {#fixed}

```xo
pub fn fixed(data: Bytes) -> Fixed
```

The Fixed source over data.

[Source: `std/random.xo:332`](https://github.com/xo-lang/xo/blob/main/std/random.xo#L332)
