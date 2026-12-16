---
title: "std/html"
linkTitle: "html"
description: "Go's html package: the five HTML special characters escaped, and entities (named, including the legacy ones without a semicolon, decimal and hexadecimal numeric) unescaped."
toc: true
module: "std/html"
source: "https://github.com/xo-lang/xo/blob/main/std/html.xo"
generated: "scripts/sync-content.py from `xo doc std/html`; edit the doc comments in the Xo repo, not this file"
---
1 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- fn [`escape_string`](#escape_string)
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

### unescape_string {#unescape_string}

```xo
pub fn unescape_string(s: Str) -> Str
```

[Source: `std/html.xo:37`](https://github.com/xo-lang/xo/blob/main/std/html.xo#L37)
