---
title: "std/archive"
linkTitle: "archive"
description: "Gzip compression and tar and zip archives, in memory and pure: read and write the bytes with Fs."
toc: true
module: "std/archive"
source: "https://github.com/xo-lang/xo/blob/main/std/archive.xo"
generated: "scripts/sync-content.py from `xo doc std/archive`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Entry`](#Entry)
- type [`ArchiveErr`](#ArchiveErr)
  - method [`ArchiveErr.display`](#ArchiveErr.display)
- type [`TarWriter`](#TarWriter)
  - method [`TarWriter.add`](#TarWriter.add)
  - method [`TarWriter.create`](#TarWriter.create)
  - method [`TarWriter.write`](#TarWriter.write)
  - method [`TarWriter.flush`](#TarWriter.flush)
  - method [`TarWriter.add_fs`](#TarWriter.add_fs)
  - method [`TarWriter.close`](#TarWriter.close)
- type [`TarFile`](#TarFile)
- type [`TarReader`](#TarReader)
  - method [`TarReader.next`](#TarReader.next)
  - method [`TarReader.read`](#TarReader.read)
- type [`ZipMethod`](#ZipMethod)
- type [`ZipFile`](#ZipFile)
- type [`ZipReader`](#ZipReader)
  - method [`ZipReader.files`](#ZipReader.files)
  - method [`ZipReader.comment`](#ZipReader.comment)
  - method [`ZipReader.raw`](#ZipReader.raw)
  - method [`ZipReader.data_offset`](#ZipReader.data_offset)
  - method [`ZipReader.read`](#ZipReader.read)
- type [`ZipWriter`](#ZipWriter)
  - method [`ZipWriter.add`](#ZipWriter.add)
  - method [`ZipWriter.create`](#ZipWriter.create)
  - method [`ZipWriter.set_comment`](#ZipWriter.set_comment)
  - method [`ZipWriter.set_offset`](#ZipWriter.set_offset)
  - method [`ZipWriter.copy`](#ZipWriter.copy)
  - method [`ZipWriter.add_raw`](#ZipWriter.add_raw)
  - method [`ZipWriter.add_fs`](#ZipWriter.add_fs)
  - method [`ZipWriter.write`](#ZipWriter.write)
  - method [`ZipWriter.close`](#ZipWriter.close)
- fn [`file`](#file)
- fn [`dir`](#dir)
- fn [`gzip`](#gzip)
- fn [`gunzip`](#gunzip)
- fn [`tar`](#tar)
- fn [`tar_writer`](#tar_writer)
- fn [`untar`](#untar)
- fn [`tar_reader`](#tar_reader)
- fn [`zip`](#zip)
- fn [`unzip`](#unzip)
- fn [`zip_reader`](#zip_reader)
- fn [`zip_open`](#zip_open)
- fn [`zip_writer`](#zip_writer)

## Types

### Entry {#Entry}

```xo
struct Entry {
  path: Str
  data: Bytes
  mode: Int
  is_dir: Bool
  modified: Time
}
```

A file or directory of an archive. `path` uses `/`; a directory's
`data` is empty (unzip and untar of an entry whose mode says directory
return no data for it, even when the archive stores some, decision 0164).

[Source: `std/archive.xo:9`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L9)

### ArchiveErr {#ArchiveErr}

```xo
struct ArchiveErr {
  msg: Str
}
```

Displays as `archive: ...`.

[Source: `std/archive.xo:18`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L18)

#### ArchiveErr.display {#ArchiveErr.display}

```xo
fn (e: ArchiveErr) display() -> Str
```

[Source: `std/archive.xo:22`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L22)

### TarWriter {#TarWriter}

```xo
struct TarWriter {}
```

A tar archive written entry by entry to a File (Go's tar.Writer):
memory is one entry's header, not the data. Headers are what `tar`
writes (USTAR, PAX when the name or time needs it). The File stays
the caller's: open it for writing, and close it after `close`.
@move_only

[Source: `std/archive.xo:42`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L42)

#### TarWriter.add {#TarWriter.add}

```xo
fn (var w: TarWriter) add(e: Entry) -> () ! ArchiveErr uses fs.write
```

Writes an entry whose data is in hand (WriteHeader and Write).

[Source: `std/archive.xo:46`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L46)

#### TarWriter.create {#TarWriter.create}

```xo
fn (var w: TarWriter) create(path: Str, size: Int, mode: Int = 0o644, modified: Time = Time.UNIX_EPOCH) -> () ! ArchiveErr uses fs.write
```

Starts a file entry of size bytes (WriteHeader: the size comes first in
tar); `write` gives it exactly that many. The entry before it must be
whole: else `tar_writer: archive/tar: missed writing N bytes`.

[Source: `std/archive.xo:50`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L50)

#### TarWriter.write {#TarWriter.write}

```xo
fn (var w: TarWriter) write(data: Bytes) -> () ! ArchiveErr uses fs.write
```

Data for the entry `create` started; past its size, the part that fits
is written and the rest is `tar_writer: archive/tar: write too long`.

[Source: `std/archive.xo:53`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L53)

#### TarWriter.flush {#TarWriter.flush}

```xo
fn (var w: TarWriter) flush() -> () ! ArchiveErr uses fs.write
```

The current entry's padding (Go's Flush): an error while it misses
bytes.

[Source: `std/archive.xo:56`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L56)

#### TarWriter.add_fs {#TarWriter.add_fs}

```xo
fn (var w: TarWriter) add_fs(src: Fs) -> () ! ArchiveErr uses fs
```

Every directory and file under src's root, as Go's Writer.AddFS: in
`src.walk(".")`'s order (parents first, siblings by name), each with
its path from the root, `src.mode` and its modified time, a file's
data read from `src.open` in pieces. A symbolic link stops the walk
with `tar_writer: tar: cannot add non-regular file "PATH"` (an Xo
archive holds files and directories; Go's AddFS writes the link), an
Fs error with `tar_writer: ` and its text.

[Source: `std/archive.xo:64`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L64)

#### TarWriter.close {#TarWriter.close}

```xo
fn (var w: TarWriter) close() -> () ! ArchiveErr uses fs.write
```

Flushes (its error, if any, is close's) and writes the two zero blocks
that end the archive.
@moves

[Source: `std/archive.xo:68`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L68)

### TarFile {#TarFile}

```xo
struct TarFile {
  path: Str
  size: Int
  mode: Int
  is_dir: Bool
  modified: Time
}
```

A tar entry's header as tar_reader gives it: size is the data's
length (a sparse file's logical size), 0 for a directory.

[Source: `std/archive.xo:75`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L75)

### TarReader {#TarReader}

```xo
struct TarReader {}
```

A tar archive read entry by entry from a File (Go's tar.Reader): memory
is a header and the input buffered for it, not the data, except a
sparse file's, which is read whole. It gives untar's entries (files
and directories; a global PAX header skipped) and untar's errors,
`untar:` read as `tar_reader:`; an error ends the archive.
@move_only

[Source: `std/archive.xo:89`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L89)

#### TarReader.next {#TarReader.next}

```xo
fn (var r: TarReader) next() -> TarFile? ! ArchiveErr uses fs.read
```

The next entry's header, or None at the archive's end. The current
entry's unread data is skipped.

[Source: `std/archive.xo:94`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L94)

#### TarReader.read {#TarReader.read}

```xo
fn (var r: TarReader) read(max: Int) -> Bytes? ! ArchiveErr uses fs.read
```

Up to max bytes of the current entry's data, or None when it is read;
data that ends early is `tar_reader: unexpected EOF`.

[Source: `std/archive.xo:97`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L97)

### ZipMethod {#ZipMethod}

```xo
enum ZipMethod {
  Deflate
  Store
} derive Eq, Debug
```

How a zip entry's data is kept: deflated, or stored as it is (Go's
zip.Deflate and zip.Store). A directory is always stored.

[Source: `std/archive.xo:100`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L100)

### ZipFile {#ZipFile}

```xo
struct ZipFile {
  path: Str
  size: Int
  compressed: Int
  mode: Int
  is_dir: Bool
  modified: Time
  offset: Int
  method: Int
  flags: Int
  crc: Int
  _dir: Bytes = b""
}
```

One entry of a zip archive's central directory (decision 0479):
`size` is the inflated length and `compressed` the stored one. The
fields after `modified` are the header's own, for `ZipReader.read`.

[Source: `std/archive.xo:121`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L121)

### ZipReader {#ZipReader}

```xo
struct ZipReader {
  data: Bytes
  list: List[ZipFile]
  file: File?
  total: Int
  note: Str = ""
}
```

A zip archive (in memory, or in a File) whose central directory was
read once and whose entries are inflated one at a time. @internal: use `zip_reader`,
`r.files()` and `r.read(f)`

[Source: `std/archive.xo:140`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L140)

#### ZipReader.files {#ZipReader.files}

```xo
fn (r: ZipReader) files() -> List[ZipFile]
```

The entries in directory order.

[Source: `std/archive.xo:152`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L152)

#### ZipReader.comment {#ZipReader.comment}

```xo
fn (r: ZipReader) comment() -> Str
```

The archive comment (Go's Reader.Comment; a byte that is not UTF-8
reads as U+FFFD).

[Source: `std/archive.xo:155`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L155)

#### ZipReader.raw {#ZipReader.raw}

```xo
fn (r: ZipReader) raw(f: ZipFile) -> Bytes ! ArchiveErr uses fs.read
```

One entry's stored bytes as they are, compressed or not (Go's
File.OpenRaw read to the end): `compressed` bytes, fewer when the
archive ends first.

[Source: `std/archive.xo:159`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L159)

#### ZipReader.data_offset {#ZipReader.data_offset}

```xo
fn (r: ZipReader) data_offset(f: ZipFile) -> Int ! ArchiveErr uses fs.read
```

Where an entry's stored bytes start in the archive (Go's
File.DataOffset): after its local header, which is read to find it.

[Source: `std/archive.xo:162`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L162)

#### ZipReader.read {#ZipReader.read}

```xo
fn (r: ZipReader) read(f: ZipFile) -> Bytes ! ArchiveErr uses fs.read
```

One entry's contents, inflated and checked against its CRC; a
directory's is empty.

[Source: `std/archive.xo:165`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L165)

### ZipWriter {#ZipWriter}

```xo
struct ZipWriter {}
```

A zip archive written entry by entry to a File (decision 0479): memory
is the directory records, not the data. The File stays the caller's:
open it for writing, and close it after `close`. Entries are deflated;
an archive past 65,535 entries or 4 GiB is an error (no zip64).
@move_only

[Source: `std/archive.xo:177`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L177)

#### ZipWriter.add {#ZipWriter.add}

```xo
fn (var w: ZipWriter) add(e: Entry, method: ZipMethod = ZipMethod.Deflate) -> () ! ArchiveErr uses fs.write
```

Writes an entry whose data is in hand, ending the entry before it.

[Source: `std/archive.xo:181`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L181)

#### ZipWriter.create {#ZipWriter.create}

```xo
fn (var w: ZipWriter) create(path: Str, mode: Int = 0o644, method: ZipMethod = ZipMethod.Deflate) -> () ! ArchiveErr uses fs.write
```

Starts a streamed file entry (its time the Unix epoch, as `file`),
ending the one before it; `write` gives it data.

[Source: `std/archive.xo:184`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L184)

#### ZipWriter.set_comment {#ZipWriter.set_comment}

```xo
fn (var w: ZipWriter) set_comment(comment: Str) -> () ! ArchiveErr
```

The archive comment `close` writes (Go's Writer.SetComment): more than
65535 bytes is `zip_writer: zip: Writer.Comment too long`.

[Source: `std/archive.xo:187`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L187)

#### ZipWriter.set_offset {#ZipWriter.set_offset}

```xo
fn (var w: ZipWriter) set_offset(n: Int)
```

Where the archive starts in its File (Go's Writer.SetOffset), for an
archive written after n bytes of something else; a fault once the
writer has written (`zip: SetOffset called after data was written`).

[Source: `std/archive.xo:191`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L191)

#### ZipWriter.copy {#ZipWriter.copy}

```xo
fn (var w: ZipWriter) copy(r: ZipReader, f: ZipFile) -> () ! ArchiveErr uses fs
```

An entry of r copied as it is, without inflating and deflating it
again (Go's Writer.Copy): its header's fields (name, times, extra
fields, comment, attributes, method, flags, CRC, sizes) and its stored
bytes.

[Source: `std/archive.xo:196`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L196)

#### ZipWriter.add_raw {#ZipWriter.add_raw}

```xo
fn (var w: ZipWriter) add_raw(f: ZipFile, raw: Bytes) -> () ! ArchiveErr uses fs.write
```

An entry whose stored bytes raw are already compressed by f.method
(Go's Writer.CreateRaw): f's path (with `/` for a directory), method,
flags, crc, compressed and size are written as they are, with
creator 0x0314, version 20, f.mode's attributes and f.modified's
MS-DOS time, and no extra field. Nothing checks raw against them; a
data descriptor follows raw when flags has bit 3 (0x8).

[Source: `std/archive.xo:203`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L203)

#### ZipWriter.add_fs {#ZipWriter.add_fs}

```xo
fn (var w: ZipWriter) add_fs(src: Fs) -> () ! ArchiveErr uses fs
```

Every directory and file under src's root, as Go's Writer.AddFS: in
`src.walk(".")`'s order, each with its path from the root, `src.mode`
and its modified time, files deflated from `src.open` in pieces. A
symbolic link stops the walk with Go's `zip_writer: zip: cannot add
non-regular file "PATH"`, an Fs error with `zip_writer: ` and its text.

[Source: `std/archive.xo:209`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L209)

#### ZipWriter.write {#ZipWriter.write}

```xo
fn (var w: ZipWriter) write(data: Bytes) -> () ! ArchiveErr uses fs.write
```

Data for the entry `create` started (a data descriptor follows it).

[Source: `std/archive.xo:211`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L211)

#### ZipWriter.close {#ZipWriter.close}

```xo
fn (var w: ZipWriter) close() -> () ! ArchiveErr uses fs.write
```

Ends the last entry and writes the central directory.
@moves

[Source: `std/archive.xo:214`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L214)

## Functions

### file {#file}

```xo
fn file(path: Str, data: Bytes) -> Entry
```

A file entry with mode 0o644 and the Unix epoch as its time.

[Source: `std/archive.xo:25`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L25)

### dir {#dir}

```xo
fn dir(path: Str) -> Entry
```

A directory entry with mode 0o755.

[Source: `std/archive.xo:27`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L27)

### gzip {#gzip}

```xo
fn gzip(data: Bytes) -> Bytes
```

data compressed in the gzip format (RFC 1952), at the default level.

[Source: `std/archive.xo:30`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L30)

### gunzip {#gunzip}

```xo
fn gunzip(data: Bytes, max_size: Int = 1073741824) -> Bytes ! ArchiveErr
```

More than max_size bytes of output is an error (`gunzip: gzip: output
exceeds max_size (N bytes)`), found as it passes max_size, so a small
hostile input cannot ask for more memory than max_size.

[Source: `std/archive.xo:34`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L34)

### tar {#tar}

```xo
fn tar(entries: List[Entry]) -> Bytes ! ArchiveErr
```

A tar archive (POSIX ustar or PAX) of the entries, in order.

[Source: `std/archive.xo:36`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L36)

### tar_writer {#tar_writer}

```xo
fn tar_writer(f: File) -> TarWriter
```

[Source: `std/archive.xo:44`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L44)

### untar {#untar}

```xo
fn untar(data: Bytes) -> List[Entry] ! ArchiveErr
```

The entries of a tar archive. An entry whose path is absolute or
leaves the archive's root (`..`) is an error, as are links and devices.

[Source: `std/archive.xo:72`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L72)

### tar_reader {#tar_reader}

```xo
fn tar_reader(f: File) -> TarReader
```

[Source: `std/archive.xo:91`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L91)

### zip {#zip}

```xo
fn zip(entries: List[Entry], comment: Str = "", method: ZipMethod = ZipMethod.Deflate, offset: Int = 0) -> Bytes ! ArchiveErr
```

A zip archive of the entries, in order, each written by method, with
the archive comment comment (Go's Writer.SetComment: more than 65535
bytes is `zip: zip: Writer.Comment too long`). offset is where the
archive will start in its file (Go's Writer.SetOffset): the bytes to
append after offset bytes of something else, such as an executable.

[Source: `std/archive.xo:110`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L110)

### unzip {#unzip}

```xo
fn unzip(data: Bytes, max_size: Int = 1073741824) -> List[Entry] ! ArchiveErr
```

The entries of a zip archive, with the same path rules as untar. An
archive whose files declare more than max_size bytes in all is an error
before any is inflated (`unzip: zip: files exceed max_size (N bytes)`),
and a file that inflates past its declared size stops there with Go's
`zip: not a valid zip file`.

[Source: `std/archive.xo:116`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L116)

### zip_reader {#zip_reader}

```xo
fn zip_reader(data: Bytes) -> ZipReader ! ArchiveErr
```

The archive's directory, checked as `unzip` checks it (paths, kinds,
Go's errors); no entry is inflated.

[Source: `std/archive.xo:150`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L150)

### zip_open {#zip_open}

```xo
fn zip_open(f: File, size: Int) -> ZipReader ! ArchiveErr uses fs.read
```

A zip archive of size bytes in a File (`Fs.stat` gives the size), read
in place: the tail and the central directory are read now and an
entry's bytes when `read` asks, so an archive larger than memory can be
walked. The File stays the caller's and must stay open and unchanged.

[Source: `std/archive.xo:170`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L170)

### zip_writer {#zip_writer}

```xo
fn zip_writer(f: File) -> ZipWriter
```

[Source: `std/archive.xo:179`](https://github.com/xo-lang/xo/blob/main/std/archive.xo#L179)
