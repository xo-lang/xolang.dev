---
title: "std/jsonrpc"
linkTitle: "jsonrpc"
description: "JSON-RPC 2.0 messages, transport-neutral:"
toc: true
module: "std/jsonrpc"
source: "https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo"
generated: "scripts/sync-content.py from `xo doc std/jsonrpc`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`PARSE_ERROR`](#PARSE_ERROR)
- const [`INVALID_REQUEST`](#INVALID_REQUEST)
- const [`METHOD_NOT_FOUND`](#METHOD_NOT_FOUND)
- const [`INVALID_PARAMS`](#INVALID_PARAMS)
- const [`INTERNAL_ERROR`](#INTERNAL_ERROR)
- const [`MAX_DEPTH`](#MAX_DEPTH)
- type [`Id`](#Id)
  - method [`Id.display`](#Id.display)
  - method [`Id.value`](#Id.value)
- type [`RpcError`](#RpcError)
  - method [`RpcError.display`](#RpcError.display)
- type [`Request`](#Request)
  - method [`Request.is_call`](#Request.is_call)
- type [`Response`](#Response)
- type [`Message`](#Message)
- type [`FrameErr`](#FrameErr)
  - method [`FrameErr.display`](#FrameErr.display)
- type [`LineReader`](#LineReader)
  - method [`LineReader.feed`](#LineReader.feed)
  - method [`LineReader.partial`](#LineReader.partial)
- type [`HeaderReader`](#HeaderReader)
  - method [`HeaderReader.feed`](#HeaderReader.feed)
  - method [`HeaderReader.partial`](#HeaderReader.partial)
  - method [`HeaderReader.fail`](#HeaderReader.fail)
- type [`CallErr`](#CallErr)
  - method [`CallErr.display`](#CallErr.display)
- type [`Cancel`](#Cancel)
- type [`Conn`](#Conn)
  - method [`Conn.send`](#Conn.send)
  - method [`Conn.write_now`](#Conn.write_now)
  - method [`Conn.write_loop`](#Conn.write_loop)
  - method [`Conn.call`](#Conn.call)
  - method [`Conn.abandon`](#Conn.abandon)
  - method [`Conn.notify`](#Conn.notify)
  - method [`Conn.in_flight`](#Conn.in_flight)
  - method [`Conn.close`](#Conn.close)
  - method [`Conn.serve`](#Conn.serve)
  - method [`Conn.read_loop`](#Conn.read_loop)
  - method [`Conn.take_pending`](#Conn.take_pending)
  - method [`Conn.take_running`](#Conn.take_running)
  - method [`Conn.add_running`](#Conn.add_running)
  - method [`Conn.run_call`](#Conn.run_call)
- type [`Out`](#Out)
- type [`ConnState`](#ConnState)
- type [`Methods`](#Methods)
  - method [`Methods.on`](#Methods.on)
  - method [`Methods.handler`](#Methods.handler)
- fn [`error_of`](#error_of)
- fn [`encode`](#encode)
- fn [`encode_batch`](#encode_batch)
- fn [`error_value`](#error_value)
- fn [`decode`](#decode)
- fn [`too_deep`](#too_deep)
- fn [`decode_value`](#decode_value)
- fn [`decode_error`](#decode_error)
- fn [`answer`](#answer)
- fn [`answer_one`](#answer_one)
- fn [`line_reader`](#line_reader)
- fn [`line_frame`](#line_frame)
- fn [`header_reader`](#header_reader)
- fn [`header_frame`](#header_frame)
- fn [`mcp_cancel`](#mcp_cancel)
- fn [`lsp_cancel`](#lsp_cancel)
- fn [`conn`](#conn)
- fn [`key`](#key)
- fn [`sdk_id`](#sdk_id)
- fn [`id_of`](#id_of)
- fn [`methods`](#methods)

## Constants

### PARSE_ERROR {#PARSE_ERROR}

```xo
pub const PARSE_ERROR: Int = -32700
```

Invalid JSON was received.

[Source: `std/jsonrpc.xo:19`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L19)

### INVALID_REQUEST {#INVALID_REQUEST}

```xo
pub const INVALID_REQUEST: Int = -32600
```

The JSON is not a valid request object.

[Source: `std/jsonrpc.xo:21`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L21)

### METHOD_NOT_FOUND {#METHOD_NOT_FOUND}

```xo
pub const METHOD_NOT_FOUND: Int = -32601
```

The method does not exist or is not available.

[Source: `std/jsonrpc.xo:23`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L23)

### INVALID_PARAMS {#INVALID_PARAMS}

```xo
pub const INVALID_PARAMS: Int = -32602
```

Invalid method parameters.

[Source: `std/jsonrpc.xo:25`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L25)

### INTERNAL_ERROR {#INTERNAL_ERROR}

```xo
pub const INTERNAL_ERROR: Int = -32603
```

An internal JSON-RPC error.

[Source: `std/jsonrpc.xo:27`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L27)

### MAX_DEPTH {#MAX_DEPTH}

```xo
pub const MAX_DEPTH: Int = 1000
```

The SDK's nesting bound (internal/json defaultMaxDepth): a message
whose objects and arrays nest deeper is not decoded.

[Source: `std/jsonrpc.xo:180`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L180)

## Types

### Id {#Id}

```xo
pub enum Id {
  Int(n: Int)
  Str(s: Str)
}
```

A request's id: a number or a string. A number with a fraction is
truncated, as the Go SDK's MakeID does (the specification says ids
SHOULD NOT have one).

[Source: `std/jsonrpc.xo:32`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L32)

#### Id.display {#Id.display}

```xo
pub fn (id: Id) display() -> Str
```

[Source: `std/jsonrpc.xo:37`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L37)

#### Id.value {#Id.value}

```xo
pub fn (id: Id) value() -> json.Value
```

The id as JSON.

[Source: `std/jsonrpc.xo:45`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L45)

### RpcError {#RpcError}

```xo
pub struct RpcError {
  pub code: Int
  pub message: Str
  pub data: json.Value? = None
}
```

A response's error object, and the error of a handler or a decode.

[Source: `std/jsonrpc.xo:53`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L53)

#### RpcError.display {#RpcError.display}

```xo
pub fn (e: RpcError) display() -> Str
```

[Source: `std/jsonrpc.xo:59`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L59)

### Request {#Request}

```xo
pub struct Request {
  pub id: Id? = None
  pub method: Str
  pub params: json.Value? = None
}
```

A call (with an id, which expects a Response) or a notification (no id).

[Source: `std/jsonrpc.xo:82`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L82)

#### Request.is_call {#Request.is_call}

```xo
pub fn (r: Request) is_call() -> Bool
```

[Source: `std/jsonrpc.xo:88`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L88)

### Response {#Response}

```xo
pub struct Response {
  pub id: Id?
  pub result: json.Value = json.Value.Null
  pub error: RpcError? = None
}
```

The reply to a call: its result, or its error. id is None only for an
error about a request whose id could not be read (written `"id": null`).

[Source: `std/jsonrpc.xo:92`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L92)

### Message {#Message}

```xo
pub enum Message {
  Req(r: Request)
  Resp(r: Response)
}
```

[Source: `std/jsonrpc.xo:98`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L98)

### FrameErr {#FrameErr}

```xo
pub enum FrameErr {
  TooLong(limit: Int)
  Header(msg: Str)
}
```

A framing error: a message over the reader's limit, or a header block
without a valid Content-Length.

[Source: `std/jsonrpc.xo:362`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L362)

#### FrameErr.display {#FrameErr.display}

```xo
pub fn (e: FrameErr) display() -> Str
```

[Source: `std/jsonrpc.xo:367`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L367)

### LineReader {#LineReader}

```xo
pub struct LineReader {
  max: Int
  buf: Bytes = b""
  failed: FrameErr? = None
}
```

The newline delimited framing (MCP's stdio transport): one message a
line. Bytes in, the complete lines out (a CR before the LF dropped,
empty lines skipped); an error sticks.

[Source: `std/jsonrpc.xo:377`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L377)

#### LineReader.feed {#LineReader.feed}

```xo
pub fn (var r: LineReader) feed(chunk: Bytes) -> List[Str] ! FrameErr
```

[Source: `std/jsonrpc.xo:391`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L391)

#### LineReader.partial {#LineReader.partial}

```xo
pub fn (r: LineReader) partial() -> Bool
```

Whether a message has begun and not ended (bytes after the last line
break): at the end of the input, a truncated message.

[Source: `std/jsonrpc.xo:428`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L428)

### HeaderReader {#HeaderReader}

```xo
pub struct HeaderReader {
  max: Int
  buf: Bytes = b""
  want: Int = -1
  failed: FrameErr? = None
}
```

The Content-Length framing (LSP's base protocol): header lines ending
in CRLF, an empty line, then Content-Length bytes of body. Header
names match without case; headers other than Content-Length (such as
Content-Type) are read and ignored. Bytes in, the complete bodies out;
an error sticks.

[Source: `std/jsonrpc.xo:444`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L444)

#### HeaderReader.feed {#HeaderReader.feed}

```xo
pub fn (var r: HeaderReader) feed(chunk: Bytes) -> List[Str] ! FrameErr
```

[Source: `std/jsonrpc.xo:460`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L460)

#### HeaderReader.partial {#HeaderReader.partial}

```xo
pub fn (r: HeaderReader) partial() -> Bool
```

Whether a message has begun and not ended (header bytes, or a body
not complete yet): at the end of the input, a truncated message.

[Source: `std/jsonrpc.xo:512`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L512)

#### HeaderReader.fail {#HeaderReader.fail}

```xo
fn (var r: HeaderReader) fail(e: FrameErr) -> List[Str] ! FrameErr
```

[Source: `std/jsonrpc.xo:514`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L514)

### CallErr {#CallErr}

```xo
pub enum CallErr {
  Rpc(e: RpcError)
  Io(e: IoErr)
  Closed
}
```

Why a call on a Conn got no result.

[Source: `std/jsonrpc.xo:528`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L528)

#### CallErr.display {#CallErr.display}

```xo
pub fn (e: CallErr) display() -> Str
```

[Source: `std/jsonrpc.xo:538`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L538)

### Cancel {#Cancel}

```xo
pub struct Cancel {
  pub method: Str
  pub key: Str
  pub reply: RpcError? = None
}
```

How a protocol cancels a call: the notification's method, the member
of its params that holds the call's id, and the answer a cancelled call
gets (None: no answer). mcp_cancel and lsp_cancel are the two in use.

[Source: `std/jsonrpc.xo:549`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L549)

### Conn {#Conn}

```xo
pub struct Conn[fx: Effects] {
  write: fn(Str) -> () ! IoErr uses fx
  cancel: Cancel?
  st: Mutex[ConnState]
  wl: Mutex[Int]
  wake: Chan[()]
}
```

A JSON-RPC connection over one message transport, both ways: calls and
notifications out (`call`, `notify`), and, once `serve` runs its read
loop, the peer's answers matched to the calls in flight by id and the
peer's requests handled, each in a task of its own. With a Cancel, a
call whose task is cancelled sends the peer its cancel notification,
and the peer's cancel notification cancels the task handling that
request. A handle: copies share the connection.

[Source: `std/jsonrpc.xo:572`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L572)

#### Conn.send {#Conn.send}

```xo
fn (c: Conn[fx]) send(text: Str) -> () ! IoErr uses fx
```

[Source: `std/jsonrpc.xo:640`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L640)

#### Conn.write_now {#Conn.write_now}

```xo
fn (c: Conn[fx]) write_now(text: Str) -> () ! IoErr uses fx
```

[Source: `std/jsonrpc.xo:656`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L656)

#### Conn.write_loop {#Conn.write_loop}

```xo
fn (c: Conn[fx]) write_loop() uses fx
```

[Source: `std/jsonrpc.xo:665`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L665)

#### Conn.call {#Conn.call}

```xo
pub fn (c: Conn[fx]) call(method: Str, params: json.Value? = None) -> json.Value ! CallErr uses fx
```

Calls method on the peer and waits for its answer: the result, or the
peer's error. Ids are 1, 2, 3, ... on this connection. Needs `serve`
running to receive the answer. When the calling task is cancelled
while it waits, the call is dropped and, with a Cancel, the peer is
sent its cancel notification.

[Source: `std/jsonrpc.xo:706`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L706)

#### Conn.abandon {#Conn.abandon}

```xo
fn (c: Conn[fx]) abandon(n: Int) uses fx
```

Drops call n when it is still waiting (its request failed to write, or
its task was cancelled) and then tells the peer, with a Cancel. The id
is this call's alone (ids are never reused), so no other task acts on
it.

[Source: `std/jsonrpc.xo:736`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L736)

#### Conn.notify {#Conn.notify}

```xo
pub fn (c: Conn[fx]) notify(method: Str, params: json.Value? = None) -> () ! IoErr uses fx
```

Sends a notification (a request without an id; the peer does not
answer it).

[Source: `std/jsonrpc.xo:749`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L749)

#### Conn.in_flight {#Conn.in_flight}

```xo
pub fn (c: Conn[fx]) in_flight() -> Int
```

The number of calls waiting for an answer.

[Source: `std/jsonrpc.xo:754`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L754)

#### Conn.close {#Conn.close}

```xo
pub fn (c: Conn[fx]) close()
```

Ends the connection's calls: each waiting call, and every later one,
returns Closed. serve calls it when its read side ends.

[Source: `std/jsonrpc.xo:760`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L760)

#### Conn.serve {#Conn.serve}

```xo
pub fn (c: Conn[fx]) serve(g: task.Group, read: fn() -> Str? ! IoErr uses fx, handle: fn(Request) -> json.Value ! RpcError uses fx) uses fx
```

Starts the connection's read loop in g, in the background: read gives
one message's text at a time (None at the end). An answer goes to the
call waiting for its id (one for no call is dropped); a request goes
to handle in a task of its own in g, and a call's result or error is
written back with its id; a batch is answered as `answer` does, in
order; text that is not a message is answered with its error and a
null id. With a Cancel, the peer's cancel notification cancels the
task handling the call it names (answered with Cancel.reply, if any)
and is not passed to handle. At the end of read, or when it fails, the
connection closes.

[Source: `std/jsonrpc.xo:782`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L782)

#### Conn.read_loop {#Conn.read_loop}

```xo
fn (c: Conn[fx]) read_loop(g: task.Group, read: fn() -> Str? ! IoErr uses fx, handle: fn(Request) -> json.Value ! RpcError uses fx) uses fx
```

[Source: `std/jsonrpc.xo:796`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L796)

#### Conn.take_pending {#Conn.take_pending}

```xo
fn (c: Conn[fx]) take_pending(id: Id) -> Chan[Response]?
```

[Source: `std/jsonrpc.xo:852`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L852)

#### Conn.take_running {#Conn.take_running}

```xo
fn (c: Conn[fx]) take_running(id: Id) -> Chan[()]?
```

[Source: `std/jsonrpc.xo:856`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L856)

#### Conn.add_running {#Conn.add_running}

```xo
fn (c: Conn[fx]) add_running(id: Id, stop: Chan[()])
```

[Source: `std/jsonrpc.xo:860`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L860)

#### Conn.run_call {#Conn.run_call}

```xo
fn (c: Conn[fx]) run_call(r: Request, id: Id, stop: Chan[()], handle: fn(Request) -> json.Value ! RpcError uses fx) uses fx
```

Handles the peer's call r in a task of its own, until it finishes or
stop closes (the peer cancelled it), and answers it.

[Source: `std/jsonrpc.xo:866`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L866)

### Out {#Out}

```xo
struct Out {
  text: Str
  done: Chan[Result[(), IoErr]]
}
```

A message waiting for the writer task, and where its result goes.

[Source: `std/jsonrpc.xo:583`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L583)

### ConnState {#ConnState}

```xo
struct ConnState {
  next: Int = 1
  pending: Map[Str, Chan[Response]] = {}
  running: Map[Str, Chan[()]] = {}
  closed: Bool = false
  writer: Bool = false
  queue: List[Out] = []
}
```

[Source: `std/jsonrpc.xo:588`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L588)

### Methods {#Methods}

```xo
pub struct Methods[fx: Effects] {
  fns: Map[Str, fn(json.Value?) -> json.Value ! RpcError uses fx] = {}
}
```

A handler that dispatches on the method: each registered method's
function gets the request's params; a call to any other method is
METHOD_NOT_FOUND, a notification of one is ignored.

[Source: `std/jsonrpc.xo:891`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L891)

#### Methods.on {#Methods.on}

```xo
pub fn (m: Methods[fx]) on(method: Str, f: fn(json.Value?) -> json.Value ! RpcError uses fx) -> Methods[fx]
```

m with method handled by f.

[Source: `std/jsonrpc.xo:898`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L898)

#### Methods.handler {#Methods.handler}

```xo
pub fn (m: Methods[fx]) handler() -> fn(Request) -> json.Value ! RpcError uses fx
```

The handler for answer and Conn.serve.

[Source: `std/jsonrpc.xo:905`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L905)

## Functions

### error_of {#error_of}

```xo
pub fn error_of(code: Int, data: json.Value? = None) -> RpcError
```

The error object of code with the specification's text for the five
standard codes ("Parse error", "Invalid Request", "Method not found",
"Invalid params", "Internal error"), else "Server error".

[Source: `std/jsonrpc.xo:64`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L64)

### encode {#encode}

```xo
pub fn encode(m: Message) -> Str
```

The message's JSON text, its members in the Go SDK's order: jsonrpc,
id, method, params, result, error. A notification has no id; a
response has its result, or its error instead.

[Source: `std/jsonrpc.xo:106`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L106)

### encode_batch {#encode_batch}

```xo
pub fn encode_batch(ms: List[Message]) -> Str
```

A batch's JSON text: the messages' texts in an array.

[Source: `std/jsonrpc.xo:133`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L133)

### error_value {#error_value}

```xo
fn error_value(e: RpcError) -> json.Value
```

[Source: `std/jsonrpc.xo:141`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L141)

### decode {#decode}

```xo
pub fn decode(text: Str) -> Message ! RpcError
```

One message of text (not a batch). PARSE_ERROR for text that is not
JSON; INVALID_REQUEST for JSON that is not a message: not an object,
`jsonrpc` other than "2.0", an id that is not a number, a string or
null, a `method` that is not a string, or neither a method nor an id.
A `method` member (even "") makes a Request; else a Response. An
error's code must be an integer; its message may be absent or null
("").

Text nesting objects and arrays past MAX_DEPTH is a PARSE_ERROR, as the
SDK's.

Where it departs from the Go SDK's DecodeMessage (each by the
specification, internal/stdtest TestJsonrpcFuzz models them): text
after the message is a PARSE_ERROR (the SDK's stream decoder ignores
it); a null `method` and an error with no code (or a null one) are
INVALID_REQUEST (the SDK reads "" and 0); a response with neither
result nor error has a null result, which encode writes (the SDK
leaves it out); and encode leaves the result out of a response with an
error (the SDK writes both when both came in).

[Source: `std/jsonrpc.xo:168`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L168)

### too_deep {#too_deep}

```xo
fn too_deep(text: Str) -> Bool
```

Whether text's objects and arrays nest past MAX_DEPTH, the go-sdk's
checkMaxDepth (internal/json/json.go): one pass counting `{` and `[`
against `}` and `]` outside strings, before any parse (task #352: 1000
nested params decoded here, the SDK refuses them).

[Source: `std/jsonrpc.xo:186`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L186)

### decode_value {#decode_value}

```xo
pub fn decode_value(v: json.Value) -> Message ! RpcError
```

decode of a parsed value.

[Source: `std/jsonrpc.xo:220`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L220)

### decode_error {#decode_error}

```xo
fn decode_error(v: json.Value) -> RpcError ! RpcError
```

[Source: `std/jsonrpc.xo:284`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L284)

### answer {#answer}

```xo
pub fn answer[fx: Effects](text: Str, handle: fn(Request) -> json.Value ! RpcError uses fx) -> Str? uses fx
```

A server's reply to one incoming text (the specification's section 6):
each request goes to handle, in order; a call's result or error is
answered with its id, a notification gets no answer. A batch (an
array) gets an array of its calls' answers; one with no calls (all
notifications) gets none, and an empty array is one INVALID_REQUEST.
Text that is not JSON is one PARSE_ERROR; an element that is not a
request is an INVALID_REQUEST with a null id. Responses among the
input are not answered. None when there is nothing to send.

[Source: `std/jsonrpc.xo:308`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L308)

### answer_one {#answer_one}

```xo
fn answer_one[fx: Effects](v: json.Value, handle: fn(Request) -> json.Value ! RpcError uses fx) -> Response? uses fx
```

[Source: `std/jsonrpc.xo:342`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L342)

### line_reader {#line_reader}

```xo
pub fn line_reader(max: Int = 67108864) -> LineReader
```

A LineReader whose messages may be max bytes long.

[Source: `std/jsonrpc.xo:384`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L384)

### line_frame {#line_frame}

```xo
pub fn line_frame(text: Str) -> Bytes
```

A message framed for LineReader: its text and a LF. A fault for text
with a line break (encode never writes one).

[Source: `std/jsonrpc.xo:432`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L432)

### header_reader {#header_reader}

```xo
pub fn header_reader(max: Int = 67108864) -> HeaderReader
```

A HeaderReader whose bodies may be max bytes long.

[Source: `std/jsonrpc.xo:453`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L453)

### header_frame {#header_frame}

```xo
pub fn header_frame(text: Str) -> Bytes
```

A message framed for HeaderReader: `Content-Length: N\r\n\r\n` and its
text, N its UTF-8 length.

[Source: `std/jsonrpc.xo:522`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L522)

### mcp_cancel {#mcp_cancel}

```xo
pub fn mcp_cancel() -> Cancel
```

MCP's: `notifications/cancelled` with `requestId`; a cancelled request
is not answered.

[Source: `std/jsonrpc.xo:557`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L557)

### lsp_cancel {#lsp_cancel}

```xo
pub fn lsp_cancel() -> Cancel
```

LSP's: `$/cancelRequest` with `id`; a cancelled request is answered
with RequestCancelled (-32800).

[Source: `std/jsonrpc.xo:561`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L561)

### conn {#conn}

```xo
pub fn conn[fx: Effects](write: fn(Str) -> () ! IoErr uses fx, cancel: Cancel? = None) -> Conn[fx]
```

A connection writing each message's text (already encoded, one
message a call) with write; frame it there (line_frame, header_frame).

[Source: `std/jsonrpc.xo:601`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L601)

### key {#key}

```xo
fn key(id: Id) -> Str
```

[Source: `std/jsonrpc.xo:605`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L605)

### sdk_id {#sdk_id}

```xo
fn sdk_id(f: Float) -> Int
```

A number id as the go-sdk reads it: a float64 converted with int64(v)
(internal/jsonrpc2/messages.go), so an id past 2^53 rounds to the
nearest Float and one past Int's range is Int's bound, as Go's
conversion on arm64 (it faulted, task #352).

[Source: `std/jsonrpc.xo:616`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L616)

### id_of {#id_of}

```xo
fn id_of(v: json.Value?) -> Id?
```

[Source: `std/jsonrpc.xo:626`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L626)

### methods {#methods}

```xo
pub fn methods[fx: Effects]() -> Methods[fx]
```

[Source: `std/jsonrpc.xo:895`](https://github.com/xo-lang/xo/blob/main/std/jsonrpc.xo#L895)
