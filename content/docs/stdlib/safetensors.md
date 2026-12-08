---
title: "std/safetensors"
linkTitle: "safetensors"
description: "The safetensors file format (github.com/huggingface/ safetensors, \"Format\"): 8 bytes of little endian header length, a JSON header naming each tensor's dtype, shape and byte range, then the tensors' bytes."
toc: true
module: "std/safetensors"
source: "https://github.com/xo-lang/xo/blob/main/std/safetensors.xo"
generated: "scripts/sync-content.py from `xo doc std/safetensors`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`MAX_HEADER`](#MAX_HEADER)
- type [`SafetensorsErr`](#SafetensorsErr)
  - method [`SafetensorsErr.display`](#SafetensorsErr.display)
- type [`Tensor`](#Tensor)
  - method [`Tensor.count`](#Tensor.count)
- type [`File`](#File)
  - method [`File.get`](#File.get)
  - method [`File.region`](#File.region)
  - method [`File.mapped`](#File.mapped)
  - method [`File.floats`](#File.floats)
- fn [`elem_bits`](#elem_bits)
- fn [`elem_size`](#elem_size)
- fn [`load`](#load)
- fn [`tensor_of`](#tensor_of)
- fn [`align`](#align)
- fn [`quoted`](#quoted)

## Constants

### MAX_HEADER {#MAX_HEADER}

```xo
pub const MAX_HEADER: Int = 100000000
```

The largest header load accepts (the reference reader's limit).

[Source: `std/safetensors.xo:19`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L19)

## Types

### SafetensorsErr {#SafetensorsErr}

```xo
pub open enum SafetensorsErr {
  Fs(e: FsErr)
  Format(msg: Str)
}
```

[Source: `std/safetensors.xo:21`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L21)

#### SafetensorsErr.display {#SafetensorsErr.display}

```xo
pub fn (e: SafetensorsErr) display() -> Str
```

[Source: `std/safetensors.xo:26`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L26)

### Tensor {#Tensor}

```xo
pub struct Tensor {
  pub name: Str
  pub dtype: Str
  pub shape: List[Int]
  pub offset: Int
  pub size: Int
}
```

One tensor of a file: its dtype as the file names it ("F32", "BF16",
"I64", ...), its shape, and where its bytes lie after the header.

[Source: `std/safetensors.xo:35`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L35)

#### Tensor.count {#Tensor.count}

```xo
pub fn (t: Tensor) count() -> Int
```

The number of elements: the product of the shape (1 for a scalar).

[Source: `std/safetensors.xo:44`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L44)

### File {#File}

```xo
pub struct File {
  pub tensors: List[Tensor]
  pub metadata: Map[Str, Str]
  index: Map[Str, Int]
  data: region.Region
  path: Str
  start: Int
}
```

An open file: its tensors in the header's order and its metadata.

[Source: `std/safetensors.xo:53`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L53)

#### File.get {#File.get}

```xo
pub fn (f: File) get(name: Str) -> Tensor?
```

The tensor named name, or None.

[Source: `std/safetensors.xo:209`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L209)

#### File.region {#File.region}

```xo
pub fn (f: File) region(t: Tensor) -> region.Region
```

A tensor's bytes, in place.

[Source: `std/safetensors.xo:215`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L215)

#### File.mapped {#File.mapped}

```xo
pub fn (f: File) mapped(fs: Fs, t: Tensor) -> Bytes ! SafetensorsErr uses fs.read
```

A tensor's bytes from a mapping of its own, which goes away with the
Bytes: a loader that hands each tensor on and drops it keeps one
tensor's pages in memory, where region's stay until the File goes. An
error for a tensor of 4 GiB or more.

[Source: `std/safetensors.xo:221`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L221)

#### File.floats {#File.floats}

```xo
pub fn (f: File) floats(t: Tensor) -> List[Float32] ! SafetensorsErr
```

A tensor's values as Float32 (one copy), from F32, F16, BF16, F8_E4M3,
or F8_E5M2. An error for another dtype, or for one of 4 GiB or more
(take it a part at a time through region).

[Source: `std/safetensors.xo:231`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L231)

## Functions

### elem_bits {#elem_bits}

```xo
pub fn elem_bits(dtype: Str) -> Int?
```

The bits of one element of a dtype, or None for a name the format
does not have: the reference's Dtype, with the 4 and 6 bit
microscaling floats (F4, F6_E2M3, F6_E3M2) and the 8 bit floats
(F8_E5M2, F8_E4M3, F8_E8M0, F8_E4M3FNUZ, F8_E5M2FNUZ).

[Source: `std/safetensors.xo:67`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L67)

### elem_size {#elem_size}

```xo
pub fn elem_size(dtype: Str) -> Int?
```

The bytes of one element of a dtype, or None for a name the format
does not have and for F4 and F6, whose elements are not whole bytes
(elem_bits gives theirs).

[Source: `std/safetensors.xo:82`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L82)

### load {#load}

```xo
pub fn load(fs: Fs, path: Str) -> File ! SafetensorsErr uses fs.read
```

Opens the file at path: the header parsed and checked (every tensor's
byte range inside the file and equal to its shape times its element
size), no tensor read.

[Source: `std/safetensors.xo:90`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L90)

### tensor_of {#tensor_of}

```xo
fn tensor_of(name: Str, t: json.Value, limit: Int) -> Tensor ! SafetensorsErr
```

[Source: `std/safetensors.xo:155`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L155)

### align {#align}

```xo
pub fn align(fs: Fs, src: Str, dst: Str, to: Int) -> Int ! SafetensorsErr uses (fs.read, fs.write)
```

Writes src's tensors to dst with each one's bytes starting at a file
offset that is a multiple of to (a power of two such as 64): what a
loader that hands tensors on in place needs, since a tensor otherwise
starts wherever the one before ended (a 4 byte element at an odd
address). The file stays a valid safetensors file: the header is
padded with spaces, and each gap is covered by a U8 tensor named
`__pad_N`. The count of those. Tensors keep their order and bytes.

[Source: `std/safetensors.xo:266`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L266)

### quoted {#quoted}

```xo
fn quoted(s: Str) -> Str
```

[Source: `std/safetensors.xo:324`](https://github.com/xo-lang/xo/blob/main/std/safetensors.xo#L324)
