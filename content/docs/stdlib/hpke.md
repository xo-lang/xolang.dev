---
title: "std/hpke"
linkTitle: "hpke"
description: "Hybrid Public Key Encryption (RFC 9180, the base mode) with its post-quantum KEMs (draft-ietf-hpke-pq), a port of Go's crypto/hpke on std/crypto's ECDH, ML-KEM, HKDF, SHAKE and AEADs."
toc: true
module: "std/hpke"
source: "https://github.com/xo-lang/xo/blob/main/std/hpke.xo"
generated: "scripts/sync-content.py from `xo doc std/hpke`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`KEMS`](#KEMS)
- const [`KDFS`](#KDFS)
- const [`AEADS`](#AEADS)
- const [`V1`](#V1)
- type [`Kem`](#Kem)
  - method [`Kem.id`](#Kem.id)
  - method [`Kem.public_key`](#Kem.public_key)
  - method [`Kem.private_key`](#Kem.private_key)
  - method [`Kem.generate_key`](#Kem.generate_key)
  - method [`Kem.derive_key_pair`](#Kem.derive_key_pair)
- type [`Kdf`](#Kdf)
  - method [`Kdf.id`](#Kdf.id)
- type [`Aead`](#Aead)
  - method [`Aead.id`](#Aead.id)
- type [`HpkeErr`](#HpkeErr)
  - method [`HpkeErr.display`](#HpkeErr.display)
- type [`PublicKey`](#PublicKey)
  - method [`PublicKey.kem`](#PublicKey.kem)
  - method [`PublicKey.bytes`](#PublicKey.bytes)
- type [`PrivateKey`](#PrivateKey)
  - method [`PrivateKey.kem`](#PrivateKey.kem)
  - method [`PrivateKey.bytes`](#PrivateKey.bytes)
  - method [`PrivateKey.public_key`](#PrivateKey.public_key)
- type [`Context`](#Context)
- type [`Sender`](#Sender)
  - method [`Sender.enc`](#Sender.enc)
  - method [`Sender.seal`](#Sender.seal)
  - method [`Sender.export`](#Sender.export)
- type [`Recipient`](#Recipient)
  - method [`Recipient.open`](#Recipient.open)
  - method [`Recipient.export`](#Recipient.export)
- fn [`err`](#err)
- fn [`key_err`](#key_err)
- fn [`new_kem`](#new_kem)
- fn [`new_kdf`](#new_kdf)
- fn [`new_aead`](#new_aead)
- fn [`dhkem`](#dhkem)
- fn [`hash_of`](#hash_of)
- fn [`kdf_size`](#kdf_size)
- fn [`one_stage`](#one_stage)
- fn [`be16`](#be16)
- fn [`byte1`](#byte1)
- fn [`cat`](#cat)
- fn [`labeled_extract`](#labeled_extract)
- fn [`labeled_expand`](#labeled_expand)
- fn [`labeled_derive`](#labeled_derive)
- fn [`curve_of`](#curve_of)
- fn [`is_dh`](#is_dh)
- fn [`is_hybrid`](#is_hybrid)
- fn [`params_of`](#params_of)
- fn [`dh_kdf`](#dh_kdf)
- fn [`dh_secret`](#dh_secret)
- fn [`dh_nsk`](#dh_nsk)
- fn [`point_size`](#point_size)
- fn [`curve_seed_size`](#curve_seed_size)
- fn [`hybrid_label`](#hybrid_label)
- fn [`enc_size`](#enc_size)
- fn [`kem_suite`](#kem_suite)
- fn [`dhkem_public_key`](#dhkem_public_key)
- fn [`dhkem_private_key`](#dhkem_private_key)
- fn [`mlkem_kem`](#mlkem_kem)
- fn [`mlkem_public_key`](#mlkem_public_key)
- fn [`mlkem_private_key`](#mlkem_private_key)
- fn [`hybrid_of`](#hybrid_of)
- fn [`hybrid_public_key`](#hybrid_public_key)
- fn [`hybrid_private_key`](#hybrid_private_key)
- fn [`extract_and_expand`](#extract_and_expand)
- fn [`combine`](#combine)
- fn [`encap`](#encap)
- fn [`decap`](#decap)
- fn [`key_size`](#key_size)
- fn [`nonce_size`](#nonce_size)
- fn [`suite_id`](#suite_id)
- fn [`new_context`](#new_context)
- fn [`next_nonce`](#next_nonce)
- fn [`export_of`](#export_of)
- fn [`new_sender`](#new_sender)
- fn [`new_recipient`](#new_recipient)
- fn [`seal`](#seal)
- fn [`open`](#open)

## Constants

### KEMS {#KEMS}

```xo
const KEMS: List[Kem] = [Kem.DhkemP256, Kem.DhkemP384, Kem.DhkemP521, Kem.DhkemX25519, Kem.Mlkem768, Kem.Mlkem1024, Kem.Mlkem768X25519, Kem.Mlkem768P256, Kem.Mlkem1024P384]
```

[Source: `std/hpke.xo:114`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L114)

### KDFS {#KDFS}

```xo
const KDFS: List[Kdf] = [Kdf.HkdfSha256, Kdf.HkdfSha384, Kdf.HkdfSha512, Kdf.Shake128, Kdf.Shake256]
```

[Source: `std/hpke.xo:115`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L115)

### AEADS {#AEADS}

```xo
const AEADS: List[Aead] = [Aead.Aes128Gcm, Aead.Aes256Gcm, Aead.ChaCha20Poly1305, Aead.ExportOnly]
```

[Source: `std/hpke.xo:116`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L116)

### V1 {#V1}

```xo
const V1: Bytes = b"HPKE-v1"
```

[Source: `std/hpke.xo:208`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L208)

## Types

### Kem {#Kem}

```xo
pub enum Kem {
  DhkemP256
  DhkemP384
  DhkemP521
  DhkemX25519
  Mlkem768
  Mlkem1024
  Mlkem768X25519
  Mlkem768P256
  Mlkem1024P384
}
```

A key encapsulation mechanism (Go's hpke.KEM).

[Source: `std/hpke.xo:15`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L15)

#### Kem.id {#Kem.id}

```xo
pub fn (k: Kem) id() -> Int
```

The KEM's identifier (RFC 9180 7.1, draft-ietf-hpke-pq).

[Source: `std/hpke.xo:79`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L79)

#### Kem.public_key {#Kem.public_key}

```xo
pub fn (k: Kem) public_key(data: Bytes) -> PublicKey ! HpkeErr
```

The public key of its encoding (KEM.NewPublicKey): a curve point,
an ML-KEM encapsulation key, or a hybrid's ML-KEM key then its point;
Go's texts (`invalid public key size`, and std/crypto's ECDH and
ML-KEM texts).

[Source: `std/hpke.xo:333`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L333)

#### Kem.private_key {#Kem.private_key}

```xo
pub fn (k: Kem) private_key(data: Bytes) -> PrivateKey ! HpkeErr
```

The private key of its encoding (KEM.NewPrivateKey): a curve's private
key, ML-KEM's 64 byte seed, or a hybrid's 32 byte seed (expanded with
SHAKE256); Go's texts (`hpke: invalid hybrid KEM secret length`, and
std/crypto's).

[Source: `std/hpke.xo:355`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L355)

#### Kem.generate_key {#Kem.generate_key}

```xo
pub fn (k: Kem) generate_key(r: Rand) -> PrivateKey uses rand
```

A new private key from r (KEM.GenerateKey): ECDH's and ML-KEM's
generate_key, or a hybrid's 32 byte seed read from r.

[Source: `std/hpke.xo:381`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L381)

#### Kem.derive_key_pair {#Kem.derive_key_pair}

```xo
pub fn (k: Kem) derive_key_pair(ikm: Bytes) -> PrivateKey ! HpkeErr
```

The private key derived from input keying material (KEM.DeriveKeyPair,
RFC 9180 7.1.3; draft-ietf-hpke-pq's SHAKE256 derivation).

[Source: `std/hpke.xo:393`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L393)

### Kdf {#Kdf}

```xo
pub enum Kdf {
  HkdfSha256
  HkdfSha384
  HkdfSha512
  Shake128
  Shake256
}
```

A key derivation function (Go's hpke.KDF).

[Source: `std/hpke.xo:37`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L37)

#### Kdf.id {#Kdf.id}

```xo
pub fn (k: Kdf) id() -> Int
```

The KDF's identifier (RFC 9180 7.2).

[Source: `std/hpke.xo:94`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L94)

### Aead {#Aead}

```xo
pub enum Aead {
  Aes128Gcm
  Aes256Gcm
  ChaCha20Poly1305
  ExportOnly
}
```

An authenticated cipher (Go's hpke.AEAD).

[Source: `std/hpke.xo:51`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L51)

#### Aead.id {#Aead.id}

```xo
pub fn (a: Aead) id() -> Int
```

The AEAD's identifier (RFC 9180 7.3).

[Source: `std/hpke.xo:105`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L105)

### HpkeErr {#HpkeErr}

```xo
pub struct HpkeErr {
  pub msg: Str
}
```

An HPKE error with Go's text (its errors.New strings, and std/crypto's
KeyErr and AeadErr texts where Go passes those packages' errors on).

[Source: `std/hpke.xo:65`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L65)

#### HpkeErr.display {#HpkeErr.display}

```xo
pub fn (e: HpkeErr) display() -> Str
```

[Source: `std/hpke.xo:69`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L69)

### PublicKey {#PublicKey}

```xo
pub struct PublicKey {
  kem: Kem
  dh: crypto.EcdhPublicKey? = None
  pq: crypto.MlkemEncapsulationKey? = None
}
```

A recipient's public key for one KEM (Go's hpke.PublicKey): ==.

[Source: `std/hpke.xo:243`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L243)

#### PublicKey.kem {#PublicKey.kem}

```xo
pub fn (k: PublicKey) kem() -> Kem
```

[Source: `std/hpke.xo:454`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L454)

#### PublicKey.bytes {#PublicKey.bytes}

```xo
pub fn (k: PublicKey) bytes() -> Bytes
```

The key's encoding, which Kem.public_key reads.

[Source: `std/hpke.xo:457`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L457)

### PrivateKey {#PrivateKey}

```xo
pub struct PrivateKey {
  kem: Kem
  dh: crypto.EcdhPrivateKey? = None
  pq: crypto.MlkemDecapsulationKey? = None
  seed: Secret[Bytes]? = None
}
```

A recipient's private key for one KEM (Go's hpke.PrivateKey): its
Debug text never shows key material.

[Source: `std/hpke.xo:253`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L253)

#### PrivateKey.kem {#PrivateKey.kem}

```xo
pub fn (k: PrivateKey) kem() -> Kem
```

[Source: `std/hpke.xo:469`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L469)

#### PrivateKey.bytes {#PrivateKey.bytes}

```xo
pub fn (k: PrivateKey) bytes() -> Bytes ! HpkeErr
```

The key's encoding, which Kem.private_key reads: X25519's clamped as
RFC 9180 7.1.2 serializes it, ML-KEM's seed, a hybrid's seed (`private
key seed not available` for one made by hybrid_private_key).

[Source: `std/hpke.xo:474`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L474)

#### PrivateKey.public_key {#PrivateKey.public_key}

```xo
pub fn (k: PrivateKey) public_key() -> PublicKey
```

The matching public key.

[Source: `std/hpke.xo:497`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L497)

### Context {#Context}

```xo
struct Context {
  suite: Bytes
  kdf: Kdf
  aead: Aead
  key: crypto.AeadKey?
  base_nonce: Bytes
  exp: Secret[Bytes]
  seq: Int
}
```

An encryption context's state: the cipher (none for ExportOnly), its
base nonce and sequence number, and the exporter secret.

[Source: `std/hpke.xo:583`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L583)

### Sender {#Sender}

```xo
pub struct Sender {
  ctx: Context
  enc: Bytes
}
```

The sending side of a context (Go's hpke.Sender): seal encrypts with
the next nonce of the sequence. A copy would seal under the same
nonces, so a Sender moves.
@move_only

[Source: `std/hpke.xo:655`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L655)

#### Sender.enc {#Sender.enc}

```xo
pub fn (s: Sender) enc() -> Bytes
```

The encapsulated key to send the recipient.

[Source: `std/hpke.xo:682`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L682)

#### Sender.seal {#Sender.seal}

```xo
pub fn (var s: Sender) seal(aad: Bytes, plaintext: Bytes) -> Bytes ! HpkeErr
```

plaintext encrypted and authenticated with aad (Sender.Seal);
`export-only instantiation` for ExportOnly.

[Source: `std/hpke.xo:686`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L686)

#### Sender.export {#Sender.export}

```xo
pub fn (s: Sender) export(context: Bytes, n: Int) -> Bytes ! HpkeErr
```

n bytes of secret bound to the context and `context` (Sender.Export).

[Source: `std/hpke.xo:694`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L694)

### Recipient {#Recipient}

```xo
pub struct Recipient {
  ctx: Context
}
```

The receiving side of a context (Go's hpke.Recipient): open decrypts
messages in the order they were sealed.
@move_only

[Source: `std/hpke.xo:663`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L663)

#### Recipient.open {#Recipient.open}

```xo
pub fn (var r: Recipient) open(aad: Bytes, ciphertext: Bytes) -> Bytes ! HpkeErr
```

The next message decrypted (Recipient.Open): its text on a failure is
the AEAD's (`cipher: message authentication failed`,
`chacha20poly1305: message authentication failed`), and the sequence
stays where it was.

[Source: `std/hpke.xo:700`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L700)

#### Recipient.export {#Recipient.export}

```xo
pub fn (r: Recipient) export(context: Bytes, n: Int) -> Bytes ! HpkeErr
```

n bytes of secret bound to the context and `context` (Recipient.Export).

[Source: `std/hpke.xo:709`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L709)

## Functions

### err {#err}

```xo
fn err(msg: Str) -> HpkeErr
```

[Source: `std/hpke.xo:71`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L71)

### key_err {#key_err}

```xo
fn key_err(e: crypto.KeyErr) -> HpkeErr
```

[Source: `std/hpke.xo:73`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L73)

### new_kem {#new_kem}

```xo
pub fn new_kem(id: Int) -> Kem ! HpkeErr
```

The KEM of an identifier (Go's NewKEM); `unsupported KEM` for another.

[Source: `std/hpke.xo:119`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L119)

### new_kdf {#new_kdf}

```xo
pub fn new_kdf(id: Int) -> Kdf ! HpkeErr
```

The KDF of an identifier (Go's NewKDF); `unsupported KDF 0012` for
another.

[Source: `std/hpke.xo:130`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L130)

### new_aead {#new_aead}

```xo
pub fn new_aead(id: Int) -> Aead ! HpkeErr
```

The AEAD of an identifier (Go's NewAEAD); `unsupported AEAD 0004` for
another.

[Source: `std/hpke.xo:141`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L141)

### dhkem {#dhkem}

```xo
pub fn dhkem(c: crypto.EcdhCurve) -> Kem
```

The DHKEM over a curve (Go's DHKEM).

[Source: `std/hpke.xo:151`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L151)

### hash_of {#hash_of}

```xo
fn hash_of(k: Kdf) -> crypto.Hash
```

[Source: `std/hpke.xo:163`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L163)

### kdf_size {#kdf_size}

```xo
fn kdf_size(k: Kdf) -> Int
```

Nh: the KDF's output size.

[Source: `std/hpke.xo:172`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L172)

### one_stage {#one_stage}

```xo
fn one_stage(k: Kdf) -> Bool
```

[Source: `std/hpke.xo:182`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L182)

### be16 {#be16}

```xo
fn be16(v: Int) -> Bytes
```

[Source: `std/hpke.xo:184`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L184)

### byte1 {#byte1}

```xo
fn byte1(v: Int) -> Bytes
```

[Source: `std/hpke.xo:190`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L190)

### cat {#cat}

```xo
fn cat(parts: List[Bytes]) -> Bytes
```

[Source: `std/hpke.xo:196`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L196)

### labeled_extract {#labeled_extract}

```xo
fn labeled_extract(k: Kdf, suite: Bytes, salt: Bytes, label: Str, ikm: Bytes) -> Bytes
```

LabeledExtract (RFC 9180 4).

[Source: `std/hpke.xo:211`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L211)

### labeled_expand {#labeled_expand}

```xo
fn labeled_expand(k: Kdf, suite: Bytes, prk: Bytes, label: Str, info: Bytes, n: Int) -> Bytes ! HpkeErr
```

LabeledExpand (RFC 9180 4), with Go's hkdf.Expand error past 255
blocks.

[Source: `std/hpke.xo:217`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L217)

### labeled_derive {#labeled_derive}

```xo
fn labeled_derive(k: Kdf, suite: Bytes, ikm: Bytes, label: Str, context: Bytes, n: Int) -> Bytes
```

LabeledDerive of the one stage KDFs (draft-ietf-hpke-pq): SHAKE of the
input key, the version, the suite, the label and the length, then the
context.

[Source: `std/hpke.xo:227`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L227)

### curve_of {#curve_of}

```xo
fn curve_of(k: Kem) -> crypto.EcdhCurve
```

[Source: `std/hpke.xo:261`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L261)

### is_dh {#is_dh}

```xo
fn is_dh(k: Kem) -> Bool
```

[Source: `std/hpke.xo:272`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L272)

### is_hybrid {#is_hybrid}

```xo
fn is_hybrid(k: Kem) -> Bool
```

[Source: `std/hpke.xo:274`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L274)

### params_of {#params_of}

```xo
fn params_of(k: Kem) -> crypto.MlkemParams
```

[Source: `std/hpke.xo:276`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L276)

### dh_kdf {#dh_kdf}

```xo
fn dh_kdf(k: Kem) -> Kdf
```

DHKEM's KDF: HKDF over the curve's hash.

[Source: `std/hpke.xo:281`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L281)

### dh_secret {#dh_secret}

```xo
fn dh_secret(k: Kem) -> Int
```

Nsecret, Nsk and Npk for DHKEM.

[Source: `std/hpke.xo:290`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L290)

### dh_nsk {#dh_nsk}

```xo
fn dh_nsk(k: Kem) -> Int
```

[Source: `std/hpke.xo:291`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L291)

### point_size {#point_size}

```xo
fn point_size(k: Kem) -> Int
```

A hybrid's curve point size and seed size.

[Source: `std/hpke.xo:294`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L294)

### curve_seed_size {#curve_seed_size}

```xo
fn curve_seed_size(k: Kem) -> Int
```

[Source: `std/hpke.xo:302`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L302)

### hybrid_label {#hybrid_label}

```xo
fn hybrid_label(k: Kem) -> Bytes
```

A hybrid's label in its combiner.

[Source: `std/hpke.xo:305`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L305)

### enc_size {#enc_size}

```xo
fn enc_size(k: Kem) -> Int
```

Nenc: the size of the encapsulated key.

[Source: `std/hpke.xo:314`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L314)

### kem_suite {#kem_suite}

```xo
fn kem_suite(k: Kem) -> Bytes
```

[Source: `std/hpke.xo:327`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L327)

### dhkem_public_key {#dhkem_public_key}

```xo
pub fn dhkem_public_key(pub_key: crypto.EcdhPublicKey) -> PublicKey
```

The HPKE key of an ECDH public key (Go's NewDHKEMPublicKey).

[Source: `std/hpke.xo:417`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L417)

### dhkem_private_key {#dhkem_private_key}

```xo
pub fn dhkem_private_key(priv: crypto.EcdhPrivateKey) -> PrivateKey
```

The HPKE key of an ECDH private key (Go's NewDHKEMPrivateKey).

[Source: `std/hpke.xo:420`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L420)

### mlkem_kem {#mlkem_kem}

```xo
fn mlkem_kem(p: crypto.MlkemParams) -> Kem
```

[Source: `std/hpke.xo:422`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L422)

### mlkem_public_key {#mlkem_public_key}

```xo
pub fn mlkem_public_key(pub_key: crypto.MlkemEncapsulationKey) -> PublicKey
```

The HPKE key of an ML-KEM encapsulation key (Go's NewMLKEMPublicKey).

[Source: `std/hpke.xo:425`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L425)

### mlkem_private_key {#mlkem_private_key}

```xo
pub fn mlkem_private_key(priv: crypto.MlkemDecapsulationKey) -> PrivateKey
```

The HPKE key of an ML-KEM decapsulation key (Go's NewMLKEMPrivateKey).

[Source: `std/hpke.xo:428`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L428)

### hybrid_of {#hybrid_of}

```xo
fn hybrid_of(p: crypto.MlkemParams, c: crypto.EcdhCurve) -> Kem ! HpkeErr
```

The hybrid of an ML-KEM key and a curve key, as Go's
newHybridPrivateKey pairs them: X25519 and P-256 with ML-KEM-768,
P-384 with ML-KEM-1024; Go's texts.

[Source: `std/hpke.xo:433`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L433)

### hybrid_public_key {#hybrid_public_key}

```xo
pub fn hybrid_public_key(pq: crypto.MlkemEncapsulationKey, t: crypto.EcdhPublicKey) -> PublicKey ! HpkeErr
```

A hybrid public key (Go's NewHybridPublicKey).

[Source: `std/hpke.xo:444`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L444)

### hybrid_private_key {#hybrid_private_key}

```xo
pub fn hybrid_private_key(pq: crypto.MlkemDecapsulationKey, t: crypto.EcdhPrivateKey) -> PrivateKey ! HpkeErr
```

A hybrid private key (Go's NewHybridPrivateKey): with no seed, so
bytes answers `private key seed not available`.

[Source: `std/hpke.xo:450`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L450)

### extract_and_expand {#extract_and_expand}

```xo
fn extract_and_expand(k: Kem, dh: Bytes, context: Bytes) -> Bytes ! HpkeErr
```

DHKEM's ExtractAndExpand (RFC 9180 4.1).

[Source: `std/hpke.xo:513`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L513)

### combine {#combine}

```xo
fn combine(k: Kem, ss_pq: Bytes, ss_t: Bytes, ct_t: Bytes, ek_t: Bytes) -> Bytes
```

A hybrid's combiner: SHA3-256 of the ML-KEM secret, the curve secret,
the curve ciphertext, the recipient's curve key and the label.

[Source: `std/hpke.xo:522`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L522)

### encap {#encap}

```xo
fn encap(r: Rand, pk: PublicKey) -> (Bytes, Bytes) ! HpkeErr
```

(shared secret, encapsulated key). The randomness r gives: DHKEM's
ephemeral key (ecdh_generate_key); ML-KEM's 32 byte message; a
hybrid's ML-KEM message first, then its ephemeral curve key.

[Source: `std/hpke.xo:529`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L529)

### decap {#decap}

```xo
fn decap(k: PrivateKey, enc: Bytes) -> Bytes ! HpkeErr
```

The shared secret of an encapsulated key.

[Source: `std/hpke.xo:546`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L546)

### key_size {#key_size}

```xo
fn key_size(a: Aead) -> Int
```

[Source: `std/hpke.xo:571`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L571)

### nonce_size {#nonce_size}

```xo
fn nonce_size(a: Aead) -> Int
```

[Source: `std/hpke.xo:579`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L579)

### suite_id {#suite_id}

```xo
fn suite_id(kem: Kem, kdf: Kdf, aead: Aead) -> Bytes
```

[Source: `std/hpke.xo:593`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L593)

### new_context {#new_context}

```xo
fn new_context(ss: Bytes, kem: Kem, kdf: Kdf, aead: Aead, info: Bytes) -> Context ! HpkeErr
```

[Source: `std/hpke.xo:595`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L595)

### next_nonce {#next_nonce}

```xo
fn next_nonce(c: Context) -> Bytes
```

The base nonce XORed with the sequence number, big endian at its end.

[Source: `std/hpke.xo:627`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L627)

### export_of {#export_of}

```xo
fn export_of(c: Context, context: Bytes, n: Int) -> Bytes ! HpkeErr
```

Export (RFC 9180 5.3): `invalid length` outside 0..=65535.

[Source: `std/hpke.xo:641`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L641)

### new_sender {#new_sender}

```xo
pub fn new_sender(r: Rand, pk: PublicKey, kdf: Kdf, aead: Aead, info: Bytes = b"") -> Sender ! HpkeErr
```

A context to the holder of pk's private key (Go's NewSender): the
encapsulated key the recipient needs is `s.enc()`. Randomness from r
as `encap` reads it.

[Source: `std/hpke.xo:670`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L670)

### new_recipient {#new_recipient}

```xo
pub fn new_recipient(enc: Bytes, k: PrivateKey, kdf: Kdf, aead: Aead, info: Bytes = b"") -> Recipient ! HpkeErr
```

The context of an encapsulated key (Go's NewRecipient).

[Source: `std/hpke.xo:676`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L676)

### seal {#seal}

```xo
pub fn seal(r: Rand, pk: PublicKey, kdf: Kdf, aead: Aead, info: Bytes, plaintext: Bytes) -> Bytes ! HpkeErr
```

One message to pk's holder (Go's Seal): the encapsulated key, then the
ciphertext.

[Source: `std/hpke.xo:713`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L713)

### open {#open}

```xo
pub fn open(k: PrivateKey, kdf: Kdf, aead: Aead, info: Bytes, ciphertext: Bytes) -> Bytes ! HpkeErr
```

One message sealed by `seal` opened (Go's Open); `ciphertext too
short` when it is shorter than the encapsulated key.

[Source: `std/hpke.xo:722`](https://github.com/xo-lang/xo/blob/main/std/hpke.xo#L722)
