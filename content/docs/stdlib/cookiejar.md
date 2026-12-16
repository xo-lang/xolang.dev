---
title: "std/cookiejar"
linkTitle: "cookiejar"
description: "A cookie jar with net/http/cookiejar's rules (RFC 6265 section 5): the cookies a server sets for a URL are kept, and the ones to send with a request for a URL are chosen by domain, path and Secure, in Go's order."
toc: true
module: "std/cookiejar"
source: "https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo"
generated: "scripts/sync-content.py from `xo doc std/cookiejar`; edit the doc comments in the Xo repo, not this file"
---
21 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Entry`](#Entry)
- type [`JarState`](#JarState)
- type [`Jar`](#Jar)
  - method [`Jar.set_cookies`](#Jar.set_cookies)
  - method [`Jar.cookies`](#Jar.cookies)
  - method [`Jar.clear`](#Jar.clear)
- fn [`new`](#new)
- fn [`new_with`](#new_with)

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

[Source: `std/cookiejar.xo:125`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L125)

#### Jar.clear {#Jar.clear}

```xo
pub fn (j: Jar) clear()
```

Forgets every cookie.

[Source: `std/cookiejar.xo:219`](https://github.com/xo-lang/xo/blob/main/std/cookiejar.xo#L219)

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
