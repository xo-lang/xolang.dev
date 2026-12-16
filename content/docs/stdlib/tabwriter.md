---
title: "std/tabwriter"
linkTitle: "tabwriter"
description: "Elastic tabstops, columns of text terminated by tabs aligned over runs of consecutive lines (port of Go's text/tabwriter)."
toc: true
module: "std/tabwriter"
source: "https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo"
generated: "scripts/sync-content.py from `xo doc std/tabwriter`; edit the doc comments in the Xo repo, not this file"
---
14 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`FILTER_HTML`](#FILTER_HTML)
- const [`STRIP_ESCAPE`](#STRIP_ESCAPE)
- const [`ALIGN_RIGHT`](#ALIGN_RIGHT)
- const [`DISCARD_EMPTY_COLUMNS`](#DISCARD_EMPTY_COLUMNS)
- const [`TAB_INDENT`](#TAB_INDENT)
- const [`DEBUG`](#DEBUG)
- const [`ESCAPE`](#ESCAPE)
- type [`TabWriter`](#TabWriter)
  - method [`TabWriter.write`](#TabWriter.write)
  - method [`TabWriter.flush`](#TabWriter.flush)
- fn [`writer`](#writer)

## Constants

### FILTER_HTML {#FILTER_HTML}

```xo
pub const FILTER_HTML: Int = 1
```

Flags (Go's FilterHTML, StripEscape, AlignRight, DiscardEmptyColumns,
TabIndent, Debug), added together.

[Source: `std/tabwriter.xo:15`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L15)

### STRIP_ESCAPE {#STRIP_ESCAPE}

```xo
pub const STRIP_ESCAPE: Int = 2
```

[Source: `std/tabwriter.xo:17`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L17)

### ALIGN_RIGHT {#ALIGN_RIGHT}

```xo
pub const ALIGN_RIGHT: Int = 4
```

[Source: `std/tabwriter.xo:19`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L19)

### DISCARD_EMPTY_COLUMNS {#DISCARD_EMPTY_COLUMNS}

```xo
pub const DISCARD_EMPTY_COLUMNS: Int = 8
```

[Source: `std/tabwriter.xo:21`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L21)

### TAB_INDENT {#TAB_INDENT}

```xo
pub const TAB_INDENT: Int = 16
```

[Source: `std/tabwriter.xo:23`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L23)

### DEBUG {#DEBUG}

```xo
pub const DEBUG: Int = 32
```

[Source: `std/tabwriter.xo:25`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L25)

### ESCAPE {#ESCAPE}

```xo
pub const ESCAPE: Int = 255
```

The byte that starts and ends an escaped text (Go's Escape): its
bytes pass through as one piece of the cell, tabs and all.

[Source: `std/tabwriter.xo:29`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L29)

## Types

### TabWriter {#TabWriter}

```xo
pub struct TabWriter {}
```

A tab writer: text written to it is split into cells at its tabs
(`\t`, or `\v`; a line ends at `\n` or `\f`), and `flush` returns the
text with every column padded to the widest cell of its block of
lines, as Go's tabwriter.Writer does. `write` takes bytes in any
pieces; the output it has formatted so far is held until `flush`
returns it (Go writes it to the io.Writer as lines complete).
@move_only

[Source: `std/tabwriter.xo:38`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L38)

#### TabWriter.write {#TabWriter.write}

```xo
pub fn (var w: TabWriter) write(data: Bytes)
```

[Source: `std/tabwriter.xo:80`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L80)

#### TabWriter.flush {#TabWriter.flush}

```xo
pub fn (var w: TabWriter) flush() -> Bytes
```

The formatted output since the last flush; the writer is empty again.

[Source: `std/tabwriter.xo:142`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L142)

## Functions

### writer {#writer}

```xo
pub fn writer(min_width: Int, tab_width: Int, padding: Int, pad_char: Int = 32, flags: Int = 0) -> TabWriter
```

Go's NewWriter(output, minwidth, tabwidth, padding, padchar, flags):
`min_width` is the minimal cell width including padding, `tab_width`
the width of a tab (when `pad_char` is a tab), `padding` the cell
padding added to the text's width, `pad_char` the byte padded with
(a space by default, 9 for tabs), and `flags` the flags added
together. A negative number faults.

[Source: `std/tabwriter.xo:66`](https://github.com/xo-lang/xo/blob/main/std/tabwriter.xo#L66)
