---
title: "std/big"
linkTitle: "big"
description: "Go's math/big Int as an immutable value: every operation returns a new BigInt, with Go's results and error texts."
toc: true
module: "std/big"
source: "https://github.com/xo-lang/xo/blob/main/std/big.xo"
generated: "scripts/sync-content.py from `xo doc std/big`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`BigInt`](#BigInt)
  - method [`BigInt.add`](#BigInt.add)
  - method [`BigInt.sub`](#BigInt.sub)
  - method [`BigInt.mul`](#BigInt.mul)
  - method [`BigInt.quo`](#BigInt.quo)
  - method [`BigInt.rem`](#BigInt.rem)
  - method [`BigInt.quo_rem`](#BigInt.quo_rem)
  - method [`BigInt.div`](#BigInt.div)
  - method [`BigInt.mod`](#BigInt.mod)
  - method [`BigInt.div_mod`](#BigInt.div_mod)
  - method [`BigInt.exp`](#BigInt.exp)
  - method [`BigInt.gcd`](#BigInt.gcd)
  - method [`BigInt.mod_inverse`](#BigInt.mod_inverse)
  - method [`BigInt.sqrt`](#BigInt.sqrt)
  - method [`BigInt.neg`](#BigInt.neg)
  - method [`BigInt.abs`](#BigInt.abs)
  - method [`BigInt.sign`](#BigInt.sign)
  - method [`BigInt.cmp`](#BigInt.cmp)
  - method [`BigInt.cmp_abs`](#BigInt.cmp_abs)
  - method [`BigInt.lsh`](#BigInt.lsh)
  - method [`BigInt.rsh`](#BigInt.rsh)
  - method [`BigInt.and`](#BigInt.and)
  - method [`BigInt.or`](#BigInt.or)
  - method [`BigInt.xor`](#BigInt.xor)
  - method [`BigInt.and_not`](#BigInt.and_not)
  - method [`BigInt.not`](#BigInt.not)
  - method [`BigInt.bit`](#BigInt.bit)
  - method [`BigInt.bit_len`](#BigInt.bit_len)
  - method [`BigInt.trailing_zeros`](#BigInt.trailing_zeros)
  - method [`BigInt.probably_prime`](#BigInt.probably_prime)
  - method [`BigInt.text`](#BigInt.text)
  - method [`BigInt.bytes`](#BigInt.bytes)
  - method [`BigInt.fill_bytes`](#BigInt.fill_bytes)
  - method [`BigInt.to_int`](#BigInt.to_int)
  - method [`BigInt.to_float`](#BigInt.to_float)
  - method [`BigInt.display`](#BigInt.display)
  - method [`BigInt.debug`](#BigInt.debug)
  - method [`BigInt.to_big_float`](#BigInt.to_big_float)
  - method [`BigInt.to_rat`](#BigInt.to_rat)
- type [`BigErr`](#BigErr)
  - method [`BigErr.display`](#BigErr.display)
- type [`RoundingMode`](#RoundingMode)
- type [`Accuracy`](#Accuracy)
- type [`BigFloat`](#BigFloat)
  - method [`BigFloat.prec`](#BigFloat.prec)
  - method [`BigFloat.min_prec`](#BigFloat.min_prec)
  - method [`BigFloat.mode`](#BigFloat.mode)
  - method [`BigFloat.acc`](#BigFloat.acc)
  - method [`BigFloat.sign`](#BigFloat.sign)
  - method [`BigFloat.signbit`](#BigFloat.signbit)
  - method [`BigFloat.is_inf`](#BigFloat.is_inf)
  - method [`BigFloat.is_int`](#BigFloat.is_int)
  - method [`BigFloat.with_prec`](#BigFloat.with_prec)
  - method [`BigFloat.with_mode`](#BigFloat.with_mode)
  - method [`BigFloat.add`](#BigFloat.add)
  - method [`BigFloat.sub`](#BigFloat.sub)
  - method [`BigFloat.mul`](#BigFloat.mul)
  - method [`BigFloat.quo`](#BigFloat.quo)
  - method [`BigFloat.sqrt`](#BigFloat.sqrt)
  - method [`BigFloat.neg`](#BigFloat.neg)
  - method [`BigFloat.abs`](#BigFloat.abs)
  - method [`BigFloat.cmp`](#BigFloat.cmp)
  - method [`BigFloat.mul_pow2`](#BigFloat.mul_pow2)
  - method [`BigFloat.mant_exp`](#BigFloat.mant_exp)
  - method [`BigFloat.to_int`](#BigFloat.to_int)
  - method [`BigFloat.to_float`](#BigFloat.to_float)
  - method [`BigFloat.to_big`](#BigFloat.to_big)
  - method [`BigFloat.text`](#BigFloat.text)
  - method [`BigFloat.display`](#BigFloat.display)
  - method [`BigFloat.debug`](#BigFloat.debug)
  - method [`BigFloat.to_rat`](#BigFloat.to_rat)
- type [`BigRat`](#BigRat)
  - method [`BigRat.add`](#BigRat.add)
  - method [`BigRat.sub`](#BigRat.sub)
  - method [`BigRat.mul`](#BigRat.mul)
  - method [`BigRat.quo`](#BigRat.quo)
  - method [`BigRat.neg`](#BigRat.neg)
  - method [`BigRat.abs`](#BigRat.abs)
  - method [`BigRat.inv`](#BigRat.inv)
  - method [`BigRat.num`](#BigRat.num)
  - method [`BigRat.denom`](#BigRat.denom)
  - method [`BigRat.sign`](#BigRat.sign)
  - method [`BigRat.cmp`](#BigRat.cmp)
  - method [`BigRat.is_int`](#BigRat.is_int)
  - method [`BigRat.to_float`](#BigRat.to_float)
  - method [`BigRat.float_prec`](#BigRat.float_prec)
  - method [`BigRat.text`](#BigRat.text)
  - method [`BigRat.rat_text`](#BigRat.rat_text)
  - method [`BigRat.float_text`](#BigRat.float_text)
  - method [`BigRat.to_big_float`](#BigRat.to_big_float)
  - method [`BigRat.display`](#BigRat.display)
  - method [`BigRat.debug`](#BigRat.debug)
- fn [`from_int`](#from_int)
- fn [`parse`](#parse)
- fn [`int_marshal`](#int_marshal)
- fn [`int_unmarshal`](#int_unmarshal)
- fn [`from_bytes`](#from_bytes)
- fn [`random_below`](#random_below)
- fn [`jacobi`](#jacobi)
- fn [`random_prime`](#random_prime)
- fn [`from_float`](#from_float)
- fn [`float_from_int`](#float_from_int)
- fn [`inf`](#inf)
- fn [`parse_float`](#parse_float)
- fn [`float_marshal`](#float_marshal)
- fn [`float_unmarshal`](#float_unmarshal)
- fn [`rat`](#rat)
- fn [`rat_from_int`](#rat_from_int)
- fn [`rat_from_float`](#rat_from_float)
- fn [`parse_rat`](#parse_rat)
- fn [`rat_marshal`](#rat_marshal)

## Types

### BigInt {#BigInt}

```xo
struct BigInt {
  key: List[Int]
} derive Eq, Ord, Hash, Json(via: json.Number, to: int_marshal, from: int_unmarshal)
```

An integer of any size. `key` encodes it so that the derived order is
the numeric one: zero is [0]; a number of n 64 bit limbs is n (-n when
negative), then its limbs from the most significant, each xor the sign
bit (xor 2^63 - 1 when negative). Build one with the functions below,
not a literal.

[Source: `std/big.xo:14`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L14)

#### BigInt.add {#BigInt.add}

```xo
fn (x: BigInt) add(y: BigInt) -> BigInt
```

[Source: `std/big.xo:54`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L54)

#### BigInt.sub {#BigInt.sub}

```xo
fn (x: BigInt) sub(y: BigInt) -> BigInt
```

[Source: `std/big.xo:55`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L55)

#### BigInt.mul {#BigInt.mul}

```xo
fn (x: BigInt) mul(y: BigInt) -> BigInt
```

[Source: `std/big.xo:56`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L56)

#### BigInt.quo {#BigInt.quo}

```xo
fn (x: BigInt) quo(y: BigInt) -> BigInt
```

x / y truncated toward zero (Go's Quo); a fault when y is 0.

[Source: `std/big.xo:58`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L58)

#### BigInt.rem {#BigInt.rem}

```xo
fn (x: BigInt) rem(y: BigInt) -> BigInt
```

x - y * x.quo(y), with x's sign (Go's Rem).

[Source: `std/big.xo:60`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L60)

#### BigInt.quo_rem {#BigInt.quo_rem}

```xo
fn (x: BigInt) quo_rem(y: BigInt) -> (BigInt, BigInt)
```

[Source: `std/big.xo:61`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L61)

#### BigInt.div {#BigInt.div}

```xo
fn (x: BigInt) div(y: BigInt) -> BigInt
```

Euclidean division (Go's Div): the remainder is never negative.

[Source: `std/big.xo:63`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L63)

#### BigInt.mod {#BigInt.mod}

```xo
fn (x: BigInt) mod(y: BigInt) -> BigInt
```

x mod y in 0 to |y| - 1 (Go's Mod).

[Source: `std/big.xo:65`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L65)

#### BigInt.div_mod {#BigInt.div_mod}

```xo
fn (x: BigInt) div_mod(y: BigInt) -> (BigInt, BigInt)
```

[Source: `std/big.xo:66`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L66)

#### BigInt.exp {#BigInt.exp}

```xo
fn (x: BigInt) exp(y: BigInt, m: BigInt? = None) -> BigInt
```

x to the y, mod |m| when m is given and not 0 (Go's Exp): y \<= 0 gives
1 without m; with m, a negative y uses x's inverse mod m, a fault when
there is none (Go returns nil).

[Source: `std/big.xo:70`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L70)

#### BigInt.gcd {#BigInt.gcd}

```xo
fn (x: BigInt) gcd(y: BigInt) -> BigInt
```

The greatest common divisor of |x| and |y|; 0 when both are 0.

[Source: `std/big.xo:72`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L72)

#### BigInt.mod_inverse {#BigInt.mod_inverse}

```xo
fn (x: BigInt) mod_inverse(m: BigInt) -> BigInt?
```

x's inverse mod m, None when gcd(x, m) is not 1 (Go's ModInverse).

[Source: `std/big.xo:74`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L74)

#### BigInt.sqrt {#BigInt.sqrt}

```xo
fn (x: BigInt) sqrt() -> BigInt
```

The floor of the square root; a fault when x \< 0.

[Source: `std/big.xo:76`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L76)

#### BigInt.neg {#BigInt.neg}

```xo
fn (x: BigInt) neg() -> BigInt
```

[Source: `std/big.xo:77`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L77)

#### BigInt.abs {#BigInt.abs}

```xo
fn (x: BigInt) abs() -> BigInt
```

[Source: `std/big.xo:78`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L78)

#### BigInt.sign {#BigInt.sign}

```xo
fn (x: BigInt) sign() -> Int
```

-1, 0, or 1.

[Source: `std/big.xo:80`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L80)

#### BigInt.cmp {#BigInt.cmp}

```xo
fn (x: BigInt) cmp(y: BigInt) -> Int
```

-1, 0, or 1 as x \<, ==, > y (also the operators).

[Source: `std/big.xo:82`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L82)

#### BigInt.cmp_abs {#BigInt.cmp_abs}

```xo
fn (x: BigInt) cmp_abs(y: BigInt) -> Int
```

[Source: `std/big.xo:83`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L83)

#### BigInt.lsh {#BigInt.lsh}

```xo
fn (x: BigInt) lsh(n: Int) -> BigInt
```

x * 2^n; a fault when n \< 0.

[Source: `std/big.xo:85`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L85)

#### BigInt.rsh {#BigInt.rsh}

```xo
fn (x: BigInt) rsh(n: Int) -> BigInt
```

x / 2^n rounded toward negative infinity (Go's Rsh); a fault when n \< 0.

[Source: `std/big.xo:87`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L87)

#### BigInt.and {#BigInt.and}

```xo
fn (x: BigInt) and(y: BigInt) -> BigInt
```

The bitwise operations on two's complement, as Go's And, Or, Xor,
AndNot, Not.

[Source: `std/big.xo:90`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L90)

#### BigInt.or {#BigInt.or}

```xo
fn (x: BigInt) or(y: BigInt) -> BigInt
```

[Source: `std/big.xo:91`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L91)

#### BigInt.xor {#BigInt.xor}

```xo
fn (x: BigInt) xor(y: BigInt) -> BigInt
```

[Source: `std/big.xo:92`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L92)

#### BigInt.and_not {#BigInt.and_not}

```xo
fn (x: BigInt) and_not(y: BigInt) -> BigInt
```

[Source: `std/big.xo:93`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L93)

#### BigInt.not {#BigInt.not}

```xo
fn (x: BigInt) not() -> BigInt
```

[Source: `std/big.xo:94`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L94)

#### BigInt.bit {#BigInt.bit}

```xo
fn (x: BigInt) bit(i: Int) -> Int
```

Bit i of x's two's complement (0 or 1); a fault when i \< 0.

[Source: `std/big.xo:96`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L96)

#### BigInt.bit_len {#BigInt.bit_len}

```xo
fn (x: BigInt) bit_len() -> Int
```

The length of |x| in bits; 0 for 0.

[Source: `std/big.xo:98`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L98)

#### BigInt.trailing_zeros {#BigInt.trailing_zeros}

```xo
fn (x: BigInt) trailing_zeros() -> Int
```

The number of zero bits below the lowest one of |x|; 0 for 0.

[Source: `std/big.xo:100`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L100)

#### BigInt.probably_prime {#BigInt.probably_prime}

```xo
fn (x: BigInt) probably_prime(n: Int) -> Bool
```

Whether x is probably prime: n Miller-Rabin rounds with Go's
pseudorandom bases plus a Baillie-PSW test (Go's ProbablyPrime); a
fault when n \< 0.

[Source: `std/big.xo:104`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L104)

#### BigInt.text {#BigInt.text}

```xo
fn (x: BigInt) text(base: Int = 10) -> Str
```

x in base 2 to 62: digits, then a to z, then A to Z (Go's Text); a
fault for another base.

[Source: `std/big.xo:107`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L107)

#### BigInt.bytes {#BigInt.bytes}

```xo
fn (x: BigInt) bytes() -> Bytes
```

|x| big-endian, no leading zeros (Go's Bytes).

[Source: `std/big.xo:109`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L109)

#### BigInt.fill_bytes {#BigInt.fill_bytes}

```xo
fn (x: BigInt) fill_bytes(len: Int) -> Bytes
```

|x| big-endian in len bytes, zeros first; a fault when it does not fit
(Go's FillBytes).

[Source: `std/big.xo:112`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L112)

#### BigInt.to_int {#BigInt.to_int}

```xo
fn (x: BigInt) to_int() -> Int?
```

x as an Int, None when it does not fit (Go's IsInt64 and Int64).

[Source: `std/big.xo:114`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L114)

#### BigInt.to_float {#BigInt.to_float}

```xo
fn (x: BigInt) to_float() -> Float
```

The Float nearest x (Go's Float64; out of range is +Inf or -Inf).

[Source: `std/big.xo:116`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L116)

#### BigInt.display {#BigInt.display}

```xo
fn (x: BigInt) display() -> Str
```

x in base 10.

[Source: `std/big.xo:118`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L118)

#### BigInt.debug {#BigInt.debug}

```xo
fn (x: BigInt) debug() -> Str
```

[Source: `std/big.xo:119`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L119)

#### BigInt.to_big_float {#BigInt.to_big_float}

```xo
fn (x: BigInt) to_big_float(prec: Int = 0) -> BigFloat
```

x with prec bits (Go's SetInt; 0 means max(x.bit_len(), 64)).

[Source: `std/big.xo:166`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L166)

#### BigInt.to_rat {#BigInt.to_rat}

```xo
fn (x: BigInt) to_rat() -> BigRat
```

x/1 (Go's SetInt).

[Source: `std/big.xo:257`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L257)

### BigErr {#BigErr}

```xo
struct BigErr {
  msg: Str
}
```

`invalid number "12x" in base 10`, `invalid base 63` (Go's SetString
reports only false).

[Source: `std/big.xo:20`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L20)

#### BigErr.display {#BigErr.display}

```xo
fn (e: BigErr) display() -> Str
```

[Source: `std/big.xo:24`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L24)

### RoundingMode {#RoundingMode}

```xo
enum RoundingMode {
  ToNearestEven
  ToNearestAway
  ToZero
  AwayFromZero
  ToNegativeInf
  ToPositiveInf
} derive Display, Eq, Hash
```

How a result is rounded to its precision (Go's RoundingMode, in Go's
order and with Go's names).

[Source: `std/big.xo:126`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L126)

### Accuracy {#Accuracy}

```xo
enum Accuracy {
  Below
  Exact
  Above
} derive Display, Eq, Hash
```

How a result compares with the exact one (Go's Accuracy): Below is
smaller, Above larger.

[Source: `std/big.xo:137`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L137)

### BigFloat {#BigFloat}

```xo
struct BigFloat {
  prec: Int
  mode: RoundingMode
  acc: Accuracy
  form: Int
  neg: Bool
  mant: BigInt
  exp: Int
} derive Eq, Hash, Json(via: Str, to: float_marshal, from: float_unmarshal)
```

A binary floating point number of any precision (Go's big.Float):
zero, finite or infinite (`form` 0, 1 or 2, Go's order), with a sign
(-0 and -Inf exist, NaN does not). A finite value is `mant` (positive,
no trailing zero bits, at most `prec` bits) times 2^(exp -
mant.bit_len()), so `exp` is Go's exponent. `prec` is in bits, 0 to
2^32 - 1; `acc` is the accuracy of the operation that made the value.
Build one with the functions below, not a literal. Variable time.

[Source: `std/big.xo:150`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L150)

#### BigFloat.prec {#BigFloat.prec}

```xo
fn (x: BigFloat) prec() -> Int
```

The precision in bits (Go's Prec).

[Source: `std/big.xo:183`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L183)

#### BigFloat.min_prec {#BigFloat.min_prec}

```xo
fn (x: BigFloat) min_prec() -> Int
```

The bits x needs to be exact; 0 unless finite (Go's MinPrec).

[Source: `std/big.xo:185`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L185)

#### BigFloat.mode {#BigFloat.mode}

```xo
fn (x: BigFloat) mode() -> RoundingMode
```

[Source: `std/big.xo:186`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L186)

#### BigFloat.acc {#BigFloat.acc}

```xo
fn (x: BigFloat) acc() -> Accuracy
```

[Source: `std/big.xo:187`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L187)

#### BigFloat.sign {#BigFloat.sign}

```xo
fn (x: BigFloat) sign() -> Int
```

-1, 0 or 1 (Go's Sign; 0 for -0 too).

[Source: `std/big.xo:189`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L189)

#### BigFloat.signbit {#BigFloat.signbit}

```xo
fn (x: BigFloat) signbit() -> Bool
```

Whether x is negative or -0 (Go's Signbit).

[Source: `std/big.xo:191`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L191)

#### BigFloat.is_inf {#BigFloat.is_inf}

```xo
fn (x: BigFloat) is_inf() -> Bool
```

[Source: `std/big.xo:192`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L192)

#### BigFloat.is_int {#BigFloat.is_int}

```xo
fn (x: BigFloat) is_int() -> Bool
```

Whether x is an integer; false for infinities (Go's IsInt).

[Source: `std/big.xo:194`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L194)

#### BigFloat.with_prec {#BigFloat.with_prec}

```xo
fn (x: BigFloat) with_prec(prec: Int) -> BigFloat
```

x rounded to prec bits by its mode (Go's SetPrec; 0 makes a finite x
zero); a fault when prec \< 0.

[Source: `std/big.xo:197`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L197)

#### BigFloat.with_mode {#BigFloat.with_mode}

```xo
fn (x: BigFloat) with_mode(mode: RoundingMode) -> BigFloat
```

x with another rounding mode, its accuracy Exact (Go's SetMode).

[Source: `std/big.xo:199`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L199)

#### BigFloat.add {#BigFloat.add}

```xo
fn (x: BigFloat) add(y: BigFloat, prec: Int = 0) -> BigFloat
```

x + y at prec bits (0: max(x.prec, y.prec)) by x's mode; a fault for
infinities of opposite signs (Go's Add).

[Source: `std/big.xo:203`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L203)

#### BigFloat.sub {#BigFloat.sub}

```xo
fn (x: BigFloat) sub(y: BigFloat, prec: Int = 0) -> BigFloat
```

x - y, as add (Go's Sub).

[Source: `std/big.xo:205`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L205)

#### BigFloat.mul {#BigFloat.mul}

```xo
fn (x: BigFloat) mul(y: BigFloat, prec: Int = 0) -> BigFloat
```

x * y, as add; a fault for zero times infinity (Go's Mul).

[Source: `std/big.xo:207`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L207)

#### BigFloat.quo {#BigFloat.quo}

```xo
fn (x: BigFloat) quo(y: BigFloat, prec: Int = 0) -> BigFloat
```

x / y, as add; a fault for 0/0 and Inf/Inf (Go's Quo).

[Source: `std/big.xo:209`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L209)

#### BigFloat.sqrt {#BigFloat.sqrt}

```xo
fn (x: BigFloat) sqrt(prec: Int = 0) -> BigFloat
```

The square root at prec bits (0: x.prec) by x's mode, Go's Newton
iteration; a fault when x \< 0 (Go's Sqrt).

[Source: `std/big.xo:212`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L212)

#### BigFloat.neg {#BigFloat.neg}

```xo
fn (x: BigFloat) neg() -> BigFloat
```

-x and |x| at x's precision and mode (Go's Neg and Abs into a copy of x).

[Source: `std/big.xo:214`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L214)

#### BigFloat.abs {#BigFloat.abs}

```xo
fn (x: BigFloat) abs() -> BigFloat
```

[Source: `std/big.xo:215`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L215)

#### BigFloat.cmp {#BigFloat.cmp}

```xo
fn (x: BigFloat) cmp(y: BigFloat) -> Int
```

-1, 0 or 1 as x is below, equal to or above y; -0 equals 0 (Go's Cmp).

[Source: `std/big.xo:217`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L217)

#### BigFloat.mul_pow2 {#BigFloat.mul_pow2}

```xo
fn (x: BigFloat) mul_pow2(e: Int) -> BigFloat
```

x * 2^e at x's precision (Go's SetMantExp(x, e)): past the exponent
range a zero or an infinity.

[Source: `std/big.xo:220`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L220)

#### BigFloat.mant_exp {#BigFloat.mant_exp}

```xo
fn (x: BigFloat) mant_exp() -> (BigFloat, Int)
```

(mant, exp) with x = mant * 2^exp and 0.5 \<= |mant| \< 1 (Go's
MantExp); zero and infinities are their own mant, with exp 0.

[Source: `std/big.xo:223`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L223)

#### BigFloat.to_int {#BigFloat.to_int}

```xo
fn (x: BigFloat) to_int() -> (Int, Accuracy)
```

x truncated toward zero as an Int, clamped to its range (Go's Int64).

[Source: `std/big.xo:226`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L226)

#### BigFloat.to_float {#BigFloat.to_float}

```xo
fn (x: BigFloat) to_float() -> (Float, Accuracy)
```

The Float nearest x, ties to even (Go's Float64).

[Source: `std/big.xo:228`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L228)

#### BigFloat.to_big {#BigFloat.to_big}

```xo
fn (x: BigFloat) to_big() -> (BigInt?, Accuracy)
```

x truncated toward zero; None for an infinity (Go's Int).

[Source: `std/big.xo:230`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L230)

#### BigFloat.text {#BigFloat.text}

```xo
fn (x: BigFloat) text(format: Int, prec: Int) -> Str
```

x in format 'e', 'E', 'f', 'g', 'G' (prec digits; a negative prec is
the fewest that read back as x), 'b' (mantissa p exponent), 'p' (hex
mantissa, binary exponent) or 'x' (hex, prec digits); "%" and the
format for another (Go's Text).

[Source: `std/big.xo:236`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L236)

#### BigFloat.display {#BigFloat.display}

```xo
fn (x: BigFloat) display() -> Str
```

text('g', 10) (Go's String).

[Source: `std/big.xo:238`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L238)

#### BigFloat.debug {#BigFloat.debug}

```xo
fn (x: BigFloat) debug() -> Str
```

[Source: `std/big.xo:239`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L239)

#### BigFloat.to_rat {#BigFloat.to_rat}

```xo
fn (x: BigFloat) to_rat() -> (BigRat?, Accuracy)
```

x as a BigRat with Exact, or None and Above or Below for an infinity
(Go's Float.Rat).

[Source: `std/big.xo:306`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L306)

### BigRat {#BigRat}

```xo
struct BigRat {
  a: BigInt
  b: BigInt
} derive Eq, Hash, Json(via: Str, to: rat_marshal, from: parse_rat)
```

A rational number a/b in lowest terms with b > 0 (b is 1 for an
integer), so == is numeric equality. Build one with the functions
below, not a literal.

[Source: `std/big.xo:247`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L247)

#### BigRat.add {#BigRat.add}

```xo
fn (x: BigRat) add(y: BigRat) -> BigRat
```

[Source: `std/big.xo:271`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L271)

#### BigRat.sub {#BigRat.sub}

```xo
fn (x: BigRat) sub(y: BigRat) -> BigRat
```

[Source: `std/big.xo:272`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L272)

#### BigRat.mul {#BigRat.mul}

```xo
fn (x: BigRat) mul(y: BigRat) -> BigRat
```

[Source: `std/big.xo:273`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L273)

#### BigRat.quo {#BigRat.quo}

```xo
fn (x: BigRat) quo(y: BigRat) -> BigRat
```

x / y; a fault when y is 0.

[Source: `std/big.xo:275`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L275)

#### BigRat.neg {#BigRat.neg}

```xo
fn (x: BigRat) neg() -> BigRat
```

[Source: `std/big.xo:276`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L276)

#### BigRat.abs {#BigRat.abs}

```xo
fn (x: BigRat) abs() -> BigRat
```

[Source: `std/big.xo:277`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L277)

#### BigRat.inv {#BigRat.inv}

```xo
fn (x: BigRat) inv() -> BigRat
```

1 / x; a fault when x is 0.

[Source: `std/big.xo:279`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L279)

#### BigRat.num {#BigRat.num}

```xo
fn (x: BigRat) num() -> BigInt
```

The numerator, with x's sign.

[Source: `std/big.xo:281`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L281)

#### BigRat.denom {#BigRat.denom}

```xo
fn (x: BigRat) denom() -> BigInt
```

The denominator, always positive (1 for an integer).

[Source: `std/big.xo:283`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L283)

#### BigRat.sign {#BigRat.sign}

```xo
fn (x: BigRat) sign() -> Int
```

-1, 0, or 1.

[Source: `std/big.xo:285`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L285)

#### BigRat.cmp {#BigRat.cmp}

```xo
fn (x: BigRat) cmp(y: BigRat) -> Int
```

-1, 0, or 1 as x \<, ==, > y.

[Source: `std/big.xo:287`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L287)

#### BigRat.is_int {#BigRat.is_int}

```xo
fn (x: BigRat) is_int() -> Bool
```

[Source: `std/big.xo:288`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L288)

#### BigRat.to_float {#BigRat.to_float}

```xo
fn (x: BigRat) to_float() -> (Float, Bool)
```

The Float nearest x and whether it is exact (Go's Float64).

[Source: `std/big.xo:290`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L290)

#### BigRat.float_prec {#BigRat.float_prec}

```xo
fn (x: BigRat) float_prec() -> (Int, Bool)
```

The number of decimal digits after the point that x needs, and
whether that many represent it exactly (Go's FloatPrec).

[Source: `std/big.xo:293`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L293)

#### BigRat.text {#BigRat.text}

```xo
fn (x: BigRat) text() -> Str
```

`a/b`, `/1` for an integer too (Go's String).

[Source: `std/big.xo:295`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L295)

#### BigRat.rat_text {#BigRat.rat_text}

```xo
fn (x: BigRat) rat_text() -> Str
```

`a/b`, or `a` for an integer (Go's RatString).

[Source: `std/big.xo:297`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L297)

#### BigRat.float_text {#BigRat.float_text}

```xo
fn (x: BigRat) float_text(prec: Int) -> Str
```

x in decimal with prec digits after the point, the last rounded half
away from zero (Go's FloatString).

[Source: `std/big.xo:300`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L300)

#### BigRat.to_big_float {#BigRat.to_big_float}

```xo
fn (x: BigRat) to_big_float(prec: Int = 0, mode: RoundingMode = RoundingMode.ToNearestEven) -> BigFloat
```

x rounded to a BigFloat of prec bits (Go's SetRat; prec 0 is the
larger of the numerator's and denominator's, at least 64).

[Source: `std/big.xo:303`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L303)

#### BigRat.display {#BigRat.display}

```xo
fn (x: BigRat) display() -> Str
```

[Source: `std/big.xo:307`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L307)

#### BigRat.debug {#BigRat.debug}

```xo
fn (x: BigRat) debug() -> Str
```

[Source: `std/big.xo:308`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L308)

## Functions

### from_int {#from_int}

```xo
fn from_int(n: Int) -> BigInt
```

n (Go's NewInt).

[Source: `std/big.xo:27`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L27)

### parse {#parse}

```xo
fn parse(s: Str, base: Int = 10) -> BigInt ! BigErr
```

The number s in base 2 to 62 (Go's SetString): an optional sign, then
digits; base 0 reads a 0b, 0o, 0, or 0x prefix and `_` between digits.

[Source: `std/big.xo:30`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L30)

### int_marshal {#int_marshal}

```xo
fn int_marshal(x: BigInt) -> json.Number
```

x as Go's Int.MarshalJSON writes it, base 10 digits: a BigInt's JSON
form is this bare number (`derive Json(via: json.Number)`, decision
0673).

[Source: `std/big.xo:34`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L34)

### int_unmarshal {#int_unmarshal}

```xo
fn int_unmarshal(n: json.Number) -> BigInt ! BigErr
```

n as Go's Int.UnmarshalJSON reads it (UnmarshalText, base 0); the error
is `math/big: cannot unmarshal "1.5" into a *big.Int`.

[Source: `std/big.xo:37`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L37)

### from_bytes {#from_bytes}

```xo
fn from_bytes(b: Bytes) -> BigInt
```

The unsigned big-endian number b (Go's SetBytes).

[Source: `std/big.xo:39`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L39)

### random_below {#random_below}

```xo
fn random_below(r: Rand, max: BigInt) -> BigInt uses rand
```

A uniform random number in [0, max) (Go's crypto/rand.Int): r's bytes,
as many as max - 1 takes, the first masked to max - 1's top bits, until
a number below max. Faults when max is not positive (Go panics).

[Source: `std/big.xo:43`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L43)

### jacobi {#jacobi}

```xo
fn jacobi(x: BigInt, y: BigInt) -> Int
```

The Jacobi symbol (x/y): -1, 0 or 1 (Go's Jacobi); y must be odd (a
negative y as Go takes it: (x/|y|), negated when x and y are both
negative), else a fault with Go's text.

[Source: `std/big.xo:47`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L47)

### random_prime {#random_prime}

```xo
fn random_prime(r: Rand, bits: Int) -> BigInt ! BigErr uses rand
```

A number of exactly `bits` bits that is prime with probability above
1 - 2^-80 (Go's crypto/rand.Prime): candidates of r's bytes with the top
two bits and the low bit set, until one passes probably_prime(20). Err
for bits below 2, with Go's text.

[Source: `std/big.xo:52`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L52)

### from_float {#from_float}

```xo
fn from_float(x: Float, prec: Int = 0) -> BigFloat
```

x with prec bits (Go's NewFloat and SetFloat64; 0 means 53); a fault
for NaN.

[Source: `std/big.xo:162`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L162)

### float_from_int {#float_from_int}

```xo
fn float_from_int(n: Int, prec: Int = 0) -> BigFloat
```

n with prec bits (Go's SetInt64; 0 means 64).

[Source: `std/big.xo:164`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L164)

### inf {#inf}

```xo
fn inf(neg: Bool) -> BigFloat
```

+Inf, or -Inf when neg (Go's SetInf).

[Source: `std/big.xo:168`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L168)

### parse_float {#parse_float}

```xo
fn parse_float(s: Str, base: Int = 0, prec: Int = 0, mode: RoundingMode = RoundingMode.ToNearestEven) -> BigFloat ! BigErr
```

s as a number (Go's ParseFloat): an optional sign, then digits with an
optional point and exponent ('e', or 'p' for a power of two), "Inf" or
"inf"; base 0 takes a 0b, 0o or 0x prefix and `_` separators; prec 0
means 64. Go's error texts.

[Source: `std/big.xo:173`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L173)

### float_marshal {#float_marshal}

```xo
fn float_marshal(x: BigFloat) -> Str
```

x as Go's Float.MarshalText writes it, `x.text('g', -1)`: a BigFloat's
JSON form is this string (`derive Json`).

[Source: `std/big.xo:176`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L176)

### float_unmarshal {#float_unmarshal}

```xo
fn float_unmarshal(s: Str) -> BigFloat ! BigErr
```

s as Go's Float.UnmarshalText reads it into a new Float: parse_float(s)
at 64 bits, so a decoded BigFloat has precision 64 as in Go. The error
is `math/big: cannot unmarshal "s" into a *big.Float (why)`.

[Source: `std/big.xo:180`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L180)

### rat {#rat}

```xo
fn rat(a: BigInt, b: BigInt) -> BigRat
```

a/b (Go's SetFrac); a fault when b is 0.

[Source: `std/big.xo:253`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L253)

### rat_from_int {#rat_from_int}

```xo
fn rat_from_int(n: Int) -> BigRat
```

n/1 (Go's SetInt64).

[Source: `std/big.xo:255`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L255)

### rat_from_float {#rat_from_float}

```xo
fn rat_from_float(x: Float) -> BigRat?
```

x exactly (Go's SetFloat64); None for NaN and the infinities.

[Source: `std/big.xo:259`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L259)

### parse_rat {#parse_rat}

```xo
fn parse_rat(s: Str) -> BigRat ! BigErr
```

Go's SetString: `a/b` (a with an optional sign and base prefix, b
with a base prefix, `0` alone meaning octal), or a number with an
optional sign, base prefix, fraction and `e` or `p` exponent. The
error is `math/big: cannot unmarshal "s" into a *big.Rat` (Go's
UnmarshalText; SetString reports only false).

[Source: `std/big.xo:265`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L265)

### rat_marshal {#rat_marshal}

```xo
fn rat_marshal(x: BigRat) -> Str
```

x as Go's Rat.MarshalText writes it (rat_text: `a/b`, or `a` for an
integer): a BigRat's JSON form is this string (`derive Json`), which
parse_rat reads back.

[Source: `std/big.xo:269`](https://github.com/xo-lang/xo/blob/main/std/big.xo#L269)
