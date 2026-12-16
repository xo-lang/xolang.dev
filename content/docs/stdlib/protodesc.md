---
title: "std/protodesc"
linkTitle: "protodesc"
description: "The descriptors of google/protobuf/ descriptor.proto that reflection, ProtoJSON and Any resolve names through: FileDescriptorProto and the messages under it as Xo values, with the wire codec written by hand over std/protobuf (derive Proto does not expand in std)."
toc: true
module: "std/protodesc"
source: "https://github.com/xo-lang/xo/blob/main/std/protodesc.xo"
generated: "scripts/sync-content.py from `xo doc std/protodesc`; edit the doc comments in the Xo repo, not this file"
---
156 declarations that are not pub are not shown (`xo doc --all` shows them).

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
- type [`Report`](#Report)
- fn [`encode`](#encode)
- fn [`decode`](#decode)
- fn [`build`](#build)
- fn [`build_report`](#build_report)
- fn [`build_with_source_info`](#build_with_source_info)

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

## Types

### ReservedRange {#ReservedRange}

```xo
pub struct ReservedRange {
  pub start: Int
  pub end: Int
  pub presence: Int = 0
  pub unknown: Bytes = b""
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
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:76`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L76)

### OneofDesc {#OneofDesc}

```xo
pub struct OneofDesc {
  pub name: Str
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:92`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L92)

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
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

FieldDescriptorProto. `kind` is the proto `type` (TYPE_*), `type_name` the fully qualified name with
its leading dot (`.pkg.Msg`) for a message or enum field.

[Source: `std/protodesc.xo:109`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L109)

### EnumValueDesc {#EnumValueDesc}

```xo
pub struct EnumValueDesc {
  pub name: Str
  pub number: Int
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:137`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L137)

### EnumDesc {#EnumDesc}

```xo
pub struct EnumDesc {
  pub name: Str
  pub value: List[EnumValueDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub reserved_range: List[ReservedRange] = []
  pub reserved_name: List[Str] = []
  pub visibility: Int = 0
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:153`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L153)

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
  pub visibility: Int = 0
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:174`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L174)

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
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:200`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L200)

### ServiceDesc {#ServiceDesc}

```xo
pub struct ServiceDesc {
  pub name: Str
  pub method: List[MethodDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

[Source: `std/protodesc.xo:222`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L222)

### FileDesc {#FileDesc}

```xo
pub struct FileDesc {
  pub name: Str
  pub package: Str = ""
  pub dependency: List[Str] = []
  pub public_dependency: List[Int] = []
  pub weak_dependency: List[Int] = []
  pub option_dependency: List[Str] = []
  pub message_type: List[MessageDesc] = []
  pub enum_type: List[EnumDesc] = []
  pub service: List[ServiceDesc] = []
  pub extension: List[FieldDesc] = []
  pub options: Bytes = b""
  pub options_set: Bool = false
  pub source_code_info: Bytes = b""
  pub syntax: Str = ""
  pub edition: Int = 0
  pub presence: Int = 0
  pub unknown: Bytes = b""
} derive Eq
```

FileDescriptorProto. `syntax` is `proto2` (written as empty), `proto3` or `editions`.

[Source: `std/protodesc.xo:239`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L239)

### Report {#Report}

```xo
pub struct Report {
  pub desc: FileDesc?
  pub errors: List[protoparse.ParseErr]
  pub warnings: List[protoparse.ParseErr]
}
```

What build_report found: the descriptor when there was no error, every
error (a syntax error alone, as it stops the parse), and the warnings
(decision #933: protocompile's reporter).

[Source: `std/protodesc.xo:858`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L858)

## Functions

### encode {#encode}

```xo
pub fn encode(f: FileDesc) -> Bytes
```

The wire bytes of `f` (a serialized FileDescriptorProto), fields in field number order.

[Source: `std/protodesc.xo:270`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L270)

### decode {#decode}

```xo
pub fn decode(data: Bytes) -> FileDesc ! protobuf.ProtoErr
```

The FileDescriptorProto of `data`; the wire reader's errors, and `Utf8` for a name that is not text.

[Source: `std/protodesc.xo:362`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L362)

### build {#build}

```xo
pub fn build(f: protoparse.File, name: Str, deps: List[FileDesc] = []) -> FileDesc ! protoparse.ParseErr
```

The FileDescriptorProto protoc writes (`--descriptor_set_out`, no source info) for `f` parsed from
the file `name`; `deps` are the descriptors of the files it imports (and theirs), for the names it
uses from them. An unknown type is an error at line 0, as are what protoc and protodesc.NewFile reject
(an import missing from deps, a field number outside 1 to 536870911, a default on a field without
presence or in proto3, an rpc type that is not a message). Options descriptor.proto does not define
(custom options) and aggregate option values are left out.

[Source: `std/protodesc.xo:841`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L841)

### build_report {#build_report}

```xo
pub fn build_report(src: Str, name: Str, deps: List[FileDesc] = []) -> Report
```

build from the source of the file `name`, as protocompile's Compiler
with a Reporter that returns nil (decision #933, task #2354): the
parser's and build's checks each add an error and the compile goes on,
so one run reports them all; a syntax error still ends it. The
warnings are protocompile's: an import nothing uses (public ones
aside) and a JSON name conflict that proto2 (or json_format
LEGACY_BEST_EFFORT) allows.

[Source: `std/protodesc.xo:871`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L871)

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

[Source: `std/protodesc.xo:2362`](https://github.com/xo-lang/xo/blob/main/std/protodesc.xo#L2362)
