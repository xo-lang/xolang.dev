---
title: "std/crc32"
linkTitle: "crc32"
description: "The 32 bit cyclic redundancy check of gzip, zip and PNG (IEEE) and of iSCSI, ext4 and many storage formats (Castagnoli) (port of Go's hash/crc32)."
toc: true
module: "std/crc32"
source: "https://github.com/xo-lang/xo/blob/main/std/crc32.xo"
generated: "scripts/sync-content.py from `xo doc std/crc32`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`IEEE`](#IEEE)
- const [`CASTAGNOLI`](#CASTAGNOLI)
- const [`KOOPMAN`](#KOOPMAN)
- type [`Poly`](#Poly)
- type [`Table`](#Table)
- fn [`checksum`](#checksum)
- fn [`update`](#update)
- fn [`table`](#table)
- fn [`checksum_table`](#checksum_table)
- fn [`update_table`](#update_table)

## Constants

### IEEE {#IEEE}

```xo
const IEEE: Int = 0xedb88320
```

The reversed polynomials of Go's IEEE, Castagnoli and Koopman constants,
for `table`.

[Source: `std/crc32.xo:23`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L23)

### CASTAGNOLI {#CASTAGNOLI}

```xo
const CASTAGNOLI: Int = 0x82f63b78
```

[Source: `std/crc32.xo:24`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L24)

### KOOPMAN {#KOOPMAN}

```xo
const KOOPMAN: Int = 0xeb31d82e
```

[Source: `std/crc32.xo:25`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L25)

## Types

### Poly {#Poly}

```xo
enum Poly {
  Ieee
  Castagnoli
}
```

The polynomial: Go's IEEE (0xedb88320) and Castagnoli (0x82f63b78)
tables, both reversed as Go's are.

[Source: `std/crc32.xo:8`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L8)

### Table {#Table}

```xo
struct Table {
  poly: Int
  entries: List[Int]
}
```

The 256 entry table of a reversed polynomial (Go's Table): made by
`table`.

[Source: `std/crc32.xo:29`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L29)

## Functions

### checksum {#checksum}

```xo
fn checksum(data: Bytes, poly: Poly = Poly.Ieee) -> Int
```

The CRC-32 of data, 0 to 2^32 - 1 (Go's ChecksumIEEE, and Checksum
with MakeTable(Castagnoli)).

[Source: `std/crc32.xo:15`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L15)

### update {#update}

```xo
fn update(crc: Int, data: Bytes, poly: Poly = Poly.Ieee) -> Int
```

The CRC-32 of what crc was the checksum of, followed by data (Go's
Update): `update(checksum(a), b) == checksum(a + b)`, and
`update(0, d) == checksum(d)`.

[Source: `std/crc32.xo:19`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L19)

### table {#table}

```xo
fn table(poly: Int) -> Table
```

The table of poly, any reversed 32 bit polynomial (Go's MakeTable):
`table(KOOPMAN)` for Koopman's. IEEE and CASTAGNOLI take the fast paths
of `checksum`. A poly outside 0 to 2^32 - 1 is a fault.

[Source: `std/crc32.xo:37`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L37)

### checksum_table {#checksum_table}

```xo
fn checksum_table(data: Bytes, t: Table) -> Int
```

The CRC-32 of data over t (Go's Checksum).

[Source: `std/crc32.xo:39`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L39)

### update_table {#update_table}

```xo
fn update_table(crc: Int, data: Bytes, t: Table) -> Int
```

The CRC-32 of what crc was the checksum of, followed by data, over t (Go's
Update).

[Source: `std/crc32.xo:42`](https://github.com/xo-lang/xo/blob/main/std/crc32.xo#L42)
