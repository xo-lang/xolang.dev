---
title: "std/quant"
linkTitle: "quant"
description: "First-class FP8 types (`Float8E4M3`, `Float8E5M2`) and SIMD-accelerated packed sub-byte affine quantization (`Q4`, `Q5`, `Q8`) matching MLX / Safetensors / Qwen4 bit layouts."
toc: true
module: "std/quant"
source: "https://github.com/xo-lang/xo/blob/main/std/quant.xo"
generated: "scripts/sync-content.py from `xo doc std/quant`; edit the doc comments in the Xo repo, not this file"
---
1 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Float8E4M3`](#Float8E4M3)
  - method [`Float8E4M3.from_bits`](#Float8E4M3.from_bits)
  - method [`Float8E4M3.from_f32`](#Float8E4M3.from_f32)
  - method [`Float8E4M3.from_f64`](#Float8E4M3.from_f64)
  - method [`Float8E4M3.to_bits`](#Float8E4M3.to_bits)
  - method [`Float8E4M3.to_f32`](#Float8E4M3.to_f32)
  - method [`Float8E4M3.to_f64`](#Float8E4M3.to_f64)
  - method [`Float8E4M3.is_nan`](#Float8E4M3.is_nan)
  - method [`Float8E4M3.neg`](#Float8E4M3.neg)
  - method [`Float8E4M3.add`](#Float8E4M3.add)
  - method [`Float8E4M3.sub`](#Float8E4M3.sub)
  - method [`Float8E4M3.mul`](#Float8E4M3.mul)
  - method [`Float8E4M3.div`](#Float8E4M3.div)
- type [`Float8E5M2`](#Float8E5M2)
  - method [`Float8E5M2.from_bits`](#Float8E5M2.from_bits)
  - method [`Float8E5M2.from_f32`](#Float8E5M2.from_f32)
  - method [`Float8E5M2.from_f64`](#Float8E5M2.from_f64)
  - method [`Float8E5M2.to_bits`](#Float8E5M2.to_bits)
  - method [`Float8E5M2.to_f32`](#Float8E5M2.to_f32)
  - method [`Float8E5M2.to_f64`](#Float8E5M2.to_f64)
  - method [`Float8E5M2.is_nan`](#Float8E5M2.is_nan)
  - method [`Float8E5M2.is_inf`](#Float8E5M2.is_inf)
  - method [`Float8E5M2.neg`](#Float8E5M2.neg)
  - method [`Float8E5M2.add`](#Float8E5M2.add)
  - method [`Float8E5M2.sub`](#Float8E5M2.sub)
  - method [`Float8E5M2.mul`](#Float8E5M2.mul)
  - method [`Float8E5M2.div`](#Float8E5M2.div)
- type [`AffineQuantized`](#AffineQuantized)
- fn [`e4m3_bits`](#e4m3_bits)
- fn [`e4m3_value`](#e4m3_value)
- fn [`e4m3_to_f32`](#e4m3_to_f32)
- fn [`f32_to_e4m3`](#f32_to_e4m3)
- fn [`e5m2_bits`](#e5m2_bits)
- fn [`e5m2_value`](#e5m2_value)
- fn [`e5m2_to_f32`](#e5m2_to_f32)
- fn [`f32_to_e5m2`](#f32_to_e5m2)
- fn [`packed_row_bytes`](#packed_row_bytes)
- fn [`pack_q4`](#pack_q4)
- fn [`unpack_q4`](#unpack_q4)
- fn [`pack_q5`](#pack_q5)
- fn [`unpack_q5`](#unpack_q5)
- fn [`pack_q8`](#pack_q8)
- fn [`unpack_q8`](#unpack_q8)
- fn [`quantize_affine`](#quantize_affine)
- fn [`quantize_affine_f64`](#quantize_affine_f64)
- fn [`dequantize_affine`](#dequantize_affine)
- fn [`dequantize_affine_f64`](#dequantize_affine_f64)
- fn [`quantize_affine_ndarray`](#quantize_affine_ndarray)
- fn [`dequantize_affine_ndarray`](#dequantize_affine_ndarray)

## Types

### Float8E4M3 {#Float8E4M3}

```xo
pub struct Float8E4M3 {
  pub bits: UInt8
}
```

OCP FP8 E4M3FN floating-point value stored as its 8-bit representation.

[Source: `std/quant.xo:17`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L17)

#### Float8E4M3.from_bits {#Float8E4M3.from_bits}

```xo
pub fn (static: Float8E4M3) from_bits(b: UInt8) -> Float8E4M3
```

[Source: `std/quant.xo:81`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L81)

#### Float8E4M3.from_f32 {#Float8E4M3.from_f32}

```xo
pub fn (static: Float8E4M3) from_f32(x: Float32) -> Float8E4M3
```

[Source: `std/quant.xo:82`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L82)

#### Float8E4M3.from_f64 {#Float8E4M3.from_f64}

```xo
pub fn (static: Float8E4M3) from_f64(x: Float) -> Float8E4M3
```

[Source: `std/quant.xo:83`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L83)

#### Float8E4M3.to_bits {#Float8E4M3.to_bits}

```xo
pub fn (x: Float8E4M3) to_bits() -> UInt8
```

[Source: `std/quant.xo:84`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L84)

#### Float8E4M3.to_f32 {#Float8E4M3.to_f32}

```xo
pub fn (x: Float8E4M3) to_f32() -> Float32
```

[Source: `std/quant.xo:85`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L85)

#### Float8E4M3.to_f64 {#Float8E4M3.to_f64}

```xo
pub fn (x: Float8E4M3) to_f64() -> Float
```

[Source: `std/quant.xo:86`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L86)

#### Float8E4M3.is_nan {#Float8E4M3.is_nan}

```xo
pub fn (x: Float8E4M3) is_nan() -> Bool
```

[Source: `std/quant.xo:87`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L87)

#### Float8E4M3.neg {#Float8E4M3.neg}

```xo
pub fn (x: Float8E4M3) neg() -> Float8E4M3
```

[Source: `std/quant.xo:88`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L88)

#### Float8E4M3.add {#Float8E4M3.add}

```xo
pub fn (x: Float8E4M3) add(y: Float8E4M3) -> Float8E4M3
```

[Source: `std/quant.xo:89`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L89)

#### Float8E4M3.sub {#Float8E4M3.sub}

```xo
pub fn (x: Float8E4M3) sub(y: Float8E4M3) -> Float8E4M3
```

[Source: `std/quant.xo:90`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L90)

#### Float8E4M3.mul {#Float8E4M3.mul}

```xo
pub fn (x: Float8E4M3) mul(y: Float8E4M3) -> Float8E4M3
```

[Source: `std/quant.xo:91`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L91)

#### Float8E4M3.div {#Float8E4M3.div}

```xo
pub fn (x: Float8E4M3) div(y: Float8E4M3) -> Float8E4M3
```

[Source: `std/quant.xo:92`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L92)

### Float8E5M2 {#Float8E5M2}

```xo
pub struct Float8E5M2 {
  pub bits: UInt8
}
```

IEEE/OCP FP8 E5M2 floating-point value stored as its 8-bit representation.

[Source: `std/quant.xo:118`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L118)

#### Float8E5M2.from_bits {#Float8E5M2.from_bits}

```xo
pub fn (static: Float8E5M2) from_bits(b: UInt8) -> Float8E5M2
```

[Source: `std/quant.xo:191`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L191)

#### Float8E5M2.from_f32 {#Float8E5M2.from_f32}

```xo
pub fn (static: Float8E5M2) from_f32(x: Float32) -> Float8E5M2
```

[Source: `std/quant.xo:192`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L192)

#### Float8E5M2.from_f64 {#Float8E5M2.from_f64}

```xo
pub fn (static: Float8E5M2) from_f64(x: Float) -> Float8E5M2
```

[Source: `std/quant.xo:193`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L193)

#### Float8E5M2.to_bits {#Float8E5M2.to_bits}

```xo
pub fn (x: Float8E5M2) to_bits() -> UInt8
```

[Source: `std/quant.xo:194`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L194)

#### Float8E5M2.to_f32 {#Float8E5M2.to_f32}

```xo
pub fn (x: Float8E5M2) to_f32() -> Float32
```

[Source: `std/quant.xo:195`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L195)

#### Float8E5M2.to_f64 {#Float8E5M2.to_f64}

```xo
pub fn (x: Float8E5M2) to_f64() -> Float
```

[Source: `std/quant.xo:196`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L196)

#### Float8E5M2.is_nan {#Float8E5M2.is_nan}

```xo
pub fn (x: Float8E5M2) is_nan() -> Bool
```

[Source: `std/quant.xo:197`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L197)

#### Float8E5M2.is_inf {#Float8E5M2.is_inf}

```xo
pub fn (x: Float8E5M2) is_inf() -> Bool
```

[Source: `std/quant.xo:198`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L198)

#### Float8E5M2.neg {#Float8E5M2.neg}

```xo
pub fn (x: Float8E5M2) neg() -> Float8E5M2
```

[Source: `std/quant.xo:199`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L199)

#### Float8E5M2.add {#Float8E5M2.add}

```xo
pub fn (x: Float8E5M2) add(y: Float8E5M2) -> Float8E5M2
```

[Source: `std/quant.xo:200`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L200)

#### Float8E5M2.sub {#Float8E5M2.sub}

```xo
pub fn (x: Float8E5M2) sub(y: Float8E5M2) -> Float8E5M2
```

[Source: `std/quant.xo:201`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L201)

#### Float8E5M2.mul {#Float8E5M2.mul}

```xo
pub fn (x: Float8E5M2) mul(y: Float8E5M2) -> Float8E5M2
```

[Source: `std/quant.xo:202`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L202)

#### Float8E5M2.div {#Float8E5M2.div}

```xo
pub fn (x: Float8E5M2) div(y: Float8E5M2) -> Float8E5M2
```

[Source: `std/quant.xo:203`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L203)

### AffineQuantized {#AffineQuantized}

```xo
pub struct AffineQuantized {
  pub weight: Bytes
  pub scales: Bytes
  pub biases: Bytes
  pub d_out: Int
  pub d_in: Int
  pub bits: Int
  pub group_size: Int
}
```

Packed affine-quantized 2D weight matrix (`w ≈ q * scale + bias`, BF16
per-group scales and biases, little-endian packed Q4 / Q5 / Q8 rows).

[Source: `std/quant.xo:229`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L229)

## Functions

### e4m3_bits {#e4m3_bits}

```xo
pub fn e4m3_bits(x: Float) -> UInt8
```

Converts a 64-bit Float to its nearest OCP FP8 E4M3FN bit pattern
(round-to-nearest-even; finite overflow saturates to +/-448.0; Inf/NaN -> NaN).

[Source: `std/quant.xo:23`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L23)

### e4m3_value {#e4m3_value}

```xo
pub fn e4m3_value(b: UInt8) -> Float32
```

Widens an OCP FP8 E4M3FN bit pattern to its exact `Float32` value.

[Source: `std/quant.xo:59`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L59)

### e4m3_to_f32 {#e4m3_to_f32}

```xo
pub fn e4m3_to_f32(raw: Bytes) -> List[Float32]
```

Bulk-widens packed FP8 E4M3FN bytes to `List[Float32]`.

[Source: `std/quant.xo:95`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L95)

### f32_to_e4m3 {#f32_to_e4m3}

```xo
pub fn f32_to_e4m3(xs: List[Float32]) -> Bytes
```

Bulk-narrows `List[Float32]` to packed FP8 E4M3FN bytes.

[Source: `std/quant.xo:104`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L104)

### e5m2_bits {#e5m2_bits}

```xo
pub fn e5m2_bits(x: Float) -> UInt8
```

Converts a 64-bit Float to its nearest IEEE/OCP FP8 E5M2 bit pattern
(single rounding, round-to-nearest-even).

[Source: `std/quant.xo:124`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L124)

### e5m2_value {#e5m2_value}

```xo
pub fn e5m2_value(b: UInt8) -> Float32
```

Widens an IEEE/OCP FP8 E5M2 bit pattern to its exact `Float32` value.

[Source: `std/quant.xo:166`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L166)

### e5m2_to_f32 {#e5m2_to_f32}

```xo
pub fn e5m2_to_f32(raw: Bytes) -> List[Float32]
```

Bulk-widens packed FP8 E5M2 bytes to `List[Float32]`.

[Source: `std/quant.xo:206`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L206)

### f32_to_e5m2 {#f32_to_e5m2}

```xo
pub fn f32_to_e5m2(xs: List[Float32]) -> Bytes
```

Bulk-narrows `List[Float32]` to packed FP8 E5M2 bytes.

[Source: `std/quant.xo:215`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L215)

### packed_row_bytes {#packed_row_bytes}

```xo
pub fn packed_row_bytes(d_in: Int, bits: Int) -> Int ! Str
```

Number of packed bytes per row for `d_in` elements at `bits` (4, 5, or 8).

[Source: `std/quant.xo:253`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L253)

### pack_q4 {#pack_q4}

```xo
pub fn pack_q4(qs: List[Int]) -> Bytes ! Str
```

Packs 4-bit unsigned codes (`0..15`, even count) into little-endian nibbles
(2 values per byte, matching MLX/Qwen4 Q4 `uint32` layout).

[Source: `std/quant.xo:268`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L268)

### unpack_q4 {#unpack_q4}

```xo
pub fn unpack_q4(raw: Bytes, count: Int) -> List[Int] ! Str
```

Unpacks little-endian 4-bit nibbles into `count` integer codes (`0..15`).

[Source: `std/quant.xo:284`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L284)

### pack_q5 {#pack_q5}

```xo
pub fn pack_q5(qs: List[Int]) -> Bytes ! Str
```

Packs 5-bit unsigned codes (`0..31`, multiple of 8) into 5-byte chunks
(8 values -> 40 bits little-endian, matching MLX/Qwen4 Q5 layout).

[Source: `std/quant.xo:299`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L299)

### unpack_q5 {#unpack_q5}

```xo
pub fn unpack_q5(raw: Bytes, count: Int) -> List[Int] ! Str
```

Unpacks 5-byte chunks into `count` 5-bit unsigned codes (`0..31`).

[Source: `std/quant.xo:324`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L324)

### pack_q8 {#pack_q8}

```xo
pub fn pack_q8(qs: List[Int]) -> Bytes
```

Packs 8-bit unsigned codes (`0..255`) into raw bytes.

[Source: `std/quant.xo:347`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L347)

### unpack_q8 {#unpack_q8}

```xo
pub fn unpack_q8(raw: Bytes, count: Int) -> List[Int] ! Str
```

Unpacks raw bytes into `count` 8-bit unsigned codes (`0..255`).

[Source: `std/quant.xo:356`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L356)

### quantize_affine {#quantize_affine}

```xo
pub fn quantize_affine(w: List[Float32], d_out: Int, d_in: Int, bits: Int, group_size: Int = 64) -> AffineQuantized ! Str
```

Quantizes a `[d_out, d_in]` Float32 weight matrix into packed MLX/Qwen4
affine `Q4` / `Q5` / `Q8` representation with BF16 per-group scales/biases.

[Source: `std/quant.xo:369`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L369)

### quantize_affine_f64 {#quantize_affine_f64}

```xo
pub fn quantize_affine_f64(w: List[Float], d_out: Int, d_in: Int, bits: Int, group_size: Int = 64) -> AffineQuantized ! Str
```

Quantizes a `[d_out, d_in]` Float64 weight list into packed affine Q4/Q5/Q8.

[Source: `std/quant.xo:445`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L445)

### dequantize_affine {#dequantize_affine}

```xo
pub fn dequantize_affine(w_raw: Bytes, s_raw: Bytes, b_raw: Bytes, d_out: Int, d_in: Int, bits: Int, group_size: Int = 64) -> List[Float32] ! Str
```

Dequantizes packed MLX/Qwen4 affine `Q4` / `Q5` / `Q8` bytes with BF16
scales and biases into a contiguous `List[Float32]` using `std/simd.F32x4`.

[Source: `std/quant.xo:455`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L455)

### dequantize_affine_f64 {#dequantize_affine_f64}

```xo
pub fn dequantize_affine_f64(w_raw: Bytes, s_raw: Bytes, b_raw: Bytes, d_out: Int, d_in: Int, bits: Int, group_size: Int = 64) -> List[Float] ! Str
```

Dequantizes packed affine Q4/Q5/Q8 bytes into a `List[Float]` (Float64).

[Source: `std/quant.xo:551`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L551)

### quantize_affine_ndarray {#quantize_affine_ndarray}

```xo
pub fn quantize_affine_ndarray(w: ndarray.NdArray[Float32], bits: Int, group_size: Int = 64) -> AffineQuantized ! Str
```

Quantizes a rank-2 `NdArray[Float32]` into packed affine Q4/Q5/Q8.

[Source: `std/quant.xo:561`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L561)

### dequantize_affine_ndarray {#dequantize_affine_ndarray}

```xo
pub fn dequantize_affine_ndarray(q: AffineQuantized) -> ndarray.NdArray[Float32] ! Str
```

Dequantizes an `AffineQuantized` weight into a rank-2 `NdArray[Float32]`.

[Source: `std/quant.xo:569`](https://github.com/xo-lang/xo/blob/main/std/quant.xo#L569)
