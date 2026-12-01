---
title: "std/png"
linkTitle: "png"
description: "Go's image/png, Decode, DecodeConfig and Encode, over whole buffers: the image Go decodes to for each color type and bit depth, and the bytes Go's encoder writes (std/compress at the same level)."
toc: true
module: "std/png"
source: "https://github.com/xo-lang/xo/blob/main/std/png.xo"
generated: "scripts/sync-content.py from `xo doc std/png`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CT_GRAY`](#CT_GRAY)
- const [`CT_TRUE`](#CT_TRUE)
- const [`CT_PAL`](#CT_PAL)
- const [`CT_GRAYA`](#CT_GRAYA)
- const [`CT_TRUEA`](#CT_TRUEA)
- const [`CB_G1`](#CB_G1)
- const [`CB_G2`](#CB_G2)
- const [`CB_G4`](#CB_G4)
- const [`CB_G8`](#CB_G8)
- const [`CB_GA8`](#CB_GA8)
- const [`CB_TC8`](#CB_TC8)
- const [`CB_P1`](#CB_P1)
- const [`CB_P2`](#CB_P2)
- const [`CB_P4`](#CB_P4)
- const [`CB_P8`](#CB_P8)
- const [`CB_TCA8`](#CB_TCA8)
- const [`CB_G16`](#CB_G16)
- const [`CB_GA16`](#CB_GA16)
- const [`CB_TC16`](#CB_TC16)
- const [`CB_TCA16`](#CB_TCA16)
- const [`FT_NONE`](#FT_NONE)
- const [`FT_SUB`](#FT_SUB)
- const [`FT_UP`](#FT_UP)
- const [`FT_AVERAGE`](#FT_AVERAGE)
- const [`FT_PAETH`](#FT_PAETH)
- const [`DS_START`](#DS_START)
- const [`DS_IHDR`](#DS_IHDR)
- const [`DS_PLTE`](#DS_PLTE)
- const [`DS_TRNS`](#DS_TRNS)
- const [`DS_IDAT`](#DS_IDAT)
- const [`DS_IEND`](#DS_IEND)
- const [`FL_LBASE`](#FL_LBASE)
- const [`FL_LEXT`](#FL_LEXT)
- const [`FL_DBASE`](#FL_DBASE)
- const [`FL_DEXT`](#FL_DEXT)
- const [`FL_ORDER`](#FL_ORDER)
- const [`HEADER`](#HEADER)
- type [`Model`](#Model)
  - method [`Model.bytes_per_pixel`](#Model.bytes_per_pixel)
- type [`Image`](#Image)
  - method [`Image.at`](#Image.at)
- type [`Config`](#Config)
- type [`Compression`](#Compression)
- type [`PngErr`](#PngErr)
  - method [`PngErr.display`](#PngErr.display)
- type [`Dec`](#Dec)
- type [`Pass`](#Pass)
- type [`FlBits`](#FlBits)
  - method [`FlBits.get`](#FlBits.get)
  - method [`FlBits.sym`](#FlBits.sym)
- type [`FlCode`](#FlCode)
- fn [`image`](#image)
- fn [`decode`](#decode)
- fn [`decode_config`](#decode_config)
- fn [`encode`](#encode)
- fn [`cb_paletted`](#cb_paletted)
- fn [`cb_true_color`](#cb_true_color)
- fn [`bits_per_pixel`](#bits_per_pixel)
- fn [`format_err`](#format_err)
- fn [`unsupported`](#unsupported)
- fn [`model_bytes`](#model_bytes)
- fn [`zeros`](#zeros)
- fn [`min_int`](#min_int)
- fn [`abs_int`](#abs_int)
- fn [`paeth`](#paeth)
- fn [`be32`](#be32)
- fn [`have`](#have)
- fn [`check_crc`](#check_crc)
- fn [`parse_ihdr`](#parse_ihdr)
- fn [`parse_plte`](#parse_plte)
- fn [`parse_trns`](#parse_trns)
- fn [`pass_geometry`](#pass_geometry)
- fn [`pass_size`](#pass_size)
- fn [`model_of`](#model_of)
- fn [`expected_size`](#expected_size)
- fn [`read_pass`](#read_pass)
- fn [`convert_row`](#convert_row)
- fn [`merge_pass`](#merge_pass)
- fn [`palette_of`](#palette_of)
- fn [`partial_inflate`](#partial_inflate)
- fn [`fl_code`](#fl_code)
- fn [`go_clean_flush`](#go_clean_flush)
- fn [`decode_image`](#decode_image)
- fn [`stream_ran_out`](#stream_ran_out)
- fn [`decode_rows`](#decode_rows)
- fn [`dec_new`](#dec_new)
- fn [`walk`](#walk)
- fn [`put_u32`](#put_u32)
- fn [`write_chunk`](#write_chunk)
- fn [`abs8`](#abs8)
- fn [`model_cb`](#model_cb)
- fn [`is_opaque`](#is_opaque)
- fn [`level_of`](#level_of)
- fn [`choose_filter`](#choose_filter)
- fn [`fill_row`](#fill_row)

## Constants

### CT_GRAY {#CT_GRAY}

```xo
const CT_GRAY: Int = 0
```

[Source: `std/png.xo:323`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L323)

### CT_TRUE {#CT_TRUE}

```xo
const CT_TRUE: Int = 2
```

[Source: `std/png.xo:325`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L325)

### CT_PAL {#CT_PAL}

```xo
const CT_PAL: Int = 3
```

[Source: `std/png.xo:327`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L327)

### CT_GRAYA {#CT_GRAYA}

```xo
const CT_GRAYA: Int = 4
```

[Source: `std/png.xo:329`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L329)

### CT_TRUEA {#CT_TRUEA}

```xo
const CT_TRUEA: Int = 6
```

[Source: `std/png.xo:331`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L331)

### CB_G1 {#CB_G1}

```xo
const CB_G1: Int = 1
```

[Source: `std/png.xo:333`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L333)

### CB_G2 {#CB_G2}

```xo
const CB_G2: Int = 2
```

[Source: `std/png.xo:335`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L335)

### CB_G4 {#CB_G4}

```xo
const CB_G4: Int = 3
```

[Source: `std/png.xo:337`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L337)

### CB_G8 {#CB_G8}

```xo
const CB_G8: Int = 4
```

[Source: `std/png.xo:339`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L339)

### CB_GA8 {#CB_GA8}

```xo
const CB_GA8: Int = 5
```

[Source: `std/png.xo:341`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L341)

### CB_TC8 {#CB_TC8}

```xo
const CB_TC8: Int = 6
```

[Source: `std/png.xo:343`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L343)

### CB_P1 {#CB_P1}

```xo
const CB_P1: Int = 7
```

[Source: `std/png.xo:345`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L345)

### CB_P2 {#CB_P2}

```xo
const CB_P2: Int = 8
```

[Source: `std/png.xo:347`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L347)

### CB_P4 {#CB_P4}

```xo
const CB_P4: Int = 9
```

[Source: `std/png.xo:349`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L349)

### CB_P8 {#CB_P8}

```xo
const CB_P8: Int = 10
```

[Source: `std/png.xo:351`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L351)

### CB_TCA8 {#CB_TCA8}

```xo
const CB_TCA8: Int = 11
```

[Source: `std/png.xo:353`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L353)

### CB_G16 {#CB_G16}

```xo
const CB_G16: Int = 12
```

[Source: `std/png.xo:355`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L355)

### CB_GA16 {#CB_GA16}

```xo
const CB_GA16: Int = 13
```

[Source: `std/png.xo:357`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L357)

### CB_TC16 {#CB_TC16}

```xo
const CB_TC16: Int = 14
```

[Source: `std/png.xo:359`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L359)

### CB_TCA16 {#CB_TCA16}

```xo
const CB_TCA16: Int = 15
```

[Source: `std/png.xo:361`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L361)

### FT_NONE {#FT_NONE}

```xo
const FT_NONE: Int = 0
```

[Source: `std/png.xo:363`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L363)

### FT_SUB {#FT_SUB}

```xo
const FT_SUB: Int = 1
```

[Source: `std/png.xo:365`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L365)

### FT_UP {#FT_UP}

```xo
const FT_UP: Int = 2
```

[Source: `std/png.xo:367`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L367)

### FT_AVERAGE {#FT_AVERAGE}

```xo
const FT_AVERAGE: Int = 3
```

[Source: `std/png.xo:369`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L369)

### FT_PAETH {#FT_PAETH}

```xo
const FT_PAETH: Int = 4
```

[Source: `std/png.xo:371`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L371)

### DS_START {#DS_START}

```xo
const DS_START: Int = 0
```

The decoding stages (the order the chunks may come in).

[Source: `std/png.xo:374`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L374)

### DS_IHDR {#DS_IHDR}

```xo
const DS_IHDR: Int = 1
```

[Source: `std/png.xo:376`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L376)

### DS_PLTE {#DS_PLTE}

```xo
const DS_PLTE: Int = 2
```

[Source: `std/png.xo:378`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L378)

### DS_TRNS {#DS_TRNS}

```xo
const DS_TRNS: Int = 3
```

[Source: `std/png.xo:380`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L380)

### DS_IDAT {#DS_IDAT}

```xo
const DS_IDAT: Int = 4
```

[Source: `std/png.xo:382`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L382)

### DS_IEND {#DS_IEND}

```xo
const DS_IEND: Int = 5
```

[Source: `std/png.xo:384`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L384)

### FL_LBASE {#FL_LBASE}

```xo
const FL_LBASE: List[Int] = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258]
```

[Source: `std/png.xo:1153`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1153)

### FL_LEXT {#FL_LEXT}

```xo
const FL_LEXT: List[Int] = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
```

[Source: `std/png.xo:1154`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1154)

### FL_DBASE {#FL_DBASE}

```xo
const FL_DBASE: List[Int] = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577]
```

[Source: `std/png.xo:1155`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1155)

### FL_DEXT {#FL_DEXT}

```xo
const FL_DEXT: List[Int] = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
```

[Source: `std/png.xo:1156`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1156)

### FL_ORDER {#FL_ORDER}

```xo
const FL_ORDER: List[Int] = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
```

[Source: `std/png.xo:1157`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1157)

### HEADER {#HEADER}

```xo
const HEADER: Bytes = b"\x89PNG\r\n\x1a\n"
```

[Source: `std/png.xo:1442`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1442)

## Types

### Model {#Model}

```xo
pub enum Model {
  Gray
  Gray16
  Paletted
  RGBA
  NRGBA
  RGBA64
  NRGBA64
} derive Eq, Display
```

The image types image/png decodes to and encodes, each with Go's pix
layout (rows of `width * bytes` with no padding):
Gray (1 byte a pixel), Gray16 (2, big endian), Paletted (1, an index
into `palette`), RGBA (4, alpha premultiplied; decode makes it from
opaque truecolor, so alpha is 255), NRGBA (4, not premultiplied),
RGBA64 (8, big endian 16 bit channels, premultiplied), NRGBA64 (8).

[Source: `std/png.xo:26`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L26)

#### Model.bytes_per_pixel {#Model.bytes_per_pixel}

```xo
pub fn (m: Model) bytes_per_pixel() -> Int
```

The bytes of one pixel: 1, 2, 4 or 8.

[Source: `std/png.xo:95`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L95)

### Image {#Image}

```xo
pub struct Image {
  pub width: Int
  pub height: Int
  pub model: Model
  pub pix: Bytes
  pub palette: List[Int] = []
}
```

A raster image. `pix` has `width * height * bytes per pixel` bytes;
`palette` is only for Paletted, one `0xRRGGBBAA` (not premultiplied)
per index, at most 256.

[Source: `std/png.xo:39`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L39)

#### Image.at {#Image.at}

```xo
pub fn (img: Image) at(x: Int, y: Int) -> Int
```

The pixel at (x, y) as `0xRRGGBBAA`, 8 bits a channel and not
premultiplied (Go's color.NRGBAModel on At(x, y), then the high byte of
each channel); a Paletted index past the palette reads as 0. Faults
for a point outside the image.

[Source: `std/png.xo:101`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L101)

### Config {#Config}

```xo
pub struct Config {
  pub width: Int
  pub height: Int
  pub model: Model
}
```

The size and image type of a PNG (Go's image.Config; the palette is
not read).

[Source: `std/png.xo:49`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L49)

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

[Source: `std/png.xo:57`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L57)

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

[Source: `std/png.xo:69`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L69)

#### PngErr.display {#PngErr.display}

```xo
pub fn (e: PngErr) display() -> Str
```

[Source: `std/png.xo:76`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L76)

### Dec {#Dec}

```xo
struct Dec {
  w: Int = 0
  h: Int = 0
  depth: Int = 0
  cb: Int = 0
  interlace: Int = 0
  stage: Int = 0
  palette: List[Int] = []
  npal: Int = 0
  use_t: Bool = false
  transparent: List[Int] = [0, 0, 0, 0, 0, 0]
}
```

The decoder's state while the chunks are read.

[Source: `std/png.xo:458`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L458)

### Pass {#Pass}

```xo
struct Pass {
  pix: Bytes
  max_index: Int
}
```

One decoded pass: its size, pix bytes, and the highest palette index
it used plus one.

[Source: `std/png.xo:724`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L724)

### FlBits {#FlBits}

```xo
struct FlBits {
  d: Bytes
  pos: Int
  b: Int
  nb: Int
}
```

The bits of a deflate stream, least significant first, for
go_clean_flush: get gives -1 once the data runs out.

[Source: `std/png.xo:1080`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1080)

#### FlBits.get {#FlBits.get}

```xo
fn (var r: FlBits) get(n: Int) -> Int
```

[Source: `std/png.xo:1087`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1087)

#### FlBits.sym {#FlBits.sym}

```xo
fn (var r: FlBits) sym(c: FlCode) -> Int
```

The next symbol of code c, a bit at a time; -1 when the data runs out
or the bits are no code.

[Source: `std/png.xo:1132`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1132)

### FlCode {#FlCode}

```xo
struct FlCode {
  counts: List[Int]
  syms: List[Int]
}
```

A canonical Huffman code: how many codes of each length, and the
symbols in code order (RFC 1951 3.2.2).

[Source: `std/png.xo:1105`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1105)

## Functions

### image {#image}

```xo
pub fn image(width: Int, height: Int, model: Model) -> Image
```

A zeroed image of the model (pix all 0; a Paletted one has an empty
palette, set it before `encode`). Faults for a width or height under 1.

[Source: `std/png.xo:87`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L87)

### decode {#decode}

```xo
pub fn decode(data: Bytes, max_pixels: Int = 100000000) -> Image ! PngErr
```

Go's png.Decode: the image type depends on the color type (gray and
truecolor with a tRNS chunk, gray with alpha and truecolor with alpha
are NRGBA or NRGBA64; opaque truecolor is RGBA or RGBA64; gray is Gray or
Gray16; palettes are Paletted). Adam7 interlacing is read. A header over
max_pixels pixels is refused before anything is allocated (Go allocates
from the header).

[Source: `std/png.xo:173`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L173)

### decode_config {#decode_config}

```xo
pub fn decode_config(data: Bytes) -> Config ! PngErr
```

Go's png.DecodeConfig: the size and image type without the pixels.

[Source: `std/png.xo:179`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L179)

### encode {#encode}

```xo
pub fn encode(img: Image, level: Compression = Compression.Default) -> Bytes ! PngErr
```

Go's png.Encoder.Encode: Gray is 8 bit gray, Gray16 16 bit gray, a
Paletted image of 2, 4, 16 or more colors is 1, 2, 4 or 8 bit palette
indexed (the palette's alpha goes in a tRNS chunk), RGBA and NRGBA are
8 bit truecolor when every pixel is opaque and truecolor with alpha
otherwise, RGBA64 and NRGBA64 likewise at 16 bits. The IDAT chunks hold
32,768 bytes of compressed data each. Faults when `pix` is not the size
the width, height and model say; Format for a size under 1 or a bad
palette length.

[Source: `std/png.xo:192`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L192)

### cb_paletted {#cb_paletted}

```xo
fn cb_paletted(cb: Int) -> Bool
```

[Source: `std/png.xo:386`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L386)

### cb_true_color {#cb_true_color}

```xo
fn cb_true_color(cb: Int) -> Bool
```

[Source: `std/png.xo:388`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L388)

### bits_per_pixel {#bits_per_pixel}

```xo
fn bits_per_pixel(cb: Int, depth: Int) -> Int
```

[Source: `std/png.xo:390`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L390)

### format_err {#format_err}

```xo
fn format_err(msg: Str) -> PngErr
```

[Source: `std/png.xo:412`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L412)

### unsupported {#unsupported}

```xo
fn unsupported(msg: Str) -> PngErr
```

[Source: `std/png.xo:414`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L414)

### model_bytes {#model_bytes}

```xo
fn model_bytes(m: Model) -> Int
```

[Source: `std/png.xo:416`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L416)

### zeros {#zeros}

```xo
fn zeros(n: Int) -> Bytes
```

[Source: `std/png.xo:428`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L428)

### min_int {#min_int}

```xo
fn min_int(a: Int, b: Int) -> Int
```

[Source: `std/png.xo:430`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L430)

### abs_int {#abs_int}

```xo
fn abs_int(x: Int) -> Int
```

[Source: `std/png.xo:432`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L432)

### paeth {#paeth}

```xo
fn paeth(a: Int, b: Int, c: Int) -> Int
```

[Source: `std/png.xo:434`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L434)

### be32 {#be32}

```xo
fn be32(b: Bytes, at: Int) -> Int
```

[Source: `std/png.xo:473`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L473)

### have {#have}

```xo
fn have(data: Bytes, at: Int, n: Int) -> Bool
```

Whether n bytes are there from at on.

[Source: `std/png.xo:476`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L476)

### check_crc {#check_crc}

```xo
fn check_crc(data: Bytes, ts: Int, length: Int) -> () ! PngErr
```

The checksum of the chunk whose type starts at ts and whose data is
length bytes long, against the four bytes after it.

[Source: `std/png.xo:480`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L480)

### parse_ihdr {#parse_ihdr}

```xo
fn parse_ihdr(var d: Dec, data: Bytes, at: Int, length: Int, max_pixels: Int) -> () ! PngErr
```

[Source: `std/png.xo:489`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L489)

### parse_plte {#parse_plte}

```xo
fn parse_plte(var d: Dec, data: Bytes, at: Int, length: Int) -> () ! PngErr
```

[Source: `std/png.xo:581`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L581)

### parse_trns {#parse_trns}

```xo
fn parse_trns(var d: Dec, data: Bytes, at: Int, length: Int) -> () ! PngErr
```

[Source: `std/png.xo:605`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L605)

### pass_geometry {#pass_geometry}

```xo
fn pass_geometry(pass: Int) -> (Int, Int, Int, Int)
```

The Adam7 passes: x factor, y factor, x offset, y offset.

[Source: `std/png.xo:655`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L655)

### pass_size {#pass_size}

```xo
fn pass_size(d: Dec, pass: Int) -> (Int, Int)
```

The size of pass `pass` of an image (the whole image when it is not
interlaced; pass 0 then).

[Source: `std/png.xo:674`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L674)

### model_of {#model_of}

```xo
fn model_of(cb: Int, use_t: Bool) -> Model
```

The image type a decoded color type gives.

[Source: `std/png.xo:683`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L683)

### expected_size {#expected_size}

```xo
fn expected_size(d: Dec) -> Int
```

What the decompressed data of the image has to come to: a filter byte
and the packed pixels of each row of each pass.

[Source: `std/png.xo:707`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L707)

### read_pass {#read_pass}

```xo
fn read_pass(d: Dec, raw: Bytes, off0: Int, width: Int, height: Int) -> (Pass, Int) ! PngErr
```

Reads one pass from raw at off: row after row, unfiltered and converted
to the pix layout of the model (readImagePass). Returns the pass and the
offset after it.

[Source: `std/png.xo:732`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L732)

### convert_row {#convert_row}

```xo
fn convert_row(d: Dec, c: List[UInt8], ro: Int, width: Int, var out: BytesBuilder) -> Int
```

Converts one unfiltered row to the pix layout of the decoded model and
appends it; returns the highest palette index plus one it used (0 for
other types).

[Source: `std/png.xo:830`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L830)

### merge_pass {#merge_pass}

```xo
fn merge_pass(var dst: BytesBuilder, w: Int, mbytes: Int, src: Bytes, pass: Int, pw: Int, ph: Int)
```

Copies the pixels of pass `pass` into the full size image.

[Source: `std/png.xo:996`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L996)

### palette_of {#palette_of}

```xo
fn palette_of(d: Dec, len: Int) -> List[Int]
```

[Source: `std/png.xo:1017`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1017)

### partial_inflate {#partial_inflate}

```xo
fn partial_inflate(zdata: Bytes, max: Int) -> Bytes
```

What zdata inflates to before its first error, read in growing pieces
(the whole buffer at once gives nothing for a stream that fails late).

[Source: `std/png.xo:1027`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1027)

### fl_code {#fl_code}

```xo
fn fl_code(lens: List[Int]) -> FlCode
```

[Source: `std/png.xo:1110`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1110)

### go_clean_flush {#go_clean_flush}

```xo
fn go_clean_flush(zdata: Bytes) -> Int
```

Go's compress/flate hands its reader the output at a clean flush: an
empty stored block, the end of the final block, a full 32 KB window
(inflate.go's readFlush calls), else only with the error that stops it.
go_clean_flush walks the deflate stream of zdata (after its 2 byte zlib
header) as Go reads it and gives the output count at the last clean
flush before the stream stops (the data runs out or is not deflate).
Only decode_image's rare one-byte-past case calls it.

[Source: `std/png.xo:1166`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1166)

### decode_image {#decode_image}

```xo
fn decode_image(d: Dec, zdata: Bytes) -> Image ! PngErr
```

Decodes the image whose IDAT data is zdata (decode). Go reads the rows
as the data inflates, so a bad row comes before a later flate error;
the whole buffer is inflated at once and only a stream that fails is
read again for the rows before its error.

[Source: `std/png.xo:1329`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1329)

### stream_ran_out {#stream_ran_out}

```xo
fn stream_ran_out(zdata: Bytes, max: Int) -> Bool
```

Whether the zlib stream zdata runs out of data before its end (Go's
inflater would ask for more), not ends or fails on its own.

[Source: `std/png.xo:1380`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1380)

### decode_rows {#decode_rows}

```xo
fn decode_rows(d: Dec, raw: Bytes) -> Image ! PngErr
```

[Source: `std/png.xo:1387`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1387)

### dec_new {#dec_new}

```xo
fn dec_new() -> Dec
```

[Source: `std/png.xo:1434`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1434)

### walk {#walk}

```xo
fn walk(data: Bytes, config_only: Bool, max_pixels: Int) -> (Dec, Image?) ! PngErr
```

The chunks (parseChunk): returns the decoder state and, when decoding,
the image.

[Source: `std/png.xo:1446`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1446)

### put_u32 {#put_u32}

```xo
fn put_u32(var b: BytesBuilder, v: Int)
```

[Source: `std/png.xo:1625`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1625)

### write_chunk {#write_chunk}

```xo
fn write_chunk(var out: BytesBuilder, name: Bytes, payload: Bytes)
```

One chunk: length, type, data and the checksum of type and data.

[Source: `std/png.xo:1628`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1628)

### abs8 {#abs8}

```xo
fn abs8(d: Int) -> Int
```

[Source: `std/png.xo:1635`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1635)

### model_cb {#model_cb}

```xo
fn model_cb(img: Image, opaque: Bool) -> Int
```

[Source: `std/png.xo:1637`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1637)

### is_opaque {#is_opaque}

```xo
fn is_opaque(img: Image) -> Bool
```

Whether every pixel is opaque (writer.go opaque).

[Source: `std/png.xo:1661`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1661)

### level_of {#level_of}

```xo
fn level_of(l: Compression) -> compress.Level
```

[Source: `std/png.xo:1690`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1690)

### choose_filter {#choose_filter}

```xo
fn choose_filter(var c: List[UInt8], p: List[UInt8], n: Int, bpp: Int) -> Int
```

Chooses the filter of the current row and leaves the filtered rows in
c (five rows of n bytes, in c[t * n + i]); the row at 0 is the
unfiltered one. Returns the filter (writer.go filter).

[Source: `std/png.xo:1702`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1702)

### fill_row {#fill_row}

```xo
fn fill_row(img: Image, cb: Int, y: Int, var c: List[UInt8], n: Int)
```

Row y of the image as the bytes of its color type, into c[0..n).

[Source: `std/png.xo:1791`](https://github.com/xo-lang/xo/blob/main/std/png.xo#L1791)
