---
title: "std/htmlent"
linkTitle: "htmlent"
description: "The HTML entity tables std/html and std/htmltok share (internal; use std/html's escape_string and unescape_string)."
toc: true
module: "std/htmlent"
source: "https://github.com/xo-lang/xo/blob/main/std/htmlent.xo"
generated: "scripts/sync-content.py from `xo doc std/htmlent`; edit the doc comments in the Xo repo, not this file"
---
6 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`REPLACEMENT`](#REPLACEMENT)
- const [`LONGEST_ENTITY_WITHOUT_SEMICOLON`](#LONGEST_ENTITY_WITHOUT_SEMICOLON)
- fn [`entity_of`](#entity_of)
- fn [`entity2_of`](#entity2_of)

## Constants

### REPLACEMENT {#REPLACEMENT}

```xo
pub const REPLACEMENT: List[Str] = ["\u{20AC}", "\u{0081}", "\u{201A}", "\u{0192}", "\u{201E}", "\u{2026}", "\u{2020}", "\u{2021}", "\u{02C6}", "\u{2030}", "\u{0160}", "\u{2039}", "\u{0152}", "\u{008D}", "\u{017D}", "\u{008F}", "\u{0090}", "\u{2018}", "\u{2019}", "\u{201C}", "\u{201D}", "\u{2022}", "\u{2013}", "\u{2014}", "\u{02DC}", "\u{2122}", "\u{0161}", "\u{203A}", "\u{0153}", "\u{009D}", "\u{017E}", "\u{0178}"]
```

0x80 to 0x9F in a numeric reference, as Go's replacementTable
(what browsers substitute for the C1 controls).

[Source: `std/htmlent.xo:69`](https://github.com/xo-lang/xo/blob/main/std/htmlent.xo#L69)

### LONGEST_ENTITY_WITHOUT_SEMICOLON {#LONGEST_ENTITY_WITHOUT_SEMICOLON}

```xo
pub const LONGEST_ENTITY_WITHOUT_SEMICOLON = 6
```

[Source: `std/htmlent.xo:80`](https://github.com/xo-lang/xo/blob/main/std/htmlent.xo#L80)

## Functions

### entity_of {#entity_of}

```xo
pub fn entity_of(name: Str) -> Str
```

The character of an entity name without `&`, "" for none (`amp;` and the semicolon-less forms of Go's table).

[Source: `std/htmlent.xo:9`](https://github.com/xo-lang/xo/blob/main/std/htmlent.xo#L9)

### entity2_of {#entity2_of}

```xo
pub fn entity2_of(name: Str) -> Str
```

The two character expansion of an entity name, "" for none.

[Source: `std/htmlent.xo:58`](https://github.com/xo-lang/xo/blob/main/std/htmlent.xo#L58)
