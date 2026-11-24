---
title: "std/grpcreflect"
linkTitle: "grpcreflect"
description: "gRPC server reflection, grpc.reflection.v1 and v1alpha ServerReflection (task #236, grpc.behavior.reflection): a server lists its services and serves the FileDescriptorProtos of the files it was given, so that grpcurl and grpc-go's reflection client can call it without the .proto files."
toc: true
module: "std/grpcreflect"
source: "https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo"
generated: "scripts/sync-content.py from `xo doc std/grpcreflect`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`METHOD`](#METHOD)
- const [`METHOD_ALPHA`](#METHOD_ALPHA)
- type [`Reflection`](#Reflection)
  - method [`Reflection.serve`](#Reflection.serve)
  - method [`Reflection.answer`](#Reflection.answer)
  - method [`Reflection.files_from`](#Reflection.files_from)
  - method [`Reflection.file_named`](#Reflection.file_named)
  - method [`Reflection.file_of_symbol`](#Reflection.file_of_symbol)
  - method [`Reflection.file_of_extension`](#Reflection.file_of_extension)
- type [`Request`](#Request)
- type [`Answer`](#Answer)
- fn [`new`](#new)
- fn [`register`](#register)
- fn [`not_found`](#not_found)
- fn [`trim_dot`](#trim_dot)
- fn [`qual`](#qual)
- fn [`symbols`](#symbols)
- fn [`message_symbols`](#message_symbols)
- fn [`enum_symbols`](#enum_symbols)
- fn [`all_extensions`](#all_extensions)
- fn [`message_extensions`](#message_extensions)
- fn [`decode_request`](#decode_request)
- fn [`int32`](#int32)
- fn [`encode_request`](#encode_request)
- fn [`encode_response`](#encode_response)
- fn [`decode_answer`](#decode_answer)
- fn [`packed`](#packed)
- fn [`ask`](#ask)
- fn [`list_services`](#list_services)
- fn [`unexpected`](#unexpected)
- fn [`file_containing_symbol`](#file_containing_symbol)
- fn [`file_by_filename`](#file_by_filename)
- fn [`files_answer`](#files_answer)
- fn [`answer_status`](#answer_status)

## Constants

### METHOD {#METHOD}

```xo
pub const METHOD: Str = "/grpc.reflection.v1.ServerReflection/ServerReflectionInfo"
```

The full method names of the service, v1 and the v1alpha that older clients ask.

[Source: `std/grpcreflect.xo:17`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L17)

### METHOD_ALPHA {#METHOD_ALPHA}

```xo
pub const METHOD_ALPHA: Str = "/grpc.reflection.v1alpha.ServerReflection/ServerReflectionInfo"
```

[Source: `std/grpcreflect.xo:18`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L18)

## Types

### Reflection {#Reflection}

```xo
pub struct Reflection {
  files: List[protodesc.FileDesc]
  services: List[Str]
  index: Map[Str, Int]
  encoded: List[Bytes]
  syms: List[Set[Str]]
}
```

The files a reflection service answers from and the services it lists.

[Source: `std/grpcreflect.xo:21`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L21)

#### Reflection.serve {#Reflection.serve}

```xo
pub fn (r: Reflection) serve(recv: grpc.Recv, send: grpc.Send) -> () ! grpc.Status
```

Serves one ServerReflectionInfo stream: each request is answered in turn until the client finishes sending.

[Source: `std/grpcreflect.xo:80`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L80)

#### Reflection.answer {#Reflection.answer}

```xo
pub fn (r: Reflection) answer(req: Request, sent: Set[Str]) -> (Answer, Set[Str])
```

The answer to req, and the files sent on the stream after it.

[Source: `std/grpcreflect.xo:95`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L95)

#### Reflection.files_from {#Reflection.files_from}

```xo
fn (r: Reflection) files_from(f: Int?, sent0: Set[Str]) -> (Answer, Set[Str])
```

grpc-go's FileDescWithDependencies: the file and its imports breadth first, the first always and the others
when the stream has not had them.

[Source: `std/grpcreflect.xo:123`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L123)

#### Reflection.file_named {#Reflection.file_named}

```xo
fn (r: Reflection) file_named(name: Str) -> Int?
```

[Source: `std/grpcreflect.xo:156`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L156)

#### Reflection.file_of_symbol {#Reflection.file_of_symbol}

```xo
fn (r: Reflection) file_of_symbol(symbol: Str) -> Int?
```

The file declaring symbol: a message, enum, enum value, field, oneof, service, method or extension by its
full name (protoregistry's FindDescriptorByName).

[Source: `std/grpcreflect.xo:166`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L166)

#### Reflection.file_of_extension {#Reflection.file_of_extension}

```xo
fn (r: Reflection) file_of_extension(containing_type: Str, number: Int) -> Int?
```

[Source: `std/grpcreflect.xo:175`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L175)

### Request {#Request}

```xo
pub enum Request {
  FileByFilename(name: Str)
  FileContainingSymbol(symbol: Str)
  FileContainingExtension(containing_type: Str, number: Int)
  AllExtensionNumbersOfType(type_name: Str)
  ListServices
  Empty
} derive Eq
```

A request as the client sent it: the host and one of the questions.

[Source: `std/grpcreflect.xo:60`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L60)

### Answer {#Answer}

```xo
pub enum Answer {
  Files(files: List[Bytes])
  ExtensionNumbers(base_type: Str, numbers: List[Int])
  Services(names: List[Str])
  Error(code: Int, message: Str)
} derive Eq
```

The answer to one request.

[Source: `std/grpcreflect.xo:71`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L71)

## Functions

### new {#new}

```xo
pub fn new(files: List[protodesc.FileDesc], services: List[Str]) -> Reflection
```

A reflection service over files (each file's dependencies are found among files by name; one not given is left
out of the answers, as grpc-go skips a placeholder) listing services.

[Source: `std/grpcreflect.xo:34`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L34)

### register {#register}

```xo
pub fn register(var s: grpc.Server, files: List[protodesc.FileDesc]) uses clock
```

Registers the service on s, v1 and v1alpha, as grpc-go's reflection.Register. It lists the services registered
on s so far and itself: register it after the others.

[Source: `std/grpcreflect.xo:50`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L50)

### not_found {#not_found}

```xo
fn not_found() -> Answer
```

[Source: `std/grpcreflect.xo:119`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L119)

### trim_dot {#trim_dot}

```xo
fn trim_dot(s: Str) -> Str
```

[Source: `std/grpcreflect.xo:160`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L160)

### qual {#qual}

```xo
fn qual(pkg: Str, name: Str) -> Str
```

[Source: `std/grpcreflect.xo:162`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L162)

### symbols {#symbols}

```xo
fn symbols(f: protodesc.FileDesc) -> Set[Str]
```

Every full name f declares.

[Source: `std/grpcreflect.xo:187`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L187)

### message_symbols {#message_symbols}

```xo
fn message_symbols(var out: Set[Str], scope: Str, m: protodesc.MessageDesc)
```

[Source: `std/grpcreflect.xo:208`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L208)

### enum_symbols {#enum_symbols}

```xo
fn enum_symbols(var out: Set[Str], scope: Str, e: protodesc.EnumDesc)
```

An enum and its values, which protobuf scopes beside the enum, not inside it.

[Source: `std/grpcreflect.xo:229`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L229)

### all_extensions {#all_extensions}

```xo
fn all_extensions(f: protodesc.FileDesc) -> List[protodesc.FieldDesc]
```

The extensions f declares, at the top and inside its messages.

[Source: `std/grpcreflect.xo:237`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L237)

### message_extensions {#message_extensions}

```xo
fn message_extensions(var out: List[protodesc.FieldDesc], m: protodesc.MessageDesc)
```

[Source: `std/grpcreflect.xo:245`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L245)

### decode_request {#decode_request}

```xo
pub fn decode_request(b: Bytes) -> (Str, Request) ! grpc.Status
```

ServerReflectionRequest: its host and question.

[Source: `std/grpcreflect.xo:255`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L255)

### int32 {#int32}

```xo
fn int32(v: Int) -> Int
```

A varint read as an int32 (the two's complement of its low 32 bits).

[Source: `std/grpcreflect.xo:296`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L296)

### encode_request {#encode_request}

```xo
pub fn encode_request(host: Str, req: Request) -> Bytes
```

A ServerReflectionRequest's bytes.

[Source: `std/grpcreflect.xo:302`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L302)

### encode_response {#encode_response}

```xo
pub fn encode_response(host: Str, original: Bytes, a: Answer) -> Bytes
```

A ServerReflectionResponse's bytes: the host, the request as it came, and the answer.

[Source: `std/grpcreflect.xo:322`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L322)

### decode_answer {#decode_answer}

```xo
pub fn decode_answer(b: Bytes) -> Answer ! grpc.Status
```

A ServerReflectionResponse's answer.

[Source: `std/grpcreflect.xo:366`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L366)

### packed {#packed}

```xo
fn packed(b: Bytes) -> List[Int] ! protobuf.ProtoErr
```

The varints of a packed field, read as protobuf-go reads them: a varint cut short or longer than 10 bytes is an
error.

[Source: `std/grpcreflect.xo:466`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L466)

### ask {#ask}

```xo
pub fn ask(c: grpc.Client, req: Request, host: Str = "") -> Answer ! grpc.Status uses net.dial
```

Asks one question on its own ServerReflectionInfo stream (grpc-go's reflection client sends each on one stream).

[Source: `std/grpcreflect.xo:478`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L478)

### list_services {#list_services}

```xo
pub fn list_services(c: grpc.Client) -> List[Str] ! grpc.Status uses net.dial
```

The services a server lists.

[Source: `std/grpcreflect.xo:490`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L490)

### unexpected {#unexpected}

```xo
fn unexpected() -> grpc.Status
```

[Source: `std/grpcreflect.xo:499`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L499)

### file_containing_symbol {#file_containing_symbol}

```xo
pub fn file_containing_symbol(c: grpc.Client, symbol: Str) -> List[protodesc.FileDesc] ! grpc.Status uses net.dial
```

The file declaring symbol and its dependencies, decoded.

[Source: `std/grpcreflect.xo:502`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L502)

### file_by_filename {#file_by_filename}

```xo
pub fn file_by_filename(c: grpc.Client, name: Str) -> List[protodesc.FileDesc] ! grpc.Status uses net.dial
```

The file named name and its dependencies, decoded.

[Source: `std/grpcreflect.xo:507`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L507)

### files_answer {#files_answer}

```xo
fn files_answer(a: Answer) -> List[protodesc.FileDesc] ! grpc.Status
```

[Source: `std/grpcreflect.xo:511`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L511)

### answer_status {#answer_status}

```xo
fn answer_status(code: Int, msg: Str) -> grpc.Status
```

[Source: `std/grpcreflect.xo:529`](https://github.com/xo-lang/xo/blob/main/std/grpcreflect.xo#L529)
