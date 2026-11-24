---
title: "std/time"
linkTitle: "time"
description: "Instants, durations, and RFC 3339 in UTC are in the prelude; this module adds zones, civil (wall clock) time, and layouts with named fields."
toc: true
module: "std/time"
source: "https://github.com/xo-lang/xo/blob/main/std/time.xo"
generated: "scripts/sync-content.py from `xo doc std/time`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`RFC3339`](#RFC3339)
- const [`RFC1123`](#RFC1123)
- const [`RFC1123Z`](#RFC1123Z)
- const [`DATE`](#DATE)
- const [`TIME`](#TIME)
- const [`DATE_TIME`](#DATE_TIME)
- const [`RFC3339_LAYOUT`](#RFC3339_LAYOUT)
- const [`RFC1123_LAYOUT`](#RFC1123_LAYOUT)
- const [`DATE_LAYOUT`](#DATE_LAYOUT)
- const [`TIME_LAYOUT`](#TIME_LAYOUT)
- const [`RFC1123Z_LAYOUT`](#RFC1123Z_LAYOUT)
- const [`DATE_TIME_LAYOUT`](#DATE_TIME_LAYOUT)
- type [`Zone`](#Zone)
  - method [`Zone.display`](#Zone.display)
  - method [`Zone.name`](#Zone.name)
  - method [`Zone.offset_at`](#Zone.offset_at)
  - method [`Zone.abbreviation_at`](#Zone.abbreviation_at)
- type [`ZoneErr`](#ZoneErr)
  - method [`ZoneErr.display`](#ZoneErr.display)
- type [`Date`](#Date)
  - method [`Date.weekday`](#Date.weekday)
  - method [`Date.add_days`](#Date.add_days)
  - method [`Date.add_months`](#Date.add_months)
  - method [`Date.days_until`](#Date.days_until)
  - method [`Date.display`](#Date.display)
- type [`ClockTime`](#ClockTime)
- type [`Civil`](#Civil)
  - method [`Civil.unix`](#Civil.unix)
  - method [`Civil.to_time`](#Civil.to_time)
  - method [`Civil.format`](#Civil.format)
- type [`Weekday`](#Weekday)
  - method [`Weekday.number`](#Weekday.number)
- type [`Ambiguity`](#Ambiguity)
- type [`CivilErr`](#CivilErr)
  - method [`CivilErr.display`](#CivilErr.display)
- type [`Ticker`](#Ticker)
  - method [`Ticker.wait`](#Ticker.wait)
  - method [`Ticker.reset`](#Ticker.reset)
- type [`Virtual`](#Virtual)
  - method [`Virtual.now`](#Virtual.now)
  - method [`Virtual.sleep`](#Virtual.sleep)
  - method [`Virtual.sleep_or_cancel`](#Virtual.sleep_or_cancel)
  - method [`Virtual.since`](#Virtual.since)
  - method [`Virtual.advance`](#Virtual.advance)
- type [`Layout`](#Layout)
  - method [`Layout.display`](#Layout.display)
  - method [`Layout.format`](#Layout.format)
  - method [`Layout.parse`](#Layout.parse)
  - method [`Layout.parse_civil`](#Layout.parse_civil)
  - method [`Layout.format_civil`](#Layout.format_civil)
- type [`ParseErr`](#ParseErr)
  - method [`ParseErr.display`](#ParseErr.display)
- type [`LayoutErr`](#LayoutErr)
  - method [`LayoutErr.display`](#LayoutErr.display)
- fn [`utc`](#utc)
- fn [`zone`](#zone)
- fn [`fixed`](#fixed)
- fn [`local`](#local)
- fn [`date_json`](#date_json)
- fn [`date_of_json`](#date_of_json)
- fn [`civil`](#civil)
- fn [`instant`](#instant)
- fn [`date`](#date)
- fn [`weekday_from`](#weekday_from)
- fn [`truncate`](#truncate)
- fn [`round`](#round)
- fn [`virtual`](#virtual)
- fn [`ticker`](#ticker)
- fn [`layout`](#layout)
- fn [`format`](#format)
- fn [`parse`](#parse)
- fn [`parse_civil`](#parse_civil)
- fn [`check_layout`](#check_layout)

## Constants

### RFC3339 {#RFC3339}

```xo
const RFC3339: Str = "{year}-{month}-{day}T{hour}:{minute}:{second}{frac}{offset}"
```

[Source: `std/time.xo:190`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L190)

### RFC1123 {#RFC1123}

```xo
const RFC1123: Str = "{weekday:short}, {day} {month:short} {year} {hour}:{minute}:{second} {zone}"
```

HTTP dates.

[Source: `std/time.xo:192`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L192)

### RFC1123Z {#RFC1123Z}

```xo
const RFC1123Z: Str = "{weekday:short}, {day} {month:short} {year} {hour}:{minute}:{second} {offset:compact}"
```

RFC 1123 with a numeric offset (Go's RFC1123Z).

[Source: `std/time.xo:194`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L194)

### DATE {#DATE}

```xo
const DATE: Str = "{year}-{month}-{day}"
```

[Source: `std/time.xo:195`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L195)

### TIME {#TIME}

```xo
const TIME: Str = "{hour}:{minute}:{second}"
```

[Source: `std/time.xo:196`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L196)

### DATE_TIME {#DATE_TIME}

```xo
const DATE_TIME: Str = "{year}-{month}-{day} {hour}:{minute}:{second}"
```

Go's DateTime: "2006-01-02 15:04:05".

[Source: `std/time.xo:198`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L198)

### RFC3339_LAYOUT {#RFC3339_LAYOUT}

```xo
const RFC3339_LAYOUT: Layout = layout(RFC3339)
```

[Source: `std/time.xo:221`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L221)

### RFC1123_LAYOUT {#RFC1123_LAYOUT}

```xo
const RFC1123_LAYOUT: Layout = layout(RFC1123)
```

[Source: `std/time.xo:222`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L222)

### DATE_LAYOUT {#DATE_LAYOUT}

```xo
const DATE_LAYOUT: Layout = layout(DATE)
```

[Source: `std/time.xo:223`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L223)

### TIME_LAYOUT {#TIME_LAYOUT}

```xo
const TIME_LAYOUT: Layout = layout(TIME)
```

[Source: `std/time.xo:224`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L224)

### RFC1123Z_LAYOUT {#RFC1123Z_LAYOUT}

```xo
const RFC1123Z_LAYOUT: Layout = layout(RFC1123Z)
```

[Source: `std/time.xo:225`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L225)

### DATE_TIME_LAYOUT {#DATE_TIME_LAYOUT}

```xo
const DATE_TIME_LAYOUT: Layout = layout(DATE_TIME)
```

[Source: `std/time.xo:226`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L226)

## Types

### Zone {#Zone}

```xo
struct Zone {}
```

A time zone: a handle to its rules. Equal when the names (and, for
`fixed`, the offsets) are equal; displays as its name.

[Source: `std/time.xo:15`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L15)

#### Zone.display {#Zone.display}

```xo
fn (z: Zone) display() -> Str
```

[Source: `std/time.xo:17`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L17)

#### Zone.name {#Zone.name}

```xo
fn (z: Zone) name() -> Str
```

[Source: `std/time.xo:40`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L40)

#### Zone.offset_at {#Zone.offset_at}

```xo
fn (z: Zone) offset_at(t: Time) -> Duration
```

The offset from UTC at that instant.

[Source: `std/time.xo:42`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L42)

#### Zone.abbreviation_at {#Zone.abbreviation_at}

```xo
fn (z: Zone) abbreviation_at(t: Time) -> Str
```

"CET", "CEST".

[Source: `std/time.xo:44`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L44)

### ZoneErr {#ZoneErr}

```xo
enum ZoneErr {
  Unknown(name: Str)
  NoLocal(msg: Str)
}
```

Displays as `unknown time zone "Mars/Olympus"` or
`cannot determine the local time zone: the system zone is not set`.

[Source: `std/time.xo:21`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L21)

#### ZoneErr.display {#ZoneErr.display}

```xo
fn (e: ZoneErr) display() -> Str
```

[Source: `std/time.xo:28`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L28)

### Date {#Date}

```xo
struct Date {
  year: Int
  month: Int
  day: Int
} derive Ord, Json(via: json.Value, to: date_json, from: date_of_json)
```

A calendar date in the proleptic Gregorian calendar. Its JSON form is
its text, "2024-02-29" (Go's "2006-01-02", pgx's pgtype.Date,
civil.Date); decoding also takes the object
{"year":2024,"month":2,"day":29} that Date wrote before 2026-11-16, for
one minor release.

[Source: `std/time.xo:51`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L51)

#### Date.weekday {#Date.weekday}

```xo
fn (d: Date) weekday() -> Weekday
```

[Source: `std/time.xo:135`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L135)

#### Date.add_days {#Date.add_days}

```xo
fn (d: Date) add_days(n: Int) -> Date
```

[Source: `std/time.xo:136`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L136)

#### Date.add_months {#Date.add_months}

```xo
fn (d: Date) add_months(n: Int) -> Date
```

Clamps the day: Jan 31 + 1 month is Feb 28 or 29.

[Source: `std/time.xo:138`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L138)

#### Date.days_until {#Date.days_until}

```xo
fn (d: Date) days_until(o: Date) -> Int
```

[Source: `std/time.xo:139`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L139)

#### Date.display {#Date.display}

```xo
fn (d: Date) display() -> Str
```

"2026-10-09".

[Source: `std/time.xo:141`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L141)

### ClockTime {#ClockTime}

```xo
struct ClockTime {
  hour: Int
  minute: Int
  second: Int
  nanos: Int
} derive Ord, Json
```

A wall clock time of day.

[Source: `std/time.xo:64`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L64)

### Civil {#Civil}

```xo
struct Civil {
  date: Date
  time: ClockTime
  offset: Duration
  zone: Str
} derive Json
```

A wall clock reading in a zone: what `civil(t, z)` returns. Its year is
any Int, so it also holds the times outside `Time`'s 1677 to 2262 that
formats carry (years 1 to 9999: Go's zero Time, `9999-12-31`;
decision 0614): `parse_civil` reads them, `format` writes them.

[Source: `std/time.xo:75`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L75)

#### Civil.unix {#Civil.unix}

```xo
fn (c: Civil) unix() -> Int
```

The instant's seconds since 1970-01-01T00:00:00Z (the wall clock less
its offset), for any year: wide times compare and sort by
`(unix(), time.nanos)` (decision 0614).

[Source: `std/time.xo:85`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L85)

#### Civil.to_time {#Civil.to_time}

```xo
fn (c: Civil) to_time() -> Time?
```

The instant as a `Time`, or None outside 1677 to 2262.

[Source: `std/time.xo:87`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L87)

#### Civil.format {#Civil.format}

```xo
fn (c: Civil) format(layout: Str) -> Str
```

The text of the layout (as `format(t, z, layout)`, for any year); faults
on a bad layout. `{zone}` is `UTC` at offset zero, else the compact
offset (`+0200`), as Go formats an unnamed zone.

[Source: `std/time.xo:91`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L91)

### Weekday {#Weekday}

```xo
enum Weekday {
  Monday
  Tuesday
  Wednesday
  Thursday
  Friday
  Saturday
  Sunday
} derive Display, Ord, Json
```

[Source: `std/time.xo:93`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L93)

#### Weekday.number {#Weekday.number}

```xo
fn (w: Weekday) number() -> Int
```

The ISO 8601 number of the day: Monday 1 to Sunday 7 (decision 0414).

[Source: `std/time.xo:144`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L144)

### Ambiguity {#Ambiguity}

```xo
enum Ambiguity {
  Earlier
  Later
  Reject
}
```

What `instant` does with a civil time that falls in a daylight saving
gap (does not exist) or overlap (exists twice). `Earlier` gives the
earlier instant and `Later` the later one, so `Earlier` is never after
`Later`: for a gap, 02:30 on 2026-03-08 in New York is 01:30 EST
(`Earlier`, the clock moved back by the gap) or 03:30 EDT (`Later`);
for an overlap, 01:30 on 2026-11-01 is 01:30 EDT or 01:30 EST.

[Source: `std/time.xo:109`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L109)

### CivilErr {#CivilErr}

```xo
enum CivilErr {
  Invalid(msg: Str)
  Skipped(at: Str)
  Repeated(at: Str)
}
```

Displays as `invalid civil time: month 13 out of range 1 to 12`,
`2026-03-08T02:30:00 America/New_York does not exist (skipped by a
daylight saving change)`, or `2026-11-01T01:30:00 America/New_York
happens twice (repeated by a daylight saving change)`.

[Source: `std/time.xo:119`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L119)

#### CivilErr.display {#CivilErr.display}

```xo
fn (e: CivilErr) display() -> Str
```

[Source: `std/time.xo:129`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L129)

### Ticker {#Ticker}

```xo
struct Ticker {
  clock: Clock[clock]
  period: Duration
  next_ns: Atomic[Int]
}
```

A clock's ticks every period (Go's time.Ticker without a goroutine):
`wait` sleeps until the next tick and returns its time; ticks that a
slow caller missed are dropped, as Go's channel of one drops them, and
the phase is kept (decision 0414). Copies share the schedule.

[Source: `std/time.xo:160`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L160)

#### Ticker.wait {#Ticker.wait}

```xo
fn (t: Ticker) wait() -> Time uses clock
```

[Source: `std/time.xo:186`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L186)

#### Ticker.reset {#Ticker.reset}

```xo
fn (t: Ticker) reset(period: Duration) -> Ticker uses clock
```

Restarts the schedule: the next tick one (new) period from now.

[Source: `std/time.xo:188`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L188)

### Virtual {#Virtual}

```xo
struct Virtual {
  ns: Atomic[Int]
}
```

A virtual clock (decision 0652): `now` is its own time, which `sleep`
and `advance` move forward and nothing else does, so a simulation or a
sans-I/O state machine runs timers without waiting. Its methods
perform no effect: it is a `Clock[()]`, which keeps its caller pure.
Copies share the time; safe across tasks.

[Source: `std/time.xo:170`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L170)

#### Virtual.now {#Virtual.now}

```xo
fn (c: Virtual) now() -> Time
```

[Source: `std/time.xo:175`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L175)

#### Virtual.sleep {#Virtual.sleep}

```xo
fn (c: Virtual) sleep(d: Duration)
```

Moves the time d forward (nothing for d of 0 or less) and returns.

[Source: `std/time.xo:177`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L177)

#### Virtual.sleep_or_cancel {#Virtual.sleep_or_cancel}

```xo
fn (c: Virtual) sleep_or_cancel(d: Duration) -> () ! ClockErr
```

As sleep; a virtual clock is never cancelled.

[Source: `std/time.xo:179`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L179)

#### Virtual.since {#Virtual.since}

```xo
fn (c: Virtual) since(t: Time) -> Duration
```

[Source: `std/time.xo:180`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L180)

#### Virtual.advance {#Virtual.advance}

```xo
fn (c: Virtual) advance(d: Duration)
```

Moves the time d forward, as sleep (a test's or a scheduler's call).

[Source: `std/time.xo:182`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L182)

### Layout {#Layout}

```xo
struct Layout {}
```

A layout parsed once. Hot code should use it: `format` and `parse` with a string
layout parse the text on every call, while a const Layout parses it once (timings
against Go in std/evidence/time/perf.md).
A layout parsed once: `const ISO: Layout = layout("{year}-{month}-{day}")`
parses it on first use (decision 0332), and `format` and `parse` then
skip the layout walk. Displays as the layout text; equal when the texts
are.

[Source: `std/time.xo:207`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L207)

#### Layout.display {#Layout.display}

```xo
fn (l: Layout) display() -> Str
```

[Source: `std/time.xo:211`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L211)

#### Layout.format {#Layout.format}

```xo
fn (l: Layout) format(t: Time, z: Zone) -> Str
```

Same text as `time.format(t, z, text)`.

[Source: `std/time.xo:213`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L213)

#### Layout.parse {#Layout.parse}

```xo
fn (l: Layout) parse(s: Str, z: Zone) -> Time ! ParseErr
```

Same result as `time.parse(s, text, z)`.

[Source: `std/time.xo:215`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L215)

#### Layout.parse_civil {#Layout.parse_civil}

```xo
fn (l: Layout) parse_civil(s: Str, z: Zone) -> Civil ! ParseErr
```

Same result as `time.parse_civil(s, text, z)`.

[Source: `std/time.xo:217`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L217)

#### Layout.format_civil {#Layout.format_civil}

```xo
fn (l: Layout) format_civil(c: Civil) -> Str
```

Same text as `c.format(text)`.

[Source: `std/time.xo:219`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L219)

### ParseErr {#ParseErr}

```xo
struct ParseErr {
  input: Str
  layout: Str
  at: Int
  msg: Str
  go_kind: Int = 0
  go_elem: Str = ""
  go_rest: Str = ""
  go_msg: Str = ""
}
```

Displays as `at byte 5 of "2026-1x-09": expected 2 digit month`.

[Source: `std/time.xo:229`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L229)

#### ParseErr.display {#ParseErr.display}

```xo
fn (e: ParseErr) display() -> Str
```

[Source: `std/time.xo:242`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L242)

### LayoutErr {#LayoutErr}

```xo
struct LayoutErr {
  layout: Str
  msg: Str
}
```

Displays as `bad layout "{yr}": unknown field {yr}`.

[Source: `std/time.xo:245`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L245)

#### LayoutErr.display {#LayoutErr.display}

```xo
fn (e: LayoutErr) display() -> Str
```

[Source: `std/time.xo:250`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L250)

## Functions

### utc {#utc}

```xo
fn utc() -> Zone
```

`utc()` needs no zone data.

[Source: `std/time.xo:31`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L31)

### zone {#zone}

```xo
fn zone(name: Str) -> Zone ! ZoneErr
```

An IANA name: "Europe/Berlin". Pure: the data is embedded in the program.

[Source: `std/time.xo:33`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L33)

### fixed {#fixed}

```xo
fn fixed(name: Str, offset: Duration) -> Zone
```

A zone with one offset forever ("UTC+2" style names); faults past 24h.

[Source: `std/time.xo:35`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L35)

### local {#local}

```xo
fn local(env: Env) -> Zone ! ZoneErr uses env
```

The machine's zone: `TZ`, then the system setting. A fake `Env` without
`TZ` gives `utc()`.

[Source: `std/time.xo:38`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L38)

### date_json {#date_json}

```xo
fn date_json(d: Date) -> json.Value
```

Date's JSON value: a string of its text.

[Source: `std/time.xo:58`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L58)

### date_of_json {#date_of_json}

```xo
fn date_of_json(v: json.Value) -> Date ! CivilErr
```

A Date from JSON: "YYYY-MM-DD" (a leading - and more year digits for
what display writes), or the earlier object form.

[Source: `std/time.xo:61`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L61)

### civil {#civil}

```xo
fn civil(t: Time, z: Zone) -> Civil
```

[Source: `std/time.xo:131`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L131)

### instant {#instant}

```xo
fn instant(date: Date, time: ClockTime, z: Zone, ambiguity: Ambiguity = Ambiguity.Reject) -> Time ! CivilErr
```

[Source: `std/time.xo:132`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L132)

### date {#date}

```xo
fn date(year: Int, month: Int, day: Int) -> Date ! CivilErr
```

[Source: `std/time.xo:133`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L133)

### weekday_from {#weekday_from}

```xo
fn weekday_from(n: Int) -> Weekday?
```

The weekday of an ISO 8601 number (1 Monday to 7 Sunday), None
outside 1 to 7.

[Source: `std/time.xo:147`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L147)

### truncate {#truncate}

```xo
fn truncate(t: Time, d: Duration) -> Time
```

t rounded down to a multiple of d since the zero time (January 1 of
year 1, UTC), Go's Time.Truncate: for a d that divides a day this is
the start of the UTC minute, hour or day. d \<= 0 returns t.

[Source: `std/time.xo:152`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L152)

### round {#round}

```xo
fn round(t: Time, d: Duration) -> Time
```

t rounded to the nearest multiple of d (halves up), Go's Time.Round.

[Source: `std/time.xo:154`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L154)

### virtual {#virtual}

```xo
fn virtual(start: Time) -> Virtual
```

A virtual clock at start.

[Source: `std/time.xo:174`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L174)

### ticker {#ticker}

```xo
fn ticker(clock: Clock[clock], period: Duration) -> Ticker uses clock
```

A ticker whose first tick is one period from now; faults for a period
of 0 or less (Go's NewTicker panics).

[Source: `std/time.xo:185`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L185)

### layout {#layout}

```xo
fn layout(text: Str) -> Layout
```

Faults on a bad layout (a constant layout is checked at compile time).

[Source: `std/time.xo:210`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L210)

### format {#format}

```xo
fn format(t: Time, z: Zone, layout: Str) -> Str
```

Faults on a bad layout (a constant layout is checked at compile time).
`{frac}` and `{frac:N}` include their leading `.`: write `{second}{frac:7}`, not `{second}.{frac:7}`.

[Source: `std/time.xo:254`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L254)

### parse {#parse}

```xo
fn parse(s: Str, layout: Str, z: Zone) -> Time ! ParseErr
```

Strict: accepts exactly the layout. `z` applies when the text has no
offset.

[Source: `std/time.xo:257`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L257)

### parse_civil {#parse_civil}

```xo
fn parse_civil(s: Str, layout: Str, z: Zone) -> Civil ! ParseErr
```

`parse`, for any year the layout reads (0000 to 9999 with `{year}`):
the wall clock the text names, its offset (the text's, else z's at that
instant) and z's name (empty when the text's offset is not z's)
(decision 0614). `parse` refuses the same text outside 1677 to 2262.

[Source: `std/time.xo:262`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L262)

### check_layout {#check_layout}

```xo
fn check_layout(layout: Str) -> () ! LayoutErr
```

[Source: `std/time.xo:263`](https://github.com/xo-lang/xo/blob/main/std/time.xo#L263)
