---
title: "std/netip"
linkTitle: "netip"
description: "IP addresses and prefixes as values (port of Go's net/netip)."
toc: true
module: "std/netip"
source: "https://github.com/xo-lang/xo/blob/main/std/netip.xo"
generated: "scripts/sync-content.py from `xo doc std/netip`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`SIGN`](#SIGN)
- const [`HEXVAL`](#HEXVAL)
- const [`HEXD`](#HEXD)
- type [`Addr`](#Addr)
  - method [`Addr.is_4`](#Addr.is_4)
  - method [`Addr.is_6`](#Addr.is_6)
  - method [`Addr.is_4in6`](#Addr.is_4in6)
  - method [`Addr.unmap`](#Addr.unmap)
  - method [`Addr.is_loopback`](#Addr.is_loopback)
  - method [`Addr.is_private`](#Addr.is_private)
  - method [`Addr.is_unspecified`](#Addr.is_unspecified)
  - method [`Addr.is_link_local_unicast`](#Addr.is_link_local_unicast)
  - method [`Addr.is_multicast`](#Addr.is_multicast)
  - method [`Addr.is_interface_local_multicast`](#Addr.is_interface_local_multicast)
  - method [`Addr.is_link_local_multicast`](#Addr.is_link_local_multicast)
  - method [`Addr.is_global_unicast`](#Addr.is_global_unicast)
  - method [`Addr.bytes`](#Addr.bytes)
  - method [`Addr.display`](#Addr.display)
  - method [`Addr.prefix`](#Addr.prefix)
  - method [`Addr.next`](#Addr.next)
  - method [`Addr.prev`](#Addr.prev)
  - method [`Addr.with_zone`](#Addr.with_zone)
- type [`Prefix`](#Prefix)
  - method [`Prefix.is_valid`](#Prefix.is_valid)
  - method [`Prefix.contains`](#Prefix.contains)
  - method [`Prefix.masked`](#Prefix.masked)
  - method [`Prefix.display`](#Prefix.display)
  - method [`Prefix.bits`](#Prefix.bits)
  - method [`Prefix.overlaps`](#Prefix.overlaps)
  - method [`Prefix.is_single_ip`](#Prefix.is_single_ip)
- type [`AddrPort`](#AddrPort)
  - method [`AddrPort.display`](#AddrPort.display)
- type [`ParseErr`](#ParseErr)
  - method [`ParseErr.display`](#ParseErr.display)
- type [`HardwareAddr`](#HardwareAddr)
  - method [`HardwareAddr.display`](#HardwareAddr.display)
- fn [`parse_addr`](#parse_addr)
- fn [`lookup`](#lookup)
- fn [`parse_prefix`](#parse_prefix)
- fn [`addr_from_bytes`](#addr_from_bytes)
- fn [`parse_addr_port`](#parse_addr_port)
- fn [`addr_port`](#addr_port)
- fn [`join_host_port`](#join_host_port)
- fn [`split_host_port`](#split_host_port)
- fn [`host_port_err`](#host_port_err)
- fn [`prefix_from`](#prefix_from)
- fn [`addr_err`](#addr_err)
- fn [`mk`](#mk)
- fn [`hi_of`](#hi_of)
- fn [`lo_of`](#lo_of)
- fn [`v4_of`](#v4_of)
- fn [`lsr`](#lsr)
- fn [`shl`](#shl)
- fn [`bits_mask`](#bits_mask)
- fn [`words_bytes`](#words_bytes)
- fn [`word_at`](#word_at)
- fn [`from4`](#from4)
- fn [`parse4_plain`](#parse4_plain)
- fn [`ipv4_fields`](#ipv4_fields)
- fn [`hexval`](#hexval)
- fn [`rest_text`](#rest_text)
- fn [`parse6_plain`](#parse6_plain)
- fn [`parse_ipv6`](#parse_ipv6)
- fn [`write_octet`](#write_octet)
- fn [`string4`](#string4)
- fn [`group`](#group)
- fn [`write_hex16`](#write_hex16)
- fn [`string6`](#string6)
- fn [`prefix_err`](#prefix_err)
- fn [`ap_err`](#ap_err)
- fn [`parse_mac`](#parse_mac)
- fn [`mac_xtoi2`](#mac_xtoi2)

## Constants

### SIGN {#SIGN}

```xo
const SIGN: Int = Int.min
```

The top bit of a word: flipped in an Addr's stored words so that the
derived order of the signed words is the order of the address bytes
(the same trick as std/uuid).

[Source: `std/netip.xo:568`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L568)

### HEXVAL {#HEXVAL}

```xo
const HEXVAL: Bytes = b"\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\xff\xff\xff\xff\xff\xff\xff\x0a\x0b\x0c\x0d\x0e\x0f\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x0a\x0b\x0c\x0d\x0e\x0f\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff"
```

[Source: `std/netip.xo:720`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L720)

### HEXD {#HEXD}

```xo
const HEXD: Bytes = b"0123456789abcdef"
```

[Source: `std/netip.xo:1024`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1024)

## Types

### Addr {#Addr}

```xo
pub struct Addr {
  pub bits: Int
  pub hi: Int
  pub lo: Int
  pub zone: Str
} derive Ord
```

An IP address: `bits` is 32 for IPv4, 128 for IPv6, 0 for the zero
value; `hi` and `lo` its 16 bytes as two words (an IPv4 address as
::ffff:a.b.c.d); `zone` an IPv6 zone. The order is Go's Addr.Compare.

[Source: `std/netip.xo:15`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L15)

#### Addr.is_4 {#Addr.is_4}

```xo
pub fn (a: Addr) is_4() -> Bool
```

[Source: `std/netip.xo:152`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L152)

#### Addr.is_6 {#Addr.is_6}

```xo
pub fn (a: Addr) is_6() -> Bool
```

[Source: `std/netip.xo:154`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L154)

#### Addr.is_4in6 {#Addr.is_4in6}

```xo
pub fn (a: Addr) is_4in6() -> Bool
```

[Source: `std/netip.xo:156`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L156)

#### Addr.unmap {#Addr.unmap}

```xo
pub fn (a: Addr) unmap() -> Addr
```

An IPv4 in IPv6 address as IPv4 (its zone dropped), others as they are.

[Source: `std/netip.xo:161`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L161)

#### Addr.is_loopback {#Addr.is_loopback}

```xo
pub fn (a: Addr) is_loopback() -> Bool
```

[Source: `std/netip.xo:168`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L168)

#### Addr.is_private {#Addr.is_private}

```xo
pub fn (a: Addr) is_private() -> Bool
```

[Source: `std/netip.xo:179`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L179)

#### Addr.is_unspecified {#Addr.is_unspecified}

```xo
pub fn (a: Addr) is_unspecified() -> Bool
```

[Source: `std/netip.xo:193`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L193)

#### Addr.is_link_local_unicast {#Addr.is_link_local_unicast}

```xo
pub fn (a: Addr) is_link_local_unicast() -> Bool
```

[Source: `std/netip.xo:206`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L206)

#### Addr.is_multicast {#Addr.is_multicast}

```xo
pub fn (a: Addr) is_multicast() -> Bool
```

[Source: `std/netip.xo:218`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L218)

#### Addr.is_interface_local_multicast {#Addr.is_interface_local_multicast}

```xo
pub fn (a: Addr) is_interface_local_multicast() -> Bool
```

Go's IsInterfaceLocalMulticast: an IPv6 address in ff01::/16 (RFC 4291
2.7.1), never an IPv4 one nor an IPv4 in IPv6.

[Source: `std/netip.xo:231`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L231)

#### Addr.is_link_local_multicast {#Addr.is_link_local_multicast}

```xo
pub fn (a: Addr) is_link_local_multicast() -> Bool
```

Go's IsLinkLocalMulticast: 224.0.0.0/24 (RFC 5771 4) or an IPv6 address
in ff02::/16 (RFC 4291 2.7.1).

[Source: `std/netip.xo:240`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L240)

#### Addr.is_global_unicast {#Addr.is_global_unicast}

```xo
pub fn (a: Addr) is_global_unicast() -> Bool
```

Go's IsGlobalUnicast: not the zero address, the unspecified address,
a loopback, a multicast or a link-local unicast address; a private
address and an IPv6 one outside 2000::/3 are still global unicast, as
Go's net.IsGlobalUnicast has them.

[Source: `std/netip.xo:256`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L256)

#### Addr.bytes {#Addr.bytes}

```xo
pub fn (a: Addr) bytes() -> Bytes
```

4 bytes for IPv4, 16 for IPv6 (Go's AsSlice).

[Source: `std/netip.xo:274`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L274)

#### Addr.display {#Addr.display}

```xo
pub fn (a: Addr) display() -> Str
```

Go's String: `1.2.3.4`, `2001:db8::1`, `::ffff:1.2.3.4`, `fe80::1%eth0`.

[Source: `std/netip.xo:291`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L291)

#### Addr.prefix {#Addr.prefix}

```xo
pub fn (a: Addr) prefix(bits: Int) -> Prefix ! ParseErr
```

Go's Addr.Prefix: the prefix of the first bits bits, the rest zeroed
and the zone dropped; an error for bits below 0 or past the family's.

[Source: `std/netip.xo:459`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L459)

#### Addr.next {#Addr.next}

```xo
pub fn (a: Addr) next() -> Addr?
```

Go's Addr.Next and Prev: the address after or before, None past the
end of the family (the zone kept).

[Source: `std/netip.xo:478`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L478)

#### Addr.prev {#Addr.prev}

```xo
pub fn (a: Addr) prev() -> Addr?
```

[Source: `std/netip.xo:497`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L497)

#### Addr.with_zone {#Addr.with_zone}

```xo
pub fn (a: Addr) with_zone(zone: Str) -> Addr
```

Go's WithZone: an IPv6 address with zone (empty: none); an IPv4
address as it is.

[Source: `std/netip.xo:518`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L518)

### Prefix {#Prefix}

```xo
pub struct Prefix {
  pub addr: Addr
  pub len: Int
}
```

An address and a prefix length.

[Source: `std/netip.xo:26`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L26)

#### Prefix.is_valid {#Prefix.is_valid}

```xo
pub fn (p: Prefix) is_valid() -> Bool
```

Go's Prefix.IsValid: an address and a length from 0 to its family's
(a hand built Prefix{addr, len: 33} on IPv4 is not; task #1357).

[Source: `std/netip.xo:307`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L307)

#### Prefix.contains {#Prefix.contains}

```xo
pub fn (p: Prefix) contains(a: Addr) -> Bool
```

[Source: `std/netip.xo:309`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L309)

#### Prefix.masked {#Prefix.masked}

```xo
pub fn (p: Prefix) masked() -> Prefix
```

[Source: `std/netip.xo:319`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L319)

#### Prefix.display {#Prefix.display}

```xo
pub fn (p: Prefix) display() -> Str
```

[Source: `std/netip.xo:327`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L327)

#### Prefix.bits {#Prefix.bits}

```xo
pub fn (p: Prefix) bits() -> Int
```

Go's Prefix.Bits: -1 for an invalid prefix.

[Source: `std/netip.xo:536`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L536)

#### Prefix.overlaps {#Prefix.overlaps}

```xo
pub fn (p: Prefix) overlaps(o: Prefix) -> Bool
```

Go's Prefix.Overlaps: whether some address is in both.

[Source: `std/netip.xo:539`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L539)

#### Prefix.is_single_ip {#Prefix.is_single_ip}

```xo
pub fn (p: Prefix) is_single_ip() -> Bool
```

Go's Prefix.IsSingleIP: the length is the family's.

[Source: `std/netip.xo:560`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L560)

### AddrPort {#AddrPort}

```xo
pub struct AddrPort {
  pub addr: Addr
  pub port: Int
} derive Ord
```

An address and a port (Go's AddrPort); the order is Go's Compare: the
address, then the port.

[Source: `std/netip.xo:33`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L33)

#### AddrPort.display {#AddrPort.display}

```xo
pub fn (p: AddrPort) display() -> Str
```

Go's AddrPort.String: `1.2.3.4:80`, `[2001:db8::1]:443`.

[Source: `std/netip.xo:449`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L449)

### ParseErr {#ParseErr}

```xo
pub struct ParseErr {
  pub what: Str = ""
  pub input: Str = ""
  pub msg: Str
  pub at: Bytes = Bytes.zeroed(0)
}
```

A parse error's parts, as Go's ParseError (In, Msg, At): `display`
builds Go's text, `ParseAddr("1.2.3"): IPv4 address too short`, only
when it is asked for, so a caller that tries text as an address and
moves on pays no formatting (decision: lead, 2026-11-16).

[Source: `std/netip.xo:42`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L42)

#### ParseErr.display {#ParseErr.display}

```xo
pub fn (e: ParseErr) display() -> Str
```

[Source: `std/netip.xo:54`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L54)

### HardwareAddr {#HardwareAddr}

```xo
pub struct HardwareAddr {
  pub bytes: Bytes
} derive Ord
```

A hardware (MAC) address: 6 bytes (EUI-48), 8 (EUI-64) or 20
(IP over InfiniBand link-layer), as Go's net.HardwareAddr.

[Source: `std/netip.xo:1089`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1089)

#### HardwareAddr.display {#HardwareAddr.display}

```xo
pub fn (a: HardwareAddr) display() -> Str
```

Go's HardwareAddr.String: the bytes as lower case hex pairs joined by
colons, "" for no bytes.

[Source: `std/netip.xo:1176`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1176)

## Functions

### parse_addr {#parse_addr}

```xo
pub fn parse_addr(s: Str) -> Addr ! ParseErr
```

Go's ParseAddr: IPv4 (no leading zeros), IPv6, IPv4 in IPv6, zones.

[Source: `std/netip.xo:70`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L70)

### lookup {#lookup}

```xo
pub fn lookup(n: Net, host: Str) -> List[Addr] ! NetErr uses net.dial
```

The addresses of host, in the order Net.dial tries them (Go's
net.LookupIP through Net.lookup_host; decision 0406).

[Source: `std/netip.xo:97`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L97)

### parse_prefix {#parse_prefix}

```xo
pub fn parse_prefix(s: Str) -> Prefix ! ParseErr
```

Go's ParsePrefix: `10.0.0.0/8`, `2001:db8::/32`.

[Source: `std/netip.xo:109`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L109)

### addr_from_bytes {#addr_from_bytes}

```xo
pub fn addr_from_bytes(b: Bytes) -> Addr?
```

The address of 4 or 16 bytes (AddrFrom4, AddrFrom16); None for another length.

[Source: `std/netip.xo:142`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L142)

### parse_addr_port {#parse_addr_port}

```xo
pub fn parse_addr_port(s: Str) -> AddrPort ! ParseErr
```

Go's ParseAddrPort: `1.2.3.4:80`, `[2001:db8::1]:443`, `[fe80::1%eth0]:22`
(an IPv6 address in brackets, an IPv4 one without).

[Source: `std/netip.xo:336`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L336)

### addr_port {#addr_port}

```xo
pub fn addr_port(addr: Addr, port: Int) -> AddrPort
```

Go's AddrPortFrom; port is 0 to 65535 (its low 16 bits otherwise, as
Go's uint16).

[Source: `std/netip.xo:385`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L385)

### join_host_port {#join_host_port}

```xo
pub fn join_host_port(host: Str, port: Str) -> Str
```

host and port as one address, `[host]:port` when host has a colon (an
IPv6 literal), else `host:port` (Go's net.JoinHostPort).

[Source: `std/netip.xo:389`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L389)

### split_host_port {#split_host_port}

```xo
pub fn split_host_port(hostport: Str) -> (Str, Str) ! ParseErr
```

The host (a name or an IP literal, with any `%zone`) and the port of
`host:port`, `[host]:port` or `[host%zone]:port`, with Go's errors
(net.SplitHostPort): neither is checked further.

[Source: `std/netip.xo:399`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L399)

### host_port_err {#host_port_err}

```xo
fn host_port_err(addr: Str, why: Str) -> ParseErr
```

Go's AddrError text.

[Source: `std/netip.xo:441`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L441)

### prefix_from {#prefix_from}

```xo
pub fn prefix_from(addr: Addr, bits: Int) -> Prefix?
```

Go's PrefixFrom: addr (its zone dropped, not masked) and bits; None
for bits below 0 or past the family's.

[Source: `std/netip.xo:527`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L527)

### addr_err {#addr_err}

```xo
fn addr_err(input: Str, msg: Str, at: Bytes) -> ParseErr
```

at is the input's rest from where parsing stopped, as bytes.

[Source: `std/netip.xo:563`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L563)

### mk {#mk}

```xo
fn mk(bits: Int, hi: Int, lo: Int, zone: Str) -> Addr
```

The Addr of the words hi and lo (the 16 bytes, the first highest).

[Source: `std/netip.xo:571`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L571)

### hi_of {#hi_of}

```xo
fn hi_of(a: Addr) -> Int
```

[Source: `std/netip.xo:575`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L575)

### lo_of {#lo_of}

```xo
fn lo_of(a: Addr) -> Int
```

[Source: `std/netip.xo:577`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L577)

### v4_of {#v4_of}

```xo
fn v4_of(a: Addr) -> Int
```

The IPv4 value (the last 4 bytes) of an address.

[Source: `std/netip.xo:580`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L580)

### lsr {#lsr}

```xo
fn lsr(x: Int, n: Int) -> Int
```

x shifted right by n bits, zeros coming in (0 \<= n).

[Source: `std/netip.xo:583`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L583)

### shl {#shl}

```xo
fn shl(x: Int, n: Int) -> Int
```

x shifted left by n bits (0 \<= n).

[Source: `std/netip.xo:594`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L594)

### bits_mask {#bits_mask}

```xo
fn bits_mask(k: Int) -> Int
```

The word with its first k bits set (0 \<= k \<= 64 is clamped).

[Source: `std/netip.xo:605`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L605)

### words_bytes {#words_bytes}

```xo
fn words_bytes(hi: Int, lo: Int) -> Bytes
```

The 16 bytes of the words hi and lo.

[Source: `std/netip.xo:616`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L616)

### word_at {#word_at}

```xo
fn word_at(b: Bytes, i: Int) -> Int
```

[Source: `std/netip.xo:627`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L627)

### from4 {#from4}

```xo
fn from4(v: Int) -> Addr
```

The IPv4 address v (the four octets as an Int), as Go keeps it:
::ffff:a.b.c.d.

[Source: `std/netip.xo:637`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L637)

### parse4_plain {#parse4_plain}

```xo
fn parse4_plain(b: Bytes) -> Int
```

The value of b when it is a plain dotted quad (four fields of 1 to 3
digits, no leading zero, each at most 255), else -1: one pass for the
usual address; anything else, an error included, takes parse_addr's
general path and its error text.

[Source: `std/netip.xo:643`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L643)

### ipv4_fields {#ipv4_fields}

```xo
fn ipv4_fields(input: Str, off: Int, end: Int) -> Int ! ParseErr
```

parseIPv4Fields over input[off..end]: the four octets as an Int (the
first highest) or the error.

[Source: `std/netip.xo:680`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L680)

### hexval {#hexval}

```xo
fn hexval(c: UInt8) -> Int
```

The value of hex digit c, -1 for another byte (one table load).

[Source: `std/netip.xo:723`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L723)

### rest_text {#rest_text}

```xo
fn rest_text(b: Bytes, p: Int) -> Bytes
```

The text of b from p (an error's `at`).

[Source: `std/netip.xo:733`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L733)

### parse6_plain {#parse6_plain}

```xo
fn parse6_plain(b: Bytes) -> Addr
```

The address of b when it is a plain IPv6 address (hex groups of 1 to 4
digits, at most one ::, no zone, no embedded IPv4), else an Addr with
bits 0: one pass for the usual address; anything else, an error
included, takes parse_ipv6 and its error text (bench/perf/netip parse6
was 1.52 of Go's wall on host 1, 2026-11-16).

[Source: `std/netip.xo:740`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L740)

### parse_ipv6 {#parse_ipv6}

```xo
fn parse_ipv6(input: Str) -> Addr ! ParseErr
```

[Source: `std/netip.xo:818`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L818)

### write_octet {#write_octet}

```xo
fn write_octet(var out: BytesBuilder, v: Int)
```

The octet v (0 to 255) in decimal.

[Source: `std/netip.xo:951`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L951)

### string4 {#string4}

```xo
fn string4(v: Int) -> Str
```

The dotted decimal of the IPv4 address v: each octet's digits and dot are
packed into the little endian words lo and hi by shifts and ors (no
builder call a byte: bench/perf/netip display4 was 1.98 of Go's wall),
appended to a 16 byte builder with write_le.

[Source: `std/netip.xo:965`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L965)

### group {#group}

```xo
fn group(hi: Int, lo: Int, i: Int) -> Int
```

Group i (0 to 7) of the words hi and lo.

[Source: `std/netip.xo:1017`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1017)

### write_hex16 {#write_hex16}

```xo
fn write_hex16(var out: BytesBuilder, v: Int)
```

v (a group of 16 bits) in lower case hex without leading zeros.

[Source: `std/netip.xo:1027`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1027)

### string6 {#string6}

```xo
fn string6(a: Addr) -> Str
```

[Source: `std/netip.xo:1040`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1040)

### prefix_err {#prefix_err}

```xo
fn prefix_err(input: Str, msg: Str) -> ParseErr
```

[Source: `std/netip.xo:1083`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1083)

### ap_err {#ap_err}

```xo
fn ap_err(msg: Str) -> ParseErr
```

[Source: `std/netip.xo:1085`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1085)

### parse_mac {#parse_mac}

```xo
pub fn parse_mac(s: Str) -> HardwareAddr ! ParseErr
```

Go's net.ParseMAC: an IEEE 802 MAC-48, EUI-48, EUI-64 or 20 byte
InfiniBand address as `00:00:5e:00:53:01`, `00-00-5e-00-53-01` or
`0000.5e00.5301` (either case), or with no separator (`00005e005301`,
new in Go 1.26). The error is Go's AddrError text: `address 01:23:
invalid MAC address`.

[Source: `std/netip.xo:1098`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1098)

### mac_xtoi2 {#mac_xtoi2}

```xo
fn mac_xtoi2(b: Bytes, x: Int, e: Int) -> Int
```

Go's xtoi2: the two hex digits of b at x as a byte, -1 when either is
not a hex digit or the byte after them (when there is one) is not e.

[Source: `std/netip.xo:1162`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1162)
