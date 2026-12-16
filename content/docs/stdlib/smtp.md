---
title: "std/smtp"
linkTitle: "smtp"
description: "Go's net/smtp SendMail as one call: STARTTLS through std/tls, PLAIN and CRAM-MD5, Go's checks and texts."
toc: true
module: "std/smtp"
source: "https://github.com/xo-lang/xo/blob/main/std/smtp.xo"
generated: "scripts/sync-content.py from `xo doc std/smtp`; edit the doc comments in the Xo repo, not this file"
---
25 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`SmtpErr`](#SmtpErr)
  - method [`SmtpErr.display`](#SmtpErr.display)
- type [`Auth`](#Auth)
- type [`Security`](#Security)
- fn [`send`](#send)
- fn [`check`](#check)

## Types

### SmtpErr {#SmtpErr}

```xo
pub struct SmtpErr {
  pub code: Int
  pub msg: Str
}
```

A failed send: the server's reply code and text (`550 5.1.1 no such
user`), or code 0 for an error found before or outside a reply (a
connection error, a CR or LF in an address, `smtp: server doesn't
support STARTTLS`).

[Source: `std/smtp.xo:23`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L23)

#### SmtpErr.display {#SmtpErr.display}

```xo
pub fn (e: SmtpErr) display() -> Str
```

`CODE "MSG"` (net/textproto's Error, which quotes MSG since Go 1.26.2),
or MSG alone for code 0 (decision 0358).

[Source: `std/smtp.xo:34`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L34)

### Auth {#Auth}

```xo
pub enum Auth {
  None
  Plain(user: Str, password: Secret[Str])
  CramMd5(user: Str, secret: Secret[Str])
}
```

How the client authenticates (net/smtp PlainAuth, CRAMMD5Auth).

[Source: `std/smtp.xo:45`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L45)

### Security {#Security}

```xo
pub enum Security {
  StartTls
  Tls
  None
} derive Display
```

The connection's protection (decision 0290): `StartTls` requires the
server's STARTTLS (the default); `Tls` is implicit TLS from the first
byte (port 465); `None` sends in plain text, allowed only to a
loopback host.

[Source: `std/smtp.xo:55`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L55)

## Functions

### send {#send}

```xo
pub fn send(net: Net, addr: Str, from: Str, to: List[Str], msg: Bytes, auth: Auth = Auth.None, security: Security = Security.StartTls, roots: Bytes = b"", hello: Str = "localhost") -> () ! SmtpErr uses net.dial
```

Sends msg (the message's bytes: headers, a blank line, the body; CRLF
or LF line endings) from `from` to every address of `to` through the
server at addr (`host:port`), as net/smtp.SendMail: the greeting,
EHLO (HELO when refused), STARTTLS with the server's name verified
(against roots, a PEM bundle, when given; else the system roots), AUTH,
MAIL FROM, RCPT TO for each, DATA (dot stuffed, CRLF), QUIT.

[Source: `std/smtp.xo:67`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L67)

### check {#check}

```xo
pub fn check(net: Net, addr: Str, auth: Auth = Auth.None, security: Security = Security.StartTls, roots: Bytes = b"", hello: Str = "localhost") -> () ! SmtpErr uses net.dial
```

Checks what `send` checks about the server at addr without sending a
message: the greeting, EHLO (HELO when refused), STARTTLS (with the
host name verified as in send), AUTH when auth is not None, and QUIT.
The arguments and their checks are send's; no MAIL, RCPT or DATA is
sent. (Go's net/smtp Client.Auth then Quit, without a Mail call.)

[Source: `std/smtp.xo:84`](https://github.com/xo-lang/xo/blob/main/std/smtp.xo#L84)
