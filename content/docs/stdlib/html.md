---
title: "std/html"
linkTitle: "html"
description: "Go's html package: the five HTML special characters escaped, and entities (named, including the legacy ones without a semicolon, decimal and hexadecimal numeric) unescaped."
toc: true
module: "std/html"
source: "https://github.com/xo-lang/xo/blob/main/std/html.xo"
generated: "scripts/sync-content.py from `xo doc std/html`; edit the doc comments in the Xo repo, not this file"
---
## Index

- fn [`escape_string`](#escape_string)
- fn [`rune32`](#rune32)
- fn [`unescape_string`](#unescape_string)

## Functions

### escape_string {#escape_string}

```xo
pub fn escape_string(s: Str) -> Str
```

html.EscapeString: `<`, `>`, `&`, `'` and `"` as `&lt;`, `&gt;`,
`&amp;`, `&#39;` and `&#34;`.
On the native backends the fast path of std/native/html_native.xo (a
word at a time over the address: 1.674 times this as prelude
BytesBuilder writes, host 1 2026-11-10, decision 0597 part 2); on the
Go backend Go's html.EscapeString (std/rt/html.go).

[Source: `std/html.xo:20`](https://github.com/xo-lang/xo/blob/main/std/html.xo#L20)

### rune32 {#rune32}

```xo
fn rune32(x: Int) -> Int
```

html.UnescapeString: every entity reference unescaped (named, the
legacy names without a semicolon such as `&amp` and `&copy`, decimal
`&#916;` and hexadecimal `&#x3bb;` numeric references, the C1 control
code points replaced as browsers do, invalid ones as U+FFFD);
`unescape_string(escape_string(s)) == s` always, the converse not.
x as Go's rune (int32) holds it: unescapeEntity accumulates a numeric
reference's digits in a rune, which wraps, so a number past 2^31 is
the code point it wraps to (a negative one becomes U+FFFD). Kept in
int32's range after every digit, 16 * x + 15 never overflows Int,
where the plain sum faulted on a long run of digits.

[Source: `std/html.xo:32`](https://github.com/xo-lang/xo/blob/main/std/html.xo#L32)

### unescape_string {#unescape_string}

```xo
pub fn unescape_string(s: Str) -> Str
```

[Source: `std/html.xo:37`](https://github.com/xo-lang/xo/blob/main/std/html.xo#L37)
