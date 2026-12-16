---
title: "std/width"
linkTitle: "width"
description: "The East Asian Width property of UAX #11, as golang.org/x/text/width gives it: whether a rune is wide, narrow, fullwidth, halfwidth or ambiguous in East Asian text, which is what a terminal's column count starts from (std/term's cells, through std/grapheme's cluster_width)."
toc: true
module: "std/width"
source: "https://github.com/xo-lang/xo/blob/main/std/width.xo"
generated: "scripts/sync-content.py from `xo doc std/width`; edit the doc comments in the Xo repo, not this file"
---
12 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Kind`](#Kind)
- fn [`unicode_version`](#unicode_version)
- fn [`lookup`](#lookup)
- fn [`kind_index`](#kind_index)
- fn [`folded`](#folded)
- fn [`narrowed`](#narrowed)
- fn [`widened`](#widened)
- fn [`fold`](#fold)
- fn [`narrow`](#narrow)
- fn [`widen`](#widen)

## Types

### Kind {#Kind}

```xo
pub enum Kind {
  Neutral
  EastAsianAmbiguous
  EastAsianWide
  EastAsianNarrow
  EastAsianFullwidth
  EastAsianHalfwidth
} derive Display
```

The East Asian Width class of a rune (Go's width.Kind).

[Source: `std/width.xo:19`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L19)

## Functions

### unicode_version {#unicode_version}

```xo
pub fn unicode_version() -> Str
```

The Unicode version of the table (`15.0.0`).

[Source: `std/width.xo:36`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L36)

### lookup {#lookup}

```xo
pub fn lookup(r: Rune) -> Kind
```

The East Asian Width class of r (Go's width.LookupRune(r).Kind()).

[Source: `std/width.xo:39`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L39)

### kind_index {#kind_index}

```xo
pub fn kind_index(r: Int) -> Int
```

The index of r's Kind (0 Neutral, 1 Ambiguous, 2 Wide, 3 Narrow, 4
Fullwidth, 5 Halfwidth), for std/grapheme's width without the enum.

[Source: `std/width.xo:58`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L58)

### folded {#folded}

```xo
pub fn folded(r: Rune) -> Rune?
```

The canonical variant of r if it has one (Go's Properties.Folded):
a fullwidth rune's narrow form, a halfwidth rune's wide form.

[Source: `std/width.xo:72`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L72)

### narrowed {#narrowed}

```xo
pub fn narrowed(r: Rune) -> Rune?
```

The narrow variant of a wide, fullwidth or ambiguous r if it has one (Go's
Properties.Narrow).

[Source: `std/width.xo:76`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L76)

### widened {#widened}

```xo
pub fn widened(r: Rune) -> Rune?
```

The wide variant of a narrow or halfwidth r if it has one (Go's
Properties.Wide).

[Source: `std/width.xo:80`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L80)

### fold {#fold}

```xo
pub fn fold(s: Str) -> Str
```

s with every rune that has a canonical variant replaced by it (Go's
width.Fold.String): fullwidth Latin to ASCII, halfwidth katakana to
fullwidth.

[Source: `std/width.xo:85`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L85)

### narrow {#narrow}

```xo
pub fn narrow(s: Str) -> Str
```

s with every rune that has a narrow variant replaced by it (Go's
width.Narrow.String).

[Source: `std/width.xo:89`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L89)

### widen {#widen}

```xo
pub fn widen(s: Str) -> Str
```

s with every rune that has a wide variant replaced by it (Go's
width.Widen.String).

[Source: `std/width.xo:93`](https://github.com/xo-lang/xo/blob/main/std/width.xo#L93)
