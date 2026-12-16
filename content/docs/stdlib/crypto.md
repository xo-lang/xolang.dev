---
title: "std/crypto"
linkTitle: "crypto"
description: "Hashes, HMAC, password hashing, AEAD encryption, HKDF, and keys, signatures and PEM for Ed25519, ECDSA and RSA (Go's crypto packages)."
toc: true
module: "std/crypto"
source: "https://github.com/xo-lang/xo/blob/main/std/crypto.xo"
generated: "scripts/sync-content.py from `xo doc std/crypto`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`BLAKE2B_OUTPUT_LENGTH_UNKNOWN`](#BLAKE2B_OUTPUT_LENGTH_UNKNOWN)
- const [`MLKEM_SHARED_KEY_SIZE`](#MLKEM_SHARED_KEY_SIZE)
- const [`MLKEM_SEED_SIZE`](#MLKEM_SEED_SIZE)
- type [`Hash`](#Hash)
  - method [`Hash.size`](#Hash.size)
- type [`Hasher`](#Hasher)
  - method [`Hasher.write`](#Hasher.write)
  - method [`Hasher.sum`](#Hasher.sum)
  - method [`Hasher.written`](#Hasher.written)
  - method [`Hasher.block_size`](#Hasher.block_size)
  - method [`Hasher.size`](#Hasher.size)
  - method [`Hasher.reset`](#Hasher.reset)
  - method [`Hasher.marshal_binary`](#Hasher.marshal_binary)
  - method [`Hasher.unmarshal_binary`](#Hasher.unmarshal_binary)
- type [`HashErr`](#HashErr)
  - method [`HashErr.display`](#HashErr.display)
- type [`Shake`](#Shake)
  - method [`Shake.write`](#Shake.write)
  - method [`Shake.read`](#Shake.read)
  - method [`Shake.reset`](#Shake.reset)
  - method [`Shake.block_size`](#Shake.block_size)
  - method [`Shake.marshal_binary`](#Shake.marshal_binary)
  - method [`Shake.unmarshal_binary`](#Shake.unmarshal_binary)
- type [`Blake2bXof`](#Blake2bXof)
  - method [`Blake2bXof.write`](#Blake2bXof.write)
  - method [`Blake2bXof.read`](#Blake2bXof.read)
  - method [`Blake2bXof.reset`](#Blake2bXof.reset)
- type [`Aead`](#Aead)
  - method [`Aead.nonce_size`](#Aead.nonce_size)
  - method [`Aead.overhead`](#Aead.overhead)
- type [`AeadKey`](#AeadKey)
  - method [`AeadKey.nonce_size`](#AeadKey.nonce_size)
  - method [`AeadKey.overhead`](#AeadKey.overhead)
  - method [`AeadKey.alg`](#AeadKey.alg)
  - method [`AeadKey.seal_random`](#AeadKey.seal_random)
  - method [`AeadKey.open_random`](#AeadKey.open_random)
  - method [`AeadKey.seal`](#AeadKey.seal)
  - method [`AeadKey.open`](#AeadKey.open)
- type [`AeadErr`](#AeadErr)
  - method [`AeadErr.display`](#AeadErr.display)
- type [`PemBlock`](#PemBlock)
- type [`KeyErr`](#KeyErr)
  - method [`KeyErr.display`](#KeyErr.display)
- type [`KeyAlg`](#KeyAlg)
- type [`PublicKey`](#PublicKey)
  - method [`PublicKey.alg`](#PublicKey.alg)
  - method [`PublicKey.bytes`](#PublicKey.bytes)
  - method [`PublicKey.rsa_parts`](#PublicKey.rsa_parts)
  - method [`PublicKey.ecdh`](#PublicKey.ecdh)
- type [`PrivateKey`](#PrivateKey)
  - method [`PrivateKey.alg`](#PrivateKey.alg)
  - method [`PrivateKey.public_key`](#PrivateKey.public_key)
  - method [`PrivateKey.bytes`](#PrivateKey.bytes)
  - method [`PrivateKey.rsa_parts`](#PrivateKey.rsa_parts)
  - method [`PrivateKey.ecdh`](#PrivateKey.ecdh)
- type [`RsaParts`](#RsaParts)
- type [`Signer`](#Signer)
  - method [`Signer.public_key`](#Signer.public_key)
  - method [`Signer.sign`](#Signer.sign)
- type [`EcdhCurve`](#EcdhCurve)
- type [`EcdhPrivateKey`](#EcdhPrivateKey)
  - method [`EcdhPrivateKey.curve`](#EcdhPrivateKey.curve)
  - method [`EcdhPrivateKey.bytes`](#EcdhPrivateKey.bytes)
  - method [`EcdhPrivateKey.public_key`](#EcdhPrivateKey.public_key)
  - method [`EcdhPrivateKey.ecdh`](#EcdhPrivateKey.ecdh)
- type [`EcdhPublicKey`](#EcdhPublicKey)
  - method [`EcdhPublicKey.curve`](#EcdhPublicKey.curve)
  - method [`EcdhPublicKey.bytes`](#EcdhPublicKey.bytes)
- type [`MlkemParams`](#MlkemParams)
  - method [`MlkemParams.encapsulation_key_size`](#MlkemParams.encapsulation_key_size)
  - method [`MlkemParams.ciphertext_size`](#MlkemParams.ciphertext_size)
- type [`MlkemDecapsulationKey`](#MlkemDecapsulationKey)
  - method [`MlkemDecapsulationKey.params`](#MlkemDecapsulationKey.params)
  - method [`MlkemDecapsulationKey.bytes`](#MlkemDecapsulationKey.bytes)
  - method [`MlkemDecapsulationKey.encapsulation_key`](#MlkemDecapsulationKey.encapsulation_key)
  - method [`MlkemDecapsulationKey.decapsulate`](#MlkemDecapsulationKey.decapsulate)
- type [`MlkemEncapsulationKey`](#MlkemEncapsulationKey)
  - method [`MlkemEncapsulationKey.params`](#MlkemEncapsulationKey.params)
  - method [`MlkemEncapsulationKey.bytes`](#MlkemEncapsulationKey.bytes)
  - method [`MlkemEncapsulationKey.encapsulate`](#MlkemEncapsulationKey.encapsulate)
- type [`AesBlock`](#AesBlock)
  - method [`AesBlock.encrypt_block`](#AesBlock.encrypt_block)
  - method [`AesBlock.decrypt_block`](#AesBlock.decrypt_block)
  - method [`AesBlock.block_size`](#AesBlock.block_size)
- type [`Block`](#Block)
- type [`KeyStream`](#KeyStream)
- type [`CbcMode`](#CbcMode)
  - method [`CbcMode.block_size`](#CbcMode.block_size)
  - method [`CbcMode.crypt_blocks`](#CbcMode.crypt_blocks)
- type [`BlockCtr`](#BlockCtr)
  - method [`BlockCtr.xor`](#BlockCtr.xor)
- type [`Ctr`](#Ctr)
  - method [`Ctr.xor`](#Ctr.xor)
- fn [`sha256`](#sha256)
- fn [`hmac_sha256`](#hmac_sha256)
- fn [`equal`](#equal)
- fn [`with_data_independent_timing`](#with_data_independent_timing)
- fn [`xor`](#xor)
- fn [`ct_byte_eq`](#ct_byte_eq)
- fn [`ct_eq`](#ct_eq)
- fn [`ct_select`](#ct_select)
- fn [`ct_copy`](#ct_copy)
- fn [`ct_less_or_eq`](#ct_less_or_eq)
- fn [`random_bytes`](#random_bytes)
- fn [`token`](#token)
- fn [`random_text`](#random_text)
- fn [`hash_password_argon2id`](#hash_password_argon2id)
- fn [`hash_password`](#hash_password)
- fn [`verify_password`](#verify_password)
- fn [`ed25519_public_key`](#ed25519_public_key)
- fn [`ed25519_private_key`](#ed25519_private_key)
- fn [`ed25519_sign`](#ed25519_sign)
- fn [`ed25519_verify`](#ed25519_verify)
- fn [`ed25519_sign_with`](#ed25519_sign_with)
- fn [`ed25519_verify_with`](#ed25519_verify_with)
- fn [`digest`](#digest)
- fn [`hmac`](#hmac)
- fn [`hasher`](#hasher)
- fn [`hmac_hasher`](#hmac_hasher)
- fn [`blake2b_hasher`](#blake2b_hasher)
- fn [`shake128`](#shake128)
- fn [`shake256`](#shake256)
- fn [`cshake128`](#cshake128)
- fn [`cshake256`](#cshake256)
- fn [`sum_shake128`](#sum_shake128)
- fn [`sum_shake256`](#sum_shake256)
- fn [`blake2b_xof`](#blake2b_xof)
- fn [`aead_key`](#aead_key)
- fn [`aes_gcm_key_with_nonce_size`](#aes_gcm_key_with_nonce_size)
- fn [`aes_gcm_key_with_tag_size`](#aes_gcm_key_with_tag_size)
- fn [`hkdf_extract`](#hkdf_extract)
- fn [`hkdf_expand`](#hkdf_expand)
- fn [`hkdf`](#hkdf)
- fn [`pbkdf2`](#pbkdf2)
- fn [`parse_public_key`](#parse_public_key)
- fn [`marshal_public_key`](#marshal_public_key)
- fn [`jwk_public_key`](#jwk_public_key)
- fn [`parse_private_key`](#parse_private_key)
- fn [`marshal_private_key`](#marshal_private_key)
- fn [`ecdsa_private_key`](#ecdsa_private_key)
- fn [`ecdsa_public_key`](#ecdsa_public_key)
- fn [`rsa_public_key`](#rsa_public_key)
- fn [`rsa_private_key`](#rsa_private_key)
- fn [`pem_decode`](#pem_decode)
- fn [`pem_encode`](#pem_encode)
- fn [`verify`](#verify)
- fn [`verify_pss`](#verify_pss)
- fn [`verify_raw_ecdsa`](#verify_raw_ecdsa)
- fn [`sign`](#sign)
- fn [`sign_pss`](#sign_pss)
- fn [`encrypt_oaep`](#encrypt_oaep)
- fn [`decrypt_oaep`](#decrypt_oaep)
- fn [`encrypt_pkcs1v15`](#encrypt_pkcs1v15)
- fn [`decrypt_pkcs1v15`](#decrypt_pkcs1v15)
- fn [`sign_raw_ecdsa`](#sign_raw_ecdsa)
- fn [`sign_pss_digest`](#sign_pss_digest)
- fn [`verify_pss_digest`](#verify_pss_digest)
- fn [`sign_pkcs1v15_digest`](#sign_pkcs1v15_digest)
- fn [`verify_pkcs1v15_digest`](#verify_pkcs1v15_digest)
- fn [`ecdsa_sign_digest`](#ecdsa_sign_digest)
- fn [`ecdsa_verify_digest`](#ecdsa_verify_digest)
- fn [`signer`](#signer)
- fn [`signer_of`](#signer_of)
- fn [`generate_key`](#generate_key)
- fn [`ecdh_generate_key`](#ecdh_generate_key)
- fn [`ecdh_private_key`](#ecdh_private_key)
- fn [`ecdh_public_key`](#ecdh_public_key)
- fn [`mlkem_generate_key`](#mlkem_generate_key)
- fn [`mlkem_decapsulation_key`](#mlkem_decapsulation_key)
- fn [`mlkem_encapsulation_key`](#mlkem_encapsulation_key)
- fn [`aes_block`](#aes_block)
- fn [`cbc_encrypter`](#cbc_encrypter)
- fn [`cbc_decrypter`](#cbc_decrypter)
- fn [`block_ctr`](#block_ctr)
- fn [`cbc_encrypt`](#cbc_encrypt)
- fn [`cbc_decrypt`](#cbc_decrypt)
- fn [`ctr`](#ctr)

## Constants

### BLAKE2B_OUTPUT_LENGTH_UNKNOWN {#BLAKE2B_OUTPUT_LENGTH_UNKNOWN}

```xo
const BLAKE2B_OUTPUT_LENGTH_UNKNOWN: Int = 0
```

blake2b_xof's size for an output of unknown length (x/crypto's
blake2b.OutputLengthUnknown): up to 2^32 blocks of 64 bytes are read.

[Source: `std/crypto.xo:223`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L223)

### MLKEM_SHARED_KEY_SIZE {#MLKEM_SHARED_KEY_SIZE}

```xo
const MLKEM_SHARED_KEY_SIZE: Int = 32
```

The size of an ML-KEM shared key (mlkem.SharedKeySize).

[Source: `std/crypto.xo:614`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L614)

### MLKEM_SEED_SIZE {#MLKEM_SEED_SIZE}

```xo
const MLKEM_SEED_SIZE: Int = 64
```

The size of a decapsulation key's seed (mlkem.SeedSize).

[Source: `std/crypto.xo:616`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L616)

## Types

### Hash {#Hash}

```xo
enum Hash {
  Md5
  Sha1
  Sha224
  Sha256
  Sha384
  Sha512
  Sha3_256
  Sha3_512
  Sha3_224
  Sha3_384
  Sha512_224
  Sha512_256
  Blake2b_256
  Blake2b_384
  Blake2b_512
  Keccak256
  Keccak512
}
```

The hashes of `digest`, `hmac`, and `Hasher` (decision 0279). Md5 and
Sha1 are broken for collision resistance; they are here for protocols
that require them (HMAC-SHA1 signatures, TOTP, Postgres MD5
authentication, Content-MD5).

[Source: `std/crypto.xo:95`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L95)

#### Hash.size {#Hash.size}

```xo
fn (h: Hash) size() -> Int
```

The digest's size in bytes: 16, 20, 28, 32, 48, 64, 32, 64, 28, 48, 28,
32, then 32, 48, 64 for BLAKE2b and 32, 64 for Keccak.

[Source: `std/crypto.xo:127`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L127)

### Hasher {#Hasher}

```xo
struct Hasher {}
```

A hash being computed a piece at a time: a value, so copies are
independent (`var x = crypto.hasher(Sha256)`, then `x.write(chunk)`).

[Source: `std/crypto.xo:135`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L135)

#### Hasher.write {#Hasher.write}

```xo
fn (var x: Hasher) write(data: Bytes)
```

[Source: `std/crypto.xo:140`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L140)

#### Hasher.sum {#Hasher.sum}

```xo
fn (x: Hasher) sum() -> Bytes
```

The digest (or MAC) of what was written so far; writing may continue.

[Source: `std/crypto.xo:142`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L142)

#### Hasher.written {#Hasher.written}

```xo
fn (x: Hasher) written() -> Int
```

The bytes written so far.

[Source: `std/crypto.xo:144`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L144)

#### Hasher.block_size {#Hasher.block_size}

```xo
fn (x: Hasher) block_size() -> Int
```

The hash's block size in bytes (Go's BlockSize): 64 for MD5, SHA-1,
SHA-224 and SHA-256, 128 for SHA-384, SHA-512, SHA-512/t and BLAKE2b,
the rate for SHA-3 (144, 136, 104, 72) and Keccak (136, 72).

[Source: `std/crypto.xo:148`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L148)

#### Hasher.size {#Hasher.size}

```xo
fn (x: Hasher) size() -> Int
```

The digest's size in bytes (Go's Size): a blake2b_hasher's size.

[Source: `std/crypto.xo:150`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L150)

#### Hasher.reset {#Hasher.reset}

```xo
fn (var x: Hasher) reset()
```

Back to the state hasher or hmac_hasher made, the HMAC key kept (Go's
Reset).

[Source: `std/crypto.xo:153`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L153)

#### Hasher.marshal_binary {#Hasher.marshal_binary}

```xo
fn (x: Hasher) marshal_binary() -> Bytes ! HashErr
```

Go's MarshalBinary (and AppendBinary): the state in Go's format, which
Go's UnmarshalBinary resumes and unmarshal_binary reads back. Err for
an HMAC: Go's HMAC has no MarshalBinary; and for a keyed
blake2b_hasher, Go's `crypto/blake2b: cannot marshal MACs`.

[Source: `std/crypto.xo:158`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L158)

#### Hasher.unmarshal_binary {#Hasher.unmarshal_binary}

```xo
fn (x: Hasher) unmarshal_binary(state: Bytes) -> Hasher ! HashErr
```

Go's UnmarshalBinary: a Hasher of x's hash at that state. Err with Go's
texts (`crypto/sha256: invalid hash state identifier`, `crypto/sha256:
invalid hash state size`, `sha3: invalid hash state`, `sha3: invalid
hash state identifier`, `sha3: invalid hash state function`, and
md5's, sha1's, sha512's and blake2b's), and for an HMAC. Its written()
is the state's message length; SHA-3's and Keccak's states keep none,
so they count from 0. A BLAKE2b state sets the digest size too (a
keyed blake2b_hasher keeps its key, as Go's); a size outside 1 to 64
or an offset past the block is `crypto/blake2b: invalid hash state
size`, where Go accepts it and then panics.

[Source: `std/crypto.xo:169`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L169)

### HashErr {#HashErr}

```xo
struct HashErr {
  msg: Str
}
```

Go's error texts for a hash state.

[Source: `std/crypto.xo:179`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L179)

#### HashErr.display {#HashErr.display}

```xo
fn (e: HashErr) display() -> Str
```

[Source: `std/crypto.xo:183`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L183)

### Shake {#Shake}

```xo
struct Shake {}
```

An extendable output function (Go's sha3.SHAKE): SHAKE128 or SHAKE256
(FIPS 202), or cSHAKE128 or cSHAKE256 (NIST SP 800-185). Write the
input, then read as many bytes as needed, in as many reads as wanted:
the reads continue one output stream. A value, so copies are
independent.

[Source: `std/crypto.xo:190`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L190)

#### Shake.write {#Shake.write}

```xo
fn (var x: Shake) write(data: Bytes)
```

Absorbs data. A fault ("sha3: Write after Read") once output was read,
as Go panics.

[Source: `std/crypto.xo:203`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L203)

#### Shake.read {#Shake.read}

```xo
fn (var x: Shake) read(n: Int) -> Bytes
```

The next n bytes of output.

[Source: `std/crypto.xo:205`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L205)

#### Shake.reset {#Shake.reset}

```xo
fn (var x: Shake) reset()
```

Back to the state before any write (cSHAKE keeps its n and s).

[Source: `std/crypto.xo:207`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L207)

#### Shake.block_size {#Shake.block_size}

```xo
fn (x: Shake) block_size() -> Int
```

The rate in bytes: 168 for the 128 bit functions, 136 for the 256 bit.

[Source: `std/crypto.xo:209`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L209)

#### Shake.marshal_binary {#Shake.marshal_binary}

```xo
fn (x: Shake) marshal_binary() -> Bytes
```

Go's SHAKE.MarshalBinary: the sponge in Go's format, then cSHAKE's
init block.

[Source: `std/crypto.xo:212`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L212)

#### Shake.unmarshal_binary {#Shake.unmarshal_binary}

```xo
fn (x: Shake) unmarshal_binary(state: Bytes) -> Shake ! HashErr
```

Go's SHAKE.UnmarshalBinary: x's function at that state, its reset going
back to the state's init block. Err with Go's texts, as Hasher's.

[Source: `std/crypto.xo:215`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L215)

### Blake2bXof {#Blake2bXof}

```xo
struct Blake2bXof {}
```

BLAKE2Xb, BLAKE2b's extendable output function (x/crypto's
blake2b.XOF): write the input, then read the output in as many reads as
wanted, which continue one stream. A value, so a copy is Go's Clone.

[Source: `std/crypto.xo:228`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L228)

#### Blake2bXof.write {#Blake2bXof.write}

```xo
fn (var x: Blake2bXof) write(data: Bytes)
```

Absorbs data. A fault (`blake2b: write to XOF after read`) once output
was read, as Go panics.

[Source: `std/crypto.xo:238`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L238)

#### Blake2bXof.read {#Blake2bXof.read}

```xo
fn (var x: Blake2bXof) read(n: Int) -> Bytes ! KeyErr
```

The next n bytes of output, fewer at the end of the size (Go's Read);
Err `EOF` (Go's io.EOF) once all of it was read. Faults when n is
negative.

[Source: `std/crypto.xo:242`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L242)

#### Blake2bXof.reset {#Blake2bXof.reset}

```xo
fn (var x: Blake2bXof) reset()
```

Back to the state before any write, the key kept (Go's Reset).

[Source: `std/crypto.xo:244`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L244)

### Aead {#Aead}

```xo
enum Aead {
  AesGcm
  ChaCha20Poly1305
  Aes128CbcHmacSha256
  XChaCha20Poly1305
}
```

An authenticated cipher with associated data (Go's cipher.AEAD): it
encrypts and authenticates a message, and authenticates `aad` alongside
it without encrypting it.

[Source: `std/crypto.xo:251`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L251)

#### Aead.nonce_size {#Aead.nonce_size}

```xo
fn (a: Aead) nonce_size() -> Int
```

The nonce's size in bytes: 12 for AesGcm and ChaCha20Poly1305, 16 for
Aes128CbcHmacSha256, 24 for XChaCha20Poly1305.

[Source: `std/crypto.xo:274`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L274)

#### Aead.overhead {#Aead.overhead}

```xo
fn (a: Aead) overhead() -> Int
```

The bytes a sealed message is longer than its plaintext: 16 (the tag);
for Aes128CbcHmacSha256 at most 32 (1 to 16 bytes of padding, then the
tag).

[Source: `std/crypto.xo:278`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L278)

### AeadKey {#AeadKey}

```xo
struct AeadKey {}
```

A key ready to seal and open messages: its key schedule is made once,
so keep one for many messages. It never displays, prints, or encodes its
key (no Display, no derive Json), as a `Secret[T]`.

[Source: `std/crypto.xo:283`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L283)

#### AeadKey.nonce_size {#AeadKey.nonce_size}

```xo
fn (k: AeadKey) nonce_size() -> Int
```

The key's nonce size (Go's AEAD.NonceSize): its algorithm's, or the
size aes_gcm_key_with_nonce_size was given.

[Source: `std/crypto.xo:307`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L307)

#### AeadKey.overhead {#AeadKey.overhead}

```xo
fn (k: AeadKey) overhead() -> Int
```

The key's overhead (Go's AEAD.Overhead): its algorithm's, or the tag
size aes_gcm_key_with_tag_size was given.

[Source: `std/crypto.xo:310`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L310)

#### AeadKey.alg {#AeadKey.alg}

```xo
fn (k: AeadKey) alg() -> Aead
```

[Source: `std/crypto.xo:311`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L311)

#### AeadKey.seal_random {#AeadKey.seal_random}

```xo
fn (k: AeadKey) seal_random(r: Rand, plaintext: Bytes, aad: Bytes = b"") -> Bytes uses rand
```

plaintext sealed under a random nonce from `r`, the nonce first: the
way to seal unless a protocol counts nonces (Go's
cipher.NewGCMWithRandomNonce). Open it with open_random.

[Source: `std/crypto.xo:315`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L315)

#### AeadKey.open_random {#AeadKey.open_random}

```xo
fn (k: AeadKey) open_random(sealed: Bytes, aad: Bytes = b"") -> Bytes ! AeadErr
```

A message from seal_random, checked and decrypted.

[Source: `std/crypto.xo:317`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L317)

#### AeadKey.seal {#AeadKey.seal}

```xo
fn (k: AeadKey) seal(nonce: Bytes, plaintext: Bytes, aad: Bytes = b"") -> Bytes
```

plaintext encrypted and authenticated with aad under `nonce` (exactly
nonce_size() bytes, else a fault): the ciphertext, then the 16 byte tag.
A nonce must never be used twice with one key: a repeat breaks both the
confidentiality and the authenticity of every message under the key.

[Source: `std/crypto.xo:322`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L322)

#### AeadKey.open {#AeadKey.open}

```xo
fn (k: AeadKey) open(nonce: Bytes, sealed: Bytes, aad: Bytes = b"") -> Bytes ! AeadErr
```

sealed checked and decrypted; Err (and no plaintext) when it was
changed, the nonce or aad differ, or it is shorter than the tag.

[Source: `std/crypto.xo:325`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L325)

### AeadErr {#AeadErr}

```xo
struct AeadErr {
  msg: Str
}
```

An AEAD error: `cipher: message authentication failed` for every
sealed message that does not open (whatever check failed), or a key
size error from aead_key.

[Source: `std/crypto.xo:288`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L288)

#### AeadErr.display {#AeadErr.display}

```xo
fn (e: AeadErr) display() -> Str
```

[Source: `std/crypto.xo:292`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L292)

### PemBlock {#PemBlock}

```xo
struct PemBlock {
  kind: Str
  headers: Map[Str, Str]
  bytes: Bytes
}
```

A PEM block (encoding/pem): its type (`PUBLIC KEY`), headers, and
decoded bytes.

[Source: `std/crypto.xo:347`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L347)

### KeyErr {#KeyErr}

```xo
struct KeyErr {
  msg: Str
}
```

Go's error texts (`x509: failed to parse public key`, ...).

[Source: `std/crypto.xo:354`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L354)

#### KeyErr.display {#KeyErr.display}

```xo
fn (e: KeyErr) display() -> Str
```

[Source: `std/crypto.xo:358`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L358)

### KeyAlg {#KeyAlg}

```xo
enum KeyAlg {
  Rsa
  EcdsaP224
  EcdsaP256
  EcdsaP384
  EcdsaP521
  Ed25519
}
```

[Source: `std/crypto.xo:360`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L360)

### PublicKey {#PublicKey}

```xo
struct PublicKey {}
```

A public key: ==; Debug text `<publickey>`.

[Source: `std/crypto.xo:370`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L370)

#### PublicKey.alg {#PublicKey.alg}

```xo
fn (k: PublicKey) alg() -> KeyAlg
```

[Source: `std/crypto.xo:377`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L377)

#### PublicKey.bytes {#PublicKey.bytes}

```xo
fn (k: PublicKey) bytes() -> Bytes ! KeyErr
```

The key's raw encoding: an ECDSA key's uncompressed point (Go's
ecdsa.PublicKey.Bytes, which ecdsa_public_key reads), an Ed25519 key's
32 bytes; Err for an RSA key, which has none (marshal_public_key gives
its DER).

[Source: `std/crypto.xo:412`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L412)

#### PublicKey.rsa_parts {#PublicKey.rsa_parts}

```xo
fn (k: PublicKey) rsa_parts() -> RsaParts ! KeyErr
```

The key's RSA numbers (Go's rsa.PublicKey N, E and Size); Err for a key
that is not RSA.

[Source: `std/crypto.xo:435`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L435)

#### PublicKey.ecdh {#PublicKey.ecdh}

```xo
fn (k: PublicKey) ecdh() -> EcdhPublicKey ! KeyErr
```

The key as an ECDH key of its curve (Go's ecdsa.PublicKey.ECDH): P-256,
P-384 and P-521; Err `ecdsa: unsupported curve by crypto/ecdh` for
P-224 and for keys that are not ECDSA.

[Source: `std/crypto.xo:455`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L455)

### PrivateKey {#PrivateKey}

```xo
struct PrivateKey {}
```

A private key: Debug text `<privatekey>`, never key material.

[Source: `std/crypto.xo:383`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L383)

#### PrivateKey.alg {#PrivateKey.alg}

```xo
fn (k: PrivateKey) alg() -> KeyAlg
```

[Source: `std/crypto.xo:390`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L390)

#### PrivateKey.public_key {#PrivateKey.public_key}

```xo
fn (k: PrivateKey) public_key() -> PublicKey
```

[Source: `std/crypto.xo:391`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L391)

#### PrivateKey.bytes {#PrivateKey.bytes}

```xo
fn (k: PrivateKey) bytes() -> Bytes ! KeyErr
```

The key's raw encoding: an ECDSA key's scalar d as long as the order
(Go's ecdsa.PrivateKey.Bytes, which ecdsa_private_key reads), an
Ed25519 key's 32 byte seed (Go's Seed, which ed25519_sign takes); Err
for an RSA key.

[Source: `std/crypto.xo:417`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L417)

#### PrivateKey.rsa_parts {#PrivateKey.rsa_parts}

```xo
fn (k: PrivateKey) rsa_parts() -> RsaParts ! KeyErr
```

The key's RSA numbers (Go's rsa.PrivateKey D, Primes and Precomputed);
Err for a key that is not RSA.

[Source: `std/crypto.xo:438`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L438)

#### PrivateKey.ecdh {#PrivateKey.ecdh}

```xo
fn (k: PrivateKey) ecdh() -> EcdhPrivateKey ! KeyErr
```

Go's ecdsa.PrivateKey.ECDH, as PublicKey.ecdh.

[Source: `std/crypto.xo:457`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L457)

### RsaParts {#RsaParts}

```xo
struct RsaParts {
  n: Bytes
  e: Int
  size: Int
  d: Bytes
  primes: List[Bytes]
  dp: Bytes
  dq: Bytes
  qinv: Bytes
}
```

An RSA key's numbers, each big endian without leading zeros (Go's
big.Int.Bytes): the modulus n, the public exponent e, the modulus's
size in bytes (Go's PublicKey.Size), and for a private key d, the
primes p and q, and the CRT values dp, dq and qinv (Go's
PrecomputedValues); a public key's are empty.

[Source: `std/crypto.xo:423`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L423)

### Signer {#Signer}

```xo
struct Signer {}
```

A signing key behind a function (Go's crypto.Signer; task #1733,
owner decision #791): a key in a KMS or an HSM, or a PrivateKey
through signer_of. sign gets r, the hash and the digest of the data
under it (hash None and the data itself for Ed25519), and pss for RSA
PSS with a salt as long as the hash; it returns the signature as
crypto.sign or sign_pss would (ASN.1 DER for ECDSA), or a message.

[Source: `std/crypto.xo:541`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L541)

#### Signer.public_key {#Signer.public_key}

```xo
fn (s: Signer) public_key() -> PublicKey
```

The signer's public key.

[Source: `std/crypto.xo:548`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L548)

#### Signer.sign {#Signer.sign}

```xo
fn (s: Signer) sign(r: Rand[rand], h: Hash?, data: Bytes, pss: Bool) -> Bytes ! Str uses rand
```

A signature by the signer (see Signer).

[Source: `std/crypto.xo:550`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L550)

### EcdhCurve {#EcdhCurve}

```xo
enum EcdhCurve {
  X25519
  P256
  P384
  P521
}
```

crypto/ecdh's curves.

[Source: `std/crypto.xo:559`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L559)

### EcdhPrivateKey {#EcdhPrivateKey}

```xo
struct EcdhPrivateKey {}
```

An ECDH private key: Debug text `<ecdhprivatekey>`, never key material.

[Source: `std/crypto.xo:567`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L567)

#### EcdhPrivateKey.curve {#EcdhPrivateKey.curve}

```xo
fn (k: EcdhPrivateKey) curve() -> EcdhCurve
```

[Source: `std/crypto.xo:586`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L586)

#### EcdhPrivateKey.bytes {#EcdhPrivateKey.bytes}

```xo
fn (k: EcdhPrivateKey) bytes() -> Bytes
```

The key's encoding (PrivateKey.Bytes), which ecdh_private_key reads.

[Source: `std/crypto.xo:588`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L588)

#### EcdhPrivateKey.public_key {#EcdhPrivateKey.public_key}

```xo
fn (k: EcdhPrivateKey) public_key() -> EcdhPublicKey
```

[Source: `std/crypto.xo:589`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L589)

#### EcdhPrivateKey.ecdh {#EcdhPrivateKey.ecdh}

```xo
fn (k: EcdhPrivateKey) ecdh(peer: EcdhPublicKey) -> Bytes ! KeyErr
```

The shared secret (PrivateKey.ECDH): X25519's 32 bytes, or a NIST
curve's x coordinate; KeyErr for keys of different curves or an
X25519 result of zero (a low order point), with Go's texts.

[Source: `std/crypto.xo:593`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L593)

### EcdhPublicKey {#EcdhPublicKey}

```xo
struct EcdhPublicKey {}
```

An ECDH public key: ==.

[Source: `std/crypto.xo:570`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L570)

#### EcdhPublicKey.curve {#EcdhPublicKey.curve}

```xo
fn (k: EcdhPublicKey) curve() -> EcdhCurve
```

[Source: `std/crypto.xo:594`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L594)

#### EcdhPublicKey.bytes {#EcdhPublicKey.bytes}

```xo
fn (k: EcdhPublicKey) bytes() -> Bytes
```

The key's encoding (PublicKey.Bytes), which ecdh_public_key reads.

[Source: `std/crypto.xo:596`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L596)

### MlkemParams {#MlkemParams}

```xo
enum MlkemParams {
  Mlkem768
  Mlkem1024
}
```

crypto/mlkem's parameter sets (FIPS 203).

[Source: `std/crypto.xo:601`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L601)

#### MlkemParams.encapsulation_key_size {#MlkemParams.encapsulation_key_size}

```xo
fn (p: MlkemParams) encapsulation_key_size() -> Int
```

The size of an encapsulation key: 1184, or 1568 for ML-KEM-1024.

[Source: `std/crypto.xo:619`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L619)

#### MlkemParams.ciphertext_size {#MlkemParams.ciphertext_size}

```xo
fn (p: MlkemParams) ciphertext_size() -> Int
```

The size of a ciphertext: 1088, or 1568 for ML-KEM-1024.

[Source: `std/crypto.xo:621`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L621)

### MlkemDecapsulationKey {#MlkemDecapsulationKey}

```xo
struct MlkemDecapsulationKey {}
```

An ML-KEM decapsulation key: Debug text `<mlkemdecapsulationkey>`,
never key material.

[Source: `std/crypto.xo:608`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L608)

#### MlkemDecapsulationKey.params {#MlkemDecapsulationKey.params}

```xo
fn (k: MlkemDecapsulationKey) params() -> MlkemParams
```

[Source: `std/crypto.xo:634`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L634)

#### MlkemDecapsulationKey.bytes {#MlkemDecapsulationKey.bytes}

```xo
fn (k: MlkemDecapsulationKey) bytes() -> Bytes
```

The 64 byte seed (d || z), which mlkem_decapsulation_key reads.

[Source: `std/crypto.xo:636`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L636)

#### MlkemDecapsulationKey.encapsulation_key {#MlkemDecapsulationKey.encapsulation_key}

```xo
fn (k: MlkemDecapsulationKey) encapsulation_key() -> MlkemEncapsulationKey
```

[Source: `std/crypto.xo:637`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L637)

#### MlkemDecapsulationKey.decapsulate {#MlkemDecapsulationKey.decapsulate}

```xo
fn (k: MlkemDecapsulationKey) decapsulate(ciphertext: Bytes) -> Bytes ! KeyErr
```

The shared key of a ciphertext; `mlkem: invalid ciphertext length`
for another length. Any ciphertext of the right length gives a key:
one that was not made for this key gives a pseudorandom key (FIPS
203's implicit rejection).

[Source: `std/crypto.xo:642`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L642)

### MlkemEncapsulationKey {#MlkemEncapsulationKey}

```xo
struct MlkemEncapsulationKey {}
```

An ML-KEM encapsulation key: ==.

[Source: `std/crypto.xo:611`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L611)

#### MlkemEncapsulationKey.params {#MlkemEncapsulationKey.params}

```xo
fn (k: MlkemEncapsulationKey) params() -> MlkemParams
```

[Source: `std/crypto.xo:643`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L643)

#### MlkemEncapsulationKey.bytes {#MlkemEncapsulationKey.bytes}

```xo
fn (k: MlkemEncapsulationKey) bytes() -> Bytes
```

The key's encoding, which mlkem_encapsulation_key reads.

[Source: `std/crypto.xo:645`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L645)

#### MlkemEncapsulationKey.encapsulate {#MlkemEncapsulationKey.encapsulate}

```xo
fn (k: MlkemEncapsulationKey) encapsulate(r: Rand) -> (Bytes, Bytes)
```

(shared key, ciphertext) for a 32 byte message read from r (Go's
mlkemtest.Encapsulate768 with that message).

[Source: `std/crypto.xo:648`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L648)

### AesBlock {#AesBlock}

```xo
struct AesBlock {}
```

An AES key schedule (Go's aes.NewCipher Block): Debug text `<aesblock>`.
CBC and CTR are not authenticated: new designs use an Aead.

[Source: `std/crypto.xo:653`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L653)

#### AesBlock.encrypt_block {#AesBlock.encrypt_block}

```xo
fn (b: AesBlock) encrypt_block(src: Bytes) -> Bytes
```

One 16 byte block encrypted (Block.Encrypt); another length faults
with `crypto/aes: input not full block`.

[Source: `std/crypto.xo:660`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L660)

#### AesBlock.decrypt_block {#AesBlock.decrypt_block}

```xo
fn (b: AesBlock) decrypt_block(src: Bytes) -> Bytes
```

One 16 byte block decrypted (Block.Decrypt).

[Source: `std/crypto.xo:662`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L662)

#### AesBlock.block_size {#AesBlock.block_size}

```xo
fn (b: AesBlock) block_size() -> Int
```

16 (Block.BlockSize).

[Source: `std/crypto.xo:664`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L664)

### Block {#Block}

```xo
interface Block {
  fn block_size(self) -> Int
  fn encrypt_block(self, src: Bytes) -> Bytes
  fn decrypt_block(self, src: Bytes) -> Bytes
}
```

A block cipher (Go's cipher.Block): AesBlock, or a caller's type with
these methods, for cbc_encrypter, cbc_decrypter and block_ctr. Each
method takes and gives one block of block_size() bytes.

[Source: `std/crypto.xo:669`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L669)

### KeyStream {#KeyStream}

```xo
interface KeyStream {
  fn xor(var self, data: Bytes) -> Bytes
}
```

A keystream (Go's cipher.Stream): Ctr and BlockCtr. xor gives data
xored with the stream's next data.len() bytes.

[Source: `std/crypto.xo:677`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L677)

### CbcMode {#CbcMode}

```xo
struct CbcMode {}
```

CBC over any Block (Go's BlockMode from NewCBCEncrypter or
NewCBCDecrypter): crypt_blocks chains from where the last call ended. A
value: a copy goes on from the same place on its own. Debug text
`<cbcmode>`.

[Source: `std/crypto.xo:685`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L685)

#### CbcMode.block_size {#CbcMode.block_size}

```xo
fn (m: CbcMode) block_size() -> Int
```

The block's size (BlockMode.BlockSize).

[Source: `std/crypto.xo:694`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L694)

#### CbcMode.crypt_blocks {#CbcMode.crypt_blocks}

```xo
fn (var m: CbcMode) crypt_blocks(src: Bytes) -> Bytes
```

src encrypted or decrypted, whole blocks (CryptBlocks; else a fault:
`crypto/cipher: input not full blocks`); the next call chains on.

[Source: `std/crypto.xo:697`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L697)

### BlockCtr {#BlockCtr}

```xo
struct BlockCtr {}
```

CTR over any Block (Go's NewCTR with a Block other than AES's): the
counter is the IV as a block_size() byte big endian number, wrapping.
A value, as Ctr. Debug text `<blockctr>`.

[Source: `std/crypto.xo:702`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L702)

#### BlockCtr.xor {#BlockCtr.xor}

```xo
fn (var c: BlockCtr) xor(data: Bytes) -> Bytes
```

data xored with the keystream's next data.len() bytes (XORKeyStream).

[Source: `std/crypto.xo:708`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L708)

### Ctr {#Ctr}

```xo
struct Ctr {}
```

A CTR keystream (NewCTR): the counter is the IV as a 128 bit big
endian number, wrapping at 2^128. Debug text `<ctr>`.

[Source: `std/crypto.xo:719`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L719)

#### Ctr.xor {#Ctr.xor}

```xo
fn (var c: Ctr) xor(data: Bytes) -> Bytes
```

data xored with the next len(data) bytes of the keystream
(XORKeyStream); the next call continues where this one ended.

[Source: `std/crypto.xo:726`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L726)

## Functions

### sha256 {#sha256}

```xo
fn sha256(data: Bytes) -> Bytes
```

[Source: `std/crypto.xo:8`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L8)

### hmac_sha256 {#hmac_sha256}

```xo
fn hmac_sha256(key: Bytes, msg: Bytes) -> Bytes
```

[Source: `std/crypto.xo:9`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L9)

### equal {#equal}

```xo
fn equal(a: Bytes, b: Bytes) -> Bool
```

Constant time in the contents (not the lengths) of `a` and `b`.

[Source: `std/crypto.xo:11`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L11)

### with_data_independent_timing {#with_data_independent_timing}

```xo
fn with_data_independent_timing[T, fx: Effects](f: fn() -> T uses fx) -> T uses fx
```

f's value, computed with Arm's DIT (data independent timing) set, then
DIT back as it was (Go's crypto/subtle.WithDataIndependentTiming;
decision 0656). Sections nest. f must not park or yield (no I/O,
clock, Chan, Mutex, spawn or await: DIT belongs to the thread, and a
task switch does not carry it): the checker refuses such an f
(XO0704). On amd64, riscv64, wasm and Arm CPUs without FEAT_DIT, f runs
with no mode change.

[Source: `std/crypto.xo:19`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L19)

### xor {#xor}

```xo
fn xor(a: Bytes, b: Bytes) -> Bytes
```

a[i] ^ b[i] for each i below the shorter length (Go's
subtle.XORBytes, into a new Bytes).

[Source: `std/crypto.xo:22`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L22)

### ct_byte_eq {#ct_byte_eq}

```xo
fn ct_byte_eq(x: Int, y: Int) -> Int
```

1 when the low 8 bits of x and y are equal, else 0, in a time that does
not depend on them (Go's subtle.ConstantTimeByteEq).

[Source: `std/crypto.xo:25`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L25)

### ct_eq {#ct_eq}

```xo
fn ct_eq(x: Int, y: Int) -> Int
```

1 when x == y, else 0, in constant time (Go's subtle.ConstantTimeEq,
over 64 bits where Go's takes int32).

[Source: `std/crypto.xo:28`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L28)

### ct_select {#ct_select}

```xo
fn ct_select(v: Int, x: Int, y: Int) -> Int
```

x when v is 1 and y when v is 0, in constant time (Go's
subtle.ConstantTimeSelect); only v's low bit is read, where Go leaves
any other v undefined.

[Source: `std/crypto.xo:32`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L32)

### ct_copy {#ct_copy}

```xo
fn ct_copy(v: Int, x: Bytes, y: Bytes) -> Bytes
```

y when v is 1 and x when v is 0, in a time that depends on the lengths
only (Go's subtle.ConstantTimeCopy into a new Bytes; only v's low bit is
read). Faults when x and y differ in length (Go panics).

[Source: `std/crypto.xo:36`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L36)

### ct_less_or_eq {#ct_less_or_eq}

```xo
fn ct_less_or_eq(x: Int, y: Int) -> Int
```

1 when x \<= y, else 0, in constant time, for x and y at least 0 (Go's
subtle.ConstantTimeLessOrEq, whose x and y are below 2^31).

[Source: `std/crypto.xo:39`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L39)

### random_bytes {#random_bytes}

```xo
fn random_bytes(r: Rand, n: Int) -> Bytes uses rand
```

[Source: `std/crypto.xo:40`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L40)

### token {#token}

```xo
fn token(r: Rand, n: Int = 32) -> Str uses rand
```

`n` random bytes as unpadded URL safe base64.

[Source: `std/crypto.xo:42`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L42)

### random_text {#random_text}

```xo
fn random_text(r: Rand) -> Str uses rand
```

26 characters of the standard base32 alphabet, at least 128 random
bits (Go's crypto/rand.Text): each of 26 bytes of r, mod 32.

[Source: `std/crypto.xo:45`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L45)

### hash_password_argon2id {#hash_password_argon2id}

```xo
fn hash_password_argon2id(r: Rand, password: Str, memory_kib: Int = 19456, iterations: Int = 2, parallelism: Int = 1) -> Str uses rand
```

Argon2id (RFC 9106) with a 16 byte random salt and a 32 byte key, in the
PHC format `$argon2id$v=19$m=<memory_kib>,t=<iterations>,p=<parallelism>$<salt>$<key>`.
The defaults are the OWASP minimum (19 MiB, 2 passes, 1 lane). The
recommended password hash (std.md 11).

[Source: `std/crypto.xo:50`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L50)

### hash_password {#hash_password}

```xo
fn hash_password(r: Rand, password: Str, iterations: Int = 600000) -> Str uses rand
```

PBKDF2-HMAC-SHA256 with a 16 byte random salt; the result is
`pbkdf2-sha256$<iterations>$<salt>$<key>` (std.md 11).

[Source: `std/crypto.xo:53`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L53)

### verify_password {#verify_password}

```xo
fn verify_password(password: Str, hash: Str) -> Bool
```

Checks a result of `hash_password_argon2id` or `hash_password`, told apart
by the prefix.

[Source: `std/crypto.xo:56`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L56)

### ed25519_public_key {#ed25519_public_key}

```xo
fn ed25519_public_key(seed: Bytes) -> Bytes
```

Ed25519 (RFC 8032, decision 0189): the 32 byte public key of the
private key `seed` (32 bytes; faults otherwise).

[Source: `std/crypto.xo:59`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L59)

### ed25519_private_key {#ed25519_private_key}

```xo
fn ed25519_private_key(seed: Bytes) -> Bytes
```

Go's 64 byte Ed25519 private key of the 32 byte seed (ed25519.NewKeyFromSeed):
the seed, then its public key. ed25519_sign takes it and signs with
the stored public key, one base point multiplication where the seed
alone takes two: make it once for a key that signs many messages.
Faults unless seed is 32 bytes.

[Source: `std/crypto.xo:65`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L65)

### ed25519_sign {#ed25519_sign}

```xo
fn ed25519_sign(seed: Bytes, msg: Bytes) -> Bytes
```

The 64 byte Ed25519 signature of msg by the private key `seed`: the
32 byte seed, or Go's 64 byte private key (the seed, then its public
key, which signing then uses as stored and need not compute); faults
on any other length. Deterministic: the same seed and message give the
same signature.

[Source: `std/crypto.xo:71`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L71)

### ed25519_verify {#ed25519_verify}

```xo
fn ed25519_verify(public_key: Bytes, msg: Bytes, sig: Bytes) -> Bool
```

Whether sig is a valid Ed25519 signature of msg by public_key; false
for a key that is not 32 bytes or a signature that is not 64.

[Source: `std/crypto.xo:74`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L74)

### ed25519_sign_with {#ed25519_sign_with}

```xo
fn ed25519_sign_with(seed: Bytes, msg: Bytes, prehashed: Bool = false, context: Bytes = b"") -> Bytes ! KeyErr
```

Ed25519ph and Ed25519ctx (RFC 8032 5.1, Go's PrivateKey.Sign with
ed25519.Options): with `prehashed`, msg is the 64 byte SHA-512 of the
message (Ed25519ph, Go's Hash: crypto.SHA512); a `context` of 1 to 255
bytes selects Ed25519ctx, or is Ed25519ph's context; with neither it is
ed25519_sign. The key is ed25519_sign's (faults on another length).
Err with Go's texts: `ed25519: bad Ed25519ph message hash length: N`,
`ed25519: bad Ed25519ph context length: N`, `ed25519: bad Ed25519ctx
context length: N`.

[Source: `std/crypto.xo:83`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L83)

### ed25519_verify_with {#ed25519_verify_with}

```xo
fn ed25519_verify_with(public_key: Bytes, msg: Bytes, sig: Bytes, prehashed: Bool = false, context: Bytes = b"") -> Bool ! KeyErr
```

Go's VerifyWithOptions: whether sig is a valid signature of msg by
public_key under the same `prehashed` and `context` (false, as
ed25519_verify, for a key or signature of the wrong length); Err with
ed25519_sign_with's texts for a hash or context of the wrong length,
checked before the key.

[Source: `std/crypto.xo:89`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L89)

### digest {#digest}

```xo
fn digest(h: Hash, data: Bytes) -> Bytes
```

The digest of data with h (Go's md5.Sum, sha1.Sum, sha256.Sum224, ...).

[Source: `std/crypto.xo:129`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L129)

### hmac {#hmac}

```xo
fn hmac(h: Hash, key: Bytes, msg: Bytes) -> Bytes
```

HMAC (RFC 2104) of msg keyed with key, over h (Go's crypto/hmac).

[Source: `std/crypto.xo:131`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L131)

### hasher {#hasher}

```xo
fn hasher(h: Hash) -> Hasher
```

[Source: `std/crypto.xo:137`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L137)

### hmac_hasher {#hmac_hasher}

```xo
fn hmac_hasher(h: Hash, key: Bytes) -> Hasher
```

A Hasher computing HMAC over h keyed with key.

[Source: `std/crypto.xo:139`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L139)

### blake2b_hasher {#blake2b_hasher}

```xo
fn blake2b_hasher(size: Int, key: Bytes = b"") -> Hasher ! KeyErr
```

BLAKE2b of `size` bytes (1 to 64) keyed with `key` (at most 64 bytes;
empty, a plain hash): x/crypto's blake2b.New(size, key), a MAC when
keyed. Its Hash is Blake2b_256, Blake2b_384 or Blake2b_512 for those
sizes, else Blake2b_512 (size() is the size asked for). Err with Go's
texts: `blake2b: invalid hash size`, `blake2b: invalid key size`.

[Source: `std/crypto.xo:176`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L176)

### shake128 {#shake128}

```xo
fn shake128() -> Shake
```

A new SHAKE128 (Go's sha3.NewSHAKE128).

[Source: `std/crypto.xo:193`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L193)

### shake256 {#shake256}

```xo
fn shake256() -> Shake
```

A new SHAKE256.

[Source: `std/crypto.xo:195`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L195)

### cshake128 {#cshake128}

```xo
fn cshake128(n: Bytes, s: Bytes) -> Shake
```

A new cSHAKE128 with function name n and customization s (Go's
sha3.NewCSHAKE128); plain SHAKE128 when both are empty.

[Source: `std/crypto.xo:198`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L198)

### cshake256 {#cshake256}

```xo
fn cshake256(n: Bytes, s: Bytes) -> Shake
```

A new cSHAKE256; plain SHAKE256 when n and s are empty.

[Source: `std/crypto.xo:200`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L200)

### sum_shake128 {#sum_shake128}

```xo
fn sum_shake128(data: Bytes, n: Int) -> Bytes
```

The first n bytes of SHAKE128 of data (Go's sha3.SumSHAKE128).

[Source: `std/crypto.xo:217`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L217)

### sum_shake256 {#sum_shake256}

```xo
fn sum_shake256(data: Bytes, n: Int) -> Bytes
```

The first n bytes of SHAKE256 of data.

[Source: `std/crypto.xo:219`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L219)

### blake2b_xof {#blake2b_xof}

```xo
fn blake2b_xof(size: Int, key: Bytes = b"") -> Blake2bXof ! KeyErr
```

An XOF of `size` bytes of output (1 to 2^32 - 2, or
BLAKE2B_OUTPUT_LENGTH_UNKNOWN), keyed with `key` (at most 64 bytes):
x/crypto's blake2b.NewXOF. Err with Go's texts: `blake2b: invalid key
size`, then `blake2b: XOF length too large` (2^32 - 1, Go's magic for
an unknown length, and any size outside Go's uint32).

[Source: `std/crypto.xo:235`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L235)

### aead_key {#aead_key}

```xo
fn aead_key(alg: Aead, key: Bytes) -> AeadKey ! AeadErr
```

alg's key; Err when `key` is not a length alg takes.

[Source: `std/crypto.xo:295`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L295)

### aes_gcm_key_with_nonce_size {#aes_gcm_key_with_nonce_size}

```xo
fn aes_gcm_key_with_nonce_size(key: Bytes, size: Int) -> AeadKey ! AeadErr
```

An AES-GCM key for nonces of `size` bytes (Go's
cipher.NewGCMWithNonceSize; RFC 5288 and most protocols use 12, the
size aead_key's keys take). Err with Go's texts: `crypto/aes: invalid
key size N`, `cipher: the nonce can't have zero length`.

[Source: `std/crypto.xo:300`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L300)

### aes_gcm_key_with_tag_size {#aes_gcm_key_with_tag_size}

```xo
fn aes_gcm_key_with_tag_size(key: Bytes, size: Int) -> AeadKey ! AeadErr
```

An AES-GCM key whose tags are cut to `size` bytes, 12 to 16 (Go's
cipher.NewGCMWithTagSize); `cipher: incorrect tag size given to GCM`
for another size.

[Source: `std/crypto.xo:304`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L304)

### hkdf_extract {#hkdf_extract}

```xo
fn hkdf_extract(h: Hash, secret: Bytes, salt: Bytes = b"") -> Bytes
```

HKDF-Extract (RFC 5869, Go's hkdf.Extract): the pseudorandom key,
h.size() bytes, from `secret` and `salt` (empty: h.size() zero bytes).

[Source: `std/crypto.xo:329`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L329)

### hkdf_expand {#hkdf_expand}

```xo
fn hkdf_expand(h: Hash, prk: Bytes, info: Bytes, n: Int) -> Bytes
```

HKDF-Expand (Go's hkdf.Expand): n bytes of keying material from a
pseudorandom key and `info`. Faults when n is negative or over 255
times h.size().

[Source: `std/crypto.xo:333`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L333)

### hkdf {#hkdf}

```xo
fn hkdf(h: Hash, secret: Bytes, salt: Bytes, info: Bytes, n: Int) -> Bytes
```

HKDF, extract then expand (Go's hkdf.Key).

[Source: `std/crypto.xo:335`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L335)

### pbkdf2 {#pbkdf2}

```xo
fn pbkdf2(h: Hash, password: Bytes, salt: Bytes, iterations: Int, key_len: Int) -> Bytes ! KeyErr
```

PBKDF2 (RFC 8018 5.2, Go's pbkdf2.Key) with HMAC over h: key_len bytes
of key from password and salt after `iterations` rounds (fewer than 1
count as 1, as Go). Err with Go's texts: `pkbdf2: keyLength must be
larger than 0` (Go's spelling) and `pbkdf2: keyLength too long` (more
than 2^32 - 1 blocks).

[Source: `std/crypto.xo:341`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L341)

### parse_public_key {#parse_public_key}

```xo
fn parse_public_key(der: Bytes) -> PublicKey ! KeyErr
```

PKIX SubjectPublicKeyInfo (x509.ParsePKIXPublicKey) or PKCS #1
RSAPublicKey DER.

[Source: `std/crypto.xo:374`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L374)

### marshal_public_key {#marshal_public_key}

```xo
fn marshal_public_key(k: PublicKey) -> Bytes
```

PKIX DER (x509.MarshalPKIXPublicKey).

[Source: `std/crypto.xo:376`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L376)

### jwk_public_key {#jwk_public_key}

```xo
fn jwk_public_key(jwk: Str) -> PublicKey ! KeyErr
```

A JWK's public key (RFC 7517; kty RSA, EC with crv P-256, P-384, or
P-521, OKP with crv Ed25519; private members ignored).

[Source: `std/crypto.xo:380`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L380)

### parse_private_key {#parse_private_key}

```xo
fn parse_private_key(der: Bytes) -> PrivateKey ! KeyErr
```

PKCS #8, PKCS #1, or SEC 1 EC DER, as Go's parsers tell them apart.

[Source: `std/crypto.xo:386`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L386)

### marshal_private_key {#marshal_private_key}

```xo
fn marshal_private_key(k: PrivateKey) -> Bytes
```

k as PKCS #8 DER (Go's MarshalPKCS8PrivateKey), which parse_private_key
reads back; pem_encode it as a "PRIVATE KEY" block to save it.

[Source: `std/crypto.xo:389`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L389)

### ecdsa_private_key {#ecdsa_private_key}

```xo
fn ecdsa_private_key(alg: KeyAlg, d: Bytes) -> PrivateKey ! KeyErr
```

An ECDSA key from its private scalar d, big endian and as long as the
curve's order (32 bytes for EcdsaP256; 66 for EcdsaP521), as Go's
ecdsa.ParseRawPrivateKey: a multiple of the order (0, n, and for
P-521 up to 127 n) is KeyErr `ecdsa: invalid public key encoding`, any
other d above the order `input overflows the modulus` (Go's texts), a
wrong length is
`invalid scalar length`, and any other alg is KeyErr. `public_key()` of
the result is the public point (AWS SigV4a derives its key this way).

[Source: `std/crypto.xo:400`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L400)

### ecdsa_public_key {#ecdsa_public_key}

```xo
fn ecdsa_public_key(alg: KeyAlg, point: Bytes) -> PublicKey ! KeyErr
```

An ECDSA public key from its uncompressed point 0x04 || X || Y (SEC 1
2.3.3, Go's ecdsa.ParseUncompressedPublicKey). Err with Go's texts:
`ecdsa: invalid uncompressed public key` (no leading 0x04), then
`invalid P256 point encoding`, `invalid P256 element encoding`, `P256
point not on curve` (each curve's), and `ecdsa: curve not supported by
ParseUncompressedPublicKey` for an alg that is not ECDSA.

[Source: `std/crypto.xo:407`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L407)

### rsa_public_key {#rsa_public_key}

```xo
fn rsa_public_key(n: Bytes, e: Int) -> PublicKey ! KeyErr
```

An RSA public key of modulus n and exponent e, big endian (Go's
rsa.PublicKey{N, E}); Err `crypto/rsa: missing public modulus` for a
zero n and `crypto/rsa: public exponent too small or negative` for e
below 1. Other checks (size, an even modulus or exponent) come where
the key is used, as Go's.

[Source: `std/crypto.xo:444`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L444)

### rsa_private_key {#rsa_private_key}

```xo
fn rsa_private_key(n: Bytes, e: Int, d: Bytes, primes: List[Bytes]) -> PrivateKey ! KeyErr
```

An RSA private key from its numbers (Go's rsa.PrivateKey{N, E, D,
Primes} after Validate and Precompute): the CRT values are computed and
the key checked, with Go's errors (`crypto/rsa: missing primes`,
`crypto/rsa: invalid prime`, `crypto/rsa: p * q != n`, ...). Two
primes only: `crypto/rsa: multi-prime keys are not supported`, as
parse_private_key.

[Source: `std/crypto.xo:451`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L451)

### pem_decode {#pem_decode}

```xo
fn pem_decode(text: Str) -> List[PemBlock]
```

Every PEM block in text, in order (pem.Decode repeated on the rest);
text outside blocks and malformed blocks are skipped.

[Source: `std/crypto.xo:461`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L461)

### pem_encode {#pem_encode}

```xo
fn pem_encode(b: PemBlock) -> Str ! KeyErr
```

pem.EncodeToMemory: KeyErr for a header key holding a colon.

[Source: `std/crypto.xo:463`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L463)

### verify {#verify}

```xo
fn verify(k: PublicKey, h: Hash, msg: Bytes, sig: Bytes) -> Bool
```

RSA PKCS #1 v1.5 or ECDSA (ASN.1 DER) over msg hashed with h, or
Ed25519 over msg itself; false for a key, hash, or signature that does
not fit.

[Source: `std/crypto.xo:468`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L468)

### verify_pss {#verify_pss}

```xo
fn verify_pss(k: PublicKey, h: Hash, msg: Bytes, sig: Bytes) -> Bool
```

RSA PSS, any salt length (PSSSaltLengthAuto).

[Source: `std/crypto.xo:470`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L470)

### verify_raw_ecdsa {#verify_raw_ecdsa}

```xo
fn verify_raw_ecdsa(k: PublicKey, h: Hash, msg: Bytes, sig: Bytes) -> Bool
```

ECDSA with the fixed size r || s of JWS (RFC 7518 3.4).

[Source: `std/crypto.xo:472`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L472)

### sign {#sign}

```xo
fn sign(r: Rand, k: PrivateKey, h: Hash, msg: Bytes) -> Bytes ! KeyErr uses rand
```

RSA PKCS #1 v1.5, ECDSA (ASN.1 DER, a hedged nonce from r), or Ed25519.

[Source: `std/crypto.xo:474`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L474)

### sign_pss {#sign_pss}

```xo
fn sign_pss(r: Rand, k: PrivateKey, h: Hash, msg: Bytes) -> Bytes ! KeyErr uses rand
```

RSA PSS with a salt as long as the hash, from r. Every hash but legacy
Keccak (no crypto.Hash for Go's SignPSS).

[Source: `std/crypto.xo:477`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L477)

### encrypt_oaep {#encrypt_oaep}

```xo
fn encrypt_oaep(r: Rand, k: PublicKey, h: Hash, msg: Bytes, label: Bytes = b"", mgf_hash: Hash? = None) -> Bytes ! KeyErr uses rand
```

RSA-OAEP encryption (RFC 8017, Go's EncryptOAEP), the recommended RSA
encryption scheme: msg under the RSA key k, with h for the label hash
and MGF1 and a seed of h.size() bytes from r. KeyErr for a key that is
not RSA or a msg longer than the key's size - 2 * h.size() - 2.
mgf_hash, when given, is MGF1's hash apart from h (Go's
EncryptOAEPWithOptions with OAEPOptions.MGFHash). Every hash, as Go's
EncryptOAEP takes a hash.Hash; legacy Keccak only as its own MGF1
hash (OAEPOptions.MGFHash is a crypto.Hash).

[Source: `std/crypto.xo:486`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L486)

### decrypt_oaep {#decrypt_oaep}

```xo
fn decrypt_oaep(k: PrivateKey, h: Hash, ciphertext: Bytes, label: Bytes = b"", mgf_hash: Hash? = None) -> Bytes ! KeyErr
```

RSA-OAEP decryption (Go's DecryptOAEP). The padding is checked in
constant time, and every failure (a bad ciphertext, padding or label)
is the one KeyErr `crypto/rsa: decryption error`, so a caller cannot
tell causes apart.
mgf_hash as encrypt_oaep's (Go's PrivateKey.Decrypt with OAEPOptions).

[Source: `std/crypto.xo:492`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L492)

### encrypt_pkcs1v15 {#encrypt_pkcs1v15}

```xo
fn encrypt_pkcs1v15(r: Rand, k: PublicKey, msg: Bytes) -> Bytes ! KeyErr uses rand
```

Legacy: RSA PKCS #1 v1.5 encryption (Go's EncryptPKCS1v15), only for
interoperating with existing systems that require it; new protocols use
encrypt_oaep. As Go's crypto/rsa says, PKCS #1 v1.5 encryption is
dangerous: a decrypter that reveals whether padding was valid is open to
Bleichenbacher's attack. Padding is nonzero bytes from r.

[Source: `std/crypto.xo:498`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L498)

### decrypt_pkcs1v15 {#decrypt_pkcs1v15}

```xo
fn decrypt_pkcs1v15(k: PrivateKey, ciphertext: Bytes) -> Bytes ! KeyErr
```

Legacy: RSA PKCS #1 v1.5 decryption (Go's DecryptPKCS1v15), for
interoperating with existing systems only; decrypt_oaep otherwise.
Constant-time padding checks and the one KeyErr `crypto/rsa: decryption
error`, but the scheme stays unsafe wherever an attacker can learn
whether a ciphertext decrypted.

[Source: `std/crypto.xo:504`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L504)

### sign_raw_ecdsa {#sign_raw_ecdsa}

```xo
fn sign_raw_ecdsa(r: Rand, k: PrivateKey, h: Hash, msg: Bytes) -> Bytes ! KeyErr uses rand
```

ECDSA as the fixed size r || s of JWS.

[Source: `std/crypto.xo:506`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L506)

### sign_pss_digest {#sign_pss_digest}

```xo
fn sign_pss_digest(r: Rand, k: PrivateKey, h: Hash, digest: Bytes, salt_len: Int = -1) -> Bytes ! KeyErr uses rand
```

ECDSA over a digest the caller computed (Go's ecdsa.SignASN1): ASN.1
DER, a hedged nonce from r, as sign's; a digest longer than the order
counts by its leftmost bits, as Go's. Err for a key that is not ECDSA.
RSA PSS over a digest the caller computed with h (Go's SignPSS with
PSSOptions): salt_len -1 is the hash's size (PSSSaltLengthEqualsHash,
sign_pss's), 0 the largest the key takes (PSSSaltLengthAuto), above 0
that many bytes, from r. Err with Go's texts: `crypto/rsa: invalid PSS
salt length`, `crypto/rsa: input must be hashed with given hash`,
`crypto/rsa: message too long for RSA key size`, and for a key that is
not RSA.

[Source: `std/crypto.xo:517`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L517)

### verify_pss_digest {#verify_pss_digest}

```xo
fn verify_pss_digest(k: PublicKey, h: Hash, digest: Bytes, sig: Bytes, salt_len: Int = 0) -> Bool
```

Go's VerifyPSS with PSSOptions: salt_len 0 takes any salt
(PSSSaltLengthAuto, verify_pss's), -1 the hash's size, above 0 exactly
that many bytes; false for a key that is not RSA or a digest of the
wrong length.

[Source: `std/crypto.xo:522`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L522)

### sign_pkcs1v15_digest {#sign_pkcs1v15_digest}

```xo
fn sign_pkcs1v15_digest(k: PrivateKey, h: Hash?, digest: Bytes) -> Bytes ! KeyErr
```

RSA PKCS #1 v1.5 over a digest the caller computed (Go's SignPKCS1v15):
with h, the digest must be h's size (`crypto/rsa: input must be hashed
message`) and goes in h's DigestInfo; with None, the bytes are signed
as they are (Go's crypto.Hash(0): a TLS 1.1 MD5+SHA1 or a caller's own
DigestInfo).

[Source: `std/crypto.xo:528`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L528)

### verify_pkcs1v15_digest {#verify_pkcs1v15_digest}

```xo
fn verify_pkcs1v15_digest(k: PublicKey, h: Hash?, digest: Bytes, sig: Bytes) -> Bool
```

Go's VerifyPKCS1v15 over a digest, h as sign_pkcs1v15_digest's.

[Source: `std/crypto.xo:530`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L530)

### ecdsa_sign_digest {#ecdsa_sign_digest}

```xo
fn ecdsa_sign_digest(r: Rand, k: PrivateKey, digest: Bytes) -> Bytes ! KeyErr uses rand
```

[Source: `std/crypto.xo:531`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L531)

### ecdsa_verify_digest {#ecdsa_verify_digest}

```xo
fn ecdsa_verify_digest(k: PublicKey, digest: Bytes, sig: Bytes) -> Bool
```

Go's ecdsa.VerifyASN1: whether sig (ASN.1 DER) signs digest under k;
false for a key that is not ECDSA.

[Source: `std/crypto.xo:534`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L534)

### signer {#signer}

```xo
fn signer(public_key: PublicKey, sign: fn(Rand, Hash?, Bytes, Bool) -> Bytes ! Str uses rand) -> Signer
```

A Signer of public_key whose signatures sign makes.

[Source: `std/crypto.xo:543`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L543)

### signer_of {#signer_of}

```xo
fn signer_of(k: PrivateKey) -> Signer
```

The Signer of a private key: RSA PKCS #1 v1.5 or PSS, ECDSA or Ed25519
over what Signer.sign is given.

[Source: `std/crypto.xo:546`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L546)

### generate_key {#generate_key}

```xo
fn generate_key(r: Rand, alg: KeyAlg, bits: Int = 2048) -> PrivateKey ! KeyErr uses rand
```

A new key from r (Go's GenerateKey): an ECDSA or Ed25519 key, or an RSA
key of `bits` (1024 to 8192, exponent 65537; other algorithms ignore
it). The same r gives the same key on every backend.

[Source: `std/crypto.xo:554`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L554)

### ecdh_generate_key {#ecdh_generate_key}

```xo
fn ecdh_generate_key(r: Rand, c: EcdhCurve) -> EcdhPrivateKey
```

A new key from r (Curve.GenerateKey): X25519 reads 32 bytes; a NIST
curve samples its scalar as generate_key's ECDSA path, so the same r
gives the same key on every backend.

[Source: `std/crypto.xo:575`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L575)

### ecdh_private_key {#ecdh_private_key}

```xo
fn ecdh_private_key(c: EcdhCurve, key: Bytes) -> EcdhPrivateKey ! KeyErr
```

Curve.NewPrivateKey: X25519's 32 bytes, or a NIST scalar (big endian,
the order's length) in [1, n); Go's texts (`crypto/ecdh: invalid
private key size`, X25519; `crypto/ecdh: invalid private key`).

[Source: `std/crypto.xo:579`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L579)

### ecdh_public_key {#ecdh_public_key}

```xo
fn ecdh_public_key(c: EcdhCurve, key: Bytes) -> EcdhPublicKey ! KeyErr
```

Curve.NewPublicKey: X25519's 32 bytes, or a NIST uncompressed point on
the curve; Go's texts: `crypto/ecdh: invalid public key` (a wrong
X25519 length, the identity, a compressed point), then nistec's
(`invalid P256 point encoding`, `invalid P256 element encoding`, `invalid P384Element encoding`,
`P256 point not on curve`).

[Source: `std/crypto.xo:585`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L585)

### mlkem_generate_key {#mlkem_generate_key}

```xo
fn mlkem_generate_key(r: Rand, p: MlkemParams) -> MlkemDecapsulationKey uses rand
```

A new decapsulation key (GenerateKey768, GenerateKey1024): reads its
64 byte seed (d, then z) from r, so one seeded r gives one key on every
backend.

[Source: `std/crypto.xo:626`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L626)

### mlkem_decapsulation_key {#mlkem_decapsulation_key}

```xo
fn mlkem_decapsulation_key(p: MlkemParams, seed: Bytes) -> MlkemDecapsulationKey ! KeyErr
```

The decapsulation key of a 64 byte seed (NewDecapsulationKey768);
Go's text `mlkem: invalid seed length`.

[Source: `std/crypto.xo:629`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L629)

### mlkem_encapsulation_key {#mlkem_encapsulation_key}

```xo
fn mlkem_encapsulation_key(p: MlkemParams, key: Bytes) -> MlkemEncapsulationKey ! KeyErr
```

An encapsulation key from its encoding (NewEncapsulationKey768);
Go's texts: `mlkem: invalid encapsulation key length`, `mlkem: invalid
polynomial encoding` (a coefficient not below q).

[Source: `std/crypto.xo:633`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L633)

### aes_block {#aes_block}

```xo
fn aes_block(key: Bytes) -> AesBlock ! KeyErr
```

The schedule of a 16, 24 or 32 byte key; else KeyErr `crypto/aes:
invalid key size N`.

[Source: `std/crypto.xo:657`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L657)

### cbc_encrypter {#cbc_encrypter}

```xo
fn cbc_encrypter(b: Block, iv: Bytes) -> CbcMode
```

CBC encryption under b from iv (b.block_size() bytes, else a fault:
`cipher.NewCBCEncrypter: IV length must equal block size`).

[Source: `std/crypto.xo:689`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L689)

### cbc_decrypter {#cbc_decrypter}

```xo
fn cbc_decrypter(b: Block, iv: Bytes) -> CbcMode
```

CBC decryption under b from iv (faults as cbc_encrypter, with
`cipher.NewCBCDecrypter: ...`).

[Source: `std/crypto.xo:692`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L692)

### block_ctr {#block_ctr}

```xo
fn block_ctr(b: Block, iv: Bytes) -> BlockCtr
```

A keystream under b from iv (b.block_size() bytes, else a fault:
`cipher.NewCTR: IV length must equal block size`).

[Source: `std/crypto.xo:706`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L706)

### cbc_encrypt {#cbc_encrypt}

```xo
fn cbc_encrypt(b: AesBlock, iv: Bytes, plaintext: Bytes) -> Bytes
```

CBC encryption (NewCBCEncrypter, CryptBlocks) of whole blocks, no
padding; faults: `cipher.NewCBCEncrypter: IV length must equal block
size`, `crypto/cipher: input not full blocks`.

[Source: `std/crypto.xo:712`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L712)

### cbc_decrypt {#cbc_decrypt}

```xo
fn cbc_decrypt(b: AesBlock, iv: Bytes, ciphertext: Bytes) -> Bytes
```

CBC decryption (NewCBCDecrypter, CryptBlocks); faults as cbc_encrypt
with `cipher.NewCBCDecrypter: ...`.

[Source: `std/crypto.xo:715`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L715)

### ctr {#ctr}

```xo
fn ctr(b: AesBlock, iv: Bytes) -> Ctr
```

A keystream from iv (16 bytes, else a fault: `cipher.NewCTR: IV
length must equal block size`).

[Source: `std/crypto.xo:723`](https://github.com/xo-lang/xo/blob/main/std/crypto.xo#L723)
