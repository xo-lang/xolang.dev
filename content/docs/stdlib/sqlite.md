---
title: "std/sqlite"
linkTitle: "sqlite"
description: "A SQLite driver for std/sql's open_driver, over the SQLite library (public domain) linked into the program through `use c`: native backends only (XO1201 on the Go backend, unsupported on wasm)."
toc: true
module: "std/sqlite"
source: "https://github.com/xo-lang/xo/blob/main/std/sqlite.xo"
generated: "scripts/sync-content.py from `xo doc std/sqlite`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Config`](#Config)
- type [`Backup`](#Backup)
  - method [`Backup.step`](#Backup.step)
  - method [`Backup.remaining`](#Backup.remaining)
  - method [`Backup.page_count`](#Backup.page_count)
  - method [`Backup.finish`](#Backup.finish)
- fn [`driver`](#driver)
- fn [`config`](#config)
- fn [`version`](#version)
- fn [`backup`](#backup)
- fn [`serialize`](#serialize)
- fn [`from_image`](#from_image)

## Types

### Config {#Config}

```xo
struct Config {
  path: Str
  uri: Bool
  keys: List[Str]
  busy_ms: Int
  pragmas: List[Str]
  begin: Str
}
```

A parsed DSN (see the module comment).

[Source: `std/sqlite.xo:56`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L56)

### Backup {#Backup}

```xo
struct Backup {}
```

An online backup: copies a database of a source into a destination
page by page while the source stays usable; finish closes its two
connections.

[Source: `std/sqlite.xo:78`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L78)

#### Backup.step {#Backup.step}

```xo
fn (b: Backup) step(pages: Int) -> Bool ! sql.SqlErr uses fs
```

Copies up to pages pages (-1: all that are left); true when the backup
is done. A busy or locked source copies nothing this step and is no
error.

[Source: `std/sqlite.xo:88`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L88)

#### Backup.remaining {#Backup.remaining}

```xo
fn (b: Backup) remaining() -> Int uses fs
```

The pages left to copy, as of the last step (0 after finish).

[Source: `std/sqlite.xo:91`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L91)

#### Backup.page_count {#Backup.page_count}

```xo
fn (b: Backup) page_count() -> Int uses fs
```

The source's pages, as of the last step (0 after finish).

[Source: `std/sqlite.xo:94`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L94)

#### Backup.finish {#Backup.finish}

```xo
fn (b: Backup) finish() -> () ! sql.SqlErr uses fs
```

Ends the backup and closes its connections; an error the backup met.
A second finish does nothing; step after finish is Driver.

[Source: `std/sqlite.xo:98`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L98)

## Functions

### driver {#driver}

```xo
fn driver(fs: Fs) -> sql.Driver[fs]
```

The driver, opening database files through fs; its Db's operations
perform fs.

[Source: `std/sqlite.xo:67`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L67)

### config {#config}

```xo
fn config(dsn: Str) -> Config ! sql.SqlErr
```

The DSN's parts; Param for an unknown `_` key or a bad value.

[Source: `std/sqlite.xo:70`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L70)

### version {#version}

```xo
fn version() -> Str uses fs
```

The SQLite library's version, e.g. "3.54.1".

[Source: `std/sqlite.xo:73`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L73)

### backup {#backup}

```xo
fn backup(fs: Fs, dest_dsn: Str, src_dsn: Str, name: Str = "main") -> Backup ! sql.SqlErr uses fs
```

A backup of database name ("main") of the database at src_dsn into the
one at dest_dsn (replaced), both opened through fs as the driver opens
them.

[Source: `std/sqlite.xo:83`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L83)

### serialize {#serialize}

```xo
fn serialize(fs: Fs, dsn: Str, name: Str = "main") -> Bytes ! sql.SqlErr uses fs
```

The image of database name ("main") of the database at dsn: the bytes
of its file, a consistent snapshot.

[Source: `std/sqlite.xo:102`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L102)

### from_image {#from_image}

```xo
fn from_image(fs: Fs, image: Bytes) -> sql.Driver[fs] ! sql.SqlErr uses fs
```

A driver whose every connection sees one in-memory database loaded
from image; the DSN it is opened with gives only driver keys.

[Source: `std/sqlite.xo:106`](https://github.com/xo-lang/xo/blob/main/std/sqlite.xo#L106)
