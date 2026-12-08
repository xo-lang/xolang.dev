---
title: "std/binary"
linkTitle: "binary"
description: "Go's encoding/binary byte orders and varints as pure functions on Bytes."
toc: true
module: "std/binary"
source: "https://github.com/xo-lang/xo/blob/main/std/binary.xo"
generated: "scripts/sync-content.py from `xo doc std/binary`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`BinaryErr`](#BinaryErr)
  - method [`BinaryErr.display`](#BinaryErr.display)
- fn [`u16_be`](#u16_be)
- fn [`u32_be`](#u32_be)
- fn [`u64_be`](#u64_be)
- fn [`u16_le`](#u16_le)
- fn [`u32_le`](#u32_le)
- fn [`u64_le`](#u64_le)
- fn [`get_u16_be`](#get_u16_be)
- fn [`get_u32_be`](#get_u32_be)
- fn [`get_u64_be`](#get_u64_be)
- fn [`get_u16_le`](#get_u16_le)
- fn [`get_u32_le`](#get_u32_le)
- fn [`get_u64_le`](#get_u64_le)
- fn [`get_i16_be`](#get_i16_be)
- fn [`get_i32_be`](#get_i32_be)
- fn [`get_i16_le`](#get_i16_le)
- fn [`get_i32_le`](#get_i32_le)
- fn [`uvarint`](#uvarint)
- fn [`varint`](#varint)
- fn [`get_uvarint`](#get_uvarint)
- fn [`get_varint`](#get_varint)
- fn [`f32_be`](#f32_be)
- fn [`f32_le`](#f32_le)
- fn [`f64_be`](#f64_be)
- fn [`f64_le`](#f64_le)
- fn [`get_f32_be`](#get_f32_be)
- fn [`get_f32_le`](#get_f32_le)
- fn [`get_f64_be`](#get_f64_be)
- fn [`get_f64_le`](#get_f64_le)
- fn [`bool_byte`](#bool_byte)
- fn [`get_bool`](#get_bool)
- fn [`ints_be`](#ints_be)
- fn [`ints_le`](#ints_le)
- fn [`get_uints_be`](#get_uints_be)
- fn [`get_uints_le`](#get_uints_le)
- fn [`get_ints_be`](#get_ints_be)
- fn [`get_ints_le`](#get_ints_le)
- fn [`f64s_be`](#f64s_be)
- fn [`f64s_le`](#f64s_le)
- fn [`get_f64s_be`](#get_f64s_be)
- fn [`get_f64s_le`](#get_f64s_le)
- fn [`bools`](#bools)
- fn [`get_bools`](#get_bools)
- fn [`words`](#words)
- fn [`short`](#short)
- fn [`check_size`](#check_size)
- fn [`check_at`](#check_at)
- fn [`swap16`](#swap16)
- fn [`swap32`](#swap32)
- fn [`swap64`](#swap64)
- fn [`le`](#le)
- fn [`be`](#be)
- fn [`signed`](#signed)

## Types

### BinaryErr {#BinaryErr}

```xo
pub enum BinaryErr {
  Eof
  UnexpectedEof
}
```

A list read that ran out of bytes (Go's binary.Read): Eof when no byte
was left at the start, UnexpectedEof when some but too few were.

[Source: `std/binary.xo:156`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L156)

#### BinaryErr.display {#BinaryErr.display}

```xo
pub fn (e: BinaryErr) display() -> Str
```

[Source: `std/binary.xo:161`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L161)

## Functions

### u16_be {#u16_be}

```xo
pub fn u16_be(n: Int) -> Bytes
```

The low 16 bits of n, big endian (2 bytes); also the 32 (4 bytes) and
64 bit (8 bytes) forms and little endian ones.

[Source: `std/binary.xo:18`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L18)

### u32_be {#u32_be}

```xo
pub fn u32_be(n: Int) -> Bytes
```

[Source: `std/binary.xo:20`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L20)

### u64_be {#u64_be}

```xo
pub fn u64_be(n: Int) -> Bytes
```

[Source: `std/binary.xo:22`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L22)

### u16_le {#u16_le}

```xo
pub fn u16_le(n: Int) -> Bytes
```

[Source: `std/binary.xo:24`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L24)

### u32_le {#u32_le}

```xo
pub fn u32_le(n: Int) -> Bytes
```

[Source: `std/binary.xo:26`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L26)

### u64_le {#u64_le}

```xo
pub fn u64_le(n: Int) -> Bytes
```

[Source: `std/binary.xo:28`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L28)

### get_u16_be {#get_u16_be}

```xo
pub fn get_u16_be(b: Bytes, at: Int) -> Int
```

The unsigned 16 bit value at byte at, big endian; faults when the
bytes run past the end. Also the 32 and 64 bit and little endian forms.

[Source: `std/binary.xo:32`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L32)

### get_u32_be {#get_u32_be}

```xo
pub fn get_u32_be(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:34`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L34)

### get_u64_be {#get_u64_be}

```xo
pub fn get_u64_be(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:36`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L36)

### get_u16_le {#get_u16_le}

```xo
pub fn get_u16_le(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:38`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L38)

### get_u32_le {#get_u32_le}

```xo
pub fn get_u32_le(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:43`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L43)

### get_u64_le {#get_u64_le}

```xo
pub fn get_u64_le(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:48`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L48)

### get_i16_be {#get_i16_be}

```xo
pub fn get_i16_be(b: Bytes, at: Int) -> Int
```

The same, sign extended (Go's int16(binary.BigEndian.Uint16(b))).

[Source: `std/binary.xo:55`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L55)

### get_i32_be {#get_i32_be}

```xo
pub fn get_i32_be(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:57`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L57)

### get_i16_le {#get_i16_le}

```xo
pub fn get_i16_le(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:59`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L59)

### get_i32_le {#get_i32_le}

```xo
pub fn get_i32_le(b: Bytes, at: Int) -> Int
```

[Source: `std/binary.xo:61`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L61)

### uvarint {#uvarint}

```xo
pub fn uvarint(n: Int) -> Bytes
```

n as an unsigned 64 bit word in the varint encoding (binary.AppendUvarint).

[Source: `std/binary.xo:64`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L64)

### varint {#varint}

```xo
pub fn varint(n: Int) -> Bytes
```

n zig-zag encoded (binary.AppendVarint).

[Source: `std/binary.xo:77`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L77)

### get_uvarint {#get_uvarint}

```xo
pub fn get_uvarint(b: Bytes, at: Int) -> (Int, Int)?
```

The value at byte at and the bytes it took; None when the input ends
first or the value overflows 64 bits (binary.Uvarint's n \<= 0).

[Source: `std/binary.xo:84`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L84)

### get_varint {#get_varint}

```xo
pub fn get_varint(b: Bytes, at: Int) -> (Int, Int)?
```

[Source: `std/binary.xo:109`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L109)

### f32_be {#f32_be}

```xo
pub fn f32_be(x: Float32) -> Bytes
```

x's binary32 bits, big endian (4 bytes); also f32_le, and f64_be and
f64_le for a Float's binary64 bits (8 bytes).

[Source: `std/binary.xo:126`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L126)

### f32_le {#f32_le}

```xo
pub fn f32_le(x: Float32) -> Bytes
```

[Source: `std/binary.xo:128`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L128)

### f64_be {#f64_be}

```xo
pub fn f64_be(x: Float) -> Bytes
```

[Source: `std/binary.xo:130`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L130)

### f64_le {#f64_le}

```xo
pub fn f64_le(x: Float) -> Bytes
```

[Source: `std/binary.xo:132`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L132)

### get_f32_be {#get_f32_be}

```xo
pub fn get_f32_be(b: Bytes, at: Int) -> Float32
```

The Float32 at byte at, big endian; faults as get_u32_be does. Also
get_f32_le, get_f64_be and get_f64_le.

[Source: `std/binary.xo:136`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L136)

### get_f32_le {#get_f32_le}

```xo
pub fn get_f32_le(b: Bytes, at: Int) -> Float32
```

[Source: `std/binary.xo:138`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L138)

### get_f64_be {#get_f64_be}

```xo
pub fn get_f64_be(b: Bytes, at: Int) -> Float
```

[Source: `std/binary.xo:140`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L140)

### get_f64_le {#get_f64_le}

```xo
pub fn get_f64_le(b: Bytes, at: Int) -> Float
```

[Source: `std/binary.xo:142`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L142)

### bool_byte {#bool_byte}

```xo
pub fn bool_byte(x: Bool) -> Bytes
```

One byte, 1 for true and 0 for false (Go's Write of a bool).

[Source: `std/binary.xo:145`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L145)

### get_bool {#get_bool}

```xo
pub fn get_bool(b: Bytes, at: Int) -> Bool
```

The byte at at as a Bool: 0 is false, any other value true (Go's Read
of a bool); faults past the end.

[Source: `std/binary.xo:149`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L149)

### ints_be {#ints_be}

```xo
pub fn ints_be(xs: List[Int], size: Int) -> Bytes
```

xs as size byte words (2, 4 or 8), each its low bits, big endian; also
ints_le. Go's Write of a []int16, []uint32, []int64 and the like.

[Source: `std/binary.xo:170`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L170)

### ints_le {#ints_le}

```xo
pub fn ints_le(xs: List[Int], size: Int) -> Bytes
```

[Source: `std/binary.xo:179`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L179)

### get_uints_be {#get_uints_be}

```xo
pub fn get_uints_be(b: Bytes, at: Int, n: Int, size: Int) -> List[Int] ! BinaryErr
```

n unsigned size byte words from byte at, big endian; also
get_uints_le, and get_ints_be and get_ints_le sign extended (an 8 byte
word is an Int either way). Go's Read into a slice: an Err when the
bytes run out (see BinaryErr), and at may be the end.

[Source: `std/binary.xo:192`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L192)

### get_uints_le {#get_uints_le}

```xo
pub fn get_uints_le(b: Bytes, at: Int, n: Int, size: Int) -> List[Int] ! BinaryErr
```

[Source: `std/binary.xo:196`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L196)

### get_ints_be {#get_ints_be}

```xo
pub fn get_ints_be(b: Bytes, at: Int, n: Int, size: Int) -> List[Int] ! BinaryErr
```

[Source: `std/binary.xo:200`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L200)

### get_ints_le {#get_ints_le}

```xo
pub fn get_ints_le(b: Bytes, at: Int, n: Int, size: Int) -> List[Int] ! BinaryErr
```

[Source: `std/binary.xo:204`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L204)

### f64s_be {#f64s_be}

```xo
pub fn f64s_be(xs: List[Float]) -> Bytes
```

xs as binary64 words, big endian; also f64s_le.

[Source: `std/binary.xo:209`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L209)

### f64s_le {#f64s_le}

```xo
pub fn f64s_le(xs: List[Float]) -> Bytes
```

[Source: `std/binary.xo:211`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L211)

### get_f64s_be {#get_f64s_be}

```xo
pub fn get_f64s_be(b: Bytes, at: Int, n: Int) -> List[Float] ! BinaryErr
```

n Floats from byte at, big endian; also get_f64s_le. Errs as
get_uints_be.

[Source: `std/binary.xo:215`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L215)

### get_f64s_le {#get_f64s_le}

```xo
pub fn get_f64s_le(b: Bytes, at: Int, n: Int) -> List[Float] ! BinaryErr
```

[Source: `std/binary.xo:219`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L219)

### bools {#bools}

```xo
pub fn bools(xs: List[Bool]) -> Bytes
```

xs one byte each (bool_byte).

[Source: `std/binary.xo:224`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L224)

### get_bools {#get_bools}

```xo
pub fn get_bools(b: Bytes, at: Int, n: Int) -> List[Bool] ! BinaryErr
```

n Bools from byte at (get_bool's rule); errs as get_uints_be.

[Source: `std/binary.xo:233`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L233)

### words {#words}

```xo
fn words(b: Bytes, at: Int, n: Int, size: Int, big: Bool, sign: Bool) -> List[Int] ! BinaryErr
```

[Source: `std/binary.xo:242`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L242)

### short {#short}

```xo
fn short(b: Bytes, at: Int, need: Int) -> () ! BinaryErr
```

Eof when no byte is left at at, UnexpectedEof when fewer than need
are (a negative at or n is a fault, as a get_ past the start).

[Source: `std/binary.xo:263`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L263)

### check_size {#check_size}

```xo
fn check_size(size: Int)
```

[Source: `std/binary.xo:275`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L275)

### check_at {#check_at}

```xo
fn check_at(b: Bytes, at: Int, size: Int)
```

[Source: `std/binary.xo:281`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L281)

### swap16 {#swap16}

```xo
fn swap16(n: Int) -> Int
```

[Source: `std/binary.xo:287`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L287)

### swap32 {#swap32}

```xo
fn swap32(n: Int) -> Int
```

[Source: `std/binary.xo:289`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L289)

### swap64 {#swap64}

```xo
fn swap64(n: Int) -> Int
```

[Source: `std/binary.xo:291`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L291)

### le {#le}

```xo
fn le(n: Int, size: Int) -> Bytes
```

[Source: `std/binary.xo:293`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L293)

### be {#be}

```xo
fn be(n: Int, size: Int) -> Bytes
```

[Source: `std/binary.xo:299`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L299)

### signed {#signed}

```xo
fn signed(v: Int, bits: Int) -> Int
```

[Source: `std/binary.xo:305`](https://github.com/xo-lang/xo/blob/main/std/binary.xo#L305)
