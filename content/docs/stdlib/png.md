---
title: "std/png"
linkTitle: "png"
description: "Go's image/png, Decode, DecodeConfig and Encode, over whole buffers: the image Go decodes to for each color type and bit depth, and the bytes Go's encoder writes (std/compress at the same level)."
toc: true
module: "std/png"
source: "https://github.com/xo-lang/xo/blob/main/std/png.xo"
generated: "scripts/sync-content.py from `xo doc std/png`; edit the doc comments in the Xo repo, not this file"
---
83 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Config`](#Config)
- type [`Compression`](#Compression)
- type [`PngErr`](#PngErr)
  - method [`PngErr.display`](#PngErr.display)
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
  pub palette: List[Int] = []
}
```

The size and image type of a PNG (Go's image.Config). `palette` is
Go's ColorModel for a Paletted image: the PLTE chunk's entries (or as
many as a longer tRNS chunk names), one `0xRRGGBBAA` (not premultiplied)
each with the tRNS chunk's alpha; empty for any other model.

[Source: `std/png.xo:25`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L25)

### Compression {#Compression}

```xo
pub enum Compression {
  Default
  None
  Speed
  Best
} derive Eq
```

Go's png.CompressionLevel: Default (std/compress's default level), None,
Speed (compress level 1) or Best (level 9).

[Source: `std/png.xo:34`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L34)

### PngErr {#PngErr}

```xo
pub open enum PngErr {
  Format(msg: Str)
  Unsupported(msg: Str)
  Truncated
  Flate(msg: Str)
}
```

Go's errors: `png: invalid format: ...` (Format), `png: unsupported
feature: ...` (Unsupported), `unexpected EOF` (Truncated), and the
zlib reader's own errors, such as `zlib: invalid header` or `flate:
corrupt input before offset 12` (Flate); also Format for a PNG whose
header asks for more than max_pixels pixels, `image too large`.

[Source: `std/png.xo:46`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L46)

#### PngErr.display {#PngErr.display}

```xo
pub fn (e: PngErr) display() -> Str
```

[Source: `std/png.xo:53`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L53)

## Functions

### decode {#decode}

```xo
pub fn decode(data: Bytes, max_pixels: Int = 100000000) -> image.Image ! PngErr
```

Go's png.Decode: the image type depends on the color type (gray and
truecolor with a tRNS chunk, gray with alpha and truecolor with alpha
are NRGBA or NRGBA64; opaque truecolor is RGBA or RGBA64; gray is Gray or
Gray16; palettes are Paletted). Adam7 interlacing is read. A header over
max_pixels pixels is refused before anything is allocated (Go allocates
from the header).

[Source: `std/png.xo:70`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L70)

### decode_config {#decode_config}

```xo
pub fn decode_config(data: Bytes) -> Config ! PngErr
```

Go's png.DecodeConfig: the size and image type without the pixels.

[Source: `std/png.xo:76`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L76)

### encode {#encode}

```xo
pub fn encode(img0: image.Image, level: Compression = Compression.Default) -> Bytes ! PngErr
```

Go's png.Encoder.Encode: Gray is 8 bit gray, Gray16 16 bit gray, a
Paletted image of 2, 4, 16 or more colors is 1, 2, 4 or 8 bit palette
indexed (the palette's alpha goes in a tRNS chunk), RGBA and NRGBA are
8 bit truecolor when every pixel is opaque and truecolor with alpha
otherwise, RGBA64 and NRGBA64 likewise at 16 bits. The IDAT chunks hold
32,768 bytes of compressed data each. A sub image (a stride, or a corner
other than (0, 0)) is cropped first; CMYK and YCbCr are Unsupported (no
PNG layout). Faults when `pix` is not the size the width, height and
model say; Format for a size under 1 or a bad palette length.

[Source: `std/png.xo:91`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L91)
