---
title: "std/otp"
linkTitle: "otp"
description: "One time passwords: HOTP (RFC 4226), TOTP (RFC 6238) and the otpauth:// URI an authenticator app scans, over std/crypto's hmac and std/base32."
toc: true
module: "std/otp"
source: "https://github.com/xo-lang/xo/blob/main/std/otp.xo"
generated: "scripts/sync-content.py from `xo doc std/otp`; edit the doc comments in the Xo repo, not this file"
---
30 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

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
- fn [`parse_uri`](#parse_uri)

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

### parse_uri {#parse_uri}

```xo
pub fn parse_uri(s: Str) -> Key ! OtpErr
```

The Key of an otpauth:// URI (pquerna/otp's NewKeyFromURL): only a URI
std/url cannot parse is an error (url.parse's text).

[Source: `std/otp.xo:220`](https://github.com/xo-lang/xo/blob/main/std/otp.xo#L220)
