---
title: "std/cron"
linkTitle: "cron"
description: "A crontab schedule and its next fire time, a port of robfig/cron v3's standard parser (parser.go) and SpecSchedule.Next (spec.go)."
toc: true
module: "std/cron"
source: "https://github.com/xo-lang/xo/blob/main/std/cron.xo"
generated: "scripts/sync-content.py from `xo doc std/cron`; edit the doc comments in the Xo repo, not this file"
---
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
- const [`STANDARD`](#STANDARD)
- const [`MONTHS`](#MONTHS)
- const [`DOWS`](#DOWS)
- const [`NONAMES`](#NONAMES)
- type [`CronErr`](#CronErr)
  - method [`CronErr.display`](#CronErr.display)
- type [`Schedule`](#Schedule)
  - method [`Schedule.next`](#Schedule.next)
  - method [`Schedule.zone`](#Schedule.zone)
  - method [`Schedule.day_matches`](#Schedule.day_matches)
- type [`Parser`](#Parser)
  - method [`Parser.parse`](#Parser.parse)
- fn [`load_location`](#load_location)
- fn [`parse`](#parse)
- fn [`parser`](#parser)
- fn [`fields_of`](#fields_of)
- fn [`err_of`](#err_of)
- fn [`bits`](#bits)
- fn [`dec_above`](#dec_above)
- fn [`atoi`](#atoi)
- fn [`lower_names`](#lower_names)
- fn [`int_or_name`](#int_or_name)
- fn [`get_range`](#get_range)
- fn [`get_field`](#get_field)
- fn [`sched`](#sched)
- fn [`descriptor`](#descriptor)
- fn [`civ`](#civ)
- fn [`local_secs`](#local_secs)
- fn [`clock_field`](#clock_field)
- fn [`date_go`](#date_go)
- fn [`go_duration_err`](#go_duration_err)
- fn [`go_quote`](#go_quote)
- fn [`go_quote_bytes`](#go_quote_bytes)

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

### STANDARD {#STANDARD}

```xo
const STANDARD: Int = 380
```

`parse`'s fields: MINUTE, HOUR, DOM, MONTH, DOW and DESCRIPTOR.

[Source: `std/cron.xo:97`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L97)

### MONTHS {#MONTHS}

```xo
const MONTHS: List[(Str, Int)] = [("jan", 1), ("feb", 2), ("mar", 3), ("apr", 4), ("may", 5), ("jun", 6), ("jul", 7), ("aug", 8), ("sep", 9), ("oct", 10), ("nov", 11), ("dec", 12)]
```

[Source: `std/cron.xo:411`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L411)

### DOWS {#DOWS}

```xo
const DOWS: List[(Str, Int)] = [("sun", 0), ("mon", 1), ("tue", 2), ("wed", 3), ("thu", 4), ("fri", 5), ("sat", 6)]
```

[Source: `std/cron.xo:413`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L413)

### NONAMES {#NONAMES}

```xo
const NONAMES: List[(Str, Int)] = []
```

[Source: `std/cron.xo:415`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L415)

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
pub struct Schedule {
  _every: Int
  _second: Int
  _minute: Int
  _hour: Int
  _dom: Int
  _month: Int
  _dow: Int
  _dom_star: Bool
  _dow_star: Bool
  _loc: time.Zone
}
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

#### Schedule.day_matches {#Schedule.day_matches}

```xo
fn (s: Schedule) day_matches(c: time.Civil) -> Bool
```

[Source: `std/cron.xo:557`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L557)

### Parser {#Parser}

```xo
pub struct Parser {
  _options: Int
}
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

### load_location {#load_location}

```xo
fn load_location(name: Str) -> time.Zone ! CronErr
```

robfig's ParseStandard: five fields (minute 0-59, hour 0-23, day of month
1-31, month 1-12 or jan-dec, day of week 0-6 or sun-sat), each a comma
list of `*`, `?`, a number or name, a range `a-b` and a step `a-b/n`,
`*/n` or `a/n`; or `@yearly`, `@annually`, `@monthly`, `@weekly`,
`@daily`, `@midnight`, `@hourly`, `@every DURATION`; optionally led by
`TZ=Name ` or `CRON_TZ=Name ` (the zone of the schedule; `zone` is the
default). Day of month and day of week both restricted: either matches;
either starred (`*` or `?`, alone or `/1`): both must. A step over 1
(`*/10`) is restricted, as in robfig/cron v3 (issue #70; v1 counted it
starred).
robfig's time.LoadLocation of a `TZ=` name: the empty name is UTC, and
an unknown one's text is Go's, the name not quoted (b92).

[Source: `std/cron.xo:49`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L49)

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

### fields_of {#fields_of}

```xo
fn fields_of(given: List[Str], options0: Int, z: time.Zone) -> Schedule ! CronErr
```

normalizeFields then the six getField calls of Parser.Parse.

[Source: `std/cron.xo:146`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L146)

### err_of {#err_of}

```xo
fn err_of(msg: Str) -> CronErr
```

[Source: `std/cron.xo:329`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L329)

### bits {#bits}

```xo
fn bits(lo: Int, hi: Int, step: Int) -> Int
```

The bits min..max stepping by step (getBits).

[Source: `std/cron.xo:332`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L332)

### dec_above {#dec_above}

```xo
fn dec_above(d: Str, m: Str) -> Bool
```

The decimal digits d (no leading zeros) above the decimal digits m.

[Source: `std/cron.xo:349`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L349)

### atoi {#atoi}

```xo
fn atoi(s: Str) -> Int ! CronErr
```

strconv.Atoi's value or its error text, for mustParseInt. Go's
ParseUint scans the digits as a uint64 and stops at the first error: a
range error once the digits so far pass 2^64 - 1, a syntax error at a
byte that is not a digit; ParseInt then checks the int64 range.

[Source: `std/cron.xo:355`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L355)

### lower_names {#lower_names}

```xo
fn lower_names(expr: Str, names: List[(Str, Int)]) -> Int?
```

[Source: `std/cron.xo:394`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L394)

### int_or_name {#int_or_name}

```xo
fn int_or_name(expr: Str, names: List[(Str, Int)]) -> Int ! CronErr
```

[Source: `std/cron.xo:404`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L404)

### get_range {#get_range}

```xo
fn get_range(expr: Str, lo: Int, hi: Int, names: List[(Str, Int)]) -> (Int, Bool) ! CronErr
```

getRange: the bits of one expression and whether it started with * or ?
(robfig's starBit).

[Source: `std/cron.xo:419`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L419)

### get_field {#get_field}

```xo
fn get_field(field: Str, lo: Int, hi: Int, names: List[(Str, Int)]) -> (Int, Bool) ! CronErr
```

getField: the comma separated ranges, empty ones dropped (FieldsFunc).

[Source: `std/cron.xo:468`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L468)

### sched {#sched}

```xo
fn sched(second: Int, minute: Int, hour: Int, dom: Int, month: Int, dow: Int, dom_star: Bool, dow_star: Bool, z: time.Zone) -> Schedule
```

[Source: `std/cron.xo:484`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L484)

### descriptor {#descriptor}

```xo
fn descriptor(d: Str, z: time.Zone) -> Schedule ! CronErr
```

[Source: `std/cron.xo:488`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L488)

### civ {#civ}

```xo
fn civ(t: Int, z: time.Zone) -> time.Civil
```

[Source: `std/cron.xo:521`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L521)

### local_secs {#local_secs}

```xo
fn local_secs(t: Int, z: time.Zone) -> Int
```

t's civil time of day in z as seconds past the epoch, read as UTC (t plus
the zone's offset at t): the minute and second civ gives, by remainders.

[Source: `std/cron.xo:525`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L525)

### clock_field {#clock_field}

```xo
fn clock_field(l: Int, unit: Int) -> Int
```

The minute (unit 60) or second (unit 1) of local seconds l, as civ's.

[Source: `std/cron.xo:528`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L528)

### date_go {#date_go}

```xo
fn date_go(z: time.Zone, y: Int, mo: Int, d: Int, h: Int, mi: Int, sec: Int) -> Int
```

Go's time.Date (time.go): the civil time read as if UTC, then the offset
of the zone at that instant, checked once at the result (a time in a gap
or an overlap thus takes whichever offset Go's lookup meets first).

[Source: `std/cron.xo:536`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L536)

### go_duration_err {#go_duration_err}

```xo
fn go_duration_err(text: Str) -> Str?
```

Go's time.ParseDuration error for text, or None where Go's syntax
accepts it (an overflow is left to Duration.parse): robfig's @every
error carries Go's text ("time: unknown unit ..."), and Go does not trim
white space (Duration.parse does). 2026-11-16, found by
internal/stdtest/cronfuzz_test.go.

[Source: `std/cron.xo:572`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L572)

### go_quote {#go_quote}

```xo
fn go_quote(s: Str) -> Str
```

Go's time package quote: `"`, a byte below 0x20 or from 0x80 as \xHH,
`"` and `\` escaped.

[Source: `std/cron.xo:626`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L626)

### go_quote_bytes {#go_quote_bytes}

```xo
fn go_quote_bytes(b: Bytes) -> Str
```

[Source: `std/cron.xo:628`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L628)
