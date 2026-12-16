---
title: "std/grapheme"
linkTitle: "grapheme"
description: "Extended grapheme clusters of UAX #29: the user-perceived characters of a Str, so text is cut, counted or reversed without splitting a character made of several runes (`e` and a combining accent, a flag of two regional indicators, an emoji ZWJ sequence, a Hangul syllable of jamo)."
toc: true
module: "std/grapheme"
source: "https://github.com/xo-lang/xo/blob/main/std/grapheme.xo"
generated: "scripts/sync-content.py from `xo doc std/grapheme`; edit the doc comments in the Xo repo, not this file"
---
39 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- fn [`unicode_version`](#unicode_version)
- fn [`clusters`](#clusters)
- fn [`count`](#count)
- fn [`next_break`](#next_break)
- fn [`is_break`](#is_break)
- fn [`cluster_width`](#cluster_width)

## Functions

### unicode_version {#unicode_version}

```xo
pub fn unicode_version() -> Str
```

The Unicode version of the tables (`15.0.0`).

[Source: `std/grapheme.xo:20`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L20)

### clusters {#clusters}

```xo
pub fn clusters(s: Str) -> List[Str]
```

The grapheme clusters of s in order, each a view into s; joined, they
are s. An empty s has none (uniseg's Graphemes).

[Source: `std/grapheme.xo:24`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L24)

### count {#count}

```xo
pub fn count(s: Str) -> Int
```

The number of grapheme clusters in s (uniseg's GraphemeClusterCount).

[Source: `std/grapheme.xo:37`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L37)

### next_break {#next_break}

```xo
pub fn next_break(s: Str, at: Int) -> Int
```

The byte offset where the cluster that starts at byte offset at ends:
the next boundary (uniseg's FirstGraphemeClusterInString on s[at..]). at
is 0 or a boundary found before; s.len() at or past the end.

[Source: `std/grapheme.xo:51`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L51)

### is_break {#is_break}

```xo
pub fn is_break(s: Str, at: Int) -> Bool
```

Whether byte offset at of s is a cluster boundary: 0 and s.len() are
(for a non-empty s), and so is every offset next_break reaches from 0.
Linear in at.

[Source: `std/grapheme.xo:85`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L85)

### cluster_width {#cluster_width}

```xo
pub fn cluster_width(c: Str, ambiguous_wide: Bool = false) -> Int
```

The terminal columns of c, cluster by cluster, as uniseg's StringWidth
(EastAsianAmbiguousWidth 2 when ambiguous_wide, else 1): a cluster is as
wide as its first rune (0 for controls, marks and joiners; 2 for East
Asian Wide and Fullwidth, a regional indicator, and an emoji with emoji
presentation; `ambiguous_wide`'s for Ambiguous; 1 otherwise), an emoji
followed by VS15 is 1 and by VS16 is 2, and the runes after the first add
their own widths except in an emoji, a flag or a cluster that starts with
a Hangul leading jamo.

[Source: `std/grapheme.xo:104`](https://github.com/xo-lang/xo/blob/main/std/grapheme.xo#L104)
