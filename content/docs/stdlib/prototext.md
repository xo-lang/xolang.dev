---
title: "std/prototext"
linkTitle: "prototext"
description: "Protocol Buffers' text format as protobuf-go's encoding/prototext, driven by descriptors as std/protojson is: a message is its wire bytes and its full name in a protojson.Registry built from std/protodesc files."
toc: true
module: "std/prototext"
source: "https://github.com/xo-lang/xo/blob/main/std/prototext.xo"
generated: "scripts/sync-content.py from `xo doc std/prototext`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`T_NAME`](#T_NAME)
- const [`T_SCALAR`](#T_SCALAR)
- const [`T_OPEN`](#T_OPEN)
- const [`T_CLOSE`](#T_CLOSE)
- const [`HEX`](#HEX)
- const [`K_BOF`](#K_BOF)
- const [`K_EOF`](#K_EOF)
- const [`K_NAME`](#K_NAME)
- const [`K_SCALAR`](#K_SCALAR)
- const [`K_MOPEN`](#K_MOPEN)
- const [`K_MCLOSE`](#K_MCLOSE)
- const [`K_LOPEN`](#K_LOPEN)
- const [`K_LCLOSE`](#K_LCLOSE)
- const [`K_COMMA`](#K_COMMA)
- const [`K_SEMI`](#K_SEMI)
- const [`N_IDENT`](#N_IDENT)
- const [`N_TYPE`](#N_TYPE)
- const [`N_NUMBER`](#N_NUMBER)
- const [`S_NUMBER`](#S_NUMBER)
- const [`S_STRING`](#S_STRING)
- const [`S_LITERAL`](#S_LITERAL)
- const [`NUM_HEX`](#NUM_HEX)
- const [`NUM_OCT`](#NUM_OCT)
- const [`NUM_FLOAT`](#NUM_FLOAT)
- const [`NUM_NEG`](#NUM_NEG)
- type [`TextErr`](#TextErr)
  - method [`TextErr.display`](#TextErr.display)
- type [`Opts`](#Opts)
- type [`Enc`](#Enc)
- type [`UnmarshalOpts`](#UnmarshalOpts)
- type [`Tok`](#Tok)
- type [`Lex`](#Lex)
- type [`Dec`](#Dec)
- type [`Miss`](#Miss)
- type [`Num`](#Num)
- type [`Sv`](#Sv)
- fn [`marshal`](#marshal)
- fn [`format`](#format)
- fn [`terr`](#terr)
- fn [`marshal_`](#marshal_)
- fn [`prep`](#prep)
- fn [`w_name`](#w_name)
- fn [`w_lit`](#w_lit)
- fn [`w_open`](#w_open)
- fn [`w_close`](#w_close)
- fn [`w_string`](#w_string)
- fn [`hex_to`](#hex_to)
- fn [`quote_to`](#quote_to)
- fn [`hex_esc`](#hex_esc)
- fn [`hex_bytes`](#hex_bytes)
- fn [`g_text`](#g_text)
- fn [`walk_`](#walk_)
- fn [`ustr`](#ustr)
- fn [`i32`](#i32)
- fn [`hex_min`](#hex_min)
- fn [`trim_dot`](#trim_dot)
- fn [`is_numeric_kind`](#is_numeric_kind)
- fn [`is_msg`](#is_msg)
- fn [`wire_of`](#wire_of)
- fn [`lookup`](#lookup)
- fn [`ext_takes`](#ext_takes)
- fn [`is_known`](#is_known)
- fn [`w_field_name`](#w_field_name)
- fn [`is_zero`](#is_zero)
- fn [`float_text`](#float_text)
- fn [`g_fast`](#g_fast)
- fn [`float32_text`](#float32_text)
- fn [`msg_fields`](#msg_fields)
- fn [`wants_utf8`](#wants_utf8)
- fn [`lower_bound`](#lower_bound)
- fn [`field_out`](#field_out)
- fn [`packed_at`](#packed_at)
- fn [`msg_out`](#msg_out)
- fn [`any_out`](#any_out)
- fn [`entry_fields`](#entry_fields)
- fn [`entry_of`](#entry_of)
- fn [`key_sort`](#key_sort)
- fn [`map_out`](#map_out)
- fn [`scalar_out`](#scalar_out)
- fn [`unknowns_out`](#unknowns_out)
- fn [`unknown_out`](#unknown_out)
- fn [`unmarshal`](#unmarshal)
- fn [`unmarshal_bytes`](#unmarshal_bytes)
- fn [`tok0`](#tok0)
- fn [`note_miss`](#note_miss)
- fn [`byte_at`](#byte_at)
- fn [`eof_err`](#eof_err)
- fn [`position`](#position)
- fn [`syn_at`](#syn_at)
- fn [`perr_at`](#perr_at)
- fn [`rune_q`](#rune_q)
- fn [`skip_ws`](#skip_ws)
- fn [`is_alnum`](#is_alnum)
- fn [`is_delim`](#is_delim)
- fn [`is_hex_c`](#is_hex_c)
- fn [`hex_val`](#hex_val)
- fn [`is_type_name_char`](#is_type_name_char)
- fn [`is_url_extra`](#is_url_extra)
- fn [`consume_tok`](#consume_tok)
- fn [`open_kind`](#open_kind)
- fn [`other_close`](#other_close)
- fn [`push_open`](#push_open)
- fn [`pop_close`](#pop_close)
- fn [`in_message`](#in_message)
- fn [`parse_next`](#parse_next)
- fn [`rd`](#rd)
- fn [`pk`](#pk)
- fn [`parse_field_name`](#parse_field_name)
- fn [`tn_err`](#tn_err)
- fn [`parse_type_name`](#parse_type_name)
- fn [`parse_ident`](#parse_ident)
- fn [`is_digit_c`](#is_digit_c)
- fn [`parse_number`](#parse_number)
- fn [`num_str`](#num_str)
- fn [`err_id`](#err_id)
- fn [`parse_scalar`](#parse_scalar)
- fn [`parse_string_value`](#parse_string_value)
- fn [`hex_all`](#hex_all)
- fn [`parse_string`](#parse_string)
- fn [`parse_base0`](#parse_base0)
- fn [`tok_uint`](#tok_uint)
- fn [`tok_int`](#tok_int)
- fn [`tok_bool`](#tok_bool)
- fn [`float_ok`](#float_ok)
- fn [`tok_float`](#tok_float)
- fn [`raw`](#raw)
- fn [`unexpected`](#unexpected)
- fn [`kind_name`](#kind_name)
- fn [`d_scalar`](#d_scalar)
- fn [`text_name_is`](#text_name_is)
- fn [`is_message_set`](#is_message_set)
- fn [`exts_of`](#exts_of)
- fn [`order_of`](#order_of)
- fn [`first_required`](#first_required)
- fn [`rec_msg`](#rec_msg)
- fn [`d_msg`](#d_msg)
- fn [`map_wire`](#map_wire)
- fn [`d_list`](#d_list)
- fn [`d_map`](#d_map)
- fn [`d_entry`](#d_entry)
- fn [`d_any`](#d_any)
- fn [`skip_value`](#skip_value)
- fn [`skip_msg`](#skip_msg)
- fn [`enum_of`](#enum_of)
- fn [`zz32`](#zz32)
- fn [`zz64`](#zz64)
- fn [`w_fixed`](#w_fixed)
- fn [`emit`](#emit)
- fn [`is_packed`](#is_packed)

## Constants

### T_NAME {#T_NAME}

```xo
const T_NAME = 1
```

[Source: `std/prototext.xo:63`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L63)

### T_SCALAR {#T_SCALAR}

```xo
const T_SCALAR = 2
```

[Source: `std/prototext.xo:64`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L64)

### T_OPEN {#T_OPEN}

```xo
const T_OPEN = 4
```

[Source: `std/prototext.xo:65`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L65)

### T_CLOSE {#T_CLOSE}

```xo
const T_CLOSE = 8
```

[Source: `std/prototext.xo:66`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L66)

### HEX {#HEX}

```xo
const HEX = "0123456789abcdef"
```

[Source: `std/prototext.xo:151`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L151)

### K_BOF {#K_BOF}

```xo
const K_BOF = 0
```

[Source: `std/prototext.xo:1066`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1066)

### K_EOF {#K_EOF}

```xo
const K_EOF = 1
```

[Source: `std/prototext.xo:1067`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1067)

### K_NAME {#K_NAME}

```xo
const K_NAME = 2
```

[Source: `std/prototext.xo:1068`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1068)

### K_SCALAR {#K_SCALAR}

```xo
const K_SCALAR = 3
```

[Source: `std/prototext.xo:1069`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1069)

### K_MOPEN {#K_MOPEN}

```xo
const K_MOPEN = 4
```

[Source: `std/prototext.xo:1070`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1070)

### K_MCLOSE {#K_MCLOSE}

```xo
const K_MCLOSE = 5
```

[Source: `std/prototext.xo:1071`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1071)

### K_LOPEN {#K_LOPEN}

```xo
const K_LOPEN = 6
```

[Source: `std/prototext.xo:1072`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1072)

### K_LCLOSE {#K_LCLOSE}

```xo
const K_LCLOSE = 7
```

[Source: `std/prototext.xo:1073`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1073)

### K_COMMA {#K_COMMA}

```xo
const K_COMMA = 8
```

[Source: `std/prototext.xo:1074`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1074)

### K_SEMI {#K_SEMI}

```xo
const K_SEMI = 9
```

[Source: `std/prototext.xo:1075`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1075)

### N_IDENT {#N_IDENT}

```xo
const N_IDENT = 1
```

[Source: `std/prototext.xo:1078`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1078)

### N_TYPE {#N_TYPE}

```xo
const N_TYPE = 2
```

[Source: `std/prototext.xo:1079`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1079)

### N_NUMBER {#N_NUMBER}

```xo
const N_NUMBER = 3
```

[Source: `std/prototext.xo:1080`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1080)

### S_NUMBER {#S_NUMBER}

```xo
const S_NUMBER = 1
```

[Source: `std/prototext.xo:1081`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1081)

### S_STRING {#S_STRING}

```xo
const S_STRING = 2
```

[Source: `std/prototext.xo:1082`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1082)

### S_LITERAL {#S_LITERAL}

```xo
const S_LITERAL = 3
```

[Source: `std/prototext.xo:1083`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1083)

### NUM_HEX {#NUM_HEX}

```xo
const NUM_HEX = 1
```

[Source: `std/prototext.xo:1086`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1086)

### NUM_OCT {#NUM_OCT}

```xo
const NUM_OCT = 2
```

[Source: `std/prototext.xo:1087`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1087)

### NUM_FLOAT {#NUM_FLOAT}

```xo
const NUM_FLOAT = 4
```

[Source: `std/prototext.xo:1088`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1088)

### NUM_NEG {#NUM_NEG}

```xo
const NUM_NEG = 128
```

[Source: `std/prototext.xo:1089`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1089)

## Types

### TextErr {#TextErr}

```xo
pub struct TextErr {
  pub text: Str
}
```

A text format error, with protobuf-go's text.

[Source: `std/prototext.xo:22`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L22)

#### TextErr.display {#TextErr.display}

```xo
pub fn (e: TextErr) display() -> Str
```

[Source: `std/prototext.xo:26`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L26)

### Opts {#Opts}

```xo
pub struct Opts {
  pub multiline: Bool = false
  pub indent: Str = ""
  pub emit_ascii: Bool = false
  pub allow_partial: Bool = false
  pub emit_unknown: Bool = false
}
```

MarshalOptions: `multiline` writes one field per line indented by
`indent` (two spaces when empty; a non-empty indent is multiline too),
`emit_ascii` escapes every rune past ASCII (EmitASCII), `allow_partial`
lets a proto2 message miss required fields (AllowPartial), and
`emit_unknown` writes the fields the descriptor does not know by number
(EmitUnknown).

[Source: `std/prototext.xo:34`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L34)

### Enc {#Enc}

```xo
struct Enc {
  out: StrBuilder
  last: Int
  indent: Str
  indents: Str
  ascii: Bool
  o: Opts
  lax: Bool
}
```

[Source: `std/prototext.xo:68`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L68)

### UnmarshalOpts {#UnmarshalOpts}

```xo
pub struct UnmarshalOpts {
  pub allow_partial: Bool = false
  pub discard_unknown: Bool = false
  pub recursion_limit: Int = 0
}
```

UnmarshalOptions: `allow_partial` lets a proto2 message miss required
fields (AllowPartial), `discard_unknown` skips fields the message does
not have and Any fields it does not know (DiscardUnknown), and
`recursion_limit` caps message nesting (RecursionLimit; 0 is protowire's
default of 10,000).

[Source: `std/prototext.xo:1034`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1034)

### Tok {#Tok}

```xo
struct Tok {
  kind: Int
  pos: Int
  end: Int
  attrs: Int
  sep: Bool
  nattrs: Int
  str: Bytes
}
```

text.Token: the bytes orig[pos..end] (RawString), `attrs` the name kind
or scalar attrs, `sep` whether a name had its colon, `nattrs` a
number's kind and sign, `str` a string's value, a type name, or a
number's text (its `f` suffix and the space after a minus dropped).

[Source: `std/prototext.xo:1095`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1095)

### Lex {#Lex}

```xo
struct Lex {
  orig: Bytes
  at: Int
  stack: List[Int]
  last: Tok
  peeked: Bool
  perr: TextErr?
}
```

text.Decoder: `at` is where d.in starts, `stack` the open brackets,
`last` lastToken, `peeked` lastCall == peekCall, `perr` lastErr.

[Source: `std/prototext.xo:1109`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1109)

### Dec {#Dec}

```xo
struct Dec {
  r: protojson.Registry
  o: UnmarshalOpts
  l: Lex
}
```

[Source: `std/prototext.xo:1118`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1118)

### Miss {#Miss}

```xo
struct Miss {
  ord: Int
  text: Str
}
```

The first missing required field below a message (its field's order).

[Source: `std/prototext.xo:1125`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1125)

### Num {#Num}

```xo
struct Num {
  kind: Int
  neg: Bool
  size: Int
  sep: Int
}
```

[Source: `std/prototext.xo:1533`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1533)

### Sv {#Sv}

```xo
struct Sv {
  v: Int
  data: Bytes
}
```

One scalar or message value ready to write: `v` holds varint and fixed bits, `data` a length delimited payload.

[Source: `std/prototext.xo:2668`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2668)

## Functions

### marshal {#marshal}

```xo
pub fn marshal(r: protojson.Registry, name: Str, wire: Bytes, o: Opts = Opts{}) -> Str ! TextErr
```

prototext.Marshal: the text format of the wire bytes of message `name`
(`pkg.Msg`) of `r`. Multiline output ends with a newline.

[Source: `std/prototext.xo:44`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L44)

### format {#format}

```xo
pub fn format(r: protojson.Registry, name: Str, wire: Bytes) -> Str
```

prototext.Format: multiline, with unknown fields, missing required
fields and invalid UTF-8 allowed; a message the wire bytes do not hold
(or a name `r` does not know) is "\<invalid>" (Go's Format of an invalid
message is "\<nil>"; it never sees wire bytes).

[Source: `std/prototext.xo:52`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L52)

### terr {#terr}

```xo
fn terr(text: Str) -> TextErr
```

[Source: `std/prototext.xo:60`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L60)

### marshal_ {#marshal_}

```xo
fn marshal_(r: protojson.Registry, name: Str, wire: Bytes, o: Opts, lax: Bool) -> Str ! TextErr
```

[Source: `std/prototext.xo:79`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L79)

### prep {#prep}

```xo
fn prep(var e: Enc, next: Int)
```

prepareNext: the separator before a write of type `next`.

[Source: `std/prototext.xo:104`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L104)

### w_name {#w_name}

```xo
fn w_name(var e: Enc, s: Str)
```

[Source: `std/prototext.xo:125`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L125)

### w_lit {#w_lit}

```xo
fn w_lit(var e: Enc, s: Str)
```

[Source: `std/prototext.xo:131`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L131)

### w_open {#w_open}

```xo
fn w_open(var e: Enc)
```

[Source: `std/prototext.xo:136`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L136)

### w_close {#w_close}

```xo
fn w_close(var e: Enc)
```

[Source: `std/prototext.xo:141`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L141)

### w_string {#w_string}

```xo
fn w_string(var e: Enc, b: Bytes)
```

[Source: `std/prototext.xo:146`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L146)

### hex_to {#hex_to}

```xo
fn hex_to(var out: StrBuilder, v: Int, width: Int)
```

[Source: `std/prototext.xo:153`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L153)

### quote_to {#quote_to}

```xo
fn quote_to(var out: StrBuilder, b: Bytes, ascii: Bool)
```

appendString: `"` and `\` escaped, \n \r \t, other controls, DEL and
each byte of invalid UTF-8 as \xNN, U+0080 to U+009F (every rune past
ASCII with `ascii`) as \uNNNN or \UNNNNNNNN; the rest as it is.

[Source: `std/prototext.xo:166`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L166)

### hex_esc {#hex_esc}

```xo
fn hex_esc(var o: BytesBuilder, c: Int)
```

\xNN for byte c.

[Source: `std/prototext.xo:247`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L247)

### hex_bytes {#hex_bytes}

```xo
fn hex_bytes(var o: BytesBuilder, v: Int, width: Int)
```

v's low `width` hex digits, lower case.

[Source: `std/prototext.xo:254`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L254)

### g_text {#g_text}

```xo
fn g_text(s: Str) -> Str
```

strconv.FormatFloat(x, 'g', -1, bits) from the shortest decimal digits
Xo's own text gives (`s`, as "1.5e-7", "100" or "0.1"): %e when the
exponent is below -4 or at least 6 (Go's shortest %g eprec), else %f.

[Source: `std/prototext.xo:266`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L266)

### walk_ {#walk_}

```xo
fn walk_(b: Bytes) -> List[pw.Fld] ! TextErr
```

[Source: `std/prototext.xo:355`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L355)

### ustr {#ustr}

```xo
fn ustr(v: Int) -> Str
```

[Source: `std/prototext.xo:362`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L362)

### i32 {#i32}

```xo
fn i32(v: Int) -> Int
```

[Source: `std/prototext.xo:366`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L366)

### hex_min {#hex_min}

```xo
fn hex_min(v: Int) -> Str
```

strconv.FormatUint(v, 16): lowercase, no leading zeros.

[Source: `std/prototext.xo:372`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L372)

### trim_dot {#trim_dot}

```xo
fn trim_dot(s: Str) -> Str
```

[Source: `std/prototext.xo:388`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L388)

### is_numeric_kind {#is_numeric_kind}

```xo
fn is_numeric_kind(k: Int) -> Bool
```

[Source: `std/prototext.xo:390`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L390)

### is_msg {#is_msg}

```xo
fn is_msg(fd: protodesc.FieldDesc) -> Bool
```

[Source: `std/prototext.xo:392`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L392)

### wire_of {#wire_of}

```xo
fn wire_of(k: Int) -> Int
```

The wire type a field of kind k is written with (not packed).

[Source: `std/prototext.xo:395`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L395)

### lookup {#lookup}

```xo
fn lookup(r: protojson.Registry, type_name: Str) -> protojson.MsgInfo ! TextErr
```

[Source: `std/prototext.xo:409`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L409)

### ext_takes {#ext_takes}

```xo
fn ext_takes(x: protodesc.FieldDesc, f: pw.Fld) -> Bool
```

Whether wire field f is a value of a field the descriptor knows (else
it is an unknown field): its number and a wire type the field's kind is
written with (a packed run for a repeated number).
Whether field f of the wire is extension x's: its number, with the wire type x takes (else it is unknown).

[Source: `std/prototext.xo:421`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L421)

### is_known {#is_known}

```xo
fn is_known(info: protojson.MsgInfo, f: pw.Fld) -> Bool
```

[Source: `std/prototext.xo:425`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L425)

### w_field_name {#w_field_name}

```xo
fn w_field_name(var e: Enc, fd: protodesc.FieldDesc)
```

Writes a field's TextName and the colon: its name, but a group like
field (a group, or an editions delimited field named as its message's
name in lower case) goes by its message's name. It writes rather than
returns the name so fd stays borrowed (returning fd.name copied every
FieldDesc passed down the marshal path).

[Source: `std/prototext.xo:448`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L448)

### is_zero {#is_zero}

```xo
fn is_zero(fd: protodesc.FieldDesc, f: pw.Fld) -> Bool
```

[Source: `std/prototext.xo:468`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L468)

### float_text {#float_text}

```xo
fn float_text(x: Float) -> Str
```

[Source: `std/prototext.xo:479`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L479)

### g_fast {#g_fast}

```xo
fn g_fast(t: Str) -> Str?
```

g_text without a rewrite for the common case: Xo's text of a Float with
no exponent, an integer part of at most 6 digits and a value of at least
1e-4 is already %g's but for a trailing ".0". None otherwise.

[Source: `std/prototext.xo:495`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L495)

### float32_text {#float32_text}

```xo
fn float32_text(x: Float32) -> Str
```

[Source: `std/prototext.xo:530`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L530)

### msg_fields {#msg_fields}

```xo
fn msg_fields(var e: Enc, r: protojson.Registry, info: protojson.MsgInfo, wire: Bytes, depth: Int) -> () ! TextErr
```

A message's fields, in declaration order (order.IndexNameFieldOrder),
then with `emit_unknown` its unknown fields in wire order.

[Source: `std/prototext.xo:546`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L546)

### wants_utf8 {#wants_utf8}

```xo
fn wants_utf8(info: protojson.MsgInfo, num: Int) -> Bool
```

Whether the string fields of field number `num` of info must hold UTF-8.

[Source: `std/prototext.xo:636`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L636)

### lower_bound {#lower_bound}

```xo
fn lower_bound(fl: List[pw.Fld], num: Int) -> Int
```

The first index of fl (sorted by number) whose number is at least num.

[Source: `std/prototext.xo:641`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L641)

### field_out {#field_out}

```xo
fn field_out(var e: Enc, r: protojson.Registry, info: protojson.MsgInfo, fd: protodesc.FieldDesc, fl: List[pw.Fld], sorted: Bool, real_oneof: Bool, depth: Int) -> () ! TextErr
```

[Source: `std/prototext.xo:655`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L655)

### packed_at {#packed_at}

```xo
fn packed_at(b: Bytes, at: Int, w: Int) -> (Int, Int) ! TextErr
```

[Source: `std/prototext.xo:760`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L760)

### msg_out {#msg_out}

```xo
fn msg_out(var e: Enc, r: protojson.Registry, info: protojson.MsgInfo, data: Bytes, depth: Int) -> () ! TextErr
```

A message value in braces; an Any whose type the registry knows as
`[type URL]:{...}` inside them (marshalAny).

[Source: `std/prototext.xo:785`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L785)

### any_out {#any_out}

```xo
fn any_out(var e: Enc, r: protojson.Registry, data: Bytes, depth: Int) -> Bool
```

marshalAny: the message the Any holds, named by its type URL, when the
registry has the URL's message (the name after its last `/`) and the
value marshals; else nothing written and false (the Any's own fields
then).

[Source: `std/prototext.xo:800`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L800)

### entry_fields {#entry_fields}

```xo
fn entry_fields(entry: protojson.MsgInfo) -> (protodesc.FieldDesc, protodesc.FieldDesc)
```

[Source: `std/prototext.xo:839`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L839)

### entry_of {#entry_of}

```xo
fn entry_of(kfd: protodesc.FieldDesc, vfd: protodesc.FieldDesc, data: Bytes) -> (pw.Fld, pw.Fld, Bytes) ! TextErr
```

A map entry's parts: the key and value wire fields (zero when missing)
and a message value's merged bytes.

[Source: `std/prototext.xo:854`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L854)

### key_sort {#key_sort}

```xo
fn key_sort(kfd: protodesc.FieldDesc, f: pw.Fld) -> Str
```

A map key's sort key (order.GenericKeyOrder): integers numerically (16
hex digits, a signed one with its sign bit flipped), bool false before
true, strings bytewise.

[Source: `std/prototext.xo:874`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L874)

### map_out {#map_out}

```xo
fn map_out(var e: Enc, r: protojson.Registry, entry: protojson.MsgInfo, fd: protodesc.FieldDesc, occ: List[pw.Fld], depth: Int) -> () ! TextErr
```

A map field's entries, the last of a key winning, in key order, each as
`name:{key:K value:V}` (marshalMap writes both, a missing one as its
zero value).

[Source: `std/prototext.xo:904`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L904)

### scalar_out {#scalar_out}

```xo
fn scalar_out(var e: Enc, r: protojson.Registry, fd: protodesc.FieldDesc, f: pw.Fld, utf8: Bool) -> () ! TextErr
```

[Source: `std/prototext.xo:937`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L937)

### unknowns_out {#unknowns_out}

```xo
fn unknowns_out(var e: Enc, info: protojson.MsgInfo, fl: List[pw.Fld], xs: List[protodesc.FieldDesc]) -> () ! TextErr
```

The unknown fields in wire order (marshalUnknown): a field the
descriptor does not know, or a known number with another wire type.
(A closed enum's value it does not name stays the field's value, as
protobuf-go's dynamicpb reads it.)

[Source: `std/prototext.xo:994`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L994)

### unknown_out {#unknown_out}

```xo
fn unknown_out(var e: Enc, f: pw.Fld) -> () ! TextErr
```

[Source: `std/prototext.xo:1003`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1003)

### unmarshal {#unmarshal}

```xo
pub fn unmarshal(r: protojson.Registry, name: Str, text: Str, o: UnmarshalOpts = UnmarshalOpts{}) -> Bytes ! TextErr
```

prototext.Unmarshal: the wire bytes of the message `name` (`pkg.Msg`) of
`r` that `text` sets, as Go's deterministic proto.Marshal writes the
message: fields in number order (oneof members after the rest), repeated
scalars packed where the field is, map entries in key order with key and
value. An Any takes `type_url` and `value` or the expanded
`[host/pkg.Msg] {...}` form. Extension fields (`[pkg.ext]` outside an
Any) are not supported: they are unknown fields.

[Source: `std/prototext.xo:1047`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1047)

### unmarshal_bytes {#unmarshal_bytes}

```xo
pub fn unmarshal_bytes(r: protojson.Registry, name: Str, text: Bytes, o: UnmarshalOpts = UnmarshalOpts{}) -> Bytes ! TextErr
```

unmarshal of text as bytes (Go's Unmarshal takes []byte: invalid UTF-8
is an error inside a string and a syntax error outside one).

[Source: `std/prototext.xo:1053`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1053)

### tok0 {#tok0}

```xo
fn tok0() -> Tok
```

[Source: `std/prototext.xo:1105`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1105)

### note_miss {#note_miss}

```xo
fn note_miss(var m: Miss, ord: Int, text: Str)
```

[Source: `std/prototext.xo:1130`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1130)

### byte_at {#byte_at}

```xo
fn byte_at(b: Bytes, i: Int) -> Int
```

[Source: `std/prototext.xo:1137`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1137)

### eof_err {#eof_err}

```xo
fn eof_err() -> TextErr
```

[Source: `std/prototext.xo:1139`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1139)

### position {#position}

```xo
fn position(orig: Bytes, idx: Int) -> (Int, Int)
```

Decoder.Position: the line, and the column in runes, of offset idx.

[Source: `std/prototext.xo:1142`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1142)

### syn_at {#syn_at}

```xo
fn syn_at(orig: Bytes, at: Int, msg: Str) -> TextErr
```

[Source: `std/prototext.xo:1162`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1162)

### perr_at {#perr_at}

```xo
fn perr_at(orig: Bytes, at: Int, msg: Str) -> TextErr
```

[Source: `std/prototext.xo:1167`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1167)

### rune_q {#rune_q}

```xo
fn rune_q(c: Int) -> Str
```

[Source: `std/prototext.xo:1172`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1172)

### skip_ws {#skip_ws}

```xo
fn skip_ws(b: Bytes, at0: Int) -> Int
```

consume: skips spaces, newlines, carriage returns, tabs and # comments.

[Source: `std/prototext.xo:1180`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1180)

### is_alnum {#is_alnum}

```xo
fn is_alnum(c: Int) -> Bool
```

[Source: `std/prototext.xo:1201`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1201)

### is_delim {#is_delim}

```xo
fn is_delim(c: Int) -> Bool
```

[Source: `std/prototext.xo:1203`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1203)

### is_hex_c {#is_hex_c}

```xo
fn is_hex_c(c: Int) -> Bool
```

[Source: `std/prototext.xo:1205`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1205)

### hex_val {#hex_val}

```xo
fn hex_val(c: Int) -> Int
```

[Source: `std/prototext.xo:1207`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1207)

### is_type_name_char {#is_type_name_char}

```xo
fn is_type_name_char(c: Int) -> Bool
```

[Source: `std/prototext.xo:1217`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1217)

### is_url_extra {#is_url_extra}

```xo
fn is_url_extra(c: Int) -> Bool
```

. ~ ! $ & ( ) * + , ; =

[Source: `std/prototext.xo:1220`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1220)

### consume_tok {#consume_tok}

```xo
fn consume_tok(var l: Lex, kind: Int, size: Int, attrs: Int) -> Tok
```

[Source: `std/prototext.xo:1224`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1224)

### open_kind {#open_kind}

```xo
fn open_kind(l: Lex) -> (Int, Int)
```

The open bracket on top of the stack: (MessageOpen or ListOpen, its
close character), or (bof, 0) at the top level.

[Source: `std/prototext.xo:1232`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1232)

### other_close {#other_close}

```xo
fn other_close(c: Int) -> Int
```

[Source: `std/prototext.xo:1247`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1247)

### push_open {#push_open}

```xo
fn push_open(var l: Lex, c: Int, kind: Int) -> Tok
```

[Source: `std/prototext.xo:1249`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1249)

### pop_close {#pop_close}

```xo
fn pop_close(var l: Lex, kind: Int) -> Tok
```

[Source: `std/prototext.xo:1254`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1254)

### in_message {#in_message}

```xo
fn in_message(var l: Lex, c: Int, close: Int, seps: Bool) -> Tok ! TextErr
```

What may follow a value inside a message: its close, a separator, or
the next field's name.

[Source: `std/prototext.xo:1261`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1261)

### parse_next {#parse_next}

```xo
fn parse_next(var l: Lex, last: Int) -> Tok ! TextErr
```

Decoder.parseNext: the token after one of kind `last`.

[Source: `std/prototext.xo:1281`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1281)

### rd {#rd}

```xo
fn rd(var l: Lex) -> Tok ! TextErr
```

Decoder.Read: the next token, a comma or semicolon skipped.

[Source: `std/prototext.xo:1371`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1371)

### pk {#pk}

```xo
fn pk(var l: Lex) -> Tok ! TextErr
```

Decoder.Peek: the token Read returns next (an error leaves the zero token as last).

[Source: `std/prototext.xo:1389`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1389)

### parse_field_name {#parse_field_name}

```xo
fn parse_field_name(var l: Lex) -> Tok ! TextErr
```

[Source: `std/prototext.xo:1409`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1409)

### tn_err {#tn_err}

```xo
fn tn_err(l: Lex, s: Int, k: Int) -> TextErr
```

[Source: `std/prototext.xo:1439`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1439)

### parse_type_name {#parse_type_name}

```xo
fn parse_type_name(var l: Lex) -> Tok ! TextErr
```

Decoder.parseTypeName: `[` URL or extension name `]`, spaces and
comments allowed between its characters, %XX kept as it is.

[Source: `std/prototext.xo:1446`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1446)

### parse_ident {#parse_ident}

```xo
fn parse_ident(b: Bytes, at: Int, allow_neg: Bool) -> Int
```

parseIdent: the length of the identifier at `at` (a leading minus with
allow_neg), 0 when there is none or a non-delimiter follows it.

[Source: `std/prototext.xo:1507`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1507)

### is_digit_c {#is_digit_c}

```xo
fn is_digit_c(c: Int) -> Bool
```

[Source: `std/prototext.xo:1540`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1540)

### parse_number {#parse_number}

```xo
fn parse_number(b: Bytes, at: Int) -> Num
```

parseNumber: a decimal, hex, octal or float literal at `at` (size 0
when there is none); spaces and comments may follow a minus (`sep`).

[Source: `std/prototext.xo:1544`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1544)

### num_str {#num_str}

```xo
fn num_str(b: Bytes, at: Int, num: Num) -> Bytes
```

number.string: the literal without a float's f suffix or the spaces
after its minus.

[Source: `std/prototext.xo:1658`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1658)

### err_id {#err_id}

```xo
fn err_id(b: Bytes, at: Int) -> Str
```

errId: the text at `at` up to a delimiter (one rune at least), at most
32 bytes and an ellipsis.

[Source: `std/prototext.xo:1674`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1674)

### parse_scalar {#parse_scalar}

```xo
fn parse_scalar(var l: Lex) -> Tok ! TextErr
```

[Source: `std/prototext.xo:1694`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1694)

### parse_string_value {#parse_string_value}

```xo
fn parse_string_value(var l: Lex) -> Tok ! TextErr
```

parseStringValue: adjacent quoted strings joined.

[Source: `std/prototext.xo:1713`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1713)

### hex_all {#hex_all}

```xo
fn hex_all(b: Bytes, from: Int, to: Int) -> Int
```

The hex value of b[from..to], -1 when a byte is not a hex digit.

[Source: `std/prototext.xo:1727`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1727)

### parse_string {#parse_string}

```xo
fn parse_string(var l: Lex, var out: BytesBuilder) -> () ! TextErr
```

parseString: one quoted string at l.at into out (errors are at its
opening quote, as Go's are).

[Source: `std/prototext.xo:1741`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1741)

### parse_base0 {#parse_base0}

```xo
fn parse_base0(s: Bytes) -> (Bool, Int, Bool)
```

strconv.Parse{Int,Uint}(s, 0, 64)'s parts: (sign, the magnitude's 64
bits, ok); a magnitude past 2^64 - 1 or a bad digit is not ok.

[Source: `std/prototext.xo:1868`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1868)

### tok_uint {#tok_uint}

```xo
fn tok_uint(t: Tok, bits: Int) -> Int?
```

[Source: `std/prototext.xo:1923`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1923)

### tok_int {#tok_int}

```xo
fn tok_int(t: Tok, bits: Int) -> Int?
```

[Source: `std/prototext.xo:1937`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1937)

### tok_bool {#tok_bool}

```xo
fn tok_bool(d: Dec, t: Tok) -> Bool?
```

[Source: `std/prototext.xo:1956`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1956)

### float_ok {#float_ok}

```xo
fn float_ok(s: Str) -> Bool
```

Whether strconv.ParseFloat(s, 64) takes s (a number token's text):
decimal only, a digit in the mantissa, an exponent with digits.

[Source: `std/prototext.xo:1983`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L1983)

### tok_float {#tok_float}

```xo
fn tok_float(d: Dec, t: Tok) -> (Float, Bool)?
```

Token.Float64: (value, is NaN), None when the token is no float.

[Source: `std/prototext.xo:2001`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2001)

### raw {#raw}

```xo
fn raw(d: Dec, t: Tok) -> Str
```

[Source: `std/prototext.xo:2029`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2029)

### unexpected {#unexpected}

```xo
fn unexpected(d: Dec, t: Tok) -> TextErr
```

[Source: `std/prototext.xo:2031`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2031)

### kind_name {#kind_name}

```xo
fn kind_name(k: Int) -> Str
```

[Source: `std/prototext.xo:2033`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2033)

### d_scalar {#d_scalar}

```xo
fn d_scalar(var d: Dec, fd: protodesc.FieldDesc, utf8: Bool) -> Sv ! TextErr
```

unmarshalScalar: the next token as a value of fd's kind.

[Source: `std/prototext.xo:2039`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2039)

### text_name_is {#text_name_is}

```xo
fn text_name_is(fd: protodesc.FieldDesc, name: Str) -> Bool
```

A field's TextName: a group like field goes by its message's name.

[Source: `std/prototext.xo:2112`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2112)

### is_message_set {#is_message_set}

```xo
fn is_message_set(info: protojson.MsgInfo) -> Bool
```

[Source: `std/prototext.xo:2127`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2127)

### exts_of {#exts_of}

```xo
fn exts_of(r: protojson.Registry, info: protojson.MsgInfo) -> List[protodesc.FieldDesc]
```

The order Go's deterministic Marshal writes fields in
(order.LegacyFieldOrder): by number, real oneof members after the rest
by oneof index.
The extensions of info the registry holds, in full name order, each named `[full.name]`; only those
whose number is in one of info's extension ranges (protobuf-go refuses the others).

[Source: `std/prototext.xo:2144`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2144)

### order_of {#order_of}

```xo
fn order_of(fd: protodesc.FieldDesc) -> Int
```

[Source: `std/prototext.xo:2159`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2159)

### first_required {#first_required}

```xo
fn first_required(info: protojson.MsgInfo, given: List[Int]) -> Str
```

[Source: `std/prototext.xo:2166`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2166)

### rec_msg {#rec_msg}

```xo
fn rec_msg(num: Int, k: Int, body: Bytes) -> Bytes
```

[Source: `std/prototext.xo:2176`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2176)

### d_msg {#d_msg}

```xo
fn d_msg(var d: Dec, info: protojson.MsgInfo, delims: Bool, lim0: Int, var miss: Miss) -> Bytes ! TextErr
```

unmarshalMessage: the wire bytes of message `info` (and Any's form);
`miss` gets the first required field missing in it or below it.

[Source: `std/prototext.xo:2184`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2184)

### map_wire {#map_wire}

```xo
fn map_wire(var out: BytesBuilder, num: Int, j: Int, entries: List[(Int, Str, Bytes)])
```

A map field's entries: the last of each key, in key order.

[Source: `std/prototext.xo:2364`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2364)

### d_list {#d_list}

```xo
fn d_list(var d: Dec, info: protojson.MsgInfo, fd: protodesc.FieldDesc, sub: protojson.MsgInfo, j: Int, ord: Int, var pieces: List[(Int, Int, Bytes)], lim: Int, var miss: Miss) -> () ! TextErr
```

unmarshalList: `[a, b]` or one value.

[Source: `std/prototext.xo:2384`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2384)

### d_map {#d_map}

```xo
fn d_map(var d: Dec, fd: protodesc.FieldDesc, entry: protojson.MsgInfo, j: Int, var entries: List[(Int, Str, Bytes)], lim0: Int, var miss: Miss, ord: Int) -> () ! TextErr
```

unmarshalMap: `{key: K value: V}` or a list of them.

[Source: `std/prototext.xo:2444`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2444)

### d_entry {#d_entry}

```xo
fn d_entry(var d: Dec, entry: protojson.MsgInfo, j: Int, var entries: List[(Int, Str, Bytes)], lim: Int, var miss: Miss, ord: Int) -> () ! TextErr
```

unmarshalMapEntry: a missing key or value is its zero value (an enum's
first value, an empty message).

[Source: `std/prototext.xo:2471`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2471)

### d_any {#d_any}

```xo
fn d_any(var d: Dec, delims: Bool, lim: Int) -> Bytes ! TextErr
```

unmarshalAny: type_url and value, or the expanded [url] {...} form.

[Source: `std/prototext.xo:2545`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2545)

### skip_value {#skip_value}

```xo
fn skip_value(var d: Dec) -> () ! TextErr
```

skipValue: the value after a skipped field's name.

[Source: `std/prototext.xo:2633`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2633)

### skip_msg {#skip_msg}

```xo
fn skip_msg(var d: Dec) -> () ! TextErr
```

[Source: `std/prototext.xo:2652`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2652)

### enum_of {#enum_of}

```xo
fn enum_of(r: protojson.Registry, fd: protodesc.FieldDesc) -> protodesc.EnumDesc?
```

[Source: `std/prototext.xo:2673`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2673)

### zz32 {#zz32}

```xo
fn zz32(n: Int) -> Int
```

[Source: `std/prototext.xo:2675`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2675)

### zz64 {#zz64}

```xo
fn zz64(n: Int) -> Int
```

[Source: `std/prototext.xo:2677`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2677)

### w_fixed {#w_fixed}

```xo
fn w_fixed(var out: BytesBuilder, v: Int, n: Int)
```

[Source: `std/prototext.xo:2679`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2679)

### emit {#emit}

```xo
fn emit(var out: BytesBuilder, num: Int, k: Int, sv: Sv, tagged: Bool)
```

Writes `sv` for a field of kind `k`, with its tag when `tagged`.

[Source: `std/prototext.xo:2688`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2688)

### is_packed {#is_packed}

```xo
fn is_packed(info: protojson.MsgInfo, fd: protodesc.FieldDesc) -> Bool
```

[Source: `std/prototext.xo:2708`](https://github.com/xo-lang/xo/blob/main/std/prototext.xo#L2708)
