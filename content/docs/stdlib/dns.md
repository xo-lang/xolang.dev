---
title: "std/dns"
linkTitle: "dns"
description: "Go's DNS record lookups (net.LookupMX, LookupTXT, LookupSRV, LookupAddr, LookupCNAME, LookupNS) over a Net: `uses net.dial`, as Net.lookup_host, and an attenuated Net refuses a name it does not admit (`Denied`)."
toc: true
module: "std/dns"
source: "https://github.com/xo-lang/xo/blob/main/std/dns.xo"
generated: "scripts/sync-content.py from `xo doc std/dns`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Mx`](#Mx)
- type [`Srv`](#Srv)
- type [`Resolver`](#Resolver)
  - method [`Resolver.lookup_mx`](#Resolver.lookup_mx)
  - method [`Resolver.lookup_txt`](#Resolver.lookup_txt)
  - method [`Resolver.lookup_srv`](#Resolver.lookup_srv)
  - method [`Resolver.lookup_addr`](#Resolver.lookup_addr)
  - method [`Resolver.lookup_cname`](#Resolver.lookup_cname)
  - method [`Resolver.lookup_ns`](#Resolver.lookup_ns)
  - method [`Resolver.lookup_host`](#Resolver.lookup_host)
- fn [`lookup_mx`](#lookup_mx)
- fn [`lookup_txt`](#lookup_txt)
- fn [`lookup_srv`](#lookup_srv)
- fn [`lookup_addr`](#lookup_addr)
- fn [`lookup_cname`](#lookup_cname)
- fn [`lookup_ns`](#lookup_ns)

## Types

### Mx {#Mx}

```xo
struct Mx {
  host: Str
  pref: Int
}
```

A mail exchanger (Go's net.MX): its host, rooted ("mx1.example.com."),
and its preference (lower first).

[Source: `std/dns.xo:10`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L10)

### Srv {#Srv}

```xo
struct Srv {
  target: Str
  port: Int
  priority: Int
  weight: Int
}
```

A service location (Go's net.SRV): the target host (rooted), its port,
priority (lower first) and weight (a share within one priority).

[Source: `std/dns.xo:17`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L17)

### Resolver {#Resolver}

```xo
struct Resolver {
  server: Str = ""
}
```

Where lookups go: `server` "" asks the system's servers (resolv.conf
on Linux and macOS), else only that server, "host:port" with a numeric
host ("127.0.0.1:5353"), as Go's Resolver with its own Dial.

[Source: `std/dns.xo:27`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L27)

#### Resolver.lookup_mx {#Resolver.lookup_mx}

```xo
fn (r: Resolver) lookup_mx(n: Net, name: Str) -> List[Mx] ! NetErr uses net.dial
```

[Source: `std/dns.xo:57`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L57)

#### Resolver.lookup_txt {#Resolver.lookup_txt}

```xo
fn (r: Resolver) lookup_txt(n: Net, name: Str) -> List[Str] ! NetErr uses net.dial
```

[Source: `std/dns.xo:58`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L58)

#### Resolver.lookup_srv {#Resolver.lookup_srv}

```xo
fn (r: Resolver) lookup_srv(n: Net, service: Str, proto: Str, name: Str) -> List[Srv] ! NetErr uses net.dial
```

[Source: `std/dns.xo:59`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L59)

#### Resolver.lookup_addr {#Resolver.lookup_addr}

```xo
fn (r: Resolver) lookup_addr(n: Net, ip: Str) -> List[Str] ! NetErr uses net.dial
```

[Source: `std/dns.xo:60`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L60)

#### Resolver.lookup_cname {#Resolver.lookup_cname}

```xo
fn (r: Resolver) lookup_cname(n: Net, host: Str) -> Str ! NetErr uses net.dial
```

[Source: `std/dns.xo:61`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L61)

#### Resolver.lookup_ns {#Resolver.lookup_ns}

```xo
fn (r: Resolver) lookup_ns(n: Net, name: Str) -> List[Str] ! NetErr uses net.dial
```

[Source: `std/dns.xo:62`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L62)

#### Resolver.lookup_host {#Resolver.lookup_host}

```xo
fn (r: Resolver) lookup_host(n: Net, host: Str) -> List[Str] ! NetErr uses net.dial
```

The addresses of host from this resolver's servers (Go's
Resolver.LookupHost): an IP literal is itself, then /etc/hosts, then
the A and AAAA records, sorted by RFC 6724 as Net.lookup_host sorts.

[Source: `std/dns.xo:66`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L66)

## Functions

### lookup_mx {#lookup_mx}

```xo
fn lookup_mx(n: Net, name: Str) -> List[Mx] ! NetErr uses net.dial
```

The MX records of name, by preference (equal ones shuffled, as Go's).
Records whose host is not a domain name are left out; Err when every
record is (Go returns both).

[Source: `std/dns.xo:34`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L34)

### lookup_txt {#lookup_txt}

```xo
fn lookup_txt(n: Net, name: Str) -> List[Str] ! NetErr uses net.dial
```

The TXT records of name, each record's strings joined (Go's
LookupTXT); a record that is not UTF-8 is left out, Err when all are.

[Source: `std/dns.xo:37`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L37)

### lookup_srv {#lookup_srv}

```xo
fn lookup_srv(n: Net, service: Str, proto: Str, name: Str) -> List[Srv] ! NetErr uses net.dial
```

The SRV records of `_service._proto.name` (name alone when service and
proto are both ""), by priority, shuffled by weight within one (RFC
2782, Go's). Records with a target that is not a domain name are left
out; Err when every record is.

[Source: `std/dns.xo:42`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L42)

### lookup_addr {#lookup_addr}

```xo
fn lookup_addr(n: Net, ip: Str) -> List[Str] ! NetErr uses net.dial
```

The names of the address ip (PTR records of its in-addr.arpa or
ip6.arpa name), rooted; /etc/hosts first, as Go's LookupAddr.

[Source: `std/dns.xo:45`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L45)

### lookup_cname {#lookup_cname}

```xo
fn lookup_cname(n: Net, host: Str) -> Str ! NetErr uses net.dial
```

The canonical name of host, rooted (Go's LookupCNAME): /etc/hosts
first (the first name of the line naming host), then the owner of the
first A, else AAAA, record, else the target of a CNAME record; the
name itself when it has no alias. Err when none answers, or the name
found is not a domain name.

[Source: `std/dns.xo:51`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L51)

### lookup_ns {#lookup_ns}

```xo
fn lookup_ns(n: Net, name: Str) -> List[Str] ! NetErr uses net.dial
```

The name servers of name (NS records), each host rooted (Go's
LookupNS). Hosts that are not domain names are left out; Err when
every one is.

[Source: `std/dns.xo:55`](https://github.com/xo-lang/xo/blob/main/std/dns.xo#L55)
