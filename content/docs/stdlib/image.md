---
title: "std/image"
linkTitle: "image"
description: "Go's image and image/color over one Image: the pixel models of std/png and std/jpeg in one enum, Go's exact integer color conversions, and the accessors a decoder's output needs."
toc: true
module: "std/image"
source: "https://github.com/xo-lang/xo/blob/main/std/image.xo"
generated: "scripts/sync-content.py from `xo doc std/image`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`PLAN9_COLORS`](#PLAN9_COLORS)
- type [`Subsample`](#Subsample)
- type [`Rect`](#Rect)
- type [`Color`](#Color)
  - method [`Color.gray`](#Color.gray)
  - method [`Color.gray16`](#Color.gray16)
  - method [`Color.nrgba`](#Color.nrgba)
  - method [`Color.alpha`](#Color.alpha)
  - method [`Color.alpha16`](#Color.alpha16)
  - method [`Color.rgba`](#Color.rgba)
  - method [`Color.nrgba64`](#Color.nrgba64)
  - method [`Color.cmyk`](#Color.cmyk)
  - method [`Color.ycbcr`](#Color.ycbcr)
  - method [`Color.nycbcra`](#Color.nycbcra)
- type [`Model`](#Model)
  - method [`Model.bytes_per_pixel`](#Model.bytes_per_pixel)
- type [`Image`](#Image)
  - method [`Image.nrgba_at`](#Image.nrgba_at)
  - method [`Image.at`](#Image.at)
  - method [`Image.convert`](#Image.convert)
  - method [`Image.set`](#Image.set)
  - method [`Image.canvas`](#Image.canvas)
  - method [`Image.sub_image`](#Image.sub_image)
  - method [`Image.crop`](#Image.crop)
  - method [`Image.to_rgba`](#Image.to_rgba)
  - method [`Image.to_nrgba`](#Image.to_nrgba)
  - method [`Image.chroma_width`](#Image.chroma_width)
  - method [`Image.chroma_height`](#Image.chroma_height)
  - method [`Image.draw`](#Image.draw)
  - method [`Image.draw_mask`](#Image.draw_mask)
  - method [`Image.fill`](#Image.fill)
  - method [`Image.scale`](#Image.scale)
  - method [`Image.floyd_steinberg`](#Image.floyd_steinberg)
- type [`Canvas`](#Canvas)
  - method [`Canvas.set`](#Canvas.set)
  - method [`Canvas.at`](#Canvas.at)
  - method [`Canvas.freeze`](#Canvas.freeze)
- type [`Op`](#Op)
- type [`Kernel`](#Kernel)
- type [`Distrib`](#Distrib)
- fn [`from_gray`](#from_gray)
- fn [`from_gray16`](#from_gray16)
- fn [`from_alpha`](#from_alpha)
- fn [`from_alpha16`](#from_alpha16)
- fn [`from_rgba`](#from_rgba)
- fn [`from_rgba64`](#from_rgba64)
- fn [`from_nrgba64`](#from_nrgba64)
- fn [`from_cmyk`](#from_cmyk)
- fn [`from_ycbcr`](#from_ycbcr)
- fn [`from_nycbcra`](#from_nycbcra)
- fn [`black`](#black)
- fn [`white`](#white)
- fn [`transparent`](#transparent)
- fn [`opaque`](#opaque)
- fn [`palette_index`](#palette_index)
- fn [`palette_convert`](#palette_convert)
- fn [`rgb_to_ycbcr`](#rgb_to_ycbcr)
- fn [`ycbcr_to_rgb`](#ycbcr_to_rgb)
- fn [`rgb_to_cmyk`](#rgb_to_cmyk)
- fn [`cmyk_to_rgb`](#cmyk_to_rgb)
- fn [`from_nrgba`](#from_nrgba)
- fn [`web_safe`](#web_safe)
- fn [`plan9`](#plan9)
- fn [`blank`](#blank)
- fn [`clamp16`](#clamp16)
- fn [`nrgba_color`](#nrgba_color)
- fn [`nrgba64_color`](#nrgba64_color)
- fn [`ycc_color`](#ycc_color)
- fn [`ycc_clamp`](#ycc_clamp)
- fn [`chroma_index`](#chroma_index)
- fn [`cwidth`](#cwidth)
- fn [`sq_diff`](#sq_diff)
- fn [`store_color`](#store_color)
- fn [`model_bpp`](#model_bpp)
- fn [`image_convert_all`](#image_convert_all)
- fn [`imax`](#imax)
- fn [`imin`](#imin)
- fn [`pix_off`](#pix_off)
- fn [`draw_src_color`](#draw_src_color)
- fn [`draw_px`](#draw_px)
- fn [`div65535`](#div65535)
- fn [`div255`](#div255)
- fn [`draw_rgba_rows`](#draw_rgba_rows)
- fn [`draw_clip`](#draw_clip)
- fn [`fs_clamp`](#fs_clamp)
- fn [`draw_clip_mask`](#draw_clip_mask)
- fn [`draw_general`](#draw_general)
- fn [`kern_support`](#kern_support)
- fn [`kern_at`](#kern_at)
- fn [`new_distrib`](#new_distrib)
- fn [`ftou`](#ftou)
- fn [`image_opaque`](#image_opaque)
- fn [`abl_tap`](#abl_tap)
- fn [`abl_pos`](#abl_pos)
- fn [`abl_pixel`](#abl_pixel)
- fn [`draw_px_at`](#draw_px_at)
- fn [`draw_rgba_rows_over`](#draw_rgba_rows_over)

## Constants

### PLAN9_COLORS {#PLAN9_COLORS}

```xo
const PLAN9_COLORS: List[Int] = [
  255,
  17663,
  35071,
  52479,
  4456703,
  4474111,
  4491519,
  4508927,
  8913151,
  8930559,
  8947967,
  8965375,
  13369599,
  13387007,
  13404415,
  13421823,
  14540287,
  286331391,
  22015,
  39423,
  56831,
  5570815,
  5592575,
  5020159,
  4840959,
  10027263,
  10046719,
  10066431,
  9690623,
  14483711,
  14502399,
  14521343,
  15638271,
  15658751,
  572662527,
  26367,
  43775,
  61183,
  6684927,
  6711039,
  5614335,
  5238527,
  11141375,
  11163135,
  11184895,
  10415871,
  15597823,
  15618047,
  16733695,
  16755455,
  16777215,
  858993663,
  30719,
  48127,
  65535,
  7799039,
  7829503,
  6142975,
  5636095,
  12255487,
  12279295,
  12303359,
  11206655,
  16711935,
  1140868351,
  1140885759,
  1140903167,
  1145307391,
  1145324799,
  1145342207,
  1145359615,
  1149763839,
  1149781247,
  1149798655,
  1149816063,
  1154220287,
  1154237695,
  1154255103,
  1154272511,
  1140850943,
  1426063615,
  1426085375,
  1275107839,
  1224793599,
  1431634175,
  1431655935,
  1280088575,
  1229577727,
  1285095679,
  1285115135,
  1285134847,
  1234427391,
  1239220479,
  1239239167,
  1239258111,
  1239277055,
  1341058815,
  1711276287,
  1711302399,
  1426107135,
  1325461247,
  1717960959,
  1717987071,
  1431677695,
  1330638591,
  1437204735,
  1437226495,
  1437248255,
  1335815935,
  1340997887,
  1341018111,
  1341038335,
  1442818815,
  1442840575,
  1996488959,
  1996519423,
  1560329215,
  1426128895,
  2004287743,
  2004318207,
  1566424063,
  1431699455,
  1572536575,
  1572560383,
  1572584447,
  1437270015,
  1442775295,
  1442797055,
  2281736447,
  2281753855,
  2286158079,
  2286175487,
  2286192895,
  2286210303,
  2290614527,
  2290631935,
  2290649343,
  2290666751,
  2295070975,
  2295088383,
  2295105791,
  2295123199,
  2281701631,
  2281719039,
  2566933759,
  2566953471,
  2466307583,
  2571895039,
  2571914495,
  2571934207,
  2471091711,
  2576941311,
  2576960767,
  2576980479,
  2475941375,
  2480734463,
  2480753151,
  2480772095,
  2480791039,
  2566914303,
  2852126975,
  2852148735,
  2852170495,
  2650861311,
  2857697535,
  2857719295,
  2857741055,
  2656038655,
  2863268095,
  2863289855,
  2863311615,
  2661215999,
  2666397951,
  2666418175,
  2666438399,
  2666458879,
  2868903935,
  3137339647,
  3137363455,
  3137387519,
  2852192255,
  3143434495,
  3143458303,
  3143482367,
  2857762815,
  3149594879,
  3149618687,
  3149642751,
  2863333375,
  2868838655,
  2868860415,
  2868882175,
  3422604543,
  3427008767,
  3427026175,
  3427043583,
  3427060991,
  3431465215,
  3431482623,
  3431500031,
  3431517439,
  3435921663,
  3435939071,
  3435956479,
  3435973887,
  3422552319,
  3422569727,
  3422587135,
  3707802623,
  3707821567,
  3712549119,
  3712567807,
  3712586751,
  3712605695,
  3717398783,
  3717417471,
  3717436415,
  3717455359,
  3722248447,
  3722267135,
  3722286079,
  3722305023,
  3707764991,
  3707783679,
  3992997887,
  3993018111,
  3993038591,
  3998155007,
  3998175231,
  3998195455,
  3998215935,
  4003332351,
  4003352575,
  4003372799,
  4003393279,
  4008575231,
  4008595455,
  4008615679,
  4008636159,
  3992977663,
  4278190335,
  4278212095,
  4278233855,
  4278255615,
  4283760895,
  4283782655,
  4283804415,
  4283826175,
  4289331455,
  4289353215,
  4289374975,
  4289396735,
  4294902015,
  4294923775,
  4294945535,
  4294967295,
]
```

Go's palette.Plan9 (image/color/palette, Copyright 2009 The Go Authors, BSD-style license).

[Source: `std/image.xo:1036`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1036)

## Types

### Subsample {#Subsample}

```xo
pub enum Subsample {
  S444
  S440
  S422
  S420
  S411
  S410
} derive Eq, Display
```

Go's image.YCbCrSubsampleRatio: how the chroma planes are subsampled
against luma (4:4:4 none, 4:4:0 vertical, 4:2:2 horizontal, 4:2:0 both,
4:1:1 horizontal by 4, 4:1:0 horizontal by 4 and vertical by 2).
std/jpeg's Subsample is this type.

[Source: `std/image.xo:17`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L17)

### Rect {#Rect}

```xo
pub struct Rect {
  pub x0: Int
  pub y0: Int
  pub x1: Int
  pub y1: Int
} derive Eq
```

Go's image.Rectangle: x0 \<= x \< x1 and y0 \<= y \< y1.

[Source: `std/image.xo:27`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L27)

### Color {#Color}

```xo
pub struct Color {
  pub r: Int
  pub g: Int
  pub b: Int
  pub a: Int
} derive Eq
```

Go's color.Color.RGBA(): 16 bit channels, alpha premultiplied (each of
r, g and b is at most a).

[Source: `std/image.xo:36`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L36)

#### Color.gray {#Color.gray}

```xo
pub fn (c: Color) gray() -> Int
```

Go's color.GrayModel: the 8 bit luma of c, (19595 r + 38470 g + 7471 b +
1\<\<15) >> 24 over the 16 bit premultiplied channels.

[Source: `std/image.xo:85`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L85)

#### Color.gray16 {#Color.gray16}

```xo
pub fn (c: Color) gray16() -> Int
```

Go's color.Gray16Model: the same sum >> 16.

[Source: `std/image.xo:88`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L88)

#### Color.nrgba {#Color.nrgba}

```xo
pub fn (c: Color) nrgba() -> Int
```

Go's color.NRGBAModel: 8 bit channels, not premultiplied, as 0xRRGGBBAA.

[Source: `std/image.xo:91`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L91)

#### Color.alpha {#Color.alpha}

```xo
pub fn (c: Color) alpha() -> Int
```

Go's color.AlphaModel: the 8 bit alpha.

[Source: `std/image.xo:107`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L107)

#### Color.alpha16 {#Color.alpha16}

```xo
pub fn (c: Color) alpha16() -> Int
```

Go's color.Alpha16Model: the 16 bit alpha.

[Source: `std/image.xo:110`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L110)

#### Color.rgba {#Color.rgba}

```xo
pub fn (c: Color) rgba() -> (Int, Int, Int, Int)
```

Go's color.RGBAModel: 8 bit premultiplied (r, g, b, a).

[Source: `std/image.xo:113`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L113)

#### Color.nrgba64 {#Color.nrgba64}

```xo
pub fn (c: Color) nrgba64() -> (Int, Int, Int, Int)
```

Go's color.NRGBA64Model: 16 bit (r, g, b, a), not premultiplied.

[Source: `std/image.xo:116`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L116)

#### Color.cmyk {#Color.cmyk}

```xo
pub fn (c: Color) cmyk() -> (Int, Int, Int, Int)
```

Go's color.CMYKModel: (c, m, y, k), alpha ignored.

[Source: `std/image.xo:129`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L129)

#### Color.ycbcr {#Color.ycbcr}

```xo
pub fn (c: Color) ycbcr() -> (Int, Int, Int)
```

Go's color.YCbCrModel: (y, cb, cr), alpha ignored.

[Source: `std/image.xo:132`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L132)

#### Color.nycbcra {#Color.nycbcra}

```xo
pub fn (c: Color) nycbcra() -> (Int, Int, Int, Int)
```

Go's color.NYCbCrAModel: (y, cb, cr, a), the color divided by alpha.

[Source: `std/image.xo:135`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L135)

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
  CMYK
  YCbCr
} derive Eq, Display
```

The pixel models of image/png and image/jpeg, with Go's layouts:
Gray (1 byte), Gray16 (2, big endian), Paletted (1, an index),
RGBA (4, premultiplied), NRGBA (4), RGBA64 (8, big endian), NRGBA64 (8),
CMYK (4, 255 is full ink) and YCbCr (the planes `y`, `cb` and `cr`).

[Source: `std/image.xo:47`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L47)

#### Model.bytes_per_pixel {#Model.bytes_per_pixel}

```xo
pub fn (m: Model) bytes_per_pixel() -> Int
```

The bytes of one pixel of a pix model: Gray 1, Gray16 2, Paletted 1,
RGBA 4, NRGBA 4, RGBA64 8, NRGBA64 8, CMYK 4; 0 for YCbCr.

[Source: `std/image.xo:616`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L616)

### Image {#Image}

```xo
pub struct Image {
  pub width: Int
  pub height: Int
  pub model: Model
  pub pix: Bytes = b""
  pub stride: Int = 0
  pub palette: List[Int] = []
  pub min_x: Int = 0
  pub min_y: Int = 0
  pub y: Bytes = b""
  pub cb: Bytes = b""
  pub cr: Bytes = b""
  pub y_stride: Int = 0
  pub c_stride: Int = 0
  pub subsample: Subsample = Subsample.S444
}
```

A raster image whose top left pixel is (`min_x`, `min_y`) (Go's
Rect().Min; 0, 0 for a decoded image) and whose size is `width` by
`height`. `pix` holds rows of `stride` bytes; a view made by
`sub_image` keeps the parent's stride. `palette` is for Paletted, one
`0xRRGGBBAA` (not premultiplied) per index. A YCbCr image keeps its samples
in the planes `y`, `cb` and `cr` (rows of `y_stride` and `c_stride` bytes,
0 for tight rows; the chroma subsampled by `subsample`) and `pix` is empty.

[Source: `std/image.xo:66`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L66)

#### Image.nrgba_at {#Image.nrgba_at}

```xo
pub fn (im: Image) nrgba_at(x: Int, y: Int) -> Int
```

Go's color.NRGBAModel.Convert(At(x, y)) as `0xRRGGBBAA`: an NRGBA
pixel and a palette entry (kept as NRGBA words) come back exactly, as
Go returns a color.NRGBA unchanged; every other model goes through
`at(x, y).nrgba()`, which can lose one in a channel at low alpha
(std/png's `Image.at` before 0.58).

[Source: `std/image.xo:286`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L286)

#### Image.at {#Image.at}

```xo
pub fn (im: Image) at(x: Int, y: Int) -> Color
```

Go's Image.At for the pixel models that keep their samples in `pix`
(everything but YCbCr): the color at (x, y) as 16 bit premultiplied
channels. Outside the image it is what Go's zero value gives (Gray and
Gray16: opaque black, RGBA, NRGBA, RGBA64 and NRGBA64: transparent,
CMYK: opaque white, Paletted: palette entry 0).

[Source: `std/image.xo:320`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L320)

#### Image.convert {#Image.convert}

```xo
pub fn (im: Image) convert(c: Color) -> Color
```

Go's im.ColorModel().Convert(c): c as the image's model stores it,
back as a Color (Paletted: the nearest palette entry; YCbCr: Go's
YCbCrModel).

[Source: `std/image.xo:437`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L437)

#### Image.set {#Image.set}

```xo
pub fn (var im: Image) set(x: Int, y: Int, c: Color)
```

Go's Image.Set for the models that keep their samples in `pix` (not
YCbCr): stores c converted by the model as Go's color model does (Gray,
Gray16, NRGBA, NRGBA64, CMYK from the premultiplied channels; Paletted
picks the nearest entry by Go's Palette.Index). A point outside the image
is ignored, as in Go.

[Source: `std/image.xo:468`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L468)

#### Image.canvas {#Image.canvas}

```xo
pub fn (im: Image) canvas() -> Canvas
```

A canvas holding a copy of the image's pixels (a YCbCr image's canvas
ignores set, as Image.set does).

[Source: `std/image.xo:493`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L493)

#### Image.sub_image {#Image.sub_image}

```xo
pub fn (im: Image) sub_image(r: Rect) -> Image
```

Go's Image.SubImage for the models that keep their samples in `pix` (not
YCbCr): the part of the image inside r (clipped to the image) sharing the
pixels of the parent, with its coordinates kept (min_x, min_y are r's
corner) and the parent's stride. An empty intersection gives the empty
image Go returns.

[Source: `std/image.xo:535`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L535)

#### Image.crop {#Image.crop}

```xo
pub fn (im: Image) crop(r: Rect) -> Image
```

A tightly packed copy of the part of the image inside r (stride 0, min
at r's corner after clipping).

[Source: `std/image.xo:559`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L559)

#### Image.to_rgba {#Image.to_rgba}

```xo
pub fn (im: Image) to_rgba() -> Image
```

The image as an RGBA image (Go's draw.Draw of it onto image.NewRGBA with
Src, i.e. color.RGBAModel on every pixel): premultiplied 8 bit samples,
tight rows, the same size and corner. Not YCbCr yet.

[Source: `std/image.xo:576`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L576)

#### Image.to_nrgba {#Image.to_nrgba}

```xo
pub fn (im: Image) to_nrgba() -> Image
```

The image as an NRGBA image (color.NRGBAModel on every pixel).

[Source: `std/image.xo:579`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L579)

#### Image.chroma_width {#Image.chroma_width}

```xo
pub fn (im: Image) chroma_width() -> Int
```

The size of a YCbCr image's chroma planes (the luma size for the other
models).

[Source: `std/image.xo:583`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L583)

#### Image.chroma_height {#Image.chroma_height}

```xo
pub fn (im: Image) chroma_height() -> Int
```

[Source: `std/image.xo:585`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L585)

#### Image.draw {#Image.draw}

```xo
pub fn (var dst: Image) draw(r: Rect, src: Image, sp_x: Int, sp_y: Int, op: Op)
```

Go's draw.Draw (a nil mask): draws the part of src that lies over r onto
the image, aligning r's corner with the source point (sp_x, sp_y), after
clipping r to the image and to the source (draw.clip). Src replaces the
pixels, Over composites the source over them (Porter-Duff, alpha
premultiplied). Each pixel comes out as Go's fast paths compute it (an
RGBA destination takes 16 bit source channels and 8 bit destination
channels as drawRGBA does; NRGBA and NRGBA64 copy a source of their own
model with Src; the rest go through the RGBA64 formula and Set). A YCbCr
destination is left alone (Go has no Set for it). The samples are copied
once per call.

[Source: `std/image.xo:639`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L639)

#### Image.draw_mask {#Image.draw_mask}

```xo
pub fn (var dst: Image) draw_mask(r: Rect, src: Image, sp_x: Int, sp_y: Int, mask: Image, mp_x: Int, mp_y: Int, op: Op)
```

Go's draw.DrawMask: as draw, with the alpha of mask (at mask point
(mp_x, mp_y) for r's corner) scaling the source: Over composites
src * mask over the pixels, Src replaces them with src * mask. r is also
clipped to the mask's bounds. Any model's alpha serves as the mask (an
opaque Gray, say, is a mask of all ones); the mask's own coordinates are
its min_x and min_y. Each pixel comes out as Go's general path computes
it (16 bit channels, premultiplied), which is what Go's glyph and mask
fast paths compute too.

[Source: `std/image.xo:716`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L716)

#### Image.fill {#Image.fill}

```xo
pub fn (var dst: Image) fill(r: Rect, c: Color, op: Op)
```

Go's draw.Draw with an image.Uniform source of color c (16 bit
premultiplied channels, as Color is everywhere): fills r clipped to the
image, with Src or Over (an opaque c fills as Src either way).

[Source: `std/image.xo:723`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L723)

#### Image.scale {#Image.scale}

```xo
pub fn (var dst: Image) scale(dr: Rect, src: Image, sr: Rect, op: Op, kernel: Kernel)
```

golang.org/x/image/draw's Scale: scales the part of src over sr to the
part of the image over dr (clipped to the image), with the Porter-Duff op
and the interpolator. Equal sizes of dr and sr draw without scaling for
NearestNeighbor and ApproxBiLinear, as the Go functions do. NearestNeighbor picks, for destination pixel
(dx, dy) of dr, the source pixel at ((2 dx + 1) sw / (2 dw), (2 dy + 1) sh /
(2 dh)) from sr's corner; source pixels outside the source image read as
transparent black (or the palette's first entry). ApproxBiLinear blends the
four nearest source pixels by the fractions of the source position. BiLinear (the tent
kernel, support 1) and CatmullRom (support 2) blend the source pixels the
kernel reaches in two passes, columns then rows, in float64 as x/image does,
and round each channel to 16 bits; an opaque source takes Src for Over.

[Source: `std/image.xo:746`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L746)

#### Image.floyd_steinberg {#Image.floyd_steinberg}

```xo
pub fn (var dst: Image) floyd_steinberg(r: Rect, src: Image, sp_x: Int, sp_y: Int)
```

Go's draw.FloydSteinberg.Draw (the Src op with Floyd-Steinberg error
diffusion) onto a Paletted image: the part of src over r, clipped as draw
clips it, quantized to the nearest palette entry (Go's sum of squared
differences over the four 16 bit channels) with the error spread to the
neighbours in sixteenths. Any other destination model is left alone.

[Source: `std/image.xo:889`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L889)

### Canvas {#Canvas}

```xo
pub struct Canvas {
  shape: Image
  buf: BytesBuilder
}
```

An image being drawn pixel by pixel (task #1743, owner 2026-12-08, xw
#788 option A): `Image.set` copies the whole image on every call (Bytes
is immutable), a Canvas writes in place, so a loop setting every pixel
costs time linear in the image, as Go's Set does. `Image.canvas` makes
one with one copy of the pixels; `freeze` gives the image back without
a copy.

[Source: `std/image.xo:486`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L486)

#### Canvas.set {#Canvas.set}

```xo
pub fn (var cv: Canvas) set(x: Int, y: Int, c: Color)
```

Image.set on the canvas, in place: c converted by the model as Go's
color model does; a point outside the image is ignored.

[Source: `std/image.xo:501`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L501)

#### Canvas.at {#Canvas.at}

```xo
pub fn (cv: Canvas) at(x: Int, y: Int) -> Color
```

Image.at on the canvas: the pixel's color as set so far.

[Source: `std/image.xo:511`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L511)

#### Canvas.freeze {#Canvas.freeze}

```xo
pub fn (cv: Canvas) freeze() -> Image
```

The image the canvas holds (moves the canvas; no copy).

[Source: `std/image.xo:528`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L528)

### Op {#Op}

```xo
pub enum Op {
  Over
  Src
} derive Eq, Display
```

Go's draw.Op: how the source combines with the destination.

[Source: `std/image.xo:624`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L624)

### Kernel {#Kernel}

```xo
pub enum Kernel {
  NearestNeighbor
  ApproxBiLinear
  BiLinear
  CatmullRom
} derive Eq, Display
```

The interpolation algorithms of golang.org/x/image/draw.

[Source: `std/image.xo:728`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L728)

### Distrib {#Distrib}

```xo
struct Distrib {
  si: List[Int]
  sj: List[Int]
  itw: List[Float]
  itw_ffff: List[Float]
  cc: List[Int]
  cw: List[Float]
}
```

x/image's distrib: how the sw source columns (or rows) distribute over the
dw destination ones. Source k owns contribs si[k]..sj[k] (coordinates cc,
weights cw), itw[k] is the inverse total weight and itw_ffff[k] that over
0xffff.

[Source: `std/image.xo:1524`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1524)

## Functions

### from_gray {#from_gray}

```xo
pub fn from_gray(y: Int) -> Color
```

color.Gray{y}.RGBA().

[Source: `std/image.xo:149`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L149)

### from_gray16 {#from_gray16}

```xo
pub fn from_gray16(y: Int) -> Color
```

color.Gray16{y}.RGBA().

[Source: `std/image.xo:155`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L155)

### from_alpha {#from_alpha}

```xo
pub fn from_alpha(a: Int) -> Color
```

color.Alpha{a}.RGBA().

[Source: `std/image.xo:158`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L158)

### from_alpha16 {#from_alpha16}

```xo
pub fn from_alpha16(a: Int) -> Color
```

color.Alpha16{a}.RGBA().

[Source: `std/image.xo:164`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L164)

### from_rgba {#from_rgba}

```xo
pub fn from_rgba(r: Int, g: Int, b: Int, a: Int) -> Color
```

color.RGBA{r, g, b, a}.RGBA(): 8 bit premultiplied channels.

[Source: `std/image.xo:167`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L167)

### from_rgba64 {#from_rgba64}

```xo
pub fn from_rgba64(r: Int, g: Int, b: Int, a: Int) -> Color
```

color.RGBA64{r, g, b, a}.RGBA(): 16 bit premultiplied channels.

[Source: `std/image.xo:170`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L170)

### from_nrgba64 {#from_nrgba64}

```xo
pub fn from_nrgba64(r: Int, g: Int, b: Int, a: Int) -> Color
```

color.NRGBA64{r, g, b, a}.RGBA(): 16 bit channels, not premultiplied.

[Source: `std/image.xo:173`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L173)

### from_cmyk {#from_cmyk}

```xo
pub fn from_cmyk(c: Int, m: Int, y: Int, k: Int) -> Color
```

color.CMYK{c, m, y, k}.RGBA().

[Source: `std/image.xo:176`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L176)

### from_ycbcr {#from_ycbcr}

```xo
pub fn from_ycbcr(y: Int, cb: Int, cr: Int) -> Color
```

color.YCbCr{y, cb, cr}.RGBA().

[Source: `std/image.xo:182`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L182)

### from_nycbcra {#from_nycbcra}

```xo
pub fn from_nycbcra(y: Int, cb: Int, cr: Int, a: Int) -> Color
```

color.NYCbCrA{y, cb, cr, a}.RGBA().

[Source: `std/image.xo:185`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L185)

### black {#black}

```xo
pub fn black() -> Color
```

color.Black (Gray16{0}).

[Source: `std/image.xo:192`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L192)

### white {#white}

```xo
pub fn white() -> Color
```

color.White (Gray16{0xffff}).

[Source: `std/image.xo:195`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L195)

### transparent {#transparent}

```xo
pub fn transparent() -> Color
```

color.Transparent (Alpha16{0}).

[Source: `std/image.xo:198`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L198)

### opaque {#opaque}

```xo
pub fn opaque() -> Color
```

color.Opaque (Alpha16{0xffff}).

[Source: `std/image.xo:201`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L201)

### palette_index {#palette_index}

```xo
pub fn palette_index(palette: List[Int], c: Color) -> Int
```

Go's Palette.Index over a palette of 0xRRGGBBAA entries (not
premultiplied): the first entry with the least sum of squared channel
differences; 0 for an empty palette.

[Source: `std/image.xo:206`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L206)

### palette_convert {#palette_convert}

```xo
pub fn palette_convert(palette: List[Int], c: Color) -> Color?
```

Go's Palette.Convert: the nearest entry's color, None for an empty
palette (Go's nil).

[Source: `std/image.xo:227`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L227)

### rgb_to_ycbcr {#rgb_to_ycbcr}

```xo
pub fn rgb_to_ycbcr(r: Int, g: Int, b: Int) -> (Int, Int, Int)
```

Go's color.RGBToYCbCr over 8 bit channels: (y, cb, cr).

[Source: `std/image.xo:235`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L235)

### ycbcr_to_rgb {#ycbcr_to_rgb}

```xo
pub fn ycbcr_to_rgb(y: Int, cb: Int, cr: Int) -> (Int, Int, Int)
```

Go's color.YCbCrToRGB: 8 bit (r, g, b).

[Source: `std/image.xo:243`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L243)

### rgb_to_cmyk {#rgb_to_cmyk}

```xo
pub fn rgb_to_cmyk(r: Int, g: Int, b: Int) -> (Int, Int, Int, Int)
```

Go's color.RGBToCMYK: 8 bit (c, m, y, k).

[Source: `std/image.xo:251`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L251)

### cmyk_to_rgb {#cmyk_to_rgb}

```xo
pub fn cmyk_to_rgb(c: Int, m: Int, y: Int, k: Int) -> (Int, Int, Int)
```

Go's color.CMYKToRGB: 8 bit (r, g, b).

[Source: `std/image.xo:266`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L266)

### from_nrgba {#from_nrgba}

```xo
pub fn from_nrgba(v: Int) -> Color
```

The color.Color of a 0xRRGGBBAA value that is not premultiplied (Go's
color.NRGBA.RGBA()).

[Source: `std/image.xo:273`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L273)

### web_safe {#web_safe}

```xo
pub fn web_safe() -> List[Int]
```

Go's palette.WebSafe: the 216 colors with each channel one of 0, 51, 102,
153, 204, 255, red the slowest index and blue the fastest, as
`0xRRGGBBAA` (alpha 255).

[Source: `std/image.xo:418`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L418)

### plan9 {#plan9}

```xo
pub fn plan9() -> List[Int]
```

Go's palette.Plan9: the 256 colors of Plan 9's default palette, as
`0xRRGGBBAA` (alpha 255), in Go's order.

[Source: `std/image.xo:432`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L432)

### blank {#blank}

```xo
pub fn blank(width: Int, height: Int, model: Model) -> Image
```

A zeroed image of the model with tight rows from (0, 0) (pix all 0; a
Paletted one has an empty palette, set it before png.encode). A width or
height of 0 gives an empty image (no pixels), as Go's NewRGBA(Rectangle{})
does. Faults for a negative size, a size whose pixel bytes pass Int.max
(Go's "huge or negative dimensions") and for YCbCr (planes, not pix).

[Source: `std/image.xo:600`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L600)

### clamp16 {#clamp16}

```xo
fn clamp16(v: Int) -> Int
```

An int32 sum scaled by 1\<\<16 to 8 bits as color.RGBToYCbCr clamps it:
out of the 24 bit range is 0 below and 255 above.

[Source: `std/image.xo:965`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L965)

### nrgba_color {#nrgba_color}

```xo
fn nrgba_color(r: Int, g: Int, b: Int, a: Int) -> Color
```

[Source: `std/image.xo:975`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L975)

### nrgba64_color {#nrgba64_color}

```xo
fn nrgba64_color(r: Int, g: Int, b: Int, a: Int) -> Color
```

[Source: `std/image.xo:979`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L979)

### ycc_color {#ycc_color}

```xo
fn ycc_color(y: Int, cb: Int, cr: Int) -> Color
```

Go's color.YCbCr.RGBA: 16 bit channels with the clamp of its int32 math.

[Source: `std/image.xo:990`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L990)

### ycc_clamp {#ycc_clamp}

```xo
fn ycc_clamp(v: Int) -> Int
```

[Source: `std/image.xo:997`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L997)

### chroma_index {#chroma_index}

```xo
fn chroma_index(im: Image, ax: Int, ay: Int) -> Int
```

Go's YCbCr.COffset: the index of the chroma sample of the absolute pixel
(ax, ay), for the subsampling ratio.

[Source: `std/image.xo:1009`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1009)

### cwidth {#cwidth}

```xo
fn cwidth(w: Int, s: Subsample) -> Int
```

The width of a chroma row of a tight YCbCr image (Go's CStride).

[Source: `std/image.xo:1024`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1024)

### sq_diff {#sq_diff}

```xo
fn sq_diff(x: Int, y: Int) -> Int
```

Go's sqDiff on uint32: ((x - y) mod 2^32 squared mod 2^32) >> 2. The
square of d and of -d agree modulo 2^32, so the absolute difference
gives the same value; it is squared wrapping, since a Color's channels
can be any uint32 (Go's RGBA() of a custom Color) and the square of one
past 2^31.5 leaves Int (task #1342: Go's own TestSqDiff values faulted).

[Source: `std/image.xo:1076`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1076)

### store_color {#store_color}

```xo
fn store_color(var b: BytesBuilder, im: Image, ax: Int, ay: Int, c: Color) -> ()
```

Stores c into the pixel (ax, ay) of the pixel buffer b (the samples of im)
as Go's Image.Set does; a point outside is ignored. Bytes is immutable, so the pixels are copied into a
BytesBuilder, patched in place and frozen again: a set costs time linear in
the image (bulk writers, like the draw step of decision 0578, build their
own buffers).

[Source: `std/image.xo:1086`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1086)

### model_bpp {#model_bpp}

```xo
fn model_bpp(m: Model) -> Int
```

Bytes per pixel of a model that keeps its samples in pix (0 for YCbCr).

[Source: `std/image.xo:1165`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1165)

### image_convert_all {#image_convert_all}

```xo
fn image_convert_all(im: Image, nrgba: Bool) -> Image
```

Image.to_rgba and to_nrgba: every pixel through at(), then the model of
the result (to_nrgba true for NRGBA).

[Source: `std/image.xo:1181`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1181)

### imax {#imax}

```xo
fn imax(a: Int, b: Int) -> Int
```

[Source: `std/image.xo:1211`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1211)

### imin {#imin}

```xo
fn imin(a: Int, b: Int) -> Int
```

[Source: `std/image.xo:1213`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1213)

### pix_off {#pix_off}

```xo
fn pix_off(im: Image, rx: Int, ry: Int, bpp: Int) -> Int
```

Byte offset of the pixel (rx, ry) (relative to the corner) in a pix model
with bpp bytes a pixel.

[Source: `std/image.xo:1217`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1217)

### draw_src_color {#draw_src_color}

```xo
fn draw_src_color(src: Image, sx: Int, sy: Int) -> Color
```

The source color of Go's drawRGBA fast paths into an RGBA destination:
as at(), except YCbCr, which draw.DrawYCbCr converts with the 8 bit
color.YCbCrToRGB and an opaque alpha.

[Source: `std/image.xo:1225`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1225)

### draw_px {#draw_px}

```xo
fn draw_px(dw: Int, sp: Bytes, si: Int, mk: Int, over: Bool) -> Int
```

One pixel of Go's drawCopyOver, drawNRGBAOver, drawGray (and the Src
forms) for an RGBA destination: the new 0xRRGGBBAA of the destination
pixel dw (its 0xRRGGBBAA) given the source pixel at si. mk is 0 for an
RGBA source, 1 for NRGBA and 2 for Gray.

[Source: `std/image.xo:1244`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1244)

### div65535 {#div65535}

```xo
fn div65535(x: Int) -> Int
```

x / 65535 for 0 \<= x \< 2^33 (a sample times an alpha times 257): a
multiply and a shift, exact over that range (checked for every sample
and alpha), with no sign fixup or overflow check.

[Source: `std/image.xo:1288`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1288)

### div255 {#div255}

```xo
fn div255(x: Int) -> Int
```

x / 255 for 0 \<= x \< 2^24 (a sample times an alpha), as div65535.

[Source: `std/image.xo:1293`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1293)

### draw_rgba_rows {#draw_rgba_rows}

```xo
fn draw_rgba_rows(pix: Bytes, dst: Image, src: Image, x0: Int, y0: Int, x1: Int, y1: Int, sp_x: Int, sp_y: Int, op: Op) -> Bytes
```

Go's drawCopyOver, drawCopySrc, drawNRGBAOver, drawNRGBASrc and drawGray
for an RGBA destination: the pixels inside the rectangle rewritten in
pix (dst's samples, handed over) two to a word, computed from the source
bytes directly. pix is written in place when nothing else holds it
(Bytes.into_builder, decision 0722), so the bytes outside the rectangle
are not touched; a source sharing dst's samples gets a copy first, so it
reads the samples as they were.

[Source: `std/image.xo:1304`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1304)

### draw_clip {#draw_clip}

```xo
fn draw_clip(dst: Image, r: Rect, src: Image, spx: Int, spy: Int) -> (Int, Int, Int, Int, Int, Int)
```

Go's draw.clip: r clipped to dst and to src (translated by r's corner minus
the source point), and the source point moved by as much as r's corner
moved. (x0, y0, x1, y1, sp_x, sp_y); empty when x0 >= x1 or y0 >= y1.

[Source: `std/image.xo:1400`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1400)

### fs_clamp {#fs_clamp}

```xo
fn fs_clamp(v: Int) -> Int
```

[Source: `std/image.xo:1414`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1414)

### draw_clip_mask {#draw_clip_mask}

```xo
fn draw_clip_mask(dst: Image, r: Rect, src: Image, uniform: Bool, spx: Int, spy: Int, mask: Image?, mpx: Int, mpy: Int) -> (Int, Int, Int, Int, Int, Int, Int, Int)
```

Go's clip with a mask: r clipped to dst, to src (unless uniform) and to
mask (unless absent), with both points moved by as much as r's corner.
(x0, y0, x1, y1, sp_x, sp_y, mp_x, mp_y).

[Source: `std/image.xo:1427`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1427)

### draw_general {#draw_general}

```xo
fn draw_general(var dst: Image, r: Rect, src: Image, uniform: Bool, uc: Color, spx: Int, spy: Int, mask: Image?, mpx: Int, mpy: Int, op: Op) -> ()
```

Go's DrawMask general path (and drawRGBA's formulas for an RGBA
destination) for a source image or a uniform color and an optional mask.

[Source: `std/image.xo:1451`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1451)

### kern_support {#kern_support}

```xo
fn kern_support(kind: Int) -> Float
```

The kernels of x/image/draw: BiLinear (kind 0, support 1) and CatmullRom
(kind 1, support 2), as the float64 expressions Go writes (no fused
multiply adds).

[Source: `std/image.xo:1506`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1506)

### kern_at {#kern_at}

```xo
fn kern_at(kind: Int, t: Float) -> Float
```

[Source: `std/image.xo:1510`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1510)

### new_distrib {#new_distrib}

```xo
fn new_distrib(kind: Int, dw: Int, sw: Int) -> Distrib
```

[Source: `std/image.xo:1533`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1533)

### ftou {#ftou}

```xo
fn ftou(f: Float) -> Int
```

x/image's ftou: [0, 1] scaled to [0, 0xffff], rounded, clamped. A NaN
(0 times an infinite inverse weight) is 0, as Go's int32(NaN) makes it
on arm64; Xo orders NaN above +Inf, so the plain comparisons would give
65535.

[Source: `std/image.xo:1595`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1595)

### image_opaque {#image_opaque}

```xo
fn image_opaque(im: Image) -> Bool
```

Whether every pixel of the image is opaque (the Opaque method of Go's
image types; a Paletted image looks only at the entries its pixels use).

[Source: `std/image.xo:1608`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1608)

### abl_tap {#abl_tap}

```xo
fn abl_tap(src: Image, sx: Int, sy: Int) -> (Float, Float, Float, Float)
```

x/image's ApproxBiLinear scaler (see the declaration): the four nearest
source pixels blended with the fractions of the source position, in float64
as x/image does, the result truncated to 16 bits.

[Source: `std/image.xo:1643`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1643)

### abl_pos {#abl_pos}

```xo
fn abl_pos(d: Int, scale: Float, n: Int) -> (Int, Int, Float, Float)
```

[Source: `std/image.xo:1656`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1656)

### abl_pixel {#abl_pixel}

```xo
fn abl_pixel(src: Image, sr: Rect, sx0: Int, sx1: Int, xf0: Float, xf1: Float, sy0: Int, sy1: Int, yf0: Float, yf1: Float) -> Color
```

[Source: `std/image.xo:1676`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1676)

### draw_px_at {#draw_px_at}

```xo
fn draw_px_at(dp: Bytes, di: Int, sp: Bytes, si: Int, mk: Int, over: Bool) -> Int
```

One pixel of Go's drawCopyOver, drawNRGBAOver, drawGray (and the Src
forms) for an RGBA destination: the new 0xRRGGBBAA of the destination
pixel at di given the source pixel at si. mk is 0 for an RGBA source, 1 for
NRGBA and 2 for Gray.

[Source: `std/image.xo:1696`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1696)

### draw_rgba_rows_over {#draw_rgba_rows_over}

```xo
fn draw_rgba_rows_over(dst: Image, src: Image, x0: Int, y0: Int, x1: Int, y1: Int, sp_x: Int, sp_y: Int, op: Op) -> Bytes
```

Go's drawCopyOver, drawCopySrc, drawNRGBAOver, drawNRGBASrc and drawGray
for an RGBA destination: the new samples built front to back, rows of the
destination outside the rectangle (and the bytes around it) copied as
slices, the pixels inside computed from the source bytes directly, two to
a word pushed.

[Source: `std/image.xo:1743`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L1743)
