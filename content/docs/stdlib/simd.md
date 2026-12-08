---
title: "std/simd"
linkTitle: "simd"
description: "Explicit 128-bit SIMD vector value types (`F32x4`, `I32x4`, `U16x8`, `F16x8`, `BF16x8`, `U8x16`, generic `Vec4`/`Vec8`/`Vec16`) and hardware-accelerated bulk kernels over `View[T]`, `NumBuf[T]`, and `Bytes` (NEON on arm64, SSE on amd64, vector IR on LLVM, portable Xo on wasm/riscv64)."
toc: true
module: "std/simd"
source: "https://github.com/xo-lang/xo/blob/main/std/simd.xo"
generated: "scripts/sync-content.py from `xo doc std/simd`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Vec4`](#Vec4)
  - method [`Vec4.splat`](#Vec4.splat)
  - method [`Vec4.new`](#Vec4.new)
  - method [`Vec4.load`](#Vec4.load)
  - method [`Vec4.lane`](#Vec4.lane)
  - method [`Vec4.with_lane`](#Vec4.with_lane)
  - method [`Vec4.store`](#Vec4.store)
  - method [`Vec4.to_list`](#Vec4.to_list)
- type [`Vec8`](#Vec8)
  - method [`Vec8.splat`](#Vec8.splat)
  - method [`Vec8.from_halves`](#Vec8.from_halves)
  - method [`Vec8.load`](#Vec8.load)
  - method [`Vec8.lane`](#Vec8.lane)
  - method [`Vec8.store`](#Vec8.store)
  - method [`Vec8.to_list`](#Vec8.to_list)
- type [`Vec16`](#Vec16)
  - method [`Vec16.splat`](#Vec16.splat)
  - method [`Vec16.from_halves`](#Vec16.from_halves)
  - method [`Vec16.load`](#Vec16.load)
  - method [`Vec16.lane`](#Vec16.lane)
  - method [`Vec16.store`](#Vec16.store)
  - method [`Vec16.to_list`](#Vec16.to_list)
- type [`F32x4`](#F32x4)
  - method [`F32x4.splat`](#F32x4.splat)
  - method [`F32x4.new`](#F32x4.new)
  - method [`F32x4.load`](#F32x4.load)
  - method [`F32x4.lane`](#F32x4.lane)
  - method [`F32x4.with_lane`](#F32x4.with_lane)
  - method [`F32x4.store`](#F32x4.store)
  - method [`F32x4.to_list`](#F32x4.to_list)
  - method [`F32x4.add`](#F32x4.add)
  - method [`F32x4.sub`](#F32x4.sub)
  - method [`F32x4.mul`](#F32x4.mul)
  - method [`F32x4.div`](#F32x4.div)
  - method [`F32x4.fma`](#F32x4.fma)
  - method [`F32x4.neg`](#F32x4.neg)
  - method [`F32x4.abs`](#F32x4.abs)
  - method [`F32x4.min`](#F32x4.min)
  - method [`F32x4.max`](#F32x4.max)
  - method [`F32x4.clamp`](#F32x4.clamp)
  - method [`F32x4.sqrt`](#F32x4.sqrt)
  - method [`F32x4.sum`](#F32x4.sum)
  - method [`F32x4.dot`](#F32x4.dot)
  - method [`F32x4.max_lane`](#F32x4.max_lane)
  - method [`F32x4.min_lane`](#F32x4.min_lane)
- type [`I32x4`](#I32x4)
  - method [`I32x4.splat`](#I32x4.splat)
  - method [`I32x4.new`](#I32x4.new)
  - method [`I32x4.load`](#I32x4.load)
  - method [`I32x4.lane`](#I32x4.lane)
  - method [`I32x4.store`](#I32x4.store)
  - method [`I32x4.to_list`](#I32x4.to_list)
  - method [`I32x4.add`](#I32x4.add)
  - method [`I32x4.sub`](#I32x4.sub)
  - method [`I32x4.mul`](#I32x4.mul)
  - method [`I32x4.bit_and`](#I32x4.bit_and)
  - method [`I32x4.bit_or`](#I32x4.bit_or)
  - method [`I32x4.bit_xor`](#I32x4.bit_xor)
  - method [`I32x4.shl`](#I32x4.shl)
  - method [`I32x4.shr`](#I32x4.shr)
  - method [`I32x4.sum`](#I32x4.sum)
  - method [`I32x4.to_f32x4`](#I32x4.to_f32x4)
- type [`U16x8`](#U16x8)
  - method [`U16x8.splat`](#U16x8.splat)
  - method [`U16x8.load`](#U16x8.load)
  - method [`U16x8.lane`](#U16x8.lane)
  - method [`U16x8.store`](#U16x8.store)
  - method [`U16x8.to_list`](#U16x8.to_list)
- type [`F16x8`](#F16x8)
  - method [`F16x8.splat`](#F16x8.splat)
  - method [`F16x8.load`](#F16x8.load)
  - method [`F16x8.from_f32x4`](#F16x8.from_f32x4)
  - method [`F16x8.lane`](#F16x8.lane)
  - method [`F16x8.lo_f32`](#F16x8.lo_f32)
  - method [`F16x8.hi_f32`](#F16x8.hi_f32)
  - method [`F16x8.store`](#F16x8.store)
  - method [`F16x8.to_list`](#F16x8.to_list)
- type [`BF16x8`](#BF16x8)
  - method [`BF16x8.splat`](#BF16x8.splat)
  - method [`BF16x8.load`](#BF16x8.load)
  - method [`BF16x8.from_f32x4`](#BF16x8.from_f32x4)
  - method [`BF16x8.lane`](#BF16x8.lane)
  - method [`BF16x8.lo_f32`](#BF16x8.lo_f32)
  - method [`BF16x8.hi_f32`](#BF16x8.hi_f32)
  - method [`BF16x8.store`](#BF16x8.store)
  - method [`BF16x8.to_list`](#BF16x8.to_list)
- type [`U8x16`](#U8x16)
  - method [`U8x16.splat`](#U8x16.splat)
  - method [`U8x16.load`](#U8x16.load)
  - method [`U8x16.load_bytes`](#U8x16.load_bytes)
  - method [`U8x16.lane`](#U8x16.lane)
  - method [`U8x16.store`](#U8x16.store)
  - method [`U8x16.to_bytes`](#U8x16.to_bytes)
  - method [`U8x16.eq_mask`](#U8x16.eq_mask)
  - method [`U8x16.high_mask`](#U8x16.high_mask)
  - method [`U8x16.any_eq`](#U8x16.any_eq)
  - method [`U8x16.any_non_ascii`](#U8x16.any_non_ascii)
- fn [`dot_f32`](#dot_f32)
- fn [`axpy_f32`](#axpy_f32)
- fn [`blend_f32`](#blend_f32)
- fn [`scale_f32`](#scale_f32)
- fn [`add_f32`](#add_f32)
- fn [`sub_f32`](#sub_f32)
- fn [`mul_f32`](#mul_f32)
- fn [`max_abs_f32`](#max_abs_f32)
- fn [`quantize_q8_sym`](#quantize_q8_sym)
- fn [`q4_dequant_row`](#q4_dequant_row)
- fn [`q4_dequant_groups`](#q4_dequant_groups)
- fn [`find_non_ascii`](#find_non_ascii)
- fn [`find_byte`](#find_byte)
- fn [`find_any_byte2`](#find_any_byte2)
- fn [`count_byte`](#count_byte)
- fn [`bytes_eq_mask16`](#bytes_eq_mask16)

## Types

### Vec4 {#Vec4}

```xo
struct Vec4[T: Packed] {
  x0: T
  x1: T
  x2: T
  x3: T
}
```

Explicit 4-lane vector value of Packed elements.

[Source: `std/simd.xo:11`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L11)

#### Vec4.splat {#Vec4.splat}

```xo
fn (static: Vec4[T]) splat(v: T) -> Vec4[T]
```

Broadcasts v across all 4 lanes.

[Source: `std/simd.xo:19`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L19)

#### Vec4.new {#Vec4.new}

```xo
fn (static: Vec4[T]) new(x0: T, x1: T, x2: T, x3: T) -> Vec4[T]
```

Constructs a 4-lane vector from explicit lanes.

[Source: `std/simd.xo:21`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L21)

#### Vec4.load {#Vec4.load}

```xo
fn (static: Vec4[T]) load(src: View[T], offset: Int) -> Vec4[T]
```

Loads 4 consecutive elements starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:23`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L23)

#### Vec4.lane {#Vec4.lane}

```xo
fn (v: Vec4[T]) lane(i: Int) -> T
```

Returns lane i (0..3). Faults outside 0..3.

[Source: `std/simd.xo:25`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L25)

#### Vec4.with_lane {#Vec4.with_lane}

```xo
fn (v: Vec4[T]) with_lane(i: Int, x: T) -> Vec4[T]
```

Returns a copy of v with lane i set to x. Faults outside 0..3.

[Source: `std/simd.xo:27`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L27)

#### Vec4.store {#Vec4.store}

```xo
fn (v: Vec4[T]) store(var dst: NumBuf[T], offset: Int)
```

Stores all 4 lanes at dst[offset..offset + 4]. Faults out of bounds.

[Source: `std/simd.xo:29`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L29)

#### Vec4.to_list {#Vec4.to_list}

```xo
fn (v: Vec4[T]) to_list() -> List[T]
```

Returns the 4 lanes as a List.

[Source: `std/simd.xo:31`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L31)

### Vec8 {#Vec8}

```xo
struct Vec8[T: Packed] {
  lo: Vec4[T]
  hi: Vec4[T]
}
```

Explicit 8-lane vector value of Packed elements.

[Source: `std/simd.xo:34`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L34)

#### Vec8.splat {#Vec8.splat}

```xo
fn (static: Vec8[T]) splat(v: T) -> Vec8[T]
```

Broadcasts v across all 8 lanes.

[Source: `std/simd.xo:40`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L40)

#### Vec8.from_halves {#Vec8.from_halves}

```xo
fn (static: Vec8[T]) from_halves(lo: Vec4[T], hi: Vec4[T]) -> Vec8[T]
```

Combines two 4-lane halves into an 8-lane vector.

[Source: `std/simd.xo:42`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L42)

#### Vec8.load {#Vec8.load}

```xo
fn (static: Vec8[T]) load(src: View[T], offset: Int) -> Vec8[T]
```

Loads 8 consecutive elements starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:44`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L44)

#### Vec8.lane {#Vec8.lane}

```xo
fn (v: Vec8[T]) lane(i: Int) -> T
```

Returns lane i (0..7). Faults outside 0..7.

[Source: `std/simd.xo:46`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L46)

#### Vec8.store {#Vec8.store}

```xo
fn (v: Vec8[T]) store(var dst: NumBuf[T], offset: Int)
```

Stores all 8 lanes at dst[offset..offset + 8]. Faults out of bounds.

[Source: `std/simd.xo:48`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L48)

#### Vec8.to_list {#Vec8.to_list}

```xo
fn (v: Vec8[T]) to_list() -> List[T]
```

Returns the 8 lanes as a List.

[Source: `std/simd.xo:50`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L50)

### Vec16 {#Vec16}

```xo
struct Vec16[T: Packed] {
  lo: Vec8[T]
  hi: Vec8[T]
}
```

Explicit 16-lane vector value of Packed elements.

[Source: `std/simd.xo:53`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L53)

#### Vec16.splat {#Vec16.splat}

```xo
fn (static: Vec16[T]) splat(v: T) -> Vec16[T]
```

Broadcasts v across all 16 lanes.

[Source: `std/simd.xo:59`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L59)

#### Vec16.from_halves {#Vec16.from_halves}

```xo
fn (static: Vec16[T]) from_halves(lo: Vec8[T], hi: Vec8[T]) -> Vec16[T]
```

Combines two 8-lane halves into a 16-lane vector.

[Source: `std/simd.xo:61`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L61)

#### Vec16.load {#Vec16.load}

```xo
fn (static: Vec16[T]) load(src: View[T], offset: Int) -> Vec16[T]
```

Loads 16 consecutive elements starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:63`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L63)

#### Vec16.lane {#Vec16.lane}

```xo
fn (v: Vec16[T]) lane(i: Int) -> T
```

Returns lane i (0..15). Faults outside 0..15.

[Source: `std/simd.xo:65`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L65)

#### Vec16.store {#Vec16.store}

```xo
fn (v: Vec16[T]) store(var dst: NumBuf[T], offset: Int)
```

Stores all 16 lanes at dst[offset..offset + 16]. Faults out of bounds.

[Source: `std/simd.xo:67`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L67)

#### Vec16.to_list {#Vec16.to_list}

```xo
fn (v: Vec16[T]) to_list() -> List[T]
```

Returns the 16 lanes as a List.

[Source: `std/simd.xo:69`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L69)

### F32x4 {#F32x4}

```xo
struct F32x4 {
  x0: Float32
  x1: Float32
  x2: Float32
  x3: Float32
}
```

Explicit 128-bit vector of 4 Float32 lanes.

[Source: `std/simd.xo:75`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L75)

#### F32x4.splat {#F32x4.splat}

```xo
fn (static: F32x4) splat(v: Float32) -> F32x4
```

Broadcasts v across all 4 Float32 lanes.

[Source: `std/simd.xo:83`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L83)

#### F32x4.new {#F32x4.new}

```xo
fn (static: F32x4) new(x0: Float32, x1: Float32, x2: Float32, x3: Float32) -> F32x4
```

Constructs an F32x4 from 4 Float32 lanes.

[Source: `std/simd.xo:85`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L85)

#### F32x4.load {#F32x4.load}

```xo
fn (static: F32x4) load(src: View[Float32], offset: Int) -> F32x4
```

Loads 4 Float32 lanes starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:87`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L87)

#### F32x4.lane {#F32x4.lane}

```xo
fn (v: F32x4) lane(i: Int) -> Float32
```

Returns lane i (0..3). Faults outside 0..3.

[Source: `std/simd.xo:89`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L89)

#### F32x4.with_lane {#F32x4.with_lane}

```xo
fn (v: F32x4) with_lane(i: Int, x: Float32) -> F32x4
```

Returns a copy with lane i replaced by x. Faults outside 0..3.

[Source: `std/simd.xo:91`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L91)

#### F32x4.store {#F32x4.store}

```xo
fn (v: F32x4) store(var dst: NumBuf[Float32], offset: Int)
```

Stores all 4 Float32 lanes at dst[offset..offset + 4]. Faults out of bounds.

[Source: `std/simd.xo:93`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L93)

#### F32x4.to_list {#F32x4.to_list}

```xo
fn (v: F32x4) to_list() -> List[Float32]
```

Returns the 4 lanes as a List[Float32].

[Source: `std/simd.xo:95`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L95)

#### F32x4.add {#F32x4.add}

```xo
fn (v: F32x4) add(b: F32x4) -> F32x4
```

Lane-wise addition.

[Source: `std/simd.xo:97`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L97)

#### F32x4.sub {#F32x4.sub}

```xo
fn (v: F32x4) sub(b: F32x4) -> F32x4
```

Lane-wise subtraction.

[Source: `std/simd.xo:99`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L99)

#### F32x4.mul {#F32x4.mul}

```xo
fn (v: F32x4) mul(b: F32x4) -> F32x4
```

Lane-wise multiplication.

[Source: `std/simd.xo:101`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L101)

#### F32x4.div {#F32x4.div}

```xo
fn (v: F32x4) div(b: F32x4) -> F32x4
```

Lane-wise division.

[Source: `std/simd.xo:103`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L103)

#### F32x4.fma {#F32x4.fma}

```xo
fn (v: F32x4) fma(b: F32x4, c: F32x4) -> F32x4
```

Lane-wise v * b + c (unfused IEEE binary32 per operation).

[Source: `std/simd.xo:105`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L105)

#### F32x4.neg {#F32x4.neg}

```xo
fn (v: F32x4) neg() -> F32x4
```

Lane-wise negation.

[Source: `std/simd.xo:107`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L107)

#### F32x4.abs {#F32x4.abs}

```xo
fn (v: F32x4) abs() -> F32x4
```

Lane-wise absolute value.

[Source: `std/simd.xo:109`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L109)

#### F32x4.min {#F32x4.min}

```xo
fn (v: F32x4) min(b: F32x4) -> F32x4
```

Lane-wise minimum (Ord total order).

[Source: `std/simd.xo:111`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L111)

#### F32x4.max {#F32x4.max}

```xo
fn (v: F32x4) max(b: F32x4) -> F32x4
```

Lane-wise maximum (Ord total order).

[Source: `std/simd.xo:113`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L113)

#### F32x4.clamp {#F32x4.clamp}

```xo
fn (v: F32x4) clamp(lo: F32x4, hi: F32x4) -> F32x4
```

Lane-wise clamp to [lo, hi].

[Source: `std/simd.xo:115`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L115)

#### F32x4.sqrt {#F32x4.sqrt}

```xo
fn (v: F32x4) sqrt() -> F32x4
```

Lane-wise square root.

[Source: `std/simd.xo:117`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L117)

#### F32x4.sum {#F32x4.sum}

```xo
fn (v: F32x4) sum() -> Float32
```

Horizontal sum ((x0 + x1) + (x2 + x3)).

[Source: `std/simd.xo:119`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L119)

#### F32x4.dot {#F32x4.dot}

```xo
fn (v: F32x4) dot(b: F32x4) -> Float32
```

4-lane dot product ((x0*b0 + x1*b1) + (x2*b2 + x3*b3)).

[Source: `std/simd.xo:121`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L121)

#### F32x4.max_lane {#F32x4.max_lane}

```xo
fn (v: F32x4) max_lane() -> Float32
```

Horizontal maximum across all 4 lanes.

[Source: `std/simd.xo:123`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L123)

#### F32x4.min_lane {#F32x4.min_lane}

```xo
fn (v: F32x4) min_lane() -> Float32
```

Horizontal minimum across all 4 lanes.

[Source: `std/simd.xo:125`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L125)

### I32x4 {#I32x4}

```xo
struct I32x4 {
  x0: Int32
  x1: Int32
  x2: Int32
  x3: Int32
}
```

Explicit 128-bit vector of 4 Int32 lanes.

[Source: `std/simd.xo:128`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L128)

#### I32x4.splat {#I32x4.splat}

```xo
fn (static: I32x4) splat(v: Int32) -> I32x4
```

Broadcasts v across all 4 Int32 lanes.

[Source: `std/simd.xo:136`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L136)

#### I32x4.new {#I32x4.new}

```xo
fn (static: I32x4) new(x0: Int32, x1: Int32, x2: Int32, x3: Int32) -> I32x4
```

Constructs an I32x4 from 4 Int32 lanes.

[Source: `std/simd.xo:138`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L138)

#### I32x4.load {#I32x4.load}

```xo
fn (static: I32x4) load(src: View[Int32], offset: Int) -> I32x4
```

Loads 4 Int32 lanes starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:140`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L140)

#### I32x4.lane {#I32x4.lane}

```xo
fn (v: I32x4) lane(i: Int) -> Int32
```

Returns lane i (0..3). Faults outside 0..3.

[Source: `std/simd.xo:142`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L142)

#### I32x4.store {#I32x4.store}

```xo
fn (v: I32x4) store(var dst: NumBuf[Int32], offset: Int)
```

Stores all 4 Int32 lanes at dst[offset..offset + 4]. Faults out of bounds.

[Source: `std/simd.xo:144`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L144)

#### I32x4.to_list {#I32x4.to_list}

```xo
fn (v: I32x4) to_list() -> List[Int32]
```

Returns the 4 lanes as a List[Int32].

[Source: `std/simd.xo:146`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L146)

#### I32x4.add {#I32x4.add}

```xo
fn (v: I32x4) add(b: I32x4) -> I32x4
```

Lane-wise Int32 addition.

[Source: `std/simd.xo:148`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L148)

#### I32x4.sub {#I32x4.sub}

```xo
fn (v: I32x4) sub(b: I32x4) -> I32x4
```

Lane-wise Int32 subtraction.

[Source: `std/simd.xo:150`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L150)

#### I32x4.mul {#I32x4.mul}

```xo
fn (v: I32x4) mul(b: I32x4) -> I32x4
```

Lane-wise Int32 multiplication.

[Source: `std/simd.xo:152`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L152)

#### I32x4.bit_and {#I32x4.bit_and}

```xo
fn (v: I32x4) bit_and(b: I32x4) -> I32x4
```

Lane-wise bitwise AND.

[Source: `std/simd.xo:154`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L154)

#### I32x4.bit_or {#I32x4.bit_or}

```xo
fn (v: I32x4) bit_or(b: I32x4) -> I32x4
```

Lane-wise bitwise OR.

[Source: `std/simd.xo:156`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L156)

#### I32x4.bit_xor {#I32x4.bit_xor}

```xo
fn (v: I32x4) bit_xor(b: I32x4) -> I32x4
```

Lane-wise bitwise XOR.

[Source: `std/simd.xo:158`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L158)

#### I32x4.shl {#I32x4.shl}

```xo
fn (v: I32x4) shl(k: Int) -> I32x4
```

Lane-wise left shift by k bits (0..31).

[Source: `std/simd.xo:160`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L160)

#### I32x4.shr {#I32x4.shr}

```xo
fn (v: I32x4) shr(k: Int) -> I32x4
```

Lane-wise arithmetic right shift by k bits (0..31).

[Source: `std/simd.xo:162`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L162)

#### I32x4.sum {#I32x4.sum}

```xo
fn (v: I32x4) sum() -> Int32
```

Horizontal sum of all 4 Int32 lanes.

[Source: `std/simd.xo:164`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L164)

#### I32x4.to_f32x4 {#I32x4.to_f32x4}

```xo
fn (v: I32x4) to_f32x4() -> F32x4
```

Converts each Int32 lane to Float32.

[Source: `std/simd.xo:166`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L166)

### U16x8 {#U16x8}

```xo
struct U16x8 {
  lo: UInt64
  hi: UInt64
}
```

Explicit 128-bit vector of 8 UInt16 lanes (packed into two 64-bit halves).

[Source: `std/simd.xo:169`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L169)

#### U16x8.splat {#U16x8.splat}

```xo
fn (static: U16x8) splat(u: UInt16) -> U16x8
```

Broadcasts u across all 8 UInt16 lanes.

[Source: `std/simd.xo:175`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L175)

#### U16x8.load {#U16x8.load}

```xo
fn (static: U16x8) load(src: View[UInt16], offset: Int) -> U16x8
```

Loads 8 UInt16 lanes starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:177`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L177)

#### U16x8.lane {#U16x8.lane}

```xo
fn (v: U16x8) lane(i: Int) -> UInt16
```

Returns lane i (0..7). Faults outside 0..7.

[Source: `std/simd.xo:179`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L179)

#### U16x8.store {#U16x8.store}

```xo
fn (v: U16x8) store(var dst: NumBuf[UInt16], offset: Int)
```

Stores all 8 UInt16 lanes at dst[offset..offset + 8]. Faults out of bounds.

[Source: `std/simd.xo:181`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L181)

#### U16x8.to_list {#U16x8.to_list}

```xo
fn (v: U16x8) to_list() -> List[UInt16]
```

Returns the 8 lanes as a List[UInt16].

[Source: `std/simd.xo:183`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L183)

### F16x8 {#F16x8}

```xo
struct F16x8 {
  lo: UInt64
  hi: UInt64
}
```

Explicit 128-bit vector of 8 Float16 lanes.

[Source: `std/simd.xo:186`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L186)

#### F16x8.splat {#F16x8.splat}

```xo
fn (static: F16x8) splat(h: Float16) -> F16x8
```

Broadcasts h across all 8 Float16 lanes.

[Source: `std/simd.xo:192`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L192)

#### F16x8.load {#F16x8.load}

```xo
fn (static: F16x8) load(src: View[Float16], offset: Int) -> F16x8
```

Loads 8 Float16 lanes starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:194`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L194)

#### F16x8.from_f32x4 {#F16x8.from_f32x4}

```xo
fn (static: F16x8) from_f32x4(lo: F32x4, hi: F32x4) -> F16x8
```

Packs two F32x4 vectors (8 Float32 values) into F16x8 using IEEE round-even.

[Source: `std/simd.xo:196`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L196)

#### F16x8.lane {#F16x8.lane}

```xo
fn (v: F16x8) lane(i: Int) -> Float16
```

Returns lane i (0..7). Faults outside 0..7.

[Source: `std/simd.xo:198`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L198)

#### F16x8.lo_f32 {#F16x8.lo_f32}

```xo
fn (v: F16x8) lo_f32() -> F32x4
```

Widens the low 4 Float16 lanes to F32x4.

[Source: `std/simd.xo:200`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L200)

#### F16x8.hi_f32 {#F16x8.hi_f32}

```xo
fn (v: F16x8) hi_f32() -> F32x4
```

Widens the high 4 Float16 lanes to F32x4.

[Source: `std/simd.xo:202`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L202)

#### F16x8.store {#F16x8.store}

```xo
fn (v: F16x8) store(var dst: NumBuf[Float16], offset: Int)
```

Stores all 8 Float16 lanes at dst[offset..offset + 8]. Faults out of bounds.

[Source: `std/simd.xo:204`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L204)

#### F16x8.to_list {#F16x8.to_list}

```xo
fn (v: F16x8) to_list() -> List[Float16]
```

Returns the 8 lanes as a List[Float16].

[Source: `std/simd.xo:206`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L206)

### BF16x8 {#BF16x8}

```xo
struct BF16x8 {
  lo: UInt64
  hi: UInt64
}
```

Explicit 128-bit vector of 8 BFloat16 lanes.

[Source: `std/simd.xo:209`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L209)

#### BF16x8.splat {#BF16x8.splat}

```xo
fn (static: BF16x8) splat(h: BFloat16) -> BF16x8
```

Broadcasts h across all 8 BFloat16 lanes.

[Source: `std/simd.xo:215`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L215)

#### BF16x8.load {#BF16x8.load}

```xo
fn (static: BF16x8) load(src: View[BFloat16], offset: Int) -> BF16x8
```

Loads 8 BFloat16 lanes starting at src[offset]. Faults out of bounds.

[Source: `std/simd.xo:217`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L217)

#### BF16x8.from_f32x4 {#BF16x8.from_f32x4}

```xo
fn (static: BF16x8) from_f32x4(lo: F32x4, hi: F32x4) -> BF16x8
```

Packs two F32x4 vectors into BF16x8 using round-nearest ties-to-even.

[Source: `std/simd.xo:219`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L219)

#### BF16x8.lane {#BF16x8.lane}

```xo
fn (v: BF16x8) lane(i: Int) -> BFloat16
```

Returns lane i (0..7). Faults outside 0..7.

[Source: `std/simd.xo:221`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L221)

#### BF16x8.lo_f32 {#BF16x8.lo_f32}

```xo
fn (v: BF16x8) lo_f32() -> F32x4
```

Widens the low 4 BFloat16 lanes to F32x4.

[Source: `std/simd.xo:223`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L223)

#### BF16x8.hi_f32 {#BF16x8.hi_f32}

```xo
fn (v: BF16x8) hi_f32() -> F32x4
```

Widens the high 4 BFloat16 lanes to F32x4.

[Source: `std/simd.xo:225`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L225)

#### BF16x8.store {#BF16x8.store}

```xo
fn (v: BF16x8) store(var dst: NumBuf[BFloat16], offset: Int)
```

Stores all 8 BFloat16 lanes at dst[offset..offset + 8]. Faults out of bounds.

[Source: `std/simd.xo:227`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L227)

#### BF16x8.to_list {#BF16x8.to_list}

```xo
fn (v: BF16x8) to_list() -> List[BFloat16]
```

Returns the 8 lanes as a List[BFloat16].

[Source: `std/simd.xo:229`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L229)

### U8x16 {#U8x16}

```xo
struct U8x16 {
  lo: UInt64
  hi: UInt64
}
```

Explicit 128-bit vector of 16 UInt8 byte lanes.

[Source: `std/simd.xo:232`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L232)

#### U8x16.splat {#U8x16.splat}

```xo
fn (static: U8x16) splat(b: UInt8) -> U8x16
```

Broadcasts b across all 16 byte lanes.

[Source: `std/simd.xo:238`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L238)

#### U8x16.load {#U8x16.load}

```xo
fn (static: U8x16) load(src: View[UInt8], offset: Int) -> U8x16
```

Loads 16 bytes from src[offset..offset + 16]. Faults out of bounds.

[Source: `std/simd.xo:240`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L240)

#### U8x16.load_bytes {#U8x16.load_bytes}

```xo
fn (static: U8x16) load_bytes(b: Bytes, offset: Int) -> U8x16
```

Loads 16 bytes from b[offset..offset + 16]. Faults out of bounds.

[Source: `std/simd.xo:242`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L242)

#### U8x16.lane {#U8x16.lane}

```xo
fn (v: U8x16) lane(i: Int) -> UInt8
```

Returns lane i (0..15). Faults outside 0..15.

[Source: `std/simd.xo:244`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L244)

#### U8x16.store {#U8x16.store}

```xo
fn (v: U8x16) store(var dst: NumBuf[UInt8], offset: Int)
```

Stores all 16 bytes at dst[offset..offset + 16]. Faults out of bounds.

[Source: `std/simd.xo:246`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L246)

#### U8x16.to_bytes {#U8x16.to_bytes}

```xo
fn (v: U8x16) to_bytes() -> Bytes
```

Converts the 16 lanes to a 16-byte Bytes value.

[Source: `std/simd.xo:248`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L248)

#### U8x16.eq_mask {#U8x16.eq_mask}

```xo
fn (v: U8x16) eq_mask(byte_val: UInt8) -> Int
```

Returns a 16-bit mask where bit k is 1 iff lane k == byte_val.

[Source: `std/simd.xo:250`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L250)

#### U8x16.high_mask {#U8x16.high_mask}

```xo
fn (v: U8x16) high_mask() -> Int
```

Returns a 16-bit mask where bit k is 1 iff lane k >= 0x80 (non-ASCII).

[Source: `std/simd.xo:252`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L252)

#### U8x16.any_eq {#U8x16.any_eq}

```xo
fn (v: U8x16) any_eq(byte_val: UInt8) -> Bool
```

Whether any lane equals byte_val.

[Source: `std/simd.xo:254`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L254)

#### U8x16.any_non_ascii {#U8x16.any_non_ascii}

```xo
fn (v: U8x16) any_non_ascii() -> Bool
```

Whether any byte has bit 7 set (>= 0x80).

[Source: `std/simd.xo:256`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L256)

## Functions

### dot_f32 {#dot_f32}

```xo
fn dot_f32(a: View[Float32], b: View[Float32]) -> Float
```

Hardware-accelerated Float32 dot product over a and b. Faults if lengths differ.

[Source: `std/simd.xo:262`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L262)

### axpy_f32 {#axpy_f32}

```xo
fn axpy_f32(var y: NumBuf[Float32], a: Float32, x: View[Float32])
```

Hardware-accelerated y[i] += a * x[i] in place. Faults if lengths differ.

[Source: `std/simd.xo:264`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L264)

### blend_f32 {#blend_f32}

```xo
fn blend_f32(w0: Float32, a: View[Float32], w1: Float32, b: View[Float32]) -> View[Float32]
```

Returns a new View[Float32] with out[i] = w0 * a[i] + w1 * b[i] (16-wide NEON/SSE/LLVM). Faults if lengths differ.

[Source: `std/simd.xo:266`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L266)

### scale_f32 {#scale_f32}

```xo
fn scale_f32(w: Float32, a: View[Float32]) -> View[Float32]
```

Returns a new View[Float32] with out[i] = w * a[i].

[Source: `std/simd.xo:268`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L268)

### add_f32 {#add_f32}

```xo
fn add_f32(a: View[Float32], b: View[Float32]) -> View[Float32]
```

Returns a new View[Float32] with out[i] = a[i] + b[i]. Faults if lengths differ.

[Source: `std/simd.xo:270`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L270)

### sub_f32 {#sub_f32}

```xo
fn sub_f32(a: View[Float32], b: View[Float32]) -> View[Float32]
```

Returns a new View[Float32] with out[i] = a[i] - b[i]. Faults if lengths differ.

[Source: `std/simd.xo:272`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L272)

### mul_f32 {#mul_f32}

```xo
fn mul_f32(a: View[Float32], b: View[Float32]) -> View[Float32]
```

Returns a new View[Float32] with out[i] = a[i] * b[i] (16-wide NEON/SSE/LLVM). Faults if lengths differ.

[Source: `std/simd.xo:274`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L274)

### max_abs_f32 {#max_abs_f32}

```xo
fn max_abs_f32(x: View[Float32]) -> Float32
```

Maximum |x[i]| across all elements of x (0.0 for empty).

[Source: `std/simd.xo:276`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L276)

### quantize_q8_sym {#quantize_q8_sym}

```xo
fn quantize_q8_sym(x: View[Float32]) -> (View[Int8], Float32)
```

Symmetric Q8 quantization: returns (q_int8, scale) such that x[i] ~ Float32(q[i]) * scale,
using max_abs_f32 / 127.0 and round-nearest-ties-to-even clamped to [-127, 127].

[Source: `std/simd.xo:279`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L279)

### q4_dequant_row {#q4_dequant_row}

```xo
fn q4_dequant_row(packed_q4: Bytes, scale: Float32, bias: Float32, n_elems: Int) -> View[Float32]
```

Dequantizes n_elems low-nibble-first 4-bit weights from packed_q4 with constant scale and bias.

[Source: `std/simd.xo:281`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L281)

### q4_dequant_groups {#q4_dequant_groups}

```xo
fn q4_dequant_groups(packed_q4: View[UInt32], scales: View[BFloat16], biases: View[BFloat16], group_size: Int) -> View[Float32]
```

Dequantizes grouped affine Q4 weights (`group_size` weights per BFloat16 scale/bias) into View[Float32]
(`q4.ple_fill` and CPU Q4 weight layout). Faults on incompatible lengths or non-positive group_size.

[Source: `std/simd.xo:284`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L284)

### find_non_ascii {#find_non_ascii}

```xo
fn find_non_ascii(b: Bytes, start: Int = 0) -> Int
```

Index of the first byte >= 0x80 at or after start, or b.len() if all are ASCII.

[Source: `std/simd.xo:286`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L286)

### find_byte {#find_byte}

```xo
fn find_byte(b: Bytes, target: UInt8, start: Int = 0) -> Int
```

Index of the first byte equal to target at or after start, or b.len() if absent.

[Source: `std/simd.xo:288`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L288)

### find_any_byte2 {#find_any_byte2}

```xo
fn find_any_byte2(b: Bytes, a: UInt8, b2: UInt8, start: Int = 0) -> Int
```

Index of the first byte equal to either a or b2 at or after start, or b.len() if absent.

[Source: `std/simd.xo:290`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L290)

### count_byte {#count_byte}

```xo
fn count_byte(b: Bytes, target: UInt8) -> Int
```

Number of bytes in b equal to target.

[Source: `std/simd.xo:292`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L292)

### bytes_eq_mask16 {#bytes_eq_mask16}

```xo
fn bytes_eq_mask16(b: Bytes, offset: Int, target: UInt8) -> Int
```

16-bit mask at b[offset..offset + 16] where bit k is 1 iff b[offset + k] == target.
Faults when offset \< 0 or offset + 16 > b.len().

[Source: `std/simd.xo:295`](https://github.com/xo-lang/xo/blob/main/std/simd.xo#L295)
