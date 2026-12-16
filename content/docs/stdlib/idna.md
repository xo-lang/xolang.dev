---
title: "std/idna"
linkTitle: "idna"
description: "Internationalised domain names as in golang.org/x/net/idna: UTS 46 mapping and validation, RFC 3492 punycode, the joiner, hyphen and Bidi rules, for Unicode 15.0.0."
toc: true
module: "std/idna"
source: "https://github.com/xo-lang/xo/blob/main/std/idna.xo"
generated: "scripts/sync-content.py from `xo doc std/idna`; edit the doc comments in the Xo repo, not this file"
---
97 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`IdnaErr`](#IdnaErr)
  - method [`IdnaErr.display`](#IdnaErr.display)
- type [`Profile`](#Profile)
- fn [`unicode_version`](#unicode_version)
- fn [`to_ascii`](#to_ascii)
- fn [`to_unicode`](#to_unicode)

## Types

### IdnaErr {#IdnaErr}

```xo
pub struct IdnaErr {
  pub code: Str
  pub msg: Str
}
```

Why a name was rejected. `code` is the UTS 46 status code x/net/idna
reports (`P1` a disallowed rune, `V2` and `V3` hyphens, `C` a joiner, `B`
the Bidi rule, `A3` and `P4` punycode, `A4` length, ...) and `msg` its text,
for example `idna: invalid label "-a"`.

[Source: `std/idna.xo:20`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L20)

#### IdnaErr.display {#IdnaErr.display}

```xo
pub fn (e: IdnaErr) display() -> Str
```

[Source: `std/idna.xo:25`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L25)

### Profile {#Profile}

```xo
pub enum Profile {
  Lookup
  Registration
  Display
  Punycode
}
```

x/net/idna's profiles.

[Source: `std/idna.xo:28`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L28)

## Functions

### unicode_version {#unicode_version}

```xo
pub fn unicode_version() -> Str
```

The Unicode version of the tables (`15.0.0`).

[Source: `std/idna.xo:43`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L43)

### to_ascii {#to_ascii}

```xo
pub fn to_ascii(domain: Str, p: Profile = Profile.Lookup) -> Str ! IdnaErr
```

The ASCII form of a domain name: each label that is not ASCII becomes
`xn--` and its punycode.

[Source: `std/idna.xo:47`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L47)

### to_unicode {#to_unicode}

```xo
pub fn to_unicode(domain: Str, p: Profile = Profile.Lookup) -> Str ! IdnaErr
```

The Unicode form of a domain name: each `xn--` label decoded.

[Source: `std/idna.xo:56`](https://github.com/xo-lang/xo/blob/main/std/idna.xo#L56)
