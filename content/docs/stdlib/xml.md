---
title: "std/xml"
linkTitle: "xml"
description: "The Decoder's tokens (namespaces resolved, entities and CDATA decoded, Go's errors), an element tree built from them, and the Encoder's output (port of Go's encoding/xml)."
toc: true
module: "std/xml"
source: "https://github.com/xo-lang/xo/blob/main/std/xml.xo"
generated: "scripts/sync-content.py from `xo doc std/xml`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Name`](#Name)
- type [`Attr`](#Attr)
- type [`Token`](#Token)
- type [`XmlErr`](#XmlErr)
  - method [`XmlErr.display`](#XmlErr.display)
- type [`Reader`](#Reader)
  - method [`Reader.next`](#Reader.next)
- type [`Stream`](#Stream)
  - method [`Stream.next`](#Stream.next)
- type [`Writer`](#Writer)
  - method [`Writer.token`](#Writer.token)
  - method [`Writer.element`](#Writer.element)
  - method [`Writer.take`](#Writer.take)
  - method [`Writer.close`](#Writer.close)
- type [`Element`](#Element)
  - method [`Element.attr`](#Element.attr)
  - method [`Element.child`](#Element.child)
  - method [`Element.children_named`](#Element.children_named)
  - method [`Element.text`](#Element.text)
  - method [`Element.encode`](#Element.encode)
- type [`Node`](#Node)
- fn [`tokens`](#tokens)
- fn [`raw_tokens`](#raw_tokens)
- fn [`reader`](#reader)
- fn [`raw_reader`](#raw_reader)
- fn [`stream`](#stream)
- fn [`raw_stream`](#raw_stream)
- fn [`writer`](#writer)
- fn [`parse`](#parse)
- fn [`escape`](#escape)
- fn [`escape_to`](#escape_to)
- fn [`encode_value`](#encode_value)
- fn [`decode`](#decode)

## Types

### Name {#Name}

```xo
struct Name {
  space: Str
  local: Str
} derive Eq, Ord, Hash
```

An element or attribute name. `space` is the namespace URL once
resolved (the prefix itself in raw tokens); empty for none.

[Source: `std/xml.xo:9`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L9)

### Attr {#Attr}

```xo
struct Attr {
  name: Name
  value: Str
} derive Eq
```

[Source: `std/xml.xo:14`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L14)

### Token {#Token}

```xo
enum Token {
  Start(name: Name, attrs: List[Attr])
  End(name: Name)
  Text(s: Str)
  Comment(s: Str)
  ProcInst(target: Str, inst: Str)
  Directive(s: Str)
} derive Eq
```

Go's xml.Token.

[Source: `std/xml.xo:20`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L20)

### XmlErr {#XmlErr}

```xo
struct XmlErr {
  line: Int
  msg: Str
}
```

Go's SyntaxError (line > 0): displays as `XML syntax error on line N:
MSG`; Go's other errors and parse's own (line 0) as MSG.

[Source: `std/xml.xo:32`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L32)

#### XmlErr.display {#XmlErr.display}

```xo
fn (e: XmlErr) display() -> Str
```

[Source: `std/xml.xo:37`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L37)

### Reader {#Reader}

```xo
struct Reader {}
```

Tokens one at a time (Go's Decoder.Token and RawToken): the same tokens as
`tokens` and `raw_tokens`, without holding the list; the input stays
(decision 0463).

[Source: `std/xml.xo:52`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L52)

#### Reader.next {#Reader.next}

```xo
fn (var r: Reader) next() -> Token? ! XmlErr
```

The next token, None at the end of the input; an error is returned again
by every later call.

[Source: `std/xml.xo:60`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L60)

### Stream {#Stream}

```xo
struct Stream[fx: Effects] {}
```

A reader of the document src gives (Go's NewDecoder over an
io.Reader): each call of src gives the next bytes, None at the end, or
its read error's text, which next returns (line 0) after the tokens
the bytes before it complete. The tokens are `reader`'s on the whole
document, however src cuts it.

[Source: `std/xml.xo:67`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L67)

#### Stream.next {#Stream.next}

```xo
fn (var s: Stream[fx]) next() -> Token? ! XmlErr uses fx
```

The next token, None after the last; an error again on every later call.

[Source: `std/xml.xo:73`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L73)

### Writer {#Writer}

```xo
struct Writer {}
```

Go's Encoder writing tokens one at a time into text the program takes
as it goes: EncodeToken's checks and errors, Indent("", indent), Close.

[Source: `std/xml.xo:77`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L77)

#### Writer.token {#Writer.token}

```xo
fn (var w: Writer) token(t: Token) -> () ! XmlErr
```

Go's EncodeToken: a start tag, or an end tag matching the open one
(`xml: end tag </b> does not match start tag <a>`), text escaped,
a comment, processing instruction or directive with Go's checks.

[Source: `std/xml.xo:84`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L84)

#### Writer.element {#Writer.element}

```xo
fn (var w: Writer) element(e: Element) -> () ! XmlErr
```

e's tokens as encode writes them, inside whatever is open.

[Source: `std/xml.xo:86`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L86)

#### Writer.take {#Writer.take}

```xo
fn (var w: Writer) take() -> Str
```

The text written since the last take (Go's Flush).

[Source: `std/xml.xo:88`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L88)

#### Writer.close {#Writer.close}

```xo
fn (var w: Writer) close() -> () ! XmlErr
```

Go's Close: `unclosed tag <a>` while a tag is open; a token after it is
`use of closed Encoder`.

[Source: `std/xml.xo:91`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L91)

### Element {#Element}

```xo
struct Element {
  name: Name
  attrs: List[Attr]
  children: List[Node]
} derive Eq
```

An element and everything inside it.

[Source: `std/xml.xo:94`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L94)

#### Element.attr {#Element.attr}

```xo
fn (e: Element) attr(local: Str) -> Str?
```

The value of the first attribute of that local name.

[Source: `std/xml.xo:116`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L116)

#### Element.child {#Element.child}

```xo
fn (e: Element) child(local: Str) -> Element?
```

The first child element of that local name.

[Source: `std/xml.xo:118`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L118)

#### Element.children_named {#Element.children_named}

```xo
fn (e: Element) children_named(local: Str) -> List[Element]
```

[Source: `std/xml.xo:119`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L119)

#### Element.text {#Element.text}

```xo
fn (e: Element) text() -> Str
```

The character data inside e, its descendants' included, in order.

[Source: `std/xml.xo:121`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L121)

#### Element.encode {#Element.encode}

```xo
fn (e: Element) encode(indent: Str = "") -> Str ! XmlErr
```

The element as Go's Encoder writes its tokens (Indent("", indent) when
indent is not empty), or the Encoder's error (`xml: comment cannot
contain "--"`).

[Source: `std/xml.xo:125`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L125)

### Node {#Node}

```xo
enum Node {
  Elem(e: Element)
  Text(s: Str)
  Comment(s: Str)
  ProcInst(target: Str, inst: Str)
  Directive(s: Str)
  Raw(s: Str)
} derive Eq
```

[Source: `std/xml.xo:100`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L100)

## Functions

### tokens {#tokens}

```xo
fn tokens(text: Str, strict: Bool = true) -> List[Token] ! XmlErr
```

Every token of text (Decoder.Token until EOF). strict: false is Go's
Strict = false with AutoClose = HTMLAutoClose and Entity = HTMLEntity:
unquoted values (`a=b`) and valueless attributes (`<p nowrap>`, the
value its name) are read. As in Go, text that ends inside an open
element is "unexpected EOF" either way; `reader` reads token by token.

[Source: `std/xml.xo:44`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L44)

### raw_tokens {#raw_tokens}

```xo
fn raw_tokens(text: Str) -> List[Token] ! XmlErr
```

Decoder.RawToken until EOF: prefixes as written, no start and end
matching.

[Source: `std/xml.xo:47`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L47)

### reader {#reader}

```xo
fn reader(text: Str, strict: Bool = true) -> Reader
```

A reader of text's tokens (`tokens`'s rules, strict: false as there).

[Source: `std/xml.xo:55`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L55)

### raw_reader {#raw_reader}

```xo
fn raw_reader(text: Str) -> Reader
```

A reader of Decoder.RawToken's tokens (`raw_tokens`).

[Source: `std/xml.xo:57`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L57)

### stream {#stream}

```xo
fn stream[fx: Effects](src: fn() -> Bytes? ! Str uses fx, strict: Bool = true) -> Stream[fx]
```

[Source: `std/xml.xo:69`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L69)

### raw_stream {#raw_stream}

```xo
fn raw_stream[fx: Effects](src: fn() -> Bytes? ! Str uses fx) -> Stream[fx]
```

`stream` giving RawToken's tokens, as `raw_reader`.

[Source: `std/xml.xo:71`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L71)

### writer {#writer}

```xo
fn writer(indent: Str = "") -> Writer
```

A writer indenting each level by indent ("" for none).

[Source: `std/xml.xo:80`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L80)

### parse {#parse}

```xo
fn parse(text: Str, strict: Bool = true) -> Element ! XmlErr
```

The document's root element; outside it only whitespace, comments,
processing instructions, and directives (`xml: no root element`, `xml:
more than one root element`, `xml: text outside the root element`).

[Source: `std/xml.xo:114`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L114)

### escape {#escape}

```xo
fn escape(s: Str) -> Str
```

Go's EscapeText of s.

[Source: `std/xml.xo:127`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L127)

### escape_to {#escape_to}

```xo
fn escape_to(var out: StrBuilder, s: Str)
```

Go's EscapeText of s into out: the text escape returns, appended.

[Source: `std/xml.xo:129`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L129)

### encode_value {#encode_value}

```xo
fn encode_value[T: Xml](v: T, indent: Str = "") -> Str ! XmlErr
```

Go's xml.MarshalIndent of a struct that derives Xml (indent "" is
Marshal): attributes, character data, `a>b>c` paths, omitempty and `-`
from its `xml` wire strings (decision 0315). The call is compiled as a
call of the function `derive Xml` generates for T.

[Source: `std/xml.xo:135`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L135)

### decode {#decode}

```xo
fn decode[T: Xml](text: Str) -> T ! XmlErr
```

Go's xml.Unmarshal of text into a struct that derives Xml: the root
element's attributes and children by the field names, the rest ignored.

[Source: `std/xml.xo:138`](https://github.com/xo-lang/xo/blob/main/std/xml.xo#L138)
