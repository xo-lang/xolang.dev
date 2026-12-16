---
title: "std/task"
linkTitle: "task"
description: "Structured concurrency: task groups, semaphores, once values, budgets and timeouts, and concurrent maps."
toc: true
module: "std/task"
source: "https://github.com/xo-lang/xo/blob/main/std/task.xo"
generated: "scripts/sync-content.py from `xo doc std/task`; edit the doc comments in the Xo repo, not this file"
---
7 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Timed`](#Timed)
- type [`Isolated`](#Isolated)
- type [`Fault`](#Fault)
- type [`Budgeted`](#Budgeted)
- type [`Budget`](#Budget)
- type [`Group`](#Group)
  - method [`Group.spawn`](#Group.spawn)
  - method [`Group.spawn_background`](#Group.spawn_background)
  - method [`Group.spawn_pinned`](#Group.spawn_pinned)
- type [`Semaphore`](#Semaphore)
  - method [`Semaphore.with`](#Semaphore.with)
- type [`Once`](#Once)
  - method [`Once.get`](#Once.get)
- fn [`budget`](#budget)
- fn [`with_budget`](#with_budget)
- fn [`with_timeout`](#with_timeout)
- fn [`isolate`](#isolate)
- fn [`is_canceled`](#is_canceled)
- fn [`stop_requested`](#stop_requested)
- fn [`stopping`](#stopping)
- fn [`pin_main`](#pin_main)
- fn [`deadline`](#deadline)
- fn [`map_concurrent`](#map_concurrent)
- fn [`map_concurrent_until`](#map_concurrent_until)
- fn [`semaphore`](#semaphore)
- fn [`once`](#once)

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

[Source: `std/task.xo:174`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L174)

#### Group.spawn {#Group.spawn}

```xo
pub fn (g: Group) spawn[T, E, fx: Effects](f: fn() -> T ! E uses fx) -> Task[T, E] uses fx
```

[Source: `std/task.xo:175`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L175)

#### Group.spawn_background {#Group.spawn_background}

```xo
pub fn (g: Group) spawn_background[E, fx: Effects](f: fn() -> () ! E uses fx) uses fx
```

[Source: `std/task.xo:176`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L176)

#### Group.spawn_pinned {#Group.spawn_pinned}

```xo
pub fn (g: Group) spawn_pinned[T, E, fx: Effects](f: fn() -> T ! E uses fx) -> Task[T, E] uses fx
```

Group.spawn on an OS thread of its own (decision 0816 and its
addendum): f runs on that thread from its first line to its last, the
thread runs nothing else, waits park it, and it is not counted in the
worker limit. A foreground task of the group's creating scope as any
(no background form: a pinned thread in a C call would hold the scope's
close); its defers run on its thread. Send it requests on channels. On
wasm, spawn.

[Source: `std/task.xo:184`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L184)

### Semaphore {#Semaphore}

```xo
pub struct Semaphore {}
```

[Source: `std/task.xo:194`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L194)

#### Semaphore.with {#Semaphore.with}

```xo
pub fn (s: Semaphore) with[R, E, fx: Effects](f: fn() -> R ! E uses fx) -> R ! E uses fx
```

[Source: `std/task.xo:207`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L207)

### Once {#Once}

```xo
pub struct Once[T, E] {}
```

Single flight with a shared result (decision 0043): the first caller of
`get` runs f; concurrent and later callers wait for and share its result.
If the running caller is cancelled before f finishes, the next waiter
runs f instead. A failed result is shared too.

[Source: `std/task.xo:251`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L251)

#### Once.get {#Once.get}

```xo
pub fn (o: Once[T, E]) get[fx: Effects](f: fn() -> T ! E uses fx) -> T ! E uses fx
```

[Source: `std/task.xo:281`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L281)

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

### pin_main {#pin_main}

```xo
pub fn pin_main(at: rt.Loc)
```

Keeps main on the process's main thread (decision 0816): returns once
main runs there (moving it back if a worker had taken it), and from
then main's code resumes only there, across every wait, for thread
bound APIs such as AppKit's. Callable anywhere in main, more than
once; a fault in a task (see Scope.spawn_pinned). Main's waits keep
running other tasks on the main thread; a program that never calls it
lets an idle worker resume a woken main (decision 0286). On wasm, one
thread, it does nothing.

[Source: `std/task.xo:71`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L71)

### deadline {#deadline}

```xo
pub fn deadline(clock: Clock) -> Time? uses clock
```

The nearest with_timeout deadline the current task works under, as an
instant on clock, or None (decision 0430). A task keeps the deadline
in force where it was spawned.

[Source: `std/task.xo:80`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L80)

### map_concurrent {#map_concurrent}

```xo
pub fn map_concurrent[T, R, E, fx: Effects](items: List[T], limit: Int, f: fn(T) -> R ! E uses fx, at: rt.Loc) -> List[Result[R, E]] uses fx
```

[Source: `std/task.xo:88`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L88)

### map_concurrent_until {#map_concurrent_until}

```xo
pub fn map_concurrent_until[T, R, E, fx: Effects](clock: Clock, d: Duration, items: List[T], limit: Int, f: fn(T) -> R ! E uses fx, at: rt.Loc) -> List[Result[R, Timed[E]]] uses (clock, fx)
```

Like map_concurrent, but items not finished after d are cancelled and
give Err(TimedOut); finished results are kept, in input order.

[Source: `std/task.xo:137`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L137)

### semaphore {#semaphore}

```xo
pub fn semaphore(permits: Int, at: rt.Loc) -> Semaphore
```

[Source: `std/task.xo:200`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L200)

### once {#once}

```xo
pub fn once[T, E]() -> Once[T, E]
```

[Source: `std/task.xo:264`](https://github.com/xo-lang/xo/blob/main/std/task.xo#L264)
