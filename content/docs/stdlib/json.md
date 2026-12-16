---
title: "std/json"
linkTitle: "json"
description: "JSON encoding and decoding of Xo values (Go's encoding/json), with values of any shape, streams of values, and tokens."
toc: true
module: "std/json"
source: "https://github.com/xo-lang/xo/blob/main/std/json.xo"
generated: "scripts/sync-content.py from `xo doc std/json`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`DecodeErr`](#DecodeErr)
  - method [`DecodeErr.go_text`](#DecodeErr.go_text)
- type [`Patch`](#Patch)
  - method [`Patch.apply_to`](#Patch.apply_to)
  - method [`Patch.apply_opt`](#Patch.apply_opt)
- type [`Value`](#Value)
  - method [`Value.encode`](#Value.encode)
  - method [`Value.get`](#Value.get)
- type [`Number`](#Number)
  - method [`Number.int`](#Number.int)
  - method [`Number.float`](#Number.float)
  - method [`Number.display`](#Number.display)
- type [`Decoder`](#Decoder)
  - method [`Decoder.write`](#Decoder.write)
  - method [`Decoder.finish`](#Decoder.finish)
- type [`Token`](#Token)
- type [`TokenReader`](#TokenReader)
  - method [`TokenReader.write`](#TokenReader.write)
  - method [`TokenReader.finish`](#TokenReader.finish)
  - method [`TokenReader.next`](#TokenReader.next)
  - method [`TokenReader.more`](#TokenReader.more)
  - method [`TokenReader.offset`](#TokenReader.offset)
  - method [`TokenReader.skip`](#TokenReader.skip)
  - method [`TokenReader.value`](#TokenReader.value)
- type [`JsonWriter`](#JsonWriter)
  - method [`JsonWriter.object_start`](#JsonWriter.object_start)
  - method [`JsonWriter.object_end`](#JsonWriter.object_end)
  - method [`JsonWriter.array_start`](#JsonWriter.array_start)
  - method [`JsonWriter.array_end`](#JsonWriter.array_end)
  - method [`JsonWriter.key`](#JsonWriter.key)
  - method [`JsonWriter.str`](#JsonWriter.str)
  - method [`JsonWriter.int`](#JsonWriter.int)
  - method [`JsonWriter.float`](#JsonWriter.float)
  - method [`JsonWriter.number`](#JsonWriter.number)
  - method [`JsonWriter.bool`](#JsonWriter.bool)
  - method [`JsonWriter.null`](#JsonWriter.null)
  - method [`JsonWriter.raw`](#JsonWriter.raw)
  - method [`JsonWriter.value`](#JsonWriter.value)
  - method [`JsonWriter.finish`](#JsonWriter.finish)
- fn [`encode`](#encode)
- fn [`encode_str`](#encode_str)
- fn [`encode_indent`](#encode_indent)
- fn [`encode_indent_str`](#encode_indent_str)
- fn [`indent`](#indent)
- fn [`compact`](#compact)
- fn [`html_escape`](#html_escape)
- fn [`decode`](#decode)
- fn [`decode_str`](#decode_str)
- fn [`decode_go`](#decode_go)
- fn [`decode_go_str`](#decode_go_str)
- fn [`to_value`](#to_value)
- fn [`parse_value`](#parse_value)
- fn [`decoder`](#decoder)
- fn [`from_value`](#from_value)
- fn [`token_reader`](#token_reader)
- fn [`tokens`](#tokens)
- fn [`json_writer`](#json_writer)

## Types

### DecodeErr {#DecodeErr}

```xo
struct DecodeErr {
  path: Str
  msg: Str
  go: Str = ""
} derive Display
```

Displays as "at $.user.email: expected string".

[Source: `std/json.xo:34`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L34)

#### DecodeErr.go_text {#DecodeErr.go_text}

```xo
fn (e: DecodeErr) go_text() -> Str
```

encoding/json's text for a syntax error (decision 0553): the text of
Go's SyntaxError, `unexpected end of JSON input` for a truncated text,
`invalid character ' ' in literal null (expecting 'l')` for one that
ends inside a literal, number or escape (Go's scanner steps a ' ' at
the end); a number past Float's range outside a struct field is Go's
`json: cannot unmarshal number 1e400 into Go value of type float64`;
any other error returns its msg.

[Source: `std/json.xo:49`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L49)

### Patch {#Patch}

```xo
enum Patch[T] {
  Absent
  Null
  Value(v: T)
} derive Json
```

[Source: `std/json.xo:54`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L54)

#### Patch.apply_to {#Patch.apply_to}

```xo
fn (p: Patch[T]) apply_to(current: T) -> T
```

[Source: `std/json.xo:51`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L51)

#### Patch.apply_opt {#Patch.apply_opt}

```xo
fn (p: Patch[T]) apply_opt(current: T?) -> T?
```

[Source: `std/json.xo:52`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L52)

### Value {#Value}

```xo
enum Value {
  Null
  Bool(b: Bool)
  Int(n: Int)
  Num(n: Float)
  Str(s: Str)
  List(items: List[Value])
  Object(fields: List[(Str, Value)])
  Trusted(kind: Str, s: Str)
}
```

A JSON value of any shape (decision 0299; Go's decoding into `any`):
an object keeps its keys in the order of the text (each key once, at
its first position, with its last value, as `decode` reads objects),
and a number without a fraction or exponent that fits an Int is `Int`,
any other number `Num`. `-0` is the one exception: it is `Num(-0.0)`,
so a Float keeps the sign of zero and `encode` writes it `-0`, as Go's
encoding/json writes a float64 -0 (xo-lang/xo#8).

[Source: `std/json.xo:67`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L67)

#### Value.encode {#Value.encode}

```xo
fn (v: Value) encode() -> Str
```

The JSON text of v, as `encode` writes its parts (strings escaped,
numbers, objects in their order).

[Source: `std/json.xo:90`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L90)

#### Value.get {#Value.get}

```xo
fn (v: Value) get(key: Str) -> Value?
```

The value of an object's field key; None for a missing key or a value
that is not an object.

[Source: `std/json.xo:93`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L93)

### Number {#Number}

```xo
struct Number {
  text: Str
} derive Eq, Hash
```

A JSON number kept as its text (Go's json.Number, decision 0673): a
field of this type decodes a number token (not a string, unlike Go's
json.Number field; `Number?` reads null as None) with its text exactly
as written, and encodes
the text as it is, so a value too large or too precise for Int and
Float travels whole (`derive Json(via: json.Number, ...)`). Encoding
writes an empty text as 0 (Go's rule) and a text that is not a JSON
number as null (encoding cannot fail; Go returns `json: invalid number
literal`).

[Source: `std/json.xo:104`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L104)

#### Number.int {#Number.int}

```xo
fn (n: Number) int() -> Int ! DecodeErr
```

The text as an Int (Go's Int64: strconv.ParseInt's base 10 rules and
error texts, at `$`).

[Source: `std/json.xo:109`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L109)

#### Number.float {#Number.float}

```xo
fn (n: Number) float() -> Float ! DecodeErr
```

The text as a Float (Go's Float64: strconv.ParseFloat's rules and
error texts, at `$`).

[Source: `std/json.xo:112`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L112)

#### Number.display {#Number.display}

```xo
fn (n: Number) display() -> Str
```

[Source: `std/json.xo:113`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L113)

### Decoder {#Decoder}

```xo
struct Decoder {}
```

A streaming decoder of a sequence of JSON values (Go's json.Decoder,
decision 0309): bytes in, the values completed so far out; push style,
no I/O of its own.
@move_only

[Source: `std/json.xo:119`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L119)

#### Decoder.write {#Decoder.write}

```xo
fn (var d: Decoder) write(data: Bytes) -> List[Value] ! DecodeErr
```

The values the input so far completes (a number at the very end waits
for what follows it).

[Source: `std/json.xo:125`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L125)

#### Decoder.finish {#Decoder.finish}

```xo
fn (var d: Decoder) finish() -> List[Value] ! DecodeErr
```

The rest; a value that did not end is `invalid JSON: unexpected EOF`.
@moves

[Source: `std/json.xo:128`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L128)

### Token {#Token}

```xo
enum Token {
  ObjectStart
  ObjectEnd
  ArrayStart
  ArrayEnd
  Key(s: Str)
  Str(s: Str)
  Number(text: Str)
  Bool(b: Bool)
  Null
}
```

One token of a JSON text (decision 0495; Go's Decoder.Token). An object
member's name is `Key`; a number keeps its text as written.

[Source: `std/json.xo:134`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L134)

### TokenReader {#TokenReader}

```xo
struct TokenReader {}
```

A token at a time reader of a sequence of JSON values (Go's
Decoder.Token, decision 0495): pull style over bytes already in memory
(`tokens`), or push style (`write`), no I/O of its own. Strings are
unescaped as `decode` does (invalid UTF-8 and lone surrogate escapes
become U+FFFD); errors are `DecodeErr` at `$` with `decode`'s texts.
@move_only

[Source: `std/json.xo:152`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L152)

#### TokenReader.write {#TokenReader.write}

```xo
fn (var r: TokenReader) write(data: Bytes) -> List[Token] ! DecodeErr
```

The tokens the input so far completes (a number at the very end waits
for what follows it).

[Source: `std/json.xo:162`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L162)

#### TokenReader.finish {#TokenReader.finish}

```xo
fn (var r: TokenReader) finish() -> List[Token] ! DecodeErr
```

The rest; input that ends inside an array, an object or a token is
`invalid JSON: unexpected EOF`. An error found after the tokens it
returns is the next call's (of `finish` or `next`).

[Source: `std/json.xo:166`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L166)

#### TokenReader.next {#TokenReader.next}

```xo
fn (var r: TokenReader) next() -> Token? ! DecodeErr
```

The next token; None at the end of the input (or, in push style, when
the next token is not complete yet).

[Source: `std/json.xo:169`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L169)

#### TokenReader.more {#TokenReader.more}

```xo
fn (var r: TokenReader) more() -> Bool
```

Go's Decoder.More: another element or member follows in the current
array or object (false at the end of the input).

[Source: `std/json.xo:172`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L172)

#### TokenReader.offset {#TokenReader.offset}

```xo
fn (r: TokenReader) offset() -> Int
```

Go's Decoder.InputOffset: the byte offset after the last token.

[Source: `std/json.xo:174`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L174)

#### TokenReader.skip {#TokenReader.skip}

```xo
fn (var r: TokenReader) skip() -> () ! DecodeErr
```

Skips the value that starts at the next token: a scalar, or an array or
object through its end.

[Source: `std/json.xo:177`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L177)

#### TokenReader.value {#TokenReader.value}

```xo
fn (var r: TokenReader) value() -> Value ! DecodeErr
```

The value that starts at the next token, as `parse_value` reads it. A
number outside Float's range is a token whose text is kept (as Go's
Decoder.Token reads it) but it has no `Value`: value gives
parse_value's error for it.

[Source: `std/json.xo:182`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L182)

### JsonWriter {#JsonWriter}

```xo
struct JsonWriter {}
```

A writer of one JSON text a token at a time (decision 0495), in
encoding/json's forms: strings escape `"`, `\`, control characters,
U+2028 and U+2029 and invalid UTF-8 as `encode` does, and `<`, `>`, `&`
as `<`, `>`, `&` when escape_html; numbers are the
shortest form of Go's floatEncoder. Commas and colons are inserted. A
call out of order (a value where a key is due, an unclosed array at
`finish`) faults: it is a bug in the caller.
@move_only

[Source: `std/json.xo:192`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L192)

#### JsonWriter.object_start {#JsonWriter.object_start}

```xo
fn (var w: JsonWriter) object_start()
```

[Source: `std/json.xo:195`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L195)

#### JsonWriter.object_end {#JsonWriter.object_end}

```xo
fn (var w: JsonWriter) object_end()
```

[Source: `std/json.xo:196`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L196)

#### JsonWriter.array_start {#JsonWriter.array_start}

```xo
fn (var w: JsonWriter) array_start()
```

[Source: `std/json.xo:197`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L197)

#### JsonWriter.array_end {#JsonWriter.array_end}

```xo
fn (var w: JsonWriter) array_end()
```

[Source: `std/json.xo:198`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L198)

#### JsonWriter.key {#JsonWriter.key}

```xo
fn (var w: JsonWriter) key(name: Str)
```

[Source: `std/json.xo:199`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L199)

#### JsonWriter.str {#JsonWriter.str}

```xo
fn (var w: JsonWriter) str(s: Str)
```

[Source: `std/json.xo:200`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L200)

#### JsonWriter.int {#JsonWriter.int}

```xo
fn (var w: JsonWriter) int(n: Int)
```

[Source: `std/json.xo:201`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L201)

#### JsonWriter.float {#JsonWriter.float}

```xo
fn (var w: JsonWriter) float(f: Float) -> () ! DecodeErr
```

NaN and infinities are refused (Go's UnsupportedValueError).

[Source: `std/json.xo:203`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L203)

#### JsonWriter.number {#JsonWriter.number}

```xo
fn (var w: JsonWriter) number(text: Str) -> () ! DecodeErr
```

A number as written, checked against the JSON grammar.

[Source: `std/json.xo:205`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L205)

#### JsonWriter.bool {#JsonWriter.bool}

```xo
fn (var w: JsonWriter) bool(b: Bool)
```

[Source: `std/json.xo:206`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L206)

#### JsonWriter.null {#JsonWriter.null}

```xo
fn (var w: JsonWriter) null()
```

[Source: `std/json.xo:207`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L207)

#### JsonWriter.raw {#JsonWriter.raw}

```xo
fn (var w: JsonWriter) raw(text: Str) -> () ! DecodeErr
```

Go's RawMessage: a JSON text, written compacted.

[Source: `std/json.xo:209`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L209)

#### JsonWriter.value {#JsonWriter.value}

```xo
fn (var w: JsonWriter) value(v: Value) -> () ! DecodeErr
```

A Value, token by token (a Num that is NaN or infinite is refused).

[Source: `std/json.xo:211`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L211)

#### JsonWriter.finish {#JsonWriter.finish}

```xo
fn (var w: JsonWriter) finish() -> Bytes
```

The text written; every array and object must be closed. Values
written at the top level are separated by a newline (Go's Encoder).
@moves

[Source: `std/json.xo:215`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L215)

## Functions

### encode {#encode}

```xo
fn encode[T: Json](v: T, public: Bool = false) -> Bytes
```

The JSON text of v. `public: true` leaves every struct's server
fields out (decision 0719): the text a client may see.

[Source: `std/json.xo:10`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L10)

### encode_str {#encode_str}

```xo
fn encode_str[T: Json](v: T, public: Bool = false) -> Str
```

[Source: `std/json.xo:11`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L11)

### encode_indent {#encode_indent}

```xo
fn encode_indent[T: Json](v: T, prefix: Str = "", indent: Str = "  ", public: Bool = false) -> Bytes
```

Go's MarshalIndent: `encode` then `indent` (each element on its own
line, prefixed by prefix and one indent per level; `{}` and `[]` stay
as they are).

[Source: `std/json.xo:15`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L15)

### encode_indent_str {#encode_indent_str}

```xo
fn encode_indent_str[T: Json](v: T, prefix: Str = "", indent: Str = "  ", public: Bool = false) -> Str
```

[Source: `std/json.xo:16`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L16)

### indent {#indent}

```xo
fn indent(text: Str, prefix: Str = "", indent: Str = "  ") -> Str ! DecodeErr
```

Go's Indent over a JSON text: numbers and strings keep their spelling;
a text that is not JSON is the DecodeErr of `parse_value`.

[Source: `std/json.xo:19`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L19)

### compact {#compact}

```xo
fn compact(text: Str) -> Str ! DecodeErr
```

Go's Compact: the text with its insignificant whitespace removed.

[Source: `std/json.xo:21`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L21)

### html_escape {#html_escape}

```xo
fn html_escape(text: Str) -> Str
```

Go's HTMLEscape over a JSON text: `<`, `>`, `&`, U+2028 and U+2029 as
`\u003c`, `\u003e`, `\u0026`, `\u2028`, `\u2029`, so the text can sit
inside an HTML `<script>` element. Every other byte is kept.

[Source: `std/json.xo:25`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L25)

### decode {#decode}

```xo
fn decode[T: Json](data: Bytes) -> T ! DecodeErr
```

[Source: `std/json.xo:26`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L26)

### decode_str {#decode_str}

```xo
fn decode_str[T: Json](s: Str) -> T ! DecodeErr
```

[Source: `std/json.xo:27`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L27)

### decode_go {#decode_go}

```xo
fn decode_go[T: Json](data: Bytes) -> T ! DecodeErr
```

decode with Go's decoder rules (decision 0553): a null leaves a field's
zero value and a missing field takes it, as encoding/json does.

[Source: `std/json.xo:30`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L30)

### decode_go_str {#decode_go_str}

```xo
fn decode_go_str[T: Json](s: Str) -> T ! DecodeErr
```

[Source: `std/json.xo:31`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L31)

### to_value {#to_value}

```xo
fn to_value[T: Json](v: T) -> Value
```

The value of v's JSON encoding (`encode`): field names are its JSON
names (`derive Json(case:)`, decision 0277).

[Source: `std/json.xo:85`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L85)

### parse_value {#parse_value}

```xo
fn parse_value(text: Str) -> Value ! DecodeErr
```

The value of a JSON text; `DecodeErr` at `$` with `decode`'s texts.

[Source: `std/json.xo:87`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L87)

### decoder {#decoder}

```xo
fn decoder(max_value: Int = 67108864) -> Decoder
```

One value may be at most max_value bytes.

[Source: `std/json.xo:122`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L122)

### from_value {#from_value}

```xo
fn from_value[T: Json](v: Value) -> T ! DecodeErr
```

The typed value of v, as decode reads it from v's text.

[Source: `std/json.xo:130`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L130)

### token_reader {#token_reader}

```xo
fn token_reader(max_token: Int = 67108864) -> TokenReader
```

One token may be at most max_token bytes (a string or number waiting
for the rest of its text in push style).

[Source: `std/json.xo:156`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L156)

### tokens {#tokens}

```xo
fn tokens(data: Bytes) -> TokenReader
```

A reader over a whole text: `next` gives its tokens; the empty text and
white space give None at once.

[Source: `std/json.xo:159`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L159)

### json_writer {#json_writer}

```xo
fn json_writer(escape_html: Bool = true) -> JsonWriter
```

[Source: `std/json.xo:194`](https://github.com/xo-lang/xo/blob/main/std/json.xo#L194)
