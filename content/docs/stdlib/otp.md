---
title: "std/otp"
linkTitle: "otp"
description: "One time passwords: HOTP (RFC 4226), TOTP (RFC 6238) and the otpauth:// URI an authenticator app scans, over std/crypto's hmac and std/base32."
toc: true
module: "std/otp"
source: "https://github.com/xo-lang/xo/blob/main/std/otp.xo"
generated: "scripts/sync-content.py from `xo doc std/otp`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`STEAM`](#STEAM)
- const [`QR_M`](#QR_M)
- const [`QR_FORMAT_M`](#QR_FORMAT_M)
- const [`QR_VERSION_BITS`](#QR_VERSION_BITS)
- const [`QR_ALNUM`](#QR_ALNUM)
- type [`Encoder`](#Encoder)
- type [`Key`](#Key)
  - method [`Key.secret_bytes`](#Key.secret_bytes)
  - method [`Key.image`](#Key.image)
- type [`OtpErr`](#OtpErr)
  - method [`OtpErr.display`](#OtpErr.display)
- fn [`hotp`](#hotp)
- fn [`totp`](#totp)
- fn [`verify`](#verify)
- fn [`generate_secret`](#generate_secret)
- fn [`uri`](#uri)
- fn [`hotp_uri`](#hotp_uri)
- fn [`algo_name`](#algo_name)
- fn [`key_uri`](#key_uri)
- fn [`check_params`](#check_params)
- fn [`parse_uri`](#parse_uri)
- fn [`in_steam`](#in_steam)
- fn [`uint_or`](#uint_or)
- fn [`pow10`](#pow10)
- fn [`qr_bits`](#qr_bits)
- fn [`qr_total_bytes`](#qr_total_bytes)
- fn [`qr_count_bits`](#qr_count_bits)
- fn [`qr_version`](#qr_version)
- fn [`qr_add`](#qr_add)
- fn [`qr_pad`](#qr_pad)
- fn [`qr_atoi`](#qr_atoi)
- fn [`qr_numeric`](#qr_numeric)
- fn [`qr_alnum`](#qr_alnum)
- fn [`qr_byte`](#qr_byte)
- fn [`qr_ecc`](#qr_ecc)
- fn [`qr_mul`](#qr_mul)
- fn [`qr_codewords`](#qr_codewords)
- fn [`qr_align`](#qr_align)
- fn [`qr_render`](#qr_render)
- fn [`qr_set_all`](#qr_set_all)
- fn [`qr_format`](#qr_format)
- fn [`qr_mask`](#qr_mask)
- fn [`qr_penalty`](#qr_penalty)

## Constants

### STEAM {#STEAM}

```xo
const STEAM: Str = "23456789BCDFGHJKMNPQRTVWXY"
```

Steam Guard's alphabet (pquerna/otp hotp.go).

[Source: `std/otp.xo:25`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L25)

### QR_M {#QR_M}

```xo
const QR_M: List[(Int, Int, Int, Int, Int)] = [
  (10, 1, 16, 0, 0),
  (16, 1, 28, 0, 0),
  (26, 1, 44, 0, 0),
  (18, 2, 32, 0, 0),
  (24, 2, 43, 0, 0),
  (16, 4, 27, 0, 0),
  (18, 4, 31, 0, 0),
  (22, 2, 38, 2, 39),
  (22, 3, 36, 2, 37),
  (26, 4, 43, 1, 44),
  (30, 1, 50, 4, 51),
  (22, 6, 36, 2, 37),
  (22, 8, 37, 1, 38),
  (24, 4, 40, 5, 41),
  (24, 5, 41, 5, 42),
  (28, 7, 45, 3, 46),
  (28, 10, 46, 1, 47),
  (26, 9, 43, 4, 44),
  (26, 3, 44, 11, 45),
  (26, 3, 41, 13, 42),
  (26, 17, 42, 0, 0),
  (28, 17, 46, 0, 0),
  (28, 4, 47, 14, 48),
  (28, 6, 45, 14, 46),
  (28, 8, 47, 13, 48),
  (28, 19, 46, 4, 47),
  (28, 22, 45, 3, 46),
  (28, 3, 45, 23, 46),
  (28, 21, 45, 7, 46),
  (28, 19, 47, 10, 48),
  (28, 2, 46, 29, 47),
  (28, 10, 46, 23, 47),
  (28, 14, 46, 21, 47),
  (28, 14, 46, 23, 47),
  (28, 12, 47, 26, 48),
  (28, 6, 47, 34, 48),
  (28, 29, 46, 14, 47),
  (28, 13, 46, 32, 47),
  (28, 40, 47, 7, 48),
  (28, 18, 47, 31, 48),
]
```

boombuler/barcode qr versionInfos at level M, one row per version 1 to 40:
(ecc codewords per block, blocks in group 1, data codewords per block
in group 1, blocks in group 2, data codewords per block in group 2).

[Source: `std/otp.xo:364`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L364)

### QR_FORMAT_M {#QR_FORMAT_M}

```xo
const QR_FORMAT_M: List[Int] = [
  21522,
  20773,
  24188,
  23371,
  17913,
  16590,
  20375,
  19104,
]
```

The 15 format bits at level M per mask (boombuler formatInfos[M]), bit
14 the first written.

[Source: `std/otp.xo:409`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L409)

### QR_VERSION_BITS {#QR_VERSION_BITS}

```xo
const QR_VERSION_BITS: List[Int] = [
  31892,
  34236,
  39577,
  42195,
  48118,
  51042,
  55367,
  58893,
  63784,
  68472,
  70749,
  76311,
  79154,
  84390,
  87683,
  92361,
  96236,
  102084,
  102881,
  110507,
  110734,
  117786,
  119615,
  126325,
  127568,
  133589,
  136944,
  141498,
  145311,
  150283,
  152622,
  158308,
  161089,
  167017,
]
```

The 18 version bits of versions 7 to 40 (boombuler versionInfoBitsByVersion),
bit 17 the first of the Go list.

[Source: `std/otp.xo:422`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L422)

### QR_ALNUM {#QR_ALNUM}

```xo
const QR_ALNUM: Str = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"
```

[Source: `std/otp.xo:459`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L459)

## Types

### Encoder {#Encoder}

```xo
pub enum Encoder {
  Decimal
  Steam
}
```

How a code is written (pquerna/otp's Encoder): decimal digits, or
Steam Guard's alphabet of 26 digits and capitals (`23456789BCDFGHJKMNPQRTVWXY`),
the truncated value written lowest place first, `digits` places (Steam
uses 5).

[Source: `std/otp.xo:19`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L19)

### Key {#Key}

```xo
pub struct Key {
  pub uri: Str
  pub kind: Str
  pub issuer: Str
  pub account: Str
  pub secret: Str
  pub period: Int
  pub digits: Int
  pub algo: crypto.Hash
  pub encoder: Encoder
}
```

An otpauth:// URI read back (pquerna/otp's NewKeyFromURL and Key's
methods). `kind` is the host (`totp` or `hotp`); `issuer` the
`issuer` parameter, else the label's part before `:`; `account` the
label after `:` (all of it without one); `secret` the base32 text as
written (`secret_bytes` decodes it); `period` (30) and `digits` (6)
when the parameter is missing, not an unsigned decimal or past Int
(pquerna/otp keeps the uint64); `algo` from
`algorithm` in any case (`md5`, `sha256`, `sha512`, else Sha1; hotp
refuses Md5, whose 16 byte MAC is too short for RFC 4226's truncation,
where pquerna/otp's index goes out of range);
`encoder` Steam for `encoder=steam`. `uri` is the input without the
white space around it. The text fields are as std/url decodes them: a
byte that is not UTF-8 stays its `%XX` escape (Go keeps the byte).

[Source: `std/otp.xo:199`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L199)

#### Key.secret_bytes {#Key.secret_bytes}

```xo
pub fn (k: Key) secret_bytes() -> Bytes ! OtpErr
```

The secret as pquerna/otp decodes it: white space trimmed, `=` padded
to a multiple of 8, upper cased, standard base32; an error otherwise
(`otp: Decoding of secret as base32 failed.`, pquerna's text).

[Source: `std/otp.xo:252`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L252)

#### Key.image {#Key.image}

```xo
pub fn (k: Key) image(width: Int, height: Int) -> image.Image ! OtpErr
```

The URI as a QR code (pquerna/otp's Key.Image): error correction level
M, the smallest version that holds it in numeric, alphanumeric or byte
mode (the first that fits, in that order), the mask with the lowest
penalty, scaled by the largest whole factor that fits width x height
and centered, with no quiet zone; a Gray image, 0 for a dark module
and 255 for a light one. Errors with boombuler's texts: `No encoding
found to encode "URI"` when the URI is too long, `can not scale barcode
to an image smaller than NxN` when width or height is under the code's
size.

[Source: `std/otp.xo:325`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L325)

### OtpErr {#OtpErr}

```xo
pub struct OtpErr {
  pub msg: Str
}
```

Displays as `otp: ...`.

[Source: `std/otp.xo:212`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L212)

#### OtpErr.display {#OtpErr.display}

```xo
pub fn (e: OtpErr) display() -> Str
```

[Source: `std/otp.xo:216`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L216)

## Functions

### hotp {#hotp}

```xo
pub fn hotp(secret: Bytes, counter: Int, digits: Int = 6, algo: crypto.Hash = crypto.Hash.Sha1, encoder: Encoder = Encoder.Decimal) -> Str
```

The HOTP code (RFC 4226) of counter: `digits` decimal digits (6 to 8,
zero padded), HMAC over algo (Sha1, Sha256 or Sha512), the 8 byte big endian counter and the dynamic
truncation of section 5.3. With `Encoder.Steam`, `digits` (1 to 8)
letters of Steam's alphabet instead. A fault for other digits or algo,
or a negative counter.

[Source: `std/otp.xo:32`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L32)

### totp {#totp}

```xo
pub fn totp(secret: Bytes, unix: Int, period: Int = 30, digits: Int = 6, algo: crypto.Hash = crypto.Hash.Sha1, encoder: Encoder = Encoder.Decimal) -> Str
```

The TOTP code (RFC 6238) at unix seconds: hotp of `unix / period`, an
integer quotient (pquerna/otp floors a float64 quotient, which rounds
once unix passes 2^53). A fault for a period under 1 or a negative unix, and hotp's.

[Source: `std/otp.xo:65`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L65)

### verify {#verify}

```xo
pub fn verify(secret: Bytes, code: Str, unix: Int, period: Int = 30, digits: Int = 6, algo: crypto.Hash = crypto.Hash.Sha1, skew: Int = 1, encoder: Encoder = Encoder.Decimal) -> Int?
```

The time step (`unix / period` plus an offset, the counter that was
hashed) whose TOTP code is `code`, among the step of `unix` and `skew`
steps either side (clock drift); None when none matches. The caller
stores the last step it accepted and rejects a step that is not later
(RFC 6238 section 5.2, replay). Each candidate is compared in constant
time and every one is compared, so the time taken does not say which
matched. A code that is not `digits` ASCII digits (letters of Steam's
alphabet with `Encoder.Steam`) is None, never a fault: it is untrusted
input. Does not remember a used code. Unlike pquerna/otp's
totp.ValidateCustom, white space around the code is not trimmed, a
step under 0 is skipped (pquerna wraps it to 2^64 minus it) and the
step is an integer quotient (as `totp`).

[Source: `std/otp.xo:87`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L87)

### generate_secret {#generate_secret}

```xo
pub fn generate_secret(r: Rand, len: Int = 20) -> Bytes uses rand
```

A random secret of len bytes (20, the length of an HMAC-SHA1 key, is
what authenticator apps expect).

[Source: `std/otp.xo:126`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L126)

### uri {#uri}

```xo
pub fn uri(issuer: Str, account: Str, secret: Bytes, period: Int = 30, digits: Int = 6, algo: crypto.Hash = crypto.Hash.Sha1) -> Str
```

The Key URI Format of an authenticator app (Google Authenticator wiki,
pquerna/otp's totp.Generate): `otpauth://totp/ISSUER:ACCOUNT?algorithm=SHA1&digits=6&issuer=ISSUER&period=30&secret=BASE32`,
the parameters sorted, the label escaped as a URL path (a `/` stays)
and the values as path segments (a space is `%20`, as pquerna's
EncodeQuery writes it), the secret unpadded base32.

[Source: `std/otp.xo:135`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L135)

### hotp_uri {#hotp_uri}

```xo
pub fn hotp_uri(issuer: Str, account: Str, secret: Bytes, digits: Int = 6, algo: crypto.Hash = crypto.Hash.Sha1) -> Str
```

The Key URI of an HOTP key (pquerna/otp's hotp.Generate):
`otpauth://hotp/ISSUER:ACCOUNT?algorithm=SHA1&digits=6&issuer=ISSUER&secret=BASE32`,
escaped as `uri` escapes it. The counter is not in it, as in pquerna's
(an app starts at 0).

[Source: `std/otp.xo:144`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L144)

### algo_name {#algo_name}

```xo
fn algo_name(algo: crypto.Hash) -> Str
```

[Source: `std/otp.xo:149`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L149)

### key_uri {#key_uri}

```xo
fn key_uri(kind: Str, issuer: Str, account: Str, params: List[(Str, Str)]) -> Str
```

url.URL{Scheme: "otpauth", Host: kind, Path: "/ISSUER:ACCOUNT",
RawQuery: EncodeQuery(params)}.String(); params come sorted by name.

[Source: `std/otp.xo:159`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L159)

### check_params {#check_params}

```xo
fn check_params(digits: Int, algo: crypto.Hash, encoder: Encoder = Encoder.Decimal)
```

[Source: `std/otp.xo:172`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L172)

### parse_uri {#parse_uri}

```xo
pub fn parse_uri(s: Str) -> Key ! OtpErr
```

The Key of an otpauth:// URI (pquerna/otp's NewKeyFromURL): only a URI
std/url cannot parse is an error (url.parse's text).

[Source: `std/otp.xo:220`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L220)

### in_steam {#in_steam}

```xo
fn in_steam(c: UInt8) -> Bool
```

[Source: `std/otp.xo:264`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L264)

### uint_or {#uint_or}

```xo
fn uint_or(s: Str, d: Int) -> Int
```

strconv.ParseUint(s, 10, 64) when it fits Int, else d.

[Source: `std/otp.xo:274`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L274)

### pow10 {#pow10}

```xo
fn pow10(n: Int) -> Int
```

[Source: `std/otp.xo:292`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L292)

### qr_bits {#qr_bits}

```xo
fn qr_bits(content: Str) -> (List[Bool], Int)?
```

The data codewords of level M (bits 4 mode, count, data, terminator and
pad bytes) and the version, the first of encodeAuto's encoders that
fits; None when none does.

[Source: `std/otp.xo:464`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L464)

### qr_total_bytes {#qr_total_bytes}

```xo
fn qr_total_bytes(v: Int) -> Int
```

[Source: `std/otp.xo:474`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L474)

### qr_count_bits {#qr_count_bits}

```xo
fn qr_count_bits(v: Int, mode: Int) -> Int
```

charCountBits of mode 1 numeric, 2 alphanumeric, 4 byte.

[Source: `std/otp.xo:480`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L480)

### qr_version {#qr_version}

```xo
fn qr_version(mode: Int, data_bits: Int) -> Int
```

findSmallestVersionInfo: the first version whose data bytes hold the
mode indicator, the count and data_bits; 0 for none.

[Source: `std/otp.xo:492`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L492)

### qr_add {#qr_add}

```xo
fn qr_add(var bl: List[Bool], value: Int, count: Int)
```

[Source: `std/otp.xo:503`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L503)

### qr_pad {#qr_pad}

```xo
fn qr_pad(var bl: List[Bool], v: Int)
```

addPaddingAndTerminator.

[Source: `std/otp.xo:512`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L512)

### qr_atoi {#qr_atoi}

```xo
fn qr_atoi(p: Bytes) -> Int?
```

Go's strconv.Atoi of a piece, None for an error or a negative value
(encodeNumeric).

[Source: `std/otp.xo:531`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L531)

### qr_numeric {#qr_numeric}

```xo
fn qr_numeric(content: Str) -> (List[Bool], Int)?
```

[Source: `std/otp.xo:556`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L556)

### qr_alnum {#qr_alnum}

```xo
fn qr_alnum(content: Str) -> (List[Bool], Int)?
```

[Source: `std/otp.xo:583`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L583)

### qr_byte {#qr_byte}

```xo
fn qr_byte(content: Str) -> (List[Bool], Int)?
```

[Source: `std/otp.xo:615`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L615)

### qr_ecc {#qr_ecc}

```xo
fn qr_ecc(data: List[Int], n: Int, alog: List[Int], log: List[Int]) -> List[Int]
```

The Reed-Solomon remainder of data over GF(256) (polynomial 285,
generator roots a^0 to a^(n-1)): boombuler's ReedSolomonEncoder.Encode.

[Source: `std/otp.xo:633`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L633)

### qr_mul {#qr_mul}

```xo
fn qr_mul(a: Int, b: Int, alog: List[Int], log: List[Int]) -> Int
```

[Source: `std/otp.xo:678`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L678)

### qr_codewords {#qr_codewords}

```xo
fn qr_codewords(bits: List[Bool], v: Int) -> List[Int]
```

The final codewords: the data split into level M's blocks, each with
its error correction, interleaved (splitToBlocks, interleave).

[Source: `std/otp.xo:687`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L687)

### qr_align {#qr_align}

```xo
fn qr_align(v: Int) -> List[Int]
```

boombuler's alignmentPatternPlacements.

[Source: `std/otp.xo:753`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L753)

### qr_render {#qr_render}

```xo
fn qr_render(data: List[Int], v: Int) -> List[Bool]
```

The 8 masked codes and the occupied map as one grid each, then the one
of least penalty (boombuler's render).

[Source: `std/otp.xo:794`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L794)

### qr_set_all {#qr_set_all}

```xo
fn qr_set_all(var occ: List[Bool], var res: List[Bool], dim: Int, x: Int, y: Int, val: Bool)
```

[Source: `std/otp.xo:940`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L940)

### qr_format {#qr_format}

```xo
fn qr_format(var g: List[Bool], base: Int, dim: Int, bits: Int)
```

drawFormatInfo: the 15 bits (bit 14 first) at both places.

[Source: `std/otp.xo:951`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L951)

### qr_mask {#qr_mask}

```xo
fn qr_mask(x: Int, y: Int, val: Bool, mask: Int) -> Bool
```

[Source: `std/otp.xo:964`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L964)

### qr_penalty {#qr_penalty}

```xo
fn qr_penalty(g: List[Bool], base: Int, dim: Int) -> Int
```

calcPenalty: boombuler's four rules.

[Source: `std/otp.xo:979`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L979)
