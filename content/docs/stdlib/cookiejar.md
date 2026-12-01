---
title: "std/cookiejar"
linkTitle: "cookiejar"
description: "A cookie jar with net/http/cookiejar's rules (RFC 6265 section 5): the cookies a server sets for a URL are kept, and the ones to send with a request for a URL are chosen by domain, path and Secure, in Go's order."
toc: true
module: "std/cookiejar"
source: "https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo"
generated: "scripts/sync-content.py from `xo doc std/cookiejar`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Entry`](#Entry)
- type [`JarState`](#JarState)
- type [`Jar`](#Jar)
  - method [`Jar.set_cookies`](#Jar.set_cookies)
  - method [`Jar.cookies`](#Jar.cookies)
  - method [`Jar.clear`](#Jar.clear)
- fn [`new`](#new)
- fn [`new_with`](#new_with)
- fn [`has_dot_suffix`](#has_dot_suffix)
- fn [`is_ascii`](#is_ascii)
- fn [`ipv4_chars`](#ipv4_chars)
- fn [`is_ip`](#is_ip)
- fn [`canonical_host`](#canonical_host)
- fn [`to_ascii`](#to_ascii)
- fn [`puny_encode`](#puny_encode)
- fn [`puny_digit`](#puny_digit)
- fn [`puny_adapt`](#puny_adapt)
- fn [`jar_key`](#jar_key)
- fn [`default_path`](#default_path)
- fn [`entry_id`](#entry_id)
- fn [`domain_match`](#domain_match)
- fn [`path_match`](#path_match)
- fn [`is_localhost`](#is_localhost)
- fn [`secure_match`](#secure_match)
- fn [`should_send`](#should_send)
- fn [`url_host`](#url_host)
- fn [`sends_before`](#sends_before)
- fn [`domain_and_type`](#domain_and_type)
- fn [`new_entry`](#new_entry)

## Types

### Entry {#Entry}

```xo
pub struct Entry {
  pub name: Str
  pub value: Str
  pub quoted: Bool
  pub domain: Str
  pub path: Str
  pub secure: Bool
  pub persistent: Bool
  pub host_only: Bool
  pub expires: Time
  pub creation: Time
  pub last_access: Time
  pub seq: Int
}
```

One stored cookie (net/http/cookiejar's entry). Internal: use the jar.

[Source: `std/cookiejar.xo:22`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L22)

### JarState {#JarState}

```xo
pub struct JarState {
  pub entries: Map[Str, Map[Str, Entry]]
  pub next_seq: Int
}
```

A jar's state. Internal: use the methods.

[Source: `std/cookiejar.xo:39`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L39)

### Jar {#Jar}

```xo
pub struct Jar {
  pub st: Mutex[JarState]
  pub psl: Bool = false
}
```

A cookie jar. A handle: copies share the cookies, and tasks may use it
at once.

[Source: `std/cookiejar.xo:47`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L47)

#### Jar.set_cookies {#Jar.set_cookies}

```xo
pub fn (j: Jar) set_cookies(url: http.Url, cookies: List[http.Cookie], now: Time)
```

Stores the cookies a server set for url (Jar.SetCookies): none for a
scheme other than http and https, one that has a bad Domain attribute
(not the host or a parent of it, or an IP host with a Domain) is
ignored, a Max-Age below 0 or an Expires not after now deletes. A host
that is not ASCII is keyed by its punycode (`www.bücher.test` is
`www.xn--bcher-kva.test`), as Go's is.

[Source: `std/cookiejar.xo:77`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L77)

#### Jar.cookies {#Jar.cookies}

```xo
pub fn (j: Jar) cookies(url: http.Url, now: Time) -> List[http.Cookie]
```

The cookies to send with a request for url (Jar.Cookies): name, value
and quoted only, the longest path first, then the earliest created.
Expired cookies are dropped.

[Source: `std/cookiejar.xo:127`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L127)

#### Jar.clear {#Jar.clear}

```xo
pub fn (j: Jar) clear()
```

Forgets every cookie.

[Source: `std/cookiejar.xo:224`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L224)

## Functions

### new {#new}

```xo
pub fn new() -> Jar
```

An empty jar (cookiejar.New(nil)): no public suffix list, so a site
may set a cookie for a public suffix it is under (`co.uk` from
`example.co.uk`), which every other site under it then receives. A jar
shared across sites should be `new_with()`.

[Source: `std/cookiejar.xo:57`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L57)

### new_with {#new_with}

```xo
pub fn new_with(psl: Bool = true) -> Jar
```

An empty jar that consults the public suffix list when psl is true
(cookiejar.New with Options.PublicSuffixList = publicsuffix.List;
decision 0617 B): a Domain attribute that is a public suffix makes a
host cookie when it is the host itself and is refused otherwise (RFC
6265 section 5.3 step 5), and cookies are kept per registrable domain
(`example.co.uk`, not `co.uk`).

[Source: `std/cookiejar.xo:67`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L67)

### has_dot_suffix {#has_dot_suffix}

```xo
fn has_dot_suffix(s: Str, suffix: Str) -> Bool
```

hasDotSuffix: s ends in ".suffix".

[Source: `std/cookiejar.xo:231`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L231)

### is_ascii {#is_ascii}

```xo
fn is_ascii(s: Str) -> Bool
```

[Source: `std/cookiejar.xo:235`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L235)

### ipv4_chars {#ipv4_chars}

```xo
fn ipv4_chars(s: Str) -> Bool
```

Whether s has only digits and dots, as an IPv4 address does: a host
name fails here without a parse and its error (Go's ParseIP fails
without one).

[Source: `std/cookiejar.xo:247`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L247)

### is_ip {#is_ip}

```xo
fn is_ip(host: Str) -> Bool
```

isIP: a host with a colon or a percent is an IPv6 address, else an
address that parses.

[Source: `std/cookiejar.xo:258`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L258)

### canonical_host {#canonical_host}

```xo
fn canonical_host(host0: Str, has_port: Bool) -> Str?
```

canonicalHost: the host without a trailing dot, lower case; None for a
host that is not ASCII. Go strips the brackets of an IPv6 host only with
a port (SplitHostPort), so does this when the Url has one.

[Source: `std/cookiejar.xo:274`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L274)

### to_ascii {#to_ascii}

```xo
fn to_ascii(s: Str) -> Str?
```

toASCII (Go's cookiejar punycode.go): each label that is not ASCII
punycode encoded with the "xn--" prefix, as written (no IDNA mapping);
None for a label too long to encode.

[Source: `std/cookiejar.xo:287`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L287)

### puny_encode {#puny_encode}

```xo
fn puny_encode(prefix: Str, s: Str) -> Str?
```

Go's cookiejar encode (RFC 3492 punycode): prefix, the label's ASCII
runes, a "-" when there are any, then the deltas of the others; None
where Go's int32 delta overflows.

[Source: `std/cookiejar.xo:305`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L305)

### puny_digit {#puny_digit}

```xo
fn puny_digit(d: Int) -> UInt8
```

[Source: `std/cookiejar.xo:377`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L377)

### puny_adapt {#puny_adapt}

```xo
fn puny_adapt(delta0: Int, num_points: Int, first: Bool) -> Int
```

[Source: `std/cookiejar.xo:381`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L381)

### jar_key {#jar_key}

```xo
fn jar_key(host: Str, psl: Bool) -> Str
```

jarKey: the registrable domain with the public suffix list (psl),
else the last two labels; the host when there is none.

[Source: `std/cookiejar.xo:394`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L394)

### default_path {#default_path}

```xo
fn default_path(path: Str) -> Str
```

[Source: `std/cookiejar.xo:419`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L419)

### entry_id {#entry_id}

```xo
fn entry_id(domain: Str, path: Str, name: Str) -> Str
```

[Source: `std/cookiejar.xo:430`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L430)

### domain_match {#domain_match}

```xo
fn domain_match(e: Entry, host: Str) -> Bool
```

[Source: `std/cookiejar.xo:432`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L432)

### path_match {#path_match}

```xo
fn path_match(e: Entry, request_path: Str) -> Bool
```

[Source: `std/cookiejar.xo:439`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L439)

### is_localhost {#is_localhost}

```xo
fn is_localhost(host0: Str) -> Bool
```

isLocalhost: the last label of host is "localhost" (any case).

[Source: `std/cookiejar.xo:455`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L455)

### secure_match {#secure_match}

```xo
fn secure_match(e: Entry, https: Bool) -> Bool
```

secureMatch: a Secure cookie goes to https, and to localhost and loopback
addresses over any scheme (as browsers do).

[Source: `std/cookiejar.xo:466`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L466)

### should_send {#should_send}

```xo
fn should_send(e: Entry, https: Bool, host: Str, path: Str) -> Bool
```

[Source: `std/cookiejar.xo:479`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L479)

### url_host {#url_host}

```xo
fn url_host(u: http.Url) -> Str?
```

The URL's host, port dropped (the Url holds it apart), if the scheme is
http or https. Go's URL.Host keeps an IPv6 host's brackets, and
canonicalHost strips them only with a port, so "[::1]" is a host name
and "[::1]:8080" the IP ::1; parse_url strips them always, so they are
put back for an IPv6 host without a port (task #871 b89).

[Source: `std/cookiejar.xo:488`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L488)

### sends_before {#sends_before}

```xo
fn sends_before(a: Entry, b: Entry) -> Bool
```

Whether a goes before b: the greater path first, then the earlier
creation, then the lower sequence number.

[Source: `std/cookiejar.xo:498`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L498)

### domain_and_type {#domain_and_type}

```xo
fn domain_and_type(host: Str, domain0: Str, psl: Bool) -> (Str, Bool)?
```

domainAndType: the cookie's domain and whether it is host only, or None
when the Domain attribute is not allowed.

[Source: `std/cookiejar.xo:510`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L510)

### new_entry {#new_entry}

```xo
fn new_entry(c: http.Cookie, now: Time, def_path: Str, host: Str, psl: Bool) -> (Entry, Bool)?
```

newEntry: the entry of a cookie, or (when remove is true) a request to
delete it; None for an illegal Domain.

[Source: `std/cookiejar.xo:553`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L553)
