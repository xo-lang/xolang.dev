---
title: "std/log"
linkTitle: "log"
description: "Leveled logging with fields, as text or JSON, through the `log` effect."
toc: true
module: "std/log"
source: "https://github.com/xo-lang/xo/blob/main/std/log.xo"
generated: "scripts/sync-content.py from `xo doc std/log`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Handler`](#Handler)
- type [`Sink`](#Sink)
- type [`Logger`](#Logger)
  - method [`Logger.with`](#Logger.with)
  - method [`Logger.with_group`](#Logger.with_group)
  - method [`Logger.debug`](#Logger.debug)
  - method [`Logger.info`](#Logger.info)
  - method [`Logger.warn`](#Logger.warn)
  - method [`Logger.error`](#Logger.error)
- type [`Level`](#Level)
- type [`Format`](#Format)
- type [`Record`](#Record)
- type [`Value`](#Value)
- type [`Group`](#Group)
  - method [`Group.debug`](#Group.debug)
  - method [`Group.display`](#Group.display)
- fn [`debug`](#debug)
- fn [`info`](#info)
- fn [`warn`](#warn)
- fn [`error`](#error)
- fn [`enabled`](#enabled)
- fn [`configure`](#configure)
- fn [`configure_handler`](#configure_handler)
- fn [`stderr_sink`](#stderr_sink)
- fn [`stdout_sink`](#stdout_sink)
- fn [`file_sink`](#file_sink)
- fn [`conn_sink`](#conn_sink)
- fn [`func_sink`](#func_sink)
- fn [`text_handler`](#text_handler)
- fn [`json_handler`](#json_handler)
- fn [`multi`](#multi)
- fn [`level_range`](#level_range)
- fn [`dropped`](#dropped)
- fn [`with`](#with)
- fn [`group`](#group)

## Types

### Handler {#Handler}

```xo
interface Handler[fx: Effects] {
  fn enabled(self, level: Level) -> Bool
  fn handle(self, r: Record) uses fx
}
```

Where records go (decision 0617 C), in place of configure's standard
error: every record of the program at or above the level its enabled
accepts. Its effects are checked where it is installed
(configure_handler performs them), as configure performs stdio for the
records of `uses log` code.

[Source: `std/log.xo:23`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L23)

### Sink {#Sink}

```xo
interface Sink[fx: Effects] {
  fn write_line(self, line: Str) -> () ! Str uses fx
}
```

Where text_handler and json_handler write their lines (decision 0617
C). An error is not raised: the line is dropped and counted
(dropped()), as Go's slog drops a handler's errors.

[Source: `std/log.xo:37`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L37)

### Logger {#Logger}

```xo
struct Logger {}
```

A logger that adds fields to every record it writes (log/slog's
Logger.With; decision 0413): a value, so a handler can make one per
request and pass it on. A record's own fields override a logger's of
the same name. A logger made in a dependency's code keeps that
dependency as its records' module (decision 0173).

[Source: `std/log.xo:61`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L61)

#### Logger.with {#Logger.with}

```xo
fn (l: Logger) with(fields: Map[Str, Debug]) -> Logger
```

[Source: `std/log.xo:63`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L63)

#### Logger.with_group {#Logger.with_group}

```xo
fn (l: Logger) with_group(name: Str) -> Logger
```

A logger whose later fields (from later `with` calls and each record's
own) go under the group name (log/slog's Logger.WithGroup, decision
0678); the fields it has keep their place. Nested calls nest; an
empty name changes nothing, and a group no field reaches is left out.

[Source: `std/log.xo:68`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L68)

#### Logger.debug {#Logger.debug}

```xo
fn (l: Logger) debug(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:69`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L69)

#### Logger.info {#Logger.info}

```xo
fn (l: Logger) info(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:70`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L70)

#### Logger.warn {#Logger.warn}

```xo
fn (l: Logger) warn(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:71`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L71)

#### Logger.error {#Logger.error}

```xo
fn (l: Logger) error(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:72`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L72)

### Level {#Level}

```xo
enum Level {
  Debug
  Info
  Warn
  Error
}
```

[Source: `std/log.xo:74`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L74)

### Format {#Format}

```xo
enum Format {
  Text
  Json
}
```

[Source: `std/log.xo:81`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L81)

### Record {#Record}

```xo
struct Record {
  level: Level
  msg: Str
  fields: Map[Str, Str]
  module: Str
  time: Time = Time.UNIX_EPOCH
  values: Map[Str, Value] = {}
}
```

One log record as captured in tests (std.md 6, 8.6). Field values are
their text form. module is the dependency that wrote the record
("\<module path>@\<version>", decision 0173), "" for the main module.

[Source: `std/log.xo:89`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L89)

### Value {#Value}

```xo
enum Value {
  Str(s: Str)
  Int(n: Int)
  UInt(n: UInt64)
  Float(f: Float)
  Bool(b: Bool)
  Time(t: Time)
  Dur(d: Duration)
  Any(text: Str)
  Group(fields: Map[Str, Value])
}
```

A field's value as its static type made it at the call (decision 0617
C, log/slog's Value): numbers, booleans, times and durations as
themselves, strings as text, any other type as its Display text (else
its Debug text). configure's JSON writes Int, UInt, Float and Bool
as JSON numbers and booleans, the others as strings.

[Source: `std/log.xo:107`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L107)

### Group {#Group}

```xo
struct Group {}
```

A field value that groups fields under the field's key (log/slog's
Group, decision 0678): `log.info("served", {"req": log.group({"method":
m})})` writes `req.method=GET` in text and `"req":{"method":"GET"}` in
JSON. An empty key puts the members beside the other fields; an empty
group is left out. Its Debug text is the dotted form (`method=GET`);
its Display text is the encoding the log functions read back, not
meant for people.

[Source: `std/log.xo:128`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L128)

#### Group.debug {#Group.debug}

```xo
fn (g: Group) debug() -> Str
```

[Source: `std/log.xo:130`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L130)

#### Group.display {#Group.display}

```xo
fn (g: Group) display() -> Str
```

[Source: `std/log.xo:131`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L131)

## Functions

### debug {#debug}

```xo
fn debug(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:6`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L6)

### info {#info}

```xo
fn info(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:7`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L7)

### warn {#warn}

```xo
fn warn(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:8`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L8)

### error {#error}

```xo
fn error(msg: Str, fields: Map[Str, Debug] = {}) uses log
```

[Source: `std/log.xo:9`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L9)

### enabled {#enabled}

```xo
fn enabled(level: Level) -> Bool uses log
```

Whether a record of `level` would be written under the configured
level (decision 0558): a call to `debug`, `info`, `warn` or `error`
is compiled as `if enabled(level) { call }`, so its arguments are not
evaluated otherwise; also for work that is not an argument (a costly
dump).

[Source: `std/log.xo:15`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L15)

### configure {#configure}

```xo
fn configure(out: Stdio, level: Level = Level.Info, format: Format = Format.Text) uses stdio
```

[Source: `std/log.xo:16`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L16)

### configure_handler {#configure_handler}

```xo
fn configure_handler(h: Handler) uses stdio
```

Sends every record from now on to h instead of configure's sink
(configure sends them back). The installer pays (owner, 2026-11-12):
the call performs h's effects (an implicit effect variable, core 6.2),
and from then on `uses log` code runs them; xo audit lists the call
with them.

[Source: `std/log.xo:32`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L32)

### stderr_sink {#stderr_sink}

```xo
fn stderr_sink(out: Stdio) -> Sink[stdio]
```

Standard error, standard output, a file, a connection, a function.

[Source: `std/log.xo:41`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L41)

### stdout_sink {#stdout_sink}

```xo
fn stdout_sink(out: Stdio) -> Sink[stdio]
```

[Source: `std/log.xo:42`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L42)

### file_sink {#file_sink}

```xo
fn file_sink(f: File) -> Sink[fs.write]
```

[Source: `std/log.xo:43`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L43)

### conn_sink {#conn_sink}

```xo
fn conn_sink(c: Conn) -> Sink[net.dial]
```

[Source: `std/log.xo:44`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L44)

### func_sink {#func_sink}

```xo
fn func_sink[fx: Effects](f: fn(Str) uses fx) -> Sink[fx]
```

[Source: `std/log.xo:45`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L45)

### text_handler {#text_handler}

```xo
fn text_handler[fx: Effects](out: Sink[fx], level: Level = Level.Info) -> Handler[fx]
```

configure's text and JSON lines, at level and above, to out.

[Source: `std/log.xo:47`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L47)

### json_handler {#json_handler}

```xo
fn json_handler[fx: Effects](out: Sink[fx], level: Level = Level.Info) -> Handler[fx]
```

[Source: `std/log.xo:48`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L48)

### multi {#multi}

```xo
fn multi[fx: Effects](hs: List[Handler[fx]]) -> Handler[fx]
```

Each record to every handler of hs that is enabled for it.

[Source: `std/log.xo:50`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L50)

### level_range {#level_range}

```xo
fn level_range[fx: Effects](h: Handler[fx], min: Level, max: Level) -> Handler[fx]
```

h's records from min to max only (per level sinks).

[Source: `std/log.xo:52`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L52)

### dropped {#dropped}

```xo
fn dropped() -> Int uses log
```

How many lines the built-in handlers' sinks failed to write.

[Source: `std/log.xo:54`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L54)

### with {#with}

```xo
fn with(fields: Map[Str, Debug]) -> Logger
```

[Source: `std/log.xo:62`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L62)

### group {#group}

```xo
fn group(fields: Map[Str, Debug]) -> Group
```

[Source: `std/log.xo:129`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L129)
