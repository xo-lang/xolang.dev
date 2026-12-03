---
title: "std/jpeg"
linkTitle: "jpeg"
description: "Go's image/jpeg Decode and DecodeConfig over whole buffers: baseline and progressive JPEG, every chroma subsampling Go supports, restart intervals, Adobe CMYK, YCCK and RGB, with Go's integer IDCT, so the decoded planes are the bytes Go's decoder returns."
toc: true
module: "std/jpeg"
source: "https://github.com/xo-lang/xo/blob/main/std/jpeg.xo"
generated: "scripts/sync-content.py from `xo doc std/jpeg`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`UNZIG`](#UNZIG)
- const [`ERRV`](#ERRV)
- const [`ZCHUNK`](#ZCHUNK)
- const [`EAGER_COEFS_PER_BYTE`](#EAGER_COEFS_PER_BYTE)
- const [`FD_COS3_18`](#FD_COS3_18)
- const [`FD_SIN3_18`](#FD_SIN3_18)
- const [`FD_COS1_18`](#FD_COS1_18)
- const [`FD_SIN1_18`](#FD_SIN1_18)
- const [`FD_S2C6_18`](#FD_S2C6_18)
- const [`FD_S2S6_18`](#FD_S2S6_18)
- const [`FD_SQRT2_12`](#FD_SQRT2_12)
- const [`FD_COS3_14`](#FD_COS3_14)
- const [`FD_SIN3_14`](#FD_SIN3_14)
- const [`FD_COS1_14`](#FD_COS1_14)
- const [`FD_SIN1_14`](#FD_SIN1_14)
- const [`FD_S2C6_14`](#FD_S2C6_14)
- const [`FD_S2S6_14`](#FD_S2S6_14)
- const [`FD_SQRT2_14`](#FD_SQRT2_14)
- const [`ENC_QUANT_LUMA`](#ENC_QUANT_LUMA)
- const [`ENC_QUANT_CHROMA`](#ENC_QUANT_CHROMA)
- const [`ENC_LUM_DC_COUNT`](#ENC_LUM_DC_COUNT)
- const [`ENC_LUM_DC_VALUE`](#ENC_LUM_DC_VALUE)
- const [`ENC_LUM_AC_COUNT`](#ENC_LUM_AC_COUNT)
- const [`ENC_LUM_AC_VALUE`](#ENC_LUM_AC_VALUE)
- const [`ENC_CHR_DC_COUNT`](#ENC_CHR_DC_COUNT)
- const [`ENC_CHR_DC_VALUE`](#ENC_CHR_DC_VALUE)
- const [`ENC_CHR_AC_COUNT`](#ENC_CHR_AC_COUNT)
- const [`ENC_CHR_AC_VALUE`](#ENC_CHR_AC_VALUE)
- const [`ENC_BITCOUNT`](#ENC_BITCOUNT)
- type [`Subsample`](#Subsample)
- type [`Config`](#Config)
- type [`JpegErr`](#JpegErr)
  - method [`JpegErr.display`](#JpegErr.display)
- type [`Dec`](#Dec)
- type [`Enc`](#Enc)
- fn [`decode`](#decode)
- fn [`decode_config`](#decode_config)
- fn [`encode`](#encode)
- fn [`fmt_err`](#fmt_err)
- fn [`unsup`](#unsup)
- fn [`bit_err`](#bit_err)
- fn [`w32`](#w32)
- fn [`zlist`](#zlist)
- fn [`dec_new`](#dec_new)
- fn [`read_byte`](#read_byte)
- fn [`unread_stuffed`](#unread_stuffed)
- fn [`read_byte_stuffed`](#read_byte_stuffed)
- fn [`unread_overshoot`](#unread_overshoot)
- fn [`read_full`](#read_full)
- fn [`ignore`](#ignore)
- fn [`ensure_nbits`](#ensure_nbits)
- fn [`receive_extend`](#receive_extend)
- fn [`decode_huffman`](#decode_huffman)
- fn [`decode_bit`](#decode_bit)
- fn [`decode_bits`](#decode_bits)
- fn [`byte_at`](#byte_at)
- fn [`process_dht`](#process_dht)
- fn [`process_dqt`](#process_dqt)
- fn [`process_dri`](#process_dri)
- fn [`process_app0`](#process_app0)
- fn [`process_app14`](#process_app14)
- fn [`process_sof`](#process_sof)
- fn [`make_img`](#make_img)
- fn [`ensure_plane`](#ensure_plane)
- fn [`coef_at`](#coef_at)
- fn [`coef_get`](#coef_get)
- fn [`coef_set`](#coef_set)
- fn [`ensure_coef`](#ensure_coef)
- fn [`reconstruct_block`](#reconstruct_block)
- fn [`reconstruct_dc`](#reconstruct_dc)
- fn [`store_block`](#store_block)
- fn [`refine_nonzeroes`](#refine_nonzeroes)
- fn [`refine`](#refine)
- fn [`find_rst`](#find_rst)
- fn [`load_block`](#load_block)
- fn [`process_sos`](#process_sos)
- fn [`reconstruct_progressive`](#reconstruct_progressive)
- fn [`is_rgb`](#is_rgb)
- fn [`subsample_of`](#subsample_of)
- fn [`crop`](#crop)
- fn [`ycbcr_rgb`](#ycbcr_rgb)
- fn [`chroma_dims`](#chroma_dims)
- fn [`ratios`](#ratios)
- fn [`finish`](#finish)
- fn [`segments`](#segments)
- fn [`idct_rows`](#idct_rows)
- fn [`idct_cols`](#idct_cols)
- fn [`enc_emit`](#enc_emit)
- fn [`enc_lut`](#enc_lut)
- fn [`enc_huff`](#enc_huff)
- fn [`enc_huff_rle`](#enc_huff_rle)
- fn [`enc_div`](#enc_div)
- fn [`enc_divs`](#enc_divs)
- fn [`fdct`](#fdct)
- fn [`enc_block`](#enc_block)
- fn [`rgb_ycc`](#rgb_ycc)
- fn [`min2`](#min2)
- fn [`enc_scale`](#enc_scale)

## Constants

### UNZIG {#UNZIG}

```xo
const UNZIG: List[Int] = [
  0,
  1,
  8,
  16,
  9,
  2,
  3,
  10,
  17,
  24,
  32,
  25,
  18,
  11,
  4,
  5,
  12,
  19,
  26,
  33,
  40,
  48,
  41,
  34,
  27,
  20,
  13,
  6,
  7,
  14,
  21,
  28,
  35,
  42,
  49,
  56,
  57,
  50,
  43,
  36,
  29,
  22,
  15,
  23,
  30,
  37,
  44,
  51,
  58,
  59,
  52,
  45,
  38,
  31,
  39,
  46,
  53,
  60,
  61,
  54,
  47,
  55,
  62,
  63,
]
```

[Source: `std/jpeg.xo:339`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L339)

### ERRV {#ERRV}

```xo
const ERRV: Int = -1099511627776
```

The value receive_extend returns when it fails (d.ec has the code).

[Source: `std/jpeg.xo:407`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L407)

### ZCHUNK {#ZCHUNK}

```xo
const ZCHUNK: Int = 65536
```

Zero bytes and coefficients a store grows by at a time.

[Source: `std/jpeg.xo:1036`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1036)

### EAGER_COEFS_PER_BYTE {#EAGER_COEFS_PER_BYTE}

```xo
const EAGER_COEFS_PER_BYTE: Int = 64
```

The coefficients per byte of the file up to which a progressive
image's store is made whole at its first write instead of doubling:
Go's jpeg test images hold 2 to 12 coefficients a byte, the
F1 file (a 20 KB file asking for 10000x10000) about 14,500.

[Source: `std/jpeg.xo:1042`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1042)

### FD_COS3_18 {#FD_COS3_18}

```xo
const FD_COS3_18: Int = 217965
```

[Source: `std/jpeg.xo:2042`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2042)

### FD_SIN3_18 {#FD_SIN3_18}

```xo
const FD_SIN3_18: Int = 145639
```

[Source: `std/jpeg.xo:2044`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2044)

### FD_COS1_18 {#FD_COS1_18}

```xo
const FD_COS1_18: Int = 257107
```

[Source: `std/jpeg.xo:2046`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2046)

### FD_SIN1_18 {#FD_SIN1_18}

```xo
const FD_SIN1_18: Int = 51142
```

[Source: `std/jpeg.xo:2048`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2048)

### FD_S2C6_18 {#FD_S2C6_18}

```xo
const FD_S2C6_18: Int = 141871
```

[Source: `std/jpeg.xo:2050`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2050)

### FD_S2S6_18 {#FD_S2S6_18}

```xo
const FD_S2S6_18: Int = 342508
```

[Source: `std/jpeg.xo:2052`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2052)

### FD_SQRT2_12 {#FD_SQRT2_12}

```xo
const FD_SQRT2_12: Int = 5793
```

[Source: `std/jpeg.xo:2054`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2054)

### FD_COS3_14 {#FD_COS3_14}

```xo
const FD_COS3_14: Int = 13623
```

[Source: `std/jpeg.xo:2056`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2056)

### FD_SIN3_14 {#FD_SIN3_14}

```xo
const FD_SIN3_14: Int = 9102
```

[Source: `std/jpeg.xo:2058`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2058)

### FD_COS1_14 {#FD_COS1_14}

```xo
const FD_COS1_14: Int = 16069
```

[Source: `std/jpeg.xo:2060`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2060)

### FD_SIN1_14 {#FD_SIN1_14}

```xo
const FD_SIN1_14: Int = 3196
```

[Source: `std/jpeg.xo:2062`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2062)

### FD_S2C6_14 {#FD_S2C6_14}

```xo
const FD_S2C6_14: Int = 8867
```

[Source: `std/jpeg.xo:2064`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2064)

### FD_S2S6_14 {#FD_S2S6_14}

```xo
const FD_S2S6_14: Int = 21407
```

[Source: `std/jpeg.xo:2066`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2066)

### FD_SQRT2_14 {#FD_SQRT2_14}

```xo
const FD_SQRT2_14: Int = 23170
```

[Source: `std/jpeg.xo:2068`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2068)

### ENC_QUANT_LUMA {#ENC_QUANT_LUMA}

```xo
const ENC_QUANT_LUMA: List[Int] = [
  16,
  11,
  12,
  14,
  12,
  10,
  16,
  14,
  13,
  14,
  18,
  17,
  16,
  19,
  24,
  40,
  26,
  24,
  22,
  22,
  24,
  49,
  35,
  37,
  29,
  40,
  58,
  51,
  61,
  60,
  57,
  51,
  56,
  55,
  64,
  72,
  92,
  78,
  64,
  68,
  87,
  69,
  55,
  56,
  80,
  109,
  81,
  87,
  95,
  98,
  103,
  104,
  103,
  62,
  77,
  113,
  121,
  112,
  100,
  120,
  92,
  101,
  103,
  99,
]
```

[Source: `std/jpeg.xo:2070`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2070)

### ENC_QUANT_CHROMA {#ENC_QUANT_CHROMA}

```xo
const ENC_QUANT_CHROMA: List[Int] = [
  17,
  18,
  18,
  24,
  21,
  24,
  47,
  26,
  26,
  47,
  99,
  66,
  56,
  66,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
  99,
]
```

[Source: `std/jpeg.xo:2137`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2137)

### ENC_LUM_DC_COUNT {#ENC_LUM_DC_COUNT}

```xo
const ENC_LUM_DC_COUNT: List[Int] = [
  0,
  1,
  5,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
]
```

[Source: `std/jpeg.xo:2204`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2204)

### ENC_LUM_DC_VALUE {#ENC_LUM_DC_VALUE}

```xo
const ENC_LUM_DC_VALUE: List[Int] = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
]
```

[Source: `std/jpeg.xo:2223`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2223)

### ENC_LUM_AC_COUNT {#ENC_LUM_AC_COUNT}

```xo
const ENC_LUM_AC_COUNT: List[Int] = [
  0,
  2,
  1,
  3,
  3,
  2,
  4,
  3,
  5,
  5,
  4,
  4,
  0,
  0,
  1,
  125,
]
```

[Source: `std/jpeg.xo:2238`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2238)

### ENC_LUM_AC_VALUE {#ENC_LUM_AC_VALUE}

```xo
const ENC_LUM_AC_VALUE: List[Int] = [
  1,
  2,
  3,
  0,
  4,
  17,
  5,
  18,
  33,
  49,
  65,
  6,
  19,
  81,
  97,
  7,
  34,
  113,
  20,
  50,
  129,
  145,
  161,
  8,
  35,
  66,
  177,
  193,
  21,
  82,
  209,
  240,
  36,
  51,
  98,
  114,
  130,
  9,
  10,
  22,
  23,
  24,
  25,
  26,
  37,
  38,
  39,
  40,
  41,
  42,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  67,
  68,
  69,
  70,
  71,
  72,
  73,
  74,
  83,
  84,
  85,
  86,
  87,
  88,
  89,
  90,
  99,
  100,
  101,
  102,
  103,
  104,
  105,
  106,
  115,
  116,
  117,
  118,
  119,
  120,
  121,
  122,
  131,
  132,
  133,
  134,
  135,
  136,
  137,
  138,
  146,
  147,
  148,
  149,
  150,
  151,
  152,
  153,
  154,
  162,
  163,
  164,
  165,
  166,
  167,
  168,
  169,
  170,
  178,
  179,
  180,
  181,
  182,
  183,
  184,
  185,
  186,
  194,
  195,
  196,
  197,
  198,
  199,
  200,
  201,
  202,
  210,
  211,
  212,
  213,
  214,
  215,
  216,
  217,
  218,
  225,
  226,
  227,
  228,
  229,
  230,
  231,
  232,
  233,
  234,
  241,
  242,
  243,
  244,
  245,
  246,
  247,
  248,
  249,
  250,
]
```

[Source: `std/jpeg.xo:2257`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2257)

### ENC_CHR_DC_COUNT {#ENC_CHR_DC_COUNT}

```xo
const ENC_CHR_DC_COUNT: List[Int] = [
  0,
  3,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  0,
  0,
  0,
  0,
]
```

[Source: `std/jpeg.xo:2422`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2422)

### ENC_CHR_DC_VALUE {#ENC_CHR_DC_VALUE}

```xo
const ENC_CHR_DC_VALUE: List[Int] = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
]
```

[Source: `std/jpeg.xo:2441`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2441)

### ENC_CHR_AC_COUNT {#ENC_CHR_AC_COUNT}

```xo
const ENC_CHR_AC_COUNT: List[Int] = [
  0,
  2,
  1,
  2,
  4,
  4,
  3,
  4,
  7,
  5,
  4,
  4,
  0,
  1,
  2,
  119,
]
```

[Source: `std/jpeg.xo:2456`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2456)

### ENC_CHR_AC_VALUE {#ENC_CHR_AC_VALUE}

```xo
const ENC_CHR_AC_VALUE: List[Int] = [
  0,
  1,
  2,
  3,
  17,
  4,
  5,
  33,
  49,
  6,
  18,
  65,
  81,
  7,
  97,
  113,
  19,
  34,
  50,
  129,
  8,
  20,
  66,
  145,
  161,
  177,
  193,
  9,
  35,
  51,
  82,
  240,
  21,
  98,
  114,
  209,
  10,
  22,
  36,
  52,
  225,
  37,
  241,
  23,
  24,
  25,
  26,
  38,
  39,
  40,
  41,
  42,
  53,
  54,
  55,
  56,
  57,
  58,
  67,
  68,
  69,
  70,
  71,
  72,
  73,
  74,
  83,
  84,
  85,
  86,
  87,
  88,
  89,
  90,
  99,
  100,
  101,
  102,
  103,
  104,
  105,
  106,
  115,
  116,
  117,
  118,
  119,
  120,
  121,
  122,
  130,
  131,
  132,
  133,
  134,
  135,
  136,
  137,
  138,
  146,
  147,
  148,
  149,
  150,
  151,
  152,
  153,
  154,
  162,
  163,
  164,
  165,
  166,
  167,
  168,
  169,
  170,
  178,
  179,
  180,
  181,
  182,
  183,
  184,
  185,
  186,
  194,
  195,
  196,
  197,
  198,
  199,
  200,
  201,
  202,
  210,
  211,
  212,
  213,
  214,
  215,
  216,
  217,
  218,
  226,
  227,
  228,
  229,
  230,
  231,
  232,
  233,
  234,
  242,
  243,
  244,
  245,
  246,
  247,
  248,
  249,
  250,
]
```

[Source: `std/jpeg.xo:2475`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2475)

### ENC_BITCOUNT {#ENC_BITCOUNT}

```xo
const ENC_BITCOUNT: List[Int] = [
  0,
  1,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  5,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  6,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
  8,
]
```

[Source: `std/jpeg.xo:2640`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2640)

## Types

### Subsample {#Subsample}

```xo
pub type Subsample = image.Subsample
```

Deprecated since 0.58: use image.Subsample: the same variants (0.59 removes it)

[Source: `std/jpeg.xo:23`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L23)

### Config {#Config}

```xo
pub struct Config {
  pub width: Int
  pub height: Int
  pub model: image.Model
}
```

The size and image type of a JPEG (Go's image.Config).

[Source: `std/jpeg.xo:26`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L26)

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

[Source: `std/jpeg.xo:37`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L37)

#### JpegErr.display {#JpegErr.display}

```xo
pub fn (e: JpegErr) display() -> Str
```

[Source: `std/jpeg.xo:44`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L44)

### Dec {#Dec}

```xo
struct Dec {
  data: Bytes = b""
  i: Int = 0
  n_unread: Int = 0
  ba: Int = 0
  bm: Int = 0
  bn: Int = 0
  ec: Int = 0
  w: Int = 0
  h: Int = 0
  n_comp: Int = 0
  ri: Int = 0
  baseline: Bool = false
  progressive: Bool = false
  jfif: Bool = false
  adobe_valid: Bool = false
  adobe_t: Int = 0
  eob_run: Int = 0
  ch: List[Int] = []
  cv: List[Int] = []
  cc: List[Int] = []
  ctq: List[Int] = []
  hn: List[Int] = []
  hlut: List[Int] = []
  hvals: List[Int] = []
  hmin: List[Int] = []
  hmax: List[Int] = []
  hidx: List[Int] = []
  quant: List[Int] = []
  made: Bool = false
  ystride: Int = 0
  cstride: Int = 0
  kstride: Int = 0
  py: BytesBuilder = BytesBuilder.new()
  pcb: BytesBuilder = BytesBuilder.new()
  pcr: BytesBuilder = BytesBuilder.new()
  pk: BytesBuilder = BytesBuilder.new()
  pcoef: List[Int32] = []
  pbase: List[Int] = []
  coff: List[Int] = []
  bpm: Int = 0
  ptotal: Int = 0
  zc: List[Int32] = []
  ysz: Int = 0
  csz: Int = 0
  ksz: Int = 0
  zb: Bytes = b""
  mxx: Int = 0
  myy: Int = 0
}
```

The decoder's state (Go's decoder struct). A Huffman table t (tc * 4 +
th) has its codes count in hn[t], its look-up table in hlut[t * 256 ..],
its values in hvals[t * 256 ..] and its minCodes, maxCodes and
valsIndices in hmin, hmax and hidx[t * 16 ..].

[Source: `std/jpeg.xo:442`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L442)

### Enc {#Enc}

```xo
struct Enc {
  out: BytesBuilder
  acc: Int
  n: Int
}
```

[Source: `std/jpeg.xo:2899`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2899)

## Functions

### decode {#decode}

```xo
pub fn decode(data: Bytes, max_pixels: Int = 100000000) -> image.Image ! JpegErr
```

Go's jpeg.Decode. A header over max_pixels pixels is refused before
anything is allocated (Go allocates from the header).

[Source: `std/jpeg.xo:55`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L55)

### decode_config {#decode_config}

```xo
pub fn decode_config(data: Bytes) -> Config ! JpegErr
```

Go's jpeg.DecodeConfig: the size and image type without the pixels.

[Source: `std/jpeg.xo:62`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L62)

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

[Source: `std/jpeg.xo:90`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L90)

### fmt_err {#fmt_err}

```xo
fn fmt_err(msg: Str) -> JpegErr
```

[Source: `std/jpeg.xo:409`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L409)

### unsup {#unsup}

```xo
fn unsup(msg: Str) -> JpegErr
```

[Source: `std/jpeg.xo:411`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L411)

### bit_err {#bit_err}

```xo
fn bit_err(code: Int) -> JpegErr
```

The error of a failed bit reader (the codes decode_huffman, decode_bit,
decode_bits and receive_extend leave).

[Source: `std/jpeg.xo:415`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L415)

### w32 {#w32}

```xo
fn w32(x: Int) -> Int
```

[Source: `std/jpeg.xo:428`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L428)

### zlist {#zlist}

```xo
fn zlist(n: Int) -> List[Int]
```

[Source: `std/jpeg.xo:430`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L430)

### dec_new {#dec_new}

```xo
fn dec_new(data: Bytes) -> Dec
```

[Source: `std/jpeg.xo:500`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L500)

### read_byte {#read_byte}

```xo
fn read_byte(var d: Dec) -> Int
```

The next byte, or -1 at the end of the data (Go's io.ErrUnexpectedEOF).

[Source: `std/jpeg.xo:519`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L519)

### unread_stuffed {#unread_stuffed}

```xo
fn unread_stuffed(var d: Dec)
```

Undoes the most recent read_byte_stuffed: gives a byte of data back from
the bits to the data (Go's unreadByteStuffedByte).

[Source: `std/jpeg.xo:531`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L531)

### read_byte_stuffed {#read_byte_stuffed}

```xo
fn read_byte_stuffed(var d: Dec) -> Int
```

The next byte of Huffman data: the byte, -1 at the end of the data, or -2
for a 0xff not followed by 0x00 (Go's errMissingFF00).

[Source: `std/jpeg.xo:543`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L543)

### unread_overshoot {#unread_overshoot}

```xo
fn unread_overshoot(var d: Dec)
```

The overshot bytes given back before a read that ignores byte stuffing.

[Source: `std/jpeg.xo:579`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L579)

### read_full {#read_full}

```xo
fn read_full(var d: Dec, n: Int) -> Int
```

Reads n bytes without regard to byte stuffing: the offset of the first,
or -1 when the data ends first.

[Source: `std/jpeg.xo:590`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L590)

### ignore {#ignore}

```xo
fn ignore(var d: Dec, n: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:601`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L601)

### ensure_nbits {#ensure_nbits}

```xo
fn ensure_nbits(var d: Dec, n: Int) -> Int
```

Reads bytes until the bits hold n: 0, or the code of the failure (-1
short Huffman data, -2 missing 0xff00).

[Source: `std/jpeg.xo:612`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L612)

### receive_extend {#receive_extend}

```xo
fn receive_extend(var d: Dec, t: Int) -> Int
```

RECEIVE and EXTEND of section F.2.2.1; ERRV on failure.

[Source: `std/jpeg.xo:633`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L633)

### decode_huffman {#decode_huffman}

```xo
fn decode_huffman(var d: Dec, t: Int) -> Int
```

The next Huffman coded value of table t, or a negative code (-1, -2 as
ensure_nbits, -3 uninitialized table, -4 bad code).

[Source: `std/jpeg.xo:652`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L652)

### decode_bit {#decode_bit}

```xo
fn decode_bit(var d: Dec) -> Int
```

One bit (0 or 1), or -1 with the code in d.ec.

[Source: `std/jpeg.xo:699`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L699)

### decode_bits {#decode_bits}

```xo
fn decode_bits(var d: Dec, n: Int) -> Int
```

n bits, or -1 with the code in d.ec.

[Source: `std/jpeg.xo:714`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L714)

### byte_at {#byte_at}

```xo
fn byte_at(d: Dec, at: Int) -> Int
```

[Source: `std/jpeg.xo:728`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L728)

### process_dht {#process_dht}

```xo
fn process_dht(var d: Dec, n0: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:730`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L730)

### process_dqt {#process_dqt}

```xo
fn process_dqt(var d: Dec, n0: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:815`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L815)

### process_dri {#process_dri}

```xo
fn process_dri(var d: Dec, n: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:864`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L864)

### process_app0 {#process_app0}

```xo
fn process_app0(var d: Dec, n0: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:875`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L875)

### process_app14 {#process_app14}

```xo
fn process_app14(var d: Dec, n0: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:891`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L891)

### process_sof {#process_sof}

```xo
fn process_sof(var d: Dec, n: Int) -> () ! JpegErr
```

[Source: `std/jpeg.xo:910`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L910)

### make_img {#make_img}

```xo
fn make_img(var d: Dec, mxx: Int, myy: Int)
```

Sizes the planes and the coefficient store (Go's makeImg). Nothing is
written yet: Go's make returns pages the system zeroes on first touch,
so a frame header asking for a large image costs Go nothing until its
scans decode; the planes and coefficients here grow to the blocks the
scans reach (ensure_plane, ensure_coef), and a decode that fails early
touches no more.

[Source: `std/jpeg.xo:998`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L998)

### ensure_plane {#ensure_plane}

```xo
fn ensure_plane(var p: BytesBuilder, zb: Bytes, need: Int, full: Int)
```

Writes zero bytes to p until it holds need bytes (at most full): the
rows before a block are zero until a scan stores them, as in Go's
fresh planes.

[Source: `std/jpeg.xo:1047`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1047)

### coef_at {#coef_at}

```xo
fn coef_at(d: Dec, ci: Int, bx: Int, by: Int) -> Int
```

The index of the first coefficient of block (bx, by) of component ci
in the MCU ordered store: block (bx, by) is in MCU (bx / h, by / v).

[Source: `std/jpeg.xo:1067`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1067)

### coef_get {#coef_get}

```xo
fn coef_get(d: Dec, u: Int) -> Int
```

Coefficient u: 0 past the store's end (a block no scan has written).

[Source: `std/jpeg.xo:1075`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1075)

### coef_set {#coef_set}

```xo
fn coef_set(var d: Dec, u: Int, v: Int)
```

Sets coefficient u to v, growing the store to u's block first: only a
scan that writes a block grows the store (an end-of-band run skips
blocks without a write, so it touches none).

[Source: `std/jpeg.xo:1082`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1082)

### ensure_coef {#ensure_coef}

```xo
fn ensure_coef(var d: Dec, need: Int)
```

Grows the coefficient store to need entries (doubling, at most the
frame's), with zeros.

[Source: `std/jpeg.xo:1091`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1091)

### reconstruct_block {#reconstruct_block}

```xo
fn reconstruct_block(var d: Dec, var b: List[Int], bx: Int, by: Int, ci: Int)
```

Dequantizes, runs the inverse DCT and stores the block (Go's
reconstructBlock).

[Source: `std/jpeg.xo:1132`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1132)

### reconstruct_dc {#reconstruct_dc}

```xo
fn reconstruct_dc(var d: Dec, var b: List[Int], bx: Int, by: Int, ci: Int)
```

Reconstructs a block holding only its DC term: idct_rows gives the
first row DC \<\< 17 (wrapped to 32 bits) in every place and the other
rows zero, and idct_cols then gives every pixel (that + 524288,
wrapped) >> 20, so the 64 values are one (Go's idct computes the same
through its all AC zero row shortcut and its column pass).

[Source: `std/jpeg.xo:1147`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1147)

### store_block {#store_block}

```xo
fn store_block(var d: Dec, b: List[Int], bx: Int, by: Int, ci: Int)
```

Stores block b, already through the inverse DCT, at (bx, by) of
component ci's plane.

[Source: `std/jpeg.xo:1158`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1158)

### refine_nonzeroes {#refine_nonzeroes}

```xo
fn refine_nonzeroes(var d: Dec, pb: Int, zig0: Int, zig_end: Int, nz0: Int, delta: Int) -> Int
```

Refines non-zero entries of b in zig-zag order, skipping the first nz zero
entries when nz >= 0; the position it stopped at, or a negative bit error
code.

[Source: `std/jpeg.xo:1210`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1210)

### refine {#refine}

```xo
fn refine(var d: Dec, pb: Int, ta: Int, zig_start: Int, zig_end: Int, delta: Int) -> () ! JpegErr
```

A successive approximation refinement block (Go's refine, section G.1.2).

[Source: `std/jpeg.xo:1241`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1241)

### find_rst {#find_rst}

```xo
fn find_rst(var d: Dec, expected: Int, t0_in: Int, t1_in: Int) -> () ! JpegErr
```

Advances past the next RST marker that matches expected, given the two
bytes t0 and t1 read where it should be (Go's findRST).

[Source: `std/jpeg.xo:1314`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1314)

### load_block {#load_block}

```xo
fn load_block(d: Dec, base: Int, var b: List[Int])
```

[Source: `std/jpeg.xo:1345`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1345)

### process_sos {#process_sos}

```xo
fn process_sos(var d: Dec, n: Int, max_pixels: Int) -> () ! JpegErr
```

A scan (Go's processSOS, section B.2.3).

[Source: `std/jpeg.xo:1359`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1359)

### reconstruct_progressive {#reconstruct_progressive}

```xo
fn reconstruct_progressive(var d: Dec)
```

Dequantizes and stores every block a progressive image gathered (Go's
reconstructProgressiveImage).

[Source: `std/jpeg.xo:1593`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1593)

### is_rgb {#is_rgb}

```xo
fn is_rgb(d: Dec) -> Bool
```

Whether the 3 component image is RGB, not YCbCr (Go's isRGB).

[Source: `std/jpeg.xo:1625`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1625)

### subsample_of {#subsample_of}

```xo
fn subsample_of(d: Dec) -> image.Subsample
```

[Source: `std/jpeg.xo:1635`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1635)

### crop {#crop}

```xo
fn crop(plane: Bytes, stride: Int, w: Int, h: Int) -> Bytes
```

The part of a plane that is the image: rows of w bytes out of rows of
stride bytes.

[Source: `std/jpeg.xo:1657`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1657)

### ycbcr_rgb {#ycbcr_rgb}

```xo
fn ycbcr_rgb(y: Int, cb: Int, cr: Int) -> Int
```

color.YCbCrToRGB: three bytes packed as r \<\< 16 | g \<\< 8 | b.

[Source: `std/jpeg.xo:1669`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1669)

### chroma_dims {#chroma_dims}

```xo
fn chroma_dims(sub: image.Subsample, w: Int, h: Int) -> (Int, Int)
```

[Source: `std/jpeg.xo:1686`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1686)

### ratios {#ratios}

```xo
fn ratios(sub: image.Subsample) -> (Int, Int)
```

[Source: `std/jpeg.xo:1697`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1697)

### finish {#finish}

```xo
fn finish(var d: Dec) -> image.Image ! JpegErr
```

The result once the segments are read (the end of Go's decode).

[Source: `std/jpeg.xo:1709`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1709)

### segments {#segments}

```xo
fn segments(var d: Dec, config_only: Bool, max_pixels: Int) -> Bool ! JpegErr
```

Reads the segments; with config_only stops at the first scan (or after
the frame header of a JFIF file), as Go's decode does. Ok(true) means the
image is complete (EOI seen).

[Source: `std/jpeg.xo:1794`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1794)

### idct_rows {#idct_rows}

```xo
fn idct_rows(var b: List[Int])
```

[Source: `std/jpeg.xo:1889`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1889)

### idct_cols {#idct_cols}

```xo
fn idct_cols(var b: List[Int])
```

[Source: `std/jpeg.xo:1966`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L1966)

### enc_emit {#enc_emit}

```xo
fn enc_emit(var e: Enc, bits: Int, nb: Int)
```

[Source: `std/jpeg.xo:2905`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2905)

### enc_lut {#enc_lut}

```xo
fn enc_lut(count: List[Int], value: List[Int]) -> List[Int]
```

A look-up table of a Huffman specification: the codeword size in the high
bits (shifted by 24) and the codeword in the low 24 (Go's huffmanLUT).

[Source: `std/jpeg.xo:2921`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2921)

### enc_huff {#enc_huff}

```xo
fn enc_huff(var e: Enc, lut: List[Int], value: Int)
```

[Source: `std/jpeg.xo:2937`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2937)

### enc_huff_rle {#enc_huff_rle}

```xo
fn enc_huff_rle(var e: Enc, lut: List[Int], run: Int, value: Int)
```

[Source: `std/jpeg.xo:2942`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2942)

### enc_div {#enc_div}

```xo
fn enc_div(a: Int, d: Int, m: Int) -> Int
```

Go's div: a / d rounded to the nearest integer, not toward zero, as a
multiply by m = ceil(2^31 / d) (exact for |a| below 2^20, d below 2^11
here; the coefficients are below 2^15).

[Source: `std/jpeg.xo:2967`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2967)

### enc_divs {#enc_divs}

```xo
fn enc_divs(quant: List[Int]) -> List[Int]
```

The divisors 8 * quant and their multipliers for enc_div.

[Source: `std/jpeg.xo:2975`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2975)

### fdct {#fdct}

```xo
fn fdct(var b: List[Int], off: Int)
```

The forward DCT of Go's dct.go on the 64 values of b at off, in place.

[Source: `std/jpeg.xo:2987`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L2987)

### enc_block {#enc_block}

```xo
fn enc_block(var e: Enc, var b: List[Int], off: Int, dv: List[Int], dc_lut: List[Int], ac_lut: List[Int], prev_dc: Int) -> Int
```

Go's writeBlock: the block at off (natural order), quantized with q and
written; the DC value (post quantization) is returned.

[Source: `std/jpeg.xo:3120`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L3120)

### rgb_ycc {#rgb_ycc}

```xo
fn rgb_ycc(r: Int, g: Int, b: Int) -> (Int, Int, Int)
```

color.RGBToYCbCr.

[Source: `std/jpeg.xo:3147`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L3147)

### min2 {#min2}

```xo
fn min2(a: Int, b: Int) -> Int
```

[Source: `std/jpeg.xo:3170`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L3170)

### enc_scale {#enc_scale}

```xo
fn enc_scale(var dst: List[Int], src: List[Int])
```

Go's scale: the 16x16 region of the four blocks at 256 of src to the 8x8
block at 0 of dst.

[Source: `std/jpeg.xo:3174`](https://github.com/xo-lang/xo/blob/main/std/jpeg.xo#L3174)
