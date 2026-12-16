---
title: "std/rate"
linkTitle: "rate"
description: "A token bucket rate limiter, golang.org/x/time/rate's Limiter: limit tokens a second fill a bucket of burst tokens, which starts full; an event takes n."
toc: true
module: "std/rate"
source: "https://github.com/xo-lang/xo/blob/main/std/rate.xo"
generated: "scripts/sync-content.py from `xo doc std/rate`; edit the doc comments in the Xo repo, not this file"
---
16 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`INF`](#INF)
- type [`At`](#At)
- type [`LimitState`](#LimitState)
- type [`Limiter`](#Limiter)
  - method [`Limiter.limit`](#Limiter.limit)
  - method [`Limiter.burst`](#Limiter.burst)
  - method [`Limiter.tokens`](#Limiter.tokens)
  - method [`Limiter.allow`](#Limiter.allow)
  - method [`Limiter.allow_n`](#Limiter.allow_n)
  - method [`Limiter.reserve`](#Limiter.reserve)
  - method [`Limiter.reserve_n`](#Limiter.reserve_n)
  - method [`Limiter.wait`](#Limiter.wait)
  - method [`Limiter.wait_n`](#Limiter.wait_n)
  - method [`Limiter.set_limit`](#Limiter.set_limit)
  - method [`Limiter.set_burst`](#Limiter.set_burst)
- type [`Reservation`](#Reservation)
  - method [`Reservation.ok`](#Reservation.ok)
  - method [`Reservation.delay`](#Reservation.delay)
  - method [`Reservation.cancel`](#Reservation.cancel)
- type [`RateErr`](#RateErr)
  - method [`RateErr.display`](#RateErr.display)
- type [`SometimesState`](#SometimesState)
- type [`Sometimes`](#Sometimes)
  - method [`Sometimes.do`](#Sometimes.do)
- fn [`new`](#new)
- fn [`every`](#every)
- fn [`sometimes`](#sometimes)

## Constants

### INF {#INF}

```xo
pub const INF: Float = 1.7976931348623157e308
```

A limit that allows every event (rate.Inf).

[Source: `std/rate.xo:14`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L14)

## Types

### At {#At}

```xo
pub struct At {
  pub sec: Int
  pub ns: Int
}
```

An instant as Go's Time keeps it: seconds from the Unix epoch and
nanoseconds, so it reaches the years past 2262 that a wait at a tiny
limit lands in (Xo's Time is Unix nanoseconds in an Int, Go's reaches
year 292277026596). Internal.

[Source: `std/rate.xo:20`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L20)

### LimitState {#LimitState}

```xo
pub struct LimitState {
  pub limit: Float
  pub burst: Int
  pub tokens: Float
  pub last: At
  pub last_event: At
}
```

A limiter's state. Internal: use the methods.

[Source: `std/rate.xo:26`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L26)

### Limiter {#Limiter}

```xo
pub struct Limiter {
  pub st: Mutex[LimitState]
  pub clock: Clock[clock]
}
```

A token bucket: `limit` tokens a second, at most `burst` at once.
A handle: copies share the bucket, and tasks may use it at once.

[Source: `std/rate.xo:36`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L36)

#### Limiter.limit {#Limiter.limit}

```xo
pub fn (l: Limiter) limit() -> Float
```

[Source: `std/rate.xo:84`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L84)

#### Limiter.burst {#Limiter.burst}

```xo
pub fn (l: Limiter) burst() -> Int
```

[Source: `std/rate.xo:86`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L86)

#### Limiter.tokens {#Limiter.tokens}

```xo
pub fn (l: Limiter) tokens() -> Float uses clock
```

The tokens in the bucket now (negative while reservations wait).

[Source: `std/rate.xo:89`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L89)

#### Limiter.allow {#Limiter.allow}

```xo
pub fn (l: Limiter) allow() -> Bool uses clock
```

Whether one event may happen now; takes its token if so (rate.Allow).

[Source: `std/rate.xo:95`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L95)

#### Limiter.allow_n {#Limiter.allow_n}

```xo
pub fn (l: Limiter) allow_n(n: Int) -> Bool uses clock
```

Whether n events may happen now; takes n tokens if so.

[Source: `std/rate.xo:98`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L98)

#### Limiter.reserve {#Limiter.reserve}

```xo
pub fn (l: Limiter) reserve() -> Reservation uses clock
```

Reserves a token for an event: act after `delay()`, or `cancel()` to
give the token back (rate.Reserve). Not ok when n is over the burst.

[Source: `std/rate.xo:102`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L102)

#### Limiter.reserve_n {#Limiter.reserve_n}

```xo
pub fn (l: Limiter) reserve_n(n: Int) -> Reservation uses clock
```

[Source: `std/rate.xo:104`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L104)

#### Limiter.wait {#Limiter.wait}

```xo
pub fn (l: Limiter) wait() -> () ! RateErr uses clock
```

Sleeps on the clock until one event may happen (rate.Wait).

[Source: `std/rate.xo:107`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L107)

#### Limiter.wait_n {#Limiter.wait_n}

```xo
pub fn (l: Limiter) wait_n(n: Int) -> () ! RateErr uses clock
```

Sleeps until n events may happen; Exceeds when n is over the burst.

[Source: `std/rate.xo:110`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L110)

#### Limiter.set_limit {#Limiter.set_limit}

```xo
pub fn (l: Limiter) set_limit(limit: Float) uses clock
```

Changes the limit, the tokens so far kept (rate.SetLimit).

[Source: `std/rate.xo:131`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L131)

#### Limiter.set_burst {#Limiter.set_burst}

```xo
pub fn (l: Limiter) set_burst(burst: Int) uses clock
```

Changes the burst (rate.SetBurst).

[Source: `std/rate.xo:141`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L141)

### Reservation {#Reservation}

```xo
pub struct Reservation {
  pub ok: Bool
  pub lim: Limiter
  pub tokens: Int
  pub time_to_act: Time
  pub limit: Float
  pub act: At
}
```

The tokens an event reserved and when it may happen (rate.Reservation).

[Source: `std/rate.xo:42`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L42)

#### Reservation.ok {#Reservation.ok}

```xo
pub fn (r: Reservation) ok() -> Bool
```

False when the limiter can never allow the event (n over the burst).

[Source: `std/rate.xo:151`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L151)

#### Reservation.delay {#Reservation.delay}

```xo
pub fn (r: Reservation) delay() -> Duration uses clock
```

How long to wait before acting: 0 when now is fine; the longest
Duration when not ok.

[Source: `std/rate.xo:155`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L155)

#### Reservation.cancel {#Reservation.cancel}

```xo
pub fn (r: Reservation) cancel() uses clock
```

Gives back the reservation's tokens, as far as later reservations
have not counted on them (rate.CancelAt).

[Source: `std/rate.xo:159`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L159)

### RateErr {#RateErr}

```xo
pub open enum RateErr {
  Exceeds(n: Int, burst: Int)
  Canceled
}
```

Why wait failed.

[Source: `std/rate.xo:53`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L53)

#### RateErr.display {#RateErr.display}

```xo
pub fn (e: RateErr) display() -> Str
```

`rate: Wait(n=5) exceeds limiter's burst 3`, `rate: canceled`.

[Source: `std/rate.xo:61`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L61)

### SometimesState {#SometimesState}

```xo
pub struct SometimesState {
  pub count: Int
  pub last: Time
}
```

Sometimes's state. Internal: use `do`.

[Source: `std/rate.xo:362`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L362)

### Sometimes {#Sometimes}

```xo
pub struct Sometimes {
  pub first: Int
  pub every: Int
  pub interval: Duration
  pub st: Mutex[SometimesState]
  pub clock: Clock[clock]
}
```

An action run only sometimes (rate.Sometimes, x/time v0.16.0
sometimes.go): `do` runs it on the first call, on each of the first
`first` calls, on every `every`th call, and when `interval` has passed
on the clock since it last ran; with none set it runs once, as Go's
zero value does (a sync.Once). A handle: copies share the count, and
tasks may call `do` at once (one runs the action at a time).

[Source: `std/rate.xo:373`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L373)

#### Sometimes.do {#Sometimes.do}

```xo
pub fn (s: Sometimes) do[fx: Effects](f: fn() uses fx) uses (clock, fx)
```

Runs f when one of the Sometimes's rules says so (Sometimes.Do), and
counts the call either way.

[Source: `std/rate.xo:389`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L389)

## Functions

### new {#new}

```xo
pub fn new(limit: Float, burst: Int, clock: Clock[clock]) -> Limiter
```

A limiter of limit tokens a second and a bucket of burst, full
(rate.NewLimiter); limit 0 with burst 0 allows nothing, INF everything.

[Source: `std/rate.xo:70`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L70)

### every {#every}

```xo
pub fn every(interval: Duration) -> Float
```

The limit of one token per interval (rate.Every; INF for 0 or less).

[Source: `std/rate.xo:77`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L77)

### sometimes {#sometimes}

```xo
pub fn sometimes(clock: Clock[clock], first: Int = 0, every: Int = 0, interval: Duration = 0s) -> Sometimes
```

A Sometimes reading `clock` for `interval` (rate.Sometimes{First,
Every, Interval}); 0 leaves a rule off.

[Source: `std/rate.xo:383`](https://github.com/xo-lang/xo/blob/main/std/rate.xo#L383)
