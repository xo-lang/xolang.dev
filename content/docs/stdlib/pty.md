---
title: "std/pty"
linkTitle: "pty"
description: "Pseudo-terminals in the shape of Go's github.com/creack/pty (Open, Start, Getsize, Setsize, InheritSize) and golang.org/x/term (MakeRaw, Restore): open a master and slave pair, start a child with the slave as its controlling terminal, resize it, and switch its line discipline between raw and cooked."
toc: true
module: "std/pty"
source: "https://github.com/xo-lang/xo/blob/main/std/pty.xo"
generated: "scripts/sync-content.py from `xo doc std/pty`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Pty`](#Pty)
  - method [`Pty.read`](#Pty.read)
  - method [`Pty.write`](#Pty.write)
  - method [`Pty.set_read_deadline`](#Pty.set_read_deadline)
  - method [`Pty.size`](#Pty.size)
  - method [`Pty.set_size`](#Pty.set_size)
  - method [`Pty.set_raw`](#Pty.set_raw)
  - method [`Pty.close`](#Pty.close)
- type [`Size`](#Size)
- type [`Attach`](#Attach)
- type [`RawState`](#RawState)
  - method [`RawState.restore`](#RawState.restore)
- fn [`open`](#open)
- fn [`spawn`](#spawn)
- fn [`start`](#start)
- fn [`inherit_size`](#inherit_size)
- fn [`make_raw`](#make_raw)

## Types

### Pty {#Pty}

```xo
struct Pty {}
```

The master side of a pseudo-terminal; a handle, copies share it.
Reads return what the child writes to the terminal (its echo too);
writes reach the child as typed input.

[Source: `std/pty.xo:13`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L13)

#### Pty.read {#Pty.read}

```xo
fn (p: Pty) read(max: Int) -> Bytes? ! ProcErr uses proc
```

Reads at most max bytes the terminal's side wrote (max at most 1 MiB):
none at the end, once every holder of the slave closed it (the child
exited).

[Source: `std/pty.xo:55`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L55)

#### Pty.write {#Pty.write}

```xo
fn (p: Pty) write(data: Bytes) -> () ! ProcErr uses proc
```

Writes data as typed input; the line discipline echoes it in cooked
mode.

[Source: `std/pty.xo:58`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L58)

#### Pty.set_read_deadline {#Pty.set_read_deadline}

```xo
fn (p: Pty) set_read_deadline(clock: Clock, t: Time?) uses clock
```

read gives up at t with a `Timeout` error (none clears it), as
Child.set_read_deadline.

[Source: `std/pty.xo:61`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L61)

#### Pty.size {#Pty.size}

```xo
fn (p: Pty) size() -> Size ! ProcErr uses proc
```

The terminal's window size (TIOCGWINSZ; on Windows the size last set).

[Source: `std/pty.xo:63`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L63)

#### Pty.set_size {#Pty.set_size}

```xo
fn (p: Pty) set_size(s: Size) -> () ! ProcErr uses proc
```

Sets the window size (TIOCSWINSZ, ResizePseudoConsole); the child gets
SIGWINCH.

[Source: `std/pty.xo:66`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L66)

#### Pty.set_raw {#Pty.set_raw}

```xo
fn (p: Pty) set_raw(on: Bool) -> () ! ProcErr uses proc
```

Raw (on) or cooked (off) mode on the terminal's line discipline, the
flags of cfmakeraw; on Windows nothing (a ConPTY has none to set).

[Source: `std/pty.xo:69`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L69)

#### Pty.close {#Pty.close}

```xo
fn (p: Pty) close()
```

Closes the master; the child's side reads the end. Closing twice does
nothing.

[Source: `std/pty.xo:72`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L72)

### Size {#Size}

```xo
struct Size {
  rows: Int
  cols: Int
  x_pixels: Int = 0
  y_pixels: Int = 0
}
```

A terminal's window size (struct winsize): rows and columns, and the
size in pixels most programs ignore.

[Source: `std/pty.xo:17`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L17)

### Attach {#Attach}

```xo
enum Attach {
  All
  ControllingOnly
}
```

What a child started on a pty gets: `All` the slave on its standard
input, output and error and as its controlling terminal (creack's
Start); `ControllingOnly` the controlling terminal only, its standard
streams as the Cmd sets them (pipes by default), so a program can read
the child's output apart from what it prompts for on /dev/tty.

[Source: `std/pty.xo:29`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L29)

### RawState {#RawState}

```xo
struct RawState {}
```

This program's own terminal as make_raw found it.

[Source: `std/pty.xo:35`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L35)

#### RawState.restore {#RawState.restore}

```xo
fn (s: RawState) restore() -> () ! ProcErr uses stdio
```

Restores the terminal make_raw changed.

[Source: `std/pty.xo:81`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L81)

## Functions

### open {#open}

```xo
fn open(p: Proc) -> (Pty, Str) ! ProcErr uses proc
```

Opens a pseudo-terminal pair (posix_openpt, grantpt, unlockpt): the
master and the slave's path ("/dev/ttys004"; "" on Windows, where it is
a ConPTY).

[Source: `std/pty.xo:40`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L40)

### spawn {#spawn}

```xo
fn spawn(p: Pty, cmd: Cmd, attach: Attach = Attach.All, size: Size? = None) -> Child ! ProcErr uses proc
```

Starts cmd in a new session with the slave of p as its controlling
terminal, and with `Attach.All` on its three standard streams too
(then `Cmd.stdin(data)` and `merge_stderr` are an `Io` error). With a
size, the terminal gets it first. The Child works as any other: wait,
kill, and kill_group (the session is a process group).

[Source: `std/pty.xo:47`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L47)

### start {#start}

```xo
fn start(proc: Proc, cmd: Cmd, attach: Attach = Attach.All, size: Size? = None) -> (Pty, Child) ! ProcErr uses proc
```

open, then spawn: creack's Start and StartWithSize.

[Source: `std/pty.xo:50`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L50)

### inherit_size {#inherit_size}

```xo
fn inherit_size(from: Stdio, to: Pty) -> () ! ProcErr uses (stdio, proc)
```

Gives to the size of this program's terminal on from (creack's
InheritSize): an `Io` error when from is not a terminal.

[Source: `std/pty.xo:76`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L76)

### make_raw {#make_raw}

```xo
fn make_raw(io: Stdio) -> RawState ! ProcErr uses stdio
```

Puts this program's own terminal (standard input) in raw mode, as
x/term's MakeRaw, and returns how it was.

[Source: `std/pty.xo:79`](https://github.com/xo-lang/xo/blob/main/std/pty.xo#L79)
