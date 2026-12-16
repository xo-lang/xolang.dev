---
title: "std/migrate"
linkTitle: "migrate"
description: "Schema migrations: numbered `.sql` files, usually embedded with std/embed, applied in version order, each in its own transaction, recorded in a version table, under a database lock so two processes never migrate at once."
toc: true
module: "std/migrate"
source: "https://github.com/xo-lang/xo/blob/main/std/migrate.xo"
generated: "scripts/sync-content.py from `xo doc std/migrate`; edit the doc comments in the Xo repo, not this file"
---
61 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`SQL_TEMPLATE`](#SQL_TEMPLATE)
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
- fn [`version_of`](#version_of)
- fn [`parse`](#parse)
- fn [`collect`](#collect)
- fn [`isolate_ddl`](#isolate_ddl)
- fn [`up_versions`](#up_versions)
- fn [`up`](#up)
- fn [`up_list`](#up_list)
- fn [`up_results`](#up_results)
- fn [`up_results_list`](#up_results_list)
- fn [`up_unversioned`](#up_unversioned)
- fn [`up_unversioned_list`](#up_unversioned_list)
- fn [`up_code`](#up_code)
- fn [`up_code_by_one`](#up_code_by_one)
- fn [`up_by_one`](#up_by_one)
- fn [`up_by_one_list`](#up_by_one_list)
- fn [`apply_version`](#apply_version)
- fn [`apply_version_list`](#apply_version_list)
- fn [`db_version`](#db_version)
- fn [`has_pending`](#has_pending)
- fn [`has_pending_list`](#has_pending_list)
- fn [`status`](#status)
- fn [`status_list`](#status_list)
- fn [`create`](#create)
- fn [`fix`](#fix)

## Constants

### SQL_TEMPLATE {#SQL_TEMPLATE}

```xo
pub const SQL_TEMPLATE: Str = "-- +goose Up\nSELECT 'up SQL query';\n\n-- +goose Down\nSELECT 'down SQL query';\n"
```

goose's sqlMigrationTemplate: the text `create` writes by default.

[Source: `std/migrate.xo:1255`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L1255)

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

## Functions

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

### up_versions {#up_versions}

```xo
pub fn up_versions(versions: List[Int], applied: List[Int], to: Int = Int.max, allow_missing: Bool = false) -> List[Int] ! MigrateErr
```

The versions `up` applies, in order, given the migrations' `versions`
and the `applied` ones: goose's UpVersions. Each unapplied version at
or below `to` is applied; one below the newest applied version is
missing (out of order), MigrateErr.Missing unless `allow_missing`.

[Source: `std/migrate.xo:925`](https://github.com/xo-lang/xo/blob/main/std/migrate.xo#L925)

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
