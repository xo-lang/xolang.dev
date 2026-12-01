---
title: "std/cbor"
linkTitle: "cbor"
description: "RFC 8949 CBOR over a Value tree that holds the whole data model: encode with the preferred serialization (and the deterministic map order of section 4.2.1), decode definite and indefinite lengths with limits, the diagnostic notation of section 8, and the JSON bridge of section 6."
toc: true
module: "std/cbor"
source: "https://github.com/xo-lang/xo/blob/main/std/cbor.xo"
generated: "scripts/sync-content.py from `xo doc std/cbor`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Value`](#Value)
  - method [`Value.to_int`](#Value.to_int)
  - method [`Value.to_big`](#Value.to_big)
  - method [`Value.to_time`](#Value.to_time)
  - method [`Value.get`](#Value.get)
  - method [`Value.diagnostic`](#Value.diagnostic)
  - method [`Value.diagnostic_with`](#Value.diagnostic_with)
  - method [`Value.to_json`](#Value.to_json)
- type [`CborErr`](#CborErr)
  - method [`CborErr.display`](#CborErr.display)
- type [`BigConvert`](#BigConvert)
- type [`TimeFormat`](#TimeFormat)
- type [`TagRule`](#TagRule)
- type [`KeyOrder`](#KeyOrder)
- type [`Indefinite`](#Indefinite)
- type [`Encoder`](#Encoder)
  - method [`Encoder.encode`](#Encoder.encode)
  - method [`Encoder.start_indefinite`](#Encoder.start_indefinite)
  - method [`Encoder.end_indefinite`](#Encoder.end_indefinite)
  - method [`Encoder.bytes`](#Encoder.bytes)
- type [`DecodeOptions`](#DecodeOptions)
- type [`DiagBytes`](#DiagBytes)
- type [`Raw`](#Raw)
  - method [`Raw.value`](#Raw.value)
- type [`Unm`](#Unm)
- fn [`from_int`](#from_int)
- fn [`from_big`](#from_big)
- fn [`from_time_as`](#from_time_as)
- fn [`encode`](#encode)
- fn [`encode_sorted`](#encode_sorted)
- fn [`encoder`](#encoder)
- fn [`decode`](#decode)
- fn [`decode_prefix`](#decode_prefix)
- fn [`decode_with`](#decode_with)
- fn [`decode_prefix_with`](#decode_prefix_with)
- fn [`well_formed`](#well_formed)
- fn [`diagnose`](#diagnose)
- fn [`from_json`](#from_json)
- fn [`marshal`](#marshal)
- fn [`unmarshal`](#unmarshal)
- fn [`unmarshal_prefix`](#unmarshal_prefix)
- fn [`unm_new`](#unm_new)
- fn [`dec_error`](#dec_error)
- fn [`is_null`](#is_null)
- fn [`to_str`](#to_str)
- fn [`to_int`](#to_int)
- fn [`to_float`](#to_float)
- fn [`to_bool`](#to_bool)
- fn [`to_bytes`](#to_bytes)
- fn [`items`](#items)
- fn [`pairs`](#pairs)
- fn [`key_text`](#key_text)
- fn [`key_int`](#key_int)
- fn [`unknown_key`](#unknown_key)
- fn [`sorted_keys`](#sorted_keys)
- fn [`to_value`](#to_value)
- fn [`to_raw`](#to_raw)
- fn [`from_raw`](#from_raw)
- fn [`put_raw`](#put_raw)
- fn [`from_value`](#from_value)
- fn [`to_time`](#to_time)
- fn [`to_duration`](#to_duration)
- fn [`from_time`](#from_time)
- fn [`from_duration`](#from_duration)
- fn [`put_head`](#put_head)
- fn [`put_int`](#put_int)
- fn [`put_float`](#put_float)
- fn [`put_text`](#put_text)
- fn [`put_bytes`](#put_bytes)
- fn [`put_value`](#put_value)
- fn [`det_keys`](#det_keys)
- fn [`bad_arity`](#bad_arity)
- fn [`want_tag`](#want_tag)
- fn [`bad_variant`](#bad_variant)

## Types

### Value {#Value}

```xo
enum Value {
  Uint(n: UInt64)
  Nint(n: UInt64)
  ByteString(b: Bytes)
  TextString(s: Str)
  Array(items: List[Value])
  Map(pairs: List[(Value, Value)])
  Tag(num: UInt64, v: Value)
  Simple(n: Int)
  Bool(b: Bool)
  Null
  Undefined
  Float(f: Float)
}
```

A CBOR data item. Integers keep the full range of the format: `Uint(n)`
is n (0 to 2^64-1) and `Nint(n)` is -1-n (-1 down to -2^64), so
`Nint(0)` is -1. A map keeps its pairs in order, with any key. `Simple(n)`
is a simple value other than false, true, null and undefined (n is 0 to
19 or 32 to 255). A decoded half, single or double float is a `Float`;
`encode` writes the shortest of the three that holds the value.

[Source: `std/cbor.xo:16`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L16)

#### Value.to_int {#Value.to_int}

```xo
fn (v: Value) to_int() -> Int?
```

The Int an item holds: Uint or Nint within Int's range; None for any
other item or a value past Int.

[Source: `std/cbor.xo:57`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L57)

#### Value.to_big {#Value.to_big}

```xo
fn (v: Value) to_big() -> big.BigInt?
```

The integer of an unsigned, negative or bignum (tag 2 or 3 on a byte
string) item, of any size (decoding to big.Int, BigIntDecodeValue,
IntDecConvertSignedOrBigInt); None for anything else. Self-described
CBOR tags (55799) around it are skipped, as fxamacker skips them.

[Source: `std/cbor.xo:76`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L76)

#### Value.to_time {#Value.to_time}

```xo
fn (v: Value) to_time(rule: TagRule = TagRule.Optional, bytes: Bool = false) -> Time ! CborErr
```

The time of a CBOR time item (decoding into time.Time): RFC 3339 text,
or seconds as an integer or float, under `rule`; `bytes` also reads a
byte string of RFC 3339 text (ByteStringToTimeAllowed). Null is the
epoch, as Go's zero Time. Self-described CBOR tags (55799) around it are
skipped; seconds as a float keep the fraction to the nanosecond
truncated, as fxamacker's math.Modf does. Go's error texts (`wrong tag
number for time.Time, got 2, expect 0 or 1`, `cannot unmarshal byte
string into Go value of type time.Time`, `cannot set X for time.Time:
parsing time ...`, `... (N overflows Go's int64)`).

[Source: `std/cbor.xo:116`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L116)

#### Value.get {#Value.get}

```xo
fn (v: Value) get(key: Str) -> Value?
```

The value in a map with a text key; None for a missing key or a value
that is not a map.

[Source: `std/cbor.xo:120`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L120)

#### Value.diagnostic {#Value.diagnostic}

```xo
fn (v: Value) diagnostic() -> Str
```

RFC 8949 Section 8: integers in decimal, byte strings as h'0102', text in
double quotes with JSON escapes (non ASCII as \uXXXX), arrays `[1, 2]`,
maps `{1: 2}`, tags `N(item)`, `simple(N)`, `true`, `false`, `null`,
`undefined`, and floats with a decimal point or exponent (`1.0`, `1.5e+300`,
`NaN`, `Infinity`, `-Infinity`; ES6 number text). An indefinite length item
is written as its definite value.

[Source: `std/cbor.xo:231`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L231)

#### Value.diagnostic_with {#Value.diagnostic_with}

```xo
fn (v: Value) diagnostic_with(bytes: DiagBytes) -> Str
```

`diagnostic` with byte strings written as `bytes` says.

[Source: `std/cbor.xo:253`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L253)

#### Value.to_json {#Value.to_json}

```xo
fn (v: Value) to_json() -> json.Value ! CborErr
```

RFC 8949 Section 6.2, the item as JSON: integers and floats as numbers
(a float without a fraction stays a float; a Nint or Uint past Int is
a number text through Float), byte strings as base64url text without
padding, text as text, `Null` and `Undefined` as null, `true` and `false`,
arrays, maps with text, integer, float, bool or null keys as objects (the
key's text), tags dropped (their content kept), `Simple(n)` as the text
`simple(n)`. NaN and infinity are `Invalid`, as is a map key that is
not one of those kinds.

[Source: `std/cbor.xo:263`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L263)

### CborErr {#CborErr}

```xo
open enum CborErr {
  Truncated
  Syntax(msg: Str)
  Invalid(msg: Str)
  Limit(msg: Str)
  Type(msg: Str)
}
```

`Truncated`: the data ends inside an item. `Syntax`: not well formed
(a reserved additional information, a break outside an indefinite item,
an indefinite string with a chunk of another kind or an indefinite
chunk, an odd number of items in an indefinite map, a simple value below
32 written in two bytes). `Invalid`: well formed but refused (text that
is not UTF-8, a repeated map key when `reject_dup_keys` is set, data after
the item, a `Simple` or float that cannot be written). `Limit`: more
nesting than max_depth, or an item larger than the data.

[Source: `std/cbor.xo:39`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L39)

#### CborErr.display {#CborErr.display}

```xo
fn (e: CborErr) display() -> Str
```

[Source: `std/cbor.xo:49`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L49)

### BigConvert {#BigConvert}

```xo
enum BigConvert {
  Shortest
  None
  Reject
}
```

How `from_big` writes an integer (fxamacker's BigIntConvertMode).

[Source: `std/cbor.xo:60`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L60)

### TimeFormat {#TimeFormat}

```xo
enum TimeFormat {
  Unix
  UnixMicro
  UnixDynamic
  Rfc3339
  Rfc3339Nano
}
```

How `from_time_as` writes a Time (fxamacker's TimeMode).

[Source: `std/cbor.xo:79`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L79)

### TagRule {#TagRule}

```xo
enum TagRule {
  Ignored
  Optional
  Required
}
```

Whether a time must, may or must not carry its tag (fxamacker's
DecTagMode).

[Source: `std/cbor.xo:98`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L98)

### KeyOrder {#KeyOrder}

```xo
enum KeyOrder {
  Unsorted
  Bytewise
  LengthFirst
}
```

The order of map keys `encode_sorted` writes (fxamacker's SortMode):
`Bytewise` is `encode`'s deterministic order (RFC 8949 4.2.1, CTAP2's
and Core Deterministic's); `LengthFirst` RFC 7049 3.9's Canonical
CBOR, the shorter encoded key first and keys of one length bytewise.

[Source: `std/cbor.xo:133`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L133)

### Indefinite {#Indefinite}

```xo
enum Indefinite {
  ByteString
  TextString
  Array
  Map
}
```

The kind of an indefinite length item an `Encoder` opens.

[Source: `std/cbor.xo:144`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L144)

### Encoder {#Encoder}

```xo
struct Encoder {
  out: BytesBuilder
  open: List[Indefinite]
  order: KeyOrder
}
```

A CBOR stream writer (fxamacker's Encoder): `encode` appends an item;
`start_indefinite` opens an indefinite length string, array or map
whose items (for a string, definite chunks of its own type) the next
`encode` calls write, and `end_indefinite` writes its break. `bytes`
is everything written. Make one with `encoder`.

[Source: `std/cbor.xo:156`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L156)

#### Encoder.encode {#Encoder.encode}

```xo
fn (var e: Encoder) encode(v: Value) -> () ! CborErr
```

Appends v; inside an indefinite string, v must be a string of its type
(`Type`: `cannot encode item type ... for indefinite-length text
string`, as Go).

[Source: `std/cbor.xo:167`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L167)

#### Encoder.start_indefinite {#Encoder.start_indefinite}

```xo
fn (var e: Encoder) start_indefinite(kind: Indefinite)
```

[Source: `std/cbor.xo:169`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L169)

#### Encoder.end_indefinite {#Encoder.end_indefinite}

```xo
fn (var e: Encoder) end_indefinite() -> () ! CborErr
```

`Invalid` outside an indefinite item (Go's `cannot encode "break" code
outside indefinite length values`).

[Source: `std/cbor.xo:173`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L173)

#### Encoder.bytes {#Encoder.bytes}

```xo
fn (e: Encoder) bytes() -> Bytes
```

[Source: `std/cbor.xo:175`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L175)

### DecodeOptions {#DecodeOptions}

```xo
struct DecodeOptions {
  max_depth: Int = 128
  reject_dup_keys: Bool = false
  max_array_elements: Int = 0
  max_map_pairs: Int = 0
  reject_indefinite: Bool = false
  reject_tags: Bool = false
  reject_nan: Bool = false
  reject_inf: Bool = false
  rejected_simple: List[Int] = []
  reject_bignum: Bool = false
}
```

What `decode_with` accepts (fxamacker's DecOptions). The defaults are
`decode`'s: every count, indefinite lengths, tags, NaN, infinity and
simple values. A count of 0 or less is no limit but the data's length;
above 0, an array of more elements or a map of more pairs is `Limit`
(`exceeded max number of elements N for CBOR array`, `... key-value
pairs N for CBOR map`), found at a definite head before its items are
read. The rest are `Invalid` with fxamacker's texts: `indefinite-length
array isn't allowed` (`byte string`, `UTF-8 text string`, `map`), `CBOR
tag isn't allowed`, `data item of cbor type primitives is not accepted
by protocol: floating-point NaN` (`floating-point infinity`, `simple
value N is not recognized`). `rejected_simple` takes 0 to 23 (20 to 23
are false, true, null and undefined) and 32 to 255; 24 to 31 is
`Invalid` (`cannot set analog for reserved simple value N`) whatever
the data. The first refused item in data order is the error.

[Source: `std/cbor.xo:200`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L200)

### DiagBytes {#DiagBytes}

```xo
enum DiagBytes {
  Base16
  Base32
  Base32Hex
  Base64
}
```

How `diagnostic_with` writes byte strings (fxamacker's
ByteStringEncoding, RFC 8949 8 and 8610 G.2): `h'..'` base16, `b32'..'`
base32, `h32'..'` base32hex, `b64'..'` base64url, all unpadded.

[Source: `std/cbor.xo:245`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L245)

### Raw {#Raw}

```xo
struct Raw {
  bytes: Bytes
}
```

An item kept as its encoding (fxamacker's RawMessage): a derived
struct's `cbor.Raw` field holds the item's bytes undecoded, and
`marshal` writes them as they are (empty bytes as null). Decoding goes
through the `Value` tree, so the bytes are the item in the preferred
serialization (definite lengths, shortest heads), where Go keeps the
input's own bytes.

[Source: `std/cbor.xo:278`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L278)

#### Raw.value {#Raw.value}

```xo
fn (r: Raw) value() -> Value ! CborErr
```

The item the bytes hold.

[Source: `std/cbor.xo:283`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L283)

### Unm {#Unm}

```xo
struct Unm {
  strict: Bool
  err: CborErr?
}
```

The state of one `unmarshal`: the first type mismatch is kept and the
decode goes on (fxamacker's UnmarshalTypeError); `strict` makes a map
key no field names an error.

[Source: `std/cbor.xo:288`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L288)

## Functions

### from_int {#from_int}

```xo
fn from_int(n: Int) -> Value
```

The value of `n` as an Int-valued item: `Uint(n)` for n >= 0, `Nint(-1-n)`
below.

[Source: `std/cbor.xo:53`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L53)

### from_big {#from_big}

```xo
fn from_big(n: big.BigInt, convert: BigConvert = BigConvert.Shortest) -> Value ! CborErr
```

n as CBOR (encoding a big.Int).

[Source: `std/cbor.xo:70`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L70)

### from_time_as {#from_time_as}

```xo
fn from_time_as(t: Time, format: TimeFormat, tag: Bool = false) -> Value
```

t as CBOR in `format`; `tag` wraps it in tag 0 (text) or 1 (a number),
as EncTagRequired does.

[Source: `std/cbor.xo:94`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L94)

### encode {#encode}

```xo
fn encode(v: Value, deterministic: Bool = false) -> Bytes ! CborErr
```

Encodes v with the preferred serialization (shortest integer heads, the
shortest float that holds the value, definite lengths). With
`deterministic` (RFC 8949 Section 4.2.1) the pairs of every map are
sorted bytewise by the encoding of the key. `Invalid` for a `Simple`
that is not 0 to 19 or 32 to 255.

[Source: `std/cbor.xo:127`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L127)

### encode_sorted {#encode_sorted}

```xo
fn encode_sorted(v: Value, order: KeyOrder) -> Bytes ! CborErr
```

`encode` with the map key order `order` (SortMode, CanonicalEncOptions
with LengthFirst, CTAP2EncOptions with Bytewise).

[Source: `std/cbor.xo:141`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L141)

### encoder {#encoder}

```xo
fn encoder(order: KeyOrder = KeyOrder.Unsorted) -> Encoder
```

[Source: `std/cbor.xo:162`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L162)

### decode {#decode}

```xo
fn decode(data: Bytes, max_depth: Int = 128, reject_dup_keys: Bool = false) -> Value ! CborErr
```

One data item; nothing may follow it. `max_depth` bounds the nesting of
arrays, maps and tags; with `reject_dup_keys` a map with a repeated key
is `Invalid`.

[Source: `std/cbor.xo:180`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L180)

### decode_prefix {#decode_prefix}

```xo
fn decode_prefix(data: Bytes, max_depth: Int = 128, reject_dup_keys: Bool = false) -> (Value, Int) ! CborErr
```

The first item of data and the number of bytes it takes; what follows is
left for the caller (a CBOR sequence, RFC 8742).

[Source: `std/cbor.xo:184`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L184)

### decode_with {#decode_with}

```xo
fn decode_with(data: Bytes, opts: DecodeOptions) -> Value ! CborErr
```

`decode` with opts: one data item, nothing after it.

[Source: `std/cbor.xo:216`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L216)

### decode_prefix_with {#decode_prefix_with}

```xo
fn decode_prefix_with(data: Bytes, opts: DecodeOptions) -> (Value, Int) ! CborErr
```

`decode_prefix` with opts.

[Source: `std/cbor.xo:219`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L219)

### well_formed {#well_formed}

```xo
fn well_formed(data: Bytes, max_depth: Int = 128) -> Bool
```

Whether data is exactly one well formed item (no UTF-8 or duplicate key
check), as RFC 8949 Section 5.3.1 defines it.

[Source: `std/cbor.xo:223`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L223)

### diagnose {#diagnose}

```xo
fn diagnose(data: Bytes) -> Str ! CborErr
```

fxamacker's Diagnose: the diagnostic notation of the one item in data,
read from its bytes, so an indefinite length keeps its mark as RFC 8949
Section 8.1 writes it: `[_ 1, 2]`, `{_ "a": 1}`, `(_ h'01', h'02')` for
the chunks of a string, `''_` and `""_` for one with none. Otherwise as
`diagnostic`. The errors are `decode`'s, and `Type` for tag 2 or 3 over
anything but a byte string (`tag number 2 must be followed by byte
string, got positive integer`).

[Source: `std/cbor.xo:240`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L240)

### from_json {#from_json}

```xo
fn from_json(j: json.Value) -> Value
```

RFC 8949 Section 6.1, the JSON value as an item: Null, Bool, Int as Uint
or Nint, Num as Float, Str as TextString, List as Array, Object as Map
with text keys. A `Trusted` value is its text.

[Source: `std/cbor.xo:268`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L268)

### marshal {#marshal}

```xo
fn marshal[T: Cbor](v: T, deterministic: Bool = true) -> Bytes ! CborErr
```

Decoded into a struct that derives Cbor, by the types of its fields.
The call is compiled as a call of the function `derive Cbor` generates
for T. `deterministic` sorts map keys (section 4.2.1).

[Source: `std/cbor.xo:296`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L296)

### unmarshal {#unmarshal}

```xo
fn unmarshal[T: Cbor](data: Bytes, strict: Bool = false, max_depth: Int = 128) -> T ! CborErr
```

`data` (exactly one item) decoded into T.

[Source: `std/cbor.xo:299`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L299)

### unmarshal_prefix {#unmarshal_prefix}

```xo
fn unmarshal_prefix[T: Cbor](data: Bytes, strict: Bool = false, max_depth: Int = 128) -> (T, Int) ! CborErr
```

The first item of `data` decoded into T, and the bytes it used.

[Source: `std/cbor.xo:302`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L302)

### unm_new {#unm_new}

```xo
fn unm_new(strict: Bool) -> Unm
```

[Source: `std/cbor.xo:305`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L305)

### dec_error {#dec_error}

```xo
fn dec_error(st: Unm) -> CborErr?
```

[Source: `std/cbor.xo:306`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L306)

### is_null {#is_null}

```xo
fn is_null(v: Value) -> Bool
```

[Source: `std/cbor.xo:307`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L307)

### to_str {#to_str}

```xo
fn to_str(v: Value, var st: Unm) -> (Bool, Str)
```

[Source: `std/cbor.xo:308`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L308)

### to_int {#to_int}

```xo
fn to_int(v: Value, var st: Unm) -> (Bool, Int)
```

[Source: `std/cbor.xo:309`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L309)

### to_float {#to_float}

```xo
fn to_float(v: Value, var st: Unm) -> (Bool, Float)
```

[Source: `std/cbor.xo:310`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L310)

### to_bool {#to_bool}

```xo
fn to_bool(v: Value, var st: Unm) -> (Bool, Bool)
```

[Source: `std/cbor.xo:311`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L311)

### to_bytes {#to_bytes}

```xo
fn to_bytes(v: Value, var st: Unm) -> (Bool, Bytes)
```

[Source: `std/cbor.xo:312`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L312)

### items {#items}

```xo
fn items(v: Value, want: Str, var st: Unm) -> (Bool, List[Value])
```

[Source: `std/cbor.xo:313`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L313)

### pairs {#pairs}

```xo
fn pairs(v: Value, want: Str, var st: Unm) -> (Bool, List[(Value, Value)])
```

[Source: `std/cbor.xo:314`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L314)

### key_text {#key_text}

```xo
fn key_text(k: Value) -> Str?
```

[Source: `std/cbor.xo:315`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L315)

### key_int {#key_int}

```xo
fn key_int(k: Value) -> Int?
```

[Source: `std/cbor.xo:316`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L316)

### unknown_key {#unknown_key}

```xo
fn unknown_key(var st: Unm, want: Str, k: Value)
```

[Source: `std/cbor.xo:317`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L317)

### sorted_keys {#sorted_keys}

```xo
fn sorted_keys(keys: List[Str]) -> List[Str]
```

[Source: `std/cbor.xo:318`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L318)

### to_value {#to_value}

```xo
fn to_value(v: Value, var st: Unm) -> (Bool, Value)
```

[Source: `std/cbor.xo:319`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L319)

### to_raw {#to_raw}

```xo
fn to_raw(v: Value, var st: Unm) -> (Bool, Raw)
```

[Source: `std/cbor.xo:320`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L320)

### from_raw {#from_raw}

```xo
fn from_raw(r: Raw) -> Value
```

[Source: `std/cbor.xo:321`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L321)

### put_raw {#put_raw}

```xo
fn put_raw(var out: BytesBuilder, r: Raw) -> () ! CborErr
```

[Source: `std/cbor.xo:322`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L322)

### from_value {#from_value}

```xo
fn from_value(v: Value) -> Value
```

[Source: `std/cbor.xo:323`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L323)

### to_time {#to_time}

```xo
fn to_time(v: Value, var st: Unm) -> (Bool, Time)
```

[Source: `std/cbor.xo:324`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L324)

### to_duration {#to_duration}

```xo
fn to_duration(v: Value, var st: Unm) -> (Bool, Duration)
```

[Source: `std/cbor.xo:325`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L325)

### from_time {#from_time}

```xo
fn from_time(t: Time) -> Value
```

[Source: `std/cbor.xo:326`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L326)

### from_duration {#from_duration}

```xo
fn from_duration(d: Duration) -> Value
```

[Source: `std/cbor.xo:327`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L327)

### put_head {#put_head}

```xo
fn put_head(var out: BytesBuilder, major: Int, n: Int)
```

[Source: `std/cbor.xo:330`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L330)

### put_int {#put_int}

```xo
fn put_int(var out: BytesBuilder, n: Int)
```

[Source: `std/cbor.xo:331`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L331)

### put_float {#put_float}

```xo
fn put_float(var out: BytesBuilder, f: Float)
```

[Source: `std/cbor.xo:332`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L332)

### put_text {#put_text}

```xo
fn put_text(var out: BytesBuilder, s: Str)
```

[Source: `std/cbor.xo:333`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L333)

### put_bytes {#put_bytes}

```xo
fn put_bytes(var out: BytesBuilder, b: Bytes)
```

[Source: `std/cbor.xo:334`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L334)

### put_value {#put_value}

```xo
fn put_value(var out: BytesBuilder, v: Value, deterministic: Bool) -> () ! CborErr
```

[Source: `std/cbor.xo:335`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L335)

### det_keys {#det_keys}

```xo
fn det_keys(keys: List[Str]) -> List[Str]
```

[Source: `std/cbor.xo:336`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L336)

### bad_arity {#bad_arity}

```xo
fn bad_arity(var st: Unm, want: Str, got: Int, need: Int)
```

[Source: `std/cbor.xo:337`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L337)

### want_tag {#want_tag}

```xo
fn want_tag(v: Value, n: Int, rule: Str, want: Str, var st: Unm) -> (Bool, Value)
```

[Source: `std/cbor.xo:338`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L338)

### bad_variant {#bad_variant}

```xo
fn bad_variant(var st: Unm, want: Str, got: Str)
```

[Source: `std/cbor.xo:339`](https://github.com/xo-lang/xo/blob/main/std/cbor.xo#L339)
