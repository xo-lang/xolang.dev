---
title: "Concurrency"
description: "Tasks live in scopes, channels connect them, and a Mutex or Atomic is the only shared mutable state."
weight: 3
---

Concurrency in Xo is structured: every task is started in a scope, and no
task outlives the scope that started it. There is no `go` statement that
starts a task nobody waits for, and no `ctx` parameter to pass around.
Cancellation and deadlines flow down the tree of scopes.

## Scopes and tasks

{{% example "book/conc-scope" %}}

- `scope s { ... }` is an expression; its value is the body's value.
- `s.spawn(f)` starts a task and returns a handle. `t.await` waits for it
  and gives its result, so `orders.await?` passes an error up as `?` does
  anywhere.
- When the body leaves early (a `return`, a `?`, an error), the scope
  cancels its other tasks and waits for them to unwind. The second test
  shows it: the order lookup fails at 200ms and `page` returns then,
  without waiting for the 300ms user lookup.
- A task that fails with an error nobody awaited, or that faults, cancels
  the rest of the scope too, and its error leaves the scope as if by `?`.
- The tests use `os.clock`, so the sleeps take no real time and the
  timings are exact (see [chapter 5](/docs/book/05-testing-with-fakes/)).

## Channels

{{% example "book/conc-channels" %}}

- `Chan[T].new(cap: N)` makes a channel with a buffer of N. `send` waits
  while the buffer is full.
- `for x in ch { ... }` receives until the channel is closed and drained,
  so closing `jobs` is what ends the workers' loops, and closing `results`
  ends the body's.
- The last worker out closes `results`. The workers count themselves with
  an `Atomic[Int]`, whose `add` returns the new value.
- `requires workers > 0` states the precondition: with no workers nobody
  would close `results`.
- `ch.try_send` and `ch.try_recv` never wait, and `select` waits on several
  channel operations at once, with an `after` arm for a timeout.

## Limits, timeouts, and shared state

{{% example "book/conc-limits" %}}

- `task.map_concurrent(items, limit, f)` runs `f` on every item, at most
  `limit` at once, and returns the results in input order. One failure
  does not stop the others: each result is a `Result`.
- `task.with_timeout(clock, d, f)` runs `f` in a child scope. When `d`
  passes first it cancels the scope, waits for it to unwind, and returns
  `Err(TimedOut)`.
- `Mutex[T].with(fn(var t) { ... })` gives one task at a time the value to
  change; the change is written back when the closure returns.
  `with_read` gives a read-only view shared with other readers.

A closure captures by value, so a task cannot change a variable of the
code that spawned it. Share state through a `Mutex` or an `Atomic` handle
instead:

{{% mistake "sharedcount" %}}

## Cancellation

- Cancellation is sticky: once a task is cancelled, every blocking
  operation it reaches reports it.
- A blocking call that returns a `Result` reports it as its `Canceled`
  error (`http.ClientErr.Canceled`, `FsErr.Canceled`). One that cannot
  fail, such as `clock.sleep` or a channel `send`, unwinds the task and
  runs its `defer` blocks.
- `task.is_canceled()` checks without blocking.

## Testing concurrent code

`xo test --explore=N` reruns each concurrent test that passed under more
scheduler seeds and reports the first seed that fails; `test "x" seed N`
pins one. Every test above passes under `--explore=50`.

## What to take away

- Start tasks in a scope; the scope waits for them, and cancels them when
  it leaves early.
- Connect tasks with channels, and close a channel to say no more is
  coming.
- Bound fan-out with `map_concurrent`'s limit and slow calls with
  `with_timeout`.
- Share mutable state only through `Mutex` and `Atomic`.

Back to the [book overview](/docs/book/).
