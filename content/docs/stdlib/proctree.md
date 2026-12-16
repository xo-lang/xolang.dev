---
title: "std/proctree"
linkTitle: "proctree"
description: "Process trees: start a command as the root of a tree and stop the tree whole, the child and every process it started, in the shape of what Go programs build from os/exec's SysProcAttr (Setpgid, Setsid) and golang.org/x/sys/windows job objects; and list the processes the system shows."
toc: true
module: "std/proctree"
source: "https://github.com/xo-lang/xo/blob/main/std/proctree.xo"
generated: "scripts/sync-content.py from `xo doc std/proctree`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Tree`](#Tree)
  - method [`Tree.kill`](#Tree.kill)
  - method [`Tree.signal`](#Tree.signal)
  - method [`Tree.pids`](#Tree.pids)
  - method [`Tree.close`](#Tree.close)
- type [`ProcInfo`](#ProcInfo)
- type [`ProcStats`](#ProcStats)
- fn [`spawn`](#spawn)
- fn [`list`](#list)
- fn [`descendants`](#descendants)
- fn [`stats`](#stats)
- fn [`list_stats`](#list_stats)

## Types

### Tree {#Tree}

```xo
struct Tree {}
```

A started process tree: the child spawn started and every process it
starts. A handle; copies share it.

[Source: `std/proctree.xo:14`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L14)

#### Tree.kill {#Tree.kill}

```xo
fn (t: Tree) kill() -> () ! ProcErr uses proc
```

Kills every process in the tree: on Unix SIGSTOP to the group, then
in up to 10 rounds to each process descended from a stopped one that
left the group (so none forks or is handed to init meanwhile), then
SIGKILL to the group and to each; on Windows the job ends with status
137, wherever its processes moved. Also after the root's wait; a tree
with no process left is no error.

[Source: `std/proctree.xo:40`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L40)

#### Tree.signal {#Tree.signal}

```xo
fn (t: Tree) signal(signal: Str) -> () ! ProcErr uses proc
```

Sends the signal named (Child.kill's names) to the tree's process
group; on Windows "KILL" is kill, and any other name an `Io` error.

[Source: `std/proctree.xo:43`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L43)

#### Tree.pids {#Tree.pids}

```xo
fn (t: Tree) pids() -> List[Int] ! ProcErr uses proc
```

The IDs of the processes in the tree now, by pid: on Unix the group's
members and the root's descendants, on Windows the job's processes.

[Source: `std/proctree.xo:46`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L46)

#### Tree.close {#Tree.close}

```xo
fn (t: Tree) close()
```

Releases the tree. On Windows the job closes, which kills every process
left in it; the program's exit closes it too. On Unix nothing is
signalled: a tree outlives the program unless the program kills it.

[Source: `std/proctree.xo:50`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L50)

### ProcInfo {#ProcInfo}

```xo
struct ProcInfo {
  pid: Int
  ppid: Int
  pgid: Int
  name: Str
}
```

One process in a listing.

[Source: `std/proctree.xo:17`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L17)

### ProcStats {#ProcStats}

```xo
struct ProcStats {
  pid: Int
  started: Time?
  user_cpu: Duration?
  system_cpu: Duration?
  resident: Int?
}
```

One process's resource use as the system reports it (decision 0810).
A measure the system does not give this program (access denied, a
protected process, a kernel thread's resident size) is None; the
others are still read.

[Source: `std/proctree.xo:65`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L65)

## Functions

### spawn {#spawn}

```xo
fn spawn(cmd: Cmd, session: Bool = false) -> (Tree, Child) ! ProcErr uses proc
```

Starts cmd as the root of a new tree: on Unix in a new process group
(Cmd.new_group's), or with session in a new session with no
controlling terminal (setsid, Go's Setsid); on Windows in a new job
object with kill-on-close, the child created suspended, put in the
job, then resumed, and session ignored. The Child works as any other.

[Source: `std/proctree.xo:33`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L33)

### list {#list}

```xo
fn list(p: Proc) -> List[ProcInfo] ! ProcErr uses proc
```

Every process the system shows this program, by pid: Linux reads
/proc, macOS and FreeBSD sysctl kern.proc, Windows a Toolhelp32
snapshot. A process that ends while the listing runs may be left out.
A Proc narrowed with only() lists when it admits "ps", else
ProcErr.Denied("ps").

[Source: `std/proctree.xo:56`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L56)

### descendants {#descendants}

```xo
fn descendants(p: Proc, pid: Int) -> List[ProcInfo] ! ProcErr uses proc
```

The descendants of pid in one listing (pid itself not among them), by
pid.

[Source: `std/proctree.xo:59`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L59)

### stats {#stats}

```xo
fn stats(p: Proc, pid: Int) -> ProcStats ! ProcErr uses proc
```

pid's stats now: Linux /proc/PID/stat and status, macOS proc_pidinfo,
FreeBSD sysctl kern.proc.pid, Windows OpenProcess with
GetProcessTimes and K32GetProcessMemoryInfo. ProcErr.NotFound("pid N")
when no such process exists (it ended); ProcErr.Denied("ps") for a Proc
narrowed with only() that does not admit "ps", as list's.

[Source: `std/proctree.xo:83`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L83)

### list_stats {#list_stats}

```xo
fn list_stats(p: Proc) -> List[(ProcInfo, ProcStats)] ! ProcErr uses proc
```

Every process with its stats, by pid, in one call: on Windows one
NtQuerySystemInformation snapshot (no handle per process, so protected
and other users' processes have their measures), on FreeBSD list's
sysctl, on Linux and macOS each process read in the walk (a process
that ends meanwhile is left out). Denied as list's.

[Source: `std/proctree.xo:89`](https://github.com/xo-lang/xo/blob/main/std/proctree.xo#L89)
