---
title: "std/asn1"
linkTitle: "asn1"
description: "ASN.1 DER as a value tree with Go's encoding/asn1 rules (asn1.go and marshal.go of go1.26.1): parse reads one DER value as strictly as Go's Unmarshal (minimal integers, lengths and tags, no indefinite lengths, the character sets of each string type, Go's time formats, OID arcs below 2^31), and der writes Go's Marshal encoding."
toc: true
module: "std/asn1"
source: "https://github.com/xo-lang/xo/blob/main/std/asn1.xo"
generated: "scripts/sync-content.py from `xo doc std/asn1`; edit the doc comments in the Xo repo, not this file"
---
47 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`TAG_BOOL`](#TAG_BOOL)
- const [`TAG_INT`](#TAG_INT)
- const [`TAG_BIT_STRING`](#TAG_BIT_STRING)
- const [`TAG_OCTET_STRING`](#TAG_OCTET_STRING)
- const [`TAG_NULL`](#TAG_NULL)
- const [`TAG_OID`](#TAG_OID)
- const [`TAG_ENUM`](#TAG_ENUM)
- const [`TAG_UTF8`](#TAG_UTF8)
- const [`TAG_SEQUENCE`](#TAG_SEQUENCE)
- const [`TAG_SET`](#TAG_SET)
- const [`TAG_NUMERIC`](#TAG_NUMERIC)
- const [`TAG_PRINTABLE`](#TAG_PRINTABLE)
- const [`TAG_T61`](#TAG_T61)
- const [`TAG_IA5`](#TAG_IA5)
- const [`TAG_UTC_TIME`](#TAG_UTC_TIME)
- const [`TAG_GENERALIZED_TIME`](#TAG_GENERALIZED_TIME)
- const [`TAG_BMP`](#TAG_BMP)
- const [`KIND_ANY`](#KIND_ANY)
- const [`KIND_BOOL`](#KIND_BOOL)
- const [`KIND_INT`](#KIND_INT)
- const [`KIND_BIT_STRING`](#KIND_BIT_STRING)
- const [`KIND_BYTES`](#KIND_BYTES)
- const [`KIND_OID`](#KIND_OID)
- const [`KIND_ENUM`](#KIND_ENUM)
- const [`KIND_SEQUENCE`](#KIND_SEQUENCE)
- const [`KIND_STR`](#KIND_STR)
- const [`KIND_TIME`](#KIND_TIME)
- type [`Value`](#Value)
  - method [`Value.bit_at`](#Value.bit_at)
  - method [`Value.tagged_as`](#Value.tagged_as)
  - method [`Value.der`](#Value.der)
  - method [`Value.to_bool`](#Value.to_bool)
  - method [`Value.to_int`](#Value.to_int)
  - method [`Value.to_big`](#Value.to_big)
  - method [`Value.to_bytes`](#Value.to_bytes)
  - method [`Value.to_oid`](#Value.to_oid)
  - method [`Value.to_bit_string`](#Value.to_bit_string)
  - method [`Value.to_str`](#Value.to_str)
  - method [`Value.to_time`](#Value.to_time)
  - method [`Value.to_civil`](#Value.to_civil)
  - method [`Value.to_enumerated`](#Value.to_enumerated)
  - method [`Value.with_field`](#Value.with_field)
- type [`Class`](#Class)
- type [`Oid`](#Oid)
  - method [`Oid.display`](#Oid.display)
- type [`Asn1Err`](#Asn1Err)
  - method [`Asn1Err.display`](#Asn1Err.display)
- type [`BitString`](#BitString)
  - method [`BitString.at`](#BitString.at)
  - method [`BitString.right_align`](#BitString.right_align)
- type [`Field`](#Field)
- type [`FieldReader`](#FieldReader)
  - method [`FieldReader.rest`](#FieldReader.rest)
  - method [`FieldReader.done`](#FieldReader.done)
  - method [`FieldReader.last`](#FieldReader.last)
  - method [`FieldReader.open`](#FieldReader.open)
  - method [`FieldReader.open_list`](#FieldReader.open_list)
  - method [`FieldReader.next`](#FieldReader.next)
  - method [`FieldReader.need`](#FieldReader.need)
- type [`Enumerated`](#Enumerated)
- type [`RawContent`](#RawContent)
- fn [`parse`](#parse)
- fn [`parse_prefix`](#parse_prefix)
- fn [`oid`](#oid)
- fn [`right_align`](#right_align)
- fn [`field`](#field)
- fn [`field_reader`](#field_reader)
- fn [`enum_value`](#enum_value)
- fn [`civil_value`](#civil_value)
- fn [`marshal`](#marshal)
- fn [`unmarshal`](#unmarshal)
- fn [`unmarshal_prefix`](#unmarshal_prefix)
- fn [`int_value`](#int_value)
- fn [`bit_string_value`](#bit_string_value)
- fn [`str_value`](#str_value)
- fn [`time_value`](#time_value)
- fn [`raw_struct`](#raw_struct)

## Constants

### TAG_BOOL {#TAG_BOOL}

```xo
pub const TAG_BOOL: Int = 1
```

The universal tag numbers (Go's TagBoolean and the rest).

[Source: `std/asn1.xo:78`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L78)

### TAG_INT {#TAG_INT}

```xo
pub const TAG_INT: Int = 2
```

[Source: `std/asn1.xo:79`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L79)

### TAG_BIT_STRING {#TAG_BIT_STRING}

```xo
pub const TAG_BIT_STRING: Int = 3
```

[Source: `std/asn1.xo:80`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L80)

### TAG_OCTET_STRING {#TAG_OCTET_STRING}

```xo
pub const TAG_OCTET_STRING: Int = 4
```

[Source: `std/asn1.xo:81`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L81)

### TAG_NULL {#TAG_NULL}

```xo
pub const TAG_NULL: Int = 5
```

[Source: `std/asn1.xo:82`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L82)

### TAG_OID {#TAG_OID}

```xo
pub const TAG_OID: Int = 6
```

[Source: `std/asn1.xo:83`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L83)

### TAG_ENUM {#TAG_ENUM}

```xo
pub const TAG_ENUM: Int = 10
```

[Source: `std/asn1.xo:84`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L84)

### TAG_UTF8 {#TAG_UTF8}

```xo
pub const TAG_UTF8: Int = 12
```

[Source: `std/asn1.xo:85`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L85)

### TAG_SEQUENCE {#TAG_SEQUENCE}

```xo
pub const TAG_SEQUENCE: Int = 16
```

[Source: `std/asn1.xo:86`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L86)

### TAG_SET {#TAG_SET}

```xo
pub const TAG_SET: Int = 17
```

[Source: `std/asn1.xo:87`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L87)

### TAG_NUMERIC {#TAG_NUMERIC}

```xo
pub const TAG_NUMERIC: Int = 18
```

[Source: `std/asn1.xo:88`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L88)

### TAG_PRINTABLE {#TAG_PRINTABLE}

```xo
pub const TAG_PRINTABLE: Int = 19
```

[Source: `std/asn1.xo:89`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L89)

### TAG_T61 {#TAG_T61}

```xo
pub const TAG_T61: Int = 20
```

[Source: `std/asn1.xo:90`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L90)

### TAG_IA5 {#TAG_IA5}

```xo
pub const TAG_IA5: Int = 22
```

[Source: `std/asn1.xo:91`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L91)

### TAG_UTC_TIME {#TAG_UTC_TIME}

```xo
pub const TAG_UTC_TIME: Int = 23
```

[Source: `std/asn1.xo:92`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L92)

### TAG_GENERALIZED_TIME {#TAG_GENERALIZED_TIME}

```xo
pub const TAG_GENERALIZED_TIME: Int = 24
```

[Source: `std/asn1.xo:93`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L93)

### TAG_BMP {#TAG_BMP}

```xo
pub const TAG_BMP: Int = 30
```

[Source: `std/asn1.xo:94`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L94)

### KIND_ANY {#KIND_ANY}

```xo
pub const KIND_ANY: Int = 0
```

The kind of a field: the universal tag of its type as Go's
getUniversalType gives it (KIND_STR for every string type, KIND_TIME
for both time types, KIND_SEQUENCE for a struct or a list), or
KIND_ANY for a field that takes any value as written (Go's RawValue).

[Source: `std/asn1.xo:885`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L885)

### KIND_BOOL {#KIND_BOOL}

```xo
pub const KIND_BOOL: Int = 1
```

[Source: `std/asn1.xo:886`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L886)

### KIND_INT {#KIND_INT}

```xo
pub const KIND_INT: Int = 2
```

[Source: `std/asn1.xo:887`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L887)

### KIND_BIT_STRING {#KIND_BIT_STRING}

```xo
pub const KIND_BIT_STRING: Int = 3
```

[Source: `std/asn1.xo:888`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L888)

### KIND_BYTES {#KIND_BYTES}

```xo
pub const KIND_BYTES: Int = 4
```

[Source: `std/asn1.xo:889`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L889)

### KIND_OID {#KIND_OID}

```xo
pub const KIND_OID: Int = 6
```

[Source: `std/asn1.xo:890`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L890)

### KIND_ENUM {#KIND_ENUM}

```xo
pub const KIND_ENUM: Int = 10
```

[Source: `std/asn1.xo:891`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L891)

### KIND_SEQUENCE {#KIND_SEQUENCE}

```xo
pub const KIND_SEQUENCE: Int = 16
```

[Source: `std/asn1.xo:892`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L892)

### KIND_STR {#KIND_STR}

```xo
pub const KIND_STR: Int = 19
```

[Source: `std/asn1.xo:893`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L893)

### KIND_TIME {#KIND_TIME}

```xo
pub const KIND_TIME: Int = 23
```

[Source: `std/asn1.xo:894`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L894)

## Types

### Value {#Value}

```xo
pub enum Value {
  Bool(v: Bool)
  Int(v: big.BigInt)
  BitString(bytes: Bytes, bit_len: Int)
  OctetString(v: Bytes)
  Null
  Oid(v: Oid)
  Enumerated(v: Int)
  Utf8(s: Str)
  Printable(s: Str)
  Ia5(s: Str)
  Numeric(s: Str)
  T61(s: Str)
  Bmp(s: Str)
  UtcTime(t: Time)
  GeneralizedTime(t: Time)
  WideTime(c: time.Civil, generalized: Bool)
  Sequence(items: List[Value])
  Set(items: List[Value])
  Tagged(class: Class, tag: Int, explicit: Bool, v: Value)
  Raw(class: Class, tag: Int, constructed: Bool, bytes: Bytes)
}
```

One ASN.1 value. A universal type std/asn1 knows is its own variant;
a context specific, application or private tag, a constructed string,
a NULL with contents, and a universal tag it does not know stay `Raw`
(DER does not say whether a context specific tag is explicit:
`tagged_as` reads one when the schema says, as Go's `explicit` tag).
`BitString`'s bytes hold bit_len bits, the first in the high bit.
Times are instants; der writes them in UTC with `Z`, as DER requires.
A valid time outside what a `Time` holds (the years 1678 to 2261) is
`WideTime`: its wall clock and offset as written, `generalized` for a
GeneralizedTime (decision 0614); der writes it as the in range ones.

[Source: `std/asn1.xo:21`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L21)

#### Value.bit_at {#Value.bit_at}

```xo
pub fn (v: Value) bit_at(i: Int) -> Int
```

Bit i of a BIT STRING value, the first bit 0 (Go's BitString.At); 0 out
of range or for any other value.

[Source: `std/asn1.xo:168`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L168)

#### Value.tagged_as {#Value.tagged_as}

```xo
pub fn (v: Value) tagged_as(explicit: Bool, tag: Int = -1, constructed: Bool = false) -> Value ! Asn1Err
```

A `Raw` context specific (or application, or private) value read as the
schema says: explicit holds one DER value inside, implicit is the
universal type `tag` with the raw value's contents (Go's `explicit` and
default implicit field tags). Any other value is an error.

[Source: `std/asn1.xo:194`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L194)

#### Value.der {#Value.der}

```xo
pub fn (v: Value) der() -> Bytes ! Asn1Err
```

The DER encoding of v (Go's Marshal): integers minimal, a SET's
elements in the order of their encodings, times in UTC.

[Source: `std/asn1.xo:213`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L213)

#### Value.to_bool {#Value.to_bool}

```xo
pub fn (v: Value) to_bool() -> Bool
```

A BOOLEAN field's value.

[Source: `std/asn1.xo:1158`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1158)

#### Value.to_int {#Value.to_int}

```xo
pub fn (v: Value) to_int() -> Int ! Asn1Err
```

An INTEGER or ENUMERATED field's value as an Int; a larger one is Go's
`integer too large`.

[Source: `std/asn1.xo:1167`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1167)

#### Value.to_big {#Value.to_big}

```xo
pub fn (v: Value) to_big() -> big.BigInt
```

An INTEGER field's value as a BigInt.

[Source: `std/asn1.xo:1179`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1179)

#### Value.to_bytes {#Value.to_bytes}

```xo
pub fn (v: Value) to_bytes() -> Bytes
```

An OCTET STRING field's bytes.

[Source: `std/asn1.xo:1188`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1188)

#### Value.to_oid {#Value.to_oid}

```xo
pub fn (v: Value) to_oid() -> Oid
```

An OBJECT IDENTIFIER field's value.

[Source: `std/asn1.xo:1196`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1196)

#### Value.to_bit_string {#Value.to_bit_string}

```xo
pub fn (v: Value) to_bit_string() -> BitString
```

A BIT STRING field's value.

[Source: `std/asn1.xo:1204`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1204)

#### Value.to_str {#Value.to_str}

```xo
pub fn (v: Value) to_str() -> Str
```

A string field's text, whatever string type it was written as.

[Source: `std/asn1.xo:1212`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1212)

#### Value.to_time {#Value.to_time}

```xo
pub fn (v: Value) to_time() -> Time ! Asn1Err
```

A time field's instant; a time outside the years a Time holds (1678 to
2261) is an error here, where Go reads it: a `time.Civil` field reads
any year (decision 0614; RFC 5280 writes 99991231235959Z for "never").

[Source: `std/asn1.xo:1227`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1227)

#### Value.to_civil {#Value.to_civil}

```xo
pub fn (v: Value) to_civil() -> time.Civil
```

A time field's wall clock in UTC for a `time.Civil` field: any year a
UTCTime or GeneralizedTime can write (decision 0614).

[Source: `std/asn1.xo:1238`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1238)

#### Value.to_enumerated {#Value.to_enumerated}

```xo
pub fn (v: Value) to_enumerated() -> Enumerated
```

An ENUMERATED field's value.

[Source: `std/asn1.xo:1271`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1271)

#### Value.with_field {#Value.with_field}

```xo
pub fn (v: Value) with_field(f: Field) -> Value ! Asn1Err
```

v, a field's value, under f's options as Go's makeField writes it: a
struct (a Sequence) with `set` keeps its order under the SET tag, and
a tag wraps it explicitly or replaces its own (context specific, or
application or private).

[Source: `std/asn1.xo:1361`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1361)

### Class {#Class}

```xo
pub enum Class {
  Universal
  Application
  ContextSpecific
  Private
}
```

The class bits of a tag.

[Source: `std/asn1.xo:45`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L45)

### Oid {#Oid}

```xo
pub struct Oid {
  pub arcs: List[Int]
} derive Eq, Ord, Hash
```

An OBJECT IDENTIFIER; displays dotted, as Go's ObjectIdentifier.String.

[Source: `std/asn1.xo:53`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L53)

#### Oid.display {#Oid.display}

```xo
pub fn (o: Oid) display() -> Str
```

[Source: `std/asn1.xo:75`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L75)

### Asn1Err {#Asn1Err}

```xo
pub open enum Asn1Err {
  Syntax(msg: Str)
  Structure(msg: Str)
  Invalid(msg: Str)
}
```

Go's errors: `Syntax` is SyntaxError (`asn1: syntax error: MSG`),
`Structure` is StructuralError (`asn1: structure error: MSG`), and
`Invalid` an error Go makes with its own text (invalid UTF-8, a bad
BMPString, a time that is not in DER's form), shown as is.

[Source: `std/asn1.xo:61`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L61)

#### Asn1Err.display {#Asn1Err.display}

```xo
pub fn (e: Asn1Err) display() -> Str
```

[Source: `std/asn1.xo:67`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L67)

### BitString {#BitString}

```xo
pub struct BitString {
  pub bytes: Bytes
  pub bit_len: Int
} derive Eq
```

A BIT STRING field (Go's BitString): bit_len bits, the first in the
high bit of bytes[0].

[Source: `std/asn1.xo:870`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L870)

#### BitString.at {#BitString.at}

```xo
pub fn (b: BitString) at(i: Int) -> Int
```

Bit i, the first bit 0 (Go's BitString.At); 0 out of range.

[Source: `std/asn1.xo:876`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L876)

#### BitString.right_align {#BitString.right_align}

```xo
pub fn (b: BitString) right_align() -> Bytes
```

The bits shifted right so the last bit ends a byte (Go's RightAlign).

[Source: `std/asn1.xo:879`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L879)

### Field {#Field}

```xo
pub struct Field {
  pub kind: Int = 0
  pub optional: Bool = false
  pub explicit: Bool = false
  pub application: Bool = false
  pub private: Bool = false
  pub tag: Int = -1
  pub default_value: Int? = None
  pub string_type: Int = 0
  pub time_type: Int = 0
  pub set: Bool = false
  pub omit_empty: Bool = false
}
```

One field's kind and options: Go's struct tag `asn1:"..."` as `field`
reads it. `tag` is -1 for none; explicit, application and private
without one mean tag 0, as in Go.

[Source: `std/asn1.xo:899`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L899)

### FieldReader {#FieldReader}

```xo
pub struct FieldReader {}
```

Reads the values of a SEQUENCE's contents one field at a time, as Go's
parseField does for each field of a struct. Trailing values no field
reads are not parsed (Go allows them: later X.509 versions add fields).

[Source: `std/asn1.xo:974`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L974)

#### FieldReader.rest {#FieldReader.rest}

```xo
pub fn (r: FieldReader) rest() -> Bytes
```

The bytes after what the reader has read (Unmarshal's rest).

[Source: `std/asn1.xo:987`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L987)

#### FieldReader.done {#FieldReader.done}

```xo
pub fn (r: FieldReader) done() -> Bool
```

Whether every byte has been read.

[Source: `std/asn1.xo:990`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L990)

#### FieldReader.last {#FieldReader.last}

```xo
pub fn (r: FieldReader) last() -> Bytes
```

The whole encoding (header and contents, with an explicit tag's) of the
value next last read (Go's RawContent and RawValue.FullBytes).

[Source: `std/asn1.xo:994`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L994)

#### FieldReader.open {#FieldReader.open}

```xo
pub fn (r: FieldReader) open(v: Value) -> FieldReader
```

A reader over the contents of v, a SEQUENCE or SET that next returned
for a struct field, one level deeper.

[Source: `std/asn1.xo:998`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L998)

#### FieldReader.open_list {#FieldReader.open_list}

```xo
pub fn (r: FieldReader) open_list(v: Value, kind: Int) -> FieldReader ! Asn1Err
```

A reader over the elements of v, a SEQUENCE OF or SET OF that next
returned for a list field whose elements are of kind (Go's
parseSequenceOf): every element's tag is checked first (all string
types as one, both time types as one), then next(Field{kind: kind})
reads each in turn.

[Source: `std/asn1.xo:1011`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1011)

#### FieldReader.next {#FieldReader.next}

```xo
pub fn (var r: FieldReader) next(f: Field) -> Value? ! Asn1Err
```

The next field's value, or None for an optional field that is absent
(the reader does not move). The value is the field's: Bool, Int,
Enumerated, BitString, OctetString, Oid, a string variant (any string
type read into a string field), UtcTime, GeneralizedTime or WideTime,
and `Raw` with the contents for a SEQUENCE or SET (read it with open
or open_list) or, for KIND_ANY, the value as written (Go's RawValue).
Errors are Go's parseField errors.

[Source: `std/asn1.xo:1041`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1041)

#### FieldReader.need {#FieldReader.need}

```xo
pub fn (var r: FieldReader) need(f: Field) -> Value ! Asn1Err
```

next for a field that is not optional: its value, or the error.

[Source: `std/asn1.xo:1150`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1150)

### Enumerated {#Enumerated}

```xo
pub type Enumerated struct(Int)
```

An ENUMERATED field (Go's asn1.Enumerated): LDAP's resultCode, SNMP's
error status. 32 bits on the wire, as Go reads it.

[Source: `std/asn1.xo:1264`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1264)

### RawContent {#RawContent}

```xo
pub type RawContent struct(Bytes)
```

The whole encoding of the struct it is the first field of (Go's
RawContent): filled by unmarshal; a non-empty one is what marshal writes.

[Source: `std/asn1.xo:1268`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1268)

## Functions

### parse {#parse}

```xo
pub fn parse(der: Bytes) -> Value ! Asn1Err
```

The one DER value that is all of der; data after it is an error.

[Source: `std/asn1.xo:97`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L97)

### parse_prefix {#parse_prefix}

```xo
pub fn parse_prefix(der: Bytes) -> (Value, Bytes) ! Asn1Err
```

The DER value at the start of der and the bytes after it (Go's
Unmarshal and its rest).

[Source: `std/asn1.xo:107`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L107)

### oid {#oid}

```xo
pub fn oid(dotted: Str) -> Oid ! Asn1Err
```

An OID from its dotted form (`1.2.840.113549`): at least two arcs, the
first 0, 1 or 2, the second below 40 unless the first is 2, every arc
below 2^31.

[Source: `std/asn1.xo:147`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L147)

### right_align {#right_align}

```xo
pub fn right_align(bytes: Bytes, bit_len: Int) -> Bytes
```

The bits of a BIT STRING of bit_len bits shifted right so the last bit
ends a byte (Go's BitString.RightAlign).

[Source: `std/asn1.xo:177`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L177)

### field {#field}

```xo
pub fn field(params: Str, kind: Int = 0) -> Field
```

The field of kind with Go's tag options in params (parseFieldParameters:
comma separated `optional`, `explicit`, `application`, `private`,
`tag:N`, `default:N`, `set`, `omitempty`, `utf8`, `ia5`, `printable`,
`numeric`, `utc`, `generalized`; anything else is ignored, as in Go).

[Source: `std/asn1.xo:917`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L917)

### field_reader {#field_reader}

```xo
pub fn field_reader(der: Bytes) -> FieldReader
```

A reader at the start of der: Unmarshal's input, whose first value is
the top level field.

[Source: `std/asn1.xo:984`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L984)

### enum_value {#enum_value}

```xo
pub fn enum_value(e: Enumerated) -> Value
```

An ENUMERATED value of e.

[Source: `std/asn1.xo:1279`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1279)

### civil_value {#civil_value}

```xo
pub fn civil_value(c: time.Civil, time_type: Int = 0) -> Value
```

c as Marshal writes a time field: in its instant's range a Time is
written (`time_value`); outside it, a GeneralizedTime of the wall clock
in UTC (a UTCTime holds 1950 to 2049 only).

[Source: `std/asn1.xo:1284`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1284)

### marshal {#marshal}

```xo
pub fn marshal[T: Asn1](v: T, params: Str = "") -> Bytes ! Asn1Err
```

The DER encoding of v, a struct that derives Asn1 (Go's Marshal; params
is MarshalWithParams's tag text for the top level value). A call is
compiled as a call of the function `derive Asn1` generates for T.

[Source: `std/asn1.xo:1294`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1294)

### unmarshal {#unmarshal}

```xo
pub fn unmarshal[T: Asn1](der: Bytes, params: Str = "") -> T ! Asn1Err
```

The T that der holds, all of it (Go's Unmarshal with an empty rest, or
`trailing data`); params is UnmarshalWithParams's tag text.

[Source: `std/asn1.xo:1300`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1300)

### unmarshal_prefix {#unmarshal_prefix}

```xo
pub fn unmarshal_prefix[T: Asn1](der: Bytes, params: Str = "") -> (T, Bytes) ! Asn1Err
```

The T at the start of der and the bytes after it (Go's Unmarshal and its
rest).

[Source: `std/asn1.xo:1306`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1306)

### int_value {#int_value}

```xo
pub fn int_value(n: Int) -> Value
```

An INTEGER value of n.

[Source: `std/asn1.xo:1311`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1311)

### bit_string_value {#bit_string_value}

```xo
pub fn bit_string_value(b: BitString) -> Value
```

A BIT STRING value of b.

[Source: `std/asn1.xo:1314`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1314)

### str_value {#str_value}

```xo
pub fn str_value(s: Str, string_type: Int = 0) -> Value
```

s as Marshal writes a string field: string_type 0 is a PrintableString
when every byte is printable (`*` and `&` refused) and a UTF8String
otherwise; TAG_PRINTABLE (which allows `*`), TAG_IA5, TAG_NUMERIC and
TAG_UTF8 force that type, its characters checked by der.

[Source: `std/asn1.xo:1320`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1320)

### time_value {#time_value}

```xo
pub fn time_value(t: Time, time_type: Int = 0) -> Value
```

t as Marshal writes a time field: a UTCTime unless time_type is
TAG_GENERALIZED_TIME or the year is before 1950 or after 2049.

[Source: `std/asn1.xo:1339`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1339)

### raw_struct {#raw_struct}

```xo
pub fn raw_struct(full: Bytes) -> Value
```

A struct written from its RawContent (Go's Marshal of a struct whose
first field is a non-empty RawContent): full's contents, unchanged.

[Source: `std/asn1.xo:1349`](https://github.com/xo-lang/xo/blob/main/std/asn1.xo#L1349)
