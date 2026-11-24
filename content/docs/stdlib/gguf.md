---
title: "std/gguf"
linkTitle: "gguf"
description: "The GGUF model file format (github.com/ggml-org/ggml, docs/gguf.md; versions 2 and 3, little endian): a header, typed metadata (the model's settings and its tokenizer), a table of tensors, then the tensors' bytes, aligned."
toc: true
module: "std/gguf"
source: "https://github.com/xo-lang/xo/blob/main/std/gguf.xo"
generated: "scripts/sync-content.py from `xo doc std/gguf`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`GgufErr`](#GgufErr)
  - method [`GgufErr.display`](#GgufErr.display)
- type [`Value`](#Value)
- type [`Tensor`](#Tensor)
  - method [`Tensor.count`](#Tensor.count)
- type [`File`](#File)
  - method [`File.get`](#File.get)
  - method [`File.region`](#File.region)
  - method [`File.str`](#File.str)
  - method [`File.int`](#File.int)
- type [`Cur`](#Cur)
  - method [`Cur.int`](#Cur.int)
  - method [`Cur.text`](#Cur.text)
  - method [`Cur.value`](#Cur.value)
- fn [`kind_info`](#kind_info)
- fn [`short`](#short)
- fn [`signed`](#signed)
- fn [`load`](#load)

## Types

### GgufErr {#GgufErr}

```xo
pub open enum GgufErr {
  Fs(e: FsErr)
  Format(msg: Str)
}
```

[Source: `std/gguf.xo:15`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L15)

#### GgufErr.display {#GgufErr.display}

```xo
pub fn (e: GgufErr) display() -> Str
```

[Source: `std/gguf.xo:20`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L20)

### Value {#Value}

```xo
pub enum Value {
  Int(n: Int)
  Num(x: Float)
  Bool(b: Bool)
  Str(s: Str)
  List(items: List[Value])
}
```

A metadata value. The file's eight integer types are Int (a uint64
from 2^63 up is negative), its two float types Num.

[Source: `std/gguf.xo:29`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L29)

### Tensor {#Tensor}

```xo
pub struct Tensor {
  pub name: Str
  pub kind: Int
  pub shape: List[Int]
  pub offset: Int
  pub size: Int
}
```

One tensor of a file. kind is the file's type number (kind_info names
it); shape is as stored, which is ggml's order: the reverse of the
order numpy and safetensors use.

[Source: `std/gguf.xo:40`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L40)

#### Tensor.count {#Tensor.count}

```xo
pub fn (t: Tensor) count() -> Int
```

The number of elements: the product of the shape (1 for a scalar).

[Source: `std/gguf.xo:49`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L49)

### File {#File}

```xo
pub struct File {
  pub version: Int
  pub alignment: Int
  pub metadata: Map[Str, Value]
  pub tensors: List[Tensor]
  index: Map[Str, Int]
  data: region.Region
}
```

An open file: its version, metadata, and tensors in the file's order.

[Source: `std/gguf.xo:58`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L58)

#### File.get {#File.get}

```xo
pub fn (f: File) get(name: Str) -> Tensor?
```

The tensor named name, or None.

[Source: `std/gguf.xo:309`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L309)

#### File.region {#File.region}

```xo
pub fn (f: File) region(t: Tensor) -> region.Region
```

A tensor's bytes, in place.

[Source: `std/gguf.xo:315`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L315)

#### File.str {#File.str}

```xo
pub fn (f: File) str(key: Str) -> Str?
```

A metadata string, or None when the key is missing or not a string.

[Source: `std/gguf.xo:318`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L318)

#### File.int {#File.int}

```xo
pub fn (f: File) int(key: Str) -> Int?
```

A metadata integer, or None.

[Source: `std/gguf.xo:326`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L326)

### Cur {#Cur}

```xo
struct Cur {
  r: region.Region
  at: Int
}
```

[Source: `std/gguf.xo:111`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L111)

#### Cur.int {#Cur.int}

```xo
fn (var c: Cur) int(n: Int, what: Str) -> Int ! GgufErr
```

[Source: `std/gguf.xo:120`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L120)

#### Cur.text {#Cur.text}

```xo
fn (var c: Cur) text(what: Str) -> Str ! GgufErr
```

[Source: `std/gguf.xo:129`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L129)

#### Cur.value {#Cur.value}

```xo
fn (var c: Cur) value(kind: Int) -> Value ! GgufErr
```

[Source: `std/gguf.xo:144`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L144)

## Functions

### kind_info {#kind_info}

```xo
pub fn kind_info(kind: Int) -> (Str, Int, Int)?
```

A tensor type's name, the elements in one block and the bytes of one
block (ggml's table: Q4_K is 256 elements in 144 bytes), or None for
a number this module does not know.

[Source: `std/gguf.xo:70`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L70)

### short {#short}

```xo
fn short(what: Str) -> GgufErr
```

[Source: `std/gguf.xo:116`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L116)

### signed {#signed}

```xo
fn signed(v: Int, bits: Int) -> Int
```

[Source: `std/gguf.xo:139`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L139)

### load {#load}

```xo
pub fn load(fs: Fs, path: Str) -> File ! GgufErr uses fs.read
```

Opens the file at path: header, metadata and tensor table read and
checked (every tensor's bytes inside the file), no tensor read.

[Source: `std/gguf.xo:180`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L180)
