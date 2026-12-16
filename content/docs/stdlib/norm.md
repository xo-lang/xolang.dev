---
title: "std/norm"
linkTitle: "norm"
description: "Unicode normalization of golang.org/x/text/unicode/norm: the four forms of UAX #15 (NFC, NFD, NFKC, NFKD) on Str, so two spellings of the same text (`é` as one rune or `e` and a combining accent) compare equal after `normalize(s, Form.Nfc)`."
toc: true
module: "std/norm"
source: "https://github.com/xo-lang/xo/blob/main/std/norm.xo"
generated: "scripts/sync-content.py from `xo doc std/norm`; edit the doc comments in the Xo repo, not this file"
---
41 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Form`](#Form)
- fn [`unicode_version`](#unicode_version)
- fn [`normalize`](#normalize)
- fn [`is_normalized`](#is_normalized)

## Types

### Form {#Form}

```xo
pub enum Form {
  Nfc
  Nfd
  Nfkc
  Nfkd
} derive Display
```

A normalization form.

[Source: `std/norm.xo:18`](https://github.com/xo-lang/xo/blob/main/std/norm.xo#L18)

## Functions

### unicode_version {#unicode_version}

```xo
pub fn unicode_version() -> Str
```

The Unicode version of the tables (`15.0.0`).

[Source: `std/norm.xo:31`](https://github.com/xo-lang/xo/blob/main/std/norm.xo#L31)

### normalize {#normalize}

```xo
pub fn normalize(s: Str, f: Form) -> Str
```

s in the form f (Form.String). ASCII text is returned as it is.

[Source: `std/norm.xo:34`](https://github.com/xo-lang/xo/blob/main/std/norm.xo#L34)

### is_normalized {#is_normalized}

```xo
pub fn is_normalized(s: Str, f: Form) -> Bool
```

Whether s is already in the form f (Form.IsNormalString).

[Source: `std/norm.xo:137`](https://github.com/xo-lang/xo/blob/main/std/norm.xo#L137)
