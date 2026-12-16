---
title: "std/cron"
linkTitle: "cron"
description: "A crontab schedule and its next fire time, a port of robfig/cron v3's standard parser (parser.go) and SpecSchedule.Next (spec.go)."
toc: true
module: "std/cron"
source: "https://github.com/xo-lang/xo/blob/main/std/cron.xo"
generated: "scripts/sync-content.py from `xo doc std/cron`; edit the doc comments in the Xo repo, not this file"
---
24 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`SECOND`](#SECOND)
- const [`SECOND_OPTIONAL`](#SECOND_OPTIONAL)
- const [`MINUTE`](#MINUTE)
- const [`HOUR`](#HOUR)
- const [`DOM`](#DOM)
- const [`MONTH`](#MONTH)
- const [`DOW`](#DOW)
- const [`DOW_OPTIONAL`](#DOW_OPTIONAL)
- const [`DESCRIPTOR`](#DESCRIPTOR)
- type [`CronErr`](#CronErr)
  - method [`CronErr.display`](#CronErr.display)
- type [`Schedule`](#Schedule)
  - method [`Schedule.next`](#Schedule.next)
  - method [`Schedule.zone`](#Schedule.zone)
- type [`Parser`](#Parser)
  - method [`Parser.parse`](#Parser.parse)
- fn [`parse`](#parse)
- fn [`parser`](#parser)

## Constants

### SECOND {#SECOND}

```xo
pub const SECOND: Int = 1
```

The parts of a spec a Parser reads (robfig's ParseOption), or'ed together.

[Source: `std/cron.xo:83`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L83)

### SECOND_OPTIONAL {#SECOND_OPTIONAL}

```xo
pub const SECOND_OPTIONAL: Int = 2
```

A seconds field that may be left out (then 0); not with DOW_OPTIONAL.

[Source: `std/cron.xo:85`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L85)

### MINUTE {#MINUTE}

```xo
pub const MINUTE: Int = 4
```

[Source: `std/cron.xo:86`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L86)

### HOUR {#HOUR}

```xo
pub const HOUR: Int = 8
```

[Source: `std/cron.xo:87`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L87)

### DOM {#DOM}

```xo
pub const DOM: Int = 16
```

[Source: `std/cron.xo:88`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L88)

### MONTH {#MONTH}

```xo
pub const MONTH: Int = 32
```

[Source: `std/cron.xo:89`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L89)

### DOW {#DOW}

```xo
pub const DOW: Int = 64
```

[Source: `std/cron.xo:90`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L90)

### DOW_OPTIONAL {#DOW_OPTIONAL}

```xo
pub const DOW_OPTIONAL: Int = 128
```

A day of week field that may be left out (then `*`).

[Source: `std/cron.xo:92`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L92)

### DESCRIPTOR {#DESCRIPTOR}

```xo
pub const DESCRIPTOR: Int = 256
```

`@yearly` and the other descriptors, and `@every`.

[Source: `std/cron.xo:94`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L94)

## Types

### CronErr {#CronErr}

```xo
pub struct CronErr {
  pub msg: Str
}
```

Why a spec did not parse; `msg` is robfig/cron's text, for example
`expected exactly 5 fields, found 3: [* * *]`.

[Source: `std/cron.xo:16`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L16)

#### CronErr.display {#CronErr.display}

```xo
pub fn (e: CronErr) display() -> Str
```

[Source: `std/cron.xo:20`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L20)

### Schedule {#Schedule}

```xo
pub struct Schedule {}
```

A parsed schedule: a value, never changes.

[Source: `std/cron.xo:23`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L23)

#### Schedule.next {#Schedule.next}

```xo
pub fn (s: Schedule) next(after: Time) -> Time?
```

The first fire time strictly after `after` (robfig's Next, whole
seconds); None when none is found within 5 years. `@every` is
`after` plus the delay, rounded down to the second.

[Source: `std/cron.xo:203`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L203)

#### Schedule.zone {#Schedule.zone}

```xo
pub fn (s: Schedule) zone() -> time.Zone
```

The zone the fields are read in.

[Source: `std/cron.xo:327`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L327)

### Parser {#Parser}

```xo
pub struct Parser {}
```

A spec parser for a chosen set of fields (robfig's Parser): a field not
in the set takes its default (0 for second, minute and hour, `*` for the
others).

[Source: `std/cron.xo:102`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L102)

#### Parser.parse {#Parser.parse}

```xo
pub fn (p: Parser) parse(spec: Str, zone: time.Zone = time.utc()) -> Schedule ! CronErr
```

The schedule of spec under the parser's fields (robfig's Parser.Parse),
with `parse`'s `TZ=` prefix, descriptors (when DESCRIPTOR is set) and
error texts.

[Source: `std/cron.xo:120`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L120)

## Functions

### parse {#parse}

```xo
pub fn parse(spec: Str, zone: time.Zone = time.utc()) -> Schedule ! CronErr
```

[Source: `std/cron.xo:60`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L60)

### parser {#parser}

```xo
pub fn parser(options: Int) -> Parser
```

A parser of `options` (robfig's NewParser), for example
`SECOND | MINUTE | HOUR | DOM | MONTH | DOW | DESCRIPTOR` for robfig's
WithSeconds. SECOND_OPTIONAL with DOW_OPTIONAL faults, as NewParser
panics.

[Source: `std/cron.xo:110`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L110)
