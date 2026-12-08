---
title: "std/jwt"
linkTitle: "jwt"
description: "JSON Web Tokens in the JWS compact form (RFC 7515, RFC 7519) on std/crypto, with golang-jwt/jwt v5's checks."
toc: true
module: "std/jwt"
source: "https://github.com/xo-lang/xo/blob/main/std/jwt.xo"
generated: "scripts/sync-content.py from `xo doc std/jwt`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`NS`](#NS)
- const [`DATE_MAX`](#DATE_MAX)
- const [`KEY_ALGS`](#KEY_ALGS)
- const [`ENCS`](#ENCS)
- const [`KW_IV`](#KW_IV)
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
- fn [`alg_name`](#alg_name)
- fn [`alg_of`](#alg_of)
- fn [`hash_of`](#hash_of)
- fn [`key_misfit`](#key_misfit)
- fn [`b64`](#b64)
- fn [`public_of`](#public_of)
- fn [`b64url_ok`](#b64url_ok)
- fn [`malformed`](#malformed)
- fn [`segment_object`](#segment_object)
- fn [`header_of`](#header_of)
- fn [`numeric_date`](#numeric_date)
- fn [`date_time`](#date_time)
- fn [`before`](#before)
- fn [`string_claim`](#string_claim)
- fn [`check_claims`](#check_claims)
- fn [`signature_ok`](#signature_ok)
- fn [`encrypt`](#encrypt)
- fn [`decrypt`](#decrypt)
- fn [`peek_jwe_header`](#peek_jwe_header)
- fn [`jwe_header_of`](#jwe_header_of)
- fn [`str_field`](#str_field)
- fn [`unwrap_cek`](#unwrap_cek)
- fn [`b64_field`](#b64_field)
- fn [`symmetric_of`](#symmetric_of)
- fn [`wrap_size`](#wrap_size)
- fn [`check_size`](#check_size)
- fn [`ec_curve_of`](#ec_curve_of)
- fn [`key_alg_name`](#key_alg_name)
- fn [`key_alg_of`](#key_alg_of)
- fn [`enc_name`](#enc_name)
- fn [`enc_of`](#enc_of)
- fn [`enc_key_size`](#enc_key_size)
- fn [`is_gcm`](#is_gcm)
- fn [`gcm_key`](#gcm_key)
- fn [`obj`](#obj)
- fn [`sorted_obj`](#sorted_obj)
- fn [`content_seal`](#content_seal)
- fn [`cbc_tag`](#cbc_tag)
- fn [`content_open`](#content_open)
- fn [`key_wrap`](#key_wrap)
- fn [`key_unwrap`](#key_unwrap)
- fn [`xor_count`](#xor_count)
- fn [`pbes2_key`](#pbes2_key)
- fn [`concat_kdf`](#concat_kdf)
- fn [`be32`](#be32)

## Constants

### NS {#NS}

```xo
const NS: Int = 1000000000
```

[Source: `std/jwt.xo:440`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L440)

### DATE_MAX {#DATE_MAX}

```xo
const DATE_MAX: Int = 9200000000000000000
```

A NumericDate in whole seconds (rounded down, golang-jwt's
TimePrecision). Kept as seconds: a date past 2262 does not fit a Time's
nanoseconds, and every comparison below is done in seconds (b25).
Every date under 9.2e18 seconds is a time, as golang-jwt's (Go's time
wraps past 2^63 seconds); before's sums stay under Int's largest there
with any leeway a Duration holds. It was 1e11 (year 5138), so a date of
2^53 was a Claim error where golang-jwt says not valid yet (task #352).

[Source: `std/jwt.xo:449`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L449)

### KEY_ALGS {#KEY_ALGS}

```xo
const KEY_ALGS: List[KeyAlg] = [KeyAlg.Dir, KeyAlg.A128KW, KeyAlg.A192KW, KeyAlg.A256KW, KeyAlg.A128GCMKW, KeyAlg.A192GCMKW, KeyAlg.A256GCMKW, KeyAlg.RsaOaep, KeyAlg.RsaOaep256, KeyAlg.Pbes2Hs256A128KW, KeyAlg.Pbes2Hs384A192KW, KeyAlg.Pbes2Hs512A256KW, KeyAlg.EcdhEs, KeyAlg.EcdhEsA128KW, KeyAlg.EcdhEsA192KW, KeyAlg.EcdhEsA256KW]
```

[Source: `std/jwt.xo:1147`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1147)

### ENCS {#ENCS}

```xo
const ENCS: List[Enc] = [Enc.A128CbcHs256, Enc.A192CbcHs384, Enc.A256CbcHs512, Enc.A128Gcm, Enc.A192Gcm, Enc.A256Gcm]
```

[Source: `std/jwt.xo:1151`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1151)

### KW_IV {#KW_IV}

```xo
const KW_IV: Bytes = b"\xa6\xa6\xa6\xa6\xa6\xa6\xa6\xa6"
```

[Source: `std/jwt.xo:1279`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1279)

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

### alg_name {#alg_name}

```xo
fn alg_name(a: Alg) -> Str
```

[Source: `std/jwt.xo:273`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L273)

### alg_of {#alg_of}

```xo
fn alg_of(s: Str) -> Alg?
```

[Source: `std/jwt.xo:291`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L291)

### hash_of {#hash_of}

```xo
fn hash_of(a: Alg) -> crypto.Hash
```

[Source: `std/jwt.xo:310`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L310)

### key_misfit {#key_misfit}

```xo
fn key_misfit(alg: Alg, key: Key) -> Str
```

Why key cannot be used with alg (golang-jwt's ErrInvalidKeyType), or "".

[Source: `std/jwt.xo:319`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L319)

### b64 {#b64}

```xo
fn b64(b: Bytes) -> Str
```

[Source: `std/jwt.xo:342`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L342)

### public_of {#public_of}

```xo
fn public_of(key: Key) -> crypto.PublicKey?
```

[Source: `std/jwt.xo:344`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L344)

### b64url_ok {#b64url_ok}

```xo
fn b64url_ok(s: Str) -> Bool
```

[Source: `std/jwt.xo:352`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L352)

### malformed {#malformed}

```xo
fn malformed(msg: Str) -> JwtErr
```

[Source: `std/jwt.xo:365`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L365)

### segment_object {#segment_object}

```xo
fn segment_object(seg: Str, what: Str) -> json.Value ! JwtErr
```

The JSON object a segment decodes to.

[Source: `std/jwt.xo:368`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L368)

### header_of {#header_of}

```xo
fn header_of(h: json.Value) -> Header ! JwtErr
```

[Source: `std/jwt.xo:390`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L390)

### numeric_date {#numeric_date}

```xo
fn numeric_date(v: json.Value, name: Str) -> Int ! JwtErr
```

[Source: `std/jwt.xo:451`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L451)

### date_time {#date_time}

```xo
fn date_time(secs: Int) -> Time
```

secs as a Time for an error's `at`: dates past what a Time holds (about
2262) report the latest or earliest Time.

[Source: `std/jwt.xo:471`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L471)

### before {#before}

```xo
fn before(now: Time, secs: Int, a: Duration, b: Duration) -> Bool
```

now \< the date secs plus a and b, with no overflow: the difference is
taken in whole seconds, the nanosecond remainders only when it is within
a few seconds.

[Source: `std/jwt.xo:480`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L480)

### string_claim {#string_claim}

```xo
fn string_claim(v: json.Value, name: Str) -> Str? ! JwtErr
```

The Str claim name of v, None when the member is missing or null (a
null is absent, as golang-jwt v5's registered claims read it; task
#1373). Another type is a Claim error.

[Source: `std/jwt.xo:504`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L504)

### check_claims {#check_claims}

```xo
fn check_claims(v: json.Value, opts: Options) -> () ! JwtErr
```

[Source: `std/jwt.xo:513`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L513)

### signature_ok {#signature_ok}

```xo
fn signature_ok(alg: Alg, key: Key, msg: Bytes, sig: Bytes) -> Bool
```

[Source: `std/jwt.xo:626`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L626)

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

### jwe_header_of {#jwe_header_of}

```xo
fn jwe_header_of(v: json.Value) -> JweHeader ! JwtErr
```

[Source: `std/jwt.xo:926`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L926)

### str_field {#str_field}

```xo
fn str_field(v: json.Value, name: Str) -> Str? ! JwtErr
```

[Source: `std/jwt.xo:954`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L954)

### unwrap_cek {#unwrap_cek}

```xo
fn unwrap_cek(h: JweHeader, hv: json.Value, key: JweKey, ek: Bytes) -> Bytes ! JwtErr
```

The content key, by the token's alg: any error but Alg becomes Decrypt.

[Source: `std/jwt.xo:963`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L963)

### b64_field {#b64_field}

```xo
fn b64_field(v: json.Value, name: Str) -> Bytes ! JwtErr
```

A base64url header field, empty when absent; a bad one is Decrypt.

[Source: `std/jwt.xo:1079`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1079)

### symmetric_of {#symmetric_of}

```xo
fn symmetric_of(key: JweKey, what: Str) -> Bytes ! JwtErr
```

[Source: `std/jwt.xo:1095`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1095)

### wrap_size {#wrap_size}

```xo
fn wrap_size(alg: KeyAlg) -> Int
```

[Source: `std/jwt.xo:1102`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1102)

### check_size {#check_size}

```xo
fn check_size(alg: KeyAlg, k: Bytes) -> () ! JwtErr
```

[Source: `std/jwt.xo:1111`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1111)

### ec_curve_of {#ec_curve_of}

```xo
fn ec_curve_of(k: crypto.PublicKey) -> (crypto.EcdhCurve, Str) ! JwtErr
```

[Source: `std/jwt.xo:1117`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1117)

### key_alg_name {#key_alg_name}

```xo
fn key_alg_name(a: KeyAlg) -> Str
```

[Source: `std/jwt.xo:1126`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1126)

### key_alg_of {#key_alg_of}

```xo
fn key_alg_of(s: Str) -> KeyAlg?
```

[Source: `std/jwt.xo:1153`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1153)

### enc_name {#enc_name}

```xo
fn enc_name(e: Enc) -> Str
```

[Source: `std/jwt.xo:1162`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1162)

### enc_of {#enc_of}

```xo
fn enc_of(s: Str) -> Enc?
```

[Source: `std/jwt.xo:1173`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1173)

### enc_key_size {#enc_key_size}

```xo
fn enc_key_size(e: Enc) -> Int
```

[Source: `std/jwt.xo:1182`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1182)

### is_gcm {#is_gcm}

```xo
fn is_gcm(e: Enc) -> Bool
```

[Source: `std/jwt.xo:1193`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1193)

### gcm_key {#gcm_key}

```xo
fn gcm_key(k: Bytes) -> crypto.AeadKey
```

[Source: `std/jwt.xo:1195`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1195)

### obj {#obj}

```xo
fn obj(fields: List[(Str, json.Value)]) -> json.Value
```

[Source: `std/jwt.xo:1199`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1199)

### sorted_obj {#sorted_obj}

```xo
fn sorted_obj(fields: List[(Str, json.Value)]) -> json.Value
```

[Source: `std/jwt.xo:1201`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1201)

### content_seal {#content_seal}

```xo
fn content_seal(enc: Enc, cek: Bytes, iv: Bytes, plain: Bytes, aad: Bytes) -> (Bytes, Bytes)
```

The ciphertext and tag of plain under enc (go-jose's aeadContentCipher).

[Source: `std/jwt.xo:1206`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1206)

### cbc_tag {#cbc_tag}

```xo
fn cbc_tag(enc: Enc, mac_key: Bytes, aad: Bytes, iv: Bytes, ct: Bytes) -> Bytes
```

[Source: `std/jwt.xo:1226`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1226)

### content_open {#content_open}

```xo
fn content_open(enc: Enc, cek: Bytes, iv: Bytes, ct: Bytes, tag: Bytes, aad: Bytes) -> Bytes?
```

The plaintext, or None for any failure (go-jose's checks: the tag
first, then whole blocks and the padding).

[Source: `std/jwt.xo:1245`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1245)

### key_wrap {#key_wrap}

```xo
fn key_wrap(kek: Bytes, cek: Bytes) -> Bytes
```

RFC 3394 AES key wrap (go-jose's cipher.KeyWrap); cek is 8 byte blocks.

[Source: `std/jwt.xo:1282`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1282)

### key_unwrap {#key_unwrap}

```xo
fn key_unwrap(kek: Bytes, ct: Bytes) -> Bytes ! JwtErr
```

RFC 3394 unwrap; Decrypt for a bad length or integrity value.

[Source: `std/jwt.xo:1308`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1308)

### xor_count {#xor_count}

```xo
fn xor_count(a: Bytes, t: Int) -> Bytes
```

a xored with t as 8 big endian bytes.

[Source: `std/jwt.xo:1342`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1342)

### pbes2_key {#pbes2_key}

```xo
fn pbes2_key(alg: KeyAlg, pw: Str, p2s: Bytes, p2c: Int) -> Bytes
```

PBES2's key: PBKDF2 over the password with salt = alg name, 0, p2s.

[Source: `std/jwt.xo:1353`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1353)

### concat_kdf {#concat_kdf}

```xo
fn concat_kdf(z: Bytes, alg_id: Str, apu: Bytes, apv: Bytes, size: Int) -> Bytes
```

NIST SP 800-56A Concat KDF with SHA-256 (go-jose's DeriveECDHES).

[Source: `std/jwt.xo:1364`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1364)

### be32 {#be32}

```xo
fn be32(n: Int) -> Bytes
```

[Source: `std/jwt.xo:1383`](https://github.com/xo-lang/xo/blob/main/std/jwt.xo#L1383)
