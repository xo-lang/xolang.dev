---
title: "std/url"
linkTitle: "url"
description: "Go's net/url query and path escaping and url.Values."
toc: true
module: "std/url"
source: "https://github.com/xo-lang/xo/blob/main/std/url.xo"
generated: "scripts/sync-content.py from `xo doc std/url`; edit the doc comments in the Xo repo, not this file"
---
51 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`EscapeErr`](#EscapeErr)
  - method [`EscapeErr.display`](#EscapeErr.display)
- type [`Values`](#Values)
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
- fn [`query_escape`](#query_escape)
- fn [`query_unescape`](#query_unescape)
- fn [`path_escape`](#path_escape)
- fn [`path_unescape`](#path_unescape)
- fn [`values`](#values)
- fn [`parse_query`](#parse_query)
- fn [`parse`](#parse)
- fn [`parse_request_uri`](#parse_request_uri)
- fn [`join_path`](#join_path)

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
pub struct Values {}
```

Query keys with their values in order (url.Values): keys in the order
they first appeared, each with every value given for it. A value, not
a handle.

[Source: `std/url.xo:41`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L41)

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

### parse_query {#parse_query}

```xo
pub fn parse_query(s: Str) -> Values ! EscapeErr
```

`a=1&b=2&a=3` into Values; a `;` separator, a bad escape, or more than
10000 parameters is an error, as url.ParseQuery.

[Source: `std/url.xo:79`](https://github.com/xo-lang/xo/blob/main/std/url.xo#L79)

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
