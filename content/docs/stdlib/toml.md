---
title: "std/toml"
linkTitle: "toml"
description: "TOML 1.0 configuration files decoded into the same types as JSON: a table is an object, an array an array, a date or time its RFC 3339 text."
toc: true
module: "std/toml"
source: "https://github.com/xo-lang/xo/blob/main/std/toml.xo"
generated: "scripts/sync-content.py from `xo doc std/toml`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`TomlErr`](#TomlErr)
  - method [`TomlErr.display`](#TomlErr.display)
- type [`EncodeOptions`](#EncodeOptions)
- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.display`](#DecodeErr.display)
- type [`StrictErr`](#StrictErr)
  - method [`StrictErr.display`](#StrictErr.display)
- fn [`decode`](#decode)
- fn [`to_json`](#to_json)
- fn [`encode`](#encode)
- fn [`encode_with`](#encode_with)

## Types

### TomlErr {#TomlErr}

```xo
struct TomlErr {
  line: Int
  msg: Str
}
```

Displays as `toml: line 3: expected a value after =`; an encode error
has line 0 and displays as `toml: msg`.

[Source: `std/toml.xo:10`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L10)

#### TomlErr.display {#TomlErr.display}

```xo
fn (e: TomlErr) display() -> Str
```

[Source: `std/toml.xo:15`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L15)

### EncodeOptions {#EncodeOptions}

```xo
struct EncodeOptions {
  tables_inline: Bool = false
  arrays_multiline: Bool = false
  indent_tables: Bool = false
  indent: Str = "  "
}
```

go-toml's Encoder settings. `tables_inline` (SetTablesInline): every
table and array of tables is an inline value (`a = {x = 1}`,
`b = [{y = 2}]`) on its key's line, in field order. `arrays_multiline`
(SetArraysMultiline): a non-empty array writes an element a line, each
one `indent` deeper than its key, with no trailing comma. `indent_tables`
(SetIndentTables): a table's keys and its sub-tables' headers are
indented one `indent` (SetIndentSymbol) per level of nesting.

[Source: `std/toml.xo:42`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L42)

### DecodeErr {#DecodeErr}

```xo
open enum DecodeErr {
  Syntax(err: TomlErr)
  Value(err: json.DecodeErr)
  Strict(errs: List[StrictErr])
}
```

Why decode failed: the text is not TOML, its values do not fit T, or
(strict decode) it has keys T has no field for (go-toml's
StrictMissingError, whose text Strict displays as: `strict mode:
fields in the document are missing in the target struct`).

[Source: `std/toml.xo:56`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L56)

#### DecodeErr.display {#DecodeErr.display}

```xo
fn (e: DecodeErr) display() -> Str
```

[Source: `std/toml.xo:83`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L83)

### StrictErr {#StrictErr}

```xo
struct StrictErr {
  line: Int
  column: Int
  key: List[Str]
  msg: Str
  context: Str
}
```

A key of the document that a strict decode found no field for
(go-toml's DecodeError in a StrictMissingError). Displays as
`toml: line 3: unknown field server.port`.

[Source: `std/toml.xo:65`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L65)

#### StrictErr.display {#StrictErr.display}

```xo
fn (e: StrictErr) display() -> Str
```

[Source: `std/toml.xo:81`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L81)

## Functions

### decode {#decode}

```xo
fn decode[T: Json](text: Str, strict: Bool = false) -> T ! DecodeErr
```

The document decoded into T by the rules of json.decode; a document
that is not valid TOML is TomlErr. With `strict` (go-toml's
Decoder.DisallowUnknownFields) a key or table T has no field for is
an error, DecodeErr.Strict listing each one in document order.

[Source: `std/toml.xo:21`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L21)

### to_json {#to_json}

```xo
fn to_json(text: Str) -> Str ! TomlErr
```

The document as JSON text, its keys in document order.

[Source: `std/toml.xo:23`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L23)

### encode {#encode}

```xo
fn encode[T: Json](v: T) -> Str ! TomlErr
```

v as a TOML document, laid out as pelletier/go-toml/v2's Marshal: a
table's plain keys first, then its tables (`[a.b]`, a blank line
before each) and arrays of tables (`[[a]]`) in field order; strings as
literal strings ('...') when they can be, else basic strings with
Go's escapes; an array of values or mixed values inline. v goes
through json.to_value, so a None field is left out, Time and Duration
are their JSON strings, and a Float with no fraction is an integer
(decode reads each back). TomlErr (line 0) when v is not a record or
map, or an array holds a None.

[Source: `std/toml.xo:33`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L33)

### encode_with {#encode_with}

```xo
fn encode_with[T: Json](v: T, opts: EncodeOptions) -> Str ! TomlErr
```

`encode` with opts (go-toml's NewEncoder with its setters).

[Source: `std/toml.xo:50`](https://github.com/xo-lang/xo/blob/main/std/toml.xo#L50)
