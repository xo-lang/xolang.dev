---
title: "std/tls"
linkTitle: "tls"
description: "A TLS client on a connection the program dialed itself (the STARTTLS shape: Postgres's SSLRequest, SMTP, Redis)."
toc: true
module: "std/tls"
source: "https://github.com/xo-lang/xo/blob/main/std/tls.xo"
generated: "scripts/sync-content.py from `xo doc std/tls`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`VERSION_TLS10`](#VERSION_TLS10)
- const [`VERSION_TLS11`](#VERSION_TLS11)
- const [`VERSION_TLS12`](#VERSION_TLS12)
- const [`VERSION_TLS13`](#VERSION_TLS13)
- const [`TLS_AES_128_GCM_SHA256`](#TLS_AES_128_GCM_SHA256)
- const [`TLS_AES_256_GCM_SHA384`](#TLS_AES_256_GCM_SHA384)
- const [`TLS_CHACHA20_POLY1305_SHA256`](#TLS_CHACHA20_POLY1305_SHA256)
- const [`TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA`](#TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA)
- const [`TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA`](#TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA)
- const [`TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA`](#TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA)
- const [`TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA`](#TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA)
- const [`TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256`](#TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256)
- const [`TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384`](#TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384)
- const [`TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256`](#TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256)
- const [`TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384`](#TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384)
- const [`TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256`](#TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256)
- const [`TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256`](#TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256)
- const [`CURVE_P256`](#CURVE_P256)
- const [`CURVE_P384`](#CURVE_P384)
- const [`CURVE_P521`](#CURVE_P521)
- const [`X25519`](#X25519)
- const [`SECP256R1_MLKEM768`](#SECP256R1_MLKEM768)
- const [`X25519_MLKEM768`](#X25519_MLKEM768)
- const [`SECP384R1_MLKEM1024`](#SECP384R1_MLKEM1024)
- type [`Verify`](#Verify)
- type [`Roots`](#Roots)
- type [`TlsErr`](#TlsErr)
  - method [`TlsErr.display`](#TlsErr.display)
- type [`TlsErrKind`](#TlsErrKind)
- type [`TlsCert`](#TlsCert)
  - method [`TlsCert.with_ocsp_staple`](#TlsCert.with_ocsp_staple)
  - method [`TlsCert.with_signed_certificate_timestamps`](#TlsCert.with_signed_certificate_timestamps)
  - method [`TlsCert.leaf`](#TlsCert.leaf)
  - method [`TlsCert.chain`](#TlsCert.chain)
- type [`ClientAuth`](#ClientAuth)
- type [`TlsConn`](#TlsConn)
  - method [`TlsConn.handshake`](#TlsConn.handshake)
  - method [`TlsConn.err`](#TlsConn.err)
  - method [`TlsConn.read`](#TlsConn.read)
  - method [`TlsConn.write`](#TlsConn.write)
  - method [`TlsConn.close`](#TlsConn.close)
  - method [`TlsConn.set_deadline`](#TlsConn.set_deadline)
  - method [`TlsConn.set_read_deadline`](#TlsConn.set_read_deadline)
  - method [`TlsConn.set_write_deadline`](#TlsConn.set_write_deadline)
  - method [`TlsConn.net_conn`](#TlsConn.net_conn)
  - method [`TlsConn.verify_hostname`](#TlsConn.verify_hostname)
  - method [`TlsConn.local_addr`](#TlsConn.local_addr)
  - method [`TlsConn.remote_addr`](#TlsConn.remote_addr)
  - method [`TlsConn.close_write`](#TlsConn.close_write)
  - method [`TlsConn.alpn`](#TlsConn.alpn)
  - method [`TlsConn.version`](#TlsConn.version)
  - method [`TlsConn.peer_certificates`](#TlsConn.peer_certificates)
  - method [`TlsConn.state`](#TlsConn.state)
  - method [`TlsConn.export_keying_material`](#TlsConn.export_keying_material)
- type [`ClientConfig`](#ClientConfig)
- type [`SessionCache`](#SessionCache)
- type [`CertificateRequestInfo`](#CertificateRequestInfo)
  - method [`CertificateRequestInfo.supports_certificate`](#CertificateRequestInfo.supports_certificate)
- type [`Dialer`](#Dialer)
  - method [`Dialer.dial`](#Dialer.dial)
- type [`ConnState`](#ConnState)
- type [`CipherSuite`](#CipherSuite)
- type [`ServerConfig`](#ServerConfig)
- type [`EchKey`](#EchKey)
- type [`TicketKey`](#TicketKey)
- type [`ClientHelloInfo`](#ClientHelloInfo)
  - method [`ClientHelloInfo.supports_certificate`](#ClientHelloInfo.supports_certificate)
- type [`TlsServerConn`](#TlsServerConn)
  - method [`TlsServerConn.handshake`](#TlsServerConn.handshake)
  - method [`TlsServerConn.err`](#TlsServerConn.err)
  - method [`TlsServerConn.read`](#TlsServerConn.read)
  - method [`TlsServerConn.write`](#TlsServerConn.write)
  - method [`TlsServerConn.close`](#TlsServerConn.close)
  - method [`TlsServerConn.close_write`](#TlsServerConn.close_write)
  - method [`TlsServerConn.set_deadline`](#TlsServerConn.set_deadline)
  - method [`TlsServerConn.set_read_deadline`](#TlsServerConn.set_read_deadline)
  - method [`TlsServerConn.set_write_deadline`](#TlsServerConn.set_write_deadline)
  - method [`TlsServerConn.state`](#TlsServerConn.state)
  - method [`TlsServerConn.export_keying_material`](#TlsServerConn.export_keying_material)
  - method [`TlsServerConn.local_addr`](#TlsServerConn.local_addr)
  - method [`TlsServerConn.remote_addr`](#TlsServerConn.remote_addr)
  - method [`TlsServerConn.net_conn`](#TlsServerConn.net_conn)
- type [`TlsListener`](#TlsListener)
  - method [`TlsListener.accept`](#TlsListener.accept)
  - method [`TlsListener.addr`](#TlsListener.addr)
  - method [`TlsListener.close`](#TlsListener.close)
- type [`QuicEncryptionLevel`](#QuicEncryptionLevel)
  - method [`QuicEncryptionLevel.display`](#QuicEncryptionLevel.display)
- type [`QuicEventKind`](#QuicEventKind)
- type [`QuicEvent`](#QuicEvent)
- type [`QuicConn`](#QuicConn)
  - method [`QuicConn.start`](#QuicConn.start)
  - method [`QuicConn.next_event`](#QuicConn.next_event)
  - method [`QuicConn.handle_data`](#QuicConn.handle_data)
  - method [`QuicConn.send_session_ticket`](#QuicConn.send_session_ticket)
  - method [`QuicConn.set_transport_parameters`](#QuicConn.set_transport_parameters)
  - method [`QuicConn.state`](#QuicConn.state)
  - method [`QuicConn.close`](#QuicConn.close)
- fn [`roots`](#roots)
- fn [`roots_of`](#roots_of)
- fn [`cert`](#cert)
- fn [`client`](#client)
- fn [`dial`](#dial)
- fn [`lru_session_cache`](#lru_session_cache)
- fn [`client_config`](#client_config)
- fn [`client_conn`](#client_conn)
- fn [`dial_config`](#dial_config)
- fn [`load_cert`](#load_cert)
- fn [`pin_sha1`](#pin_sha1)
- fn [`pin_sha256`](#pin_sha256)
- fn [`cipher_suites`](#cipher_suites)
- fn [`insecure_cipher_suites`](#insecure_cipher_suites)
- fn [`cipher_suite_name`](#cipher_suite_name)
- fn [`version_name`](#version_name)
- fn [`curve_name`](#curve_name)
- fn [`ticket_key`](#ticket_key)
- fn [`server`](#server)
- fn [`listen`](#listen)
- fn [`new_listener`](#new_listener)
- fn [`quic_client`](#quic_client)
- fn [`quic_server`](#quic_server)

## Constants

### VERSION_TLS10 {#VERSION_TLS10}

```xo
const VERSION_TLS10: Int = 0x0301
```

Go's protocol versions (VersionTLS10 to VersionTLS13); Xo speaks 1.2
and 1.3.

[Source: `std/tls.xo:321`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L321)

### VERSION_TLS11 {#VERSION_TLS11}

```xo
const VERSION_TLS11: Int = 0x0302
```

[Source: `std/tls.xo:322`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L322)

### VERSION_TLS12 {#VERSION_TLS12}

```xo
const VERSION_TLS12: Int = 0x0303
```

[Source: `std/tls.xo:323`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L323)

### VERSION_TLS13 {#VERSION_TLS13}

```xo
const VERSION_TLS13: Int = 0x0304
```

[Source: `std/tls.xo:324`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L324)

### TLS_AES_128_GCM_SHA256 {#TLS_AES_128_GCM_SHA256}

```xo
const TLS_AES_128_GCM_SHA256: Int = 0x1301
```

Go's cipher suite IDs for the suites Xo implements.

[Source: `std/tls.xo:327`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L327)

### TLS_AES_256_GCM_SHA384 {#TLS_AES_256_GCM_SHA384}

```xo
const TLS_AES_256_GCM_SHA384: Int = 0x1302
```

[Source: `std/tls.xo:328`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L328)

### TLS_CHACHA20_POLY1305_SHA256 {#TLS_CHACHA20_POLY1305_SHA256}

```xo
const TLS_CHACHA20_POLY1305_SHA256: Int = 0x1303
```

[Source: `std/tls.xo:329`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L329)

### TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA {#TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA}

```xo
const TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA: Int = 0xc009
```

[Source: `std/tls.xo:330`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L330)

### TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA {#TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA}

```xo
const TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA: Int = 0xc00a
```

[Source: `std/tls.xo:331`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L331)

### TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA {#TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA}

```xo
const TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA: Int = 0xc013
```

[Source: `std/tls.xo:332`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L332)

### TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA {#TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA}

```xo
const TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA: Int = 0xc014
```

[Source: `std/tls.xo:333`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L333)

### TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256 {#TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256}

```xo
const TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256: Int = 0xc02b
```

[Source: `std/tls.xo:334`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L334)

### TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384 {#TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384}

```xo
const TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384: Int = 0xc02c
```

[Source: `std/tls.xo:335`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L335)

### TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 {#TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256}

```xo
const TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: Int = 0xc02f
```

[Source: `std/tls.xo:336`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L336)

### TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384 {#TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384}

```xo
const TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384: Int = 0xc030
```

[Source: `std/tls.xo:337`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L337)

### TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256 {#TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256}

```xo
const TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256: Int = 0xcca8
```

[Source: `std/tls.xo:338`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L338)

### TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256 {#TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256}

```xo
const TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256: Int = 0xcca9
```

[Source: `std/tls.xo:339`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L339)

### CURVE_P256 {#CURVE_P256}

```xo
const CURVE_P256: Int = 23
```

Go's CurveID values.

[Source: `std/tls.xo:342`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L342)

### CURVE_P384 {#CURVE_P384}

```xo
const CURVE_P384: Int = 24
```

[Source: `std/tls.xo:343`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L343)

### CURVE_P521 {#CURVE_P521}

```xo
const CURVE_P521: Int = 25
```

[Source: `std/tls.xo:344`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L344)

### X25519 {#X25519}

```xo
const X25519: Int = 29
```

[Source: `std/tls.xo:345`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L345)

### SECP256R1_MLKEM768 {#SECP256R1_MLKEM768}

```xo
const SECP256R1_MLKEM768: Int = 4587
```

[Source: `std/tls.xo:346`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L346)

### X25519_MLKEM768 {#X25519_MLKEM768}

```xo
const X25519_MLKEM768: Int = 4588
```

[Source: `std/tls.xo:347`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L347)

### SECP384R1_MLKEM1024 {#SECP384R1_MLKEM1024}

```xo
const SECP384R1_MLKEM1024: Int = 4589
```

[Source: `std/tls.xo:348`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L348)

## Types

### Verify {#Verify}

```xo
enum Verify {
  Full
  ChainOnly
  None
} derive Display
```

How the server's certificate is checked (std.md 27).

[Source: `std/tls.xo:9`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L9)

### Roots {#Roots}

```xo
struct Roots {}
```

Certificates a client trusts (std.md 27); a handle.

[Source: `std/tls.xo:21`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L21)

### TlsErr {#TlsErr}

```xo
struct TlsErr {
  msg: Str
  kind: TlsErrKind = TlsErrKind.Other
}
```

[Source: `std/tls.xo:23`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L23)

#### TlsErr.display {#TlsErr.display}

```xo
fn (e: TlsErr) display() -> Str
```

The message (decision 0358).

[Source: `std/tls.xo:50`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L50)

### TlsErrKind {#TlsErrKind}

```xo
enum TlsErrKind {
  Other
  RecordHeader(header: Bytes)
  CertificateVerification(certs: List[x509.Certificate], cause: x509.CertErr)
  EchRejection(retry_config_list: Bytes)
  Alert(code: Int)
}
```

Go's crypto/tls error types, for errors.As (decision 0644 T12):
RecordHeaderError (a record that is not TLS, an oversized one, one of
another version: the record's header, up to five bytes) and
CertificateVerificationError (the peer's certificates, leaf first, as
they came, and the x509 error that refused them).

[Source: `std/tls.xo:35`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L35)

### TlsCert {#TlsCert}

```xo
struct TlsCert {}
```

A certificate chain with its private key (std.md 27); a handle.
std/http's TlsCert is this type (decision 0433).

[Source: `std/tls.xo:60`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L60)

#### TlsCert.with_ocsp_staple {#TlsCert.with_ocsp_staple}

```xo
fn (c: TlsCert) with_ocsp_staple(staple: Bytes) -> TlsCert
```

The certificate with an OCSP response to staple (Go's
Certificate.OCSPStaple, decision 0644 T10): a server sends it to a
client that asks (status_request), in TLS 1.3's Certificate and as
TLS 1.2's CertificateStatus; a client reads it as
ConnState.ocsp_response. Not checked, as Go's.

[Source: `std/tls.xo:70`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L70)

#### TlsCert.with_signed_certificate_timestamps {#TlsCert.with_signed_certificate_timestamps}

```xo
fn (c: TlsCert) with_signed_certificate_timestamps(scts: List[Bytes]) -> TlsCert
```

The certificate with Signed Certificate Timestamps to send (Go's
Certificate.SignedCertificateTimestamps, RFC 6962): to a client that
asks, in TLS 1.3's Certificate and TLS 1.2's ServerHello; a client
reads them as ConnState.signed_certificate_timestamps.

[Source: `std/tls.xo:75`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L75)

#### TlsCert.leaf {#TlsCert.leaf}

```xo
fn (c: TlsCert) leaf() -> x509.Certificate?
```

The certificate's parsed leaf (Go's Certificate.Leaf, which
X509KeyPair fills since Go 1.23): cert refuses a leaf that does not
parse, so None only for a TlsCert with no chain.

[Source: `std/tls.xo:79`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L79)

#### TlsCert.chain {#TlsCert.chain}

```xo
fn (c: TlsCert) chain() -> List[x509.Certificate]
```

The certificate chain, parsed, leaf first (Go's Certificate.Certificate
as parsed certificates).

[Source: `std/tls.xo:82`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L82)

### ClientAuth {#ClientAuth}

```xo
enum ClientAuth {
  None
  Request
  RequireAny
  VerifyIfGiven
  RequireAndVerify
} derive Display
```

What a TLS server asks of a client's certificate (Go's
tls.ClientAuthType, in Go's order and meaning; decision 0433).

[Source: `std/tls.xo:86`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L86)

### TlsConn {#TlsConn}

```xo
struct TlsConn {}
```

A TLS connection (std.md 27); a handle.

[Source: `std/tls.xo:100`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L100)

#### TlsConn.handshake {#TlsConn.handshake}

```xo
fn (t: TlsConn) handshake() -> () ! NetErr uses net.dial
```

Runs the handshake now if it has not run (Go's Conn.Handshake): its
Err again on every later call when it failed; Ok on a connection
client, dial or their config forms made, which handshake at once.

[Source: `std/tls.xo:211`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L211)

#### TlsConn.err {#TlsConn.err}

```xo
fn (t: TlsConn) err() -> TlsErr?
```

The connection's first failure, typed (decision 0644 T12, Go's error
types under the Io's text): of the handshake, a read or a write; None
while there is none. A Timeout is not one: the connection stays usable.

[Source: `std/tls.xo:215`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L215)

#### TlsConn.read {#TlsConn.read}

```xo
fn (t: TlsConn) read(max: Int) -> Bytes? ! NetErr uses net.dial
```

[Source: `std/tls.xo:245`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L245)

#### TlsConn.write {#TlsConn.write}

```xo
fn (t: TlsConn) write(data: Bytes) -> () ! NetErr uses net.dial
```

[Source: `std/tls.xo:246`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L246)

#### TlsConn.close {#TlsConn.close}

```xo
fn (t: TlsConn) close()
```

[Source: `std/tls.xo:247`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L247)

#### TlsConn.set_deadline {#TlsConn.set_deadline}

```xo
fn (t: TlsConn) set_deadline(clock: Clock, at: Time?) uses clock
```

The connection's deadlines (decision 0430), Go's tls.Conn SetDeadline:
a read or write past t fails with Timeout and the connection stays
usable, mid-record included; they apply to the handshake too when set
on the Conn before `client`.

[Source: `std/tls.xo:252`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L252)

#### TlsConn.set_read_deadline {#TlsConn.set_read_deadline}

```xo
fn (t: TlsConn) set_read_deadline(clock: Clock, at: Time?) uses clock
```

[Source: `std/tls.xo:253`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L253)

#### TlsConn.set_write_deadline {#TlsConn.set_write_deadline}

```xo
fn (t: TlsConn) set_write_deadline(clock: Clock, at: Time?) uses clock
```

[Source: `std/tls.xo:254`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L254)

#### TlsConn.net_conn {#TlsConn.net_conn}

```xo
fn (t: TlsConn) net_conn() -> Conn
```

The connection under the TLS one (Go's Conn.NetConn); reading or
writing it directly breaks the TLS stream.

[Source: `std/tls.xo:257`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L257)

#### TlsConn.verify_hostname {#TlsConn.verify_hostname}

```xo
fn (t: TlsConn) verify_hostname(host: Str) -> () ! TlsErr
```

Checks the server's leaf certificate against host (Go's
Conn.VerifyHostname): Err when the chain was not verified
(`tls: handshake did not verify certificate chain`, verify None or
FakeNet) or the name does not match (x509's verify_hostname text).

[Source: `std/tls.xo:262`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L262)

#### TlsConn.local_addr {#TlsConn.local_addr}

```xo
fn (t: TlsConn) local_addr() -> Str
```

The connection's addresses (Go's Conn.LocalAddr and RemoteAddr), as
Conn's local_addr and remote_addr.

[Source: `std/tls.xo:265`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L265)

#### TlsConn.remote_addr {#TlsConn.remote_addr}

```xo
fn (t: TlsConn) remote_addr() -> Str
```

[Source: `std/tls.xo:266`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L266)

#### TlsConn.close_write {#TlsConn.close_write}

```xo
fn (t: TlsConn) close_write() -> () ! NetErr uses net.dial
```

Sends close_notify and shuts the connection's sending side (Go's
Conn.CloseWrite): the peer reads the end of the stream, reads here go
on, and a later write fails with `tls: protocol is shutdown`.

[Source: `std/tls.xo:270`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L270)

#### TlsConn.alpn {#TlsConn.alpn}

```xo
fn (t: TlsConn) alpn() -> Str
```

The protocol the server chose by ALPN, "" for none.

[Source: `std/tls.xo:272`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L272)

#### TlsConn.version {#TlsConn.version}

```xo
fn (t: TlsConn) version() -> Str
```

"TLS 1.2" or "TLS 1.3".

[Source: `std/tls.xo:274`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L274)

#### TlsConn.peer_certificates {#TlsConn.peer_certificates}

```xo
fn (t: TlsConn) peer_certificates() -> List[x509.Certificate]
```

The server's certificates as it sent them, leaf first (Go's
ConnectionState.PeerCertificates); empty without TLS (FakeNet).

[Source: `std/tls.xo:277`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L277)

#### TlsConn.state {#TlsConn.state}

```xo
fn (t: TlsConn) state() -> ConnState
```

The connection's ConnState; without TLS (FakeNet) a TLS 1.3 state
with no suite, curve or certificates.

[Source: `std/tls.xo:310`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L310)

#### TlsConn.export_keying_material {#TlsConn.export_keying_material}

```xo
fn (t: TlsConn) export_keying_material(label: Str, context: Bytes?, length: Int) -> Bytes ! TlsErr
```

Go's ConnectionState.ExportKeyingMaterial (RFC 5705; TLS 1.3's RFC
8446 7.5): length bytes of keying material for label and context
(None is Go's nil context, which TLS 1.2 tells apart from an empty
one), with Go's errors: a reserved label, a context of 64 KiB or more,
and TLS 1.2 without Extended Master Secret (decision 0644 T9).

[Source: `std/tls.xo:317`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L317)

### ClientConfig {#ClientConfig}

```xo
struct ClientConfig {
  server_name: Str = ""
  roots: Roots? = None
  verify: Verify = Verify.Full
  next_protos: List[Str] = []
  certificates: List[TlsCert] = []
  verify_peer_certificate: (fn(List[Bytes], List[List[x509.Certificate]]) -> () ! Str uses sync)? = None
  verify_connection: (fn(ConnState) -> () ! Str uses sync)? = None
  get_client_certificate: (fn(CertificateRequestInfo) -> TlsCert? ! Str uses sync)? = None
  min_version: Int = 0
  max_version: Int = 0
  cipher_suites: List[Int] = []
  curve_preferences: List[Int] = []
  key_log: (fn(Str) -> () ! Str uses sync)? = None
  session_cache: SessionCache? = None
  session_tickets_disabled: Bool = false
  encrypted_client_hello_config_list: Bytes? = None
  encrypted_client_hello_rejection_verify: (fn(ConnState) -> () ! Str)? = None
}
```

A TLS client's settings (Go's Config, the fields a client reads;
decision 0644 T6): `client` and `dial`'s named arguments plus Go's
verification and certificate hooks. A plain value: each
client_config or dial_config call reads the one it is given.

[Source: `std/tls.xo:121`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L121)

### SessionCache {#SessionCache}

```xo
struct SessionCache {}
```

A client's session cache (Go's ClientSessionCache, decision 0644
T3); a handle: the copies of a ClientConfig share its sessions.

[Source: `std/tls.xo:181`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L181)

### CertificateRequestInfo {#CertificateRequestInfo}

```xo
struct CertificateRequestInfo {
  acceptable_cas: List[Bytes]
  signature_schemes: List[Int]
  version: Int
}
```

What a server's CertificateRequest asks for (Go's
CertificateRequestInfo): the DER names of the CAs it accepts ([]:
any), the signature schemes it verifies, and the version.

[Source: `std/tls.xo:190`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L190)

#### CertificateRequestInfo.supports_certificate {#CertificateRequestInfo.supports_certificate}

```xo
fn (i: CertificateRequestInfo) supports_certificate(cert: TlsCert) -> () ! TlsErr
```

Go's SupportsCertificate: Ok when cert signs with a scheme the
request lists and one of its chain was issued by an acceptable CA.

[Source: `std/tls.xo:198`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L198)

### Dialer {#Dialer}

```xo
struct Dialer {
  config: ClientConfig
  timeout: Duration? = None
}
```

A client that dials and runs the handshake with one configuration
(Go's tls.Dialer: Config, and NetDialer's Timeout for the dial and the
handshake together). `Dialer{config: c}.dial(net, addr)` is
`dial_config(net, addr, c)`; Go's nil Config is ClientConfig's
defaults.

[Source: `std/tls.xo:224`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L224)

#### Dialer.dial {#Dialer.dial}

```xo
fn (d: Dialer) dial(net: Net, addr: Str) -> TlsConn ! NetErr uses net.dial
```

Dials addr on net and runs the handshake (Go's Dialer.Dial and
DialContext, whose cancellation is the calling task's): as
dial_config with the Dialer's config and timeout.

[Source: `std/tls.xo:234`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L234)

### ConnState {#ConnState}

```xo
struct ConnState {
  version: Int
  handshake_complete: Bool
  did_resume: Bool
  cipher_suite: Int
  curve_id: Int
  negotiated_protocol: Str
  negotiated_protocol_is_mutual: Bool = true
  server_name: Str
  peer_certificates: List[x509.Certificate]
  verified_chains: List[List[x509.Certificate]]
  signed_certificate_timestamps: List[Bytes] = []
  ocsp_response: Bytes = b""
  tls_unique: Bytes = b""
  ech_accepted: Bool = false
  hello_retry_request: Bool = false
}
```

What the handshake negotiated (Go's ConnectionState; decision 0644).
version, cipher_suite and curve_id are Go's numbers (version_name,
cipher_suite_name and curve_name give Go's texts);
negotiated_protocol is ALPN's choice ("" for none); server_name is the
name the client asked for. verified_chains holds the chains the
verification built (a client's of the server's chain under
Verify.Full, a server's of a client certificate), empty when nothing
was verified. The fields after verified_chains are
filled by later pieces of decision 0644 and are empty until then.

[Source: `std/tls.xo:288`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L288)

### CipherSuite {#CipherSuite}

```xo
struct CipherSuite {
  id: Int
  name: Str
  supported_versions: List[Int]
  insecure: Bool
}
```

A cipher suite (Go's tls.CipherSuite).

[Source: `std/tls.xo:351`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L351)

### ServerConfig {#ServerConfig}

```xo
struct ServerConfig {
  certificates: List[TlsCert]
  next_protos: List[Str] = []
  client_auth: ClientAuth = ClientAuth.None
  client_cas: Roots? = None
  min_version: Int = 0
  max_version: Int = 0
  cipher_suites: List[Int] = []
  curve_preferences: List[Int] = []
  verify_peer_certificate: (fn(List[Bytes], List[List[x509.Certificate]]) -> () ! Str uses sync)? = None
  verify_connection: (fn(ConnState) -> () ! Str uses sync)? = None
  get_certificate: (fn(ClientHelloInfo) -> TlsCert? ! Str uses sync)? = None
  get_config_for_client: (fn(ClientHelloInfo) -> ServerConfig? ! Str uses sync)? = None
  key_log: (fn(Str) -> () ! Str uses sync)? = None
  session_tickets_disabled: Bool = false
  session_ticket_keys: List[TicketKey] = []
  encrypted_client_hello_keys: List[EchKey] = []
  get_encrypted_client_hello_keys: (fn(ClientHelloInfo) -> List[EchKey] ! Str)? = None
}
```

A TLS server's settings (Go's Config, the fields a server reads;
decision 0644). A plain value: each tls.server call reads the one it
is given.

[Source: `std/tls.xo:381`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L381)

### EchKey {#EchKey}

```xo
struct EchKey {
  config: Bytes
  private_key: Bytes
  send_as_retry: Bool = false
}
```

A server's ECH key (Go's EncryptedClientHelloKey): an ECHConfig
(its whole encoding, as in an ECHConfigList), the HPKE private key of
its KEM, and whether the config is a retry config.

[Source: `std/tls.xo:443`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L443)

### TicketKey {#TicketKey}

```xo
struct TicketKey {}
```

A session ticket key (Go's SetSessionTicketKeys key, decision 0644
T4); a handle.

[Source: `std/tls.xo:451`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L451)

### ClientHelloInfo {#ClientHelloInfo}

```xo
struct ClientHelloInfo {
  cipher_suites: List[Int]
  server_name: Str
  supported_curves: List[Int]
  supported_points: List[Int]
  signature_schemes: List[Int]
  supported_protos: List[Str]
  supported_versions: List[Int]
  extensions: List[Int]
  hello_retry_request: Bool = false
  local_addr: Str
  remote_addr: Str
}
```

What a client's ClientHello offers (Go's ClientHelloInfo; decision
0644 T5): its cipher suites, server name (SNI; "" for none), curves
and point formats, signature schemes, ALPN protocols, versions and
the extension types in order, with the connection's addresses.

[Source: `std/tls.xo:462`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L462)

#### ClientHelloInfo.supports_certificate {#ClientHelloInfo.supports_certificate}

```xo
fn (i: ClientHelloInfo) supports_certificate(cert: TlsCert) -> () ! TlsErr
```

Go's ClientHelloInfo.SupportsCertificate under Go's default settings:
Ok when cert can serve this client (a common version, the server name,
a signature scheme, and for TLS 1.2 an ECDHE curve and a suite for its
key), else Go's reason.

[Source: `std/tls.xo:483`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L483)

### TlsServerConn {#TlsServerConn}

```xo
struct TlsServerConn {}
```

The server side of a TLS connection (Go's tls.Server's Conn; decision
0644): its reads and writes are `net.listen`. A handle.

[Source: `std/tls.xo:487`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L487)

#### TlsServerConn.handshake {#TlsServerConn.handshake}

```xo
fn (t: TlsServerConn) handshake() -> () ! NetErr uses net.listen
```

Runs the handshake now if it has not run (Go's Conn.Handshake): its
Err again on every later call when it failed; `Timeout` past the
connection's deadline. With no certificate:
`tls: no certificates configured`.

[Source: `std/tls.xo:497`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L497)

#### TlsServerConn.err {#TlsServerConn.err}

```xo
fn (t: TlsServerConn) err() -> TlsErr?
```

The connection's first failure, typed, as TlsConn's err() (decision
0644 T12): a client certificate that does not verify is
CertificateVerification, a client that does not speak TLS RecordHeader.

[Source: `std/tls.xo:501`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L501)

#### TlsServerConn.read {#TlsServerConn.read}

```xo
fn (t: TlsServerConn) read(max: Int) -> Bytes? ! NetErr uses net.listen
```

At most max bytes after the handshake; None when the client closed.

[Source: `std/tls.xo:503`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L503)

#### TlsServerConn.write {#TlsServerConn.write}

```xo
fn (t: TlsServerConn) write(data: Bytes) -> () ! NetErr uses net.listen
```

[Source: `std/tls.xo:504`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L504)

#### TlsServerConn.close {#TlsServerConn.close}

```xo
fn (t: TlsServerConn) close()
```

Sends close_notify (after a handshake) and closes the connection.

[Source: `std/tls.xo:506`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L506)

#### TlsServerConn.close_write {#TlsServerConn.close_write}

```xo
fn (t: TlsServerConn) close_write() -> () ! NetErr uses net.listen
```

As TlsConn's close_write.

[Source: `std/tls.xo:508`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L508)

#### TlsServerConn.set_deadline {#TlsServerConn.set_deadline}

```xo
fn (t: TlsServerConn) set_deadline(clock: Clock, at: Time?) uses clock
```

[Source: `std/tls.xo:509`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L509)

#### TlsServerConn.set_read_deadline {#TlsServerConn.set_read_deadline}

```xo
fn (t: TlsServerConn) set_read_deadline(clock: Clock, at: Time?) uses clock
```

[Source: `std/tls.xo:510`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L510)

#### TlsServerConn.set_write_deadline {#TlsServerConn.set_write_deadline}

```xo
fn (t: TlsServerConn) set_write_deadline(clock: Clock, at: Time?) uses clock
```

[Source: `std/tls.xo:511`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L511)

#### TlsServerConn.state {#TlsServerConn.state}

```xo
fn (t: TlsServerConn) state() -> ConnState
```

What the handshake negotiated; before it ran, handshake_complete is
false and the rest empty. peer_certificates are the client's,
verified_chains the chains that verified them.

[Source: `std/tls.xo:515`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L515)

#### TlsServerConn.export_keying_material {#TlsServerConn.export_keying_material}

```xo
fn (t: TlsServerConn) export_keying_material(label: Str, context: Bytes?, length: Int) -> Bytes ! TlsErr
```

As TlsConn's (decision 0644 T9).

[Source: `std/tls.xo:517`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L517)

#### TlsServerConn.local_addr {#TlsServerConn.local_addr}

```xo
fn (t: TlsServerConn) local_addr() -> Str
```

[Source: `std/tls.xo:518`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L518)

#### TlsServerConn.remote_addr {#TlsServerConn.remote_addr}

```xo
fn (t: TlsServerConn) remote_addr() -> Str
```

[Source: `std/tls.xo:519`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L519)

#### TlsServerConn.net_conn {#TlsServerConn.net_conn}

```xo
fn (t: TlsServerConn) net_conn() -> ServerConn
```

The connection under the TLS one (Go's Conn.NetConn).

[Source: `std/tls.xo:521`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L521)

### TlsListener {#TlsListener}

```xo
struct TlsListener {}
```

A listener whose connections are TLS servers (Go's tls.Listen and
NewListener). A handle.

[Source: `std/tls.xo:525`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L525)

#### TlsListener.accept {#TlsListener.accept}

```xo
fn (l: TlsListener) accept() -> TlsServerConn ! NetErr uses net.listen
```

The next connection, its handshake not yet run (Go's: so one slow
client does not hold up the accept loop).

[Source: `std/tls.xo:534`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L534)

#### TlsListener.addr {#TlsListener.addr}

```xo
fn (l: TlsListener) addr() -> Str
```

[Source: `std/tls.xo:535`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L535)

#### TlsListener.close {#TlsListener.close}

```xo
fn (l: TlsListener) close()
```

[Source: `std/tls.xo:536`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L536)

### QuicEncryptionLevel {#QuicEncryptionLevel}

```xo
enum QuicEncryptionLevel {
  Initial
  Early
  Handshake
  Application
}
```

Go's QUICEncryptionLevel.

[Source: `std/tls.xo:545`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L545)

#### QuicEncryptionLevel.display {#QuicEncryptionLevel.display}

```xo
fn (l: QuicEncryptionLevel) display() -> Str
```

Go's String: "Initial", "Early", "Handshake", "Application".

[Source: `std/tls.xo:553`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L553)

### QuicEventKind {#QuicEventKind}

```xo
enum QuicEventKind {
  NoEvent
  SetReadSecret
  SetWriteSecret
  WriteData
  TransportParameters
  TransportParametersRequired
  RejectedEarlyData
  HandshakeDone
  ResumeSession
  StoreSession
  ErrorEvent
}
```

Go's QUICEventKind.

[Source: `std/tls.xo:556`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L556)

### QuicEvent {#QuicEvent}

```xo
struct QuicEvent {
  kind: QuicEventKind
  level: QuicEncryptionLevel = QuicEncryptionLevel.Initial
  data: Bytes = b""
  suite: Int = 0
  err: TlsErr? = None
}
```

Go's QUICEvent: kind, and the fields that kind sets.

[Source: `std/tls.xo:582`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L582)

### QuicConn {#QuicConn}

```xo
struct QuicConn {}
```

A QUIC connection's TLS side (Go's QUICConn); a handle. Its methods are
not for concurrent use, as Go's.

[Source: `std/tls.xo:592`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L592)

#### QuicConn.start {#QuicConn.start}

```xo
fn (q: QuicConn) start() -> () ! TlsErr
```

Starts the handshake (Go's Start): a client's ClientHello is then in
next_event. Err when called twice (`tls: Start called more than
once`), or when min_version is below TLS 1.3 (`tls: Config MinVersion
must be at least TLS 1.3`). Cancelling the task stops a handshake
waiting in a hook.

[Source: `std/tls.xo:607`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L607)

#### QuicConn.next_event {#QuicConn.next_event}

```xo
fn (q: QuicConn) next_event() -> QuicEvent
```

The next event (Go's NextEvent); NoEvent when there is none.

[Source: `std/tls.xo:610`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L610)

#### QuicConn.handle_data {#QuicConn.handle_data}

```xo
fn (q: QuicConn) handle_data(level: QuicEncryptionLevel, data: Bytes) -> () ! TlsErr
```

Handshake bytes the peer sent at level in CRYPTO frames, in order;
any split (Go's HandleData). A handshake message too large, or data at
a level that has no read secret yet, is an error.

[Source: `std/tls.xo:615`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L615)

#### QuicConn.send_session_ticket {#QuicConn.send_session_ticket}

```xo
fn (q: QuicConn) send_session_ticket(early_data: Bool = false, extra: List[Bytes] = []) -> () ! TlsErr
```

A server's session ticket, after HandshakeDone, once (Go's
SendSessionTicket); early_data marks it as accepting 0-RTT data and
extra is carried in it.

[Source: `std/tls.xo:620`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L620)

#### QuicConn.set_transport_parameters {#QuicConn.set_transport_parameters}

```xo
fn (q: QuicConn) set_transport_parameters(params: Bytes)
```

The transport parameters to send (Go's SetTransportParameters), before
start or on TransportParametersRequired; empty is valid.

[Source: `std/tls.xo:624`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L624)

#### QuicConn.state {#QuicConn.state}

```xo
fn (q: QuicConn) state() -> ConnState
```

What the handshake negotiated (Go's ConnectionState).

[Source: `std/tls.xo:627`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L627)

#### QuicConn.close {#QuicConn.close}

```xo
fn (q: QuicConn) close() -> () ! TlsErr
```

Ends the connection (Go's Close); a handshake in progress stops.

[Source: `std/tls.xo:630`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L630)

## Functions

### roots {#roots}

```xo
fn roots(pem: Bytes) -> Roots ! TlsErr
```

Parses the CERTIFICATE blocks of a PEM text, as http's with_roots.

[Source: `std/tls.xo:53`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L53)

### roots_of {#roots_of}

```xo
fn roots_of(certs: List[x509.Certificate]) -> Roots ! TlsErr
```

Roots of parsed certificates (std/x509), as roots does of a PEM text.

[Source: `std/tls.xo:56`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L56)

### cert {#cert}

```xo
fn cert(cert_pem: Bytes, key_pem: Bytes) -> TlsCert ! TlsErr
```

Parses a PEM certificate chain and its PEM private key (Go's
tls.X509KeyPair), as http.tls_cert.

[Source: `std/tls.xo:64`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L64)

### client {#client}

```xo
fn client(c: Conn, host: Str, roots: Roots? = None, verify: Verify = Verify.Full, alpn: List[Str] = [], cert: TlsCert? = None, verify_conn: (fn(List[x509.Certificate]) -> () ! Str)? = None, min_version: Int = 0, max_version: Int = 0, cipher_suites: List[Int] = [], curve_preferences: List[Int] = []) -> TlsConn ! NetErr uses net.dial
```

Runs a TLS client handshake on c, which belongs to the result from
then on (std.md 27). cert is the certificate presented when the
server asks for one (decision 0433). min_version and max_version are
Go's MinVersion and MaxVersion (VERSION_TLS12, VERSION_TLS13; 0: TLS
1.2 and 1.3); cipher_suites are the TLS 1.2 suites offered and
curve_preferences the key exchanges, each in Go's order whatever the
list's ([]: Go's defaults; decision 0644 T7).

[Source: `std/tls.xo:109`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L109)

### dial {#dial}

```xo
fn dial(net: Net, addr: Str, server_name: Str = "", roots: Roots? = None, verify: Verify = Verify.Full, alpn: List[Str] = [], cert: TlsCert? = None, verify_conn: (fn(List[x509.Certificate]) -> () ! Str)? = None, timeout: Duration? = None, min_version: Int = 0, max_version: Int = 0, cipher_suites: List[Int] = [], curve_preferences: List[Int] = []) -> TlsConn ! NetErr uses net.dial
```

Dials addr on net and runs `client` on the connection (Go's tls.Dial
and DialWithDialer): server_name defaults to addr's host (an IPv6
literal's brackets dropped). timeout, when given, bounds the dial and
the handshake together (Go's Dialer.Timeout); the connection's
deadlines are clear again in the result. The other arguments are
client's.

[Source: `std/tls.xo:116`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L116)

### lru_session_cache {#lru_session_cache}

```xo
fn lru_session_cache(capacity: Int) -> SessionCache
```

Go's NewLRUClientSessionCache: at most capacity sessions (below 1,
Go's 64), the least recently used replaced first.

[Source: `std/tls.xo:185`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L185)

### client_config {#client_config}

```xo
fn client_config(c: Conn, config: ClientConfig) -> TlsConn ! NetErr uses net.dial
```

The TLS client on connection c with config (Go's tls.Client and
Handshake): as client, with ClientConfig's hooks.

[Source: `std/tls.xo:202`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L202)

### client_conn {#client_conn}

```xo
fn client_conn(c: Conn, config: ClientConfig) -> TlsConn
```

A client on c under config that has not handshaked (Go's tls.Client):
the handshake runs at the first handshake, read or write, under the
connection's deadlines, and its failure is the connection's err()
(decision 0644 T12).

[Source: `std/tls.xo:207`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L207)

### dial_config {#dial_config}

```xo
fn dial_config(net: Net, addr: Str, config: ClientConfig, timeout: Duration? = None) -> TlsConn ! NetErr uses net.dial
```

Dials addr on net and runs client_config (Go's tls.Dial,
DialWithDialer with Timeout): as dial.

[Source: `std/tls.xo:218`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L218)

### load_cert {#load_cert}

```xo
fn load_cert(fs: Fs, cert_file: Str, key_file: Str) -> TlsCert ! TlsErr uses fs.read
```

Reads a PEM certificate chain and its PEM private key from two files
(Go's tls.LoadX509KeyPair); a file that cannot be read is the Err's
text, as `open NAME: ...`.

[Source: `std/tls.xo:238`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L238)

### pin_sha1 {#pin_sha1}

```xo
fn pin_sha1(pin: Str) -> fn(List[x509.Certificate]) -> () ! Str ! Str
```

A verify_conn function (also Client.with_verify_conn's) that accepts a server whose leaf certificate's DER has the
SHA-1 digest pin (hex, colons and spaces ignored; Service Fabric's thumbprint), compared in constant time; the
text of a bad pin is the Err of the call.

[Source: `std/tls.xo:242`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L242)

### pin_sha256 {#pin_sha256}

```xo
fn pin_sha256(pin: Str) -> fn(List[x509.Certificate]) -> () ! Str ! Str
```

Like pin_sha1, over SHA-256.

[Source: `std/tls.xo:244`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L244)

### cipher_suites {#cipher_suites}

```xo
fn cipher_suites() -> List[CipherSuite]
```

The suites Xo implements that are not insecure, in Go's
tls.CipherSuites order.

[Source: `std/tls.xo:360`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L360)

### insecure_cipher_suites {#insecure_cipher_suites}

```xo
fn insecure_cipher_suites() -> List[CipherSuite]
```

The insecure suites Xo implements (Go's tls.InsecureCipherSuites);
Xo implements none, so it is empty: Go's RC4, 3DES, CBC-SHA256 and
RSA key exchange suites are not offered or accepted.

[Source: `std/tls.xo:365`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L365)

### cipher_suite_name {#cipher_suite_name}

```xo
fn cipher_suite_name(id: Int) -> Str
```

Go's tls.CipherSuiteName: the suite's name, `0x%04X` for one Go does
not name.

[Source: `std/tls.xo:369`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L369)

### version_name {#version_name}

```xo
fn version_name(version: Int) -> Str
```

Go's tls.VersionName: `TLS 1.3`, `TLS 1.2`, ..., `0x%04X` otherwise.

[Source: `std/tls.xo:372`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L372)

### curve_name {#curve_name}

```xo
fn curve_name(id: Int) -> Str
```

Go's CurveID.String: `X25519`, `CurveP256`, `X25519MLKEM768`, ...,
`CurveID(N)` otherwise.

[Source: `std/tls.xo:376`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L376)

### ticket_key {#ticket_key}

```xo
fn ticket_key(key: Bytes) -> TicketKey ! TlsErr
```

A ticket key of 32 bytes, from a secret source (rand, or a secret
shared by servers that resume each other's sessions); any other
length is an error.

[Source: `std/tls.xo:456`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L456)

### server {#server}

```xo
fn server(c: ServerConn, config: ServerConfig) -> TlsServerConn
```

The TLS server on connection c, which belongs to the result from then
on (Go's tls.Server): the handshake runs at the first handshake, read,
write or close_write, under the connection's deadlines.

[Source: `std/tls.xo:492`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L492)

### listen {#listen}

```xo
fn listen(net: Net, addr: Str, config: ServerConfig) -> TlsListener ! NetErr uses net.listen
```

Listens on addr (Go's tls.Listen). Err when config has no certificate
(`tls: neither Certificates, GetCertificate, nor GetConfigForClient set
in Config`) or the listen fails.

[Source: `std/tls.xo:529`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L529)

### new_listener {#new_listener}

```xo
fn new_listener(l: Listener, config: ServerConfig) -> TlsListener
```

l's connections as TLS servers (Go's tls.NewListener).

[Source: `std/tls.xo:531`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L531)

### quic_client {#quic_client}

```xo
fn quic_client(config: ClientConfig) -> QuicConn
```

A client (Go's QUICClient). config's min_version must be
VERSION_TLS13 (RFC 9001 4.2; start refuses less, as Go), and
next_protos should be set: QUIC requires ALPN.

[Source: `std/tls.xo:597`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L597)

### quic_server {#quic_server}

```xo
fn quic_server(config: ServerConfig) -> QuicConn
```

A server (Go's QUICServer).

[Source: `std/tls.xo:600`](https://github.com/xo-lang/xo/blob/main/std/tls.xo#L600)
