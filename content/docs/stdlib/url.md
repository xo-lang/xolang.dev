---
title: "std/url"
linkTitle: "url"
description: "Go's net/url query and path escaping and url.Values."
toc: true
module: "std/url"
source: "https://github.com/xo-lang/xo/blob/main/std/url.xo"
generated: "scripts/sync-content.py from `xo doc std/url`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`SMALL`](#SMALL)
- const [`MAX_PARAMS`](#MAX_PARAMS)
- const [`UPPER_HEX`](#UPPER_HEX)
- const [`OWN_MIN`](#OWN_MIN)
- const [`M_PATH`](#M_PATH)
- const [`M_SEG`](#M_SEG)
- const [`M_HOST`](#M_HOST)
- const [`M_ZONE`](#M_ZONE)
- const [`M_USER`](#M_USER)
- const [`M_QUERY`](#M_QUERY)
- const [`M_FRAG`](#M_FRAG)
- const [`M_VALID`](#M_VALID)
- const [`MODES`](#MODES)
- type [`EscapeErr`](#EscapeErr)
  - method [`EscapeErr.display`](#EscapeErr.display)
- type [`Values`](#Values)
  - method [`Values.grown`](#Values.grown)
  - method [`Values.get`](#Values.get)
  - method [`Values.all`](#Values.all)
  - method [`Values.has`](#Values.has)
  - method [`Values.keys`](#Values.keys)
  - method [`Values.encode`](#Values.encode)
  - method [`Values.add`](#Values.add)
  - method [`Values.set`](#Values.set)
  - method [`Values.remove`](#Values.remove)
- type [`UrlErr`](#UrlErr)
  - method [`UrlErr.display`](#UrlErr.display)
- type [`Userinfo`](#Userinfo)
  - method [`Userinfo.display`](#Userinfo.display)
- type [`Url`](#Url)
  - method [`Url.is_abs`](#Url.is_abs)
  - method [`Url.display`](#Url.display)
  - method [`Url.redacted`](#Url.redacted)
  - method [`Url.escaped_path`](#Url.escaped_path)
  - method [`Url.escaped_fragment`](#Url.escaped_fragment)
  - method [`Url.parse_ref`](#Url.parse_ref)
  - method [`Url.resolve_reference`](#Url.resolve_reference)
  - method [`Url.query`](#Url.query)
  - method [`Url.request_uri`](#Url.request_uri)
  - method [`Url.hostname`](#Url.hostname)
  - method [`Url.port`](#Url.port)
  - method [`Url.join_path`](#Url.join_path)
  - method [`Url.set_path`](#Url.set_path)
  - method [`Url.set_fragment`](#Url.set_fragment)
  - method [`Url.joined`](#Url.joined)
- fn [`query_escape`](#query_escape)
- fn [`query_unescape`](#query_unescape)
- fn [`path_escape`](#path_escape)
- fn [`path_unescape`](#path_unescape)
- fn [`values`](#values)
- fn [`values_of`](#values_of)
- fn [`parse_query`](#parse_query)
- fn [`write_pairs`](#write_pairs)
- fn [`escape_error`](#escape_error)
- fn [`go_q`](#go_q)
- fn [`is_unreserved`](#is_unreserved)
- fn [`keeps`](#keeps)
- fn [`escape`](#escape)
- fn [`has_ctl`](#has_ctl)
- fn [`is_hex`](#is_hex)
- fn [`unhex`](#unhex)
- fn [`unescape`](#unescape)
- fn [`text_of`](#text_of)
- fn [`parse`](#parse)
- fn [`parse_request_uri`](#parse_request_uri)
- fn [`join_path`](#join_path)
- fn [`has`](#has)
- fn [`keeps_in`](#keeps_in)
- fn [`escape_in`](#escape_in)
- fn [`first_escape`](#first_escape)
- fn [`escape_from`](#escape_from)
- fn [`escape_bytes`](#escape_bytes)
- fn [`escape_at`](#escape_at)
- fn [`unescape_in`](#unescape_in)
- fn [`unescape_bytes`](#unescape_bytes)
- fn [`decodes_to`](#decodes_to)
- fn [`valid_encoded`](#valid_encoded)
- fn [`valid_port`](#valid_port)
- fn [`parse_in`](#parse_in)
- fn [`parse_authority`](#parse_authority)
- fn [`parse_host`](#parse_host)
- fn [`bracket_addr_err`](#bracket_addr_err)
- fn [`valid_userinfo`](#valid_userinfo)
- fn [`resolve_path`](#resolve_path)
- fn [`elem_kind`](#elem_kind)
- fn [`split_host_port`](#split_host_port)
- fn [`go_join`](#go_join)
- fn [`clean_path`](#clean_path)

## Constants

### SMALL {#SMALL}

```xo
const SMALL = 16
```

Keys a Values keeps in its lists before it moves them into its Map
(bench/perf/url encode: a Map for a few keys was 1.083 of the lists).

[Source: `std/url.xo:58`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L58)

### MAX_PARAMS {#MAX_PARAMS}

```xo
const MAX_PARAMS: Int = 10000
```

url.go defaultMaxParams: ParseQuery's limit on parameters.

[Source: `std/url.xo:259`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L259)

### UPPER_HEX {#UPPER_HEX}

```xo
const UPPER_HEX: Str = "0123456789ABCDEF"
```

[Source: `std/url.xo:261`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L261)

### OWN_MIN {#OWN_MIN}

```xo
const OWN_MIN = 4096
```

A query longer than this has its keys and values copied (Str.clone): a
token kept from a large query does not keep all of it alive. A shorter
query keeps its slices (a copy per token is +14% on a 30 byte query). The
rule depends on the query being a small object of its own: the server's
raw query is a slice of the request target, itself a copy of the head's
bytes (http1 parse_head, url_text_at), never of the read buffer.

[Source: `std/url.xo:394`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L394)

### M_PATH {#M_PATH}

```xo
const M_PATH = 1
```

Escape modes: Go's encoding values (encoding_table.go).

[Source: `std/url.xo:696`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L696)

### M_SEG {#M_SEG}

```xo
const M_SEG = 2
```

[Source: `std/url.xo:697`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L697)

### M_HOST {#M_HOST}

```xo
const M_HOST = 4
```

[Source: `std/url.xo:698`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L698)

### M_ZONE {#M_ZONE}

```xo
const M_ZONE = 8
```

[Source: `std/url.xo:699`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L699)

### M_USER {#M_USER}

```xo
const M_USER = 16
```

[Source: `std/url.xo:700`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L700)

### M_QUERY {#M_QUERY}

```xo
const M_QUERY = 32
```

[Source: `std/url.xo:701`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L701)

### M_FRAG {#M_FRAG}

```xo
const M_FRAG = 64
```

[Source: `std/url.xo:702`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L702)

### M_VALID {#M_VALID}

```xo
const M_VALID = 128
```

MODES's bit for the reserved bytes validEncoded lets stand as they are
(`! $ & ' ( ) * + , ; = : @ [ ] %`), whatever the mode

[Source: `std/url.xo:705`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L705)

### MODES {#MODES}

```xo
const MODES: Bytes = b"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xcc\x0c\x00\xdf\x80\xdf\x8c\xcc\xcc\xcc\xdf\xdd\x7f\x7f\x41\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\xcf\xdd\x0c\xdf\x0c\x40\xc3\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x8c\x00\x8c\x00\x7f\x00\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x7f\x00\x00\x00\x7f\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00"
```

Per byte, the escape modes that keep it as it is (Go's
encoding_table.go table, without its hexChar bit; checked against it
when this was written), and M_VALID on the reserved bytes
valid_encoded lets stand (every entry from 0x80 is 0).

[Source: `std/url.xo:718`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L718)

## Types

### EscapeErr {#EscapeErr}

```xo
pub struct EscapeErr {
  pub msg: Str
}
```

A malformed escape or query; displays as Go's text, for example
`invalid URL escape "%zz"`.

[Source: `std/url.xo:18`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L18)

#### EscapeErr.display {#EscapeErr.display}

```xo
pub fn (e: EscapeErr) display() -> Str
```

[Source: `std/url.xo:22`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L22)

### Values {#Values}

```xo
pub struct Values {
  ks: List[Str]
  vs: List[List[Str]]
  m: Map[Str, List[Str]]
}
```

Query keys with their values in order (url.Values): keys in the order
they first appeared, each with every value given for it. A value, not
a handle.

[Source: `std/url.xo:41`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L41)

#### Values.grown {#Values.grown}

```xo
fn (var v: Values) grown()
```

Moves the lists into the Map once they pass SMALL keys.

[Source: `std/url.xo:67`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L67)

#### Values.get {#Values.get}

```xo
pub fn (v: Values) get(key: Str) -> Str?
```

The first value of key.

[Source: `std/url.xo:141`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L141)

#### Values.all {#Values.all}

```xo
pub fn (v: Values) all(key: Str) -> List[Str]
```

Every value of key, [] when missing.

[Source: `std/url.xo:150`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L150)

#### Values.has {#Values.has}

```xo
pub fn (v: Values) has(key: Str) -> Bool
```

[Source: `std/url.xo:160`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L160)

#### Values.keys {#Values.keys}

```xo
pub fn (v: Values) keys() -> List[Str]
```

The keys in the order they first appeared.

[Source: `std/url.xo:165`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L165)

#### Values.encode {#Values.encode}

```xo
pub fn (v: Values) encode() -> Str
```

`a=1&b=2`, sorted by key, each value escaped with query_escape
(Values.Encode).

[Source: `std/url.xo:169`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L169)

#### Values.add {#Values.add}

```xo
pub fn (var v: Values) add(key: Str, value: Str)
```

Adds a value after the key's others.

[Source: `std/url.xo:211`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L211)

#### Values.set {#Values.set}

```xo
pub fn (var v: Values) set(key: Str, value: Str)
```

Replaces every value of key with value.

[Source: `std/url.xo:229`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L229)

#### Values.remove {#Values.remove}

```xo
pub fn (var v: Values) remove(key: Str)
```

Removes key and its values.

[Source: `std/url.xo:245`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L245)

### UrlErr {#UrlErr}

```xo
pub struct UrlErr {
  pub op: Str
  pub url: Str
  pub msg: Str
}
```

A URL that did not parse: displays as Go's *url.Error,
`parse "URL": reason`; op is empty for join_path's path errors, which
Go returns bare.

[Source: `std/url.xo:407`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L407)

#### UrlErr.display {#UrlErr.display}

```xo
pub fn (e: UrlErr) display() -> Str
```

[Source: `std/url.xo:413`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L413)

### Userinfo {#Userinfo}

```xo
pub struct Userinfo {
  pub username: Str
  pub password: Str? = None
}
```

A user name and an optional password (url.Userinfo; None is Go's
password not set, Some("") an empty one).

[Source: `std/url.xo:419`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L419)

#### Userinfo.display {#Userinfo.display}

```xo
pub fn (u: Userinfo) display() -> Str
```

`user` or `user:password`, each escaped (Userinfo.String).

[Source: `std/url.xo:425`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L425)

### Url {#Url}

```xo
pub struct Url {
  pub scheme: Str = ""
  pub opaque: Str = ""
  pub user: Userinfo? = None
  pub host: Str = ""
  pub path: Str = ""
  pub raw_path: Str = ""
  pub omit_host: Bool = false
  pub force_query: Bool = false
  pub raw_query: Str = ""
  pub fragment: Str = ""
  pub raw_fragment: Str = ""
}
```

A parsed URL, `[scheme:][//[userinfo@]host][/]path[?query][#fragment]`
or `scheme:opaque[?query][#fragment]` (url.URL). path and fragment are
decoded; raw_path and raw_fragment keep their text as written when
escaping the decoded form gives something else (escaped_path and
escaped_fragment read them). host is `host` or `host:port`, an IPv6
address in brackets.

[Source: `std/url.xo:439`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L439)

#### Url.is_abs {#Url.is_abs}

```xo
pub fn (u: Url) is_abs() -> Bool
```

Whether the URL has a scheme (URL.IsAbs).

[Source: `std/url.xo:498`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L498)

#### Url.display {#Url.display}

```xo
pub fn (u: Url) display() -> Str
```

The URL's text (URL.String).

[Source: `std/url.xo:501`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L501)

#### Url.redacted {#Url.redacted}

```xo
pub fn (u: Url) redacted() -> Str
```

display with a set password as `xxxxx` (URL.Redacted).

[Source: `std/url.xo:555`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L555)

#### Url.escaped_path {#Url.escaped_path}

```xo
pub fn (u: Url) escaped_path() -> Str
```

The path, escaped: raw_path when it is a valid encoding of path, else
path escaped (URL.EscapedPath).

[Source: `std/url.xo:567`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L567)

#### Url.escaped_fragment {#Url.escaped_fragment}

```xo
pub fn (u: Url) escaped_fragment() -> Str
```

The fragment, escaped, as escaped_path (URL.EscapedFragment).

[Source: `std/url.xo:590`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L590)

#### Url.parse_ref {#Url.parse_ref}

```xo
pub fn (u: Url) parse_ref(r: Str) -> Url ! UrlErr
```

ref parsed and resolved against u (URL.Parse).

[Source: `std/url.xo:610`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L610)

#### Url.resolve_reference {#Url.resolve_reference}

```xo
pub fn (u: Url) resolve_reference(r: Url) -> Url
```

r resolved against u as a base, RFC 3986 section 5.2 (dot segments
removed; URL.ResolveReference).

[Source: `std/url.xo:614`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L614)

#### Url.query {#Url.query}

```xo
pub fn (u: Url) query() -> Values
```

raw_query decoded; a pair that does not decode is left out, as
URL.Query drops ParseQuery's error.

[Source: `std/url.xo:641`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L641)

#### Url.request_uri {#Url.request_uri}

```xo
pub fn (u: Url) request_uri() -> Str
```

The path and query an HTTP request line carries (URL.RequestURI).

[Source: `std/url.xo:667`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L667)

#### Url.hostname {#Url.hostname}

```xo
pub fn (u: Url) hostname() -> Str
```

host without its port, an IPv6 address without brackets
(URL.Hostname).

[Source: `std/url.xo:685`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L685)

#### Url.port {#Url.port}

```xo
pub fn (u: Url) port() -> Str
```

The port after host's last colon, "" when none (URL.Port).

[Source: `std/url.xo:688`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L688)

#### Url.join_path {#Url.join_path}

```xo
pub fn (u: Url) join_path(elems: List[Str]) -> Url
```

u with the elements joined onto its path and the result cleaned, a
trailing `/` kept from the last (URL.JoinPath; a path that does not
decode leaves the path as it was).

[Source: `std/url.xo:693`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L693)

#### Url.set_path {#Url.set_path}

```xo
fn (var u: Url) set_path(p: Str) -> EscapeErr?
```

The path set from its text as written: decoded, with raw_path kept
when escaping gives something else (setPath); the error leaves the
URL as it was.

[Source: `std/url.xo:887`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L887)

#### Url.set_fragment {#Url.set_fragment}

```xo
fn (var u: Url) set_fragment(f: Str) -> EscapeErr?
```

The fragment set as set_path sets the path (setFragment).

[Source: `std/url.xo:918`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L918)

#### Url.joined {#Url.joined}

```xo
fn (u: Url) joined(elems: List[Str]) -> (Url, EscapeErr?)
```

joinPath: u with the elements joined and the error setPath gave.

[Source: `std/url.xo:1290`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1290)

## Functions

### query_escape {#query_escape}

```xo
pub fn query_escape(s: Str) -> Str
```

s escaped for a query key or value: space as `+`, every byte but
letters, digits, `-`, `.`, `_`, and `~` as `%XX` (url.QueryEscape).

[Source: `std/url.xo:26`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L26)

### query_unescape {#query_unescape}

```xo
pub fn query_unescape(s: Str) -> Str ! EscapeErr
```

The inverse of query_escape: `+` is a space, `%XX` a byte.

[Source: `std/url.xo:29`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L29)

### path_escape {#path_escape}

```xo
pub fn path_escape(s: Str) -> Str
```

s escaped for one path segment: space as `%20`, `/` escaped
(url.PathEscape).

[Source: `std/url.xo:33`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L33)

### path_unescape {#path_unescape}

```xo
pub fn path_unescape(s: Str) -> Str ! EscapeErr
```

The inverse of path_escape: `%XX` a byte, `+` stays `+`.

[Source: `std/url.xo:36`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L36)

### values {#values}

```xo
pub fn values() -> Values
```

[Source: `std/url.xo:54`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L54)

### values_of {#values_of}

```xo
fn values_of(m: Map[Str, List[Str]]) -> Values
```

The Values of these keys and values (first-appearance order), in the
form their number calls for.

[Source: `std/url.xo:62`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L62)

### parse_query {#parse_query}

```xo
pub fn parse_query(s: Str) -> Values ! EscapeErr
```

`a=1&b=2&a=3` into Values; a `;` separator, a bad escape, or more than
10000 parameters is an error, as url.ParseQuery.

[Source: `std/url.xo:79`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L79)

### write_pairs {#write_pairs}

```xo
fn write_pairs(var out: StrBuilder, k: Str, xs: List[Str])
```

`k=x` for each of xs, escaped, `&` between pairs.

[Source: `std/url.xo:198`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L198)

### escape_error {#escape_error}

```xo
fn escape_error(b: Bytes) -> EscapeErr
```

Go's EscapeError: strconv.Quote of the escape's three bytes, which may
cut a rune (`"%#\xc3"`).

[Source: `std/url.xo:265`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L265)

### go_q {#go_q}

```xo
fn go_q(b: Bytes) -> Str
```

strconv.Quote of bytes: \xNN for each byte of an invalid sequence.

[Source: `std/url.xo:268`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L268)

### is_unreserved {#is_unreserved}

```xo
fn is_unreserved(c: UInt8) -> Bool
```

[Source: `std/url.xo:291`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L291)

### keeps {#keeps}

```xo
fn keeps(c: UInt8, path: Bool) -> Bool
```

encoding_table.go: the bytes a mode leaves as they are. A query
component keeps the unreserved bytes; a path segment also keeps
`$ & + : = @` (RFC 3986 section 3.3 less `/`, `;`, `,`).

[Source: `std/url.xo:298`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L298)

### escape {#escape}

```xo
fn escape(s: Str, path: Bool) -> Str
```

s with every byte outside the query (path false) or path segment
(path true) set escaped as `%XX`, and in a query a space as `+` (Go's
escape with encodeQueryComponent or encodePathSegment). Native only:
std/native/url_native.xo writes the output through its address,
measured faster than BytesBuilder (decision 0597: 1.041 to 1.075 of
it on bench/perf/url escape); std/rt/url.go's Url_escape on the Go
backend.

[Source: `std/url.xo:312`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L312)

### has_ctl {#has_ctl}

```xo
fn has_ctl(s: Str) -> Bool
```

Whether s holds a control byte (below 0x20, or 0x7F), Go's
stringContainsCTLByte: eight bytes a step on the native backends
(std/native/url_native.xo, scan.ctl_at; a byte loop here was 10% of
bench/perf/urltype parse), std/rt/url.go's Url_has_ctl on the Go
backend.

[Source: `std/url.xo:319`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L319)

### is_hex {#is_hex}

```xo
fn is_hex(c: UInt8) -> Bool
```

[Source: `std/url.xo:321`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L321)

### unhex {#unhex}

```xo
fn unhex(c: UInt8) -> Int
```

[Source: `std/url.xo:323`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L323)

### unescape {#unescape}

```xo
fn unescape(s: Str, query: Bool) -> Str ! EscapeErr
```

[Source: `std/url.xo:328`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L328)

### text_of {#text_of}

```xo
fn text_of(b: Bytes) -> Str
```

The bytes as Str, each byte of an invalid UTF-8 sequence as its `%XX`
escape (decision 0259's rule for URL parts).

[Source: `std/url.xo:367`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L367)

### parse {#parse}

```xo
pub fn parse(raw: Str) -> Url ! UrlErr
```

raw as a URL, absolute or relative, a fragment after the first `#`
(url.Parse).

[Source: `std/url.xo:459`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L459)

### parse_request_uri {#parse_request_uri}

```xo
pub fn parse_request_uri(raw: Str) -> Url ! UrlErr
```

raw as an HTTP request target: absolute, or an absolute path, with no
fragment (`#` is part of the path or query) (url.ParseRequestURI).

[Source: `std/url.xo:479`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L479)

### join_path {#join_path}

```xo
pub fn join_path(base: Str, elems: List[Str]) -> Str ! UrlErr
```

base parsed, the elements joined onto its path and cleaned, as text
(url.JoinPath).

[Source: `std/url.xo:488`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L488)

### has {#has}

```xo
fn has[T](o: T?) -> Bool
```

[Source: `std/url.xo:707`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L707)

### keeps_in {#keeps_in}

```xo
fn keeps_in(c: Int, mode: Int) -> Bool
```

Whether mode leaves c as it is (Go's table[c]&mode != 0).

[Source: `std/url.xo:721`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L721)

### escape_in {#escape_in}

```xo
fn escape_in(s: Str, mode: Int) -> Str
```

s with every byte mode does not keep as `%XX` (escape for the modes
but the query component).

[Source: `std/url.xo:725`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L725)

### first_escape {#first_escape}

```xo
fn first_escape(b: Bytes, mode: Int, modes: Bytes) -> Int
```

The index of the first byte of b that mode escapes, or -1, by modes
(MODES), and s escaped from first (its first such byte) by them: on
the native backends std/native/url_native.xo's, which load the table
with no bounds test and write the output through its address (the
scan a byte at a time here, and the output appended to a Str, were
16% of bench/perf/urltype string, 2026-11-14); std/rt/url.go's
Url_first_escape and Url_escape_from on the Go backend.

[Source: `std/url.xo:740`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L740)

### escape_from {#escape_from}

```xo
fn escape_from(s: Str, first: Int, mode: Int, modes: Bytes) -> Str
```

[Source: `std/url.xo:742`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L742)

### escape_bytes {#escape_bytes}

```xo
fn escape_bytes(b: Bytes, mode: Int) -> Str
```

The bytes with every one mode does not keep as `%XX`, as text (Go's
escape of a string holding them, which may not be UTF-8).

[Source: `std/url.xo:746`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L746)

### escape_at {#escape_at}

```xo
fn escape_at(b: Bytes, mode: Int) -> Int
```

The index of the first byte of b that mode escapes, or -1.

[Source: `std/url.xo:763`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L763)

### unescape_in {#unescape_in}

```xo
fn unescape_in(s: Str, mode: Int) -> Str ! EscapeErr
```

unescape for the modes but the query component: a host's escapes may
only stand for bytes from 0x80 (or `%25`), a zone's for bytes a host
keeps, a space, or `%25`, and a host or zone byte below 0x80 that the
mode does not keep is an error.

[Source: `std/url.xo:769`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L769)

### unescape_bytes {#unescape_bytes}

```xo
fn unescape_bytes(s: Str, mode: Int) -> Bytes ! EscapeErr
```

unescape_in's bytes as decoded, before section 0's rule for bytes
that are not UTF-8.

[Source: `std/url.xo:784`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L784)

### decodes_to {#decodes_to}

```xo
fn decodes_to(raw: Str, want: Str) -> Int
```

Whether raw decodes to want: 1 yes, 0 no, 2 unknown (an escape gives
a byte from 0x80, whose decoded form depends on the UTF-8 around it,
or an escape is malformed), so the caller decodes. No Str is made.

[Source: `std/url.xo:835`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L835)

### valid_encoded {#valid_encoded}

```xo
fn valid_encoded(s: Str, mode: Int) -> Bool
```

Whether s, as written, needs no escaping in mode beyond the reserved
bytes it may hold as they are (url.go validEncoded).

[Source: `std/url.xo:865`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L865)

### valid_port {#valid_port}

```xo
fn valid_port(p: Str) -> Bool
```

"" or `:` and digits (validOptionalPort).

[Source: `std/url.xo:868`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L868)

### parse_in {#parse_in}

```xo
fn parse_in(raw: Str, via_request: Bool) -> Url ! EscapeErr
```

url.go parse: rawURL without its fragment; via_request is
ParseRequestURI's form.

[Source: `std/url.xo:948`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L948)

### parse_authority {#parse_authority}

```xo
fn parse_authority(scheme: Str, authority: Str) -> (Userinfo?, Str) ! EscapeErr
```

`[userinfo@]host` (parseAuthority): the host after the last `@`.

[Source: `std/url.xo:1027`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1027)

### parse_host {#parse_host}

```xo
fn parse_host(scheme: Str, host: Str) -> Str ! EscapeErr
```

The host, decoded, an IPv6 literal checked (parseHost).

[Source: `std/url.xo:1048`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1048)

### bracket_addr_err {#bracket_addr_err}

```xo
fn bracket_addr_err(hb: Bytes, zb: Bytes) -> Str
```

Go's ParseAddr error for an address of hb's bytes (some from 0x80,
not UTF-8) and the zone zb: netip parses a stand in with each such
byte as `g` (no address character, so the same error at the same
offset, as Go's parser treats every byte that is not a digit, `.`,
`:` or `%` alike), and the input and the rest it names are quoted
from the bytes, as Go quotes them.

[Source: `std/url.xo:1107`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1107)

### valid_userinfo {#valid_userinfo}

```xo
fn valid_userinfo(s: Str) -> Bool
```

Letters, digits, and `-._:~!$&'()*+,;=%@` (validUserinfo).

[Source: `std/url.xo:1142`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1142)

### resolve_path {#resolve_path}

```xo
fn resolve_path(base: Str, r: Str) -> Str
```

base and ref merged and their dot segments removed (resolvePath).
Go's buffer is `/` and the elements, each written with a `/` before
it but one written right after that first `/`, and `..` cuts back to
the last `/` after the first: that is the last element. So the
elements are kept in a list, `..` pops one, and the text is written
once at the end. Only the first element can lack its `/` (it is the
only one written while the buffer is `/` alone). The merged path
(base up to its last `/`, then ref) is walked as its two parts, whose
elements are those of base before that `/` and then ref's.

[Source: `std/url.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1168)

### elem_kind {#elem_kind}

```xo
fn elem_kind(b: Bytes, at: Int, len: Int) -> Int
```

The kind of the len bytes of b at at as a path element: 1 `.`, 2
`..`, 0 a name (the empty one too).

[Source: `std/url.xo:1262`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1262)

### split_host_port {#split_host_port}

```xo
fn split_host_port(hp: Str) -> (Str, Str)
```

host and port of `host:port`; a port that is not digits stays in the
host, brackets come off an IPv6 host (splitHostPort).

[Source: `std/url.xo:1274`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1274)

### go_join {#go_join}

```xo
fn go_join(elems: List[Str]) -> Str
```

path.Join of the elements: the non-empty ones joined with `/` and
cleaned, "" when all are empty.

[Source: `std/url.xo:1313`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1313)

### clean_path {#clean_path}

```xo
fn clean_path(p: Str) -> Str
```

Go's path.Clean: repeated slashes and `.` elements dropped, each `..`
with the element before it, a `..` at the start of a rooted path
dropped, "." for nothing. (std/path's clean is not callable from here:
the Go backend builds std/url into its runtime, where std/path is a
program package.)

[Source: `std/url.xo:1331`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L1331)
