---
title: "std/task"
linkTitle: "task"
description: "Structured concurrency: task groups, semaphores, once values, budgets and timeouts, and concurrent maps."
toc: true
module: "std/task"
source: "https://github.com/xo-lang/xo/blob/main/std/task.xo"
generated: "scripts/sync-content.py from `xo doc std/task`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Timed`](#Timed)
- type [`Isolated`](#Isolated)
- type [`Fault`](#Fault)
- type [`Budgeted`](#Budgeted)
- type [`Budget`](#Budget)
- type [`Group`](#Group)
  - method [`Group.spawn`](#Group.spawn)
  - method [`Group.spawn_background`](#Group.spawn_background)
- type [`Semaphore`](#Semaphore)
  - method [`Semaphore.with`](#Semaphore.with)
  - method [`Semaphore.take`](#Semaphore.take)
  - method [`Semaphore.wait`](#Semaphore.wait)
  - method [`Semaphore.give`](#Semaphore.give)
- type [`Once`](#Once)
  - method [`Once.get`](#Once.get)
  - method [`Once.get_slow`](#Once.get_slow)
- fn [`budget`](#budget)
- fn [`with_budget`](#with_budget)
- fn [`with_timeout`](#with_timeout)
- fn [`isolate`](#isolate)
- fn [`is_canceled`](#is_canceled)
- fn [`stop_requested`](#stop_requested)
- fn [`stopping`](#stopping)
- fn [`deadline`](#deadline)
- fn [`map_concurrent`](#map_concurrent)
- fn [`map_concurrent_until`](#map_concurrent_until)
- fn [`semaphore`](#semaphore)
- fn [`once`](#once)
- fn [`once_addr`](#once_addr)
- fn [`once_at`](#once_at)

## Types

### Timed {#Timed}

```xo
pub enum Timed[E] {
  TimedOut
  Failed(from E)
} derive Display
```

[Source: `std/task.xo:16`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L16)

### Isolated {#Isolated}

```xo
pub enum Isolated[E] {
  Faulted(info: Fault)
  Failed(from E)
} derive Display
```

[Source: `std/task.xo:21`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L21)

### Fault {#Fault}

```xo
pub struct Fault {
  pub msg: Str
  pub location: Str
  pub frames: List[Str]
} derive Display
```

[Source: `std/task.xo:26`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L26)

### Budgeted {#Budgeted}

```xo
pub enum Budgeted[E] {
  Exceeded(resource: Str)
  Failed(from E)
} derive Display
```

The outcome of task.with_budget (decision 0173): a ceiling was passed
(resource is "cpu", "alloc", or "steps"), or f failed.

[Source: `std/task.xo:34`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L34)

### Budget {#Budget}

```xo
pub struct Budget {
  pub cpu: Duration
  pub alloc: Int
  pub steps: Int
}
```

Ceilings on the work of a call run by task.with_budget (decision
0173): running time, bytes allocated, and steps (loop iterations and
calls). Zero means no ceiling.

[Source: `std/task.xo:42`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L42)

### Group {#Group}

```xo
pub struct Group {}
```

A task group (core 7.1): created by `s.group()` or given as `os.tasks`.
Its tasks belong to the scope that created it.

[Source: `std/task.xo:160`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L160)

#### Group.spawn {#Group.spawn}

```xo
pub fn (g: Group) spawn[T, E, fx: Effects](f: fn() -> T ! E uses fx) -> Task[T, E] uses fx
```

[Source: `std/task.xo:161`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L161)

#### Group.spawn_background {#Group.spawn_background}

```xo
pub fn (g: Group) spawn_background[E, fx: Effects](f: fn() -> () ! E uses fx) uses fx
```

[Source: `std/task.xo:162`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L162)

### Semaphore {#Semaphore}

```xo
pub struct Semaphore {
  handoff: Chan[()]
  free: Atomic[Int]
  waiters: Atomic[Int]
}
```

[Source: `std/task.xo:172`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L172)

#### Semaphore.with {#Semaphore.with}

```xo
pub fn (s: Semaphore) with[R, E, fx: Effects](f: fn() -> R ! E uses fx) -> R ! E uses fx
```

[Source: `std/task.xo:185`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L185)

#### Semaphore.take {#Semaphore.take}

```xo
fn (s: Semaphore) take() -> Bool
```

Takes a permit from free if one is there.

[Source: `std/task.xo:194`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L194)

#### Semaphore.wait {#Semaphore.wait}

```xo
fn (s: Semaphore) wait()
```

Waits for a permit (a cancellation point while it blocks; a canceled
waiter holds none).

[Source: `std/task.xo:207`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L207)

#### Semaphore.give {#Semaphore.give}

```xo
fn (s: Semaphore) give()
```

[Source: `std/task.xo:218`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L218)

### Once {#Once}

```xo
pub struct Once[T, E] {
  st: Mutex[Option[Result[List[T], Isolated[E]]]]
  done: Secret[Atomic[Int]]
}
```

Single flight with a shared result (decision 0043): the first caller of
`get` runs f; concurrent and later callers wait for and share its result.
If the running caller is cancelled before f finishes, the next waiter
runs f instead. A failed result is shared too.

[Source: `std/task.xo:229`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L229)

#### Once.get {#Once.get}

```xo
pub fn (o: Once[T, E]) get[fx: Effects](f: fn() -> T ! E uses fx) -> T ! E uses fx
```

[Source: `std/task.xo:254`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L254)

#### Once.get_slow {#Once.get_slow}

```xo
fn (o: Once[T, E]) get_slow[fx: Effects](a: Int, f: fn() -> T ! E uses fx) -> T ! E uses fx
```

get when no box address is published (kept out of get, so get's load
and test inline at the caller without this body's frame): a is Once.done,
-1 for a done Once whose box has no address (the Go backend), else 0.

[Source: `std/task.xo:267`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L267)

## Functions

### budget {#budget}

```xo
pub fn budget(cpu: Duration = 0s, alloc: Int = 0, steps: Int = 0) -> Budget
```

[Source: `std/task.xo:48`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L48)

### with_budget {#with_budget}

```xo
pub fn with_budget[T, E, fx: Effects](clock: Clock, b: Budget, f: fn() -> T ! E uses fx) -> T ! Budgeted[E] uses (clock, fx)
```

Runs f in a child scope under the budget b: when a ceiling is passed
the scope is canceled, its tasks unwind at their next loop iteration or
call, and the result is Err(Exceeded(resource)).

[Source: `std/task.xo:53`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L53)

### with_timeout {#with_timeout}

```xo
pub fn with_timeout[T, E, fx: Effects](clock: Clock, d: Duration, f: fn() -> T ! E uses fx) -> T ! Timed[E] uses (clock, fx)
```

[Source: `std/task.xo:55`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L55)

### isolate {#isolate}

```xo
pub fn isolate[T, E, fx: Effects](f: fn() -> T ! E uses fx) -> T ! Isolated[E] uses fx
```

[Source: `std/task.xo:56`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L56)

### is_canceled {#is_canceled}

```xo
pub fn is_canceled() -> Bool
```

[Source: `std/task.xo:57`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L57)

### stop_requested {#stop_requested}

```xo
pub fn stop_requested() -> Bool
```

The first shutdown signal arrived (core 7.5).

[Source: `std/task.xo:59`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L59)

### stopping {#stopping}

```xo
pub fn stopping() -> Chan[()]
```

A channel closed when a stop is requested (core 7.5).

[Source: `std/task.xo:61`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L61)

### deadline {#deadline}

```xo
pub fn deadline(clock: Clock) -> Time? uses clock
```

The nearest with_timeout deadline the current task works under, as an
instant on clock, or None (decision 0430). A task keeps the deadline
in force where it was spawned.

[Source: `std/task.xo:66`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L66)

### map_concurrent {#map_concurrent}

```xo
pub fn map_concurrent[T, R, E, fx: Effects](items: List[T], limit: Int, f: fn(T) -> R ! E uses fx, at: rt.Loc) -> List[Result[R, E]] uses fx
```

[Source: `std/task.xo:74`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L74)

### map_concurrent_until {#map_concurrent_until}

```xo
pub fn map_concurrent_until[T, R, E, fx: Effects](clock: Clock, d: Duration, items: List[T], limit: Int, f: fn(T) -> R ! E uses fx, at: rt.Loc) -> List[Result[R, Timed[E]]] uses (clock, fx)
```

Like map_concurrent, but items not finished after d are cancelled and
give Err(TimedOut); finished results are kept, in input order.

[Source: `std/task.xo:123`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L123)

### semaphore {#semaphore}

```xo
pub fn semaphore(permits: Int, at: rt.Loc) -> Semaphore
```

[Source: `std/task.xo:178`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L178)

### once {#once}

```xo
pub fn once[T, E]() -> Once[T, E]
```

[Source: `std/task.xo:242`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L242)

### once_addr {#once_addr}

```xo
fn once_addr[T](box: List[T]) -> Int
```

The address of box's object, for Once.done (decision 0597 part 2:
native rt.obj_addr in std/native/task_native.xo; 0 on the Go backend,
whose collector keeps no address in an Int, so its gets take the read
lock as before).

[Source: `std/task.xo:248`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L248)

### once_at {#once_at}

```xo
fn once_at[T](a: Int) -> T
```

The value in the box at address a (once_addr) of a done Once, which
the caller holds (native only: the Go backend never publishes one).

[Source: `std/task.xo:252`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L252)
