---
title: "std/netip"
linkTitle: "netip"
description: "IP addresses and prefixes as values (port of Go's net/netip)."
toc: true
module: "std/netip"
source: "https://github.com/xo-lang/xo/blob/main/std/netip.xo"
generated: "scripts/sync-content.py from `xo doc std/netip`; edit the doc comments in the Xo repo, not this file"
---
29 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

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
  - method [`Addr.bit_len`](#Addr.bit_len)
  - method [`Addr.as16`](#Addr.as16)
  - method [`Addr.as4`](#Addr.as4)
  - method [`Addr.text`](#Addr.text)
  - method [`Addr.binary`](#Addr.binary)
- type [`Prefix`](#Prefix)
  - method [`Prefix.is_valid`](#Prefix.is_valid)
  - method [`Prefix.contains`](#Prefix.contains)
  - method [`Prefix.masked`](#Prefix.masked)
  - method [`Prefix.display`](#Prefix.display)
  - method [`Prefix.bits`](#Prefix.bits)
  - method [`Prefix.overlaps`](#Prefix.overlaps)
  - method [`Prefix.is_single_ip`](#Prefix.is_single_ip)
  - method [`Prefix.text`](#Prefix.text)
  - method [`Prefix.binary`](#Prefix.binary)
- type [`AddrPort`](#AddrPort)
  - method [`AddrPort.display`](#AddrPort.display)
  - method [`AddrPort.text`](#AddrPort.text)
  - method [`AddrPort.binary`](#AddrPort.binary)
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
- fn [`prefix_from`](#prefix_from)
- fn [`addr_from_text`](#addr_from_text)
- fn [`addr_from_binary`](#addr_from_binary)
- fn [`addr_port_from_text`](#addr_port_from_text)
- fn [`addr_port_from_binary`](#addr_port_from_binary)
- fn [`prefix_from_text`](#prefix_from_text)
- fn [`prefix_from_binary`](#prefix_from_binary)
- fn [`parse_mac`](#parse_mac)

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

#### Addr.bit_len {#Addr.bit_len}

```xo
pub fn (a: Addr) bit_len() -> Int
```

Go's BitLen: 32 for IPv4, 128 for IPv6, 0 for the zero Addr.

[Source: `std/netip.xo:563`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L563)

#### Addr.as16 {#Addr.as16}

```xo
pub fn (a: Addr) as16() -> Bytes
```

Go's As16: the 16 byte form (an IPv4 address as ::ffff:a.b.c.d), the
zone dropped; 16 zero bytes for the zero Addr.

[Source: `std/netip.xo:567`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L567)

#### Addr.as4 {#Addr.as4}

```xo
pub fn (a: Addr) as4() -> Bytes?
```

Go's As4: the 4 byte form of an IPv4 or IPv4-in-IPv6 address; None
where Go panics (the zero Addr, another IPv6 address).

[Source: `std/netip.xo:576`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L576)

#### Addr.text {#Addr.text}

```xo
pub fn (a: Addr) text() -> Str
```

Go's MarshalText: display, but "" for the zero Addr.

[Source: `std/netip.xo:584`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L584)

#### Addr.binary {#Addr.binary}

```xo
pub fn (a: Addr) binary() -> Bytes
```

Go's MarshalBinary: nothing for the zero Addr, 4 bytes for IPv4, 16
and then the zone's bytes for IPv6.

[Source: `std/netip.xo:596`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L596)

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

#### Prefix.text {#Prefix.text}

```xo
pub fn (p: Prefix) text() -> Str
```

Go's Prefix.MarshalText: display, but "" for the zero Prefix (an
invalid one is "invalid Prefix").

[Source: `std/netip.xo:654`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L654)

#### Prefix.binary {#Prefix.binary}

```xo
pub fn (p: Prefix) binary() -> Bytes
```

Go's Prefix.MarshalBinary: the address's binary without its zone, then
the length as a byte (255 for an invalid prefix, Go's Bits of -1).

[Source: `std/netip.xo:667`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L667)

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

#### AddrPort.text {#AddrPort.text}

```xo
pub fn (p: AddrPort) text() -> Str
```

Go's AddrPort.MarshalText: display, but "" for a zero address.

[Source: `std/netip.xo:621`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L621)

#### AddrPort.binary {#AddrPort.binary}

```xo
pub fn (p: AddrPort) binary() -> Bytes
```

Go's AddrPort.MarshalBinary: the address's binary, then the port as 2
little-endian bytes.

[Source: `std/netip.xo:634`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L634)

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

[Source: `std/netip.xo:1218`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1218)

#### HardwareAddr.display {#HardwareAddr.display}

```xo
pub fn (a: HardwareAddr) display() -> Str
```

Go's HardwareAddr.String: the bytes as lower case hex pairs joined by
colons, "" for no bytes.

[Source: `std/netip.xo:1305`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1305)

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

### prefix_from {#prefix_from}

```xo
pub fn prefix_from(addr: Addr, bits: Int) -> Prefix?
```

Go's PrefixFrom: addr (its zone dropped, not masked) and bits; None
for bits below 0 or past the family's.

[Source: `std/netip.xo:527`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L527)

### addr_from_text {#addr_from_text}

```xo
pub fn addr_from_text(s: Str) -> Addr ! ParseErr
```

Go's UnmarshalText: "" is the zero Addr, anything else parse_addr.

[Source: `std/netip.xo:587`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L587)

### addr_from_binary {#addr_from_binary}

```xo
pub fn addr_from_binary(b: Bytes) -> Addr ! ParseErr
```

Go's UnmarshalBinary: 0 bytes the zero Addr, 4 IPv4, 16 IPv6, more
than 16 IPv6 with the rest as its zone; other lengths are an error.

[Source: `std/netip.xo:605`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L605)

### addr_port_from_text {#addr_port_from_text}

```xo
pub fn addr_port_from_text(s: Str) -> AddrPort ! ParseErr
```

Go's AddrPort.UnmarshalText: "" is the zero AddrPort, anything else
parse_addr_port.

[Source: `std/netip.xo:625`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L625)

### addr_port_from_binary {#addr_port_from_binary}

```xo
pub fn addr_port_from_binary(b: Bytes) -> AddrPort ! ParseErr
```

Go's AddrPort.UnmarshalBinary.

[Source: `std/netip.xo:643`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L643)

### prefix_from_text {#prefix_from_text}

```xo
pub fn prefix_from_text(s: Str) -> Prefix ! ParseErr
```

Go's Prefix.UnmarshalText: "" is the zero Prefix, anything else
parse_prefix.

[Source: `std/netip.xo:658`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L658)

### prefix_from_binary {#prefix_from_binary}

```xo
pub fn prefix_from_binary(b: Bytes) -> Prefix ! ParseErr
```

Go's Prefix.UnmarshalBinary: the address and its length, as Go's
PrefixFrom (the zone dropped; a length past the family's gives an
invalid prefix, its len -1, not an error).

[Source: `std/netip.xo:677`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L677)

### parse_mac {#parse_mac}

```xo
pub fn parse_mac(s: Str) -> HardwareAddr ! ParseErr
```

Go's net.ParseMAC: an IEEE 802 MAC-48, EUI-48, EUI-64 or 20 byte
InfiniBand address as `00:00:5e:00:53:01`, `00-00-5e-00-53-01` or
`0000.5e00.5301` (either case), or with no separator (`00005e005301`,
new in Go 1.26). The error is Go's AddrError text: `address 01:23:
invalid MAC address`.

[Source: `std/netip.xo:1227`](https://github.com/xo-lang/xo/blob/main/std/netip.xo#L1227)
