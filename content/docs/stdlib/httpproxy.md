---
title: "std/httpproxy"
linkTitle: "httpproxy"
description: "Which proxy an HTTP client request goes through, from HTTP_PROXY, HTTPS_PROXY and NO_PROXY: golang.org/x/net/http/httpproxy, the rules Go's http.ProxyFromEnvironment applies."
toc: true
module: "std/httpproxy"
source: "https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo"
generated: "scripts/sync-content.py from `xo doc std/httpproxy`; edit the doc comments in the Xo repo, not this file"
---
17 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Config`](#Config)
  - method [`Config.proxy_func`](#Config.proxy_func)
- type [`Matcher`](#Matcher)
- type [`Rules`](#Rules)
  - method [`Rules.proxy_for`](#Rules.proxy_for)
  - method [`Rules.use_proxy`](#Rules.use_proxy)
- fn [`from_env`](#from_env)
- fn [`proxy_from_env`](#proxy_from_env)
- fn [`parse_proxy`](#parse_proxy)
- fn [`rules_of`](#rules_of)
- fn [`canonical_addr`](#canonical_addr)

## Types

### Config {#Config}

```xo
pub struct Config {
  pub http_proxy: Str = ""
  pub https_proxy: Str = ""
  pub no_proxy: Str = ""
  pub cgi: Bool = false
}
```

The proxy settings (Go's httpproxy.Config).

[Source: `std/httpproxy.xo:35`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L35)

#### Config.proxy_func {#Config.proxy_func}

```xo
pub fn (c: Config) proxy_func() -> fn(http.Url) -> http.Url? ! Str
```

The proxy for each request URL, None to connect directly, an Err for
a request a setting refuses (Go's Config.ProxyFunc); for
`http.Client.with_proxy_func`. The settings are parsed once, here.

[Source: `std/httpproxy.xo:73`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L73)

### Matcher {#Matcher}

```xo
pub enum Matcher {
  All
  Cidr(p: netip.Prefix)
  Ip(ip: netip.Addr, port: Str)
  Domain(host: Str, port: Str, match_host: Bool)
}
```

One NO_PROXY entry (Go's matchers).

[Source: `std/httpproxy.xo:124`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L124)

### Rules {#Rules}

```xo
pub struct Rules {
  pub cfg: Config
  pub http: http.Url?
  pub https: http.Url?
  pub http_set: Bool = false
  pub https_set: Bool = false
  pub ips: List[Matcher]
  pub domains: List[Matcher]
}
```

The parsed settings (Go's config).

[Source: `std/httpproxy.xo:134`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L134)

#### Rules.proxy_for {#Rules.proxy_for}

```xo
pub fn (r: Rules) proxy_for(u: http.Url) -> http.Url? ! Str
```

The proxy for u (Go's proxyForURL): None to connect directly, an Err
when the setting for u's scheme is set but unusable and NO_PROXY does
not exclude u, or for an http request under CGI with HTTP_PROXY set
(decision 0685).

[Source: `std/httpproxy.xo:261`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L261)

#### Rules.use_proxy {#Rules.use_proxy}

```xo
pub fn (r: Rules) use_proxy(addr: Str) -> Bool
```

Whether a request to addr (`host:port`) goes through the proxy (Go's
useProxy).

[Source: `std/httpproxy.xo:340`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L340)

## Functions

### from_env {#from_env}

```xo
pub fn from_env(env: Env) -> Config uses env
```

The settings of the environment (Go's FromEnvironment): HTTP_PROXY,
HTTPS_PROXY and NO_PROXY, else their lower case names; cgi when
REQUEST_METHOD is set.

[Source: `std/httpproxy.xo:53`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L53)

### proxy_from_env {#proxy_from_env}

```xo
pub fn proxy_from_env(env: Env) -> (fn(http.Url) -> http.Url? ! Str) uses env
```

The proxy for requests of the environment's settings:
`from_env(env).proxy_func()`.

[Source: `std/httpproxy.xo:98`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L98)

### parse_proxy {#parse_proxy}

```xo
pub fn parse_proxy(s: Str) -> http.Url?
```

The proxy URL of a setting (Go's parseProxy): the URL, or with
`http://` before it when it has no scheme; None when empty, when it
does not parse, when its scheme is not http or https, or when it has
no host.

[Source: `std/httpproxy.xo:104`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L104)

### rules_of {#rules_of}

```xo
pub fn rules_of(c: Config) -> Rules
```

Go's config.init.

[Source: `std/httpproxy.xo:160`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L160)

### canonical_addr {#canonical_addr}

```xo
pub fn canonical_addr(u: http.Url) -> Str
```

Go's canonicalAddr: the host in ASCII and the port, the scheme's when
the URL has none.

[Source: `std/httpproxy.xo:245`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L245)
