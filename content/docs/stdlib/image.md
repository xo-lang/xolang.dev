---
title: "std/image"
linkTitle: "image"
description: "Go's image and image/color over one Image: the pixel models of std/png and std/jpeg in one enum, Go's exact integer color conversions, and the accessors a decoder's output needs."
toc: true
module: "std/image"
source: "https://github.com/xo-lang/xo/blob/main/std/image.xo"
generated: "scripts/sync-content.py from `xo doc std/image`; edit the doc comments in the Xo repo, not this file"
---
38 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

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

[Source: `std/image.xo:618`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L618)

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

[Source: `std/image.xo:495`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L495)

#### Image.sub_image {#Image.sub_image}

```xo
pub fn (im: Image) sub_image(r: Rect) -> Image
```

Go's Image.SubImage for the models that keep their samples in `pix` (not
YCbCr): the part of the image inside r (clipped to the image) sharing the
pixels of the parent, with its coordinates kept (min_x, min_y are r's
corner) and the parent's stride. An empty intersection gives the empty
image Go returns.

[Source: `std/image.xo:537`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L537)

#### Image.crop {#Image.crop}

```xo
pub fn (im: Image) crop(r: Rect) -> Image
```

A tightly packed copy of the part of the image inside r (stride 0, min
at r's corner after clipping).

[Source: `std/image.xo:561`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L561)

#### Image.to_rgba {#Image.to_rgba}

```xo
pub fn (im: Image) to_rgba() -> Image
```

The image as an RGBA image (Go's draw.Draw of it onto image.NewRGBA with
Src, i.e. color.RGBAModel on every pixel): premultiplied 8 bit samples,
tight rows, the same size and corner. Not YCbCr yet.

[Source: `std/image.xo:578`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L578)

#### Image.to_nrgba {#Image.to_nrgba}

```xo
pub fn (im: Image) to_nrgba() -> Image
```

The image as an NRGBA image (color.NRGBAModel on every pixel).

[Source: `std/image.xo:581`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L581)

#### Image.chroma_width {#Image.chroma_width}

```xo
pub fn (im: Image) chroma_width() -> Int
```

The size of a YCbCr image's chroma planes (the luma size for the other
models).

[Source: `std/image.xo:585`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L585)

#### Image.chroma_height {#Image.chroma_height}

```xo
pub fn (im: Image) chroma_height() -> Int
```

[Source: `std/image.xo:587`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L587)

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

[Source: `std/image.xo:641`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L641)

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

[Source: `std/image.xo:718`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L718)

#### Image.fill {#Image.fill}

```xo
pub fn (var dst: Image) fill(r: Rect, c: Color, op: Op)
```

Go's draw.Draw with an image.Uniform source of color c (16 bit
premultiplied channels, as Color is everywhere): fills r clipped to the
image, with Src or Over (an opaque c fills as Src either way).

[Source: `std/image.xo:725`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L725)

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

[Source: `std/image.xo:748`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L748)

#### Image.floyd_steinberg {#Image.floyd_steinberg}

```xo
pub fn (var dst: Image) floyd_steinberg(r: Rect, src: Image, sp_x: Int, sp_y: Int)
```

Go's draw.FloydSteinberg.Draw (the Src op with Floyd-Steinberg error
diffusion) onto a Paletted image: the part of src over r, clipped as draw
clips it, quantized to the nearest palette entry (Go's sum of squared
differences over the four 16 bit channels) with the error spread to the
neighbours in sixteenths. Any other destination model is left alone.

[Source: `std/image.xo:891`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L891)

### Canvas {#Canvas}

```xo
pub struct Canvas {}
```

An image being drawn pixel by pixel (task #1743, owner 2026-12-08, xw
#788 option A): `Image.set` copies the whole image on every call (Bytes
is immutable), a Canvas writes in place, so a loop setting every pixel
costs time linear in the image, as Go's Set does. `Image.canvas` makes
one with one copy of the pixels; `freeze` gives the image back without
a copy.

[Source: `std/image.xo:488`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L488)

#### Canvas.set {#Canvas.set}

```xo
pub fn (var cv: Canvas) set(x: Int, y: Int, c: Color)
```

Image.set on the canvas, in place: c converted by the model as Go's
color model does; a point outside the image is ignored.

[Source: `std/image.xo:503`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L503)

#### Canvas.at {#Canvas.at}

```xo
pub fn (cv: Canvas) at(x: Int, y: Int) -> Color
```

Image.at on the canvas: the pixel's color as set so far.

[Source: `std/image.xo:513`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L513)

#### Canvas.freeze {#Canvas.freeze}

```xo
pub fn (cv: Canvas) freeze() -> Image
```

The image the canvas holds (moves the canvas; no copy).

[Source: `std/image.xo:530`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L530)

### Op {#Op}

```xo
pub enum Op {
  Over
  Src
} derive Eq, Display
```

Go's draw.Op: how the source combines with the destination.

[Source: `std/image.xo:626`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L626)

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

[Source: `std/image.xo:730`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L730)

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

[Source: `std/image.xo:602`](https://github.com/xo-lang/xo/blob/main/std/image.xo#L602)
