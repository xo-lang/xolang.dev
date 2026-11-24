---
title: "std/protodesc"
linkTitle: "protodesc"
description: "The descriptors of google/protobuf/ descriptor.proto that reflection, ProtoJSON and Any resolve names through: FileDescriptorProto and the messages under it as Xo values, with the wire codec written by hand over std/protobuf (derive Proto does not expand in std)."
toc: true
module: "std/protodesc"
source: "https://github.com/xo-lang/xo/blob/main/std/protodesc.xo"
generated: "scripts/sync-content.py from `xo doc std/protodesc`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`LABEL_OPTIONAL`](#LABEL_OPTIONAL)
- const [`LABEL_REQUIRED`](#LABEL_REQUIRED)
- const [`LABEL_REPEATED`](#LABEL_REPEATED)
- const [`TYPE_DOUBLE`](#TYPE_DOUBLE)
- const [`TYPE_FLOAT`](#TYPE_FLOAT)
- const [`TYPE_INT64`](#TYPE_INT64)
- const [`TYPE_UINT64`](#TYPE_UINT64)
- const [`TYPE_INT32`](#TYPE_INT32)
- const [`TYPE_FIXED64`](#TYPE_FIXED64)
- const [`TYPE_FIXED32`](#TYPE_FIXED32)
- const [`TYPE_BOOL`](#TYPE_BOOL)
- const [`TYPE_STRING`](#TYPE_STRING)
- const [`TYPE_GROUP`](#TYPE_GROUP)
- const [`TYPE_MESSAGE`](#TYPE_MESSAGE)
- const [`TYPE_BYTES`](#TYPE_BYTES)
- const [`TYPE_UINT32`](#TYPE_UINT32)
- const [`TYPE_ENUM`](#TYPE_ENUM)
- const [`TYPE_SFIXED32`](#TYPE_SFIXED32)
- const [`TYPE_SFIXED64`](#TYPE_SFIXED64)
- const [`TYPE_SINT32`](#TYPE_SINT32)
- const [`TYPE_SINT64`](#TYPE_SINT64)
- const [`CO_PRE`](#CO_PRE)
- const [`FILE_OPTS`](#FILE_OPTS)
- const [`MESSAGE_OPTS`](#MESSAGE_OPTS)
- const [`FIELD_OPTS`](#FIELD_OPTS)
- const [`EXT_RANGE_OPTS`](#EXT_RANGE_OPTS)
- const [`ONEOF_OPTS`](#ONEOF_OPTS)
- const [`EDITIONS`](#EDITIONS)
- const [`ENUM_OPTS`](#ENUM_OPTS)
- const [`ENUM_VALUE_OPTS`](#ENUM_VALUE_OPTS)
- const [`SERVICE_OPTS`](#SERVICE_OPTS)
- const [`METHOD_OPTS`](#METHOD_OPTS)
- const [`FEATURE_FIELDS`](#FEATURE_FIELDS)
- const [`SW_FILE`](#SW_FILE)
- const [`SW_MSG`](#SW_MSG)
- const [`SW_FIELD`](#SW_FIELD)
- const [`SW_ENUM`](#SW_ENUM)
- const [`SW_VALUE`](#SW_VALUE)
- const [`SW_SVC`](#SW_SVC)
- const [`SW_METHOD`](#SW_METHOD)
- const [`SW_ONEOF`](#SW_ONEOF)
- const [`SW_EXTR`](#SW_EXTR)
- const [`SW_SCALARS`](#SW_SCALARS)
- type [`ReservedRange`](#ReservedRange)
- type [`ExtensionRange`](#ExtensionRange)
- type [`OneofDesc`](#OneofDesc)
- type [`FieldDesc`](#FieldDesc)
- type [`EnumValueDesc`](#EnumValueDesc)
- type [`EnumDesc`](#EnumDesc)
- type [`MessageDesc`](#MessageDesc)
- type [`MethodDesc`](#MethodDesc)
- type [`ServiceDesc`](#ServiceDesc)
- type [`FileDesc`](#FileDesc)
- type [`CoExt`](#CoExt)
- type [`CoCx`](#CoCx)
- type [`CoField`](#CoField)
- type [`Sw`](#Sw)
- fn [`encode`](#encode)
- fn [`last_text`](#last_text)
- fn [`decode`](#decode)
- fn [`enc_range`](#enc_range)
- fn [`enc_ext_range`](#enc_ext_range)
- fn [`enc_oneof`](#enc_oneof)
- fn [`enc_field`](#enc_field)
- fn [`enc_value`](#enc_value)
- fn [`enc_enum`](#enc_enum)
- fn [`enc_message`](#enc_message)
- fn [`enc_method`](#enc_method)
- fn [`enc_service`](#enc_service)
- fn [`dec_range`](#dec_range)
- fn [`dec_ext_range`](#dec_ext_range)
- fn [`dec_oneof`](#dec_oneof)
- fn [`dec_field`](#dec_field)
- fn [`dec_value`](#dec_value)
- fn [`dec_enum`](#dec_enum)
- fn [`dec_message`](#dec_message)
- fn [`dec_method`](#dec_method)
- fn [`dec_service`](#dec_service)
- fn [`packed`](#packed)
- fn [`import_indexes`](#import_indexes)
- fn [`build`](#build)
- fn [`co_ext`](#co_ext)
- fn [`co_collect_msg`](#co_collect_msg)
- fn [`co_collect`](#co_collect)
- fn [`co_resolve`](#co_resolve)
- fn [`co_le`](#co_le)
- fn [`co_scalar`](#co_scalar)
- fn [`co_elements`](#co_elements)
- fn [`co_write_message`](#co_write_message)
- fn [`co_message`](#co_message)
- fn [`co_zero`](#co_zero)
- fn [`co_opts`](#co_opts)
- fn [`co_key_path`](#co_key_path)
- fn [`co_bracket`](#co_bracket)
- fn [`co_enum`](#co_enum)
- fn [`co_message_desc`](#co_message_desc)
- fn [`co_file`](#co_file)
- fn [`b_unique`](#b_unique)
- fn [`u_name`](#u_name)
- fn [`u_enums`](#u_enums)
- fn [`u_messages`](#u_messages)
- fn [`b_syms`](#b_syms)
- fn [`b_syms_desc`](#b_syms_desc)
- fn [`b_scalar`](#b_scalar)
- fn [`b_resolve`](#b_resolve)
- fn [`b_is_package`](#b_is_package)
- fn [`json_name_of`](#json_name_of)
- fn [`map_entry_name`](#map_entry_name)
- fn [`b_cap`](#b_cap)
- fn [`b_label`](#b_label)
- fn [`b_type`](#b_type)
- fn [`b_message`](#b_message)
- fn [`b_default`](#b_default)
- fn [`c_escape`](#c_escape)
- fn [`b_extend`](#b_extend)
- fn [`b_enum`](#b_enum)
- fn [`aggregate_fields`](#aggregate_fields)
- fn [`b_opts`](#b_opts)
- fn [`build_with_source_info`](#build_with_source_info)
- fn [`co_cx`](#co_cx)
- fn [`sw_is`](#sw_is)
- fn [`sw_tok_is`](#sw_tok_is)
- fn [`sw_close`](#sw_close)
- fn [`sw_value_end`](#sw_value_end)
- fn [`sw_type_end`](#sw_type_end)
- fn [`sw_group`](#sw_group)
- fn [`sw_start_line`](#sw_start_line)
- fn [`sw_attribute`](#sw_attribute)
- fn [`sw_donate`](#sw_donate)
- fn [`sw_attach`](#sw_attach)
- fn [`sw_used`](#sw_used)
- fn [`sw_text`](#sw_text)
- fn [`sw_packed`](#sw_packed)
- fn [`sw_str`](#sw_str)
- fn [`sw_span`](#sw_span)
- fn [`sw_emit`](#sw_emit)
- fn [`sw_loc`](#sw_loc)
- fn [`sw_loc0`](#sw_loc0)
- fn [`sw_loc_c`](#sw_loc_c)
- fn [`sw_extendee`](#sw_extendee)
- fn [`sw_known`](#sw_known)
- fn [`sw_fields`](#sw_fields)
- fn [`sw_extendee_of`](#sw_extendee_of)
- fn [`sw_opt_path`](#sw_opt_path)
- fn [`sw_next_index`](#sw_next_index)
- fn [`sw_children`](#sw_children)
- fn [`sw_opt_full`](#sw_opt_full)
- fn [`sw_opt_node`](#sw_opt_node)
- fn [`sw_option_stmt`](#sw_option_stmt)
- fn [`sw_compact`](#sw_compact)
- fn [`sw_file`](#sw_file)
- fn [`sw_message`](#sw_message)
- fn [`sw_field`](#sw_field)
- fn [`sw_extend`](#sw_extend)
- fn [`sw_oneof`](#sw_oneof)
- fn [`sw_range`](#sw_range)
- fn [`sw_reserved`](#sw_reserved)
- fn [`sw_ext_ranges`](#sw_ext_ranges)
- fn [`sw_enum`](#sw_enum)
- fn [`sw_service`](#sw_service)
- fn [`sw_method`](#sw_method)

## Constants

### LABEL_OPTIONAL {#LABEL_OPTIONAL}

```xo
pub const LABEL_OPTIONAL: Int = 1
```

FieldDescriptorProto.Label.

[Source: `std/protodesc.xo:18`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L18)

### LABEL_REQUIRED {#LABEL_REQUIRED}

```xo
pub const LABEL_REQUIRED: Int = 2
```

[Source: `std/protodesc.xo:20`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L20)

### LABEL_REPEATED {#LABEL_REPEATED}

```xo
pub const LABEL_REPEATED: Int = 3
```

[Source: `std/protodesc.xo:22`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L22)

### TYPE_DOUBLE {#TYPE_DOUBLE}

```xo
pub const TYPE_DOUBLE: Int = 1
```

FieldDescriptorProto.Type.

[Source: `std/protodesc.xo:25`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L25)

### TYPE_FLOAT {#TYPE_FLOAT}

```xo
pub const TYPE_FLOAT: Int = 2
```

[Source: `std/protodesc.xo:27`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L27)

### TYPE_INT64 {#TYPE_INT64}

```xo
pub const TYPE_INT64: Int = 3
```

[Source: `std/protodesc.xo:29`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L29)

### TYPE_UINT64 {#TYPE_UINT64}

```xo
pub const TYPE_UINT64: Int = 4
```

[Source: `std/protodesc.xo:31`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L31)

### TYPE_INT32 {#TYPE_INT32}

```xo
pub const TYPE_INT32: Int = 5
```

[Source: `std/protodesc.xo:33`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L33)

### TYPE_FIXED64 {#TYPE_FIXED64}

```xo
pub const TYPE_FIXED64: Int = 6
```

[Source: `std/protodesc.xo:35`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L35)

### TYPE_FIXED32 {#TYPE_FIXED32}

```xo
pub const TYPE_FIXED32: Int = 7
```

[Source: `std/protodesc.xo:37`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L37)

### TYPE_BOOL {#TYPE_BOOL}

```xo
pub const TYPE_BOOL: Int = 8
```

[Source: `std/protodesc.xo:39`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L39)

### TYPE_STRING {#TYPE_STRING}

```xo
pub const TYPE_STRING: Int = 9
```

[Source: `std/protodesc.xo:41`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L41)

### TYPE_GROUP {#TYPE_GROUP}

```xo
pub const TYPE_GROUP: Int = 10
```

[Source: `std/protodesc.xo:43`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L43)

### TYPE_MESSAGE {#TYPE_MESSAGE}

```xo
pub const TYPE_MESSAGE: Int = 11
```

[Source: `std/protodesc.xo:45`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L45)

### TYPE_BYTES {#TYPE_BYTES}

```xo
pub const TYPE_BYTES: Int = 12
```

[Source: `std/protodesc.xo:47`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L47)

### TYPE_UINT32 {#TYPE_UINT32}

```xo
pub const TYPE_UINT32: Int = 13
```

[Source: `std/protodesc.xo:49`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L49)

### TYPE_ENUM {#TYPE_ENUM}

```xo
pub const TYPE_ENUM: Int = 14
```

[Source: `std/protodesc.xo:51`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L51)

### TYPE_SFIXED32 {#TYPE_SFIXED32}

```xo
pub const TYPE_SFIXED32: Int = 15
```

[Source: `std/protodesc.xo:53`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L53)

### TYPE_SFIXED64 {#TYPE_SFIXED64}

```xo
pub const TYPE_SFIXED64: Int = 16
```

[Source: `std/protodesc.xo:55`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L55)

### TYPE_SINT32 {#TYPE_SINT32}

```xo
pub const TYPE_SINT32: Int = 17
```

[Source: `std/protodesc.xo:57`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L57)

### TYPE_SINT64 {#TYPE_SINT64}

```xo
pub const TYPE_SINT64: Int = 18
```

[Source: `std/protodesc.xo:59`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L59)

### CO_PRE {#CO_PRE}

```xo
const CO_PRE: Str = ".google.protobuf."
```

[Source: `std/protodesc.xo:984`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L984)

### FILE_OPTS {#FILE_OPTS}

```xo
const FILE_OPTS: List[(Str, Int, Int, Str)] = [
  ("java_package", 1, 1, ""),
  ("java_outer_classname", 8, 1, ""),
  ("optimize_for", 9, 2, "SPEED:1,CODE_SIZE:2,LITE_RUNTIME:3"),
  ("java_multiple_files", 10, 0, ""),
  ("go_package", 11, 1, ""),
  ("cc_generic_services", 16, 0, ""),
  ("java_generic_services", 17, 0, ""),
  ("py_generic_services", 18, 0, ""),
  ("java_generate_equals_and_hash", 20, 0, ""),
  ("deprecated", 23, 0, ""),
  ("java_string_check_utf8", 27, 0, ""),
  ("cc_enable_arenas", 31, 0, ""),
  ("objc_class_prefix", 36, 1, ""),
  ("csharp_namespace", 37, 1, ""),
  ("swift_prefix", 39, 1, ""),
  ("php_class_prefix", 40, 1, ""),
  ("php_namespace", 41, 1, ""),
  ("php_metadata_namespace", 44, 1, ""),
  ("ruby_package", 45, 1, ""),
  ("features", 50, 5, ""),
]
```

descriptor.proto's options: (name, field number, kind: 0 bool, 1 string, 2 enum (`NAME:N` pairs), 3 int,
4 an aggregate of the message `aggregate_fields` names).

[Source: `std/protodesc.xo:1478`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1478)

### MESSAGE_OPTS {#MESSAGE_OPTS}

```xo
const MESSAGE_OPTS: List[(Str, Int, Int, Str)] = [
  ("message_set_wire_format", 1, 0, ""),
  ("no_standard_descriptor_accessor", 2, 0, ""),
  ("deprecated", 3, 0, ""),
  ("map_entry", 7, 0, ""),
  ("features", 12, 5, ""),
]
```

[Source: `std/protodesc.xo:1487`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1487)

### FIELD_OPTS {#FIELD_OPTS}

```xo
const FIELD_OPTS: List[(Str, Int, Int, Str)] = [
  ("ctype", 1, 2, "STRING:0,CORD:1,STRING_PIECE:2"),
  ("packed", 2, 0, ""),
  ("deprecated", 3, 0, ""),
  ("lazy", 5, 0, ""),
  ("jstype", 6, 2, "JS_NORMAL:0,JS_STRING:1,JS_NUMBER:2"),
  ("weak", 10, 0, ""),
  ("unverified_lazy", 15, 0, ""),
  ("debug_redact", 16, 0, ""),
  ("retention", 17, 2, "RETENTION_UNKNOWN:0,RETENTION_RUNTIME:1,RETENTION_SOURCE:2"),
  ("edition_defaults", 20, 4, "EditionDefault"),
  ("feature_support", 22, 4, "FeatureSupport"),
  ("features", 21, 5, ""),
  ("targets", 19, 2, "TARGET_TYPE_UNKNOWN:0,TARGET_TYPE_FILE:1,TARGET_TYPE_EXTENSION_RANGE:2,TARGET_TYPE_MESSAGE:3,TARGET_TYPE_FIELD:4,TARGET_TYPE_ONEOF:5,TARGET_TYPE_ENUM:6,TARGET_TYPE_ENUM_ENTRY:7,TARGET_TYPE_SERVICE:8,TARGET_TYPE_METHOD:9"),
]
```

[Source: `std/protodesc.xo:1491`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1491)

### EXT_RANGE_OPTS {#EXT_RANGE_OPTS}

```xo
const EXT_RANGE_OPTS: List[(Str, Int, Int, Str)] = []
```

[Source: `std/protodesc.xo:1500`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1500)

### ONEOF_OPTS {#ONEOF_OPTS}

```xo
const ONEOF_OPTS: List[(Str, Int, Int, Str)] = [("features", 1, 5, "")]
```

[Source: `std/protodesc.xo:1501`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1501)

### EDITIONS {#EDITIONS}

```xo
const EDITIONS: Str = "EDITION_UNKNOWN:0,EDITION_LEGACY:900,EDITION_PROTO2:998,EDITION_PROTO3:999,EDITION_2023:1000,EDITION_2024:1001,EDITION_2026:1002,EDITION_UNSTABLE:9999,EDITION_1_TEST_ONLY:1,EDITION_2_TEST_ONLY:2,EDITION_99997_TEST_ONLY:99997,EDITION_99998_TEST_ONLY:99998,EDITION_99999_TEST_ONLY:99999,EDITION_MAX:2147483647"
```

[Source: `std/protodesc.xo:1502`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1502)

### ENUM_OPTS {#ENUM_OPTS}

```xo
const ENUM_OPTS: List[(Str, Int, Int, Str)] = [("allow_alias", 2, 0, ""), ("deprecated", 3, 0, ""), ("features", 7, 5, "")]
```

[Source: `std/protodesc.xo:1514`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1514)

### ENUM_VALUE_OPTS {#ENUM_VALUE_OPTS}

```xo
const ENUM_VALUE_OPTS: List[(Str, Int, Int, Str)] = [("deprecated", 1, 0, ""), ("debug_redact", 3, 0, ""), ("features", 2, 5, "")]
```

[Source: `std/protodesc.xo:1515`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1515)

### SERVICE_OPTS {#SERVICE_OPTS}

```xo
const SERVICE_OPTS: List[(Str, Int, Int, Str)] = [("deprecated", 33, 0, ""), ("features", 34, 5, "")]
```

[Source: `std/protodesc.xo:1516`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1516)

### METHOD_OPTS {#METHOD_OPTS}

```xo
const METHOD_OPTS: List[(Str, Int, Int, Str)] = [("deprecated", 33, 0, ""), ("idempotency_level", 34, 2, "IDEMPOTENCY_UNKNOWN:0,NO_SIDE_EFFECTS:1,IDEMPOTENT:2"), ("features", 35, 5, "")]
```

[Source: `std/protodesc.xo:1517`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1517)

### FEATURE_FIELDS {#FEATURE_FIELDS}

```xo
const FEATURE_FIELDS: List[(Str, Int, Int, Str)] = [
  ("field_presence", 1, 2, "FIELD_PRESENCE_UNKNOWN:0,EXPLICIT:1,IMPLICIT:2,LEGACY_REQUIRED:3"),
  ("enum_type", 2, 2, "ENUM_TYPE_UNKNOWN:0,OPEN:1,CLOSED:2"),
  ("repeated_field_encoding", 3, 2, "REPEATED_FIELD_ENCODING_UNKNOWN:0,PACKED:1,EXPANDED:2"),
  ("utf8_validation", 4, 2, "UTF8_VALIDATION_UNKNOWN:0,VERIFY:2,NONE:3"),
  ("message_encoding", 5, 2, "MESSAGE_ENCODING_UNKNOWN:0,LENGTH_PREFIXED:1,DELIMITED:2"),
  ("json_format", 6, 2, "JSON_FORMAT_UNKNOWN:0,ALLOW:1,LEGACY_BEST_EFFORT:2"),
]
```

FeatureSet's fields an edition file sets with `option features.NAME = VALUE` (kind 5 above: the
`features.` options of a descriptor gathered into one FeatureSet); enforce_naming_style and
default_symbol_visibility are source retention, which protoc leaves out of what it writes.

[Source: `std/protodesc.xo:1521`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1521)

### SW_FILE {#SW_FILE}

```xo
const SW_FILE: Int = 0
```

[Source: `std/protodesc.xo:1899`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1899)

### SW_MSG {#SW_MSG}

```xo
const SW_MSG: Int = 1
```

[Source: `std/protodesc.xo:1900`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1900)

### SW_FIELD {#SW_FIELD}

```xo
const SW_FIELD: Int = 2
```

[Source: `std/protodesc.xo:1901`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1901)

### SW_ENUM {#SW_ENUM}

```xo
const SW_ENUM: Int = 3
```

[Source: `std/protodesc.xo:1902`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1902)

### SW_VALUE {#SW_VALUE}

```xo
const SW_VALUE: Int = 4
```

[Source: `std/protodesc.xo:1903`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1903)

### SW_SVC {#SW_SVC}

```xo
const SW_SVC: Int = 5
```

[Source: `std/protodesc.xo:1904`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1904)

### SW_METHOD {#SW_METHOD}

```xo
const SW_METHOD: Int = 6
```

[Source: `std/protodesc.xo:1905`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1905)

### SW_ONEOF {#SW_ONEOF}

```xo
const SW_ONEOF: Int = 7
```

[Source: `std/protodesc.xo:1906`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1906)

### SW_EXTR {#SW_EXTR}

```xo
const SW_EXTR: Int = 8
```

[Source: `std/protodesc.xo:1907`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1907)

### SW_SCALARS {#SW_SCALARS}

```xo
const SW_SCALARS: Str = " double float int32 int64 uint32 uint64 sint32 sint64 fixed32 fixed64 sfixed32 sfixed64 bool string bytes "
```

[Source: `std/protodesc.xo:2184`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2184)

## Types

### ReservedRange {#ReservedRange}

```xo
pub struct ReservedRange {
  pub start: Int
  pub end: Int
} derive Eq
```

A `start` to `end` range (DescriptorProto.ReservedRange and EnumReservedRange; end is exclusive for
messages and inclusive for enums, as in descriptor.proto).

[Source: `std/protodesc.xo:63`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L63)

### ExtensionRange {#ExtensionRange}

```xo
pub struct ExtensionRange {
  pub start: Int
  pub end: Int
  pub options: Bytes = b""
  pub options_set: Bool = false
} derive Eq
```

[Source: `std/protodesc.xo:68`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L68)

### OneofDesc {#OneofDesc}

```xo
pub struct OneofDesc {
  pub name: Str
  pub options: Bytes = b""
  pub options_set: Bool = false
} derive Eq
```

[Source: `std/protodesc.xo:76`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L76)

### FieldDesc {#FieldDesc}

```xo
pub struct FieldDesc {
  pub name: Str
  pub extendee: Str = ""
  pub number: Int
  pub label: Int = 0
  pub kind: Int = 0
  pub type_name: Str = ""
  pub default_value: Str = ""
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub oneof_index: Int? = None
  pub json_name: Str = ""
  pub json_name_set: Bool = false
  pub proto3_optional: Bool = false
  pub proto3_optional_set: Bool = false
  pub unknown: Bytes = b""
} derive Eq
```

FieldDescriptorProto. `kind` is the proto `type` (TYPE_*), `type_name` the fully qualified name with
its leading dot (`.pkg.Msg`) for a message or enum field.

[Source: `std/protodesc.xo:85`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L85)

### EnumValueDesc {#EnumValueDesc}

```xo
pub struct EnumValueDesc {
  pub name: Str
  pub number: Int
  pub options: Bytes = b""
  pub options_set: Bool = false
} derive Eq
```

[Source: `std/protodesc.xo:106`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L106)

### EnumDesc {#EnumDesc}

```xo
pub struct EnumDesc {
  pub name: Str
  pub value: List[EnumValueDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub reserved_range: List[ReservedRange] = []
  pub reserved_name: List[Str] = []
} derive Eq
```

[Source: `std/protodesc.xo:114`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L114)

### MessageDesc {#MessageDesc}

```xo
pub struct MessageDesc {
  pub name: Str
  pub field: List[FieldDesc] = []
  pub extension: List[FieldDesc] = []
  pub nested_type: List[MessageDesc] = []
  pub enum_type: List[EnumDesc] = []
  pub extension_range: List[ExtensionRange] = []
  pub oneof_decl: List[OneofDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub reserved_range: List[ReservedRange] = []
  pub reserved_name: List[Str] = []
} derive Eq
```

[Source: `std/protodesc.xo:124`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L124)

### MethodDesc {#MethodDesc}

```xo
pub struct MethodDesc {
  pub name: Str
  pub input_type: Str
  pub output_type: Str
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub client_streaming: Bool = false
  pub server_streaming: Bool = false
  pub streaming_set: Int = 0
} derive Eq
```

[Source: `std/protodesc.xo:139`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L139)

### ServiceDesc {#ServiceDesc}

```xo
pub struct ServiceDesc {
  pub name: Str
  pub method: List[MethodDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
} derive Eq
```

[Source: `std/protodesc.xo:153`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L153)

### FileDesc {#FileDesc}

```xo
pub struct FileDesc {
  pub name: Str
  pub package: Str = ""
  pub dependency: List[Str] = []
  pub public_dependency: List[Int] = []
  pub weak_dependency: List[Int] = []
  pub message_type: List[MessageDesc] = []
  pub enum_type: List[EnumDesc] = []
  pub service: List[ServiceDesc] = []
  pub extension: List[FieldDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub source_code_info: Bytes = b""
  pub syntax: Str = ""
  pub edition: Int = 0
} derive Eq
```

FileDescriptorProto. `syntax` is `proto2` (written as empty), `proto3` or `editions`.

[Source: `std/protodesc.xo:162`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L162)

### CoExt {#CoExt}

```xo
struct CoExt {
  full: Str
  extendee: Str
  number: Int
  label: Int
  kind: Int
  type_name: Str
}
```

An extension of an options message, by its full name (`.pkg.name`).

[Source: `std/protodesc.xo:673`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L673)

### CoCx {#CoCx}

```xo
struct CoCx {
  exts: List[CoExt]
  msgs: Map[Str, MessageDesc]
  enums: Map[Str, EnumDesc]
}
```

The extensions, messages and enums custom option values resolve against.

[Source: `std/protodesc.xo:683`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L683)

### CoField {#CoField}

```xo
struct CoField {
  key: Str
  number: Int
  kind: Int
  type_name: Str
  label: Int
}
```

A field a custom option value sets: by its name (an extension as `[full.name]`), number, kind, type
and label.

[Source: `std/protodesc.xo:786`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L786)

### Sw {#Sw}

```xo
struct Sw {
  ts: List[protoparse.Token]
  cs: List[protoparse.Comment]
  lead: List[List[Int]]
  trail: List[List[Int]]
  used: List[Bool]
  at: Int
  o: BytesBuilder
  cx: CoCx
  eof_line: Int
  extra: Bool = false
  xopts: Bool = false
}
```

The source info walk: the tokens and comments, the comments' groups already given to a location,
the next token, and the locations written so far.

[Source: `std/protodesc.xo:1629`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1629)

## Functions

### encode {#encode}

```xo
pub fn encode(f: FileDesc) -> Bytes
```

The wire bytes of `f` (a serialized FileDescriptorProto), fields in field number order.

[Source: `std/protodesc.xo:181`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L181)

### last_text {#last_text}

```xo
fn last_text(f: pw.Fld, bad: Int) -> (Str, Int)
```

A singular string field's text and `bad` with the field's bit set when its bytes are not UTF-8,
cleared when they are: protobuf-go keeps a repeated singular field's last value, so only the last
one has to be text (decode fails with `Utf8` when a bit is still set at the end).

[Source: `std/protodesc.xo:216`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L216)

### decode {#decode}

```xo
pub fn decode(data: Bytes) -> FileDesc ! protobuf.ProtoErr
```

The FileDescriptorProto of `data`; the wire reader's errors, and `Utf8` for a name that is not text.

[Source: `std/protodesc.xo:225`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L225)

### enc_range {#enc_range}

```xo
fn enc_range(r: ReservedRange) -> Bytes
```

[Source: `std/protodesc.xo:266`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L266)

### enc_ext_range {#enc_ext_range}

```xo
fn enc_ext_range(r: ExtensionRange) -> Bytes
```

[Source: `std/protodesc.xo:273`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L273)

### enc_oneof {#enc_oneof}

```xo
fn enc_oneof(d: OneofDesc) -> Bytes
```

[Source: `std/protodesc.xo:281`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L281)

### enc_field {#enc_field}

```xo
fn enc_field(f: FieldDesc) -> Bytes
```

[Source: `std/protodesc.xo:288`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L288)

### enc_value {#enc_value}

```xo
fn enc_value(v: EnumValueDesc) -> Bytes
```

[Source: `std/protodesc.xo:313`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L313)

### enc_enum {#enc_enum}

```xo
fn enc_enum(e: EnumDesc) -> Bytes
```

[Source: `std/protodesc.xo:321`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L321)

### enc_message {#enc_message}

```xo
fn enc_message(m: MessageDesc) -> Bytes
```

[Source: `std/protodesc.xo:337`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L337)

### enc_method {#enc_method}

```xo
fn enc_method(m: MethodDesc) -> Bytes
```

[Source: `std/protodesc.xo:368`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L368)

### enc_service {#enc_service}

```xo
fn enc_service(s: ServiceDesc) -> Bytes
```

[Source: `std/protodesc.xo:379`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L379)

### dec_range {#dec_range}

```xo
fn dec_range(b: Bytes) -> ReservedRange ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:389`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L389)

### dec_ext_range {#dec_ext_range}

```xo
fn dec_ext_range(b: Bytes) -> ExtensionRange ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:401`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L401)

### dec_oneof {#dec_oneof}

```xo
fn dec_oneof(b: Bytes) -> OneofDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:416`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L416)

### dec_field {#dec_field}

```xo
fn dec_field(b: Bytes) -> FieldDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:431`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L431)

### dec_value {#dec_value}

```xo
fn dec_value(b: Bytes) -> EnumValueDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:468`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L468)

### dec_enum {#dec_enum}

```xo
fn dec_enum(b: Bytes) -> EnumDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:485`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L485)

### dec_message {#dec_message}

```xo
fn dec_message(b: Bytes) -> MessageDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:506`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L506)

### dec_method {#dec_method}

```xo
fn dec_method(b: Bytes) -> MethodDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:537`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L537)

### dec_service {#dec_service}

```xo
fn dec_service(b: Bytes) -> ServiceDesc ! protobuf.ProtoErr
```

[Source: `std/protodesc.xo:562`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L562)

### packed {#packed}

```xo
fn packed(b: Bytes) -> List[Int] ! protobuf.ProtoErr
```

The values of a packed varint run (descriptor.proto writes these unpacked; a reader accepts both).

[Source: `std/protodesc.xo:580`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L580)

### import_indexes {#import_indexes}

```xo
fn import_indexes(imports: List[Str], marked: List[Str]) -> List[Int]
```

The indexes into imports of the paths in marked (public_dependency,
weak_dependency), in import order.

[Source: `std/protodesc.xo:597`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L597)

### build {#build}

```xo
pub fn build(f: protoparse.File, name: Str, deps: List[FileDesc] = []) -> FileDesc ! protoparse.ParseErr
```

The FileDescriptorProto protoc writes (`--descriptor_set_out`, no source info) for `f` parsed from
the file `name`; `deps` are the descriptors of the files it imports (and theirs), for the names it
uses from them. An unknown type is an error at line 0. Options descriptor.proto does not define
(custom options) and aggregate option values are left out.

[Source: `std/protodesc.xo:611`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L611)

### co_ext {#co_ext}

```xo
fn co_ext(full: Str, x: FieldDesc) -> CoExt
```

[Source: `std/protodesc.xo:689`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L689)

### co_collect_msg {#co_collect_msg}

```xo
fn co_collect_msg(cx0: CoCx, pre: Str, m: MessageDesc) -> CoCx
```

[Source: `std/protodesc.xo:693`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L693)

### co_collect {#co_collect}

```xo
fn co_collect(cx0: CoCx, f: FileDesc) -> CoCx
```

[Source: `std/protodesc.xo:703`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L703)

### co_resolve {#co_resolve}

```xo
fn co_resolve(name: Str, extendee: Str, cx: CoCx) -> CoExt?
```

The extension of extendee an option's `(name)` names: by full name with a leading dot, else the one
whose full name ends with `.name`.

[Source: `std/protodesc.xo:714`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L714)

### co_le {#co_le}

```xo
fn co_le(var o: BytesBuilder, v: Int, n: Int)
```

[Source: `std/protodesc.xo:726`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L726)

### co_scalar {#co_scalar}

```xo
fn co_scalar(num: Int, kind: Int, type_name: Str, raw: Bytes, cx: CoCx) -> Bytes?
```

A scalar value as written for a field of kind, with its tag; None when it does not parse.

[Source: `std/protodesc.xo:731`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L731)

### co_elements {#co_elements}

```xo
fn co_elements(entries: List[(List[Str], Bytes)], repeated: Bool) -> List[List[(List[Str], Bytes)]]
```

A message field's value: its elements (one for a singular field, merged; each `{ ... }` of a repeated
one apart) from entries (path under the field, value), a path ending in `{` starting an element.

[Source: `std/protodesc.xo:796`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L796)

### co_write_message {#co_write_message}

```xo
fn co_write_message(var o: BytesBuilder, f: CoField, entries: List[(List[Str], Bytes)], cx: CoCx)
```

[Source: `std/protodesc.xo:816`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L816)

### co_message {#co_message}

```xo
fn co_message(type_name: Str, entries: List[(List[Str], Bytes)], cx: CoCx) -> Bytes
```

The fields of the message type_name that entries set ((path, value), path under that message), in
field number order; an extension of it named `[name]` among them.

[Source: `std/protodesc.xo:833`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L833)

### co_zero {#co_zero}

```xo
fn co_zero(f: CoField, cx: CoCx) -> Str
```

A field's zero value as an option value is written (a map entry's unset key or value).

[Source: `std/protodesc.xo:887`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L887)

### co_opts {#co_opts}

```xo
fn co_opts(opts: List[(Str, Bytes)], extendee: Str, cx: CoCx) -> Bytes
```

The custom options among opts as the extensions of extendee (`.google.protobuf.FieldOptions`), in
extension number order; each option of a repeated message extension is one element.

[Source: `std/protodesc.xo:900`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L900)

### co_key_path {#co_key_path}

```xo
fn co_key_path(k: Str) -> List[Str]
```

An aggregate key or an option name's path as a path: dotted names, an extension's name kept whole
and bracketed (`[a.b].c` and `(a.b).c` are `[a.b]`, `c`).

[Source: `std/protodesc.xo:962`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L962)

### co_bracket {#co_bracket}

```xo
fn co_bracket(p: Str) -> Str
```

[Source: `std/protodesc.xo:980`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L980)

### co_enum {#co_enum}

```xo
fn co_enum(e: protoparse.Enum, d0: EnumDesc, cx: CoCx) -> EnumDesc
```

[Source: `std/protodesc.xo:986`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L986)

### co_message_desc {#co_message_desc}

```xo
fn co_message_desc(m: protoparse.Message, d0: MessageDesc, cx: CoCx) -> MessageDesc
```

[Source: `std/protodesc.xo:1010`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1010)

### co_file {#co_file}

```xo
fn co_file(f: protoparse.File, out0: FileDesc, cx: CoCx) -> FileDesc
```

out with the custom options of f's file, messages, fields, enums, values, services and methods.

[Source: `std/protodesc.xo:1079`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1079)

### b_unique {#b_unique}

```xo
fn b_unique(f: FileDesc) -> () ! protoparse.ParseErr
```

Every full name the file declares, once (protobuf-go's NewFile, desc_init.go makeBase: "descriptor
%q already declared"), checked in its order: the enums with their values (which are in the enum's
parent scope), the messages (each with its fields, oneofs, enums, nested messages and extensions),
the extensions, the services with their methods.

[Source: `std/protodesc.xo:1139`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1139)

### u_name {#u_name}

```xo
fn u_name(var seen: Set[Str], full: Str) -> () ! protoparse.ParseErr
```

[Source: `std/protodesc.xo:1152`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1152)

### u_enums {#u_enums}

```xo
fn u_enums(var seen: Set[Str], pre: Str, es: List[EnumDesc]) -> () ! protoparse.ParseErr
```

[Source: `std/protodesc.xo:1160`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1160)

### u_messages {#u_messages}

```xo
fn u_messages(var seen: Set[Str], pre: Str, ms: List[MessageDesc]) -> () ! protoparse.ParseErr
```

[Source: `std/protodesc.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1168)

### b_syms {#b_syms}

```xo
fn b_syms(var syms: Map[Str, Int], pre: Str, m: protoparse.Message)
```

[Source: `std/protodesc.xo:1182`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1182)

### b_syms_desc {#b_syms_desc}

```xo
fn b_syms_desc(var syms: Map[Str, Int], pre: Str, m: MessageDesc)
```

[Source: `std/protodesc.xo:1189`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1189)

### b_scalar {#b_scalar}

```xo
fn b_scalar(t: Str) -> Int
```

The scalar type of a proto keyword, 0 for a named type.

[Source: `std/protodesc.xo:1197`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1197)

### b_resolve {#b_resolve}

```xo
fn b_resolve(syms: Map[Str, Int], scope: Str, t: Str) -> (Str, Int) ! protoparse.ParseErr
```

protobuf's scoping: `.a.B` is absolute; otherwise the innermost scope outward whose
`scope.FIRST` names a symbol or a package prefix decides, and the whole name must then be found
there. The type name with its leading dot, and TYPE_MESSAGE or TYPE_ENUM.

[Source: `std/protodesc.xo:1221`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1221)

### b_is_package {#b_is_package}

```xo
fn b_is_package(syms: Map[Str, Int], name: Str) -> Bool
```

[Source: `std/protodesc.xo:1253`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1253)

### json_name_of {#json_name_of}

```xo
fn json_name_of(name: Str) -> Str
```

protoc's ToJsonName: each `_` dropped and the character after it in upper case.

[Source: `std/protodesc.xo:1262`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1262)

### map_entry_name {#map_entry_name}

```xo
fn map_entry_name(field: Str) -> Str
```

protoc's MapEntryName: the field name in CamelCase and `Entry`.

[Source: `std/protodesc.xo:1273`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1273)

### b_cap {#b_cap}

```xo
fn b_cap(s: Str) -> Str
```

s with its first byte in upper case (proto names are ASCII).

[Source: `std/protodesc.xo:1282`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1282)

### b_label {#b_label}

```xo
fn b_label(f: protoparse.Field) -> Int
```

[Source: `std/protodesc.xo:1286`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1286)

### b_type {#b_type}

```xo
fn b_type(syms: Map[Str, Int], scope: Str, t: Str) -> (Int, Str) ! protoparse.ParseErr
```

The field's type: a scalar, or a message or enum resolved in scope.

[Source: `std/protodesc.xo:1291`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1291)

### b_message {#b_message}

```xo
fn b_message(syms: Map[Str, Int], scope: Str, m: protoparse.Message, proto3: Bool) -> MessageDesc ! protoparse.ParseErr
```

[Source: `std/protodesc.xo:1298`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1298)

### b_default {#b_default}

```xo
fn b_default(kind: Int, raw: Bytes) -> Str
```

A number default as protoc writes it: an integer in decimal (`0x10` is `16`), a float or double as
protoc's SimpleDtoa (15 significant digits, 17 when 15 do not round trip; `.25` is `0.25`, `inf`,
`nan`); other kinds as written.

[Source: `std/protodesc.xo:1384`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1384)

### c_escape {#c_escape}

```xo
fn c_escape(b: Bytes) -> Str
```

protoc's CEscape: `\n \r \t \" \' \\` escaped, other bytes outside printable ASCII as 3 octal digits.

[Source: `std/protodesc.xo:1423`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1423)

### b_extend {#b_extend}

```xo
fn b_extend(syms: Map[Str, Int], scope: Str, x: protoparse.Extend, proto3: Bool) -> List[FieldDesc] ! protoparse.ParseErr
```

An `extend` block's fields, the extendee and types resolved in scope.

[Source: `std/protodesc.xo:1447`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1447)

### b_enum {#b_enum}

```xo
fn b_enum(e: protoparse.Enum) -> EnumDesc
```

[Source: `std/protodesc.xo:1462`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1462)

### aggregate_fields {#aggregate_fields}

```xo
fn aggregate_fields(kind: Str) -> List[(Str, Int, Int, Str)]
```

The fields of the aggregate option values build writes (descriptor.proto's own options).

[Source: `std/protodesc.xo:1505`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1505)

### b_opts {#b_opts}

```xo
fn b_opts(opts: List[(Str, Bytes)], known: List[(Str, Int, Int, Str)]) -> (Bytes, Bool)
```

The options message of the known options in `opts`, fields in number order (protoc serializes the
options message), and whether any was given.

[Source: `std/protodesc.xo:1532`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1532)

### build_with_source_info {#build_with_source_info}

```xo
pub fn build_with_source_info(src: Str, name: Str, deps: List[FileDesc] = [], extra_comments: Bool = false, extra_option_locations: Bool = false) -> FileDesc ! protoparse.ParseErr
```

`src` parsed and built (as `build`), with `source_code_info` set as protoc writes it with
`--include_source_info`: the locations of the file, its declarations and their parts (names,
numbers, labels, types, options), and the leading, trailing and detached comments of each
declaration. `extra_comments` and `extra_option_locations` are protocompile's
SourceInfoExtraComments (every location takes the comments around it, not only a declaration's)
and SourceInfoExtraOptionLocations (a location for each field set inside an option's message
literal) modes.

[Source: `std/protodesc.xo:1605`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1605)

### co_cx {#co_cx}

```xo
fn co_cx(out: FileDesc, deps: List[FileDesc]) -> CoCx
```

[Source: `std/protodesc.xo:1645`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1645)

### sw_is {#sw_is}

```xo
fn sw_is(w: Sw, s: Str) -> Bool
```

[Source: `std/protodesc.xo:1652`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1652)

### sw_tok_is {#sw_tok_is}

```xo
fn sw_tok_is(w: Sw, i: Int, s: Str) -> Bool
```

[Source: `std/protodesc.xo:1656`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1656)

### sw_close {#sw_close}

```xo
fn sw_close(w: Sw, open: Int) -> Int
```

The index of the token closing the bracket opened at token `open` (`{`, `[`, `(` or `<`).

[Source: `std/protodesc.xo:1661`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1661)

### sw_value_end {#sw_value_end}

```xo
fn sw_value_end(w: Sw, i: Int) -> Int
```

The last token of the value starting at token `i` (an aggregate, a list, a signed number, adjacent
strings, or one token).

[Source: `std/protodesc.xo:1681`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1681)

### sw_type_end {#sw_type_end}

```xo
fn sw_type_end(w: Sw, i: Int) -> Int
```

The last token of a type name starting at token `i` (`.a.b` is `.` then `a.b`; parts may be apart,
`a . b` or `a.` then `b`).

[Source: `std/protodesc.xo:1693`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1693)

### sw_group {#sw_group}

```xo
fn sw_group(w: Sw, ids: List[Int]) -> List[List[Int]]
```

Comments in groups: consecutive line comments with no blank line between are one group; each
block comment starts one.

[Source: `std/protodesc.xo:1711`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1711)

### sw_start_line {#sw_start_line}

```xo
fn sw_start_line(w: Sw, t: Int) -> Int
```

[Source: `std/protodesc.xo:1732`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1732)

### sw_attribute {#sw_attribute}

```xo
fn sw_attribute(w: Sw, prev: Int, tok: Int) -> (List[Int], List[List[Int]], List[Int])
```

(trailing comments of prev, detached groups and leading comments of tok); prev is -1 for none.

[Source: `std/protodesc.xo:1735`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1735)

### sw_donate {#sw_donate}

```xo
fn sw_donate(w: Sw, prev: Int, tok: Int, lead: List[List[Int]]) -> (List[Int], List[List[Int]])
```

[Source: `std/protodesc.xo:1750`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1750)

### sw_attach {#sw_attach}

```xo
fn sw_attach(w: Sw, prev: Int, tok: Int, has_trail: Bool, lead: List[List[Int]]) -> (List[List[Int]], List[Int])
```

[Source: `std/protodesc.xo:1770`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1770)

### sw_used {#sw_used}

```xo
fn sw_used(var w: Sw, g: List[Int]) -> Bool
```

Whether the group starting with comment g[0] went to a location already (and marks it).

[Source: `std/protodesc.xo:1785`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1785)

### sw_text {#sw_text}

```xo
fn sw_text(w: Sw, g: List[Int]) -> Str
```

A group's text as protoc keeps it: line comments without `//`, each with its newline; a block
comment without `/*` and `*/`, each later line without its indent and a leading `*`.

[Source: `std/protodesc.xo:1794`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1794)

### sw_packed {#sw_packed}

```xo
fn sw_packed(var o: BytesBuilder, num: Int, vs: List[Int])
```

[Source: `std/protodesc.xo:1828`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1828)

### sw_str {#sw_str}

```xo
fn sw_str(var o: BytesBuilder, num: Int, s: Str)
```

[Source: `std/protodesc.xo:1838`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1838)

### sw_span {#sw_span}

```xo
fn sw_span(w: Sw, s: Int, e: Int) -> List[Int]
```

[Source: `std/protodesc.xo:1845`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1845)

### sw_emit {#sw_emit}

```xo
fn sw_emit(var w: Sw, path: List[Int], span: List[Int], lead: Str?, trail: Str?, det: List[Str])
```

[Source: `std/protodesc.xo:1851`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1851)

### sw_loc {#sw_loc}

```xo
fn sw_loc(var w: Sw, s: Int, e: Int, path: List[Int])
```

A location for tokens s..e: without comments, or with the comments around them in the
SourceInfoExtraComments mode (protocompile's newLoc).

[Source: `std/protodesc.xo:1866`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1866)

### sw_loc0 {#sw_loc0}

```xo
fn sw_loc0(var w: Sw, s: Int, e: Int, path: List[Int])
```

A location without comments in every mode (protocompile's newLocWithoutComments: the file, an
option statement, a group's field, label and name, whose comments go to the group's message).

[Source: `std/protodesc.xo:1876`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1876)

### sw_loc_c {#sw_loc_c}

```xo
fn sw_loc_c(var w: Sw, s: Int, e: Int, tr: Int, path: List[Int])
```

A location for tokens s..e with the comments before s and the trailing comment of token `tr`.

[Source: `std/protodesc.xo:1879`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1879)

### sw_extendee {#sw_extendee}

```xo
fn sw_extendee(kind: Int) -> Str
```

[Source: `std/protodesc.xo:1909`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1909)

### sw_known {#sw_known}

```xo
fn sw_known(kind: Int, name: Str) -> (Int, Bool, Str)?
```

A known option's field number in the options message of kind, whether it is repeated, and its
message type (`builtin:NAME`, sw_fields) or "".

[Source: `std/protodesc.xo:1925`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1925)

### sw_fields {#sw_fields}

```xo
fn sw_fields(w: Sw, type_name: Str) -> List[(Str, Int, Bool, Bool, Str)]
```

The fields of message type_name as (name, number, repeated, message, type name): from w.cx, or,
for descriptor.proto's own option messages (`builtin:NAME`), from the tables build uses, so a
file that does not import descriptor.proto has them too.

[Source: `std/protodesc.xo:1948`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1948)

### sw_extendee_of {#sw_extendee_of}

```xo
fn sw_extendee_of(type_name: Str) -> Str
```

The extendee name of type_name (a builtin: one's descriptor.proto name).

[Source: `std/protodesc.xo:1977`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1977)

### sw_opt_path {#sw_opt_path}

```xo
fn sw_opt_path(w: Sw, kind: Int, name: Str, var seen: Map[Str, Int]) -> (List[Int], Str)?
```

The path within the options message of kind that the option `name` sets (`-1` first for a field's
`default` and `json_name`, which are the field's own), with the index of a repeated field's value
counted in `seen`; None when it names nothing known.

[Source: `std/protodesc.xo:1984`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L1984)

### sw_next_index {#sw_next_index}

```xo
fn sw_next_index(path: List[Int], var seen: Map[Str, Int]) -> Int
```

The next index of the repeated field at path (relative to the options message) among the
element's options, counted in seen.

[Source: `std/protodesc.xo:2050`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2050)

### sw_children {#sw_children}

```xo
fn sw_children(var w: Sw, v: Int, opts_path: List[Int], rel: List[Int], type_name: Str, var seen: Map[Str, Int])
```

SourceInfoExtraOptionLocations: a location for each field an option's message literal (at token
v) sets, its path the option's (rel, relative to the options message at opts_path) and the field's
number, and its index when repeated; a list's elements each have one, and not the field
(protocompile's generateSourceInfoForOptionChildren). type_name is the literal's message type.

[Source: `std/protodesc.xo:2062`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2062)

### sw_opt_full {#sw_opt_full}

```xo
fn sw_opt_full(opts_path: List[Int], p: List[Int]) -> List[Int]
```

The option's path joined to the options path (a `-1` path is the element's own field).

[Source: `std/protodesc.xo:2130`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2130)

### sw_opt_node {#sw_opt_node}

```xo
fn sw_opt_node(w: Sw, at: Int) -> (Str, Int, Int)
```

`NAME = VALUE` from token at: its name, its value's first token and its last token.

[Source: `std/protodesc.xo:2136`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2136)

### sw_option_stmt {#sw_option_stmt}

```xo
fn sw_option_stmt(var w: Sw, opts_path: List[Int], kind: Int, var seen: Map[Str, Int])
```

An `option NAME = VALUE;` statement at w.at.

[Source: `std/protodesc.xo:2147`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2147)

### sw_compact {#sw_compact}

```xo
fn sw_compact(var w: Sw, opts_path: List[Int], kind: Int)
```

A `[ ... ]` option list at w.at, when there is one.

[Source: `std/protodesc.xo:2160`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2160)

### sw_file {#sw_file}

```xo
fn sw_file(var w: Sw)
```

[Source: `std/protodesc.xo:2186`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2186)

### sw_message {#sw_message}

```xo
fn sw_message(var w: Sw, s: Int, n: Int, path: List[Int], field_path: List[Int])
```

A message (or a group's message) whose declaration starts at token s, its name at token n and its
`{` after the name (after the group's number and options); field_path is the group field's path.

[Source: `std/protodesc.xo:2249`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2249)

### sw_field {#sw_field}

```xo
fn sw_field(var w: Sw, path: List[Int], ext_s: Int, ext_e: Int, in_oneof: Bool, msg_path: List[Int]) -> Int
```

A field at w.at (path its location; extendee the tokens of an extension's extendee, or -1), and
whether it was a map (1), a group (2, its message at msg_path) or neither (0).

[Source: `std/protodesc.xo:2304`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2304)

### sw_extend {#sw_extend}

```xo
fn sw_extend(var w: Sw, exts_path: List[Int], ext0: Int, msgs_path: List[Int], msg0: Int) -> (Int, Int)
```

An `extend NAME { ... }` at w.at: its fields at exts_path + [index from ext], a group's message at
msgs_path + [index from msg]; the next indexes.

[Source: `std/protodesc.xo:2357`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2357)

### sw_oneof {#sw_oneof}

```xo
fn sw_oneof(var w: Sw, path: List[Int], fields_path: List[Int], field0: Int, msgs_path: List[Int], msg0: Int) -> (Int, Int)
```

A `oneof NAME { ... }` at w.at; the next field and nested message indexes.

[Source: `std/protodesc.xo:2381`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2381)

### sw_range {#sw_range}

```xo
fn sw_range(w: Sw, i: Int) -> (Int, Int, Int)
```

The tokens of a range or number starting at i (`-` and its number, `a to b`, `a to max`): its last
token, and the start's and the end's last tokens and the end's first.

[Source: `std/protodesc.xo:2409`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2409)

### sw_reserved {#sw_reserved}

```xo
fn sw_reserved(var w: Sw, path: List[Int], ranges_tag: Int, names_tag: Int, r0: Int, n0: Int) -> (Int, Int)
```

`reserved ...;` at w.at in a message or enum (ranges at path + [ranges_tag], names at
path + [names_tag]); the next range and name indexes.

[Source: `std/protodesc.xo:2419`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2419)

### sw_ext_ranges {#sw_ext_ranges}

```xo
fn sw_ext_ranges(var w: Sw, path: List[Int], r0: Int) -> Int
```

`extensions ...;` at w.at; the next range index.

[Source: `std/protodesc.xo:2459`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2459)

### sw_enum {#sw_enum}

```xo
fn sw_enum(var w: Sw, path: List[Int])
```

[Source: `std/protodesc.xo:2493`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2493)

### sw_service {#sw_service}

```xo
fn sw_service(var w: Sw, path: List[Int])
```

[Source: `std/protodesc.xo:2533`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2533)

### sw_method {#sw_method}

```xo
fn sw_method(var w: Sw, path: List[Int])
```

[Source: `std/protodesc.xo:2556`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2556)
