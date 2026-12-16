---
title: "std/jpeg"
linkTitle: "jpeg"
description: "Go's image/jpeg Decode and DecodeConfig over whole buffers: baseline and progressive JPEG, every chroma subsampling Go supports, restart intervals, Adobe CMYK, YCCK and RGB, with Go's integer IDCT, so the decoded planes are the bytes Go's decoder returns."
toc: true
module: "std/jpeg"
source: "https://github.com/xo-lang/xo/blob/main/std/jpeg.xo"
generated: "scripts/sync-content.py from `xo doc std/jpeg`; edit the doc comments in the Xo repo, not this file"
---
91 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Config`](#Config)
- type [`JpegErr`](#JpegErr)
  - method [`JpegErr.display`](#JpegErr.display)
- fn [`decode`](#decode)
- fn [`decode_config`](#decode_config)
- fn [`encode`](#encode)

## Types

### Config {#Config}

```xo
pub struct Config {
  pub width: Int
  pub height: Int
  pub model: image.Model
}
```

The size and image type of a JPEG (Go's image.Config).

[Source: `std/jpeg.xo:24`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L24)

### JpegErr {#JpegErr}

```xo
pub open enum JpegErr {
  Format(msg: Str)
  Unsupported(msg: Str)
  Truncated
  Encode(msg: Str)
}
```

Go's errors: `invalid JPEG format: ...` (Format), `unsupported JPEG
feature: ...` (Unsupported) and `unexpected EOF` (Truncated); Encode is
Go's `jpeg: image is too large to encode` (decision 0510); also Format
for a JPEG whose frame header asks for more than max_pixels pixels,
`image too large`.

[Source: `std/jpeg.xo:35`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L35)

#### JpegErr.display {#JpegErr.display}

```xo
pub fn (e: JpegErr) display() -> Str
```

[Source: `std/jpeg.xo:42`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L42)

## Functions

### decode {#decode}

```xo
pub fn decode(data: Bytes, max_pixels: Int = 100000000) -> image.Image ! JpegErr
```

Go's jpeg.Decode. A header over max_pixels pixels is refused before
anything is allocated (Go allocates from the header).

[Source: `std/jpeg.xo:53`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L53)

### decode_config {#decode_config}

```xo
pub fn decode_config(data: Bytes) -> Config ! JpegErr
```

Go's jpeg.DecodeConfig: the size and image type without the pixels.

[Source: `std/jpeg.xo:60`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L60)

### encode {#encode}

```xo
pub fn encode(img0: image.Image, quality: Int = 75) -> Bytes ! JpegErr
```

Go's jpeg.Encode with `Options{Quality: quality}` (decision 0510): baseline
4:2:0 (one component for Gray), the standard Huffman tables, the quality
scaled quantization tables, Go's integer forward DCT, so the bytes are the
bytes Go writes. Gray, YCbCr (any subsample ratio), RGBA (Go's image.RGBA
fast path: premultiplied, alpha ignored) and CMYK inputs; `quality` is
clamped to 1..100. A width or height of 65,536 or more is
`JpegErr.Encode`; planes that do not match the size are a fault.

[Source: `std/jpeg.xo:88`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L88)
