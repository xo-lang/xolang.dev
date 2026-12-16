---
title: "std/timego"
linkTitle: "timego"
description: "Go's time layouts (\"2006-01-02T15:04:05Z07:00\") for code ported from Go: Go's own layout scanner, formatter and parser over core time's civil functions."
toc: true
module: "std/timego"
source: "https://github.com/xo-lang/xo/blob/main/std/timego.xo"
generated: "scripts/sync-content.py from `xo doc std/timego`; edit the doc comments in the Xo repo, not this file"
---
67 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`ANSIC`](#ANSIC)
- const [`UNIX_DATE`](#UNIX_DATE)
- const [`RUBY_DATE`](#RUBY_DATE)
- const [`RFC822`](#RFC822)
- const [`RFC822Z`](#RFC822Z)
- const [`RFC850`](#RFC850)
- const [`RFC1123`](#RFC1123)
- const [`RFC1123Z`](#RFC1123Z)
- const [`RFC3339`](#RFC3339)
- const [`RFC3339_NANO`](#RFC3339_NANO)
- const [`KITCHEN`](#KITCHEN)
- const [`STAMP`](#STAMP)
- const [`STAMP_MILLI`](#STAMP_MILLI)
- const [`STAMP_MICRO`](#STAMP_MICRO)
- const [`STAMP_NANO`](#STAMP_NANO)
- const [`DATE_TIME`](#DATE_TIME)
- const [`DATE_ONLY`](#DATE_ONLY)
- const [`TIME_ONLY`](#TIME_ONLY)
- type [`Layout`](#Layout)
  - method [`Layout.format`](#Layout.format)
  - method [`Layout.parse`](#Layout.parse)
- fn [`layout`](#layout)
- fn [`format`](#format)
- fn [`parse`](#parse)
- fn [`go_text`](#go_text)

## Constants

### ANSIC {#ANSIC}

```xo
pub const ANSIC: Str = "Mon Jan _2 15:04:05 2006"
```

Go's layout constants (time/format.go).

[Source: `std/timego.xo:12`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L12)

### UNIX_DATE {#UNIX_DATE}

```xo
pub const UNIX_DATE: Str = "Mon Jan _2 15:04:05 MST 2006"
```

[Source: `std/timego.xo:14`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L14)

### RUBY_DATE {#RUBY_DATE}

```xo
pub const RUBY_DATE: Str = "Mon Jan 02 15:04:05 -0700 2006"
```

[Source: `std/timego.xo:16`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L16)

### RFC822 {#RFC822}

```xo
pub const RFC822: Str = "02 Jan 06 15:04 MST"
```

[Source: `std/timego.xo:18`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L18)

### RFC822Z {#RFC822Z}

```xo
pub const RFC822Z: Str = "02 Jan 06 15:04 -0700"
```

[Source: `std/timego.xo:20`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L20)

### RFC850 {#RFC850}

```xo
pub const RFC850: Str = "Monday, 02-Jan-06 15:04:05 MST"
```

[Source: `std/timego.xo:22`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L22)

### RFC1123 {#RFC1123}

```xo
pub const RFC1123: Str = "Mon, 02 Jan 2006 15:04:05 MST"
```

[Source: `std/timego.xo:24`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L24)

### RFC1123Z {#RFC1123Z}

```xo
pub const RFC1123Z: Str = "Mon, 02 Jan 2006 15:04:05 -0700"
```

[Source: `std/timego.xo:26`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L26)

### RFC3339 {#RFC3339}

```xo
pub const RFC3339: Str = "2006-01-02T15:04:05Z07:00"
```

[Source: `std/timego.xo:28`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L28)

### RFC3339_NANO {#RFC3339_NANO}

```xo
pub const RFC3339_NANO: Str = "2006-01-02T15:04:05.999999999Z07:00"
```

[Source: `std/timego.xo:30`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L30)

### KITCHEN {#KITCHEN}

```xo
pub const KITCHEN: Str = "3:04PM"
```

[Source: `std/timego.xo:32`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L32)

### STAMP {#STAMP}

```xo
pub const STAMP: Str = "Jan _2 15:04:05"
```

[Source: `std/timego.xo:34`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L34)

### STAMP_MILLI {#STAMP_MILLI}

```xo
pub const STAMP_MILLI: Str = "Jan _2 15:04:05.000"
```

[Source: `std/timego.xo:36`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L36)

### STAMP_MICRO {#STAMP_MICRO}

```xo
pub const STAMP_MICRO: Str = "Jan _2 15:04:05.000000"
```

[Source: `std/timego.xo:38`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L38)

### STAMP_NANO {#STAMP_NANO}

```xo
pub const STAMP_NANO: Str = "Jan _2 15:04:05.000000000"
```

[Source: `std/timego.xo:40`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L40)

### DATE_TIME {#DATE_TIME}

```xo
pub const DATE_TIME: Str = "2006-01-02 15:04:05"
```

[Source: `std/timego.xo:42`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L42)

### DATE_ONLY {#DATE_ONLY}

```xo
pub const DATE_ONLY: Str = "2006-01-02"
```

[Source: `std/timego.xo:44`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L44)

### TIME_ONLY {#TIME_ONLY}

```xo
pub const TIME_ONLY: Str = "15:04:05"
```

[Source: `std/timego.xo:46`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L46)

## Types

### Layout {#Layout}

```xo
pub struct Layout {
  pub text: Str
  pub kinds: List[Int]
  pub lits: List[Str]
  pub ns: List[Int]
}
```

A Go layout scanned once: its literal text and reference elements. Hot code makes one and calls `format` and
`parse` on it.

[Source: `std/timego.xo:50`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L50)

#### Layout.format {#Layout.format}

```xo
pub fn (l: Layout) format(t: Time, z: time.Zone) -> Str
```

Go's Time.Format for the layout.

[Source: `std/timego.xo:92`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L92)

#### Layout.parse {#Layout.parse}

```xo
pub fn (l: Layout) parse(s: Str, z: time.Zone) -> Time ! time.ParseErr
```

Go's time.ParseInLocation for the layout: `z` is the zone of a text without an offset. A time outside what a
`Time` holds (1677 to 2262) is a `ParseErr`; a civil time in a daylight saving gap or overlap is the earlier one.

[Source: `std/timego.xo:230`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L230)

## Functions

### layout {#layout}

```xo
pub fn layout(go_layout: Str) -> Layout
```

Scans a Go layout (every string is a layout: text that is not a reference element is literal).

[Source: `std/timego.xo:58`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L58)

### format {#format}

```xo
pub fn format(t: Time, z: time.Zone, go_layout: Str) -> Str
```

`layout(go_layout).format(t, z)`.

[Source: `std/timego.xo:634`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L634)

### parse {#parse}

```xo
pub fn parse(s: Str, go_layout: Str, z: time.Zone) -> Time ! time.ParseErr
```

`layout(go_layout).parse(s, z)`. A layout without a year reads Go's year
0, which is outside what a Time holds (1677 to 2262), so the parse
returns a range error where Go's time.Parse returns the year 0 value
(task #1640); `"0000-01-01T00:00:00Z"` is refused the same way.

[Source: `std/timego.xo:642`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L642)

### go_text {#go_text}

```xo
pub fn go_text(e: time.ParseErr) -> Str
```

The text Go's time.Parse gives for the same failure (`parsing time "X" as "LAYOUT": cannot parse "REST" as "ELEM"`,
`parsing time "X": extra text: "REST"`, `parsing time "X": month out of range`) when `e` came from a timego parse; the
display text of `e` for any other failure (a time outside what a Time holds, an error of core time's parser).

[Source: `std/timego.xo:649`](https://github.com/xo-lang/xo/blob/main/std/timego.xo#L649)
