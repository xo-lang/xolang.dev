---
title: "std/protojson"
linkTitle: "protojson"
description: "Protocol Buffers' canonical JSON mapping as protobuf-go's encoding/protojson: a message is converted between its wire bytes and JSON text through its descriptor (std/protodesc), so no generated code is needed and the same functions serve reflection, Any and gateways. lowerCamelCase names (`json_name`), 64 bit integers as strings, bytes as base64, enums by name, NaN and Infinity as strings, maps as objects with sorted keys, oneofs as the member set, and the well known types of std/protowkt in their special forms (Timestamp and Duration as strings, FieldMask as one string, Struct, Value and ListValue as plain JSON, the wrappers as their value, Any as `@type` plus the packed message)."
toc: true
module: "std/protojson"
source: "https://github.com/xo-lang/xo/blob/main/std/protojson.xo"
generated: "scripts/sync-content.py from `xo doc std/protojson`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`HEX_DIGITS`](#HEX_DIGITS)
- type [`JsonErr`](#JsonErr)
  - method [`JsonErr.display`](#JsonErr.display)
- type [`Opts`](#Opts)
- type [`Registry`](#Registry)
- type [`MsgInfo`](#MsgInfo)
- type [`Feat`](#Feat)
- type [`Jv`](#Jv)
- type [`P`](#P)
- type [`Sv`](#Sv)
- fn [`registry`](#registry)
- fn [`add_ext`](#add_ext)
- fn [`add_exts_in`](#add_exts_in)
- fn [`registry_from_set`](#registry_from_set)
- fn [`marshal`](#marshal)
- fn [`reindent`](#reindent)
- fn [`unmarshal`](#unmarshal)
- fn [`normalize`](#normalize)
- fn [`jerr`](#jerr)
- fn [`msg_is_map`](#msg_is_map)
- fn [`feat_apply`](#feat_apply)
- fn [`feat_in`](#feat_in)
- fn [`with_packed`](#with_packed)
- fn [`add_msg_ed`](#add_msg_ed)
- fn [`add_msg`](#add_msg)
- fn [`walk_`](#walk_)
- fn [`jstr`](#jstr)
- fn [`jstr_to`](#jstr_to)
- fn [`ustr`](#ustr)
- fn [`i32`](#i32)
- fn [`dbl_text`](#dbl_text)
- fn [`flt_text`](#flt_text)
- fn [`json_name`](#json_name)
- fn [`camel`](#camel)
- fn [`snake`](#snake)
- fn [`valid_full_name`](#valid_full_name)
- fn [`is_known_field`](#is_known_field)
- fn [`lookup`](#lookup)
- fn [`msg_json`](#msg_json)
- fn [`msg_to`](#msg_to)
- fn [`first_at`](#first_at)
- fn [`is_numeric_kind`](#is_numeric_kind)
- fn [`is_msg`](#is_msg)
- fn [`wire_of`](#wire_of)
- fn [`member_to`](#member_to)
- fn [`field_to`](#field_to)
- fn [`pd_varint`](#pd_varint)
- fn [`pd_fixed64`](#pd_fixed64)
- fn [`pd_fixed32`](#pd_fixed32)
- fn [`is_zero`](#is_zero)
- fn [`default_text`](#default_text)
- fn [`single_to`](#single_to)
- fn [`single_text`](#single_text)
- fn [`scalar_text`](#scalar_text)
- fn [`enum_text`](#enum_text)
- fn [`map_text`](#map_text)
- fn [`key_text`](#key_text)
- fn [`hex16`](#hex16)
- fn [`pick_field`](#pick_field)
- fn [`last_of`](#last_of)
- fn [`civil`](#civil)
- fn [`pad`](#pad)
- fn [`frac`](#frac)
- fn [`timestamp_text`](#timestamp_text)
- fn [`duration_text`](#duration_text)
- fn [`wkt_json`](#wkt_json)
- fn [`syntax`](#syntax)
- fn [`p_ws`](#p_ws)
- fn [`not_delim`](#not_delim)
- fn [`p_lit`](#p_lit)
- fn [`is_digit`](#is_digit)
- fn [`p_number`](#p_number)
- fn [`hexval`](#hexval)
- fn [`p_u4`](#p_u4)
- fn [`p_string`](#p_string)
- fn [`p_value`](#p_value)
- fn [`parse_json`](#parse_json)
- fn [`int_digits`](#int_digits)
- fn [`parse_i64`](#parse_i64)
- fn [`parse_u64`](#parse_u64)
- fn [`str_number`](#str_number)
- fn [`num_text`](#num_text)
- fn [`parse_float`](#parse_float)
- fn [`bad`](#bad)
- fn [`trim_dot`](#trim_dot)
- fn [`enum_of`](#enum_of)
- fn [`zz32`](#zz32)
- fn [`zz64`](#zz64)
- fn [`enc_scalar`](#enc_scalar)
- fn [`enc_single`](#enc_single)
- fn [`w_fixed`](#w_fixed)
- fn [`emit`](#emit)
- fn [`is_packed`](#is_packed)
- fn [`is_null`](#is_null)
- fn [`is_value_field`](#is_value_field)
- fn [`is_nullvalue_field`](#is_nullvalue_field)
- fn [`int_key_text`](#int_key_text)
- fn [`key_sv`](#key_sv)
- fn [`map_entry_fields`](#map_entry_fields)
- fn [`enc_map`](#enc_map)
- fn [`enc_field`](#enc_field)
- fn [`field_for`](#field_for)
- fn [`deeper`](#deeper)
- fn [`msg_wire`](#msg_wire)
- fn [`msg_wire_obj`](#msg_wire_obj)
- fn [`digits_at`](#digits_at)
- fn [`leap`](#leap)
- fn [`days_in`](#days_in)
- fn [`days_from_civil`](#days_from_civil)
- fn [`ts_wire`](#ts_wire)
- fn [`parse_timestamp`](#parse_timestamp)
- fn [`parse_duration`](#parse_duration)
- fn [`text_of`](#text_of)
- fn [`value_wire`](#value_wire)
- fn [`struct_wire`](#struct_wire)
- fn [`list_wire`](#list_wire)
- fn [`fieldmask_wire`](#fieldmask_wire)
- fn [`wkt_wire`](#wkt_wire)
- fn [`any_wire`](#any_wire)
- fn [`any_value_wire`](#any_value_wire)
- fn [`jv_nesting`](#jv_nesting)
- fn [`wkt_name`](#wkt_name)

## Constants

### HEX_DIGITS {#HEX_DIGITS}

```xo
const HEX_DIGITS: Str = "0123456789abcdef"
```

[Source: `std/protojson.xo:433`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L433)

## Types

### JsonErr {#JsonErr}

```xo
pub struct JsonErr {
  pub text: Str
}
```

Why a conversion failed; `text` is protojson's message.

[Source: `std/protojson.xo:25`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L25)

#### JsonErr.display {#JsonErr.display}

```xo
pub fn (e: JsonErr) display() -> Str
```

[Source: `std/protojson.xo:29`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L29)

### Opts {#Opts}

```xo
pub struct Opts {
  pub proto_names: Bool = false
  pub emit_defaults: Bool = false
  pub emit_unpopulated: Bool = false
  pub allow_partial: Bool = false
  pub recursion_limit: Int = 0
  pub enum_numbers: Bool = false
  pub discard_unknown: Bool = false
  pub multiline: Bool = false
  pub indent: Str = ""
}
```

Go's MarshalOptions and UnmarshalOptions: `proto_names` writes the proto field names (UseProtoNames),
`emit_defaults` writes default valued fields (EmitDefaultValues), `enum_numbers` writes enums as numbers
(UseEnumNumbers); `discard_unknown` skips unknown fields and enum names when reading (DiscardUnknown).
`emit_unpopulated` (EmitUnpopulated) is `emit_defaults` plus `null` for an unset field with presence
(a message field, a proto2 scalar); unset oneof members, proto3 `optional` fields among them, stay out.
`allow_partial` (AllowPartial) lets a message miss proto2 required fields in both directions.
`recursion_limit` (UnmarshalOptions.RecursionLimit; 0 is protowire's default, 10000) is how deeply messages may
nest when reading: the top message counts one, an Any and the message in it one each.
`multiline` writes one member per line indented by `indent` (Multiline, Indent; two spaces when
indent is empty, and a non-empty indent is multiline too).

[Source: `std/protojson.xo:41`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L41)

### Registry {#Registry}

```xo
pub struct Registry {
  pub msgs: Map[Str, MsgInfo]
  pub enums: Map[Str, protodesc.EnumDesc]
  pub exts: Map[Str, protodesc.FieldDesc] = {}
  pub exts_of: Map[Str, List[Str]] = {}
}
```

The messages and enums of a set of files, by full name (no leading dot).

[Source: `std/protojson.xo:54`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L54)

### MsgInfo {#MsgInfo}

```xo
pub struct MsgInfo {
  pub d: protodesc.MessageDesc
  pub full: Str
  pub proto3: Bool
  pub is_map: Bool
  pub implicit_nums: List[Int] = []
  pub utf8: Bool = false
  pub utf8_flip: List[Int] = []
}
```

A message of a registry: its descriptor, full name, syntax and whether it is a map entry. Internal.

[Source: `std/protojson.xo:65`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L65)

### Feat {#Feat}

```xo
struct Feat {
  presence: Int
  packed: Bool
  delimited: Bool
  utf8: Bool = true
}
```

The features an editions file, message or field resolves to that this module reads (FeatureSet in descriptor.proto,
edition 2023 defaults): field presence (1 explicit, 2 implicit, 3 legacy required), repeated numbers packed, and
message fields written as groups (message_encoding DELIMITED). enum_type and utf8_validation are not read.

[Source: `std/protojson.xo:269`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L269)

### Jv {#Jv}

```xo
enum Jv {
  Null
  Bool(b: Bool)
  Num(raw: Str)
  Text(s: Str)
  Arr(items: List[Jv])
  Obj(members: List[(Str, Jv)])
}
```

A JSON value as protobuf-go's decoder accepts it: numbers keep their text.

[Source: `std/protojson.xo:1335`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1335)

### P {#P}

```xo
struct P {
  b: Bytes
  at: Int
}
```

[Source: `std/protojson.xo:1344`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1344)

### Sv {#Sv}

```xo
struct Sv {
  v: Int
  data: Bytes
}
```

One scalar or message value ready to write: `v` holds varint and fixed bits, `data` a length delimited payload.

[Source: `std/protojson.xo:1818`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1818)

## Functions

### registry {#registry}

```xo
pub fn registry(files: List[protodesc.FileDesc]) -> Registry
```

A registry of the files (a file's dependencies must be in the list).

[Source: `std/protojson.xo:79`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L79)

### add_ext {#add_ext}

```xo
fn add_ext(var r: Registry, x: protodesc.FieldDesc, pre: Str)
```

Registers the extension x declared in scope pre (a package or a message, with its trailing dot).

[Source: `std/protojson.xo:118`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L118)

### add_exts_in {#add_exts_in}

```xo
fn add_exts_in(var r: Registry, m: protodesc.MessageDesc, pre: Str)
```

Registers the extensions declared inside message m (scope pre) and its nested messages.

[Source: `std/protojson.xo:129`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L129)

### registry_from_set {#registry_from_set}

```xo
pub fn registry_from_set(set: Bytes) -> Registry ! protobuf.ProtoErr
```

A registry of a serialized FileDescriptorSet.

[Source: `std/protojson.xo:140`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L140)

### marshal {#marshal}

```xo
pub fn marshal(r: Registry, name: Str, wire: Bytes, o: Opts = Opts{}) -> Str ! JsonErr
```

The JSON text (compact, no whitespace) of the wire bytes of message `name` (`pkg.Msg`).

[Source: `std/protojson.xo:151`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L151)

### reindent {#reindent}

```xo
fn reindent(compact: Str, indent: Str) -> Str
```

Compact JSON laid out as protobuf-go's multiline encoder writes it (internal/encoding/json
prepareNext): a newline and one more indent after `{` or `[` unless it closes at once, `,` and a
newline between members, a newline and one less indent before a close, `": "` after a name.
Go adds a second space after a name at random (detrand) to keep output unstable; this never does.

[Source: `std/protojson.xo:172`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L172)

### unmarshal {#unmarshal}

```xo
pub fn unmarshal(r: Registry, name: Str, json: Str, o: Opts = Opts{}) -> Bytes ! JsonErr
```

The wire bytes (fields in field number order, maps in key order: Go's Deterministic marshaling) of the JSON
text as message `name`.

[Source: `std/protojson.xo:220`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L220)

### normalize {#normalize}

```xo
pub fn normalize(r: Registry, name: Str, wire: Bytes) -> Bytes ! JsonErr
```

The wire bytes of message `name` as protobuf-go writes it after parsing `wire` (proto.Unmarshal then
proto.Marshal on a dynamic message): the known fields in canonical form (field number order, repeated numbers
packed in proto3, maps in key order), then the message's own unknown fields (a number the descriptor lacks, or a
wire type it does not take) as they were on the wire. An invalid message, or one missing a proto2 required
field, is an error. The known fields go through the JSON mapping, so the result is exact only
for a message that mapping carries without loss, and unknown fields inside nested messages are not kept.

[Source: `std/protojson.xo:238`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L238)

### jerr {#jerr}

```xo
fn jerr(text: Str) -> JsonErr
```

[Source: `std/protojson.xo:253`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L253)

### msg_is_map {#msg_is_map}

```xo
fn msg_is_map(m: protodesc.MessageDesc) -> Bool
```

[Source: `std/protojson.xo:255`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L255)

### feat_apply {#feat_apply}

```xo
fn feat_apply(base: Feat, set: Bytes) -> Feat
```

[Source: `std/protojson.xo:276`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L276)

### feat_in {#feat_in}

```xo
fn feat_in(base: Feat, options: Bytes, num: Int) -> Feat
```

base with the FeatureSet in field `num` (a length delimited member) of the options message applied.

[Source: `std/protojson.xo:296`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L296)

### with_packed {#with_packed}

```xo
fn with_packed(options: Bytes, v: Bool) -> Bytes
```

options with the `packed` member (field 2) set to v, any earlier one dropped.

[Source: `std/protojson.xo:310`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L310)

### add_msg_ed {#add_msg_ed}

```xo
fn add_msg_ed(var r: Registry, m0: protodesc.MessageDesc, pre: Str, parent: Feat)
```

An editions message as its proto2 or proto3 form: LEGACY_REQUIRED fields become required, DELIMITED message fields
groups, a repeated number field gets the `packed` option its encoding feature resolves to, and a field whose presence
differs from the message's (implicit message, explicit field) is marked proto3_optional.

[Source: `std/protojson.xo:323`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L323)

### add_msg {#add_msg}

```xo
fn add_msg(var r: Registry, m: protodesc.MessageDesc, pre: Str, p3: Bool)
```

[Source: `std/protojson.xo:363`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L363)

### walk_ {#walk_}

```xo
fn walk_(b: Bytes) -> List[pw.Fld] ! JsonErr
```

[Source: `std/protojson.xo:374`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L374)

### jstr {#jstr}

```xo
fn jstr(s: Str) -> Str
```

protojson's string: `"`, `\` and controls below 0x20 escaped (the short forms for \b \f \n \r \t, \u00XX
otherwise); everything else as is. The text is valid UTF-8 by construction.

[Source: `std/protojson.xo:383`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L383)

### jstr_to {#jstr_to}

```xo
fn jstr_to(var out: StrBuilder, s: Str)
```

jstr written into out: the runs between bytes that need escaping are
written as they are (task #87, 2026-11-16: copying each byte through a
builder and validating the copy was 18% of bench/perf/protojson
marshal). Every escaped byte is ASCII, so the runs end on character
boundaries.

[Source: `std/protojson.xo:394`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L394)

### ustr {#ustr}

```xo
fn ustr(v: Int) -> Str
```

[Source: `std/protojson.xo:435`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L435)

### i32 {#i32}

```xo
fn i32(v: Int) -> Int
```

[Source: `std/protojson.xo:439`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L439)

### dbl_text {#dbl_text}

```xo
fn dbl_text(x: Float) -> Str
```

[Source: `std/protojson.xo:444`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L444)

### flt_text {#flt_text}

```xo
fn flt_text(x: Float32) -> Str
```

[Source: `std/protojson.xo:456`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L456)

### json_name {#json_name}

```xo
fn json_name(fd: protodesc.FieldDesc) -> Str
```

[Source: `std/protojson.xo:469`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L469)

### camel {#camel}

```xo
fn camel(s: Str) -> Str
```

strs.JSONCamelCase.

[Source: `std/protojson.xo:477`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L477)

### snake {#snake}

```xo
fn snake(s: Str) -> Str
```

strs.JSONSnakeCase.

[Source: `std/protojson.xo:494`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L494)

### valid_full_name {#valid_full_name}

```xo
fn valid_full_name(s: Str) -> Bool
```

protoreflect.FullName.IsValid: identifiers separated by dots.

[Source: `std/protojson.xo:508`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L508)

### is_known_field {#is_known_field}

```xo
fn is_known_field(info: MsgInfo, f: pw.Fld) -> Bool
```

Whether the wire field f is one the descriptor of info takes (a number it has, with the wire type its kind is
written with, or length delimited for a packed repeated number); anything else is an unknown field.

[Source: `std/protojson.xo:536`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L536)

### lookup {#lookup}

```xo
fn lookup(r: Registry, type_name: Str) -> MsgInfo ! JsonErr
```

[Source: `std/protojson.xo:558`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L558)

### msg_json {#msg_json}

```xo
fn msg_json(r: Registry, info: MsgInfo, wire: Bytes, o: Opts, first: Str) -> Str ! JsonErr
```

The JSON of a message; `first` is a member written before the fields (Any's @type).

[Source: `std/protojson.xo:568`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L568)

### msg_to {#msg_to}

```xo
fn msg_to(var out: StrBuilder, r: Registry, info: MsgInfo, wire: Bytes, o: Opts, first: Str) -> () ! JsonErr
```

msg_json written into out: a nested message goes into the same builder,
where building each one's text and joining it into its parent's copied
the bytes once per level (task #87, 2026-11-16: bench/perf/protojson
marshal 1.64 of Go on host 1; Go's encoder writes one buffer too).

[Source: `std/protojson.xo:578`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L578)

### first_at {#first_at}

```xo
fn first_at(fl: List[pw.Fld], ord: List[Int], num: Int) -> Int
```

The first position of fl in field number order (ord, or fl's own order
when ord is empty) whose field number is num or more.

[Source: `std/protojson.xo:683`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L683)

### is_numeric_kind {#is_numeric_kind}

```xo
fn is_numeric_kind(k: Int) -> Bool
```

[Source: `std/protojson.xo:697`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L697)

### is_msg {#is_msg}

```xo
fn is_msg(fd: protodesc.FieldDesc) -> Bool
```

The wire type a field of kind k is written with (not packed).
A message field written length prefixed (kind 11) or as a group (kind 10, proto2 groups and delimited editions fields).

[Source: `std/protojson.xo:701`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L701)

### wire_of {#wire_of}

```xo
fn wire_of(k: Int) -> Int
```

[Source: `std/protojson.xo:703`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L703)

### member_to {#member_to}

```xo
fn member_to(var out: StrBuilder, comma: Bool, fd: protodesc.FieldDesc, o: Opts)
```

A field's member name and the colon, after a comma when one is due.

[Source: `std/protojson.xo:718`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L718)

### field_to {#field_to}

```xo
fn field_to(var out: StrBuilder, comma: Bool, r: Registry, info: MsgInfo, fd: protodesc.FieldDesc, fl: List[pw.Fld], ord: List[Int], o: Opts, real_oneof: Bool) -> Bool ! JsonErr
```

Writes the member of field fd when it has one (its name, a colon and its
value, after a comma when `comma`); whether it wrote one.

[Source: `std/protojson.xo:738`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L738)

### pd_varint {#pd_varint}

```xo
fn pd_varint(b: Bytes, at: Int) -> (Int, Int) ! JsonErr
```

[Source: `std/protojson.xo:873`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L873)

### pd_fixed64 {#pd_fixed64}

```xo
fn pd_fixed64(b: Bytes, at: Int) -> (Int, Int) ! JsonErr
```

[Source: `std/protojson.xo:880`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L880)

### pd_fixed32 {#pd_fixed32}

```xo
fn pd_fixed32(b: Bytes, at: Int) -> (Int, Int) ! JsonErr
```

[Source: `std/protojson.xo:887`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L887)

### is_zero {#is_zero}

```xo
fn is_zero(fd: protodesc.FieldDesc, f: pw.Fld) -> Bool
```

Whether the value of a field with implicit presence is its zero value (and so not populated).

[Source: `std/protojson.xo:895`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L895)

### default_text {#default_text}

```xo
fn default_text(r: Registry, fd: protodesc.FieldDesc, o: Opts) -> Str
```

[Source: `std/protojson.xo:906`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L906)

### single_to {#single_to}

```xo
fn single_to(var out: StrBuilder, r: Registry, fd: protodesc.FieldDesc, data: Bytes, f: pw.Fld, o: Opts) -> () ! JsonErr
```

single_text written into out.

[Source: `std/protojson.xo:922`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L922)

### single_text {#single_text}

```xo
fn single_text(r: Registry, fd: protodesc.FieldDesc, data: Bytes, f: pw.Fld, o: Opts) -> Str ! JsonErr
```

[Source: `std/protojson.xo:937`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L937)

### scalar_text {#scalar_text}

```xo
fn scalar_text(r: Registry, fd: protodesc.FieldDesc, f: pw.Fld, o: Opts) -> Str ! JsonErr
```

[Source: `std/protojson.xo:945`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L945)

### enum_text {#enum_text}

```xo
fn enum_text(r: Registry, fd: protodesc.FieldDesc, n: Int, o: Opts) -> Str
```

[Source: `std/protojson.xo:980`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L980)

### map_text {#map_text}

```xo
fn map_text(r: Registry, entry: MsgInfo, occ: List[pw.Fld], o: Opts) -> Str ! JsonErr
```

A map field: the entries of its occurrences, the last of a key winning, in key order.

[Source: `std/protojson.xo:1005`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1005)

### key_text {#key_text}

```xo
fn key_text(kfd: protodesc.FieldDesc, f: pw.Fld) -> (Str, Str)
```

A map key's sort key and its JSON name: integers sort numerically (16 hex digits of the value, a signed
one with its sign bit flipped), bool false before true, strings bytewise.

[Source: `std/protojson.xo:1049`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1049)

### hex16 {#hex16}

```xo
fn hex16(x: Int) -> Str
```

[Source: `std/protojson.xo:1083`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1083)

### pick_field {#pick_field}

```xo
fn pick_field(info: MsgInfo, num: Int) -> protodesc.FieldDesc
```

[Source: `std/protojson.xo:1094`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1094)

### last_of {#last_of}

```xo
fn last_of(fl: List[pw.Fld], num: Int, wire: Int) -> pw.Fld?
```

[Source: `std/protojson.xo:1103`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1103)

### civil {#civil}

```xo
fn civil(secs: Int) -> (Int, Int, Int, Int, Int, Int)
```

[Source: `std/protojson.xo:1113`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1113)

### pad {#pad}

```xo
fn pad(n: Int, w: Int) -> Str
```

[Source: `std/protojson.xo:1137`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1137)

### frac {#frac}

```xo
fn frac(nanos: Int) -> Str
```

"0.5", "1.5": the fraction of nanos with trailing groups of three zeros trimmed, "" for none.

[Source: `std/protojson.xo:1146`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1146)

### timestamp_text {#timestamp_text}

```xo
fn timestamp_text(wire: Bytes) -> Str ! JsonErr
```

[Source: `std/protojson.xo:1156`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1156)

### duration_text {#duration_text}

```xo
fn duration_text(wire: Bytes) -> Str ! JsonErr
```

[Source: `std/protojson.xo:1171`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1171)

### wkt_json {#wkt_json}

```xo
fn wkt_json(r: Registry, info: MsgInfo, wire: Bytes, o: Opts) -> Str? ! JsonErr
```

[Source: `std/protojson.xo:1196`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1196)

### syntax {#syntax}

```xo
fn syntax(msg: Str) -> JsonErr
```

[Source: `std/protojson.xo:1349`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1349)

### p_ws {#p_ws}

```xo
fn p_ws(var p: P)
```

[Source: `std/protojson.xo:1351`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1351)

### not_delim {#not_delim}

```xo
fn not_delim(c: Int) -> Bool
```

isNotDelim: the bytes that cannot follow a literal or a number.

[Source: `std/protojson.xo:1363`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1363)

### p_lit {#p_lit}

```xo
fn p_lit(var p: P, word: Str) -> Bool
```

[Source: `std/protojson.xo:1367`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1367)

### is_digit {#is_digit}

```xo
fn is_digit(c: Int) -> Bool
```

[Source: `std/protojson.xo:1387`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1387)

### p_number {#p_number}

```xo
fn p_number(var p: P) -> Str ! JsonErr
```

decode_number.go's parseNumber: the text of the number at p, an error when it is not one.

[Source: `std/protojson.xo:1390`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1390)

### hexval {#hexval}

```xo
fn hexval(c: Int) -> Int
```

[Source: `std/protojson.xo:1436`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1436)

### p_u4 {#p_u4}

```xo
fn p_u4(p: P, at: Int) -> Int
```

[Source: `std/protojson.xo:1448`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1448)

### p_string {#p_string}

```xo
fn p_string(var p: P) -> Str ! JsonErr
```

[Source: `std/protojson.xo:1463`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1463)

### p_value {#p_value}

```xo
fn p_value(var p: P, depth: Int) -> Jv ! JsonErr
```

[Source: `std/protojson.xo:1529`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1529)

### parse_json {#parse_json}

```xo
fn parse_json(s: Str) -> Jv ! JsonErr
```

[Source: `std/protojson.xo:1619`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1619)

### int_digits {#int_digits}

```xo
fn int_digits(raw: Str) -> Str?
```

normalizeToIntString: the integer an integer valued number text names (`1e2`, `1.0`, `-0`), as digits with an
optional sign; None when it is not integer valued.

[Source: `std/protojson.xo:1631`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1631)

### parse_i64 {#parse_i64}

```xo
fn parse_i64(raw: Str, bits: Int) -> Int?
```

[Source: `std/protojson.xo:1723`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1723)

### parse_u64 {#parse_u64}

```xo
fn parse_u64(raw: Str, bits: Int) -> Int?
```

The bits of an unsigned integer of `bits` width (a 64 bit one as its two's complement bits).

[Source: `std/protojson.xo:1733`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1733)

### str_number {#str_number}

```xo
fn str_number(s: Str) -> Str?
```

The number a JSON string holds when it is exactly one number token (no spaces).

[Source: `std/protojson.xo:1757`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1757)

### num_text {#num_text}

```xo
fn num_text(v: Jv) -> Str?
```

[Source: `std/protojson.xo:1772`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1772)

### parse_float {#parse_float}

```xo
fn parse_float(v: Jv, bits: Int) -> Float?
```

A float from a JSON number or string; None when invalid or out of range for `bits`.

[Source: `std/protojson.xo:1781`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1781)

### bad {#bad}

```xo
fn bad(fd: protodesc.FieldDesc) -> JsonErr
```

[Source: `std/protojson.xo:1823`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1823)

### trim_dot {#trim_dot}

```xo
fn trim_dot(s: Str) -> Str
```

[Source: `std/protojson.xo:1825`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1825)

### enum_of {#enum_of}

```xo
fn enum_of(r: Registry, fd: protodesc.FieldDesc) -> protodesc.EnumDesc?
```

[Source: `std/protojson.xo:1827`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1827)

### zz32 {#zz32}

```xo
fn zz32(n: Int) -> Int
```

[Source: `std/protojson.xo:1829`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1829)

### zz64 {#zz64}

```xo
fn zz64(n: Int) -> Int
```

[Source: `std/protojson.xo:1831`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1831)

### enc_scalar {#enc_scalar}

```xo
fn enc_scalar(r: Registry, fd: protodesc.FieldDesc, jv: Jv, o: Opts) -> Sv? ! JsonErr
```

A scalar field's value; None when it is skipped (an unknown enum name with discard_unknown).

[Source: `std/protojson.xo:1834`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1834)

### enc_single {#enc_single}

```xo
fn enc_single(r: Registry, fd: protodesc.FieldDesc, jv: Jv, o: Opts) -> Sv? ! JsonErr
```

A field's single value, a message converted through its descriptor.

[Source: `std/protojson.xo:1927`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1927)

### w_fixed {#w_fixed}

```xo
fn w_fixed(var out: BytesBuilder, v: Int, n: Int)
```

[Source: `std/protojson.xo:1935`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1935)

### emit {#emit}

```xo
fn emit(var out: BytesBuilder, num: Int, k: Int, sv: Sv, tagged: Bool)
```

Writes `sv` for a field of kind `k`, with its tag when `tagged`.

[Source: `std/protojson.xo:1944`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1944)

### is_packed {#is_packed}

```xo
fn is_packed(info: MsgInfo, fd: protodesc.FieldDesc) -> Bool
```

[Source: `std/protojson.xo:1964`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1964)

### is_null {#is_null}

```xo
fn is_null(jv: Jv) -> Bool
```

[Source: `std/protojson.xo:1979`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1979)

### is_value_field {#is_value_field}

```xo
fn is_value_field(fd: protodesc.FieldDesc) -> Bool
```

[Source: `std/protojson.xo:1986`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1986)

### is_nullvalue_field {#is_nullvalue_field}

```xo
fn is_nullvalue_field(fd: protodesc.FieldDesc) -> Bool
```

[Source: `std/protojson.xo:1990`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1990)

### int_key_text {#int_key_text}

```xo
fn int_key_text(ks: Str, signed: Bool) -> Str?
```

An integer map key as decode.go's unmarshalMapKey reads it: strconv.ParseInt (signed) or ParseUint
in base 10, so an optional sign (+ or -, signed kinds only), then one or more digits, leading
zeros allowed; no exponent, fraction or space, which a quoted number value would allow. The
result is the key's canonical decimal text (range checked by enc_scalar), None when Go refuses it.

[Source: `std/protojson.xo:1998`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L1998)

### key_sv {#key_sv}

```xo
fn key_sv(kfd: protodesc.FieldDesc, ks: Str) -> (Sv, Str) ! JsonErr
```

[Source: `std/protojson.xo:2025`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2025)

### map_entry_fields {#map_entry_fields}

```xo
fn map_entry_fields(entry: MsgInfo) -> (protodesc.FieldDesc, protodesc.FieldDesc)
```

[Source: `std/protojson.xo:2064`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2064)

### enc_map {#enc_map}

```xo
fn enc_map(r: Registry, fd: protodesc.FieldDesc, entry: MsgInfo, members: List[(Str, Jv)], o: Opts) -> Bytes ! JsonErr
```

The records of a map field: entries in key order, key and value both written.

[Source: `std/protojson.xo:2078`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2078)

### enc_field {#enc_field}

```xo
fn enc_field(r: Registry, info: MsgInfo, fd: protodesc.FieldDesc, jv: Jv, o: Opts, real_oneof: Bool) -> Bytes ! JsonErr
```

The wire bytes of one field from its JSON value.

[Source: `std/protojson.xo:2113`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2113)

### field_for {#field_for}

```xo
fn field_for(info: MsgInfo, key: Str) -> protodesc.FieldDesc?
```

[Source: `std/protojson.xo:2173`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2173)

### deeper {#deeper}

```xo
fn deeper(o: Opts) -> Opts ! JsonErr
```

The wire bytes of the message `info` from its JSON value.
o with one less level of message nesting left (Go's decoder.unmarshalMessage: RecursionLimit--, then
below 0 is the error); `unmarshal` turned a limit of 0 into the default first.

[Source: `std/protojson.xo:2190`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2190)

### msg_wire {#msg_wire}

```xo
fn msg_wire(r: Registry, info: MsgInfo, jv: Jv, o0: Opts) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2199`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2199)

### msg_wire_obj {#msg_wire_obj}

```xo
fn msg_wire_obj(r: Registry, info: MsgInfo, jv: Jv, o: Opts, in_any: Bool) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2208`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2208)

### digits_at {#digits_at}

```xo
fn digits_at(b: Bytes, at: Int, n: Int) -> Int
```

[Source: `std/protojson.xo:2287`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2287)

### leap {#leap}

```xo
fn leap(y: Int) -> Bool
```

[Source: `std/protojson.xo:2302`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2302)

### days_in {#days_in}

```xo
fn days_in(y: Int, m: Int) -> Int
```

[Source: `std/protojson.xo:2304`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2304)

### days_from_civil {#days_from_civil}

```xo
fn days_from_civil(y0: Int, m: Int, d: Int) -> Int
```

Days from 1970-01-01 of a civil date (proleptic Gregorian).

[Source: `std/protojson.xo:2315`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2315)

### ts_wire {#ts_wire}

```xo
fn ts_wire(secs: Int, nanos: Int) -> Bytes
```

[Source: `std/protojson.xo:2325`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2325)

### parse_timestamp {#parse_timestamp}

```xo
fn parse_timestamp(s: Str) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2332`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2332)

### parse_duration {#parse_duration}

```xo
fn parse_duration(s: Str) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2402`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2402)

### text_of {#text_of}

```xo
fn text_of(jv: Jv, what: Str) -> Str ! JsonErr
```

[Source: `std/protojson.xo:2471`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2471)

### value_wire {#value_wire}

```xo
fn value_wire(jv: Jv, o: Opts) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2478`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2478)

### struct_wire {#struct_wire}

```xo
fn struct_wire(members: List[(Str, Jv)], o: Opts) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2495`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2495)

### list_wire {#list_wire}

```xo
fn list_wire(items: List[Jv], o: Opts) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2517`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2517)

### fieldmask_wire {#fieldmask_wire}

```xo
fn fieldmask_wire(s0: Str) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2525`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2525)

### wkt_wire {#wkt_wire}

```xo
fn wkt_wire(r: Registry, info: MsgInfo, jv: Jv, o: Opts) -> Bytes? ! JsonErr
```

[Source: `std/protojson.xo:2541`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2541)

### any_wire {#any_wire}

```xo
fn any_wire(r: Registry, info: MsgInfo, jv: Jv, o: Opts) -> Bytes ! JsonErr
```

[Source: `std/protojson.xo:2602`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2602)

### any_value_wire {#any_value_wire}

```xo
fn any_value_wire(r: Registry, em: MsgInfo, jv: Jv, o: Opts) -> Bytes ! JsonErr
```

The wire bytes of a well known type from an Any's "value": Go's unmarshalAnyValue calls the type's own
unmarshaler, not unmarshalMessage, so this level does not count against the recursion limit.

[Source: `std/protojson.xo:2696`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2696)

### jv_nesting {#jv_nesting}

```xo
fn jv_nesting(jv: Jv) -> Int
```

How deeply objects and arrays nest in `jv` (0 for a scalar).

[Source: `std/protojson.xo:2704`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2704)

### wkt_name {#wkt_name}

```xo
fn wkt_name(n: Str) -> Bool
```

The well known types with a special JSON form.

[Source: `std/protojson.xo:2725`](https://github.com/xo-lang/xo/blob/main/std/protojson.xo#L2725)
