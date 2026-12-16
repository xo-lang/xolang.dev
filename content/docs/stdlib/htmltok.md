---
title: "std/htmltok"
linkTitle: "htmltok"
description: "golang.org/x/net/html's Tokenizer: the HTML5 tokenization of a text into start tags, end tags, self closing tags, text, comments and doctypes, with raw text elements (script, style, textarea, title, iframe, noembed, noframes, noscript, plaintext, xmp), attribute and entity rules, CDATA on request, and the buffer limit."
toc: true
module: "std/htmltok"
source: "https://github.com/xo-lang/xo/blob/main/std/htmltok.xo"
generated: "scripts/sync-content.py from `xo doc std/htmltok`; edit the doc comments in the Xo repo, not this file"
---
50 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`TokenType`](#TokenType)
  - method [`TokenType.display`](#TokenType.display)
- type [`Attribute`](#Attribute)
- type [`Token`](#Token)
  - method [`Token.display`](#Token.display)
- type [`Pend`](#Pend)
- type [`Tokenizer`](#Tokenizer)
  - method [`Tokenizer.next`](#Tokenizer.next)
  - method [`Tokenizer.token`](#Tokenizer.token)
  - method [`Tokenizer.text`](#Tokenizer.text)
  - method [`Tokenizer.tag_name`](#Tokenizer.tag_name)
  - method [`Tokenizer.tag_attr`](#Tokenizer.tag_attr)
  - method [`Tokenizer.raw`](#Tokenizer.raw)
  - method [`Tokenizer.err`](#Tokenizer.err)
  - method [`Tokenizer.allow_cdata`](#Tokenizer.allow_cdata)
  - method [`Tokenizer.next_is_not_raw_text`](#Tokenizer.next_is_not_raw_text)
  - method [`Tokenizer.set_max_buf`](#Tokenizer.set_max_buf)
  - method [`Tokenizer.buffered`](#Tokenizer.buffered)
- fn [`tokenizer`](#tokenizer)
- fn [`tokenizer_fragment`](#tokenizer_fragment)
- fn [`unescape_string`](#unescape_string)
- fn [`escape_string`](#escape_string)

## Types

### TokenType {#TokenType}

```xo
pub enum TokenType {
  Error
  Text
  StartTag
  EndTag
  SelfClosingTag
  Comment
  Doctype
} derive Eq
```

Go's TokenType.

[Source: `std/htmltok.xo:19`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L19)

#### TokenType.display {#TokenType.display}

```xo
pub fn (t: TokenType) display() -> Str
```

Go's TokenType.String.

[Source: `std/htmltok.xo:326`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L326)

### Attribute {#Attribute}

```xo
pub struct Attribute {
  pub key: Str
  pub val: Str
} derive Eq
```

Go's Attribute without its namespace (the tokenizer never sets one): the
key lower cased, the value unescaped.

[Source: `std/htmltok.xo:31`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L31)

### Token {#Token}

```xo
pub struct Token {
  pub typ: TokenType
  pub data: Str
  pub attrs: List[Attribute]
} derive Eq
```

Go's Token: `data` is the lower cased tag name of a tag, the unescaped text
of a text, comment or doctype; `attrs` are a tag's attributes in order,
duplicates (by lower cased key) and empty keys dropped.

[Source: `std/htmltok.xo:39`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L39)

#### Token.display {#Token.display}

```xo
pub fn (t: Token) display() -> Str
```

Go's Token.String: the token as HTML, its text and attribute values
escaped (EscapeString's five characters).

[Source: `std/htmltok.xo:340`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L340)

### Pend {#Pend}

```xo
pub struct Pend {
  pub k0: Int
  pub k1: Int
  pub v0: Int
  pub v1: Int
}
```

Go's Tokenizer over a text held in memory.
The key and value spans of the attribute being read (internal).

[Source: `std/htmltok.xo:47`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L47)

### Tokenizer {#Tokenizer}

```xo
pub struct Tokenizer {
  pub src: Bytes
  pub tt: TokenType
  pub errc: Int
  pub rs: Int
  pub re: Int
  pub max_buf: Int
  pub ds: Int
  pub de: Int
  pub pend: Pend
  pub attr: List[Int]
  pub raw_tag: Str
  pub text_raw: Bool
  pub convert_nul: Bool
  pub cdata: Bool
  pub nattr: Int = 0
}
```

[Source: `std/htmltok.xo:54`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L54)

#### Tokenizer.next {#Tokenizer.next}

```xo
pub fn (var z: Tokenizer) next() -> TokenType
```

Go's Next: scans the next token and returns its type; Error at the end of
the input (see `err`) or when the buffer limit is exceeded.

[Source: `std/htmltok.xo:102`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L102)

#### Tokenizer.token {#Tokenizer.token}

```xo
pub fn (var z: Tokenizer) token() -> Token
```

Go's Token: the current token (it consumes the token's data, as Go's does:
call it once per `next`).

[Source: `std/htmltok.xo:228`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L228)

#### Tokenizer.text {#Tokenizer.text}

```xo
pub fn (var z: Tokenizer) text() -> Str?
```

Go's Text: the unescaped text of a text, comment or doctype token, None
for another token. It takes the text: a second call gives "".

[Source: `std/htmltok.xo:272`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L272)

#### Tokenizer.tag_name {#Tokenizer.tag_name}

```xo
pub fn (var z: Tokenizer) tag_name() -> (Str, Bool)
```

Go's TagName: the lower cased name of a start, end or self-closing tag
and whether it has attributes for tag_attr; ("", false) for another
token, or once taken (a second call).

[Source: `std/htmltok.xo:282`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L282)

#### Tokenizer.tag_attr {#Tokenizer.tag_attr}

```xo
pub fn (var z: Tokenizer) tag_attr() -> (Str, Str, Bool)
```

Go's TagAttr: the next attribute of a start or self-closing tag, its key
lower cased and its value unescaped, and whether more follow; ("", "",
false) after the last or for another token.

[Source: `std/htmltok.xo:300`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L300)

#### Tokenizer.raw {#Tokenizer.raw}

```xo
pub fn (z: Tokenizer) raw() -> Str
```

Go's Raw: the unmodified text of the current token; the raw texts of the
tokens partition the input up to the Error token.

[Source: `std/htmltok.xo:434`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L434)

#### Tokenizer.err {#Tokenizer.err}

```xo
pub fn (z: Tokenizer) err() -> Str?
```

Go's Err after an Error token: `EOF` at the end of the input, `max buffer
exceeded` past the limit; None before one.

[Source: `std/htmltok.xo:438`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L438)

#### Tokenizer.allow_cdata {#Tokenizer.allow_cdata}

```xo
pub fn (var z: Tokenizer) allow_cdata(allow: Bool)
```

Go's AllowCDATA: `<![CDATA[x]]>` is the text `x` instead of a bogus
comment (default false).

[Source: `std/htmltok.xo:450`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L450)

#### Tokenizer.next_is_not_raw_text {#Tokenizer.next_is_not_raw_text}

```xo
pub fn (var z: Tokenizer) next_is_not_raw_text()
```

Go's NextIsNotRawText: the next token after a raw text start tag is
scanned as ordinary markup.

[Source: `std/htmltok.xo:454`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L454)

#### Tokenizer.set_max_buf {#Tokenizer.set_max_buf}

```xo
pub fn (var z: Tokenizer) set_max_buf(n: Int)
```

Go's SetMaxBuf: a token longer than n bytes is an Error (0 is no limit).

[Source: `std/htmltok.xo:457`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L457)

#### Tokenizer.buffered {#Tokenizer.buffered}

```xo
pub fn (z: Tokenizer) buffered() -> Str
```

Go's Buffered: the input not yet tokenized.

[Source: `std/htmltok.xo:460`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L460)

## Functions

### tokenizer {#tokenizer}

```xo
pub fn tokenizer(text: Str) -> Tokenizer
```

Go's NewTokenizer.

[Source: `std/htmltok.xo:83`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L83)

### tokenizer_fragment {#tokenizer_fragment}

```xo
pub fn tokenizer_fragment(text: Str, context_tag: Str) -> Tokenizer
```

Go's NewTokenizerFragment: tokenizing the inner HTML of an element with
the tag `context_tag` (`title` and `textarea` start in RCDATA; `style`,
`xmp`, `iframe`, `noembed`, `noframes`, `script`, `noscript`, `plaintext`
in plain text).

[Source: `std/htmltok.xo:89`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L89)

### unescape_string {#unescape_string}

```xo
pub fn unescape_string(s: Str) -> Str
```

Go's UnescapeString: the text with its character references (`&amp;`,
`&#39;`, `&lt` without a semicolon where HTML allows it) decoded.

[Source: `std/htmltok.xo:318`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L318)

### escape_string {#escape_string}

```xo
pub fn escape_string(s: Str) -> Str
```

Go's EscapeString: `<`, `>`, `&`, `'`, `"` and carriage return as `&lt;`,
`&gt;`, `&amp;`, `&#39;`, `&#34;` and `&#13;`.

[Source: `std/htmltok.xo:370`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L370)
