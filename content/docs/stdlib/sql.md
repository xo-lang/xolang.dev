---
title: "std/sql"
linkTitle: "sql"
description: "SQL databases through drivers: the in-memory one, Postgres and those written in Xo, with parameters, rows and transactions (Go's database/sql)."
toc: true
module: "std/sql"
source: "https://github.com/xo-lang/xo/blob/main/std/sql.xo"
generated: "scripts/sync-content.py from `xo doc std/sql`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`SqlValue`](#SqlValue)
- type [`Numeric`](#Numeric)
  - method [`Numeric.display`](#Numeric.display)
  - method [`Numeric.to_rat`](#Numeric.to_rat)
  - method [`Numeric.to_float`](#Numeric.to_float)
  - method [`Numeric.to_int`](#Numeric.to_int)
- type [`Edge`](#Edge)
- type [`Range`](#Range)
- type [`Bound`](#Bound)
- type [`Interval`](#Interval)
  - method [`Interval.duration`](#Interval.duration)
- type [`Isolation`](#Isolation)
- type [`SqlErr`](#SqlErr)
  - method [`SqlErr.display`](#SqlErr.display)
- type [`ExecResult`](#ExecResult)
- type [`Db`](#Db)
  - method [`Db.query`](#Db.query)
  - method [`Db.rows`](#Db.rows)
  - method [`Db.each`](#Db.each)
  - method [`Db.copy_from`](#Db.copy_from)
  - method [`Db.copy_to`](#Db.copy_to)
  - method [`Db.query_one`](#Db.query_one)
  - method [`Db.exec`](#Db.exec)
  - method [`Db.query_as`](#Db.query_as)
  - method [`Db.query_one_as`](#Db.query_one_as)
  - method [`Db.begin`](#Db.begin)
  - method [`Db.prepare`](#Db.prepare)
  - method [`Db.query_all`](#Db.query_all)
  - method [`Db.batch`](#Db.batch)
  - method [`Db.pipeline`](#Db.pipeline)
  - method [`Db.ping`](#Db.ping)
  - method [`Db.close`](#Db.close)
  - method [`Db.stats`](#Db.stats)
  - method [`Db.conn`](#Db.conn)
- type [`Tx`](#Tx)
  - method [`Tx.query`](#Tx.query)
  - method [`Tx.rows`](#Tx.rows)
  - method [`Tx.each`](#Tx.each)
  - method [`Tx.copy_from`](#Tx.copy_from)
  - method [`Tx.copy_to`](#Tx.copy_to)
  - method [`Tx.query_one`](#Tx.query_one)
  - method [`Tx.exec`](#Tx.exec)
  - method [`Tx.query_as`](#Tx.query_as)
  - method [`Tx.query_one_as`](#Tx.query_one_as)
  - method [`Tx.prepare`](#Tx.prepare)
  - method [`Tx.query_all`](#Tx.query_all)
  - method [`Tx.batch`](#Tx.batch)
  - method [`Tx.begin`](#Tx.begin)
  - method [`Tx.commit`](#Tx.commit)
  - method [`Tx.rollback`](#Tx.rollback)
  - method [`Tx.lo_create`](#Tx.lo_create)
  - method [`Tx.lo_open`](#Tx.lo_open)
  - method [`Tx.lo_unlink`](#Tx.lo_unlink)
  - method [`Tx.lo_write`](#Tx.lo_write)
  - method [`Tx.lo_read`](#Tx.lo_read)
  - method [`Tx.lo_seek`](#Tx.lo_seek)
  - method [`Tx.lo_tell`](#Tx.lo_tell)
  - method [`Tx.lo_truncate`](#Tx.lo_truncate)
  - method [`Tx.lo_close`](#Tx.lo_close)
- type [`Row`](#Row)
  - method [`Row.columns`](#Row.columns)
  - method [`Row.values`](#Row.values)
  - method [`Row.column_types`](#Row.column_types)
  - method [`Row.decode`](#Row.decode)
  - method [`Row.value`](#Row.value)
  - method [`Row.is_null`](#Row.is_null)
  - method [`Row.int`](#Row.int)
  - method [`Row.str`](#Row.str)
  - method [`Row.float`](#Row.float)
  - method [`Row.bool`](#Row.bool)
  - method [`Row.time`](#Row.time)
  - method [`Row.int_opt`](#Row.int_opt)
  - method [`Row.str_opt`](#Row.str_opt)
  - method [`Row.float_opt`](#Row.float_opt)
  - method [`Row.bool_opt`](#Row.bool_opt)
  - method [`Row.time_opt`](#Row.time_opt)
  - method [`Row.bytes`](#Row.bytes)
  - method [`Row.bytes_opt`](#Row.bytes_opt)
  - method [`Row.uuid`](#Row.uuid)
  - method [`Row.uuid_opt`](#Row.uuid_opt)
  - method [`Row.date`](#Row.date)
  - method [`Row.date_opt`](#Row.date_opt)
  - method [`Row.time_of_day`](#Row.time_of_day)
  - method [`Row.time_of_day_opt`](#Row.time_of_day_opt)
  - method [`Row.interval`](#Row.interval)
  - method [`Row.interval_opt`](#Row.interval_opt)
  - method [`Row.prefix`](#Row.prefix)
  - method [`Row.prefix_opt`](#Row.prefix_opt)
  - method [`Row.date_bound`](#Row.date_bound)
  - method [`Row.date_bound_opt`](#Row.date_bound_opt)
  - method [`Row.time_bound`](#Row.time_bound)
  - method [`Row.time_bound_opt`](#Row.time_bound_opt)
  - method [`Row.civil`](#Row.civil)
  - method [`Row.civil_opt`](#Row.civil_opt)
  - method [`Row.civil_bound`](#Row.civil_bound)
  - method [`Row.civil_bound_opt`](#Row.civil_bound_opt)
  - method [`Row.mac`](#Row.mac)
  - method [`Row.mac_opt`](#Row.mac_opt)
  - method [`Row.hstore`](#Row.hstore)
  - method [`Row.hstore_opt`](#Row.hstore_opt)
  - method [`Row.range_int`](#Row.range_int)
  - method [`Row.range_int_opt`](#Row.range_int_opt)
  - method [`Row.range_date`](#Row.range_date)
  - method [`Row.range_date_opt`](#Row.range_date_opt)
  - method [`Row.range_time`](#Row.range_time)
  - method [`Row.range_time_opt`](#Row.range_time_opt)
  - method [`Row.multirange_int`](#Row.multirange_int)
  - method [`Row.multirange_int_opt`](#Row.multirange_int_opt)
  - method [`Row.multirange_date`](#Row.multirange_date)
  - method [`Row.multirange_date_opt`](#Row.multirange_date_opt)
  - method [`Row.multirange_time`](#Row.multirange_time)
  - method [`Row.multirange_time_opt`](#Row.multirange_time_opt)
  - method [`Row.fields`](#Row.fields)
  - method [`Row.fields_opt`](#Row.fields_opt)
  - method [`Row.numeric`](#Row.numeric)
  - method [`Row.numeric_opt`](#Row.numeric_opt)
  - method [`Row.range_num`](#Row.range_num)
  - method [`Row.range_num_opt`](#Row.range_num_opt)
  - method [`Row.multirange_num`](#Row.multirange_num)
  - method [`Row.multirange_num_opt`](#Row.multirange_num_opt)
  - method [`Row.json`](#Row.json)
  - method [`Row.ints`](#Row.ints)
  - method [`Row.strs`](#Row.strs)
  - method [`Row.items`](#Row.items)
  - method [`Row.elements`](#Row.elements)
  - method [`Row.elements_opt`](#Row.elements_opt)
- type [`Rows`](#Rows)
  - method [`Rows.columns`](#Rows.columns)
  - method [`Rows.column_types`](#Rows.column_types)
  - method [`Rows.next`](#Rows.next)
  - method [`Rows.next_as`](#Rows.next_as)
  - method [`Rows.close`](#Rows.close)
- type [`Stmt`](#Stmt)
  - method [`Stmt.query`](#Stmt.query)
  - method [`Stmt.query_one`](#Stmt.query_one)
  - method [`Stmt.exec`](#Stmt.exec)
  - method [`Stmt.rows`](#Stmt.rows)
  - method [`Stmt.query_as`](#Stmt.query_as)
  - method [`Stmt.query_one_as`](#Stmt.query_one_as)
  - method [`Stmt.text`](#Stmt.text)
  - method [`Stmt.close`](#Stmt.close)
- type [`ResultSet`](#ResultSet)
  - method [`ResultSet.columns`](#ResultSet.columns)
  - method [`ResultSet.column_types`](#ResultSet.column_types)
  - method [`ResultSet.rows`](#ResultSet.rows)
  - method [`ResultSet.rows_affected`](#ResultSet.rows_affected)
- type [`BatchQuery`](#BatchQuery)
- type [`Conn`](#Conn)
  - method [`Conn.query`](#Conn.query)
  - method [`Conn.rows`](#Conn.rows)
  - method [`Conn.each`](#Conn.each)
  - method [`Conn.copy_from`](#Conn.copy_from)
  - method [`Conn.copy_to`](#Conn.copy_to)
  - method [`Conn.query_one`](#Conn.query_one)
  - method [`Conn.exec`](#Conn.exec)
  - method [`Conn.query_as`](#Conn.query_as)
  - method [`Conn.query_one_as`](#Conn.query_one_as)
  - method [`Conn.begin`](#Conn.begin)
  - method [`Conn.prepare`](#Conn.prepare)
  - method [`Conn.query_all`](#Conn.query_all)
  - method [`Conn.batch`](#Conn.batch)
  - method [`Conn.pipeline`](#Conn.pipeline)
  - method [`Conn.ping`](#Conn.ping)
  - method [`Conn.listen`](#Conn.listen)
  - method [`Conn.unlisten`](#Conn.unlisten)
  - method [`Conn.wait_notification`](#Conn.wait_notification)
  - method [`Conn.close`](#Conn.close)
- type [`Notification`](#Notification)
- type [`Notice`](#Notice)
- type [`PoolStats`](#PoolStats)
- type [`TraceOp`](#TraceOp)
- type [`TraceRecord`](#TraceRecord)
- type [`LoMode`](#LoMode)
- type [`LargeObject`](#LargeObject)
- type [`Driver`](#Driver)
- type [`DriverConn`](#DriverConn)
- type [`DriverRows`](#DriverRows)
- type [`DriverResult`](#DriverResult)
- type [`DriverStmt`](#DriverStmt)
- type [`ColumnType`](#ColumnType)
- type [`DriverCursor`](#DriverCursor)
- fn [`null`](#null)
- fn [`int`](#int)
- fn [`str`](#str)
- fn [`float`](#float)
- fn [`bool`](#bool)
- fn [`time`](#time)
- fn [`bytes`](#bytes)
- fn [`json`](#json)
- fn [`array`](#array)
- fn [`uuid`](#uuid)
- fn [`date`](#date)
- fn [`time_of_day`](#time_of_day)
- fn [`interval`](#interval)
- fn [`prefix`](#prefix)
- fn [`mac`](#mac)
- fn [`hstore`](#hstore)
- fn [`date_bound`](#date_bound)
- fn [`time_bound`](#time_bound)
- fn [`range_int`](#range_int)
- fn [`range_date`](#range_date)
- fn [`range_time`](#range_time)
- fn [`multirange_int`](#multirange_int)
- fn [`multirange_date`](#multirange_date)
- fn [`multirange_time`](#multirange_time)
- fn [`composite`](#composite)
- fn [`numeric`](#numeric)
- fn [`range_num`](#range_num)
- fn [`multirange_num`](#multirange_num)
- fn [`parse_numeric`](#parse_numeric)
- fn [`numeric_json`](#numeric_json)
- fn [`numeric_of_json`](#numeric_of_json)
- fn [`parse_composite`](#parse_composite)
- fn [`quote_ident`](#quote_ident)
- fn [`named`](#named)
- fn [`named_args`](#named_args)
- fn [`open`](#open)
- fn [`memory`](#memory)
- fn [`open_driver`](#open_driver)

## Types

### SqlValue {#SqlValue}

```xo
enum SqlValue {
  Null
  Integer(n: Int)
  Text(s: Str)
  Real(f: Float)
  Flag(b: Bool)
  At(t: Time)
  Blob(b: Bytes)
  JsonText(s: Str)
  Array(items: List[SqlValue])
}
```

A query parameter. `$1` is `args[0]`.

[Source: `std/sql.xo:25`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L25)

### Numeric {#Numeric}

```xo
enum Numeric {
  Finite(coef: big.BigInt, exp: Int)
  NaN
  Infinity
  NegInfinity
} derive Eq, Json(via: json.Number, to: numeric_json, from: numeric_of_json)
```

A Postgres numeric (pgx's pgtype.Numeric, decision 0681): the value
coef * 10^exp, NaN, or an infinity. Read from text as pgx reads it:
`1.50` is coefficient 150 and exponent -2 (the scale survives), and
an integer's trailing zeros go into the exponent (`100` is 1, 2).
Equality is structural, so `1.50` and `1.5` differ; compare values
with to_rat. Its JSON form is a bare number of any length, its text
(pgx's MarshalJSON; json.Number, decision 0673). NaN and the
infinities encode as null (pgx writes the strings "NaN" and
"Infinity"; Xo's encode cannot fail and a string is not a json.Number),
so a `Numeric?` field reads them back as None; a JSON string is a
decode error.

[Source: `std/sql.xo:104`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L104)

#### Numeric.display {#Numeric.display}

```xo
fn (n: Numeric) display() -> Str
```

Postgres's text (pgx's encodeText): `1.50`, `-0.003`, `100`, `NaN`,
`Infinity`, `-Infinity`.

[Source: `std/sql.xo:120`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L120)

#### Numeric.to_rat {#Numeric.to_rat}

```xo
fn (n: Numeric) to_rat() -> big.BigRat?
```

The exact value; None for NaN and the infinities.

[Source: `std/sql.xo:122`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L122)

#### Numeric.to_float {#Numeric.to_float}

```xo
fn (n: Numeric) to_float() -> Float
```

The nearest Float (pgx's Float64Value): NaN and the infinities as
Float's.

[Source: `std/sql.xo:125`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L125)

#### Numeric.to_int {#Numeric.to_int}

```xo
fn (n: Numeric) to_int() -> Int?
```

The value when it is an integer in Int's range (pgx's Int64Value).

[Source: `std/sql.xo:127`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L127)

### Edge {#Edge}

```xo
enum Edge[T] {
  Inclusive(v: T)
  Exclusive(v: T)
  Unbounded
}
```

One end of a range (pgx's BoundType with its value).

[Source: `std/sql.xo:134`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L134)

### Range {#Range}

```xo
enum Range[T] {
  Empty
  Span(lower: Edge[T], upper: Edge[T])
}
```

A Postgres range (pgx's Range[T], decision 0679): empty, or a lower
and an upper edge as the server sent them (an int4range or daterange
comes back in its `[)` form).

[Source: `std/sql.xo:143`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L143)

### Bound {#Bound}

```xo
enum Bound[T] {
  Finite(v: T)
  Infinity
  NegInfinity
}
```

A date or time that may be infinite (Postgres's `infinity` and
`-infinity`; pgx's InfinityModifier, decision 0679).

[Source: `std/sql.xo:150`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L150)

### Interval {#Interval}

```xo
struct Interval {
  months: Int
  days: Int
  micros: Int
} derive Eq
```

A Postgres interval (pgx's pgtype.Interval, decision 0679): months,
days and microseconds apart, as Postgres keeps them (a month is not a
fixed number of days, nor a day of hours across a DST change).

[Source: `std/sql.xo:159`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L159)

#### Interval.duration {#Interval.duration}

```xo
fn (i: Interval) duration() -> Duration?
```

The interval as a Duration when it has no months and no days.

[Source: `std/sql.xo:165`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L165)

### Isolation {#Isolation}

```xo
enum Isolation {
  Default
  ReadUncommitted
  ReadCommitted
  RepeatableRead
  Serializable
}
```

A transaction's isolation level (Go's sql.IsolationLevel, the four of
standard SQL); Default is the server's own.

[Source: `std/sql.xo:192`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L192)

### SqlErr {#SqlErr}

```xo
enum SqlErr {
  Syntax(msg: Str)
  Constraint(msg: Str, code: Str, name: Str)
  Param(msg: Str)
  NoTable(name: Str)
  NoRows
  NoColumn(name: Str)
  Mismatch(column: Str, msg: Str)
  Conn(msg: Str)
  Driver(msg: Str)
  Server(code: Str, msg: Str)
  TxDone
  Closed
  Canceled
}
```

[Source: `std/sql.xo:200`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L200)

#### SqlErr.display {#SqlErr.display}

```xo
fn (e: SqlErr) display() -> Str
```

Plain text (decision 0358): `syntax error: MSG`, MSG for a Constraint,
Param or Driver, `no such table: NAME`, `no rows in result set`,
`no such column: NAME`, `column COL: MSG`, `connection: MSG`,
`MSG (SQLSTATE CODE)`, `transaction already committed or rolled back`,
`database is closed`, `canceled`.

[Source: `std/sql.xo:231`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L231)

### ExecResult {#ExecResult}

```xo
struct ExecResult {
  rows_affected: Int
  last_insert_id: Int
}
```

[Source: `std/sql.xo:233`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L233)

### Db {#Db}

```xo
struct Db[fx: Effects] {}
```

[Source: `std/sql.xo:239`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L239)

#### Db.query {#Db.query}

```xo
fn (d: Db) query(q: Str, args: List[SqlValue] = []) -> List[Row] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:395`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L395)

#### Db.rows {#Db.rows}

```xo
fn (d: Db) rows(q: Str, args: List[SqlValue] = []) -> Rows ! SqlErr uses net.dial
```

`query` as a cursor: the rows are read from the connection as `next`
asks (the Postgres driver; the in memory database and the Go backend
read the result whole), so a result larger than memory can be walked.
The connection stays taken until `next` returns None or an error, or
`close`; use `each` or `defer rows.close()`.

[Source: `std/sql.xo:401`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L401)

#### Db.each {#Db.each}

```xo
fn (d: Db) each(q: Str, args: List[SqlValue], f: fn(Row) -> () ! SqlErr uses sync) -> () ! SqlErr uses net.dial
```

`rows`, calling f on each row and closing in every path; an error from
f ends the walk and is returned.

[Source: `std/sql.xo:404`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L404)

#### Db.copy_from {#Db.copy_from}

```xo
fn (d: Db) copy_from(table: Str, columns: List[Str], rows: fn() -> List[SqlValue]? ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

Loads rows with COPY FROM STDIN in the text format (decision 0479, pgx's
CopyFrom): `rows` is called until it returns None, each row a list of
values in the order of `columns`; the result is the number of rows
copied. An error from `rows` cancels the COPY (the server rolls it
back) and is returned. `table` and `columns` are identifiers, quoted by
the driver (`quote_ident`); values are never interpolated. The in
memory database inserts the rows one by one; a driver without COPY
returns Driver.

[Source: `std/sql.xo:413`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L413)

#### Db.copy_to {#Db.copy_to}

```xo
fn (d: Db) copy_to(q: Str, out: fn(Bytes) -> () ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

Runs a `COPY ... TO STDOUT` statement (pgconn's CopyTo) and gives the
data to out as the server sends it, in the COPY's format (text by
default: tab separated, \\N for NULL, a newline per row). The result
is the rows copied. An error from out stops the copy and is returned;
the connection is closed then, as pgconn does, since the server is
still sending. A driver without COPY TO, and the in memory database,
returns Driver.

[Source: `std/sql.xo:421`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L421)

#### Db.query_one {#Db.query_one}

```xo
fn (d: Db) query_one(q: Str, args: List[SqlValue] = []) -> Row ! SqlErr uses net.dial
```

[Source: `std/sql.xo:422`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L422)

#### Db.exec {#Db.exec}

```xo
fn (d: Db) exec(q: Str, args: List[SqlValue] = []) -> ExecResult ! SqlErr uses net.dial
```

[Source: `std/sql.xo:423`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L423)

#### Db.query_as {#Db.query_as}

```xo
fn (d: Db) query_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> List[T] ! SqlErr uses net.dial
```

`query` with every row decoded into `T` (`derive SqlRow`, std.md 10.4).

[Source: `std/sql.xo:425`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L425)

#### Db.query_one_as {#Db.query_one_as}

```xo
fn (d: Db) query_one_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> T ! SqlErr uses net.dial
```

`query_one` with the row decoded into `T`.

[Source: `std/sql.xo:427`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L427)

#### Db.begin {#Db.begin}

```xo
fn (d: Db) begin(isolation: Isolation = Isolation.Default, read_only: Bool = false, deferrable: Bool = false) -> Tx ! SqlErr uses net.dial
```

A transaction (Go's DB.BeginTx): isolation and read_only are Go's
sql.TxOptions. A driver's connection gets `SET TRANSACTION ...` with
them right after BEGIN (nothing for the defaults); the in memory
database is serializable whatever the level, and refuses a write in a
read only transaction with Server("25006", ...), as Postgres does.
`deferrable` adds DEFERRABLE (pgx's TxOptions.DeferrableMode; Postgres
uses it for a serializable read only transaction, MySQL's server
refuses it; the in memory database ignores it).

[Source: `std/sql.xo:436`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L436)

#### Db.prepare {#Db.prepare}

```xo
fn (d: Db) prepare(q: Str) -> Stmt ! SqlErr uses net.dial
```

Prepares q (Go's DB.Prepare): on one pool connection now, so a syntax
error is the call's, and on each other connection the statement first
runs on. A driver whose `DriverConn.prepare` returns None, and the in
memory database, run the text each time.

[Source: `std/sql.xo:441`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L441)

#### Db.query_all {#Db.query_all}

```xo
fn (d: Db) query_all(q: Str, args: List[SqlValue] = []) -> List[ResultSet] ! SqlErr uses net.dial
```

Every result set of q (decision 0648 item 7): a `;` separated script
(MySQL's multiStatements=true, Postgres's simple query, the in memory
database's statements) gives one set per statement that returns rows;
statements without rows run and give none. The first error is the
call's.

[Source: `std/sql.xo:447`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L447)

#### Db.batch {#Db.batch}

```xo
fn (d: Db) batch(queries: List[BatchQuery]) -> List[ResultSet] ! SqlErr uses net.dial
```

Sends the queries at once and reads their results in order (pgx's
SendBatch, decision 0648 item 15): Postgres gets them in one round trip
(a pipeline with one Sync), other drivers one by one on one connection.
One ResultSet per query, in order: its rows (none for a statement
without) and `rows_affected`. Each query is one statement. The batch is
atomic: it runs as one transaction (Postgres's implicit transaction,
BEGIN and COMMIT on a driver that runs the queries one by one, a copy
of the tables on the in memory database), so an error rolls back the queries before it, and the
first error is the call's. An empty batch sends nothing.

[Source: `std/sql.xo:457`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L457)

#### Db.pipeline {#Db.pipeline}

```xo
fn (d: Db) pipeline(batches: List[List[BatchQuery]]) -> List[Result[List[ResultSet], SqlErr]] ! SqlErr uses net.dial
```

Several batches at once on one connection (pgconn's Pipeline, a Sync
after each batch): each is atomic as `batch`, and a failed one does not
stop the ones after it. The result per batch is its sets or its first
error; the call's own error is a connection failure or Canceled.

[Source: `std/sql.xo:462`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L462)

#### Db.ping {#Db.ping}

```xo
fn (d: Db) ping() -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:463`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L463)

#### Db.close {#Db.close}

```xo
fn (d: Db) close() -> () ! SqlErr
```

[Source: `std/sql.xo:464`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L464)

#### Db.stats {#Db.stats}

```xo
fn (d: Db) stats() -> PoolStats
```

The pool's counts now (Go's DB.Stats, pgxpool's Pool.Stat).

[Source: `std/sql.xo:466`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L466)

#### Db.conn {#Db.conn}

```xo
fn (d: Db) conn() -> Conn ! SqlErr uses net.dial
```

Takes one connection from the pool and holds it (Go's DB.Conn, pgxpool's
Acquire); waiting for a permit is a cancellation point.

[Source: `std/sql.xo:469`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L469)

### Tx {#Tx}

```xo
struct Tx[fx: Effects] {}
```

[Source: `std/sql.xo:240`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L240)

#### Tx.query {#Tx.query}

```xo
fn (t: Tx) query(q: Str, args: List[SqlValue] = []) -> List[Row] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:515`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L515)

#### Tx.rows {#Tx.rows}

```xo
fn (t: Tx) rows(q: Str, args: List[SqlValue] = []) -> Rows ! SqlErr uses net.dial
```

`Db.rows` inside the transaction: the transaction's connection is
busy until the cursor ends or is closed.

[Source: `std/sql.xo:518`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L518)

#### Tx.each {#Tx.each}

```xo
fn (t: Tx) each(q: Str, args: List[SqlValue], f: fn(Row) -> () ! SqlErr uses sync) -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:519`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L519)

#### Tx.copy_from {#Tx.copy_from}

```xo
fn (t: Tx) copy_from(table: Str, columns: List[Str], rows: fn() -> List[SqlValue]? ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

[Source: `std/sql.xo:520`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L520)

#### Tx.copy_to {#Tx.copy_to}

```xo
fn (t: Tx) copy_to(q: Str, out: fn(Bytes) -> () ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

[Source: `std/sql.xo:521`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L521)

#### Tx.query_one {#Tx.query_one}

```xo
fn (t: Tx) query_one(q: Str, args: List[SqlValue] = []) -> Row ! SqlErr uses net.dial
```

[Source: `std/sql.xo:522`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L522)

#### Tx.exec {#Tx.exec}

```xo
fn (t: Tx) exec(q: Str, args: List[SqlValue] = []) -> ExecResult ! SqlErr uses net.dial
```

[Source: `std/sql.xo:523`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L523)

#### Tx.query_as {#Tx.query_as}

```xo
fn (t: Tx) query_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> List[T] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:524`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L524)

#### Tx.query_one_as {#Tx.query_one_as}

```xo
fn (t: Tx) query_one_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> T ! SqlErr uses net.dial
```

[Source: `std/sql.xo:525`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L525)

#### Tx.prepare {#Tx.prepare}

```xo
fn (t: Tx) prepare(q: Str) -> Stmt ! SqlErr uses net.dial
```

Prepares q on the transaction's connection (Go's Tx.Prepare); the
statement is closed when the transaction ends, and later runs return
TxDone.

[Source: `std/sql.xo:529`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L529)

#### Tx.query_all {#Tx.query_all}

```xo
fn (t: Tx) query_all(q: Str, args: List[SqlValue] = []) -> List[ResultSet] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:530`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L530)

#### Tx.batch {#Tx.batch}

```xo
fn (t: Tx) batch(queries: List[BatchQuery]) -> List[ResultSet] ! SqlErr uses net.dial
```

`Db.batch` inside the transaction (pgxpool's Tx.SendBatch): the queries
before a failing one stay in the transaction, which Postgres then
refuses to go on with (SQLSTATE 25P02) until a rollback; on the in
memory database a failed batch changes nothing.

[Source: `std/sql.xo:535`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L535)

#### Tx.begin {#Tx.begin}

```xo
fn (t: Tx) begin() -> Tx ! SqlErr uses net.dial
```

A pseudo nested transaction (pgx's Tx.Begin): `SAVEPOINT sp_N` on the
transaction's connection, N counting the savepoints of the outermost
transaction; its commit is `RELEASE SAVEPOINT sp_N` and its rollback
`ROLLBACK TO SAVEPOINT sp_N`, and the connection stays the outer
transaction's. On the in memory database it works on a copy of the
outer transaction's tables that its commit writes back. Once an outer
transaction ends, the nested one returns TxDone.

[Source: `std/sql.xo:543`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L543)

#### Tx.commit {#Tx.commit}

```xo
fn (t: Tx) commit() -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:544`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L544)

#### Tx.rollback {#Tx.rollback}

```xo
fn (t: Tx) rollback() -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:545`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L545)

#### Tx.lo_create {#Tx.lo_create}

```xo
fn (t: Tx) lo_create(oid: Int = 0) -> Int ! SqlErr uses net.dial
```

Postgres large objects in a transaction (pgx's LargeObjects, decision
0679), through the server's lo_* functions: an object is named by its
oid; an open one by its descriptor, valid until the transaction ends.
lo_create(0) lets the server pick the oid.

[Source: `std/sql.xo:551`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L551)

#### Tx.lo_open {#Tx.lo_open}

```xo
fn (t: Tx) lo_open(oid: Int, mode: LoMode = LoMode.ReadWrite) -> LargeObject ! SqlErr uses net.dial
```

[Source: `std/sql.xo:552`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L552)

#### Tx.lo_unlink {#Tx.lo_unlink}

```xo
fn (t: Tx) lo_unlink(oid: Int) -> () ! SqlErr uses net.dial
```

Driver error `failed to remove large object` when the server reports
no removal.

[Source: `std/sql.xo:555`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L555)

#### Tx.lo_write {#Tx.lo_write}

```xo
fn (t: Tx) lo_write(o: LargeObject, b: Bytes) -> Int ! SqlErr uses net.dial
```

Writes all of b at the object's position in calls of up to 1 GiB
less 1 KiB (pgx's Write); a short write is a Driver error.

[Source: `std/sql.xo:558`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L558)

#### Tx.lo_read {#Tx.lo_read}

```xo
fn (t: Tx) lo_read(o: LargeObject, n: Int) -> Bytes ! SqlErr uses net.dial
```

Up to n bytes from the object's position; fewer at the end of the
object (pgx's Read with io.EOF).

[Source: `std/sql.xo:561`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L561)

#### Tx.lo_seek {#Tx.lo_seek}

```xo
fn (t: Tx) lo_seek(o: LargeObject, offset: Int, whence: Int = 0) -> Int ! SqlErr uses net.dial
```

Moves the position (whence 0 from the start, 1 from the current
position, 2 from the end; lo_lseek64) and returns the new one.

[Source: `std/sql.xo:564`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L564)

#### Tx.lo_tell {#Tx.lo_tell}

```xo
fn (t: Tx) lo_tell(o: LargeObject) -> Int ! SqlErr uses net.dial
```

[Source: `std/sql.xo:565`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L565)

#### Tx.lo_truncate {#Tx.lo_truncate}

```xo
fn (t: Tx) lo_truncate(o: LargeObject, size: Int) -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:566`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L566)

#### Tx.lo_close {#Tx.lo_close}

```xo
fn (t: Tx) lo_close(o: LargeObject) -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:567`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L567)

### Row {#Row}

```xo
struct Row {}
```

[Source: `std/sql.xo:241`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L241)

#### Row.columns {#Row.columns}

```xo
fn (r: Row) columns() -> List[Str]
```

[Source: `std/sql.xo:616`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L616)

#### Row.values {#Row.values}

```xo
fn (r: Row) values() -> List[SqlValue]
```

The row's values in column order (Go's Rows.Scan into a slice of any,
pgx's Rows.Values): the one way to every column when two share a name
(`SELECT a.id, b.id ...`), which `value` and the other accessors read
the first of.

[Source: `std/sql.xo:621`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L621)

#### Row.column_types {#Row.column_types}

```xo
fn (r: Row) column_types() -> List[ColumnType]
```

The result's column types, as Rows.column_types.

[Source: `std/sql.xo:623`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L623)

#### Row.decode {#Row.decode}

```xo
fn (r: Row) decode[T: SqlRow]() -> T ! SqlErr
```

Decodes the row into a struct with `derive SqlRow`: each field from the
column of the same name (std.md 10.4).

[Source: `std/sql.xo:626`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L626)

#### Row.value {#Row.value}

```xo
fn (r: Row) value(name: Str) -> SqlValue ! SqlErr
```

The column's value as the driver read it (pgx's Rows.Values, one
column; NoColumn for an unknown name).

[Source: `std/sql.xo:629`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L629)

#### Row.is_null {#Row.is_null}

```xo
fn (r: Row) is_null(name: Str) -> Bool ! SqlErr
```

[Source: `std/sql.xo:630`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L630)

#### Row.int {#Row.int}

```xo
fn (r: Row) int(name: Str) -> Int ! SqlErr
```

[Source: `std/sql.xo:631`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L631)

#### Row.str {#Row.str}

```xo
fn (r: Row) str(name: Str) -> Str ! SqlErr
```

[Source: `std/sql.xo:632`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L632)

#### Row.float {#Row.float}

```xo
fn (r: Row) float(name: Str) -> Float ! SqlErr
```

[Source: `std/sql.xo:633`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L633)

#### Row.bool {#Row.bool}

```xo
fn (r: Row) bool(name: Str) -> Bool ! SqlErr
```

[Source: `std/sql.xo:634`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L634)

#### Row.time {#Row.time}

```xo
fn (r: Row) time(name: Str) -> Time ! SqlErr
```

[Source: `std/sql.xo:635`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L635)

#### Row.int_opt {#Row.int_opt}

```xo
fn (r: Row) int_opt(name: Str) -> Int? ! SqlErr
```

[Source: `std/sql.xo:636`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L636)

#### Row.str_opt {#Row.str_opt}

```xo
fn (r: Row) str_opt(name: Str) -> Str? ! SqlErr
```

[Source: `std/sql.xo:637`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L637)

#### Row.float_opt {#Row.float_opt}

```xo
fn (r: Row) float_opt(name: Str) -> Float? ! SqlErr
```

[Source: `std/sql.xo:638`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L638)

#### Row.bool_opt {#Row.bool_opt}

```xo
fn (r: Row) bool_opt(name: Str) -> Bool? ! SqlErr
```

[Source: `std/sql.xo:639`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L639)

#### Row.time_opt {#Row.time_opt}

```xo
fn (r: Row) time_opt(name: Str) -> Time? ! SqlErr
```

[Source: `std/sql.xo:640`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L640)

#### Row.bytes {#Row.bytes}

```xo
fn (r: Row) bytes(name: Str) -> Bytes ! SqlErr
```

[Source: `std/sql.xo:641`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L641)

#### Row.bytes_opt {#Row.bytes_opt}

```xo
fn (r: Row) bytes_opt(name: Str) -> Bytes? ! SqlErr
```

[Source: `std/sql.xo:642`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L642)

#### Row.uuid {#Row.uuid}

```xo
fn (r: Row) uuid(name: Str) -> uuid.Uuid ! SqlErr
```

Typed readers of Postgres types sent as text (decision 0679), parsed
as pgx's pgtype parses them: a uuid column; a date (ISO, `BC` years as
year 1 - n, so 1 BC is year 0; infinity and -infinity are Mismatch); a
time (`24:00:00` is hour 24); an interval in the default IntervalStyle
(`1 year 2 mons 3 days 04:05:06.5`); an inet or cidr (an inet with no
mask is the address's full length). Another value is Mismatch.

[Source: `std/sql.xo:649`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L649)

#### Row.uuid_opt {#Row.uuid_opt}

```xo
fn (r: Row) uuid_opt(name: Str) -> uuid.Uuid? ! SqlErr
```

[Source: `std/sql.xo:650`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L650)

#### Row.date {#Row.date}

```xo
fn (r: Row) date(name: Str) -> time.Date ! SqlErr
```

[Source: `std/sql.xo:651`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L651)

#### Row.date_opt {#Row.date_opt}

```xo
fn (r: Row) date_opt(name: Str) -> time.Date? ! SqlErr
```

[Source: `std/sql.xo:652`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L652)

#### Row.time_of_day {#Row.time_of_day}

```xo
fn (r: Row) time_of_day(name: Str) -> time.ClockTime ! SqlErr
```

[Source: `std/sql.xo:653`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L653)

#### Row.time_of_day_opt {#Row.time_of_day_opt}

```xo
fn (r: Row) time_of_day_opt(name: Str) -> time.ClockTime? ! SqlErr
```

[Source: `std/sql.xo:654`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L654)

#### Row.interval {#Row.interval}

```xo
fn (r: Row) interval(name: Str) -> Interval ! SqlErr
```

[Source: `std/sql.xo:655`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L655)

#### Row.interval_opt {#Row.interval_opt}

```xo
fn (r: Row) interval_opt(name: Str) -> Interval? ! SqlErr
```

[Source: `std/sql.xo:656`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L656)

#### Row.prefix {#Row.prefix}

```xo
fn (r: Row) prefix(name: Str) -> netip.Prefix ! SqlErr
```

[Source: `std/sql.xo:657`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L657)

#### Row.prefix_opt {#Row.prefix_opt}

```xo
fn (r: Row) prefix_opt(name: Str) -> netip.Prefix? ! SqlErr
```

[Source: `std/sql.xo:658`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L658)

#### Row.date_bound {#Row.date_bound}

```xo
fn (r: Row) date_bound(name: Str) -> Bound[time.Date] ! SqlErr
```

A date, timestamp or timestamptz column that may be `infinity` or
`-infinity` (decision 0679).

[Source: `std/sql.xo:661`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L661)

#### Row.date_bound_opt {#Row.date_bound_opt}

```xo
fn (r: Row) date_bound_opt(name: Str) -> Bound[time.Date]? ! SqlErr
```

[Source: `std/sql.xo:662`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L662)

#### Row.time_bound {#Row.time_bound}

```xo
fn (r: Row) time_bound(name: Str) -> Bound[Time] ! SqlErr
```

[Source: `std/sql.xo:663`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L663)

#### Row.time_bound_opt {#Row.time_bound_opt}

```xo
fn (r: Row) time_bound_opt(name: Str) -> Bound[Time]? ! SqlErr
```

[Source: `std/sql.xo:664`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L664)

#### Row.civil {#Row.civil}

```xo
fn (r: Row) civil(name: Str) -> time.Civil ! SqlErr
```

A timestamp or timestamptz (or MySQL DATETIME) column as a UTC
wall clock for any year (decision 0614): a Time is its civil in UTC,
and text the driver kept because the year is past Time's range
(`294276-12-31 23:59:59+00`, `0044-03-15 12:00:00 BC`, MySQL's 9999)
is parsed and moved to UTC by its offset; text with no offset is read
as UTC. infinity and -infinity are Mismatch in civil and Bound
variants in civil_bound; MySQL's zero date is Mismatch.

[Source: `std/sql.xo:672`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L672)

#### Row.civil_opt {#Row.civil_opt}

```xo
fn (r: Row) civil_opt(name: Str) -> time.Civil? ! SqlErr
```

[Source: `std/sql.xo:673`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L673)

#### Row.civil_bound {#Row.civil_bound}

```xo
fn (r: Row) civil_bound(name: Str) -> Bound[time.Civil] ! SqlErr
```

[Source: `std/sql.xo:674`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L674)

#### Row.civil_bound_opt {#Row.civil_bound_opt}

```xo
fn (r: Row) civil_bound_opt(name: Str) -> Bound[time.Civil]? ! SqlErr
```

[Source: `std/sql.xo:675`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L675)

#### Row.mac {#Row.mac}

```xo
fn (r: Row) mac(name: Str) -> Bytes ! SqlErr
```

A macaddr (6 bytes) or macaddr8 (8 bytes) column (pgx reads both into
net.HardwareAddr).

[Source: `std/sql.xo:678`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L678)

#### Row.mac_opt {#Row.mac_opt}

```xo
fn (r: Row) mac_opt(name: Str) -> Bytes? ! SqlErr
```

[Source: `std/sql.xo:679`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L679)

#### Row.hstore {#Row.hstore}

```xo
fn (r: Row) hstore(name: Str) -> Map[Str, Str?] ! SqlErr
```

An hstore column (pgx's Hstore): each key and its value, None for a
NULL value, in the server's order.

[Source: `std/sql.xo:682`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L682)

#### Row.hstore_opt {#Row.hstore_opt}

```xo
fn (r: Row) hstore_opt(name: Str) -> Map[Str, Str?]? ! SqlErr
```

[Source: `std/sql.xo:683`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L683)

#### Row.range_int {#Row.range_int}

```xo
fn (r: Row) range_int(name: Str) -> Range[Int] ! SqlErr
```

An int4range or int8range column (pgx's Range[Int8]).

[Source: `std/sql.xo:685`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L685)

#### Row.range_int_opt {#Row.range_int_opt}

```xo
fn (r: Row) range_int_opt(name: Str) -> Range[Int]? ! SqlErr
```

[Source: `std/sql.xo:686`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L686)

#### Row.range_date {#Row.range_date}

```xo
fn (r: Row) range_date(name: Str) -> Range[time.Date] ! SqlErr
```

A daterange column; an infinite bound is a Mismatch (read it with str).

[Source: `std/sql.xo:688`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L688)

#### Row.range_date_opt {#Row.range_date_opt}

```xo
fn (r: Row) range_date_opt(name: Str) -> Range[time.Date]? ! SqlErr
```

[Source: `std/sql.xo:689`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L689)

#### Row.range_time {#Row.range_time}

```xo
fn (r: Row) range_time(name: Str) -> Range[Time] ! SqlErr
```

A tsrange (read as UTC, as a timestamp column is) or tstzrange column;
an infinite bound is a Mismatch.

[Source: `std/sql.xo:692`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L692)

#### Row.range_time_opt {#Row.range_time_opt}

```xo
fn (r: Row) range_time_opt(name: Str) -> Range[Time]? ! SqlErr
```

[Source: `std/sql.xo:693`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L693)

#### Row.multirange_int {#Row.multirange_int}

```xo
fn (r: Row) multirange_int(name: Str) -> List[Range[Int]] ! SqlErr
```

A multirange column (int4multirange, int8multirange, datemultirange,
tsmultirange, tstzmultirange; pgx's Multirange): its ranges in order.

[Source: `std/sql.xo:696`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L696)

#### Row.multirange_int_opt {#Row.multirange_int_opt}

```xo
fn (r: Row) multirange_int_opt(name: Str) -> List[Range[Int]]? ! SqlErr
```

[Source: `std/sql.xo:697`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L697)

#### Row.multirange_date {#Row.multirange_date}

```xo
fn (r: Row) multirange_date(name: Str) -> List[Range[time.Date]] ! SqlErr
```

[Source: `std/sql.xo:698`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L698)

#### Row.multirange_date_opt {#Row.multirange_date_opt}

```xo
fn (r: Row) multirange_date_opt(name: Str) -> List[Range[time.Date]]? ! SqlErr
```

[Source: `std/sql.xo:699`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L699)

#### Row.multirange_time {#Row.multirange_time}

```xo
fn (r: Row) multirange_time(name: Str) -> List[Range[Time]] ! SqlErr
```

[Source: `std/sql.xo:700`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L700)

#### Row.multirange_time_opt {#Row.multirange_time_opt}

```xo
fn (r: Row) multirange_time_opt(name: Str) -> List[Range[Time]]? ! SqlErr
```

[Source: `std/sql.xo:701`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L701)

#### Row.fields {#Row.fields}

```xo
fn (r: Row) fields(name: Str) -> List[Str?] ! SqlErr
```

A composite type or record column (`ROW(1, 'a')`, a table's row
type): its fields' texts in order, None for a NULL field; read each
with its type's parser (Int.parse, sql.parse_composite for a nested
one).

[Source: `std/sql.xo:706`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L706)

#### Row.fields_opt {#Row.fields_opt}

```xo
fn (r: Row) fields_opt(name: Str) -> List[Str?]? ! SqlErr
```

[Source: `std/sql.xo:707`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L707)

#### Row.numeric {#Row.numeric}

```xo
fn (r: Row) numeric(name: Str) -> Numeric ! SqlErr
```

A numeric column (decision 0681); an integer column reads as its
value with exponent 0 (pgx's ScanInt64), a float column is a Mismatch.

[Source: `std/sql.xo:710`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L710)

#### Row.numeric_opt {#Row.numeric_opt}

```xo
fn (r: Row) numeric_opt(name: Str) -> Numeric? ! SqlErr
```

[Source: `std/sql.xo:711`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L711)

#### Row.range_num {#Row.range_num}

```xo
fn (r: Row) range_num(name: Str) -> Range[Numeric] ! SqlErr
```

A numrange or nummultirange column.

[Source: `std/sql.xo:713`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L713)

#### Row.range_num_opt {#Row.range_num_opt}

```xo
fn (r: Row) range_num_opt(name: Str) -> Range[Numeric]? ! SqlErr
```

[Source: `std/sql.xo:714`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L714)

#### Row.multirange_num {#Row.multirange_num}

```xo
fn (r: Row) multirange_num(name: Str) -> List[Range[Numeric]] ! SqlErr
```

[Source: `std/sql.xo:715`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L715)

#### Row.multirange_num_opt {#Row.multirange_num_opt}

```xo
fn (r: Row) multirange_num_opt(name: Str) -> List[Range[Numeric]]? ! SqlErr
```

[Source: `std/sql.xo:716`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L716)

#### Row.json {#Row.json}

```xo
fn (r: Row) json[T: Json](name: Str) -> T ! SqlErr
```

A json or jsonb column (or text) decoded into T; a decode error is
Mismatch(column, msg).

[Source: `std/sql.xo:719`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L719)

#### Row.ints {#Row.ints}

```xo
fn (r: Row) ints(name: Str) -> List[Int] ! SqlErr
```

An array of integers; a NULL element is Mismatch.

[Source: `std/sql.xo:721`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L721)

#### Row.strs {#Row.strs}

```xo
fn (r: Row) strs(name: Str) -> List[Str] ! SqlErr
```

[Source: `std/sql.xo:722`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L722)

#### Row.items {#Row.items}

```xo
fn (r: Row) items(name: Str) -> List[SqlValue] ! SqlErr
```

An array's elements as values.

[Source: `std/sql.xo:724`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L724)

#### Row.elements {#Row.elements}

```xo
fn (r: Row) elements(name: Str) -> List[Row] ! SqlErr
```

A one dimensional array's elements, each a Row of one column named
`name`, so every reader reads them (decision 0679, pgx's array
scans): `row.elements("ids")?.map(fn(e) { e.uuid_opt("ids") })` is a
uuid[] (NULL elements None). An array the driver sent as text (uuid[],
numeric[], date[], ranges' arrays, ...) is split as Postgres writes
it; several dimensions or explicit bounds are Mismatch.

[Source: `std/sql.xo:731`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L731)

#### Row.elements_opt {#Row.elements_opt}

```xo
fn (r: Row) elements_opt(name: Str) -> List[Row]? ! SqlErr
```

[Source: `std/sql.xo:732`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L732)

### Rows {#Rows}

```xo
struct Rows[fx: Effects] {}
```

A result read row by row (decision 0479, Go's *sql.Rows): holds a
connection from `rows` to the last row or `close`.

[Source: `std/sql.xo:244`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L244)

#### Rows.columns {#Rows.columns}

```xo
fn (r: Rows) columns() -> List[Str]
```

[Source: `std/sql.xo:596`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L596)

#### Rows.column_types {#Rows.column_types}

```xo
fn (r: Rows) column_types() -> List[ColumnType]
```

Each column's type (Go's Rows.ColumnTypes, decision 0609):
`ColumnType{name}` per column when the driver does not say.

[Source: `std/sql.xo:599`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L599)

#### Rows.next {#Rows.next}

```xo
fn (r: Rows) next() -> Row? ! SqlErr uses net.dial
```

The next row, None after the last (the connection is then released).

[Source: `std/sql.xo:601`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L601)

#### Rows.next_as {#Rows.next_as}

```xo
fn (r: Rows) next_as[T: SqlRow]() -> T? ! SqlErr uses net.dial
```

`next` decoded into `T` (`derive SqlRow`).

[Source: `std/sql.xo:603`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L603)

#### Rows.close {#Rows.close}

```xo
fn (r: Rows) close() uses net.dial
```

Reads and discards the rest of the result and releases the connection;
idempotent.

[Source: `std/sql.xo:606`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L606)

### Stmt {#Stmt}

```xo
struct Stmt[fx: Effects] {}
```

A prepared statement (decision 0648 item 6, Go's *sql.Stmt): made by
`Db.prepare` or `Tx.prepare`, run any number of times with arguments.
A Db's statement prepares again on each pool connection it runs on.

[Source: `std/sql.xo:248`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L248)

#### Stmt.query {#Stmt.query}

```xo
fn (s: Stmt) query(args: List[SqlValue] = []) -> List[Row] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:581`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L581)

#### Stmt.query_one {#Stmt.query_one}

```xo
fn (s: Stmt) query_one(args: List[SqlValue] = []) -> Row ! SqlErr uses net.dial
```

[Source: `std/sql.xo:582`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L582)

#### Stmt.exec {#Stmt.exec}

```xo
fn (s: Stmt) exec(args: List[SqlValue] = []) -> ExecResult ! SqlErr uses net.dial
```

[Source: `std/sql.xo:583`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L583)

#### Stmt.rows {#Stmt.rows}

```xo
fn (s: Stmt) rows(args: List[SqlValue] = []) -> Rows ! SqlErr uses net.dial
```

`Db.rows` of the statement: the connection is held until the cursor
ends or is closed.

[Source: `std/sql.xo:586`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L586)

#### Stmt.query_as {#Stmt.query_as}

```xo
fn (s: Stmt) query_as[T: SqlRow](args: List[SqlValue] = []) -> List[T] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:587`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L587)

#### Stmt.query_one_as {#Stmt.query_one_as}

```xo
fn (s: Stmt) query_one_as[T: SqlRow](args: List[SqlValue] = []) -> T ! SqlErr uses net.dial
```

[Source: `std/sql.xo:588`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L588)

#### Stmt.text {#Stmt.text}

```xo
fn (s: Stmt) text() -> Str
```

The statement's text.

[Source: `std/sql.xo:590`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L590)

#### Stmt.close {#Stmt.close}

```xo
fn (s: Stmt) close() uses net.dial
```

Closes the statement on every connection (on an idle one now, on one in
use when it comes back to the pool); later runs return Closed.
Idempotent.

[Source: `std/sql.xo:594`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L594)

### ResultSet {#ResultSet}

```xo
struct ResultSet {}
```

One result set of `query_all` (Go's Rows.NextResultSet), or one
query's result in a `batch` or `pipeline`.

[Source: `std/sql.xo:252`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L252)

#### ResultSet.columns {#ResultSet.columns}

```xo
fn (s: ResultSet) columns() -> List[Str]
```

[Source: `std/sql.xo:608`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L608)

#### ResultSet.column_types {#ResultSet.column_types}

```xo
fn (s: ResultSet) column_types() -> List[ColumnType]
```

As Rows.column_types.

[Source: `std/sql.xo:610`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L610)

#### ResultSet.rows {#ResultSet.rows}

```xo
fn (s: ResultSet) rows() -> List[Row]
```

[Source: `std/sql.xo:611`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L611)

#### ResultSet.rows_affected {#ResultSet.rows_affected}

```xo
fn (s: ResultSet) rows_affected() -> Int
```

The statement's count (pgconn's CommandTag.RowsAffected): the rows
written, or read by a SELECT; 0 from `query_all`'s sets.

[Source: `std/sql.xo:614`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L614)

### BatchQuery {#BatchQuery}

```xo
struct BatchQuery {
  query: Str
  args: List[SqlValue] = []
}
```

One query of a batch (pgx's QueuedQuery, decision 0648 item 15): one
statement and its arguments.

[Source: `std/sql.xo:256`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L256)

### Conn {#Conn}

```xo
struct Conn[fx: Effects] {}
```

One connection held from the pool (decision 0648 item 14, Go's *sql.Conn,
pgxpool's *Conn from Acquire): every call runs on the same connection,
so session state (SET, temporary tables, LISTEN) stays from one call to
the next. It holds a `max_open` permit until `close`, which gives the
connection back; use `defer c.close()`. On the in memory database a
Conn runs on the Db. Used by one task at a time, as pgx's Conn.

[Source: `std/sql.xo:267`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L267)

#### Conn.query {#Conn.query}

```xo
fn (c: Conn) query(q: Str, args: List[SqlValue] = []) -> List[Row] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:471`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L471)

#### Conn.rows {#Conn.rows}

```xo
fn (c: Conn) rows(q: Str, args: List[SqlValue] = []) -> Rows ! SqlErr uses net.dial
```

`Db.rows` on the connection: it is busy until the cursor ends or is
closed.

[Source: `std/sql.xo:474`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L474)

#### Conn.each {#Conn.each}

```xo
fn (c: Conn) each(q: Str, args: List[SqlValue], f: fn(Row) -> () ! SqlErr uses sync) -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:475`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L475)

#### Conn.copy_from {#Conn.copy_from}

```xo
fn (c: Conn) copy_from(table: Str, columns: List[Str], rows: fn() -> List[SqlValue]? ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

[Source: `std/sql.xo:476`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L476)

#### Conn.copy_to {#Conn.copy_to}

```xo
fn (c: Conn) copy_to(q: Str, out: fn(Bytes) -> () ! SqlErr uses sync) -> Int ! SqlErr uses net.dial
```

[Source: `std/sql.xo:477`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L477)

#### Conn.query_one {#Conn.query_one}

```xo
fn (c: Conn) query_one(q: Str, args: List[SqlValue] = []) -> Row ! SqlErr uses net.dial
```

[Source: `std/sql.xo:478`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L478)

#### Conn.exec {#Conn.exec}

```xo
fn (c: Conn) exec(q: Str, args: List[SqlValue] = []) -> ExecResult ! SqlErr uses net.dial
```

[Source: `std/sql.xo:479`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L479)

#### Conn.query_as {#Conn.query_as}

```xo
fn (c: Conn) query_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> List[T] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:480`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L480)

#### Conn.query_one_as {#Conn.query_one_as}

```xo
fn (c: Conn) query_one_as[T: SqlRow](q: Str, args: List[SqlValue] = []) -> T ! SqlErr uses net.dial
```

[Source: `std/sql.xo:481`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L481)

#### Conn.begin {#Conn.begin}

```xo
fn (c: Conn) begin(isolation: Isolation = Isolation.Default, read_only: Bool = false, deferrable: Bool = false) -> Tx ! SqlErr uses net.dial
```

A transaction on the connection (Db.begin's options); the connection
stays the Conn's when it ends.

[Source: `std/sql.xo:484`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L484)

#### Conn.prepare {#Conn.prepare}

```xo
fn (c: Conn) prepare(q: Str) -> Stmt ! SqlErr uses net.dial
```

Prepares q on the connection (Go's Conn.PrepareContext); the statement
is closed when the Conn is.

[Source: `std/sql.xo:487`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L487)

#### Conn.query_all {#Conn.query_all}

```xo
fn (c: Conn) query_all(q: Str, args: List[SqlValue] = []) -> List[ResultSet] ! SqlErr uses net.dial
```

[Source: `std/sql.xo:488`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L488)

#### Conn.batch {#Conn.batch}

```xo
fn (c: Conn) batch(queries: List[BatchQuery]) -> List[ResultSet] ! SqlErr uses net.dial
```

`Db.batch` on the connection.

[Source: `std/sql.xo:490`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L490)

#### Conn.pipeline {#Conn.pipeline}

```xo
fn (c: Conn) pipeline(batches: List[List[BatchQuery]]) -> List[Result[List[ResultSet], SqlErr]] ! SqlErr uses net.dial
```

`Db.pipeline` on the connection.

[Source: `std/sql.xo:492`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L492)

#### Conn.ping {#Conn.ping}

```xo
fn (c: Conn) ping() -> () ! SqlErr uses net.dial
```

[Source: `std/sql.xo:493`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L493)

#### Conn.listen {#Conn.listen}

```xo
fn (c: Conn) listen(channel: Str) -> () ! SqlErr uses net.dial
```

`LISTEN channel` with the name quoted (quote_ident): NOTIFYs on it are
kept on the connection for `wait_notification`.

[Source: `std/sql.xo:496`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L496)

#### Conn.unlisten {#Conn.unlisten}

```xo
fn (c: Conn) unlisten(channel: Str) -> () ! SqlErr uses net.dial
```

`UNLISTEN channel`, quoted as `listen`.

[Source: `std/sql.xo:498`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L498)

#### Conn.wait_notification {#Conn.wait_notification}

```xo
fn (c: Conn) wait_notification() -> Notification ! SqlErr uses net.dial
```

The next notification (pgx's Conn.WaitForNotification): one received
during an earlier call first, else a wait for the server. The wait is a
cancellation point that leaves the connection usable; a timeout is the
caller's (`task.with_timeout`). Driver for a driver without
LISTEN/NOTIFY and on the in memory database.

[Source: `std/sql.xo:504`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L504)

#### Conn.close {#Conn.close}

```xo
fn (c: Conn) close() uses net.dial
```

Gives the connection back to the pool (pgxpool's Conn.Release); one
still in a transaction begun on the Conn, or with a cursor's rows
unread, is destroyed rather than pooled (the driver's is_broken), its
Release trace record naming the statement that left it and `not idle`, and
an idle one runs `UNLISTEN *` first when the Conn listened. Later
calls return Closed (Go's ErrConnDone; as a closed Stmt's, not a new
variant that would break an exhaustive match).
Idempotent.

[Source: `std/sql.xo:513`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L513)

### Notification {#Notification}

```xo
struct Notification {
  pid: Int
  channel: Str
  payload: Str
}
```

A NOTIFY on a channel the connection LISTENs to (pgconn.Notification):
the notifying backend's process id, the channel and the payload.

[Source: `std/sql.xo:271`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L271)

### Notice {#Notice}

```xo
struct Notice {
  severity: Str
  code: Str
  message: Str
  detail: Str = ""
  hint: Str = ""
}
```

A message the server sends besides a result (pgconn.Notice: Postgres's
NoticeResponse, a RAISE NOTICE or a WARNING): severity is the
unlocalized one ("NOTICE", "WARNING", ...), code the SQLSTATE.

[Source: `std/sql.xo:280`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L280)

### PoolStats {#PoolStats}

```xo
struct PoolStats {
  max_open: Int
  open: Int
  in_use: Int
  idle: Int
  connecting: Int
  acquire_count: Int
  acquire_time: Duration
  wait_count: Int
  wait_time: Duration
  canceled_acquire_count: Int
  new_conns: Int
  max_idle_closed: Int
  max_lifetime_closed: Int
  max_idle_time_closed: Int
}
```

A pool's counts (decision 0648 item 16; Go's DB.Stats and sql.DBStats,
pgxpool's Pool.Stat). On the in memory database every count is 0.

[Source: `std/sql.xo:290`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L290)

### TraceOp {#TraceOp}

```xo
enum TraceOp {
  Connect
  Acquire
  Release
  Query
  Exec
  Prepare
  BatchQuery
  Batch
  CopyFrom
  CopyTo
}
```

What a TraceRecord is of (decision 0648 item 16; pgx's QueryTracer,
BatchTracer, CopyFromTracer, PrepareTracer and ConnectTracer,
pgxpool's AcquireTracer and ReleaseTracer).

[Source: `std/sql.xo:323`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L323)

### TraceRecord {#TraceRecord}

```xo
struct TraceRecord {
  op: TraceOp
  query: Str = ""
  args: List[SqlValue] = []
  rows_affected: Int = 0
  err: SqlErr? = None
  start_ns: Int = 0
  elapsed: Duration = 0s
}
```

One traced operation of a pool connection, given to open's `on_trace`
when it ends: `query` is the statement (CopyFrom's table, "" for
Connect, Acquire, Release and Batch), `rows_affected` the count (the
rows read for a Query), `err` its error. `start_ns` is when it started
(Unix nanoseconds, std/trace's Span.start_ns) and `elapsed` how long it
took.

[Source: `std/sql.xo:355`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L355)

### LoMode {#LoMode}

```xo
enum LoMode {
  Read
  Write
  ReadWrite
}
```

pgx's LargeObjectMode: INV_READ, INV_WRITE, or both.

[Source: `std/sql.xo:570`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L570)

### LargeObject {#LargeObject}

```xo
struct LargeObject {
  fd: Int
}
```

An open large object: the server's descriptor (pgx's LargeObject).

[Source: `std/sql.xo:577`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L577)

### Driver {#Driver}

```xo
interface Driver[fx: Effects] {
  fn connect(self, net: Net, dsn: Str) -> DriverConn[fx] ! SqlErr uses (net.dial, fx)
}
```

A database driver written in Xo (decision 0278): opened with
`open_driver`, which gives it std/sql's pool, transactions, and
cancellation. It dials through the Net it is given.

[Source: `std/sql.xo:737`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L737)

### DriverConn {#DriverConn}

```xo
interface DriverConn[fx: Effects] {
  fn query(self, q: Str, args: List[SqlValue]) -> DriverRows[fx] ! SqlErr uses (net.dial, fx)
  fn exec(self, q: Str, args: List[SqlValue]) -> ExecResult ! SqlErr uses (net.dial, fx)
  fn begin(self) -> () ! SqlErr uses (net.dial, fx)
  fn commit(self) -> () ! SqlErr uses (net.dial, fx)
  fn rollback(self) -> () ! SqlErr uses (net.dial, fx)
  fn ping(self) -> () ! SqlErr uses (net.dial, fx)
  fn copy_from(self, table: Str, columns: List[Str], rows: fn() -> List[SqlValue]? ! SqlErr uses sync) -> Int ! SqlErr uses (net.dial, fx)
  fn copy_to(self, q: Str, out: fn(Bytes) -> () ! SqlErr uses sync) -> Int ! SqlErr uses (net.dial, fx)
  fn prepare(self, q: Str) -> DriverStmt[fx]? ! SqlErr uses (net.dial, fx)
  fn close(self) uses (net.dial, fx)
  fn is_broken(self) -> Bool uses fx
  fn wait_notification(self) -> Notification ! SqlErr uses (net.dial, fx)
  fn notices(self) -> List[Notice]
  fn pipeline(self, batches: List[List[BatchQuery]], in_tx: Bool) -> List[Result[List[DriverResult], SqlErr]] ! SqlErr uses (net.dial, fx)
}
```

One connection of a Driver, used by one task at a time. Its waits are
cancellation points that return Canceled.

[Source: `std/sql.xo:743`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L743)

### DriverRows {#DriverRows}

```xo
struct DriverRows[fx: Effects] {
  columns: List[Str]
  rows: List[List[SqlValue]]
  cursor: DriverCursor[fx]? = None
  column_types: List[ColumnType] = []
  more: List[DriverResult] = []
}
```

The result of DriverConn.query: column names and rows of values. A
driver may return a few rows (or none) and a cursor for the rest
(decision 0479): Db.rows reads them as asked, Db.query reads them all.

[Source: `std/sql.xo:790`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L790)

### DriverResult {#DriverResult}

```xo
struct DriverResult {
  columns: List[Str]
  rows: List[List[SqlValue]]
  column_types: List[ColumnType] = []
  rows_affected: Int = 0
}
```

A later result set of DriverRows, or one query's result of
DriverConn.pipeline.

[Source: `std/sql.xo:806`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L806)

### DriverStmt {#DriverStmt}

```xo
interface DriverStmt[fx: Effects] {
  fn query(self, args: List[SqlValue]) -> DriverRows[fx] ! SqlErr uses (net.dial, fx)
  fn exec(self, args: List[SqlValue]) -> ExecResult ! SqlErr uses (net.dial, fx)
  fn close(self) uses (net.dial, fx)
}
```

A statement prepared on one connection (DriverConn.prepare), used by
one task at a time with that connection.

[Source: `std/sql.xo:816`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L816)

### ColumnType {#ColumnType}

```xo
struct ColumnType {
  name: Str
  database_type: Str = ""
  length: Int? = None
  precision: Int? = None
  scale: Int? = None
  nullable: Bool? = None
  kind: Str = ""
}
```

A result column's type as the driver reports it (Go's
sql.ColumnType, decision 0609).

[Source: `std/sql.xo:825`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L825)

### DriverCursor {#DriverCursor}

```xo
interface DriverCursor[fx: Effects] {
  fn next(self) -> List[SqlValue]? ! SqlErr uses (net.dial, fx)
  fn rest(self) -> List[List[SqlValue]] ! SqlErr uses (net.dial, fx)
  fn close(self) uses (net.dial, fx)
}
```

The rest of a result still on the connection. The connection is not
used again until the cursor is read to the end or closed.

[Source: `std/sql.xo:844`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L844)

## Functions

### null {#null}

```xo
fn null() -> SqlValue
```

[Source: `std/sql.xo:40`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L40)

### int {#int}

```xo
fn int(n: Int) -> SqlValue
```

[Source: `std/sql.xo:41`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L41)

### str {#str}

```xo
fn str(s: Str) -> SqlValue
```

[Source: `std/sql.xo:42`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L42)

### float {#float}

```xo
fn float(f: Float) -> SqlValue
```

[Source: `std/sql.xo:43`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L43)

### bool {#bool}

```xo
fn bool(b: Bool) -> SqlValue
```

[Source: `std/sql.xo:44`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L44)

### time {#time}

```xo
fn time(t: Time) -> SqlValue
```

[Source: `std/sql.xo:45`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L45)

### bytes {#bytes}

```xo
fn bytes(b: Bytes) -> SqlValue
```

[Source: `std/sql.xo:46`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L46)

### json {#json}

```xo
fn json[T: Json](v: T) -> SqlValue
```

JsonText of `json.encode_str(v)`.

[Source: `std/sql.xo:48`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L48)

### array {#array}

```xo
fn array(items: List[SqlValue]) -> SqlValue
```

[Source: `std/sql.xo:49`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L49)

### uuid {#uuid}

```xo
fn uuid(u: uuid.Uuid) -> SqlValue
```

Parameters of the Postgres types the typed readers read (decision
0679), sent as their Postgres text, which the server parses by the
parameter's type: `uuid` its canonical text, `date` ISO (`0044-03-15
BC` for year -43), `time_of_day` `HH:MM:SS.ffffff`, `interval` its
months, days and microseconds, `prefix` its text (an inet or cidr).

[Source: `std/sql.xo:55`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L55)

### date {#date}

```xo
fn date(d: time.Date) -> SqlValue
```

[Source: `std/sql.xo:56`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L56)

### time_of_day {#time_of_day}

```xo
fn time_of_day(t: time.ClockTime) -> SqlValue
```

[Source: `std/sql.xo:57`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L57)

### interval {#interval}

```xo
fn interval(i: Interval) -> SqlValue
```

[Source: `std/sql.xo:58`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L58)

### prefix {#prefix}

```xo
fn prefix(p: netip.Prefix) -> SqlValue
```

[Source: `std/sql.xo:59`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L59)

### mac {#mac}

```xo
fn mac(b: Bytes) -> SqlValue
```

A macaddr or macaddr8 parameter: 6 or 8 bytes as `08:00:2b:01:02:03`.

[Source: `std/sql.xo:61`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L61)

### hstore {#hstore}

```xo
fn hstore(m: Map[Str, Str?]) -> SqlValue
```

An hstore parameter: `"k"=>"v", "n"=>NULL`, quotes and backslashes
escaped.

[Source: `std/sql.xo:64`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L64)

### date_bound {#date_bound}

```xo
fn date_bound(b: Bound[time.Date]) -> SqlValue
```

A date or timestamp parameter that may be infinite: `infinity`,
`-infinity`, or the finite value's text.

[Source: `std/sql.xo:67`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L67)

### time_bound {#time_bound}

```xo
fn time_bound(b: Bound[Time]) -> SqlValue
```

[Source: `std/sql.xo:68`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L68)

### range_int {#range_int}

```xo
fn range_int(r: Range[Int]) -> SqlValue
```

Range parameters (int4range, int8range, daterange, tsrange, tstzrange)
in Postgres's text form: `[1,5)`, `(,2026-01-01]`, `empty`.

[Source: `std/sql.xo:71`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L71)

### range_date {#range_date}

```xo
fn range_date(r: Range[time.Date]) -> SqlValue
```

[Source: `std/sql.xo:72`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L72)

### range_time {#range_time}

```xo
fn range_time(r: Range[Time]) -> SqlValue
```

[Source: `std/sql.xo:73`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L73)

### multirange_int {#multirange_int}

```xo
fn multirange_int(rs: List[Range[Int]]) -> SqlValue
```

Multirange parameters (Postgres 14 and later): `{[1,3),[5,7)}`.

[Source: `std/sql.xo:75`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L75)

### multirange_date {#multirange_date}

```xo
fn multirange_date(rs: List[Range[time.Date]]) -> SqlValue
```

[Source: `std/sql.xo:76`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L76)

### multirange_time {#multirange_time}

```xo
fn multirange_time(rs: List[Range[Time]]) -> SqlValue
```

[Source: `std/sql.xo:77`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L77)

### composite {#composite}

```xo
fn composite(fields: List[Str?]) -> SqlValue
```

A composite or record parameter from its fields' texts, None for
NULL (pgx's CompositeTextBuilder): `(1,"a b",)`; a field that is
empty, has a leading or trailing space, or holds `(),"\` is quoted.

[Source: `std/sql.xo:81`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L81)

### numeric {#numeric}

```xo
fn numeric(n: Numeric) -> SqlValue
```

A numeric parameter: its display text (decision 0681).

[Source: `std/sql.xo:83`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L83)

### range_num {#range_num}

```xo
fn range_num(r: Range[Numeric]) -> SqlValue
```

numrange and nummultirange parameters.

[Source: `std/sql.xo:85`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L85)

### multirange_num {#multirange_num}

```xo
fn multirange_num(rs: List[Range[Numeric]]) -> SqlValue
```

[Source: `std/sql.xo:86`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L86)

### parse_numeric {#parse_numeric}

```xo
fn parse_numeric(s: Str) -> Numeric ! SqlErr
```

A numeric's text (pgx's parseNumericString and
parseScientificNumericString): `1.50`, `-3`, `1e-3`, `NaN`,
`Infinity`, `-Infinity`; a Syntax error for anything else or an
exponent past Postgres's range.

[Source: `std/sql.xo:91`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L91)

### numeric_json {#numeric_json}

```xo
fn numeric_json(n: Numeric) -> json.Number
```

Numeric's JSON number: its text; NaN and the infinities give a text
that is not a JSON number, which encodes as null.

[Source: `std/sql.xo:113`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L113)

### numeric_of_json {#numeric_of_json}

```xo
fn numeric_of_json(j: json.Number) -> Numeric ! SqlErr
```

A Numeric from a JSON number's text (pgx's UnmarshalJSON:
ScanScientific).

[Source: `std/sql.xo:116`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L116)

### parse_composite {#parse_composite}

```xo
fn parse_composite(s: Str) -> List[Str?] ! SqlErr
```

A composite or record's text split into its fields' texts, None for
NULL (pgx's CompositeTextScanner); for a nested record read with
Row.fields.

[Source: `std/sql.xo:131`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L131)

### quote_ident {#quote_ident}

```xo
fn quote_ident(name: Str) -> Str
```

An SQL identifier in double quotes, a double quote doubled (Postgres's
quote_ident, pgx's Identifier.Sanitize).

[Source: `std/sql.xo:168`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L168)

### named {#named}

```xo
fn named(q: Str, args: Map[Str, SqlValue], strict: Bool = false) -> (Str, List[SqlValue]) ! SqlErr
```

Rewrites each `@name` in q to a `$n` placeholder and returns the query
with its arguments in placeholder order (pgx's NamedArgs and
StrictNamedArgs): `let (q2, a) = sql.named(q, {"id": sql.int(7)})?`
then `db.query(q2, a)`. A name is a letter or `_` and then letters,
digits or `_`, matched exactly; `@` inside a quoted string, quoted
identifier, dollar quoted string or comment is left alone. A name with
no argument reads as NULL; with strict, it is a Param error, and so is
an argument the query does not use.

[Source: `std/sql.xo:178`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L178)

### named_args {#named_args}

```xo
fn named_args[T: SqlRow](v: T) -> Map[Str, SqlValue]
```

The fields of v (a struct with `derive SqlRow`) as named arguments
for `named` (pgx's StructArgs, decision 0682): each field under the
column name `Row.decode` reads (its wire name or case rule), `-`
fields left out. Int is `Integer`, Float `Real`, Str `Text`, Bool
`Flag`, Time `At`, Bytes `Blob`, an Option `Null` or its value, and
List[Int] or List[Str] an `Array`; `Row.decode[T]` of a row of these
values gives v back.
`db.exec(sql.named("INSERT INTO users (id, name) VALUES (@id, @name)", sql.named_args(u))?)`

[Source: `std/sql.xo:188`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L188)

### open {#open}

```xo
fn open(net: Net, driver: Str, dsn: Str, max_open: Int = 10, max_idle: Int = 2, max_lifetime: Duration = 30m, max_idle_time: Duration = 0s, roots: Bytes = b"", loc: time.Zone = time.utc(), server_pub_key: Bytes = b"", on_notice: (fn(Notice) uses sync)? = None, on_trace: (fn(TraceRecord) uses sync)? = None, allowed_keys: List[Str]? = None, max_lifetime_jitter: Duration = 0s, min_conns: Int = 0, min_idle_conns: Int = 0) -> Db ! SqlErr uses net.dial
```

Opens a database: "postgres" (decision 0278; `roots` is PEM for
sslmode verify-ca and verify-full) and "mysql" (decision 0648; `roots`
for tls=true and tls=custom) natively. `max_open` bounds concurrent
operations and open transactions (waiting is a cancellation point),
`max_idle` and `max_lifetime` are passed to the driver, and a
connection idle longer than `max_idle_time` (0 for none) is closed
instead of reused, as Go's DB.SetMaxIdleTime. `loc` is
MySQL's zone for DATE, DATETIME and TIMESTAMP (go-sql-driver's Loc; the
DSN's `loc`, when it has one, must name it); a zone other than UTC is
refused for any other driver. `server_pub_key` is MySQL's RSA key (PEM,
go-sql-driver's RegisterServerPubKey) for full authentication over
plain TCP; refused for any other driver. `on_notice` is called with
each notice the server sends, in order, after the operation that
received it (pgconn's OnNotice; a driver's `DriverConn.notices`).
`on_trace` is called with a TraceRecord as each traced operation ends
(pgx's tracers; decision 0648 item 16); like on_notice it is pure and
keeps records through a Mutex or a Chan. `allowed_keys` (Postgres
only) restricts the keys the connection string may set, rejecting any
other key before any setting is used (pgconn's
ParseConfigOptions.ConnStringAllowedKeys); None allows every key, and
Some([]) refuses every key. `max_lifetime_jitter` adds a random
duration up to it to each connection's max_lifetime; `min_conns` and
`min_idle_conns` are the minimum total and idle connections the pool
keeps (pgxpool's MinConns and MinIdleConns; opened eagerly and after a
connection closes).

[Source: `std/sql.xo:390`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L390)

### memory {#memory}

```xo
fn memory(schema: Str = "") -> Db ! SqlErr
```

An in memory database, optionally created with `schema` (`;` separated
statements). Needs no capability.

[Source: `std/sql.xo:393`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L393)

### open_driver {#open_driver}

```xo
fn open_driver[fx: Effects](net: Net, d: Driver[fx], dsn: Str, max_open: Int = 10, max_idle: Int = 2, max_lifetime: Duration = 30m, max_idle_time: Duration = 0s, on_notice: (fn(Notice) uses sync)? = None, on_trace: (fn(TraceRecord) uses sync)? = None, max_lifetime_jitter: Duration = 0s, min_conns: Int = 0, min_idle_conns: Int = 0) -> Db[fx] ! SqlErr uses (net.dial, fx)
```

A Db over d: `max_open` connections at most (operations and open
transactions; waiting is a cancellation point), `max_idle` kept open
when unused, each closed after `max_lifetime` plus a random
`max_lifetime_jitter`; at least `min_conns` open and `min_idle_conns`
idle (`pgxpool.Config`). Connects once before it returns, so a wrong
password or host fails here. `on_notice` as open's.

[Source: `std/sql.xo:859`](https://github.com/xo-lang/xo/blob/main/std/sql.xo#L859)
