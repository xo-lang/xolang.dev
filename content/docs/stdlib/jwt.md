---
title: "std/jwt"
linkTitle: "jwt"
description: "JSON Web Tokens in the JWS compact form (RFC 7515, RFC 7519) on std/crypto, with golang-jwt/jwt v5's checks."
toc: true
module: "std/jwt"
source: "https://github.com/xo-lang/xo/blob/main/std/jwt.xo"
generated: "scripts/sync-content.py from `xo doc std/jwt`; edit the doc comments in the Xo repo, not this file"
---
47 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Alg`](#Alg)
- type [`Key`](#Key)
- type [`Header`](#Header)
- type [`Options`](#Options)
- type [`JwtErr`](#JwtErr)
  - method [`JwtErr.display`](#JwtErr.display)
- type [`KeyAlg`](#KeyAlg)
- type [`Enc`](#Enc)
- type [`JweKey`](#JweKey)
- type [`JweOptions`](#JweOptions)
- type [`JweHeader`](#JweHeader)
- fn [`sign`](#sign)
- fn [`verify_with`](#verify_with)
- fn [`verify`](#verify)
- fn [`peek_header`](#peek_header)
- fn [`jwks`](#jwks)
- fn [`encrypt`](#encrypt)
- fn [`decrypt`](#decrypt)
- fn [`peek_jwe_header`](#peek_jwe_header)

## Types

### Alg {#Alg}

```xo
pub enum Alg {
  HS256
  HS384
  HS512
  RS256
  RS384
  RS512
  PS256
  PS384
  PS512
  ES256
  ES384
  ES512
  EdDSA
}
```

The signature algorithms (RFC 7518 3.1). There is no `none`.

[Source: `std/jwt.xo:18`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L18)

### Key {#Key}

```xo
pub enum Key {
  Hmac(secret: Secret[Bytes])
  Public(key: crypto.PublicKey)
  Private(key: crypto.PrivateKey)
}
```

A key. `Hmac` for HS*, a public key (or a private key, whose public
half verifies) for RS*, PS*, ES* and EdDSA, a private key to sign them.

[Source: `std/jwt.xo:36`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L36)

### Header {#Header}

```xo
pub struct Header {
  pub alg: Alg
  pub kid: Str?
  pub typ: Str?
  pub extra: Map[Str, Str] = {}
  pub x5c: List[Str] = []
}
```

The protected header: `alg`, and the optional `kid` and `typ`. `extra`
holds the other string fields (`x5t#S256`, `jku`, ...) and `x5c` the
certificate chain of RFC 7515 4.1.6 (standard base64 DER, leaf first);
fields of other types are not kept.

[Source: `std/jwt.xo:46`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L46)

### Options {#Options}

```xo
pub struct Options {
  pub algs: List[Alg]
  pub now: Time
  pub leeway: Duration = 0s
  pub issuer: Str? = None
  pub audience: Str? = None
  pub all_audiences: List[Str] = []
  pub subject: Str? = None
  pub require_exp: Bool = true
  pub require_nbf: Bool = false
  pub check_iat: Bool = false
  pub max_age: Duration? = None
  pub max_size: Int = 16384
}
```

What a verification requires. `algs` has no default: the token's own
`alg` is only matched against it.

[Source: `std/jwt.xo:56`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L56)

### JwtErr {#JwtErr}

```xo
pub open enum JwtErr {
  Malformed(msg: Str)
  Alg(msg: Str)
  Signature
  Expired(at: Time)
  NotYetValid(at: Time)
  Issuer
  Audience
  Subject
  Claim(msg: Str)
  Key(msg: Str)
  Decrypt
}
```

[Source: `std/jwt.xo:78`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L78)

#### JwtErr.display {#JwtErr.display}

```xo
pub fn (e: JwtErr) display() -> Str
```

[Source: `std/jwt.xo:102`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L102)

### KeyAlg {#KeyAlg}

```xo
pub enum KeyAlg {
  Dir
  A128KW
  A192KW
  A256KW
  A128GCMKW
  A192GCMKW
  A256GCMKW
  RsaOaep
  RsaOaep256
  Pbes2Hs256A128KW
  Pbes2Hs384A192KW
  Pbes2Hs512A256KW
  EcdhEs
  EcdhEsA128KW
  EcdhEsA192KW
  EcdhEsA256KW
} derive Eq
```

How the content key travels (RFC 7518 4.1): `Dir` the key itself;
AES key wrap; AES-GCM key wrap; RSA-OAEP with SHA-1 or SHA-256;
PBES2 from a password; ECDH-ES on P-256, P-384 or P-521, alone or
with AES key wrap.

[Source: `std/jwt.xo:660`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L660)

### Enc {#Enc}

```xo
pub enum Enc {
  A128CbcHs256
  A192CbcHs384
  A256CbcHs512
  A128Gcm
  A192Gcm
  A256Gcm
} derive Eq
```

The content encryption (RFC 7518 5.1).

[Source: `std/jwt.xo:680`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L680)

### JweKey {#JweKey}

```xo
pub enum JweKey {
  Symmetric(key: Secret[Bytes])
  Password(password: Secret[Str])
  Public(key: crypto.PublicKey)
  Private(key: crypto.PrivateKey)
}
```

A JWE key: `Symmetric` for Dir, the AES and AES-GCM key wraps (16, 24
or 32 bytes as the algorithm says; Dir: the content key's size);
`Password` for PBES2; a public key to encrypt and a private key to
decrypt for RSA-OAEP (RSA) and ECDH-ES (an ECDSA key of P-256, P-384
or P-521).

[Source: `std/jwt.xo:694`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L694)

### JweOptions {#JweOptions}

```xo
pub struct JweOptions {
  pub kid: Str? = None
  pub typ: Str? = None
  pub cty: Str? = None
  pub deflate: Bool = false
  pub p2c: Int = 600000
}
```

What `encrypt` adds to the protected header and how it keys PBES2.

[Source: `std/jwt.xo:702`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L702)

### JweHeader {#JweHeader}

```xo
pub struct JweHeader {
  pub alg: KeyAlg
  pub enc: Enc
  pub kid: Str?
  pub typ: Str?
  pub cty: Str?
  pub zip: Bool
}
```

The protected header of a JWE, unverified.

[Source: `std/jwt.xo:715`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L715)

## Functions

### sign {#sign}

```xo
pub fn sign[T: Json](r: Rand, alg: Alg, key: Key, claims: T, kid: Str? = None, header: Map[Str, Str] = {}, x5c: List[Str] = []) -> Str ! JwtErr uses rand
```

The compact token of claims (any `derive Json` value that encodes as an
object), signed with key; `r` is the randomness of RSA-PSS and ECDSA.
`header` adds string fields to the protected header (`x5t#S256` for an
Azure client assertion) and `x5c` its certificate chain; they follow
`alg`, `kid` and `typ` in order of name, and a name of those, `x5c` in
`header`, or `crit` is JwtErr.Malformed.

[Source: `std/jwt.xo:124`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L124)

### verify_with {#verify_with}

```xo
pub fn verify_with[T: Json](token: Str, key: Key, opts: Options) -> T ! JwtErr
```

Verifies token with one key and returns its claims decoded as T, after
checking the registered claims against opts.

[Source: `std/jwt.xo:190`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L190)

### verify {#verify}

```xo
pub fn verify[T: Json](token: Str, keys: fn(Header) -> Key ! JwtErr, opts: Options) -> T ! JwtErr
```

The same with the key chosen from the verified-so-far header (its
`kid`), for key rotation; the function returns JwtErr.Key for an
unknown kid.

[Source: `std/jwt.xo:197`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L197)

### peek_header {#peek_header}

```xo
pub fn peek_header(token: Str) -> Header ! JwtErr
```

The header of token, unverified: for routing by `kid`, never to decide anything.

[Source: `std/jwt.xo:238`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L238)

### jwks {#jwks}

```xo
pub fn jwks(set: Str) -> Map[Str, Key] ! JwtErr
```

The keys of an RFC 7517 key set by `kid` (public keys only).

[Source: `std/jwt.xo:247`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L247)

### encrypt {#encrypt}

```xo
pub fn encrypt(r: Rand, alg: KeyAlg, enc: Enc, key: JweKey, payload: Bytes, opts: JweOptions = JweOptions{}) -> Str ! JwtErr uses rand
```

The compact JWE of payload (go-jose's Encrypter with one recipient and
CompactSerialize): a new content key from r (none for Dir and
ECDH-ES, whose key is agreed), carried by alg, then payload sealed by
enc with a new IV. A key that does not fit alg (kind or size) is
JwtErr.Alg.

[Source: `std/jwt.xo:729`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L729)

### decrypt {#decrypt}

```xo
pub fn decrypt(token: Str, key: JweKey, algs: List[KeyAlg], encs: List[Enc], max_size: Int = 262144) -> Bytes ! JwtErr
```

The payload of a compact JWE (go-jose's ParseEncryptedCompact, then
Decrypt): its `alg` must be in algs and its `enc` in encs (JwtErr.Alg
otherwise), and `crit` is refused; then every failure of the key or
the content, whatever it was, is JwtErr.Decrypt. A `zip: DEF` payload
is inflated to at most max(250000, 10 times its size) bytes, as
go-jose does.

[Source: `std/jwt.xo:853`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L853)

### peek_jwe_header {#peek_jwe_header}

```xo
pub fn peek_jwe_header(token: Str) -> JweHeader ! JwtErr
```

The protected header of a compact JWE, not decrypted: to choose a key.

[Source: `std/jwt.xo:911`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L911)
