---
title: "std/httpproxy"
linkTitle: "httpproxy"
description: "Which proxy an HTTP client request goes through, from HTTP_PROXY, HTTPS_PROXY and NO_PROXY: golang.org/x/net/http/httpproxy, the rules Go's http.ProxyFromEnvironment applies."
toc: true
module: "std/httpproxy"
source: "https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo"
generated: "scripts/sync-content.py from `xo doc std/httpproxy`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CGI_REFUSAL`](#CGI_REFUSAL)
- const [`PORTS`](#PORTS)
- type [`Config`](#Config)
  - method [`Config.proxy_func`](#Config.proxy_func)
- type [`Matcher`](#Matcher)
- type [`Rules`](#Rules)
  - method [`Rules.proxy_for`](#Rules.proxy_for)
  - method [`Rules.use_proxy_url`](#Rules.use_proxy_url)
  - method [`Rules.use_proxy`](#Rules.use_proxy)
  - method [`Rules.use_host_port`](#Rules.use_host_port)
- fn [`from_env`](#from_env)
- fn [`env_any`](#env_any)
- fn [`proxy_from_env`](#proxy_from_env)
- fn [`parse_proxy`](#parse_proxy)
- fn [`unusable`](#unusable)
- fn [`cidr_bits`](#cidr_bits)
- fn [`rules_of`](#rules_of)
- fn [`parse_ip`](#parse_ip)
- fn [`ascii_name`](#ascii_name)
- fn [`canonical_addr`](#canonical_addr)
- fn [`may_be_ip`](#may_be_ip)
- fn [`port_is`](#port_is)
- fn [`matches`](#matches)

## Constants

### CGI_REFUSAL {#CGI_REFUSAL}

```xo
const CGI_REFUSAL: Str = "refusing to use HTTP_PROXY value in CGI environment; see golang.org/s/cgihttpproxy"
```

Go's error for an http request under CGI with HTTP_PROXY set.

[Source: `std/httpproxy.xo:103`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L103)

### PORTS {#PORTS}

```xo
const PORTS: Map[Str, Str] = {"http": "80", "https": "443", "socks5": "1080"}
```

[Source: `std/httpproxy.xo:223`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L223)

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

[Source: `std/httpproxy.xo:106`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L106)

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

[Source: `std/httpproxy.xo:116`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L116)

#### Rules.proxy_for {#Rules.proxy_for}

```xo
pub fn (r: Rules) proxy_for(u: http.Url) -> http.Url? ! Str
```

The proxy for u (Go's proxyForURL): None to connect directly, an Err
when the setting for u's scheme is set but unusable and NO_PROXY does
not exclude u, or for an http request under CGI with HTTP_PROXY set
(decision 0685).

[Source: `std/httpproxy.xo:243`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L243)

#### Rules.use_proxy_url {#Rules.use_proxy_url}

```xo
fn (r: Rules) use_proxy_url(u: http.Url) -> Bool
```

use_proxy(canonical_addr(u)) without building the address and
splitting it again: for an ASCII host with no `[` or `]` that split
gives back the host and port joined (bench/perf/httpproxy_rules
route). The rest take the full path.

[Source: `std/httpproxy.xo:268`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L268)

#### Rules.use_proxy {#Rules.use_proxy}

```xo
pub fn (r: Rules) use_proxy(addr: Str) -> Bool
```

Whether a request to addr (`host:port`) goes through the proxy (Go's
useProxy).

[Source: `std/httpproxy.xo:300`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L300)

#### Rules.use_host_port {#Rules.use_host_port}

```xo
fn (r: Rules) use_host_port(host: Str, port: Str, pnum: Int, ipish: Bool, plain: Bool) -> Bool
```

use_proxy of an address split into host and port; ipish is
may_be_ip(host), plain that host has no space and no upper case ASCII
letter (and no other byte at or above 0x80), so trim and to_lower keep it.

[Source: `std/httpproxy.xo:314`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L314)

## Functions

### from_env {#from_env}

```xo
pub fn from_env(env: Env) -> Config uses env
```

The settings of the environment (Go's FromEnvironment): HTTP_PROXY,
HTTPS_PROXY and NO_PROXY, else their lower case names; cgi when
REQUEST_METHOD is set.

[Source: `std/httpproxy.xo:53`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L53)

### env_any {#env_any}

```xo
fn env_any(env: Env, a: Str, b: Str) -> Str uses env
```

[Source: `std/httpproxy.xo:62`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L62)

### proxy_from_env {#proxy_from_env}

```xo
pub fn proxy_from_env(env: Env) -> (fn(http.Url) -> http.Url? ! Str) uses env
```

The proxy for requests of the environment's settings:
`from_env(env).proxy_func()`.

[Source: `std/httpproxy.xo:80`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L80)

### parse_proxy {#parse_proxy}

```xo
pub fn parse_proxy(s: Str) -> http.Url?
```

The proxy URL of a setting (Go's parseProxy): the URL, or with
`http://` before it when it has no scheme; None when empty, when it
does not parse, when its scheme is not http or https, or when it has
no host.

[Source: `std/httpproxy.xo:86`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L86)

### unusable {#unusable}

```xo
fn unusable(name: Str) -> Str
```

The error of a setting that is set but unusable (decision 0685): its
name, never its value.

[Source: `std/httpproxy.xo:100`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L100)

### cidr_bits {#cidr_bits}

```xo
fn cidr_bits(p: Str) -> Str
```

Go's net.ParseCIDR reads the mask with dtoi, which takes leading zeros
("10.0.0.0/08"); netip.parse_prefix does not, so they are dropped first.

[Source: `std/httpproxy.xo:130`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L130)

### rules_of {#rules_of}

```xo
pub fn rules_of(c: Config) -> Rules
```

Go's config.init.

[Source: `std/httpproxy.xo:142`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L142)

### parse_ip {#parse_ip}

```xo
fn parse_ip(s: Str) -> netip.Addr?
```

net.ParseIP: an address without a zone, an IPv4 one unmapped.

[Source: `std/httpproxy.xo:202`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L202)

### ascii_name {#ascii_name}

```xo
fn ascii_name(s: Str) -> Str
```

Go's idnaASCII: s unchanged when ASCII, else its IDNA lookup form, or s
when that fails.

[Source: `std/httpproxy.xo:214`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L214)

### canonical_addr {#canonical_addr}

```xo
pub fn canonical_addr(u: http.Url) -> Str
```

Go's canonicalAddr: the host in ASCII and the port, the scheme's when
the URL has none.

[Source: `std/httpproxy.xo:227`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L227)

### may_be_ip {#may_be_ip}

```xo
fn may_be_ip(host: Str) -> Bool
```

Whether host can be an IP address (Go's net.ParseIP gives nil for the
rest without building an error): an IPv6 one has a colon, an IPv4 one
only digits and dots. A host name is neither, so it skips
netip.parse_addr and its error text (bench/perf/httpproxy_rules route).

[Source: `std/httpproxy.xo:346`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L346)

### port_is {#port_is}

```xo
fn port_is(wport: Str, port: Str, pnum: Int) -> Bool
```

Whether a rule's port wport is the request's: port, or when pnum is not
negative the decimal of pnum (with port empty), compared as the text
Go compares ("08080" is not 8080) without formatting pnum.

[Source: `std/httpproxy.xo:362`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L362)

### matches {#matches}

```xo
fn matches(m: Matcher, host: Str, port: Str, pnum: Int, ip: netip.Addr?) -> Bool
```

[Source: `std/httpproxy.xo:379`](https://github.com/xo-lang/xo/blob/main/std/httpproxy.xo#L379)
