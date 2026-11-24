---
title: "std/htmltok"
linkTitle: "htmltok"
description: "golang.org/x/net/html's Tokenizer: the HTML5 tokenization of a text into start tags, end tags, self closing tags, text, comments and doctypes, with raw text elements (script, style, textarea, title, iframe, noembed, noframes, noscript, plaintext, xmp), attribute and entity rules, CDATA on request, and the buffer limit."
toc: true
module: "std/htmltok"
source: "https://github.com/xo-lang/xo/blob/main/std/htmltok.xo"
generated: "scripts/sync-content.py from `xo doc std/htmltok`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`ATTR_SCAN`](#ATTR_SCAN)
- const [`S_DATA`](#S_DATA)
- const [`S_LT`](#S_LT)
- const [`S_END_OPEN`](#S_END_OPEN)
- const [`S_ESC_START`](#S_ESC_START)
- const [`S_ESC_START_DASH`](#S_ESC_START_DASH)
- const [`S_ESC`](#S_ESC)
- const [`S_ESC_DASH`](#S_ESC_DASH)
- const [`S_ESC_DASH_DASH`](#S_ESC_DASH_DASH)
- const [`S_ESC_LT`](#S_ESC_LT)
- const [`S_ESC_END_OPEN`](#S_ESC_END_OPEN)
- const [`S_DESC_START`](#S_DESC_START)
- const [`S_DESC`](#S_DESC)
- const [`S_DESC_DASH`](#S_DESC_DASH)
- const [`S_DESC_DASH_DASH`](#S_DESC_DASH_DASH)
- const [`S_DESC_LT`](#S_DESC_LT)
- const [`S_DESC_END`](#S_DESC_END)
- const [`ASCII`](#ASCII)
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
- fn [`tag_string`](#tag_string)
- fn [`escape_string`](#escape_string)
- fn [`escape_comment_string`](#escape_comment_string)
- fn [`new_tokenizer`](#new_tokenizer)
- fn [`is_alpha`](#is_alpha)
- fn [`is_space`](#is_space)
- fn [`tokenizer_rb`](#tokenizer_rb)
- fn [`tokenizer_skip_white_space`](#tokenizer_skip_white_space)
- fn [`tokenizer_read_raw_end_tag`](#tokenizer_read_raw_end_tag)
- fn [`tokenizer_read_raw_or_rcdata`](#tokenizer_read_raw_or_rcdata)
- fn [`is_raw_text_tag`](#is_raw_text_tag)
- fn [`tokenizer_read_script`](#tokenizer_read_script)
- fn [`tokenizer_read_script_states`](#tokenizer_read_script_states)
- fn [`tokenizer_read_comment`](#tokenizer_read_comment)
- fn [`has_suffix`](#has_suffix)
- fn [`tokenizer_abrupt_comment_data_end`](#tokenizer_abrupt_comment_data_end)
- fn [`tokenizer_read_until_close_angle`](#tokenizer_read_until_close_angle)
- fn [`tokenizer_read_markup_declaration`](#tokenizer_read_markup_declaration)
- fn [`tokenizer_read_doctype`](#tokenizer_read_doctype)
- fn [`tokenizer_read_cdata`](#tokenizer_read_cdata)
- fn [`lowered`](#lowered)
- fn [`lower_bytes`](#lower_bytes)
- fn [`replace_nul`](#replace_nul)
- fn [`tag_is`](#tag_is)
- fn [`tokenizer_read_start_tag`](#tokenizer_read_start_tag)
- fn [`tokenizer_read_tag`](#tokenizer_read_tag)
- fn [`tokenizer_read_tag_name`](#tokenizer_read_tag_name)
- fn [`tokenizer_read_tag_attr_key`](#tokenizer_read_tag_attr_key)
- fn [`tokenizer_read_tag_attr_val`](#tokenizer_read_tag_attr_val)
- fn [`convert_newlines`](#convert_newlines)
- fn [`unescape_entity`](#unescape_entity)
- fn [`unescape`](#unescape)
- fn [`tokenizer_text`](#tokenizer_text)

## Constants

### ATTR_SCAN {#ATTR_SCAN}

```xo
const ATTR_SCAN = 16
```

Up to this many attributes a duplicate key is found by scanning attr; past
it, by names (b51: 40,000 attributes took 13 s in the scan).

[Source: `std/htmltok.xo:80`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L80)

### S_DATA {#S_DATA}

```xo
const S_DATA = 0
```

[Source: `std/htmltok.xo:583`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L583)

### S_LT {#S_LT}

```xo
const S_LT = 1
```

[Source: `std/htmltok.xo:585`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L585)

### S_END_OPEN {#S_END_OPEN}

```xo
const S_END_OPEN = 2
```

[Source: `std/htmltok.xo:587`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L587)

### S_ESC_START {#S_ESC_START}

```xo
const S_ESC_START = 3
```

[Source: `std/htmltok.xo:589`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L589)

### S_ESC_START_DASH {#S_ESC_START_DASH}

```xo
const S_ESC_START_DASH = 4
```

[Source: `std/htmltok.xo:591`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L591)

### S_ESC {#S_ESC}

```xo
const S_ESC = 5
```

[Source: `std/htmltok.xo:593`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L593)

### S_ESC_DASH {#S_ESC_DASH}

```xo
const S_ESC_DASH = 6
```

[Source: `std/htmltok.xo:595`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L595)

### S_ESC_DASH_DASH {#S_ESC_DASH_DASH}

```xo
const S_ESC_DASH_DASH = 7
```

[Source: `std/htmltok.xo:597`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L597)

### S_ESC_LT {#S_ESC_LT}

```xo
const S_ESC_LT = 8
```

[Source: `std/htmltok.xo:599`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L599)

### S_ESC_END_OPEN {#S_ESC_END_OPEN}

```xo
const S_ESC_END_OPEN = 9
```

[Source: `std/htmltok.xo:601`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L601)

### S_DESC_START {#S_DESC_START}

```xo
const S_DESC_START = 10
```

[Source: `std/htmltok.xo:603`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L603)

### S_DESC {#S_DESC}

```xo
const S_DESC = 11
```

[Source: `std/htmltok.xo:605`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L605)

### S_DESC_DASH {#S_DESC_DASH}

```xo
const S_DESC_DASH = 12
```

[Source: `std/htmltok.xo:607`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L607)

### S_DESC_DASH_DASH {#S_DESC_DASH_DASH}

```xo
const S_DESC_DASH_DASH = 13
```

[Source: `std/htmltok.xo:609`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L609)

### S_DESC_LT {#S_DESC_LT}

```xo
const S_DESC_LT = 14
```

[Source: `std/htmltok.xo:611`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L611)

### S_DESC_END {#S_DESC_END}

```xo
const S_DESC_END = 15
```

[Source: `std/htmltok.xo:613`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L613)

### ASCII {#ASCII}

```xo
const ASCII: Str = "\u{0}\u{1}\u{2}\u{3}\u{4}\u{5}\u{6}\u{7}\u{8}\u{9}\u{A}\u{B}\u{C}\u{D}\u{E}\u{F}\u{10}\u{11}\u{12}\u{13}\u{14}\u{15}\u{16}\u{17}\u{18}\u{19}\u{1A}\u{1B}\u{1C}\u{1D}\u{1E}\u{1F} !\u{22}#\u{24}%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\u{5C}]^_`abcdefghijklmnopqrstuvwxyz{|}~\u{7F}"
```

Go's unescapeEntity at s[at] (a `&`): the replacement text and the length
of the reference; ("", 1) when it is not one.
The ASCII characters, each at its own code: a numeric reference below
128 is a one byte view of it (task #87, 2026-11-16).

[Source: `std/htmltok.xo:1359`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1359)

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
  names: Map[Bytes, Bool] = {}
  names_on: Bool = false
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

### tag_string {#tag_string}

```xo
fn tag_string(t: Token) -> Str
```

[Source: `std/htmltok.xo:352`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L352)

### escape_string {#escape_string}

```xo
pub fn escape_string(s: Str) -> Str
```

Go's EscapeString: `<`, `>`, `&`, `'`, `"` and carriage return as `&lt;`,
`&gt;`, `&amp;`, `&#39;`, `&#34;` and `&#13;`.

[Source: `std/htmltok.xo:370`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L370)

### escape_comment_string {#escape_comment_string}

```xo
fn escape_comment_string(s: Str) -> Str
```

Go's escapeCommentString (x/net v0.62.0): the characters a comment may
not hold as is escaped, as htmlparse renders a comment.

[Source: `std/htmltok.xo:401`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L401)

### new_tokenizer {#new_tokenizer}

```xo
fn new_tokenizer(text: Str, raw_tag: Str) -> Tokenizer
```

The tokenizer: `src` the input, `rs`..`re` the raw span of the current
token, `ds`..`de` its data span, `attr` four offsets per attribute (key
start and end, value start and end), `err` 0 none, 1 EOF, 2 buffer
exceeded.

[Source: `std/htmltok.xo:466`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L466)

### is_alpha {#is_alpha}

```xo
fn is_alpha(c: Int) -> Bool
```

[Source: `std/htmltok.xo:470`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L470)

### is_space {#is_space}

```xo
fn is_space(c: Int) -> Bool
```

[Source: `std/htmltok.xo:472`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L472)

### tokenizer_rb {#tokenizer_rb}

```xo
fn tokenizer_rb(var z: Tokenizer) -> Int
```

Go's readByte: the next byte, 0 with `err` set at the end of the input or
when the token reaches the limit.

[Source: `std/htmltok.xo:476`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L476)

### tokenizer_skip_white_space {#tokenizer_skip_white_space}

```xo
fn tokenizer_skip_white_space(var z: Tokenizer)
```

[Source: `std/htmltok.xo:490`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L490)

### tokenizer_read_raw_end_tag {#tokenizer_read_raw_end_tag}

```xo
fn tokenizer_read_raw_end_tag(var z: Tokenizer) -> Bool
```

Go's readRawEndTag: "\</foo" plus a delimiter, `foo` the raw tag; on
success backs up to the "\</".

[Source: `std/htmltok.xo:521`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L521)

### tokenizer_read_raw_or_rcdata {#tokenizer_read_raw_or_rcdata}

```xo
fn tokenizer_read_raw_or_rcdata(var z: Tokenizer)
```

[Source: `std/htmltok.xo:547`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L547)

### is_raw_text_tag {#is_raw_text_tag}

```xo
fn is_raw_text_tag(tag: Str) -> Bool
```

Whether the content of tag is raw text rather than escapable raw text.

[Source: `std/htmltok.xo:580`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L580)

### tokenizer_read_script {#tokenizer_read_script}

```xo
fn tokenizer_read_script(var z: Tokenizer)
```

[Source: `std/htmltok.xo:615`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L615)

### tokenizer_read_script_states {#tokenizer_read_script_states}

```xo
fn tokenizer_read_script_states(var z: Tokenizer)
```

[Source: `std/htmltok.xo:620`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L620)

### tokenizer_read_comment {#tokenizer_read_comment}

```xo
fn tokenizer_read_comment(var z: Tokenizer)
```

[Source: `std/htmltok.xo:780`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L780)

### has_suffix {#has_suffix}

```xo
fn has_suffix(b: Bytes, suffix: Str) -> Bool
```

[Source: `std/htmltok.xo:823`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L823)

### tokenizer_abrupt_comment_data_end {#tokenizer_abrupt_comment_data_end}

```xo
fn tokenizer_abrupt_comment_data_end(z: Tokenizer) -> Int
```

[Source: `std/htmltok.xo:831`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L831)

### tokenizer_read_until_close_angle {#tokenizer_read_until_close_angle}

```xo
fn tokenizer_read_until_close_angle(var z: Tokenizer)
```

[Source: `std/htmltok.xo:846`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L846)

### tokenizer_read_markup_declaration {#tokenizer_read_markup_declaration}

```xo
fn tokenizer_read_markup_declaration(var z: Tokenizer) -> TokenType
```

[Source: `std/htmltok.xo:861`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L861)

### tokenizer_read_doctype {#tokenizer_read_doctype}

```xo
fn tokenizer_read_doctype(var z: Tokenizer) -> Bool
```

[Source: `std/htmltok.xo:894`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L894)

### tokenizer_read_cdata {#tokenizer_read_cdata}

```xo
fn tokenizer_read_cdata(var z: Tokenizer) -> Bool
```

[Source: `std/htmltok.xo:924`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L924)

### lowered {#lowered}

```xo
fn lowered(b: Bytes) -> Str
```

A tag or attribute name as text: lower-cased with NUL replaced; a name with neither (the usual one) is not copied
through the byte builders.

[Source: `std/htmltok.xo:969`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L969)

### lower_bytes {#lower_bytes}

```xo
fn lower_bytes(b: Bytes) -> Bytes
```

[Source: `std/htmltok.xo:978`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L978)

### replace_nul {#replace_nul}

```xo
fn replace_nul(b: Bytes) -> Bytes
```

Go's bytes.ReplaceAll(s, "\x00", "�").

[Source: `std/htmltok.xo:991`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L991)

### tag_is {#tag_is}

```xo
fn tag_is(src: Bytes, lo: Int, hi: Int, want: Str) -> Bool
```

Whether the tag name src[lo..hi] is `want` (lower case) when ASCII lower cased, compared in place.

[Source: `std/htmltok.xo:1014`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1014)

### tokenizer_read_start_tag {#tokenizer_read_start_tag}

```xo
fn tokenizer_read_start_tag(var z: Tokenizer) -> TokenType
```

[Source: `std/htmltok.xo:1033`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1033)

### tokenizer_read_tag {#tokenizer_read_tag}

```xo
fn tokenizer_read_tag(var z: Tokenizer, save_attr: Bool)
```

[Source: `std/htmltok.xo:1066`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1066)

### tokenizer_read_tag_name {#tokenizer_read_tag_name}

```xo
fn tokenizer_read_tag_name(var z: Tokenizer)
```

[Source: `std/htmltok.xo:1136`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1136)

### tokenizer_read_tag_attr_key {#tokenizer_read_tag_attr_key}

```xo
fn tokenizer_read_tag_attr_key(var z: Tokenizer)
```

[Source: `std/htmltok.xo:1178`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1178)

### tokenizer_read_tag_attr_val {#tokenizer_read_tag_attr_val}

```xo
fn tokenizer_read_tag_attr_val(var z: Tokenizer)
```

[Source: `std/htmltok.xo:1218`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1218)

### convert_newlines {#convert_newlines}

```xo
fn convert_newlines(b: Bytes) -> Bytes
```

Go's convertNewlines: "\r" and "\r\n" become "\n".

[Source: `std/htmltok.xo:1328`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1328)

### unescape_entity {#unescape_entity}

```xo
fn unescape_entity(s: Bytes, at: Int, attribute: Bool) -> (Str, Int)
```

[Source: `std/htmltok.xo:1361`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1361)

### unescape {#unescape}

```xo
fn unescape(b: Bytes, attribute: Bool) -> Bytes
```

Go's unescape(b, attribute).

[Source: `std/htmltok.xo:1477`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1477)

### tokenizer_text {#tokenizer_text}

```xo
fn tokenizer_text(var z: Tokenizer) -> Str
```

Go's Text: the data span unescaped (raw text is not), newlines converted,
NUL replaced.

[Source: `std/htmltok.xo:1513`](https://github.com/xo-lang/xo/blob/main/std/htmltok.xo#L1513)
