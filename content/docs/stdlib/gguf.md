---
title: "std/gguf"
linkTitle: "gguf"
description: "The GGUF model file format (github.com/ggml-org/ggml, docs/gguf.md; versions 2 and 3, little endian): a header, typed metadata (the model's settings and its tokenizer), a table of tensors, then the tensors' bytes, aligned."
toc: true
module: "std/gguf"
source: "https://github.com/xo-lang/xo/blob/main/std/gguf.xo"
generated: "scripts/sync-content.py from `xo doc std/gguf`; edit the doc comments in the Xo repo, not this file"
---
6 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`GgufErr`](#GgufErr)
  - method [`GgufErr.display`](#GgufErr.display)
- type [`Value`](#Value)
- type [`Tensor`](#Tensor)
  - method [`Tensor.count`](#Tensor.count)
- type [`File`](#File)
  - method [`File.get`](#File.get)
  - method [`File.data_start`](#File.data_start)
  - method [`File.region`](#File.region)
  - method [`File.str`](#File.str)
  - method [`File.int`](#File.int)
- fn [`kind_info`](#kind_info)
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
}
```

An open file: its version, metadata, and tensors in the file's order.

[Source: `std/gguf.xo:58`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L58)

#### File.get {#File.get}

```xo
pub fn (f: File) get(name: Str) -> Tensor?
```

The tensor named name, or None.

[Source: `std/gguf.xo:316`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L316)

#### File.data_start {#File.data_start}

```xo
pub fn (f: File) data_start() -> Int
```

The byte offset in the file where the tensor data starts: the end of
the tensor table rounded up to the alignment (the file's length when it
has no tensors). A tensor's bytes are at data_start() + its offset, for
a reader that reads them from the file rather than through region
(task #942).

[Source: `std/gguf.xo:326`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L326)

#### File.region {#File.region}

```xo
pub fn (f: File) region(t: Tensor) -> region.Region
```

A tensor's bytes, in place.

[Source: `std/gguf.xo:329`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L329)

#### File.str {#File.str}

```xo
pub fn (f: File) str(key: Str) -> Str?
```

A metadata string, or None when the key is missing or not a string.

[Source: `std/gguf.xo:332`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L332)

#### File.int {#File.int}

```xo
pub fn (f: File) int(key: Str) -> Int?
```

A metadata integer, or None.

[Source: `std/gguf.xo:340`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L340)

## Functions

### kind_info {#kind_info}

```xo
pub fn kind_info(kind: Int) -> (Str, Int, Int)?
```

A tensor type's name, the elements in one block and the bytes of one
block (ggml's table: Q4_K is 256 elements in 144 bytes), or None for
a number this module does not know.

[Source: `std/gguf.xo:71`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L71)

### load {#load}

```xo
pub fn load(fs: Fs, path: Str) -> File ! GgufErr uses fs.read
```

Opens the file at path: header, metadata and tensor table read and
checked (every tensor's bytes inside the file), no tensor read.

[Source: `std/gguf.xo:187`](https://github.com/xo-lang/xo/blob/main/std/gguf.xo#L187)
