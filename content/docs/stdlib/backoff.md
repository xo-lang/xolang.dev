---
title: "std/backoff"
linkTitle: "backoff"
description: "Exponential backoff with jitter, a retry loop and a ticker, cenkalti/backoff v4's ExponentialBackOff, Retry and Ticker."
toc: true
module: "std/backoff"
source: "https://github.com/xo-lang/xo/blob/main/std/backoff.xo"
generated: "scripts/sync-content.py from `xo doc std/backoff`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Backoff`](#Backoff)
  - method [`Backoff.delay`](#Backoff.delay)
- type [`TickState`](#TickState)
- type [`Ticker`](#Ticker)
  - method [`Ticker.next`](#Ticker.next)
  - method [`Ticker.stop`](#Ticker.stop)
- fn [`retry`](#retry)
- fn [`retry_notify`](#retry_notify)
- fn [`always`](#always)
- fn [`ticker`](#ticker)
- fn [`interval`](#interval)
- fn [`randomized`](#randomized)
- fn [`nanos`](#nanos)

## Types

### Backoff {#Backoff}

```xo
pub struct Backoff {
  pub initial: Duration = 500ms
  pub multiplier: Float = 1.5
  pub randomization: Float = 0.5
  pub max_interval: Duration = 60s
  pub max_elapsed: Duration = 15m
  pub max_tries: Int = 0
}
```

The schedule (cenkalti/backoff v4's defaults): the first delay is
`initial`, each next one `multiplier` times the last up to
`max_interval`, each randomized within `randomization` of itself.

[Source: `std/backoff.xo:16`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L16)

#### Backoff.delay {#Backoff.delay}

```xo
pub fn (b: Backoff) delay(attempt: Int, rand: Rand) -> Duration uses rand
```

The delay before retry number attempt (0 for the first retry):
`initial` times `multiplier` attempt times, capped at `max_interval`,
randomized with one `rand.float()`.

[Source: `std/backoff.xo:32`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L32)

### TickState {#TickState}

```xo
pub struct TickState {
  pub ticks: Int
  pub due: Time?
  pub start: Time
}
```

A ticker's state. Internal: use `next` and `stop`.

[Source: `std/backoff.xo:93`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L93)

### Ticker {#Ticker}

```xo
pub struct Ticker {
  pub b: Backoff
  pub clock: Clock[clock]
  pub rand: Rand[rand]
  pub st: Mutex[TickState]
}
```

Ticks at the backoff's delays (cenkalti/backoff v4's Ticker): the
first at once, each next one the next delay after the last, until
`max_tries` ticks, `max_elapsed`, or `stop`. Go sends on a channel
from a goroutine; here the caller pulls: `next` sleeps on the clock
until the tick is due. A handle: copies share the schedule; one task
reads the ticks (two would each get the same tick).

[Source: `std/backoff.xo:106`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L106)

#### Ticker.next {#Ticker.next}

```xo
pub fn (t: Ticker) next() -> Time? uses (clock, rand)
```

The next tick's time, after sleeping until it is due (a cancellation
point), or None once the schedule has ended or `stop` ran. As Go's
run does after each tick is taken, the delay to the next tick is drawn
when this one is given, and the schedule ends when the time since the
start plus that delay passes `max_elapsed` (NextBackOff's Stop).

[Source: `std/backoff.xo:125`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L125)

#### Ticker.stop {#Ticker.stop}

```xo
pub fn (t: Ticker) stop()
```

Ends the ticks (Ticker.Stop): `next` answers None from now on, also a
call sleeping toward its tick. Stopping twice is fine.

[Source: `std/backoff.xo:158`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L158)

## Functions

### retry {#retry}

```xo
pub fn retry[T, E, fx: Effects](b: Backoff, clock: Clock, rand: Rand, op: fn() -> T ! E uses fx, retryable: fn(E) -> Bool) -> T ! E uses (clock, rand, fx)
```

Calls op until it succeeds, `retryable(e)` is false, or a limit of b
runs out, and then answers op's last result; sleeps on clock between
tries (a cancellation point: a cancelled task unwinds there).

[Source: `std/backoff.xo:39`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L39)

### retry_notify {#retry_notify}

```xo
pub fn retry_notify[T, E, fx: Effects, rx: Effects, nx: Effects](b: Backoff, clock: Clock, rand: Rand, op: fn() -> T ! E uses fx, retryable: fn(E) -> Bool uses rx, notify: fn(E, Duration) -> () uses nx) -> T ! E uses (clock, rand, fx, rx, nx)
```

retry, calling notify(e, d) with each error before sleeping d
(cenkalti/backoff v4's RetryNotify): to log or count the retries.
retryable and notify may have effects of their own (each its own
effect variable: op's need not include a log's).

[Source: `std/backoff.xo:65`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L65)

### always {#always}

```xo
pub fn always[E]() -> fn(E) -> Bool
```

A retryable that retries every error.

[Source: `std/backoff.xo:88`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L88)

### ticker {#ticker}

```xo
pub fn ticker(b: Backoff, clock: Clock[clock], rand: Rand[rand]) -> Ticker uses clock
```

A ticker of b on clock, drawing its jitter from rand (NewTicker; the
clock is NewTickerWithTimer's Timer). Its schedule starts now.

[Source: `std/backoff.xo:115`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L115)

### interval {#interval}

```xo
fn interval(b: Backoff, attempt: Int) -> Duration
```

The interval before randomizing for retry number attempt: Go's
currentInterval after attempt calls of incrementCurrentInterval.

[Source: `std/backoff.xo:164`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L164)

### randomized {#randomized}

```xo
fn randomized(factor: Float, r: Float, ci: Duration) -> Duration
```

Go's getRandomValueFromInterval: min + r (max - min + 1) nanoseconds.

[Source: `std/backoff.xo:186`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L186)

### nanos {#nanos}

```xo
fn nanos(x: Float) -> Duration
```

x nanoseconds as Go's time.Duration(x) on arm64: Int's largest or
smallest past them, 0 for NaN. An interval near Int's largest
randomizes past it (it faulted).

[Source: `std/backoff.xo:200`](https://github.com/xo-lang/xo/blob/main/std/backoff.xo#L200)
