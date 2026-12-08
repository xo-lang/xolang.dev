---
title: "std/migrate"
linkTitle: "migrate"
description: "Schema migrations: numbered `.sql` files, usually embedded with std/embed, applied in version order, each in its own transaction, recorded in a version table, under a database lock so two processes never migrate at once."
toc: true
module: "std/migrate"
source: "https://github.com/xo-lang/xo/blob/main/std/migrate.xo"
generated: "scripts/sync-content.py from `xo doc std/migrate`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`START`](#START)
- const [`UP`](#UP)
- const [`BEGIN_UP`](#BEGIN_UP)
- const [`END_UP`](#END_UP)
- const [`DOWN`](#DOWN)
- const [`BEGIN_DOWN`](#BEGIN_DOWN)
- const [`END_DOWN`](#END_DOWN)
- const [`SEE`](#SEE)
- const [`ALL`](#ALL)
- const [`ONE`](#ONE)
- const [`ONLY`](#ONLY)
- const [`SQL_TEMPLATE`](#SQL_TEMPLATE)
- const [`CS_IDLE`](#CS_IDLE)
- const [`CS_FIRST`](#CS_FIRST)
- const [`CS_ALNUM`](#CS_ALNUM)
- const [`CS_DELIM`](#CS_DELIM)
- type [`Migration`](#Migration)
- type [`CodeStep`](#CodeStep)
- type [`CodeMigration`](#CodeMigration)
  - method [`CodeMigration.migration`](#CodeMigration.migration)
- type [`Dialect`](#Dialect)
- type [`Layout`](#Layout)
- type [`Status`](#Status)
- type [`MigrationResult`](#MigrationResult)
  - method [`MigrationResult.display`](#MigrationResult.display)
- type [`MigrateErr`](#MigrateErr)
  - method [`MigrateErr.display`](#MigrateErr.display)
- type [`Sub`](#Sub)
- fn [`round_duration`](#round_duration)
- fn [`annotation`](#annotation)
- fn [`ends_with_semicolon`](#ends_with_semicolon)
- fn [`missing_semicolon`](#missing_semicolon)
- fn [`parse_dir`](#parse_dir)
- fn [`sub_has`](#sub_has)
- fn [`sub_is`](#sub_is)
- fn [`sub_shown`](#sub_shown)
- fn [`sub_until`](#sub_until)
- fn [`sub_ident`](#sub_ident)
- fn [`sub_expr`](#sub_expr)
- fn [`sub_expansion`](#sub_expansion)
- fn [`substring`](#substring)
- fn [`envsub`](#envsub)
- fn [`version_of`](#version_of)
- fn [`parse`](#parse)
- fn [`collect`](#collect)
- fn [`isolate_ddl`](#isolate_ddl)
- fn [`lock_key`](#lock_key)
- fn [`is_ident`](#is_ident)
- fn [`check_table`](#check_table)
- fn [`time_type`](#time_type)
- fn [`goose_columns`](#goose_columns)
- fn [`create_table`](#create_table)
- fn [`goose_applied`](#goose_applied)
- fn [`applied_goose`](#applied_goose)
- fn [`applied`](#applied)
- fn [`lock`](#lock)
- fn [`unlock`](#unlock)
- fn [`goose_insert`](#goose_insert)
- fn [`record_stmt`](#record_stmt)
- fn [`record`](#record)
- fn [`record_tx`](#record_tx)
- fn [`apply`](#apply)
- fn [`up_versions`](#up_versions)
- fn [`prepare`](#prepare)
- fn [`timed`](#timed)
- fn [`kind`](#kind)
- fn [`executing`](#executing)
- fn [`up_locked`](#up_locked)
- fn [`run_up`](#run_up)
- fn [`up`](#up)
- fn [`up_list`](#up_list)
- fn [`up_results`](#up_results)
- fn [`up_results_list`](#up_results_list)
- fn [`up_unversioned`](#up_unversioned)
- fn [`up_unversioned_list`](#up_unversioned_list)
- fn [`up_code`](#up_code)
- fn [`up_code_by_one`](#up_code_by_one)
- fn [`with_code`](#with_code)
- fn [`up_by_one`](#up_by_one)
- fn [`up_by_one_list`](#up_by_one_list)
- fn [`apply_version`](#apply_version)
- fn [`apply_version_list`](#apply_version_list)
- fn [`db_version`](#db_version)
- fn [`has_pending`](#has_pending)
- fn [`has_pending_list`](#has_pending_list)
- fn [`status`](#status)
- fn [`status_list`](#status_list)
- fn [`cs_next`](#cs_next)
- fn [`camel_case`](#camel_case)
- fn [`snake_case`](#snake_case)
- fn [`days_in`](#days_in)
- fn [`is_timestamp`](#is_timestamp)
- fn [`dir_versions`](#dir_versions)
- fn [`next_sequential`](#next_sequential)
- fn [`seq_text`](#seq_text)
- fn [`create`](#create)
- fn [`fix`](#fix)

## Constants

### START {#START}

```xo
const START = 0
```

[Source: `std/migrate.xo:218`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L218)

### UP {#UP}

```xo
const UP = 1
```

[Source: `std/migrate.xo:219`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L219)

### BEGIN_UP {#BEGIN_UP}

```xo
const BEGIN_UP = 2
```

[Source: `std/migrate.xo:220`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L220)

### END_UP {#END_UP}

```xo
const END_UP = 3
```

[Source: `std/migrate.xo:221`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L221)

### DOWN {#DOWN}

```xo
const DOWN = 4
```

[Source: `std/migrate.xo:222`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L222)

### BEGIN_DOWN {#BEGIN_DOWN}

```xo
const BEGIN_DOWN = 5
```

[Source: `std/migrate.xo:223`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L223)

### END_DOWN {#END_DOWN}

```xo
const END_DOWN = 6
```

[Source: `std/migrate.xo:224`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L224)

### SEE {#SEE}

```xo
const SEE = "see https://github.com/pressly/goose#sql-migrations"
```

[Source: `std/migrate.xo:226`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L226)

### ALL {#ALL}

```xo
const ALL = 0
```

[Source: `std/migrate.xo:993`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L993)

### ONE {#ONE}

```xo
const ONE = 1
```

[Source: `std/migrate.xo:994`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L994)

### ONLY {#ONLY}

```xo
const ONLY = 2
```

[Source: `std/migrate.xo:995`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L995)

### SQL_TEMPLATE {#SQL_TEMPLATE}

```xo
pub const SQL_TEMPLATE: Str = "-- +goose Up\nSELECT 'up SQL query';\n\n-- +goose Down\nSELECT 'down SQL query';\n"
```

goose's sqlMigrationTemplate: the text `create` writes by default.

[Source: `std/migrate.xo:1255`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1255)

### CS_IDLE {#CS_IDLE}

```xo
const CS_IDLE = 0
```

[Source: `std/migrate.xo:1258`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1258)

### CS_FIRST {#CS_FIRST}

```xo
const CS_FIRST = 1
```

[Source: `std/migrate.xo:1259`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1259)

### CS_ALNUM {#CS_ALNUM}

```xo
const CS_ALNUM = 2
```

[Source: `std/migrate.xo:1260`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1260)

### CS_DELIM {#CS_DELIM}

```xo
const CS_DELIM = 3
```

[Source: `std/migrate.xo:1261`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1261)

## Types

### Migration {#Migration}

```xo
pub struct Migration {
  pub version: Int
  pub name: Str
  pub up: List[Str]
  pub down: List[Str]
  pub tx: Bool = true
}
```

One migration file.

[Source: `std/migrate.xo:30`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L30)

### CodeStep {#CodeStep}

```xo
pub enum CodeStep[fx: Effects] {
  Tx(run: fn(sql.Tx[()]) -> () ! sql.SqlErr uses (net.dial, fx))
  NoTx(run: fn(sql.Conn[()]) -> () ! sql.SqlErr uses (net.dial, fx))
}
```

What a code migration runs (goose's GoFunc): Xo code given the
migration's transaction or, for NoTx, its connection.

[Source: `std/migrate.xo:45`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L45)

### CodeMigration {#CodeMigration}

```xo
pub struct CodeMigration[fx: Effects] {
  pub version: Int
  pub name: Str
  pub up: CodeStep[fx]
}
```

A migration written in Xo instead of SQL (goose's Go migration,
NewGoMigration): `up_code` applies it in version order beside the SQL
migrations, recorded in the same table. Its name is the version's text
unless given (goose's Go migrations registered with a file name use it).

[Source: `std/migrate.xo:58`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L58)

#### CodeMigration.migration {#CodeMigration.migration}

```xo
pub fn (c: CodeMigration) migration() -> Migration
```

The code migration as a Migration with no statements, for `status_list`
and `has_pending_list`: give `up_list` only SQL migrations, since this
one there would be recorded with nothing run.

[Source: `std/migrate.xo:67`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L67)

### Dialect {#Dialect}

```xo
pub enum Dialect {
  Postgres
  Mysql
  Sqlite
  Memory
  Tidb
  Redshift
  Dsql
  Turso
}
```

The database a migration runs on: it picks the lock and the version
table's column types.

[Source: `std/migrate.xo:77`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L77)

### Layout {#Layout}

```xo
pub enum Layout {
  Xo
  Goose
}
```

The version table's columns.

[Source: `std/migrate.xo:100`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L100)

### Status {#Status}

```xo
pub struct Status {
  pub version: Int
  pub name: Str
  pub applied_at: Time?
}
```

A migration's state in `status`.

[Source: `std/migrate.xo:113`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L113)

### MigrationResult {#MigrationResult}

```xo
pub struct MigrationResult {
  pub version: Int
  pub name: Str
  pub duration: Duration
  pub empty: Bool
}
```

What `up_results` did with one migration (goose's MigrationResult).

[Source: `std/migrate.xo:121`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L121)

#### MigrationResult.display {#MigrationResult.display}

```xo
pub fn (r: MigrationResult) display() -> Str
```

goose's log line for the migration: `OK    up 00005_posts_view.sql
(727.5µs)`, EMPTY for a migration with no statements, the duration
rounded to 3 or 4 digits as goose's truncateDuration does.

[Source: `std/migrate.xo:133`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L133)

### MigrateErr {#MigrateErr}

```xo
pub enum MigrateErr {
  Parse(name: Str, msg: Str)
  Duplicate(version: Int, first: Str, second: Str)
  Missing(versions: List[Int], newest: Int, to: Int)
  NoNext
  NotFound(version: Int)
  AlreadyApplied(version: Int)
  BadVersion(version: Int)
  NoMigrations
  Failed(version: Int, name: Str, statement: Int, err: sql.SqlErr)
  Db(err: sql.SqlErr)
  Table(name: Str)
  File(err: FsErr)
}
```

[Source: `std/migrate.xo:156`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L156)

#### MigrateErr.display {#MigrateErr.display}

```xo
pub fn (e: MigrateErr) display() -> Str
```

[Source: `std/migrate.xo:192`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L192)

### Sub {#Sub}

```xo
struct Sub {
  s: Str
  rs: List[Rune]
  off: List[Int]
  pos: Int
}
```

[Source: `std/migrate.xo:391`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L391)

## Functions

### round_duration {#round_duration}

```xo
fn round_duration(d: Duration) -> Duration
```

goose's truncateDuration.

[Source: `std/migrate.xo:143`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L143)

### annotation {#annotation}

```xo
fn annotation(line: Str) -> Str ! Str
```

goose's extractAnnotation: the annotation of a `-- +goose X` line, by
its canonical name, or the error text.

[Source: `std/migrate.xo:230`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L230)

### ends_with_semicolon {#ends_with_semicolon}

```xo
fn ends_with_semicolon(line: Str) -> Bool
```

goose's endsWithSemicolon: whether the last word before a `--` word
ends with `;`.

[Source: `std/migrate.xo:253`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L253)

### missing_semicolon {#missing_semicolon}

```xo
fn missing_semicolon(state: Int, up: Bool, rest: Str) -> Str
```

[Source: `std/migrate.xo:264`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L264)

### parse_dir {#parse_dir}

```xo
fn parse_dir(text: Str, up: Bool, env: Map[Str, Str]) -> (List[Str], Bool) ! Str
```

goose's ParseSQLMigration: the statements of one direction and whether
the file runs in a transaction.

[Source: `std/migrate.xo:271`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L271)

### sub_has {#sub_has}

```xo
fn sub_has(p: Sub, text: Str) -> Bool
```

[Source: `std/migrate.xo:398`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L398)

### sub_is {#sub_is}

```xo
fn sub_is(p: Sub, r: Rune) -> Bool
```

[Source: `std/migrate.xo:402`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L402)

### sub_shown {#sub_shown}

```xo
fn sub_shown(p: Sub) -> Str
```

The rune at the position as text, U+FFFD at the end (Go's %c of eof).

[Source: `std/migrate.xo:407`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L407)

### sub_until {#sub_until}

```xo
fn sub_until(var p: Sub, colon: Bool) -> Str
```

Text up to `}` (and `:` when `colon`) or the end.

[Source: `std/migrate.xo:415`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L415)

### sub_ident {#sub_ident}

```xo
fn sub_ident(var p: Sub) -> Str ! Str
```

[Source: `std/migrate.xo:427`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L427)

### sub_expr {#sub_expr}

```xo
fn sub_expr(var p: Sub, env: Map[Str, Str], live: Bool, brace: Bool) -> Str ! Str
```

An Expression up to the end, or up to `}` when `brace`. `live` is
whether its value is used: a `${VAR?msg}` error counts only then, as
interpolate expands a default or message only when it is needed.

[Source: `std/migrate.xo:445`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L445)

### sub_expansion {#sub_expansion}

```xo
fn sub_expansion(var p: Sub, env: Map[Str, Str], live: Bool) -> Str ! Str
```

[Source: `std/migrate.xo:485`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L485)

### substring {#substring}

```xo
fn substring(val: Str, offset: Int, length: Int?) -> Str
```

interpolate's SubstringExpansion, over bytes as Go's string slicing.

[Source: `std/migrate.xo:545`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L545)

### envsub {#envsub}

```xo
fn envsub(line: Str, env: Map[Str, Str]) -> Str ! Str
```

interpolate.Interpolate(env, line): the whole line is parsed before any
value is used, so a syntax error anywhere wins over a `?` error.

[Source: `std/migrate.xo:569`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L569)

### version_of {#version_of}

```xo
pub fn version_of(name: Str) -> Int?
```

goose's NumericComponent: the version of a file name `NNN_name.sql`, or
None for a name without one (such files are skipped, as goose's
non-strict collect does).

[Source: `std/migrate.xo:587`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L587)

### parse {#parse}

```xo
pub fn parse(name: Str, text: Str, env: Map[Str, Str] = {}) -> Migration ! MigrateErr
```

Parses one migration file: its Up and Down statements and its
transaction mode. `name` gives the version (`version_of`; 0 when it has
none). Lines after `-- +goose ENVSUB ON` take their variables from
`env`.

[Source: `std/migrate.xo:610`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L610)

### collect {#collect}

```xo
pub fn collect(files: embed.Dir, exclude_names: List[Str] = [], exclude_versions: List[Int] = [], env: Map[Str, Str] = {}) -> List[Migration] ! MigrateErr
```

The migrations of files: every `NNN_name.sql` at the top level (goose's
`*.sql` glob), parsed and sorted by version. Other files are skipped,
as are the names in `exclude_names` and the versions in
`exclude_versions` (goose's WithExcludeNames and WithExcludeVersions,
checked before duplicates). An excluded version below 1 is
MigrateErr.BadVersion. `env` holds the variables of `ENVSUB ON` lines
(`parse`).

[Source: `std/migrate.xo:629`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L629)

### isolate_ddl {#isolate_ddl}

```xo
pub fn isolate_ddl(migrations: List[Migration]) -> List[Migration]
```

migrations with every one run outside a transaction, statement by
statement, as a NO TRANSACTION file is (goose's WithIsolateDDL, for a
database such as Aurora DSQL that cannot mix DDL and DML in one
transaction). A failure part way leaves the statements before it.

[Source: `std/migrate.xo:666`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L666)

### lock_key {#lock_key}

```xo
fn lock_key(table: Str) -> Int
```

A key for pg_advisory_lock and GET_LOCK, from the table name (FNV-1a,
made non-negative), so two version tables never share a lock.

[Source: `std/migrate.xo:679`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L679)

### is_ident {#is_ident}

```xo
fn is_ident(s: Str) -> Bool
```

[Source: `std/migrate.xo:684`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L684)

### check_table {#check_table}

```xo
fn check_table(table: Str) -> () ! MigrateErr
```

The table name as written in the statements: an identifier, or a
schema and an identifier. It is not quoted, as the in memory database
takes no quoted names.

[Source: `std/migrate.xo:702`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L702)

### time_type {#time_type}

```xo
fn time_type(d: Dialect) -> Str
```

[Source: `std/migrate.xo:710`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L710)

### goose_columns {#goose_columns}

```xo
fn goose_columns(d: Dialect) -> Str
```

goose's CREATE TABLE of its version table for the dialect
(internal/dialects in pressly/goose v3.27.3).

[Source: `std/migrate.xo:719`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L719)

### create_table {#create_table}

```xo
fn create_table[fx: Effects](c: sql.Conn[fx], table: Str, d: Dialect, layout: Layout) -> () ! MigrateErr uses (net.dial, fx)
```

[Source: `std/migrate.xo:732`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L732)

### goose_applied {#goose_applied}

```xo
fn goose_applied(r: sql.Row) -> Bool ! sql.SqlErr
```

is_applied as goose's drivers store it: a boolean, or 0 and 1 (SQLite).

[Source: `std/migrate.xo:751`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L751)

### applied_goose {#applied_goose}

```xo
fn applied_goose[fx: Effects](c: sql.Conn[fx], table: Str) -> Map[Int, Time] ! MigrateErr uses (net.dial, fx)
```

The applied versions of a goose table: the newest row of each version
decides, version 0 is goose's marker, and a NULL tstamp reads as the
Unix epoch.

[Source: `std/migrate.xo:761`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L761)

### applied {#applied}

```xo
fn applied[fx: Effects](c: sql.Conn[fx], table: Str, layout: Layout) -> Map[Int, Time] ! MigrateErr uses (net.dial, fx)
```

The applied versions and their times.

[Source: `std/migrate.xo:781`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L781)

### lock {#lock}

```xo
fn lock[fx: Effects](c: sql.Conn[fx], table: Str, d: Dialect) -> () ! MigrateErr uses (net.dial, fx)
```

[Source: `std/migrate.xo:804`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L804)

### unlock {#unlock}

```xo
fn unlock[fx: Effects](c: sql.Conn[fx], table: Str, d: Dialect) uses (net.dial, fx)
```

[Source: `std/migrate.xo:816`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L816)

### goose_insert {#goose_insert}

```xo
fn goose_insert(table: Str, d: Dialect, args: List[sql.SqlValue]) -> (Str, List[sql.SqlValue])
```

The INSERT recording m and its arguments.
A row of goose's table: (version_id, is_applied) and, given a third
value, tstamp. Aurora DSQL's table has no identity column: goose sets
id to the highest id plus 1.

[Source: `std/migrate.xo:830`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L830)

### record_stmt {#record_stmt}

```xo
fn record_stmt(table: Str, d: Dialect, layout: Layout, m: Migration, at: Time) -> (Str, List[sql.SqlValue])
```

[Source: `std/migrate.xo:839`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L839)

### record {#record}

```xo
fn record[fx: Effects](c: sql.Conn[fx], table: Str, d: Dialect, layout: Layout, m: Migration, at: Time) -> () ! sql.SqlErr uses (net.dial, fx)
```

[Source: `std/migrate.xo:846`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L846)

### record_tx {#record_tx}

```xo
fn record_tx[fx: Effects](t: sql.Tx[fx], table: Str, d: Dialect, layout: Layout, m: Migration, at: Time) -> () ! sql.SqlErr uses (net.dial, fx)
```

[Source: `std/migrate.xo:852`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L852)

### apply {#apply}

```xo
fn apply[cx: Effects](c: sql.Conn[()], table: Str, d: Dialect, layout: Layout, m: Migration, step: CodeStep[cx]?, at: Time) -> () ! MigrateErr uses (net.dial, cx, log)
```

Runs m's Up statements and records it: in one transaction, or one by
one for a NO TRANSACTION file.

[Source: `std/migrate.xo:860`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L860)

### up_versions {#up_versions}

```xo
pub fn up_versions(versions: List[Int], applied: List[Int], to: Int = Int.max, allow_missing: Bool = false) -> List[Int] ! MigrateErr
```

The versions `up` applies, in order, given the migrations' `versions`
and the `applied` ones: goose's UpVersions. Each unapplied version at
or below `to` is applied; one below the newest applied version is
missing (out of order), MigrateErr.Missing unless `allow_missing`.

[Source: `std/migrate.xo:925`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L925)

### prepare {#prepare}

```xo
fn prepare(migrations: List[Migration], table: Str) -> List[Migration] ! MigrateErr
```

Checks migrations for a repeated version and table for its name, and
sorts the migrations by version; none is MigrateErr.NoMigrations.

[Source: `std/migrate.xo:955`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L955)

### timed {#timed}

```xo
fn timed[cx: Effects](c: sql.Conn[()], table: Str, d: Dialect, layout: Layout, m: Migration, code: Map[Int, CodeStep[cx]], clock: Clock) -> MigrationResult ! MigrateErr uses (net.dial, cx, clock, log)
```

Applies m and times it.

[Source: `std/migrate.xo:972`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L972)

### kind {#kind}

```xo
fn kind[cx: Effects](step: CodeStep[cx]?) -> Str
```

[Source: `std/migrate.xo:982`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L982)

### executing {#executing}

```xo
fn executing[cx: Effects](m: Migration, step: CodeStep[cx]?, i: Int) uses log
```

[Source: `std/migrate.xo:988`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L988)

### up_locked {#up_locked}

```xo
fn up_locked[cx: Effects](c: sql.Conn[()], ms: List[Migration], code: Map[Int, CodeStep[cx]], table: Str, clock: Clock, d: Dialect, layout: Layout, allow_missing: Bool, to: Int, how: Int) -> List[MigrationResult] ! MigrateErr uses (net.dial, cx, clock, log)
```

Applies, under the lock: with ALL, every version up_versions answers;
with ONE, the first of them (MigrateErr.NoNext when none); with ONLY,
the migration of version `to` (MigrateErr.AlreadyApplied when applied).

[Source: `std/migrate.xo:1000`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1000)

### run_up {#run_up}

```xo
fn run_up[fx: Effects, cx: Effects](db: sql.Db[fx], migrations: List[Migration], code: Map[Int, CodeStep[cx]], clock: Clock, table: Str, d: Dialect, layout: Layout, allow_missing: Bool, to: Int, how: Int) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, cx, clock, log)
```

[Source: `std/migrate.xo:1054`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1054)

### up {#up}

```xo
pub fn up[fx: Effects](db: sql.Db[fx], files: embed.Dir, clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false, to: Int = Int.max) -> List[Int] ! MigrateErr uses (net.dial, fx, clock, log)
```

Applies every pending migration of files at or below `to` in version
order, each in its own transaction (unless NO TRANSACTION), recording it
in `table` (created when missing) with `clock`'s time, and answers the
versions applied (goose's Up, and UpTo with `to`). One connection holds
the dialect's lock throughout, so a second process waits and then finds
nothing pending. A failure stops at that migration: the ones before it
stay applied (MigrateErr.Failed). A pending version below the newest
applied one is MigrateErr.Missing unless `allow_missing`, which applies
it. A `to` below 1 is MigrateErr.BadVersion. With `to`, as goose's UpTo,
has_pending over every version comes first: nothing pending is [] for
any `to`, and a missing version is its error, without the target.

[Source: `std/migrate.xo:1090`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1090)

### up_list {#up_list}

```xo
pub fn up_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false, to: Int = Int.max) -> List[Int] ! MigrateErr uses (net.dial, fx, clock, log)
```

`up` over migrations already collected or parsed.

[Source: `std/migrate.xo:1095`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1095)

### up_results {#up_results}

```xo
pub fn up_results[fx: Effects](db: sql.Db[fx], files: embed.Dir, clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false, to: Int = Int.max) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, clock, log)
```

`up` answering what it did with each migration it applied, in order:
its duration and whether it was empty (goose's Provider.Up results).
Each result's display is goose's log line, for the caller to log.

[Source: `std/migrate.xo:1102`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1102)

### up_results_list {#up_results_list}

```xo
pub fn up_results_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false, to: Int = Int.max) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, clock, log)
```

`up_results` over migrations already collected or parsed.

[Source: `std/migrate.xo:1107`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1107)

### up_unversioned {#up_unversioned}

```xo
pub fn up_unversioned[fx: Effects](db: sql.Db[fx], files: embed.Dir, clock: Clock) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, clock, log)
```

Applies every migration of files in version order, each time it is
called, with no version table and no lock (goose's
WithDisableVersioning, for seed data that is loaded again into a fresh
database): nothing records what ran, so `status`, `db_version` and
`has_pending` know nothing of it. A failure stops at that migration.

[Source: `std/migrate.xo:1116`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1116)

### up_unversioned_list {#up_unversioned_list}

```xo
pub fn up_unversioned_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], clock: Clock) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, clock, log)
```

`up_unversioned` over migrations already collected or parsed.

[Source: `std/migrate.xo:1121`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1121)

### up_code {#up_code}

```xo
pub fn up_code[fx: Effects](db: sql.Db[fx], migrations: List[Migration], code: List[CodeMigration[fx]], clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false, to: Int = Int.max) -> List[MigrationResult] ! MigrateErr uses (net.dial, fx, clock, log)
```

Applies the pending SQL `migrations` and `code` migrations together in
version order, as `up_results_list` does (goose's Provider with
WithGoMigrations): one version may not be both. A code migration's
step runs where its statements would.

[Source: `std/migrate.xo:1137`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1137)

### up_code_by_one {#up_code_by_one}

```xo
pub fn up_code_by_one[fx: Effects](db: sql.Db[fx], migrations: List[Migration], code: List[CodeMigration[fx]], clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false) -> MigrationResult ! MigrateErr uses (net.dial, fx, clock, log)
```

`up_code` applying only the next pending migration (goose's UpByOne):
MigrateErr.NoNext when none is pending.

[Source: `std/migrate.xo:1144`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1144)

### with_code {#with_code}

```xo
fn with_code[fx: Effects](migrations: List[Migration], code: List[CodeMigration[fx]]) -> (List[Migration], Map[Int, CodeStep[fx]]) uses fx
```

The SQL migrations with the code ones added as statement-less
migrations, and each code migration's step by version.

[Source: `std/migrate.xo:1152`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1152)

### up_by_one {#up_by_one}

```xo
pub fn up_by_one[fx: Effects](db: sql.Db[fx], files: embed.Dir, clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false) -> Int ! MigrateErr uses (net.dial, fx, clock, log)
```

Applies the first pending migration of files as `up` would, and answers
its version (goose's UpByOne); MigrateErr.NoNext when none is pending.

[Source: `std/migrate.xo:1164`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1164)

### up_by_one_list {#up_by_one_list}

```xo
pub fn up_by_one_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false) -> Int ! MigrateErr uses (net.dial, fx, clock, log)
```

`up_by_one` over migrations already collected or parsed.

[Source: `std/migrate.xo:1169`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1169)

### apply_version {#apply_version}

```xo
pub fn apply_version[fx: Effects](db: sql.Db[fx], files: embed.Dir, version: Int, clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo) -> () ! MigrateErr uses (net.dial, fx, clock, log)
```

Applies the migration of `version` alone, whatever else is pending
(goose's ApplyVersion, up direction): MigrateErr.BadVersion below 1,
MigrateErr.NotFound when no migration has it, MigrateErr.AlreadyApplied
when it is applied.

[Source: `std/migrate.xo:1178`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1178)

### apply_version_list {#apply_version_list}

```xo
pub fn apply_version_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], version: Int, clock: Clock, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo) -> () ! MigrateErr uses (net.dial, fx, clock, log)
```

`apply_version` over migrations already collected or parsed.

[Source: `std/migrate.xo:1183`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1183)

### db_version {#db_version}

```xo
pub fn db_version[fx: Effects](db: sql.Db[fx], table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo) -> Int ! MigrateErr uses (net.dial, fx)
```

The newest applied version, whatever order the versions were applied
in, or 0 when none is (goose's GetDBVersion). Takes no lock.

[Source: `std/migrate.xo:1190`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1190)

### has_pending {#has_pending}

```xo
pub fn has_pending[fx: Effects](db: sql.Db[fx], files: embed.Dir, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false) -> Bool ! MigrateErr uses (net.dial, fx)
```

Whether `up` would apply anything (goose's HasPending). A missing
(out-of-order) version is MigrateErr.Missing unless `allow_missing`, as
for `up`. Takes no lock, so it neither waits for nor blocks a running
`up`.

[Source: `std/migrate.xo:1211`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1211)

### has_pending_list {#has_pending_list}

```xo
pub fn has_pending_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo, allow_missing: Bool = false) -> Bool ! MigrateErr uses (net.dial, fx)
```

`has_pending` over migrations already collected or parsed.

[Source: `std/migrate.xo:1216`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1216)

### status {#status}

```xo
pub fn status[fx: Effects](db: sql.Db[fx], files: embed.Dir, table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo) -> List[Status] ! MigrateErr uses (net.dial, fx)
```

Each migration of files in version order with the time it was applied
(None while pending). A database whose version table does not exist yet
has every migration pending.

[Source: `std/migrate.xo:1232`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1232)

### status_list {#status_list}

```xo
pub fn status_list[fx: Effects](db: sql.Db[fx], migrations: List[Migration], table: Str = "xo_migrations", dialect: Dialect = Dialect.Postgres, layout: Layout = Layout.Xo) -> List[Status] ! MigrateErr uses (net.dial, fx)
```

`status` over migrations already collected or parsed.

[Source: `std/migrate.xo:1237`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1237)

### cs_next {#cs_next}

```xo
fn cs_next(s: Int, r: Rune) -> Int
```

[Source: `std/migrate.xo:1263`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1263)

### camel_case {#camel_case}

```xo
fn camel_case(str: Str) -> Str
```

goose's camelCase: each word's first letter upper case, the rest lower
case, everything but letters and numbers dropped ("Add updated_at" is
"AddUpdatedAt").

[Source: `std/migrate.xo:1279`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1279)

### snake_case {#snake_case}

```xo
fn snake_case(str: Str) -> Str
```

goose's snakeCase: the words lower case joined by `_`
("Add updated_at" is "add_updated_at").

[Source: `std/migrate.xo:1295`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1295)

### days_in {#days_in}

```xo
fn days_in(year: Int, month: Int) -> Int
```

[Source: `std/migrate.xo:1310`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1310)

### is_timestamp {#is_timestamp}

```xo
fn is_timestamp(v: Int) -> Bool
```

goose's timestamped test: the version read as `20060102150405` is a
valid time after the Unix epoch. The other versions are sequential.

[Source: `std/migrate.xo:1322`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1322)

### dir_versions {#dir_versions}

```xo
fn dir_versions(dir: Fs) -> List[(Int, Str)] ! MigrateErr uses fs.read
```

The `NNN_name.sql` files at the top of dir, by version.

[Source: `std/migrate.xo:1340`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1340)

### next_sequential {#next_sequential}

```xo
fn next_sequential(vs: List[(Int, Str)]) -> Int
```

The version a new file gets: 1 past the newest sequential version (a
timestamp version is not counted), or 1.

[Source: `std/migrate.xo:1362`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1362)

### seq_text {#seq_text}

```xo
fn seq_text(v: Int) -> Str
```

[Source: `std/migrate.xo:1372`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1372)

### create {#create}

```xo
pub fn create(dir: Fs, name: Str, clock: Clock, sequential: Bool = false, template: Str = SQL_TEMPLATE) -> Str ! MigrateErr uses (fs, clock)
```

goose's Create and CreateWithTemplate: writes a new migration file
`VERSION_snake_name.sql` in dir and answers its name. VERSION is the
time from `clock` in UTC (`20060102150405`), or with `sequential` the
next sequential version, five digits (`00001`; SetSequential and
`goose create -s`). template's `{{.Version}}` and `{{.CamelName}}` are
replaced by the version and `name` in camel case. A file of that name
already there is `File(FsErr.Exists)`.

[Source: `std/migrate.xo:1384`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1384)

### fix {#fix}

```xo
pub fn fix(dir: Fs) -> List[(Str, Str)] ! MigrateErr uses fs
```

goose's Fix: renames each timestamped file in dir, oldest first, to the
next sequential version (`20261117000104_users.sql` after `00002_x.sql`
is `00003_users.sql`), and answers each (old, new) name in order
(goose logs them as `RENAMED old => new`). No migration file is
`NoMigrations`.

[Source: `std/migrate.xo:1408`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1408)
