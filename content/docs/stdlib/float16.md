---
title: "std/float16"
linkTitle: "float16"
description: "16 bit floats as their bits."
toc: true
module: "std/float16"
source: "https://github.com/xo-lang/xo/blob/main/std/float16.xo"
generated: "scripts/sync-content.py from `xo doc std/float16`; edit the doc comments in the Xo repo, not this file"
---
## Index

- fn [`half_bits`](#half_bits)
- fn [`bf16_bits`](#bf16_bits)
- fn [`bf16_value`](#bf16_value)
- fn [`half_value`](#half_value)
- fn [`half_values`](#half_values)
- fn [`bf16_values`](#bf16_values)
- fn [`half_list`](#half_list)
- fn [`bf16_list`](#bf16_list)
- fn [`narrow`](#narrow)

## Functions

### half_bits {#half_bits}

```xo
pub fn half_bits(x: Float) -> UInt16
```

x as the nearest binary16, as its bits.

[Source: `std/float16.xo:14`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L14)

### bf16_bits {#bf16_bits}

```xo
pub fn bf16_bits(x: Float) -> UInt16
```

x as the nearest bfloat16, as its bits.

[Source: `std/float16.xo:17`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L17)

### bf16_value {#bf16_value}

```xo
pub fn bf16_value(b: UInt16) -> Float32
```

A bfloat16's value (exact): its bits are the Float32's high half.

[Source: `std/float16.xo:32`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L32)

### half_value {#half_value}

```xo
pub fn half_value(b: UInt16) -> Float32
```

A binary16's value (exact; a signalling NaN becomes quiet).

[Source: `std/float16.xo:35`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L35)

### half_values {#half_values}

```xo
pub fn half_values(bs: List[UInt16]) -> List[Float32]
```

Each binary16 widened.

[Source: `std/float16.xo:63`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L63)

### bf16_values {#bf16_values}

```xo
pub fn bf16_values(bs: List[UInt16]) -> List[Float32]
```

Each bfloat16 widened.

[Source: `std/float16.xo:72`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L72)

### half_list {#half_list}

```xo
pub fn half_list(xs: List[Float32]) -> List[UInt16]
```

Each value narrowed to binary16.

[Source: `std/float16.xo:81`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L81)

### bf16_list {#bf16_list}

```xo
pub fn bf16_list(xs: List[Float32]) -> List[UInt16]
```

Each value narrowed to bfloat16.

[Source: `std/float16.xo:90`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L90)

### narrow {#narrow}

```xo
fn narrow(x: Float, mbits: Int, bias: Int) -> Int
```

[Source: `std/float16.xo:100`](https://github.com/xo-lang/xo/blob/main/std/float16.xo#L100)
