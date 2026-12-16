---
title: "std/protoparse"
linkTitle: "protoparse"
description: "A parser for `.proto` files (proto3), for `xo proto gen`."
toc: true
module: "std/protoparse"
source: "https://github.com/xo-lang/xo/blob/main/std/protoparse.xo"
generated: "scripts/sync-content.py from `xo doc std/protoparse`; edit the doc comments in the Xo repo, not this file"
---
83 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`ParseErr`](#ParseErr)
  - method [`ParseErr.display`](#ParseErr.display)
- type [`Kind`](#Kind)
- type [`Token`](#Token)
- type [`Comment`](#Comment)
- type [`Lexed`](#Lexed)
- type [`Field`](#Field)
- type [`LitKind`](#LitKind)
- type [`Extend`](#Extend)
- type [`EnumValue`](#EnumValue)
- type [`Enum`](#Enum)
- type [`Message`](#Message)
- type [`Rpc`](#Rpc)
- type [`Service`](#Service)
- type [`File`](#File)
- type [`ParseReport`](#ParseReport)
- fn [`tokens`](#tokens)
- fn [`lex`](#lex)
- fn [`parse`](#parse)
- fn [`parse_report`](#parse_report)
- fn [`gen`](#gen)
- fn [`gen_set`](#gen_set)
- fn [`aggregate_pairs`](#aggregate_pairs)
- fn [`aggregate_items`](#aggregate_items)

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
  pub option_kinds: List[LitKind] = []
}
```

A field of a message. `typ` is the type as written (`int32`, `Other.Msg`); for a map it is the
value type and `key` the key type. `oneof` names the oneof it belongs to, or is empty.

[Source: `std/protoparse.xo:312`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L312)

### LitKind {#LitKind}

```xo
pub enum LitKind { Ident, Str, Number, Aggregate }
```

How an option's value was written (owner, xw ask #723 answered A): an
identifier (`true`, an enum value, `inf`), a string literal, a number
(a sign included), or an aggregate `{ ... }`. Each options list has a
parallel list of kinds, so protodesc can refuse `java_package = 1` or
`deprecated = "true"` as protocompile does.

[Source: `std/protoparse.xo:340`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L340)

### Extend {#Extend}

```xo
pub struct Extend {
  pub extendee: Str
  pub fields: List[Field]
  pub tag_at: List[Int] = []
}
```

An `extend NAME { ... }` block: the extended message as written and the extension fields.

[Source: `std/protoparse.xo:343`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L343)

### EnumValue {#EnumValue}

```xo
pub struct EnumValue {
  pub name: Str
  pub num: Int
  pub options: List[(Str, Bytes)] = []
  pub option_kinds: List[LitKind] = []
}
```

[Source: `std/protoparse.xo:350`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L350)

### Enum {#Enum}

```xo
pub struct Enum {
  pub name: Str
  pub values: List[EnumValue]
  pub options: List[(Str, Bytes)] = []
  pub option_kinds: List[LitKind] = []
  pub reserved: List[(Int, Int)] = []
  pub reserved_names: List[Str] = []
}
```

[Source: `std/protoparse.xo:357`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L357)

### Message {#Message}

```xo
pub struct Message {
  pub name: Str
  pub fields: List[Field]
  pub oneofs: List[Str]
  pub nested: List[Message]
  pub enums: List[Enum]
  pub options: List[(Str, Bytes)] = []
  pub option_kinds: List[LitKind] = []
  pub reserved: List[(Int, Int)] = []
  pub reserved_names: List[Str] = []
  pub extensions: List[(Int, Int)] = []
  pub extension_options: List[List[(Str, Bytes)]] = []
  pub extension_option_kinds: List[List[LitKind]] = []
  pub map_at: List[Int] = []
  pub extends: List[Extend] = []
  pub oneof_options: List[List[(Str, Bytes)]] = []
  pub oneof_option_kinds: List[List[LitKind]] = []
}
```

[Source: `std/protoparse.xo:369`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L369)

### Rpc {#Rpc}

```xo
pub struct Rpc {
  pub name: Str
  pub req: Str
  pub resp: Str
  pub client_stream: Bool
  pub server_stream: Bool
  pub options: List[(Str, Bytes)] = []
  pub option_kinds: List[LitKind] = []
  pub body: Bool = false
}
```

[Source: `std/protoparse.xo:395`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L395)

### Service {#Service}

```xo
pub struct Service {
  pub name: Str
  pub rpcs: List[Rpc]
  pub options: List[(Str, Bytes)] = []
  pub option_kinds: List[LitKind] = []
}
```

[Source: `std/protoparse.xo:407`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L407)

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
  pub option_kinds: List[LitKind] = []
  pub weak_imports: List[Str] = []
  pub extends: List[Extend] = []
  pub edition: Str = ""
}
```

[Source: `std/protoparse.xo:414`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L414)

### ParseReport {#ParseReport}

```xo
pub struct ParseReport {
  pub file: File
  pub errors: List[ParseErr]
  pub option_errors: List[ParseErr]
  pub link_errors: List[ParseErr]
  pub warnings: List[ParseErr]
}
```

A parse that goes on past failed checks (decision #933, protocompile's
reporter returning nil): the file read, every check's error in source
order, and the warnings (a JSON name conflict in proto2, as
protocompile's). A syntax error still ends it, as the Err.

[Source: `std/protoparse.xo:506`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L506)

## Functions

### tokens {#tokens}

```xo
pub fn tokens(src: Str) -> List[Token] ! ParseErr
```

The tokens of `src` without comments (`//` and `/* */`). A token never spans lines except
inside a comment.

[Source: `std/protoparse.xo:42`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L42)

### lex {#lex}

```xo
pub fn lex(src: Str) -> Lexed ! ParseErr
```

The tokens of `src` with each token's protoc columns, and its comments, each given to the token
before it as a trailing comment or to the one after it as a leading one.

[Source: `std/protoparse.xo:96`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L96)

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

[Source: `std/protoparse.xo:500`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L500)

### parse_report {#parse_report}

```xo
pub fn parse_report(src: Str) -> ParseReport ! ParseErr
```

parse's collecting form (task #2354): its checks do not stop the
parse, they fill the report's errors; only a syntax error is an Err.

[Source: `std/protoparse.xo:522`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L522)

### gen {#gen}

```xo
pub fn gen(f: File) -> Str ! ParseErr
```

Xo source for the messages, enums and oneofs of `f`, using `derive Proto` (decision 0530):
a nested type `Inner` of `Outer` becomes `OuterInner`, a oneof `kind` of `Msg` the enum
`MsgKind` held in an optional field marked `proto "oneof"`, an enum an open `Int` enum with a
catch-all `Other(v: Int)`. Fields keep their proto names. Services are not generated here.

[Source: `std/protoparse.xo:612`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L612)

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

[Source: `std/protoparse.xo:625`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L625)

### aggregate_pairs {#aggregate_pairs}

```xo
pub fn aggregate_pairs(v: Bytes) -> List[(Str, Bytes)]
```

The (key, value) pairs of an aggregate option value as `p_option` keeps it.

[Source: `std/protoparse.xo:1092`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1092)

### aggregate_items {#aggregate_items}

```xo
pub fn aggregate_items(v: Bytes) -> List[(Str, Bytes)]
```

aggregate_pairs with an item (`KEY{`, "") where each nested message starts (`m { k: 1 } m { k: 2 }` is
`m{`, `m.k`, `m{`, `m.k`), so a repeated message field's elements stay apart.

[Source: `std/protoparse.xo:1098`](https://github.com/xo-lang/xo/blob/main/std/protoparse.xo#L1098)
