---
title: "std/multipart"
linkTitle: "multipart"
description: "A body in memory (parse, parse_form), or streamed (port of Go's mime/multipart)."
toc: true
module: "std/multipart"
source: "https://github.com/xo-lang/xo/blob/main/std/multipart.xo"
generated: "scripts/sync-content.py from `xo doc std/multipart`; edit the doc comments in the Xo repo, not this file"
---
55 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Part`](#Part)
- type [`Form`](#Form)
- type [`MultipartErr`](#MultipartErr)
  - method [`MultipartErr.display`](#MultipartErr.display)
- type [`Writer`](#Writer)
  - method [`Writer.boundary`](#Writer.boundary)
  - method [`Writer.create_part`](#Writer.create_part)
  - method [`Writer.create_form_field`](#Writer.create_form_field)
  - method [`Writer.create_form_file`](#Writer.create_form_file)
  - method [`Writer.write_field`](#Writer.write_field)
  - method [`Writer.close`](#Writer.close)
- type [`PartHead`](#PartHead)
  - method [`PartHead.header_values`](#PartHead.header_values)
- type [`Reader`](#Reader)
  - method [`Reader.next_part`](#Reader.next_part)
  - method [`Reader.read`](#Reader.read)
- fn [`parse`](#parse)
- fn [`parse_form`](#parse_form)
- fn [`write`](#write)
- fn [`writer`](#writer)
- fn [`file_content_disposition`](#file_content_disposition)
- fn [`form_data_content_type`](#form_data_content_type)
- fn [`random_boundary`](#random_boundary)
- fn [`reader`](#reader)

## Types

### Part {#Part}

```xo
pub struct Part {
  pub name: Str
  pub filename: Str?
  pub headers: Map[Str, Str]
  pub data: Bytes
}
```

One part. `name` is the form field (Content-Disposition `form-data`'s
`name`, else ""); `filename` its file name, the last path element as
Go's FileName; `headers` the first value of each header, keys in
canonical form (Content-Type).

[Source: `std/multipart.xo:23`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L23)

### Form {#Form}

```xo
pub struct Form {
  pub values: url.Values
  pub files: Map[Str, List[Part]]
}
```

A form: the fields without a file name, and the file parts by field.

[Source: `std/multipart.xo:31`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L31)

### MultipartErr {#MultipartErr}

```xo
pub struct MultipartErr {
  pub msg: Str
}
```

Go's error texts: `multipart: NextPart: EOF`, `multipart: message too
large`, `unexpected EOF`, `malformed MIME header line: ...`.

[Source: `std/multipart.xo:38`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L38)

#### MultipartErr.display {#MultipartErr.display}

```xo
pub fn (e: MultipartErr) display() -> Str
```

[Source: `std/multipart.xo:42`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L42)

### Writer {#Writer}

```xo
pub struct Writer {}
```

Go's multipart.Writer, writing as a body is sent: each call gives the
bytes Go's Writer writes at that point, and a part's data goes between
the bytes of the call that opens it and the next call's. Any multipart
subtype (form-data, mixed, alternative): the content type is the
caller's (`form_data_content_type`, or `"multipart/mixed; boundary=" +
w.boundary()`).

[Source: `std/multipart.xo:165`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L165)

#### Writer.boundary {#Writer.boundary}

```xo
pub fn (w: Writer) boundary() -> Str
```

Writer.Boundary.

[Source: `std/multipart.xo:199`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L199)

#### Writer.create_part {#Writer.create_part}

```xo
pub fn (var w: Writer) create_part(headers: Map[Str, List[Str]]) -> Bytes
```

Writer.CreatePart: the boundary line (after the open part's data) and
the part's headers, keys sorted, each value its own line.

[Source: `std/multipart.xo:203`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L203)

#### Writer.create_form_field {#Writer.create_form_field}

```xo
pub fn (var w: Writer) create_form_field(name: Str) -> Bytes
```

Writer.CreateFormField: a part with `Content-Disposition: form-data; name="..."`.

[Source: `std/multipart.xo:217`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L217)

#### Writer.create_form_file {#Writer.create_form_file}

```xo
pub fn (var w: Writer) create_form_file(name: Str, filename: Str) -> Bytes
```

Writer.CreateFormFile: a part with `file_content_disposition(name,
filename)` and `Content-Type: application/octet-stream`.

[Source: `std/multipart.xo:223`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L223)

#### Writer.write_field {#Writer.write_field}

```xo
pub fn (var w: Writer) write_field(name: Str, value: Str) -> Bytes
```

Writer.WriteField: `create_form_field(name)` and the value.

[Source: `std/multipart.xo:228`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L228)

#### Writer.close {#Writer.close}

```xo
pub fn (w: Writer) close() -> Bytes
```

Writer.Close: the closing boundary line.

[Source: `std/multipart.xo:236`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L236)

### PartHead {#PartHead}

```xo
pub struct PartHead {
  pub name: Str
  pub filename: Str?
  pub headers: Map[Str, Str]
}
```

A part's head as Reader.next_part reads it (Go's Part without its
data): `name` is the form field (FormName), `filename` its file name
(FileName), `headers` the first value of each header, keys in
canonical form; a quoted-printable part's Content-Transfer-Encoding
is removed, as Go's NextPart does.

[Source: `std/multipart.xo:1210`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1210)

#### PartHead.header_values {#PartHead.header_values}

```xo
pub fn (h: PartHead) header_values(name: Str) -> List[Str]
```

Every value of the part's header name, in order (MIMEHeader's
values); [] when it has none.

[Source: `std/multipart.xo:1220`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1220)

### Reader {#Reader}

```xo
pub struct Reader[fx: Effects] {}
```

Parts read one at a time from a streamed body (Go's multipart.Reader
and its open Part): a body larger than memory, or one read as it
arrives. Holds, past the API, the open part's head (for a
quoted-printable part's skip), whether one is open, how much of its
data was read and whether the body ends there (scan's total and eof),
its end and error; a quoted-printable part's decoded data, read at
pos (decoded whole at its first read); the end of the parts; an error
that sticks.

[Source: `std/multipart.xo:1241`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1241)

#### Reader.next_part {#Reader.next_part}

```xo
pub fn (var r: Reader[fx]) next_part() -> PartHead? ! MultipartErr uses fx
```

The next part's head, None after the last part (NextPart's io.EOF),
or the error, which sticks: the open part's rest is read and dropped
first (Part.Close).

[Source: `std/multipart.xo:1267`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1267)

#### Reader.read {#Reader.read}

```xo
pub fn (var r: Reader[fx]) read(max: Int = 32768) -> Bytes? ! MultipartErr uses fx
```

At most max bytes of the open part's data (decoded when
quoted-printable), None at its end or with no part open, or the read
error (Part.Read).

[Source: `std/multipart.xo:1277`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1277)

## Functions

### parse {#parse}

```xo
pub fn parse(body: Bytes, boundary: Str) -> List[Part] ! MultipartErr
```

Every part (Reader.NextPart, each part read whole; a
quoted-printable part decoded).

[Source: `std/multipart.xo:46`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L46)

### parse_form {#parse_form}

```xo
pub fn parse_form(body: Bytes, boundary: Str, max_parts: Int = 1000) -> Form ! MultipartErr
```

Reader.ReadForm with Go's limits (the 32 MB of http's
ParseMultipartForm, `max_parts`, 10,000 headers).

[Source: `std/multipart.xo:66`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L66)

### write {#write}

```xo
pub fn write(parts: List[Part], boundary: Str) -> Bytes
```

A body of the parts (Writer): each part's headers sorted, a
Content-Disposition from `name` and `filename` when the part has none.

[Source: `std/multipart.xo:133`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L133)

### writer {#writer}

```xo
pub fn writer(boundary: Str) -> Writer ! MultipartErr
```

NewWriter with SetBoundary(boundary): 1 to 70 of RFC 2046's characters
(letters, digits, `'()+_,-./:=?`, a space but not last), else
`mime: invalid boundary length` or `mime: invalid boundary character`.
`random_boundary` gives Go's default.

[Source: `std/multipart.xo:174`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L174)

### file_content_disposition {#file_content_disposition}

```xo
pub fn file_content_disposition(fieldname: Str, filename: Str) -> Str
```

FileContentDisposition: `form-data; name="..."; filename="..."`, quotes
and backslashes escaped, CR and LF percent encoded.

[Source: `std/multipart.xo:240`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L240)

### form_data_content_type {#form_data_content_type}

```xo
pub fn form_data_content_type(boundary: Str) -> Str
```

`multipart/form-data; boundary=...` (Writer.FormDataContentType).

[Source: `std/multipart.xo:245`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L245)

### random_boundary {#random_boundary}

```xo
pub fn random_boundary(r: Rand) -> Str uses rand
```

60 hex digits from 30 random bytes (Writer's boundary).

[Source: `std/multipart.xo:257`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L257)

### reader {#reader}

```xo
pub fn reader[fx: Effects](src: fn() -> Bytes? ! Str uses fx, boundary: Str) -> Reader[fx]
```

A reader of the body `src` gives, whose parts are separated by
`boundary` (Go's NewReader): each call of src gives the body's next
bytes, None at its end, or its read error's text, which next_part
and read return.

[Source: `std/multipart.xo:1260`](https://github.com/xo-lang/xo/blob/main/std/multipart.xo#L1260)
