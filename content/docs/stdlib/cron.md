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

[Source: `std/cron.xo:81`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L81)

### SECOND_OPTIONAL {#SECOND_OPTIONAL}

```xo
pub const SECOND_OPTIONAL: Int = 2
```

A seconds field that may be left out (then 0); not with DOW_OPTIONAL.

[Source: `std/cron.xo:83`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L83)

### MINUTE {#MINUTE}

```xo
pub const MINUTE: Int = 4
```

[Source: `std/cron.xo:84`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L84)

### HOUR {#HOUR}

```xo
pub const HOUR: Int = 8
```

[Source: `std/cron.xo:85`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L85)

### DOM {#DOM}

```xo
pub const DOM: Int = 16
```

[Source: `std/cron.xo:86`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L86)

### MONTH {#MONTH}

```xo
pub const MONTH: Int = 32
```

[Source: `std/cron.xo:87`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L87)

### DOW {#DOW}

```xo
pub const DOW: Int = 64
```

[Source: `std/cron.xo:88`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L88)

### DOW_OPTIONAL {#DOW_OPTIONAL}

```xo
pub const DOW_OPTIONAL: Int = 128
```

A day of week field that may be left out (then `*`).

[Source: `std/cron.xo:90`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L90)

### DESCRIPTOR {#DESCRIPTOR}

```xo
pub const DESCRIPTOR: Int = 256
```

`@yearly` and the other descriptors, and `@every`.

[Source: `std/cron.xo:92`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L92)

### STANDARD {#STANDARD}

```xo
const STANDARD: Int = 380
```

`parse`'s fields: MINUTE, HOUR, DOM, MONTH, DOW and DESCRIPTOR.

[Source: `std/cron.xo:95`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L95)

### MONTHS {#MONTHS}

```xo
const MONTHS: List[(Str, Int)] = [("jan", 1), ("feb", 2), ("mar", 3), ("apr", 4), ("may", 5), ("jun", 6), ("jul", 7), ("aug", 8), ("sep", 9), ("oct", 10), ("nov", 11), ("dec", 12)]
```

[Source: `std/cron.xo:402`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L402)

### DOWS {#DOWS}

```xo
const DOWS: List[(Str, Int)] = [("sun", 0), ("mon", 1), ("tue", 2), ("wed", 3), ("thu", 4), ("fri", 5), ("sat", 6)]
```

[Source: `std/cron.xo:404`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L404)

### NONAMES {#NONAMES}

```xo
const NONAMES: List[(Str, Int)] = []
```

[Source: `std/cron.xo:406`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L406)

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

[Source: `std/cron.xo:201`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L201)

#### Schedule.zone {#Schedule.zone}

```xo
pub fn (s: Schedule) zone() -> time.Zone
```

The zone the fields are read in.

[Source: `std/cron.xo:318`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L318)

#### Schedule.day_matches {#Schedule.day_matches}

```xo
fn (s: Schedule) day_matches(c: time.Civil) -> Bool
```

[Source: `std/cron.xo:538`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L538)

### Parser {#Parser}

```xo
pub struct Parser {
  _options: Int
}
```

A spec parser for a chosen set of fields (robfig's Parser): a field not
in the set takes its default (0 for second, minute and hour, `*` for the
others).

[Source: `std/cron.xo:100`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L100)

#### Parser.parse {#Parser.parse}

```xo
pub fn (p: Parser) parse(spec: Str, zone: time.Zone = time.utc()) -> Schedule ! CronErr
```

The schedule of spec under the parser's fields (robfig's Parser.Parse),
with `parse`'s `TZ=` prefix, descriptors (when DESCRIPTOR is set) and
error texts.

[Source: `std/cron.xo:118`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L118)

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
either starred: both must.
robfig's time.LoadLocation of a `TZ=` name: the empty name is UTC, and
an unknown one's text is Go's, the name not quoted (b92).

[Source: `std/cron.xo:47`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L47)

### parse {#parse}

```xo
pub fn parse(spec: Str, zone: time.Zone = time.utc()) -> Schedule ! CronErr
```

[Source: `std/cron.xo:58`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L58)

### parser {#parser}

```xo
pub fn parser(options: Int) -> Parser
```

A parser of `options` (robfig's NewParser), for example
`SECOND | MINUTE | HOUR | DOM | MONTH | DOW | DESCRIPTOR` for robfig's
WithSeconds. SECOND_OPTIONAL with DOW_OPTIONAL faults, as NewParser
panics.

[Source: `std/cron.xo:108`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L108)

### fields_of {#fields_of}

```xo
fn fields_of(given: List[Str], options0: Int, z: time.Zone) -> Schedule ! CronErr
```

normalizeFields then the six getField calls of Parser.Parse.

[Source: `std/cron.xo:144`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L144)

### err_of {#err_of}

```xo
fn err_of(msg: Str) -> CronErr
```

[Source: `std/cron.xo:320`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L320)

### bits {#bits}

```xo
fn bits(lo: Int, hi: Int, step: Int) -> Int
```

The bits min..max stepping by step (getBits).

[Source: `std/cron.xo:323`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L323)

### dec_above {#dec_above}

```xo
fn dec_above(d: Str, m: Str) -> Bool
```

The decimal digits d (no leading zeros) above the decimal digits m.

[Source: `std/cron.xo:340`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L340)

### atoi {#atoi}

```xo
fn atoi(s: Str) -> Int ! CronErr
```

strconv.Atoi's value or its error text, for mustParseInt. Go's
ParseUint scans the digits as a uint64 and stops at the first error: a
range error once the digits so far pass 2^64 - 1, a syntax error at a
byte that is not a digit; ParseInt then checks the int64 range.

[Source: `std/cron.xo:346`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L346)

### lower_names {#lower_names}

```xo
fn lower_names(expr: Str, names: List[(Str, Int)]) -> Int?
```

[Source: `std/cron.xo:385`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L385)

### int_or_name {#int_or_name}

```xo
fn int_or_name(expr: Str, names: List[(Str, Int)]) -> Int ! CronErr
```

[Source: `std/cron.xo:395`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L395)

### get_range {#get_range}

```xo
fn get_range(expr: Str, lo: Int, hi: Int, names: List[(Str, Int)]) -> (Int, Bool) ! CronErr
```

getRange: the bits of one expression and whether it started with * or ?
(robfig's starBit).

[Source: `std/cron.xo:410`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L410)

### get_field {#get_field}

```xo
fn get_field(field: Str, lo: Int, hi: Int, names: List[(Str, Int)]) -> (Int, Bool) ! CronErr
```

getField: the comma separated ranges, empty ones dropped (FieldsFunc).

[Source: `std/cron.xo:459`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L459)

### sched {#sched}

```xo
fn sched(second: Int, minute: Int, hour: Int, dom: Int, month: Int, dow: Int, dom_star: Bool, dow_star: Bool, z: time.Zone) -> Schedule
```

[Source: `std/cron.xo:475`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L475)

### descriptor {#descriptor}

```xo
fn descriptor(d: Str, z: time.Zone) -> Schedule ! CronErr
```

[Source: `std/cron.xo:479`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L479)

### civ {#civ}

```xo
fn civ(t: Int, z: time.Zone) -> time.Civil
```

[Source: `std/cron.xo:512`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L512)

### date_go {#date_go}

```xo
fn date_go(z: time.Zone, y: Int, mo: Int, d: Int, h: Int, mi: Int, sec: Int) -> Int
```

Go's time.Date (time.go): the civil time read as if UTC, then the offset
of the zone at that instant, checked once at the result (a time in a gap
or an overlap thus takes whichever offset Go's lookup meets first).

[Source: `std/cron.xo:517`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L517)

### go_duration_err {#go_duration_err}

```xo
fn go_duration_err(text: Str) -> Str?
```

Go's time.ParseDuration error for text, or None where Go's syntax
accepts it (an overflow is left to Duration.parse): robfig's @every
error carries Go's text ("time: unknown unit ..."), and Go does not trim
white space (Duration.parse does). 2026-11-16, found by
internal/stdtest/cronfuzz_test.go.

[Source: `std/cron.xo:553`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L553)

### go_quote {#go_quote}

```xo
fn go_quote(s: Str) -> Str
```

Go's time package quote: `"`, a byte below 0x20 or from 0x80 as \xHH,
`"` and `\` escaped.

[Source: `std/cron.xo:607`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L607)

### go_quote_bytes {#go_quote_bytes}

```xo
fn go_quote_bytes(b: Bytes) -> Str
```

[Source: `std/cron.xo:609`](https://github.com/xo-lang/xo/blob/main/std/cron.xo#L609)
