---
title: "std/protoparse"
linkTitle: "protoparse"
description: "A parser for `.proto` files (proto3), for `xo proto gen`."
toc: true
module: "std/protoparse"
source: "https://github.com/xo-lang/xo/blob/main/std/protoparse.xo"
generated: "scripts/sync-content.py from `xo doc std/protoparse`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`KEYWORDS`](#KEYWORDS)
- const [`MAP_KEYS`](#MAP_KEYS)
- const [`XO_KEYWORDS`](#XO_KEYWORDS)
- type [`ParseErr`](#ParseErr)
  - method [`ParseErr.display`](#ParseErr.display)
- type [`Kind`](#Kind)
- type [`Token`](#Token)
- type [`Comment`](#Comment)
- type [`Lexed`](#Lexed)
- type [`Pc`](#Pc)
- type [`Field`](#Field)
- type [`Extend`](#Extend)
- type [`EnumValue`](#EnumValue)
- type [`Enum`](#Enum)
- type [`Message`](#Message)
- type [`Rpc`](#Rpc)
- type [`Service`](#Service)
- type [`File`](#File)
- type [`P`](#P)
- type [`GenPack`](#GenPack)
- fn [`tokens`](#tokens)
- fn [`pc_at`](#pc_at)
- fn [`lex`](#lex)
- fn [`hex_val`](#hex_val)
- fn [`str_escape`](#str_escape)
- fn [`attribute_comments`](#attribute_comments)
- fn [`parse`](#parse)
- fn [`gen`](#gen)
- fn [`gen_set`](#gen_set)
- fn [`g_names`](#g_names)
- fn [`is_letter`](#is_letter)
- fn [`is_digit`](#is_digit)
- fn [`p_err`](#p_err)
- fn [`p_peek`](#p_peek)
- fn [`p_is`](#p_is)
- fn [`p_expect`](#p_expect)
- fn [`p_ident`](#p_ident)
- fn [`p_name`](#p_name)
- fn [`bool_value_ok`](#bool_value_ok)
- fn [`p_type`](#p_type)
- fn [`p_int`](#p_int)
- fn [`p_str`](#p_str)
- fn [`p_str_bytes`](#p_str_bytes)
- fn [`p_skip_stmt`](#p_skip_stmt)
- fn [`p_extend`](#p_extend)
- fn [`p_option_stmt`](#p_option_stmt)
- fn [`tok_desc`](#tok_desc)
- fn [`p_unexpected`](#p_unexpected)
- fn [`p_ident_tok`](#p_ident_tok)
- fn [`p_option`](#p_option)
- fn [`p_aggregate`](#p_aggregate)
- fn [`aggregate_pairs`](#aggregate_pairs)
- fn [`aggregate_items`](#aggregate_items)
- fn [`p_constant`](#p_constant)
- fn [`p_opts`](#p_opts)
- fn [`p_ranges`](#p_ranges)
- fn [`p_ranges_opts`](#p_ranges_opts)
- fn [`check_fields`](#check_fields)
- fn [`is_identifier`](#is_identifier)
- fn [`range_order`](#range_order)
- fn [`check_overlap`](#check_overlap)
- fn [`check_ext_reserved`](#check_ext_reserved)
- fn [`p_enum`](#p_enum)
- fn [`p_field`](#p_field)
- fn [`field_opts`](#field_opts)
- fn [`p_message`](#p_message)
- fn [`p_message_body`](#p_message_body)
- fn [`p_service`](#p_service)
- fn [`g_snake`](#g_snake)
- fn [`g_service`](#g_service)
- fn [`g_camel`](#g_camel)
- fn [`g_tname`](#g_tname)
- fn [`g_wkt`](#g_wkt)
- fn [`g_scalar`](#g_scalar)
- fn [`g_collect`](#g_collect)
- fn [`g_resolve`](#g_resolve)
- fn [`g_enum`](#g_enum)
- fn [`g_feature`](#g_feature)
- fn [`g_enum_gens`](#g_enum_gens)
- fn [`g_unpacked`](#g_unpacked)
- fn [`g_delimited`](#g_delimited)
- fn [`g_is_msg`](#g_is_msg)
- fn [`g_field_name`](#g_field_name)
- fn [`g_message`](#g_message)
- fn [`g_type`](#g_type)

## Constants

### KEYWORDS {#KEYWORDS}

```xo
const KEYWORDS = ["syntax", "edition", "import", "weak", "public", "package", "option", "true", "false", "inf", "nan", "repeated", "optional", "required", "double", "float", "int32", "int64", "uint32", "uint64", "sint32", "sint64", "fixed32", "fixed64", "sfixed32", "sfixed64", "bool", "string", "bytes", "group", "oneof", "map", "extensions", "to", "max", "reserved", "enum", "message", "extend", "service", "rpc", "stream", "returns"]
```

`NAME = VALUE` of an option: NAME's tokens joined (`(my.ext).field`), VALUE a constant (a string
unquoted, a negative number with its sign) or an aggregate `{ key: value ... }`, kept as `{`, then
each key and value separated by U+1F and the pairs by U+1E, then `}` (`aggregate_pairs` reads
it); an aggregate holding another one is `{}`.
protocompile's keywords: its errors quote one (`unexpected "enum"`)
where another identifier is `identifier`.

[Source: `std/protoparse.xo:764`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L764)

### MAP_KEYS {#MAP_KEYS}

```xo
const MAP_KEYS = ["int32", "int64", "uint32", "uint64", "sint32", "sint64", "fixed32", "fixed64", "sfixed32", "sfixed64", "bool", "string"]
```

The types a map's key may have (protoc's mapKeyType).

[Source: `std/protoparse.xo:767`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L767)

### XO_KEYWORDS {#XO_KEYWORDS}

```xo
const XO_KEYWORDS = ["as", "break", "const", "continue", "defer", "else", "ensures", "enum", "fn", "for", "if", "in", "interface", "invariant", "let", "match", "pub", "requires", "return", "select", "struct", "test", "type", "use", "uses", "var", "while"]
```

Xo's keywords (core 1.4): a .proto field or oneof with one of these
names cannot keep it as an Xo field name.

[Source: `std/protoparse.xo:1790`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1790)

## Types

### ParseErr {#ParseErr}

```xo
pub struct ParseErr {
  pub line: Int
  pub col: Int
  pub msg: Str
}
```

Where and why a parse failed; the position is 1 based.

[Source: `std/protoparse.xo:7`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L7)

#### ParseErr.display {#ParseErr.display}

```xo
pub fn (e: ParseErr) display() -> Str
```

`LINE:COL: MSG`.

[Source: `std/protoparse.xo:14`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L14)

### Kind {#Kind}

```xo
pub enum Kind {
  Ident
  Int
  Float
  Str
  Sym
}
```

A token kind: an identifier (dots allowed inside, as in `foo.Bar`), an integer, a float, a
string literal (unquoted, escapes decoded), or one symbol character.

[Source: `std/protoparse.xo:18`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L18)

### Token {#Token}

```xo
pub struct Token {
  pub kind: Kind
  pub text: Str
  pub line: Int
  pub col: Int
  pub raw: Bytes = b""
  pub pcol: Int = 0
  pub pend: Int = 0
}
```

[Source: `std/protoparse.xo:26`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L26)

### Comment {#Comment}

```xo
pub struct Comment {
  pub text: Str
  pub line: Int
  pub col: Int
  pub end_line: Int
  pub end_col: Int
  pub nl: Bool
  pub tok: Int
  pub trailing: Bool = false
}
```

A comment, kept for source info (`protodesc.build_with_source_info`): its text as written (a line
comment without its newline), protoc's line (0 based) and columns of its first byte and of the byte
after it, and the token it belongs to, `tok` (an index into the tokens, their count for the end of the
file), as that token's trailing comment or one of its leading ones (protocompile's lexer rules).

[Source: `std/protoparse.xo:48`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L48)

### Lexed {#Lexed}

```xo
pub struct Lexed {
  pub tokens: List[Token]
  pub comments: List[Comment]
  pub eof_line: Int
  pub eof_col: Int
}
```

The tokens and comments of a file, and protoc's position of its end (0 based line and column).

[Source: `std/protoparse.xo:61`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L61)

### Pc {#Pc}

```xo
struct Pc {
  ls: Int
  i: Int
  c: Int
}
```

A cursor for protoc's columns on the line starting at byte `ls`: byte `i` is at column `c`.

[Source: `std/protoparse.xo:69`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L69)

### Field {#Field}

```xo
pub struct Field {
  pub name: Str
  pub num: Int
  pub typ: Str
  pub key: Str
  pub repeated: Bool
  pub optional: Bool
  pub required: Bool
  pub oneof: Str
  pub group: Bool = false
  pub default_value: Bytes = b""
  pub json_name: Str = ""
  pub options: List[(Str, Bytes)] = []
}
```

A field of a message. `typ` is the type as written (`int32`, `Other.Msg`); for a map it is the
value type and `key` the key type. `oneof` names the oneof it belongs to, or is empty.

[Source: `std/protoparse.xo:312`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L312)

### Extend {#Extend}

```xo
pub struct Extend {
  pub extendee: Str
  pub fields: List[Field]
}
```

An `extend NAME { ... }` block: the extended message as written and the extension fields.

[Source: `std/protoparse.xo:334`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L334)

### EnumValue {#EnumValue}

```xo
pub struct EnumValue {
  pub name: Str
  pub num: Int
  pub options: List[(Str, Bytes)] = []
}
```

[Source: `std/protoparse.xo:339`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L339)

### Enum {#Enum}

```xo
pub struct Enum {
  pub name: Str
  pub values: List[EnumValue]
  pub options: List[(Str, Bytes)] = []
  pub reserved: List[(Int, Int)] = []
  pub reserved_names: List[Str] = []
}
```

[Source: `std/protoparse.xo:345`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L345)

### Message {#Message}

```xo
pub struct Message {
  pub name: Str
  pub fields: List[Field]
  pub oneofs: List[Str]
  pub nested: List[Message]
  pub enums: List[Enum]
  pub options: List[(Str, Bytes)] = []
  pub reserved: List[(Int, Int)] = []
  pub reserved_names: List[Str] = []
  pub extensions: List[(Int, Int)] = []
  pub extension_options: List[List[(Str, Bytes)]] = []
  pub map_at: List[Int] = []
  pub extends: List[Extend] = []
  pub oneof_options: List[List[(Str, Bytes)]] = []
}
```

[Source: `std/protoparse.xo:354`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L354)

### Rpc {#Rpc}

```xo
pub struct Rpc {
  pub name: Str
  pub req: Str
  pub resp: Str
  pub client_stream: Bool
  pub server_stream: Bool
  pub options: List[(Str, Bytes)] = []
  pub body: Bool = false
}
```

[Source: `std/protoparse.xo:377`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L377)

### Service {#Service}

```xo
pub struct Service {
  pub name: Str
  pub rpcs: List[Rpc]
  pub options: List[(Str, Bytes)] = []
}
```

[Source: `std/protoparse.xo:388`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L388)

### File {#File}

```xo
pub struct File {
  pub syntax: Str
  pub package: Str
  pub imports: List[Str]
  pub public_imports: List[Str] = []
  pub messages: List[Message]
  pub enums: List[Enum]
  pub services: List[Service]
  pub options: List[(Str, Bytes)] = []
  pub weak_imports: List[Str] = []
  pub extends: List[Extend] = []
  pub edition: Str = ""
}
```

[Source: `std/protoparse.xo:394`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L394)

### P {#P}

```xo
struct P {
  ts: List[Token]
  at: Int
  proto2: Bool
  editions: Bool = false
  fat: List[(Int, Int)] = []
  names_at: List[Int] = []
}
```

[Source: `std/protoparse.xo:574`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L574)

### GenPack {#GenPack}

```xo
struct GenPack {
  proto2: Bool
  enums: List[Str]
  editions: Bool = false
  presence: Str = "EXPLICIT"
  repeated: Str = "PACKED"
  encoding: Str = "LENGTH_PREFIXED"
}
```

What gen needs to write a repeated field unpacked as protoc does: the file's syntax and the generated
names of its enums.

[Source: `std/protoparse.xo:1728`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1728)

## Functions

### tokens {#tokens}

```xo
pub fn tokens(src: Str) -> List[Token] ! ParseErr
```

The tokens of `src` without comments (`//` and `/* */`). A token never spans lines except
inside a comment.

[Source: `std/protoparse.xo:42`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L42)

### pc_at {#pc_at}

```xo
fn pc_at(b: Bytes, var pc: Pc, ls: Int, to: Int) -> Int
```

Protoc's column of byte `to` on the line starting at byte `ls`: a byte is one column, a tab moves to
the next multiple of 8.

[Source: `std/protoparse.xo:77`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L77)

### lex {#lex}

```xo
pub fn lex(src: Str) -> Lexed ! ParseErr
```

The tokens of `src` with each token's protoc columns, and its comments, each given to the token
before it as a trailing comment or to the one after it as a leading one.

[Source: `std/protoparse.xo:96`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L96)

### hex_val {#hex_val}

```xo
fn hex_val(c: Int) -> Int
```

[Source: `std/protoparse.xo:207`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L207)

### str_escape {#str_escape}

```xo
fn str_escape(b: Bytes, i0: Int, var sb: BytesBuilder) -> Int
```

The escape at b[i] (a backslash) of a string literal, written to sb as protoc reads it: `\n \t \r \a \b
\f \v \\ \' \" \?`, up to 3 octal digits, `\x` and up to 2 hex digits, `\u` and 4 or `\U` and 8 hex digits
(as UTF-8); any other character stands for itself. The index after it.

[Source: `std/protoparse.xo:217`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L217)

### attribute_comments {#attribute_comments}

```xo
fn attribute_comments(var cs: List[Comment], toks: List[Token], eof_line: Int)
```

protocompile's lexer rule: of the comments between two tokens, the first is the earlier token's
trailing comment when it starts on that token's line, the later token (the end of the file counts
as on the next line) is on a later line, and it is a line comment, one of several, or a block
comment ending before the later token's line. The rest lead the later token.

[Source: `std/protoparse.xo:288`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L288)

### parse {#parse}

```xo
pub fn parse(src: Str) -> File ! ParseErr
```

Parses a proto3 or proto2 file. Options are kept as (name, value) pairs on the file, messages,
fields, enums, values, services and rpcs (an aggregate value as `{}`), with
a field's `default` and `json_name` in their own fields; `reserved` and `extensions` ranges and
names are kept; `extend` blocks are read and dropped. In proto2 every field outside a oneof needs a
label (`required`, `optional` or `repeated`); a `group` becomes a nested message and a field of
that type named in lower case. A proto3 file rejects `required` and `group`.

[Source: `std/protoparse.xo:418`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L418)

### gen {#gen}

```xo
pub fn gen(f: File) -> Str ! ParseErr
```

Xo source for the messages, enums and oneofs of `f`, using `derive Proto` (decision 0530):
a nested type `Inner` of `Outer` becomes `OuterInner`, a oneof `kind` of `Msg` the enum
`MsgKind` held in an optional field marked `proto "oneof"`, an enum an open `Int` enum with a
catch-all `Other(v: Int)`. Fields keep their proto names. Services are not generated here.

[Source: `std/protoparse.xo:499`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L499)

### gen_set {#gen_set}

```xo
pub fn gen_set(files: List[(Str, File)]) -> List[Str] ! ParseErr
```

The Xo source of each file of a set, in the order given; each file is `(import path, File)`, the path as
other files of the set import it, or a path ending in `/` and that import path. A type resolves as protoc
resolves it: in the file's own package scopes first, then among the types of the files it imports and the
files those import with `import public`. The generated sources share one Xo package (`xo proto gen
--out=DIR`), so a message keeps the name `gen` gives it in its own file and every type is `pub`; an
enum of another file is taken as derive Proto takes it (decision 0683 item 4). A well-known type of
google/protobuf is std/protowkt's (`google.protobuf.Timestamp` is `protowkt.Timestamp`, and the
source starts `use std/protowkt`); any other type outside the set is an error.

[Source: `std/protoparse.xo:512`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L512)

### g_names {#g_names}

```xo
fn g_names(f: File, out: List[(Str, Str)]) -> List[(Str, Str)]
```

The declared names of `f`'s types, fully qualified by its package, with their generated names (the
same for an imported file's: the set's sources share one Xo package, and derive Proto takes an enum
of another file of it, decision 0683 item 4).

[Source: `std/protoparse.xo:562`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L562)

### is_letter {#is_letter}

```xo
fn is_letter(c: Int) -> Bool
```

[Source: `std/protoparse.xo:570`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L570)

### is_digit {#is_digit}

```xo
fn is_digit(c: Int) -> Bool
```

[Source: `std/protoparse.xo:572`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L572)

### p_err {#p_err}

```xo
fn p_err(p: P, msg: Str) -> ParseErr
```

[Source: `std/protoparse.xo:586`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L586)

### p_peek {#p_peek}

```xo
fn p_peek(p: P) -> Str
```

[Source: `std/protoparse.xo:598`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L598)

### p_is {#p_is}

```xo
fn p_is(p: P, s: Str) -> Bool
```

[Source: `std/protoparse.xo:600`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L600)

### p_expect {#p_expect}

```xo
fn p_expect(var p: P, s: Str) ! ParseErr
```

[Source: `std/protoparse.xo:604`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L604)

### p_ident {#p_ident}

```xo
fn p_ident(var p: P) -> Str ! ParseErr
```

[Source: `std/protoparse.xo:610`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L610)

### p_name {#p_name}

```xo
fn p_name(var p: P, expecting: Str) -> Str ! ParseErr
```

A declared name (message, enum, value, field, oneof, service, rpc): one identifier, where protoc's
grammar has no dotted name (`message M.`: syntax error at the `.`, expecting what follows the name).

[Source: `std/protoparse.xo:620`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L620)

### bool_value_ok {#bool_value_ok}

```xo
fn bool_value_ok(p: P, at: Int) -> Bool
```

protocompile's check of allow_alias and message_set_wire_format (parser/validate.go, result.go): the
value, the token at `at`, is the identifier `true` or `false` (`"true"`, `1`, `true0x10` are errors).

[Source: `std/protoparse.xo:631`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L631)

### p_type {#p_type}

```xo
fn p_type(var p: P) -> Str ! ParseErr
```

A type name, possibly starting with a dot. Its parts may be apart (`foo . Bar`, a comment or a line
between them), as protoc reads it.

[Source: `std/protoparse.xo:637`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L637)

### p_int {#p_int}

```xo
fn p_int(var p: P) -> Int ! ParseErr
```

[Source: `std/protoparse.xo:657`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L657)

### p_str {#p_str}

```xo
fn p_str(var p: P) -> Str ! ParseErr
```

[Source: `std/protoparse.xo:677`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L677)

### p_str_bytes {#p_str_bytes}

```xo
fn p_str_bytes(var p: P) -> Bytes ! ParseErr
```

A string literal's bytes, adjacent literals concatenated: escapes that give invalid UTF-8 (`"\377"`)
keep their bytes, as protoc reads them.

[Source: `std/protoparse.xo:683`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L683)

### p_skip_stmt {#p_skip_stmt}

```xo
fn p_skip_stmt(var p: P) ! ParseErr
```

Skips tokens up to and including the next `;` outside brackets and braces.

[Source: `std/protoparse.xo:698`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L698)

### p_extend {#p_extend}

```xo
fn p_extend(var p: P) -> (Extend, List[Message]) ! ParseErr
```

`extend NAME { fields }` after `extend`: the fields as a message's, and the messages of its groups
(protoc puts them among the messages of the scope the `extend` is in, where it is).

[Source: `std/protoparse.xo:718`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L718)

### p_option_stmt {#p_option_stmt}

```xo
fn p_option_stmt(var p: P) -> (Str, Bytes) ! ParseErr
```

`option NAME = VALUE;`: (NAME, VALUE as written; an aggregate `{ ... }` is `{}`).

[Source: `std/protoparse.xo:751`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L751)

### tok_desc {#tok_desc}

```xo
fn tok_desc(p: P) -> Str
```

The token at p as protocompile's syntax errors name it.

[Source: `std/protoparse.xo:770`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L770)

### p_unexpected {#p_unexpected}

```xo
fn p_unexpected(p: P, expecting: Str = "") -> ParseErr
```

protocompile's syntax error at p: `syntax error: unexpected X`, and
`, expecting Y` when one token would do.

[Source: `std/protoparse.xo:786`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L786)

### p_ident_tok {#p_ident_tok}

```xo
fn p_ident_tok(p: P) -> Bool
```

[Source: `std/protoparse.xo:790`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L790)

### p_option {#p_option}

```xo
fn p_option(var p: P, compact: Bool = false) -> (Str, Bytes) ! ParseErr
```

[Source: `std/protoparse.xo:792`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L792)

### p_aggregate {#p_aggregate}

```xo
fn p_aggregate(var p: P, prefix: Str, var pairs: List[Bytes]) -> () ! ParseErr
```

An aggregate option value `{ key: value ... }` from its `{`: each scalar as `KEY\u{1f}VALUE` in
pairs, a nested message's keys joined to its own with a dot (`limits.min`), in the order written.

[Source: `std/protoparse.xo:862`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L862)

### aggregate_pairs {#aggregate_pairs}

```xo
pub fn aggregate_pairs(v: Bytes) -> List[(Str, Bytes)]
```

The (key, value) pairs of an aggregate option value as `p_option` keeps it.

[Source: `std/protoparse.xo:916`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L916)

### aggregate_items {#aggregate_items}

```xo
pub fn aggregate_items(v: Bytes) -> List[(Str, Bytes)]
```

aggregate_pairs with an item (`KEY{`, "") where each nested message starts (`m { k: 1 } m { k: 2 }` is
`m{`, `m.k`, `m{`, `m.k`), so a repeated message field's elements stay apart.

[Source: `std/protoparse.xo:922`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L922)

### p_constant {#p_constant}

```xo
fn p_constant(var p: P) -> Bytes ! ParseErr
```

A constant: a string (adjacent ones joined, unquoted), or one token with an optional sign.

[Source: `std/protoparse.xo:933`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L933)

### p_opts {#p_opts}

```xo
fn p_opts(var p: P) -> List[(Str, Bytes)] ! ParseErr
```

A `[ ... ]` option list when present.

[Source: `std/protoparse.xo:953`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L953)

### p_ranges {#p_ranges}

```xo
fn p_ranges(var p: P, max: Int, signed: Bool = false) -> (List[(Int, Int)], List[Str]) ! ParseErr
```

`reserved` or `extensions` ranges (`1, 5 to 9, 20 to max`), or reserved names (`"a", "b"`), up to `;`.

[Source: `std/protoparse.xo:970`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L970)

### p_ranges_opts {#p_ranges_opts}

```xo
fn p_ranges_opts(var p: P, max: Int, signed: Bool = false, names: Bool = false) -> (List[(Int, Int)], List[Str], List[(Str, Bytes)]) ! ParseErr
```

p_ranges, and the statement's `[ ... ]` options.
signed: an enum's ranges (a message's have no sign in protoc's grammar); names: `reserved`, not `extensions`.

[Source: `std/protoparse.xo:977`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L977)

### check_fields {#check_fields}

```xo
fn check_fields(var p: P, scope: Str, m: Message, fat: List[(Int, Int)], rn_at: List[Int]) ! ParseErr
```

protocompile's validateMessage, its field loop: reserved names are identifiers, then each field in order
(a reserved name, a number another field has, a number in a reserved range, then in an extension range).

[Source: `std/protoparse.xo:1039`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1039)

### is_identifier {#is_identifier}

```xo
fn is_identifier(s: Str) -> Bool
```

protocompile's isIdentifier: letters, digits and `_`, not starting with a digit.

[Source: `std/protoparse.xo:1076`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1076)

### range_order {#range_order}

```xo
fn range_order(rs: List[(Int, Int)]) -> List[Int]
```

The indexes of rs sorted by start, then end (protocompile's tagRanges).

[Source: `std/protoparse.xo:1089`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1089)

### check_overlap {#check_overlap}

```xo
fn check_overlap(var p: P, scope: Str, what: Str, rs: List[(Int, Int)], at: List[Int]) ! ParseErr
```

protocompile's validate.go: ranges (end included) that overlap, sorted,
fail at the later one's statement (at, a token index per range).

[Source: `std/protoparse.xo:1105`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1105)

### check_ext_reserved {#check_ext_reserved}

```xo
fn check_ext_reserved(var p: P, scope: Str, rs: List[(Int, Int)], rat: List[Int], xs: List[(Int, Int)], xat: List[Int]) ! ParseErr
```

protocompile's check that no extension range overlaps a reserved one
(its merge of the two sorted lists).

[Source: `std/protoparse.xo:1120`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1120)

### p_enum {#p_enum}

```xo
fn p_enum(var p: P) -> Enum ! ParseErr
```

[Source: `std/protoparse.xo:1138`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1138)

### p_field {#p_field}

```xo
fn p_field(var p: P, oneof: Str, var m: Message) -> Message ! ParseErr
```

[Source: `std/protoparse.xo:1249`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1249)

### field_opts {#field_opts}

```xo
fn field_opts(all: List[(Str, Bytes)]) -> (List[(Str, Bytes)], Bytes, Str)
```

A field's options without the `default` and `json_name` pseudo options, and those two.

[Source: `std/protoparse.xo:1339`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1339)

### p_message {#p_message}

```xo
fn p_message(var p: P) -> Message ! ParseErr
```

[Source: `std/protoparse.xo:1355`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1355)

### p_message_body {#p_message_body}

```xo
fn p_message_body(var p: P, name: Str) -> Message ! ParseErr
```

[Source: `std/protoparse.xo:1360`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1360)

### p_service {#p_service}

```xo
fn p_service(var p: P) -> Service ! ParseErr
```

[Source: `std/protoparse.xo:1460`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1460)

### g_snake {#g_snake}

```xo
fn g_snake(s: Str) -> Str
```

`SayHello` as `say_hello`: an underscore before an upper case letter that follows a lower case letter or a
digit, or that starts a word after an acronym (`HTTPServer` is `http_server`).

[Source: `std/protoparse.xo:1519`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1519)

### g_service {#g_service}

```xo
fn g_service(sv: Service, scope: Str, names: List[(Str, Str)], out: List[Str]) -> List[Str] ! ParseErr
```

The typed gRPC stubs of service `sv` (decision 0706): a full method name constant per rpc, a client with one
method per rpc, typed stream, receive and send wrappers, and a `handle_` function per rpc registering a typed
handler on a grpc.Server. Only std/grpc's public calls are used (Client.unary and call, Server.unary and
stream), so a client's interceptors, credentials and retries apply.

[Source: `std/protoparse.xo:1543`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1543)

### g_camel {#g_camel}

```xo
fn g_camel(s: Str) -> Str
```

[Source: `std/protoparse.xo:1621`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1621)

### g_tname {#g_tname}

```xo
fn g_tname(name: Str) -> Str
```

The Xo type name of the message or enum name: itself when it starts
with a capital letter, else its parts in UpperCamel (`lower_case` is
`LowerCase`, `type` is `Type`): an Xo type name is UpperCamel (XO0101)
and never a keyword (task #883).

[Source: `std/protoparse.xo:1634`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1634)

### g_wkt {#g_wkt}

```xo
fn g_wkt(typ: Str) -> Str?
```

std/protowkt's type for a well-known type of google/protobuf (`google.protobuf.Timestamp`), None
for any other name.

[Source: `std/protoparse.xo:1647`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1647)

### g_scalar {#g_scalar}

```xo
fn g_scalar(t: Str) -> (Str, Str)?
```

The Xo type name of a scalar proto type, with the field option it needs.

[Source: `std/protoparse.xo:1658`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1658)

### g_collect {#g_collect}

```xo
fn g_collect(prefix_dot: Str, prefix_gen: Str, m: Message, out: List[(Str, Str)]) -> List[(Str, Str)]
```

Every type name declared in the file as (full dotted name inside the package, generated name).

[Source: `std/protoparse.xo:1680`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1680)

### g_resolve {#g_resolve}

```xo
fn g_resolve(typ: Str, scope: Str, names: List[(Str, Str)]) -> Str?
```

Resolves a type name used in the scope `scope` (the dotted name of the enclosing message)
the way protoc does: the innermost scope that declares the first component wins.

[Source: `std/protoparse.xo:1692`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1692)

### g_enum {#g_enum}

```xo
fn g_enum(e: Enum, gname: Str, out: List[Str]) -> List[Str]
```

[Source: `std/protoparse.xo:1710`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1710)

### g_feature {#g_feature}

```xo
fn g_feature(opts: List[(Str, Bytes)], name: Str) -> Str?
```

The value of the `features.NAME` option in opts, None when not set.

[Source: `std/protoparse.xo:1740`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1740)

### g_enum_gens {#g_enum_gens}

```xo
fn g_enum_gens(prefix_gen: Str, m: Message, out: List[Str]) -> List[Str]
```

The generated names of the enums nested in m, appended to out.

[Source: `std/protoparse.xo:1749`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1749)

### g_unpacked {#g_unpacked}

```xo
fn g_unpacked(fl: Field, gtyp: Str, pk: GenPack) -> Bool
```

True when a repeated field of type typ (generated as gtyp) goes on the wire unpacked, one element per
key: a number, Bool or enum in a proto2 file unless `[packed = true]`, or in proto3 with
`[packed = false]` (protoc's encoding; `derive Proto` packs by default).

[Source: `std/protoparse.xo:1760`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1760)

### g_delimited {#g_delimited}

```xo
fn g_delimited(fl: Field, msg: Bool, pk: GenPack) -> Bool
```

Whether fl's message is written as a group: proto2's `group`, or editions'
`features.message_encoding = DELIMITED` on the field or the file. A scalar,
enum or map field ignores the feature, as protoc does.

[Source: `std/protoparse.xo:1779`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1779)

### g_is_msg {#g_is_msg}

```xo
fn g_is_msg(fl: Field, gtyp: Str, pk: GenPack) -> Bool
```

Whether field fl, generated as gtyp, holds a message (not a scalar or an enum).

[Source: `std/protoparse.xo:1784`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1784)

### g_field_name {#g_field_name}

```xo
fn g_field_name(name: Str, m: Message) -> (Str, Str)
```

The Xo field name of the message field (or oneof) name, and the tag's
`,name=NAME` option when they differ: a name that is an Xo keyword
takes a trailing underscore (`type` is `type_`, as protoc's C++
generator does), more while another field of the message has that
name, and derive Proto keeps the .proto name for the descriptor and
protojson (task #883: the keyword went out as written, XO0160).

[Source: `std/protoparse.xo:1798`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1798)

### g_message {#g_message}

```xo
fn g_message(m: Message, scope: Str, gprefix: Str, names: List[(Str, Str)], pk: GenPack, out: List[Str]) -> List[Str] ! ParseErr
```

[Source: `std/protoparse.xo:1818`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1818)

### g_type {#g_type}

```xo
fn g_type(typ: Str, scope: Str, names: List[(Str, Str)]) -> (Str, Str) ! ParseErr
```

[Source: `std/protoparse.xo:1887`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1887)
