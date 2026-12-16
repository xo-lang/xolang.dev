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
- type [`LevelVar`](#LevelVar)
  - method [`LevelVar.level`](#LevelVar.level)
  - method [`LevelVar.set`](#LevelVar.set)
  - method [`LevelVar.text`](#LevelVar.text)
  - method [`LevelVar.parse_set`](#LevelVar.parse_set)
- type [`Logger`](#Logger)
  - method [`Logger.with`](#Logger.with)
  - method [`Logger.with_group`](#Logger.with_group)
  - method [`Logger.debug`](#Logger.debug)
  - method [`Logger.info`](#Logger.info)
  - method [`Logger.warn`](#Logger.warn)
  - method [`Logger.error`](#Logger.error)
- type [`Level`](#Level)
  - method [`Level.text`](#Level.text)
  - method [`Level.display`](#Level.display)
  - method [`Level.parse`](#Level.parse)
- type [`LevelErr`](#LevelErr)
  - method [`LevelErr.display`](#LevelErr.display)
- type [`Format`](#Format)
- type [`Record`](#Record)
  - method [`Record.with_fields`](#Record.with_fields)
- type [`Source`](#Source)
- type [`Value`](#Value)
  - method [`Value.text`](#Value.text)
  - method [`Value.kind`](#Value.kind)
  - method [`Value.equal`](#Value.equal)
- type [`Group`](#Group)
  - method [`Group.debug`](#Group.debug)
  - method [`Group.display`](#Group.display)
- type [`LogValuer`](#LogValuer)
- type [`Valued`](#Valued)
  - method [`Valued.debug`](#Valued.debug)
  - method [`Valued.display`](#Valued.display)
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
- fn [`level_var`](#level_var)
- fn [`multi`](#multi)
- fn [`level_range`](#level_range)
- fn [`discard`](#discard)
- fn [`dropped`](#dropped)
- fn [`with`](#with)
- fn [`group`](#group)
- fn [`valuer`](#valuer)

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

### LevelVar {#LevelVar}

```xo
struct LevelVar {}
```

A level a running program changes (log/slog's LevelVar; decision 0799):
an admin endpoint or a signal sets it, and every handler made with it
reads it per record. Copies share one atomic cell, as a Chan's do.

[Source: `std/log.xo:63`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L63)

#### LevelVar.level {#LevelVar.level}

```xo
fn (v: LevelVar) level() -> Level
```

The level it holds now.

[Source: `std/log.xo:67`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L67)

#### LevelVar.set {#LevelVar.set}

```xo
fn (v: LevelVar) set(l: Level)
```

Sets the level every handler made with it reads from now on.

[Source: `std/log.xo:69`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L69)

#### LevelVar.text {#LevelVar.text}

```xo
fn (v: LevelVar) text() -> Str
```

Its level's text (LevelVar.String's level part, MarshalText).

[Source: `std/log.xo:71`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L71)

#### LevelVar.parse_set {#LevelVar.parse_set}

```xo
fn (v: LevelVar) parse_set(s: Str) -> () ! LevelErr
```

Sets the level parsed from s (UnmarshalText), unchanged on an error.

[Source: `std/log.xo:73`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L73)

### Logger {#Logger}

```xo
struct Logger {}
```

A logger that adds fields to every record it writes (log/slog's
Logger.With; decision 0413): a value, so a handler can make one per
request and pass it on. A record's own fields override a logger's of
the same name. A logger made in a dependency's code keeps that
dependency as its records' module (decision 0173).

[Source: `std/log.xo:90`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L90)

#### Logger.with {#Logger.with}

```xo
fn (l: Logger) with(fields: Map[Str, Debug]) -> Logger
```

[Source: `std/log.xo:92`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L92)

#### Logger.with_group {#Logger.with_group}

```xo
fn (l: Logger) with_group(name: Str) -> Logger
```

A logger whose later fields (from later `with` calls and each record's
own) go under the group name (log/slog's Logger.WithGroup, decision
0678); the fields it has keep their place. Nested calls nest; an
empty name changes nothing, and a group no field reaches is left out.

[Source: `std/log.xo:97`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L97)

#### Logger.debug {#Logger.debug}

```xo
fn (l: Logger) debug(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:98`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L98)

#### Logger.info {#Logger.info}

```xo
fn (l: Logger) info(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:99`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L99)

#### Logger.warn {#Logger.warn}

```xo
fn (l: Logger) warn(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:100`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L100)

#### Logger.error {#Logger.error}

```xo
fn (l: Logger) error(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:101`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L101)

### Level {#Level}

```xo
enum Level {
  Debug
  Info
  Warn
  Error
}
```

[Source: `std/log.xo:103`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L103)

#### Level.text {#Level.text}

```xo
fn (l: Level) text() -> Str
```

The level's text as the handlers write it: DEBUG, INFO, WARN, ERROR
(log/slog's Level.String; decision 0799). Its Display is the same.

[Source: `std/log.xo:111`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L111)

#### Level.display {#Level.display}

```xo
fn (l: Level) display() -> Str
```

[Source: `std/log.xo:112`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L112)

#### Level.parse {#Level.parse}

```xo
fn (static: Level) parse(s: Str) -> Level ! LevelErr
```

The level named s, case blind (log/slog's Level.UnmarshalText;
decision 0799): debug, info, warn or error. Level is a four-value
enum (owner, xw #780), so an offset such as INFO+2 is an error, as is
any other text.

[Source: `std/log.xo:117`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L117)

### LevelErr {#LevelErr}

```xo
struct LevelErr {
  msg: Str
}
```

Why Level.parse refused its text (log/slog's
`slog: level string "X": unknown name`).

[Source: `std/log.xo:120`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L120)

#### LevelErr.display {#LevelErr.display}

```xo
fn (e: LevelErr) display() -> Str
```

[Source: `std/log.xo:123`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L123)

### Format {#Format}

```xo
enum Format {
  Text
  Json
}
```

[Source: `std/log.xo:125`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L125)

### Record {#Record}

```xo
struct Record {
  level: Level
  msg: Str
  fields: Map[Str, Str]
  module: Str
  time: Time = Time.UNIX_EPOCH
  values: Map[Str, Value] = {}
  source: Source? = None
  attrs: List[(Str, Value)] = []
}
```

One log record as captured in tests (std.md 6, 8.6). Field values are
their text form. module is the dependency that wrote the record
("\<module path>@\<version>", decision 0173), "" for the main module.

[Source: `std/log.xo:133`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L133)

#### Record.with_fields {#Record.with_fields}

```xo
fn (r: Record) with_fields(fields: Map[Str, Debug]) -> Record
```

The record with fields added after its own (log/slog's Record.AddAttrs;
decision 0799), a field of the same name replaced: for a handler that
adds fields before it passes a record on. A Record is a value, so the
original keeps its fields (Record.Clone's purpose).

[Source: `std/log.xo:168`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L168)

### Source {#Source}

```xo
struct Source {
  function: Str
  file: Str
  line: Int
}
```

Where a record was written (log/slog's Source): the function, the file
relative to its module root (std/... for std), and the line.

[Source: `std/log.xo:159`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L159)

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

[Source: `std/log.xo:175`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L175)

#### Value.text {#Value.text}

```xo
fn (v: Value) text() -> Str
```

The value's text as the text handler writes it (log/slog's
Value.String; decision 0799): a group's members dotted.

[Source: `std/log.xo:190`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L190)

#### Value.kind {#Value.kind}

```xo
fn (v: Value) kind() -> Str
```

The value's kind as log/slog's Kind.String names it: Any, Bool,
Duration, Float64, Int64, String, Time, Uint64, Group.

[Source: `std/log.xo:193`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L193)

#### Value.equal {#Value.equal}

```xo
fn (v: Value) equal(other: Value) -> Bool
```

Whether two values are equal (log/slog's Value.Equal): the same kind
and value, a group's members compared in order.

[Source: `std/log.xo:196`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L196)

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

[Source: `std/log.xo:205`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L205)

#### Group.debug {#Group.debug}

```xo
fn (g: Group) debug() -> Str
```

[Source: `std/log.xo:223`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L223)

#### Group.display {#Group.display}

```xo
fn (g: Group) display() -> Str
```

[Source: `std/log.xo:224`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L224)

### LogValuer {#LogValuer}

```xo
interface LogValuer {
  fn log_value(self) -> Value
}
```

A type's own logged form (log/slog's LogValuer; decision 0799): a
secret's redaction, a struct's chosen fields as a group.

[Source: `std/log.xo:210`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L210)

### Valued {#Valued}

```xo
struct Valued {}
```

A field value logged as v's log_value() (log/slog's LogValuer,
resolved at the call): `log.info("login", {"user": log.valuer(u)})`.
The call is explicit because a field's Debug value does not carry
whether its type implements LogValuer (decision 0799's note); like
every argument, it is evaluated only when the level is enabled
(decision 0558).

[Source: `std/log.xo:219`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L219)

#### Valued.debug {#Valued.debug}

```xo
fn (x: Valued) debug() -> Str
```

[Source: `std/log.xo:221`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L221)

#### Valued.display {#Valued.display}

```xo
fn (x: Valued) display() -> Str
```

[Source: `std/log.xo:222`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L222)

## Functions

### debug {#debug}

```xo
fn debug(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:6`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L6)

### info {#info}

```xo
fn info(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:7`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L7)

### warn {#warn}

```xo
fn warn(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
```

[Source: `std/log.xo:8`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L8)

### error {#error}

```xo
fn error(msg: Str, fields: Map[Str, Debug] = {}) uses log, caller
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
fn text_handler[fx: Effects](out: Sink[fx], level: Level = Level.Info, level_var: LevelVar? = None, replace: (fn(List[Str], Str, Value) -> (Str, Value)?)? = None, add_source: Bool = false) -> Handler[fx]
```

configure's text and JSON lines, at level and above, to out; with
level_var, at its level as it is when each record is written (log/slog's
HandlerOptions.Level given a *LevelVar; decision 0799).

replace (log/slog's HandlerOptions.ReplaceAttr; decision 0799) is
called with the enclosing group names, the key and the value of each
attribute the handler writes: the built-in time, level and msg first
(no groups; level and msg as Str values), then the record's fields in
order, a group's members with the group's name appended (a group
itself is not passed). It returns the key and value to write, or None
to drop the attribute. A built-in given a new key is written as a
field. It is effect free: a handler's effects are its sink's.

[Source: `std/log.xo:58`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L58)

### json_handler {#json_handler}

```xo
fn json_handler[fx: Effects](out: Sink[fx], level: Level = Level.Info, level_var: LevelVar? = None, replace: (fn(List[Str], Str, Value) -> (Str, Value)?)? = None, add_source: Bool = false) -> Handler[fx]
```

[Source: `std/log.xo:59`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L59)

### level_var {#level_var}

```xo
fn level_var(l: Level = Level.Info) -> LevelVar
```

A LevelVar holding l.

[Source: `std/log.xo:65`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L65)

### multi {#multi}

```xo
fn multi[fx: Effects](hs: List[Handler[fx]]) -> Handler[fx]
```

Each record to every handler of hs that is enabled for it.

[Source: `std/log.xo:75`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L75)

### level_range {#level_range}

```xo
fn level_range[fx: Effects](h: Handler[fx], min: Level, max: Level) -> Handler[fx]
```

h's records from min to max only (per level sinks).

[Source: `std/log.xo:77`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L77)

### discard {#discard}

```xo
fn discard() -> Handler
```

A handler that writes nothing and is enabled for no level (log/slog's
DiscardHandler; decision 0799), so log calls under it evaluate no
arguments (decision 0558).

[Source: `std/log.xo:81`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L81)

### dropped {#dropped}

```xo
fn dropped() -> Int uses log
```

How many lines the built-in handlers' sinks failed to write.

[Source: `std/log.xo:83`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L83)

### with {#with}

```xo
fn with(fields: Map[Str, Debug]) -> Logger
```

[Source: `std/log.xo:91`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L91)

### group {#group}

```xo
fn group(fields: Map[Str, Debug]) -> Group
```

[Source: `std/log.xo:206`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L206)

### valuer {#valuer}

```xo
fn valuer[T: LogValuer](v: T) -> Valued
```

[Source: `std/log.xo:220`](https://github.com/xo-lang/xo/blob/main/std/log.xo#L220)
