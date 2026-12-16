---
title: "std/testing"
linkTitle: "testing"
description: "The fakes tests run on (FakeNet, FakeClock, MemFs, FakeEnv, FakeStdio, FakeProc and a test keyring), generators, and captured logs."
toc: true
module: "std/testing"
source: "https://github.com/xo-lang/xo/blob/main/std/testing.xo"
generated: "scripts/sync-content.py from `xo doc std/testing`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`TestOs`](#TestOs)
- type [`Expect`](#Expect)
- type [`Gen`](#Gen)
  - method [`Gen.int`](#Gen.int)
  - method [`Gen.int_in`](#Gen.int_in)
  - method [`Gen.bool`](#Gen.bool)
  - method [`Gen.chance`](#Gen.chance)
  - method [`Gen.bytes`](#Gen.bytes)
  - method [`Gen.str`](#Gen.str)
  - method [`Gen.pick`](#Gen.pick)
  - method [`Gen.value`](#Gen.value)
  - method [`Gen.expect`](#Gen.expect)
- type [`FakeNet`](#FakeNet)
  - method [`FakeNet.listen`](#FakeNet.listen)
  - method [`FakeNet.dial`](#FakeNet.dial)
  - method [`FakeNet.dial_timeout`](#FakeNet.dial_timeout)
  - method [`FakeNet.lookup_host`](#FakeNet.lookup_host)
  - method [`FakeNet.interfaces`](#FakeNet.interfaces)
  - method [`FakeNet.only`](#FakeNet.only)
  - method [`FakeNet.handle`](#FakeNet.handle)
  - method [`FakeNet.handle_tls`](#FakeNet.handle_tls)
  - method [`FakeNet.fail`](#FakeNet.fail)
  - method [`FakeNet.fail_next`](#FakeNet.fail_next)
  - method [`FakeNet.clear_failures`](#FakeNet.clear_failures)
  - method [`FakeNet.requests`](#FakeNet.requests)
- type [`FakeClock`](#FakeClock)
  - method [`FakeClock.now`](#FakeClock.now)
  - method [`FakeClock.sleep`](#FakeClock.sleep)
  - method [`FakeClock.sleep_or_cancel`](#FakeClock.sleep_or_cancel)
  - method [`FakeClock.since`](#FakeClock.since)
  - method [`FakeClock.advance`](#FakeClock.advance)
  - method [`FakeClock.set`](#FakeClock.set)
  - method [`FakeClock.sleeps`](#FakeClock.sleeps)
- type [`FsOp`](#FsOp)
- type [`MemFs`](#MemFs)
  - method [`MemFs.sub`](#MemFs.sub)
  - method [`MemFs.cwd`](#MemFs.cwd)
  - method [`MemFs.cwd_path`](#MemFs.cwd_path)
  - method [`MemFs.read_only`](#MemFs.read_only)
  - method [`MemFs.write_only`](#MemFs.write_only)
  - method [`MemFs.case_sensitive`](#MemFs.case_sensitive)
  - method [`MemFs.stat`](#MemFs.stat)
  - method [`MemFs.exists`](#MemFs.exists)
  - method [`MemFs.disk_usage`](#MemFs.disk_usage)
  - method [`MemFs.read`](#MemFs.read)
  - method [`MemFs.read_text`](#MemFs.read_text)
  - method [`MemFs.read_dir`](#MemFs.read_dir)
  - method [`MemFs.walk`](#MemFs.walk)
  - method [`MemFs.write`](#MemFs.write)
  - method [`MemFs.create_temp`](#MemFs.create_temp)
  - method [`MemFs.rename`](#MemFs.rename)
  - method [`MemFs.remove`](#MemFs.remove)
  - method [`MemFs.remove_all`](#MemFs.remove_all)
  - method [`MemFs.create_dir_all`](#MemFs.create_dir_all)
  - method [`MemFs.set_modified`](#MemFs.set_modified)
  - method [`MemFs.open`](#MemFs.open)
  - method [`MemFs.create`](#MemFs.create)
  - method [`MemFs.open_append`](#MemFs.open_append)
  - method [`MemFs.open_rw`](#MemFs.open_rw)
  - method [`MemFs.create_new`](#MemFs.create_new)
  - method [`MemFs.append`](#MemFs.append)
  - method [`MemFs.copy`](#MemFs.copy)
  - method [`MemFs.mode`](#MemFs.mode)
  - method [`MemFs.set_mode`](#MemFs.set_mode)
  - method [`MemFs.symlink`](#MemFs.symlink)
  - method [`MemFs.read_link`](#MemFs.read_link)
  - method [`MemFs.glob`](#MemFs.glob)
  - method [`MemFs.lock`](#MemFs.lock)
  - method [`MemFs.try_lock`](#MemFs.try_lock)
  - method [`MemFs.fail_next`](#MemFs.fail_next)
  - method [`MemFs.set_case_sensitive`](#MemFs.set_case_sensitive)
  - method [`MemFs.set_disk_usage`](#MemFs.set_disk_usage)
  - method [`MemFs.files`](#MemFs.files)
- type [`FakeEnv`](#FakeEnv)
  - method [`FakeEnv.get`](#FakeEnv.get)
  - method [`FakeEnv.vars`](#FakeEnv.vars)
  - method [`FakeEnv.args`](#FakeEnv.args)
  - method [`FakeEnv.program`](#FakeEnv.program)
  - method [`FakeEnv.home`](#FakeEnv.home)
  - method [`FakeEnv.only`](#FakeEnv.only)
  - method [`FakeEnv.config_dir`](#FakeEnv.config_dir)
  - method [`FakeEnv.cache_dir`](#FakeEnv.cache_dir)
  - method [`FakeEnv.hostname`](#FakeEnv.hostname)
  - method [`FakeEnv.local_app_data`](#FakeEnv.local_app_data)
  - method [`FakeEnv.set`](#FakeEnv.set)
  - method [`FakeEnv.set_args`](#FakeEnv.set_args)
- type [`FakeStdio`](#FakeStdio)
  - method [`FakeStdio.print`](#FakeStdio.print)
  - method [`FakeStdio.println`](#FakeStdio.println)
  - method [`FakeStdio.eprint`](#FakeStdio.eprint)
  - method [`FakeStdio.eprintln`](#FakeStdio.eprintln)
  - method [`FakeStdio.write`](#FakeStdio.write)
  - method [`FakeStdio.read_line`](#FakeStdio.read_line)
  - method [`FakeStdio.read_all`](#FakeStdio.read_all)
  - method [`FakeStdio.lines`](#FakeStdio.lines)
  - method [`FakeStdio.stdin_is_tty`](#FakeStdio.stdin_is_tty)
  - method [`FakeStdio.stdout_is_tty`](#FakeStdio.stdout_is_tty)
  - method [`FakeStdio.stderr_is_tty`](#FakeStdio.stderr_is_tty)
  - method [`FakeStdio.width`](#FakeStdio.width)
  - method [`FakeStdio.read_secret`](#FakeStdio.read_secret)
  - method [`FakeStdio.raw_input`](#FakeStdio.raw_input)
  - method [`FakeStdio.read_bytes`](#FakeStdio.read_bytes)
  - method [`FakeStdio.read_all_bytes`](#FakeStdio.read_all_bytes)
  - method [`FakeStdio.size`](#FakeStdio.size)
  - method [`FakeStdio.set_read_deadline`](#FakeStdio.set_read_deadline)
  - method [`FakeStdio.screen_mode`](#FakeStdio.screen_mode)
  - method [`FakeStdio.mouse_mode`](#FakeStdio.mouse_mode)
  - method [`FakeStdio.pause_modes`](#FakeStdio.pause_modes)
  - method [`FakeStdio.set_input`](#FakeStdio.set_input)
  - method [`FakeStdio.set_tty`](#FakeStdio.set_tty)
  - method [`FakeStdio.set_size`](#FakeStdio.set_size)
  - method [`FakeStdio.hold_input`](#FakeStdio.hold_input)
  - method [`FakeStdio.set_input_bytes`](#FakeStdio.set_input_bytes)
  - method [`FakeStdio.output`](#FakeStdio.output)
  - method [`FakeStdio.errors`](#FakeStdio.errors)
- type [`FakeProc`](#FakeProc)
  - method [`FakeProc.exit`](#FakeProc.exit)
  - method [`FakeProc.set_grace`](#FakeProc.set_grace)
  - method [`FakeProc.run`](#FakeProc.run)
  - method [`FakeProc.only`](#FakeProc.only)
  - method [`FakeProc.cmd`](#FakeProc.cmd)
  - method [`FakeProc.pipeline`](#FakeProc.pipeline)
  - method [`FakeProc.exit_code`](#FakeProc.exit_code)
  - method [`FakeProc.signal_after`](#FakeProc.signal_after)
  - method [`FakeProc.on_run`](#FakeProc.on_run)
  - method [`FakeProc.kill`](#FakeProc.kill)
  - method [`FakeProc.notify`](#FakeProc.notify)
  - method [`FakeProc.stop_notify`](#FakeProc.stop_notify)
  - method [`FakeProc.ignore`](#FakeProc.ignore)
  - method [`FakeProc.ignored`](#FakeProc.ignored)
  - method [`FakeProc.reset`](#FakeProc.reset)
  - method [`FakeProc.request_stop`](#FakeProc.request_stop)
  - method [`FakeProc.detach`](#FakeProc.detach)
  - method [`FakeProc.pid`](#FakeProc.pid)
  - method [`FakeProc.ppid`](#FakeProc.ppid)
  - method [`FakeProc.usage`](#FakeProc.usage)
  - method [`FakeProc.children_usage`](#FakeProc.children_usage)
  - method [`FakeProc.killed`](#FakeProc.killed)
  - method [`FakeProc.runs`](#FakeProc.runs)
- fn [`expect`](#expect)
- fn [`gen`](#gen)
- fn [`reference`](#reference)
- fn [`hostile_ints`](#hostile_ints)
- fn [`hostile_uints`](#hostile_uints)
- fn [`hostile_lengths`](#hostile_lengths)
- fn [`hostile_digits`](#hostile_digits)
- fn [`hostile_hex`](#hostile_hex)
- fn [`hostile_utf8`](#hostile_utf8)
- fn [`hostile_cut_utf8`](#hostile_cut_utf8)
- fn [`hostile_depths`](#hostile_depths)
- fn [`hostile_nest`](#hostile_nest)
- fn [`logs`](#logs)
- fn [`fake_db`](#fake_db)
- fn [`check_fs`](#check_fs)
- fn [`growth`](#growth)
- fn [`run_main`](#run_main)
- fn [`peer_listen`](#peer_listen)
- fn [`peer_serve`](#peer_serve)

## Types

### TestOs {#TestOs}

```xo
struct TestOs {
  net: FakeNet
  fs: MemFs
  clock: FakeClock
  rand: Rand[rand]
  env: FakeEnv
  stdio: FakeStdio
  proc: FakeProc
  secrets: Secrets
  tasks: task.Group
}
```

[Source: `std/testing.xo:19`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L19)

### Expect {#Expect}

```xo
struct Expect[T] {}
```

[Source: `std/testing.xo:34`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L34)

### Gen {#Gen}

```xo
struct Gen {}
```

A property test's case generator (decision 0764): a parameter of type
Gen is the case's generator itself, and every draw goes through the
case's recorded choices, so an input built by hand replays, shrinks
and is reported like a generated one. Draws shrink toward the first
value (0, `lo`, false, the empty Bytes and Str, the first element).

[Source: `std/testing.xo:44`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L44)

#### Gen.int {#Gen.int}

```xo
fn (g: Gen) int() -> Int
```

The property tests' Int (small values and edges preferred).

[Source: `std/testing.xo:46`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L46)

#### Gen.int_in {#Gen.int_in}

```xo
fn (g: Gen) int_in(lo: Int, hi: Int) -> Int
```

An Int in lo..=hi; a fault when hi \< lo.

[Source: `std/testing.xo:48`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L48)

#### Gen.bool {#Gen.bool}

```xo
fn (g: Gen) bool() -> Bool
```

[Source: `std/testing.xo:49`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L49)

#### Gen.chance {#Gen.chance}

```xo
fn (g: Gen) chance(n: Int) -> Bool
```

true one time in n (always for n \<= 1); shrinks toward false.

[Source: `std/testing.xo:51`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L51)

#### Gen.bytes {#Gen.bytes}

```xo
fn (g: Gen) bytes(max: Int) -> Bytes
```

Up to max bytes, any values.

[Source: `std/testing.xo:53`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L53)

#### Gen.str {#Gen.str}

```xo
fn (g: Gen) str(max: Int) -> Str
```

Up to max runes of the generated strings' alphabet.

[Source: `std/testing.xo:55`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L55)

#### Gen.pick {#Gen.pick}

```xo
fn (g: Gen) pick[T](xs: List[T]) -> T
```

An element of xs; a fault when xs is empty.

[Source: `std/testing.xo:57`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L57)

#### Gen.value {#Gen.value}

```xo
fn (g: Gen) value[T]() -> T
```

What a property test's parameter of type T would be.

[Source: `std/testing.xo:59`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L59)

#### Gen.expect {#Gen.expect}

```xo
fn (g: Gen) expect(kind: Str, input: Bytes, answer: Str)
```

An answer the test's Go reference program checks (decision 0764 item
7): `xo test --fuzz --ref` sends kind and input to it and fails the
case when its answer is not answer; plain `xo test` compares with
the answers a corpus file stores (`want` lines). kind is a word (no
space), answer one line; a fault otherwise.

[Source: `std/testing.xo:65`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L65)

### FakeNet {#FakeNet}

```xo
struct FakeNet {}
```

[Source: `std/testing.xo:104`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L104)

#### FakeNet.listen {#FakeNet.listen}

```xo
fn (n: FakeNet) listen(addr: Str) -> Listener ! NetErr uses net.listen
```

[Source: `std/testing.xo:105`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L105)

#### FakeNet.dial {#FakeNet.dial}

```xo
fn (n: FakeNet) dial(addr: Str) -> Conn ! NetErr uses net.dial
```

[Source: `std/testing.xo:106`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L106)

#### FakeNet.dial_timeout {#FakeNet.dial_timeout}

```xo
fn (n: FakeNet) dial_timeout(addr: Str, d: Duration) -> Conn ! NetErr uses net.dial
```

[Source: `std/testing.xo:107`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L107)

#### FakeNet.lookup_host {#FakeNet.lookup_host}

```xo
fn (n: FakeNet) lookup_host(host: Str) -> List[Str] ! NetErr uses net.dial
```

[Source: `std/testing.xo:108`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L108)

#### FakeNet.interfaces {#FakeNet.interfaces}

```xo
fn (n: FakeNet) interfaces() -> List[NetInterface] ! NetErr uses net.listen
```

[Source: `std/testing.xo:109`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L109)

#### FakeNet.only {#FakeNet.only}

```xo
fn (n: FakeNet) only(hosts: List[Str]) -> Net
```

[Source: `std/testing.xo:110`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L110)

#### FakeNet.handle {#FakeNet.handle}

```xo
fn (n: FakeNet) handle(pattern: Str, h: fn(http.Request) -> http.Response uses sync)
```

[Source: `std/testing.xo:111`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L111)

#### FakeNet.handle_tls {#FakeNet.handle_tls}

```xo
fn (n: FakeNet) handle_tls(pattern: Str, cert: tls.TlsCert, h: fn(http.Request) -> http.Response uses sync)
```

Like handle for an https pattern, with the certificate the server presents: a request it matches first runs the
client's checks against `cert` as a real handshake would (the roots, the server name, `with_verify`,
`with_verify_conn`, with the handshake's error texts) and fails before the handler when one refuses; the handler's
`tls_state()` reports the server name the client sent (decision 0544).

[Source: `std/testing.xo:116`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L116)

#### FakeNet.fail {#FakeNet.fail}

```xo
fn (n: FakeNet) fail(pattern: Str, err: http.ClientErr)
```

Every matching request fails with err, until clear_failures. The handler is skipped, so it never sees the
request: use requests() to see what was sent.

[Source: `std/testing.xo:119`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L119)

#### FakeNet.fail_next {#FakeNet.fail_next}

```xo
fn (n: FakeNet) fail_next(pattern: Str, err: http.ClientErr)
```

The next matching request fails with err, once; like fail, it skips the handler and requests() still lists it.

[Source: `std/testing.xo:121`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L121)

#### FakeNet.clear_failures {#FakeNet.clear_failures}

```xo
fn (n: FakeNet) clear_failures()
```

[Source: `std/testing.xo:122`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L122)

#### FakeNet.requests {#FakeNet.requests}

```xo
fn (n: FakeNet) requests() -> List[http.Request]
```

[Source: `std/testing.xo:123`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L123)

### FakeClock {#FakeClock}

```xo
struct FakeClock {}
```

[Source: `std/testing.xo:126`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L126)

#### FakeClock.now {#FakeClock.now}

```xo
fn (c: FakeClock) now() -> Time uses clock
```

[Source: `std/testing.xo:127`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L127)

#### FakeClock.sleep {#FakeClock.sleep}

```xo
fn (c: FakeClock) sleep(d: Duration) uses clock
```

[Source: `std/testing.xo:128`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L128)

#### FakeClock.sleep_or_cancel {#FakeClock.sleep_or_cancel}

```xo
fn (c: FakeClock) sleep_or_cancel(d: Duration) -> () ! ClockErr uses clock
```

[Source: `std/testing.xo:129`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L129)

#### FakeClock.since {#FakeClock.since}

```xo
fn (c: FakeClock) since(t: Time) -> Duration uses clock
```

[Source: `std/testing.xo:130`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L130)

#### FakeClock.advance {#FakeClock.advance}

```xo
fn (c: FakeClock) advance(d: Duration)
```

[Source: `std/testing.xo:131`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L131)

#### FakeClock.set {#FakeClock.set}

```xo
fn (c: FakeClock) set(t: Time)
```

[Source: `std/testing.xo:132`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L132)

#### FakeClock.sleeps {#FakeClock.sleeps}

```xo
fn (c: FakeClock) sleeps() -> List[Duration]
```

[Source: `std/testing.xo:133`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L133)

### FsOp {#FsOp}

```xo
enum FsOp {
  Read
  Write
  Rename
  Remove
  CreateDir
  ReadDir
}
```

[Source: `std/testing.xo:136`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L136)

### MemFs {#MemFs}

```xo
struct MemFs {}
```

[Source: `std/testing.xo:153`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L153)

#### MemFs.sub {#MemFs.sub}

```xo
fn (f: MemFs) sub(dir: Str) -> Fs
```

[Source: `std/testing.xo:154`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L154)

#### MemFs.cwd {#MemFs.cwd}

```xo
fn (f: MemFs) cwd() -> Fs
```

[Source: `std/testing.xo:155`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L155)

#### MemFs.cwd_path {#MemFs.cwd_path}

```xo
fn (f: MemFs) cwd_path() -> Str ! FsErr
```

[Source: `std/testing.xo:156`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L156)

#### MemFs.read_only {#MemFs.read_only}

```xo
fn (f: MemFs) read_only() -> Fs
```

[Source: `std/testing.xo:157`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L157)

#### MemFs.write_only {#MemFs.write_only}

```xo
fn (f: MemFs) write_only() -> Fs
```

[Source: `std/testing.xo:158`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L158)

#### MemFs.case_sensitive {#MemFs.case_sensitive}

```xo
fn (f: MemFs) case_sensitive() -> Bool
```

[Source: `std/testing.xo:159`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L159)

#### MemFs.stat {#MemFs.stat}

```xo
fn (f: MemFs) stat(path: Str) -> FileInfo? ! FsErr uses fs.read
```

[Source: `std/testing.xo:160`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L160)

#### MemFs.exists {#MemFs.exists}

```xo
fn (f: MemFs) exists(path: Str) -> Bool ! FsErr uses fs.read
```

[Source: `std/testing.xo:161`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L161)

#### MemFs.disk_usage {#MemFs.disk_usage}

```xo
fn (f: MemFs) disk_usage(path: Str) -> DiskUsage ! FsErr uses fs.read
```

[Source: `std/testing.xo:162`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L162)

#### MemFs.read {#MemFs.read}

```xo
fn (f: MemFs) read(path: Str) -> Bytes ! FsErr uses fs.read
```

[Source: `std/testing.xo:163`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L163)

#### MemFs.read_text {#MemFs.read_text}

```xo
fn (f: MemFs) read_text(path: Str) -> Str ! FsErr uses fs.read
```

[Source: `std/testing.xo:164`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L164)

#### MemFs.read_dir {#MemFs.read_dir}

```xo
fn (f: MemFs) read_dir(dir: Str) -> List[FileInfo] ! FsErr uses fs.read
```

[Source: `std/testing.xo:165`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L165)

#### MemFs.walk {#MemFs.walk}

```xo
fn (f: MemFs) walk(dir: Str) -> List[FileInfo] ! FsErr uses fs.read
```

[Source: `std/testing.xo:166`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L166)

#### MemFs.write {#MemFs.write}

```xo
fn (f: MemFs) write(path: Str, data: Bytes) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:167`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L167)

#### MemFs.create_temp {#MemFs.create_temp}

```xo
fn (f: MemFs) create_temp(dir: Str, prefix: Str) -> Str ! FsErr uses fs.write
```

[Source: `std/testing.xo:168`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L168)

#### MemFs.rename {#MemFs.rename}

```xo
fn (f: MemFs) rename(from: Str, to: Str) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:169`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L169)

#### MemFs.remove {#MemFs.remove}

```xo
fn (f: MemFs) remove(path: Str) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:170`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L170)

#### MemFs.remove_all {#MemFs.remove_all}

```xo
fn (f: MemFs) remove_all(path: Str) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:171`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L171)

#### MemFs.create_dir_all {#MemFs.create_dir_all}

```xo
fn (f: MemFs) create_dir_all(dir: Str) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:172`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L172)

#### MemFs.set_modified {#MemFs.set_modified}

```xo
fn (f: MemFs) set_modified(path: Str, t: Time) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:173`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L173)

#### MemFs.open {#MemFs.open}

```xo
fn (f: MemFs) open(path: Str) -> File ! FsErr uses fs.read
```

[Source: `std/testing.xo:174`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L174)

#### MemFs.create {#MemFs.create}

```xo
fn (f: MemFs) create(path: Str) -> File ! FsErr uses fs.write
```

[Source: `std/testing.xo:175`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L175)

#### MemFs.open_append {#MemFs.open_append}

```xo
fn (f: MemFs) open_append(path: Str) -> File ! FsErr uses fs.write
```

[Source: `std/testing.xo:176`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L176)

#### MemFs.open_rw {#MemFs.open_rw}

```xo
fn (f: MemFs) open_rw(path: Str) -> File ! FsErr uses fs.write
```

Like `Fs.open_rw`.

[Source: `std/testing.xo:178`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L178)

#### MemFs.create_new {#MemFs.create_new}

```xo
fn (f: MemFs) create_new(path: Str) -> File ! FsErr uses fs.write
```

[Source: `std/testing.xo:179`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L179)

#### MemFs.append {#MemFs.append}

```xo
fn (f: MemFs) append(path: Str, data: Bytes) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:180`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L180)

#### MemFs.copy {#MemFs.copy}

```xo
fn (f: MemFs) copy(from: Str, to: Str) -> () ! FsErr uses fs
```

[Source: `std/testing.xo:181`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L181)

#### MemFs.mode {#MemFs.mode}

```xo
fn (f: MemFs) mode(path: Str) -> Int ! FsErr uses fs.read
```

[Source: `std/testing.xo:182`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L182)

#### MemFs.set_mode {#MemFs.set_mode}

```xo
fn (f: MemFs) set_mode(path: Str, mode: Int) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:183`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L183)

#### MemFs.symlink {#MemFs.symlink}

```xo
fn (f: MemFs) symlink(target: Str, link: Str) -> () ! FsErr uses fs.write
```

[Source: `std/testing.xo:184`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L184)

#### MemFs.read_link {#MemFs.read_link}

```xo
fn (f: MemFs) read_link(path: Str) -> Str? ! FsErr uses fs.read
```

[Source: `std/testing.xo:185`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L185)

#### MemFs.glob {#MemFs.glob}

```xo
fn (f: MemFs) glob(pattern: Str) -> List[Str] ! FsErr uses fs.read
```

[Source: `std/testing.xo:186`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L186)

#### MemFs.lock {#MemFs.lock}

```xo
fn (f: MemFs) lock(path: Str) -> FileLock ! FsErr uses fs.write
```

[Source: `std/testing.xo:187`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L187)

#### MemFs.try_lock {#MemFs.try_lock}

```xo
fn (f: MemFs) try_lock(path: Str) -> FileLock? ! FsErr uses fs.write
```

[Source: `std/testing.xo:188`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L188)

#### MemFs.fail_next {#MemFs.fail_next}

```xo
fn (f: MemFs) fail_next(op: FsOp, path: Str, err: FsErr)
```

[Source: `std/testing.xo:189`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L189)

#### MemFs.set_case_sensitive {#MemFs.set_case_sensitive}

```xo
fn (f: MemFs) set_case_sensitive(on: Bool)
```

[Source: `std/testing.xo:190`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L190)

#### MemFs.set_disk_usage {#MemFs.set_disk_usage}

```xo
fn (f: MemFs) set_disk_usage(u: DiskUsage)
```

What disk_usage answers for every path that exists (decision 0426).

[Source: `std/testing.xo:192`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L192)

#### MemFs.files {#MemFs.files}

```xo
fn (f: MemFs) files() -> Map[Str, Bytes]
```

[Source: `std/testing.xo:193`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L193)

### FakeEnv {#FakeEnv}

```xo
struct FakeEnv {}
```

[Source: `std/testing.xo:196`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L196)

#### FakeEnv.get {#FakeEnv.get}

```xo
fn (e: FakeEnv) get(name: Str) -> Str? uses env
```

[Source: `std/testing.xo:197`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L197)

#### FakeEnv.vars {#FakeEnv.vars}

```xo
fn (e: FakeEnv) vars() -> Map[Str, Str] uses env
```

[Source: `std/testing.xo:198`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L198)

#### FakeEnv.args {#FakeEnv.args}

```xo
fn (e: FakeEnv) args() -> List[Str] uses env
```

[Source: `std/testing.xo:199`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L199)

#### FakeEnv.program {#FakeEnv.program}

```xo
fn (e: FakeEnv) program() -> Str uses env
```

[Source: `std/testing.xo:200`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L200)

#### FakeEnv.home {#FakeEnv.home}

```xo
fn (e: FakeEnv) home() -> Str ! EnvErr uses env
```

[Source: `std/testing.xo:201`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L201)

#### FakeEnv.only {#FakeEnv.only}

```xo
fn (e: FakeEnv) only(names: List[Str]) -> Env
```

[Source: `std/testing.xo:202`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L202)

#### FakeEnv.config_dir {#FakeEnv.config_dir}

```xo
fn (e: FakeEnv) config_dir() -> Str ! EnvErr uses env
```

[Source: `std/testing.xo:203`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L203)

#### FakeEnv.cache_dir {#FakeEnv.cache_dir}

```xo
fn (e: FakeEnv) cache_dir() -> Str ! EnvErr uses env
```

[Source: `std/testing.xo:204`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L204)

#### FakeEnv.hostname {#FakeEnv.hostname}

```xo
fn (e: FakeEnv) hostname() -> Str uses env
```

"test", or the value of HOSTNAME when the FakeEnv has one.

[Source: `std/testing.xo:206`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L206)

#### FakeEnv.local_app_data {#FakeEnv.local_app_data}

```xo
fn (e: FakeEnv) local_app_data() -> Str ! EnvErr uses env
```

The value of LOCALAPPDATA when the FakeEnv has one, else
`Missing("LocalAppData")`.

[Source: `std/testing.xo:209`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L209)

#### FakeEnv.set {#FakeEnv.set}

```xo
fn (e: FakeEnv) set(name: Str, value: Str)
```

[Source: `std/testing.xo:210`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L210)

#### FakeEnv.set_args {#FakeEnv.set_args}

```xo
fn (e: FakeEnv) set_args(args: List[Str])
```

[Source: `std/testing.xo:211`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L211)

### FakeStdio {#FakeStdio}

```xo
struct FakeStdio {}
```

[Source: `std/testing.xo:213`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L213)

#### FakeStdio.print {#FakeStdio.print}

```xo
fn (s: FakeStdio) print(text: Str) uses stdio
```

[Source: `std/testing.xo:214`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L214)

#### FakeStdio.println {#FakeStdio.println}

```xo
fn (s: FakeStdio) println(text: Str) uses stdio
```

[Source: `std/testing.xo:215`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L215)

#### FakeStdio.eprint {#FakeStdio.eprint}

```xo
fn (s: FakeStdio) eprint(text: Str) uses stdio
```

[Source: `std/testing.xo:216`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L216)

#### FakeStdio.eprintln {#FakeStdio.eprintln}

```xo
fn (s: FakeStdio) eprintln(text: Str) uses stdio
```

[Source: `std/testing.xo:217`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L217)

#### FakeStdio.write {#FakeStdio.write}

```xo
fn (s: FakeStdio) write(data: Bytes) -> () ! IoErr uses stdio
```

[Source: `std/testing.xo:218`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L218)

#### FakeStdio.read_line {#FakeStdio.read_line}

```xo
fn (s: FakeStdio) read_line() -> Str? ! IoErr uses stdio
```

[Source: `std/testing.xo:219`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L219)

#### FakeStdio.read_all {#FakeStdio.read_all}

```xo
fn (s: FakeStdio) read_all() -> Str ! IoErr uses stdio
```

[Source: `std/testing.xo:220`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L220)

#### FakeStdio.lines {#FakeStdio.lines}

```xo
fn (s: FakeStdio) lines() -> List[Str] ! IoErr uses stdio
```

[Source: `std/testing.xo:221`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L221)

#### FakeStdio.stdin_is_tty {#FakeStdio.stdin_is_tty}

```xo
fn (s: FakeStdio) stdin_is_tty() -> Bool uses stdio
```

[Source: `std/testing.xo:222`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L222)

#### FakeStdio.stdout_is_tty {#FakeStdio.stdout_is_tty}

```xo
fn (s: FakeStdio) stdout_is_tty() -> Bool uses stdio
```

[Source: `std/testing.xo:223`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L223)

#### FakeStdio.stderr_is_tty {#FakeStdio.stderr_is_tty}

```xo
fn (s: FakeStdio) stderr_is_tty() -> Bool uses stdio
```

[Source: `std/testing.xo:224`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L224)

#### FakeStdio.width {#FakeStdio.width}

```xo
fn (s: FakeStdio) width() -> Int? uses stdio
```

[Source: `std/testing.xo:225`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L225)

#### FakeStdio.read_secret {#FakeStdio.read_secret}

```xo
fn (s: FakeStdio) read_secret(prompt: Str) -> Str? ! IoErr uses stdio
```

[Source: `std/testing.xo:226`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L226)

#### FakeStdio.raw_input {#FakeStdio.raw_input}

```xo
fn (s: FakeStdio) raw_input(on: Bool) -> Bool uses stdio
```

[Source: `std/testing.xo:227`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L227)

#### FakeStdio.read_bytes {#FakeStdio.read_bytes}

```xo
fn (s: FakeStdio) read_bytes(max: Int) -> Bytes? ! IoErr uses stdio
```

[Source: `std/testing.xo:228`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L228)

#### FakeStdio.read_all_bytes {#FakeStdio.read_all_bytes}

```xo
fn (s: FakeStdio) read_all_bytes() -> Bytes ! IoErr uses stdio
```

[Source: `std/testing.xo:229`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L229)

#### FakeStdio.size {#FakeStdio.size}

```xo
fn (s: FakeStdio) size() -> TermSize? uses stdio
```

The size set_size gave (24 rows after set_tty), None when the streams
are not terminals.

[Source: `std/testing.xo:232`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L232)

#### FakeStdio.set_read_deadline {#FakeStdio.set_read_deadline}

```xo
fn (s: FakeStdio) set_read_deadline(clock: Clock, t: Time?) uses (stdio, clock)
```

As Stdio's: a read waiting past it is `IoErr.Timeout` (a read waits
only on an input hold_input keeps open).

[Source: `std/testing.xo:235`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L235)

#### FakeStdio.screen_mode {#FakeStdio.screen_mode}

```xo
fn (s: FakeStdio) screen_mode(alt: Bool, cursor: Bool) -> Bool uses stdio
```

As Stdio's while the streams are terminals (set_tty or set_size): the
sequences go to the output, and a test binary restores nothing.

[Source: `std/testing.xo:238`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L238)

#### FakeStdio.mouse_mode {#FakeStdio.mouse_mode}

```xo
fn (s: FakeStdio) mouse_mode(mode: Int, focus: Bool) -> Bool uses stdio
```

As Stdio's while the streams are terminals: the sequences go to the
output.

[Source: `std/testing.xo:241`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L241)

#### FakeStdio.pause_modes {#FakeStdio.pause_modes}

```xo
fn (s: FakeStdio) pause_modes(paused: Bool) -> Bool uses stdio
```

False: a test's fake terminals are never paused.

[Source: `std/testing.xo:243`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L243)

#### FakeStdio.set_input {#FakeStdio.set_input}

```xo
fn (s: FakeStdio) set_input(text: Str)
```

[Source: `std/testing.xo:244`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L244)

#### FakeStdio.set_tty {#FakeStdio.set_tty}

```xo
fn (s: FakeStdio) set_tty(width: Int)
```

The streams are terminals of `width` columns (0: not terminals, the
default), for code that checks `stdout_is_tty` or `width`.

[Source: `std/testing.xo:247`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L247)

#### FakeStdio.set_size {#FakeStdio.set_size}

```xo
fn (s: FakeStdio) set_size(rows: Int, cols: Int)
```

The streams are terminals of `rows` by `cols` (either not positive:
not terminals), for code that calls `size` (task #2226). A size that
changes while they are terminals sends `Signal.WindowChange` to the
channels `Proc.notify` gave, as a terminal's resize does.

[Source: `std/testing.xo:252`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L252)

#### FakeStdio.hold_input {#FakeStdio.hold_input}

```xo
fn (s: FakeStdio) hold_input()
```

Standard input stays open after the text set_input gave: a read with
none left fails with `IoErr.Timeout` while a read deadline is set (at
once: the virtual clock does not move), and ends the input otherwise.

[Source: `std/testing.xo:256`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L256)

#### FakeStdio.set_input_bytes {#FakeStdio.set_input_bytes}

```xo
fn (s: FakeStdio) set_input_bytes(data: Bytes)
```

Standard input holds these bytes (any bytes, for `read_bytes`).

[Source: `std/testing.xo:258`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L258)

#### FakeStdio.output {#FakeStdio.output}

```xo
fn (s: FakeStdio) output() -> Str
```

[Source: `std/testing.xo:259`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L259)

#### FakeStdio.errors {#FakeStdio.errors}

```xo
fn (s: FakeStdio) errors() -> Str
```

[Source: `std/testing.xo:260`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L260)

### FakeProc {#FakeProc}

```xo
struct FakeProc {}
```

[Source: `std/testing.xo:262`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L262)

#### FakeProc.exit {#FakeProc.exit}

```xo
fn (p: FakeProc) exit(code: Int) -> Never uses proc
```

[Source: `std/testing.xo:263`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L263)

#### FakeProc.set_grace {#FakeProc.set_grace}

```xo
fn (p: FakeProc) set_grace(d: Duration) uses proc
```

[Source: `std/testing.xo:264`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L264)

#### FakeProc.run {#FakeProc.run}

```xo
fn (p: FakeProc) run(cmd: Str, args: List[Str]) -> ProcOutput ! ProcErr uses proc
```

[Source: `std/testing.xo:265`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L265)

#### FakeProc.only {#FakeProc.only}

```xo
fn (p: FakeProc) only(cmds: List[Str]) -> Proc
```

[Source: `std/testing.xo:266`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L266)

#### FakeProc.cmd {#FakeProc.cmd}

```xo
fn (p: FakeProc) cmd(name: Str, args: List[Str] = []) -> Cmd
```

[Source: `std/testing.xo:267`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L267)

#### FakeProc.pipeline {#FakeProc.pipeline}

```xo
fn (p: FakeProc) pipeline(cmds: List[Cmd]) -> ProcOutput ! ProcErr uses proc
```

[Source: `std/testing.xo:268`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L268)

#### FakeProc.exit_code {#FakeProc.exit_code}

```xo
fn (p: FakeProc) exit_code() -> Int?
```

[Source: `std/testing.xo:269`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L269)

#### FakeProc.signal_after {#FakeProc.signal_after}

```xo
fn (p: FakeProc) signal_after(d: Duration)
```

[Source: `std/testing.xo:270`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L270)

#### FakeProc.on_run {#FakeProc.on_run}

```xo
fn (p: FakeProc) on_run(cmd: Str, out: ProcOutput)
```

[Source: `std/testing.xo:271`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L271)

#### FakeProc.kill {#FakeProc.kill}

```xo
fn (p: FakeProc) kill(pid: Int, signal: Str = "TERM") -> () ! ProcErr uses proc
```

Records the signal; nothing is sent (decision 0190).

[Source: `std/testing.xo:273`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L273)

#### FakeProc.notify {#FakeProc.notify}

```xo
fn (p: FakeProc) notify(signals: List[Signal]) -> Chan[Signal] uses proc
```

[Source: `std/testing.xo:274`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L274)

#### FakeProc.stop_notify {#FakeProc.stop_notify}

```xo
fn (p: FakeProc) stop_notify(c: Chan[Signal]) uses proc
```

[Source: `std/testing.xo:275`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L275)

#### FakeProc.ignore {#FakeProc.ignore}

```xo
fn (p: FakeProc) ignore(signals: List[Signal]) uses proc
```

[Source: `std/testing.xo:276`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L276)

#### FakeProc.ignored {#FakeProc.ignored}

```xo
fn (p: FakeProc) ignored(s: Signal) -> Bool uses proc
```

[Source: `std/testing.xo:277`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L277)

#### FakeProc.reset {#FakeProc.reset}

```xo
fn (p: FakeProc) reset(signals: List[Signal]) uses proc
```

[Source: `std/testing.xo:278`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L278)

#### FakeProc.request_stop {#FakeProc.request_stop}

```xo
fn (p: FakeProc) request_stop() uses proc
```

[Source: `std/testing.xo:279`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L279)

#### FakeProc.detach {#FakeProc.detach}

```xo
fn (p: FakeProc) detach() -> () ! ProcErr uses proc
```

[Source: `std/testing.xo:280`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L280)

#### FakeProc.pid {#FakeProc.pid}

```xo
fn (p: FakeProc) pid() -> Int uses proc
```

[Source: `std/testing.xo:281`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L281)

#### FakeProc.ppid {#FakeProc.ppid}

```xo
fn (p: FakeProc) ppid() -> Int uses proc
```

[Source: `std/testing.xo:282`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L282)

#### FakeProc.usage {#FakeProc.usage}

```xo
fn (p: FakeProc) usage() -> ProcUsage uses proc
```

[Source: `std/testing.xo:283`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L283)

#### FakeProc.children_usage {#FakeProc.children_usage}

```xo
fn (p: FakeProc) children_usage() -> ProcUsage uses proc
```

[Source: `std/testing.xo:284`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L284)

#### FakeProc.killed {#FakeProc.killed}

```xo
fn (p: FakeProc) killed() -> List[Str]
```

The signals kill recorded, as "NAME PID", oldest first.

[Source: `std/testing.xo:286`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L286)

#### FakeProc.runs {#FakeProc.runs}

```xo
fn (p: FakeProc) runs() -> List[Str]
```

The commands the test's code asked to run (`run`, a `Cmd`, a pipeline), oldest first, found or not (a command with no `on_run`
is listed and answers NotFound). Each entry is the program and then each argument after a space; an empty program or argument,
or one with a space or that Go's strconv.Quote writes differently, is written as strconv.Quote does (`"my sub"`, `"a\"b"`).

[Source: `std/testing.xo:290`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L290)

## Functions

### expect {#expect}

```xo
fn expect[T](x: T) -> Expect[T]
```

[Source: `std/testing.xo:35`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L35)

### gen {#gen}

```xo
fn gen[T](seed: Int) -> T
```

[Source: `std/testing.xo:37`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L37)

### reference {#reference}

```xo
fn reference(module: Str)
```

Names the Go reference program of this property test:
internal/goref/MODULE in the module's repository (decision 0764 item
7), which `xo test --fuzz --ref` builds and asks for the answers of
the test's `g.expect` calls.

[Source: `std/testing.xo:71`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L71)

### hostile_ints {#hostile_ints}

```xo
fn hostile_ints() -> List[Int]
```

Hostile values (decision 0764, ported from internal/hostile): the
values that break parsers and arithmetic, each list drawn from with
`g.pick`. Integers around every power of two a width check meets.

[Source: `std/testing.xo:76`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L76)

### hostile_uints {#hostile_uints}

```xo
fn hostile_uints() -> List[Int]
```

Unsigned 64 bit edges as Int bit patterns (UInt64.max is -1).

[Source: `std/testing.xo:78`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L78)

### hostile_lengths {#hostile_lengths}

```xo
fn hostile_lengths(width: Int) -> List[Int]
```

Length prefixes of `width` bits (1 to 64; a fault otherwise) that
claim far more than a buffer holds, as Int bit patterns.

[Source: `std/testing.xo:81`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L81)

### hostile_digits {#hostile_digits}

```xo
fn hostile_digits() -> List[Str]
```

Decimal texts at and past Int's and UInt64's range, and long runs of
zeros.

[Source: `std/testing.xo:84`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L84)

### hostile_hex {#hostile_hex}

```xo
fn hostile_hex() -> List[Str]
```

Hexadecimal texts at and past 64 bits.

[Source: `std/testing.xo:86`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L86)

### hostile_utf8 {#hostile_utf8}

```xo
fn hostile_utf8() -> List[Bytes]
```

Invalid and edge UTF-8: truncated sequences, overlong forms,
surrogates, past U+10FFFF, bytes that never start a rune.

[Source: `std/testing.xo:89`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L89)

### hostile_cut_utf8 {#hostile_cut_utf8}

```xo
fn hostile_cut_utf8(s: Str) -> List[Bytes]
```

Each cut of s inside a multi-byte rune, as both halves.

[Source: `std/testing.xo:91`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L91)

### hostile_depths {#hostile_depths}

```xo
fn hostile_depths() -> List[Int]
```

Nesting depths for recursive decoders.

[Source: `std/testing.xo:93`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L93)

### hostile_nest {#hostile_nest}

```xo
fn hostile_nest(open: Str, close: Str, n: Int) -> Str
```

open n times, then close n times.

[Source: `std/testing.xo:95`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L95)

### logs {#logs}

```xo
fn logs() -> List[log.Record]
```

The records logged so far in the current test, oldest first (std.md 8.6).

[Source: `std/testing.xo:98`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L98)

### fake_db {#fake_db}

```xo
fn fake_db(schema: Str) -> sql.Db ! sql.SqlErr
```

An in memory database created from `schema` (std.md 10.6); same as `sql.memory`.

[Source: `std/testing.xo:101`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L101)

### check_fs {#check_fs}

```xo
fn check_fs(fs: Fs, expected: List[Str]) -> () ! List[Str] uses fs.read
```

Go's testing/fstest.TestFS (task #1554): walks fs from its root and
checks that read_dir (twice), read_dir_entries, stat, glob, read, and a
handle's reads, read_at, seek and stat agree, and that fs holds at least
the expected paths (none at all when expected is empty). When an expected
path has a directory, fs.sub of the first one is checked the same way.
The errors found, one a line, in the order found.

[Source: `std/testing.xo:151`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L151)

### growth {#growth}

```xo
fn growth[T, E, fx: Effects](n: Int, f: fn(Int) -> T ! E uses fx, limit: Float = 24.0) -> Float ! E uses fx
```

A scaling guard's measure (task #1976): how many times longer f(n)
takes than f(n / 8). Linear work gives about 8, quadratic about 64, so
a guard expects it under 24: `expect(testing.growth(20000, fn(n: Int)
-> Int ! Str { ... }).or_fault("growth")) \< 24.0`. Each round runs both sizes;
a round over limit is run again, up to 8 rounds, and the fastest time
of each size is kept, so a slow build (--race, --check) or a loaded
host slows both alike. While the runs of f(n / 8) take under 5 ms in
all, each size runs twice as many times, up to 64, so the small size is
long enough to time (the sizes stay n and n / 8); when the runs of f(n)
still took under 20 ms the work is too short to tell and the answer is
0.0. Times are real (the monotonic clock),
also in a test on the FakeClock. Guards measure this way, not against a
fixed wall or cpu budget, which a race build passes 10 times over
(stdchecks refuses a new one).

[Source: `std/testing.xo:306`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L306)

### run_main {#run_main}

```xo
fn run_main[fx: Effects](main: fn(Os) -> () ! Error uses fx, os: TestOs, args: List[Str] = []) -> Int uses fx
```

Runs a program's main against fakes and returns its exit status: 0, 1
for an error returned from main, or the code passed to exit (std.md 8.4).
std.md writes `main: fn(Os) -> () ! Error` without effects; a main
performs effects on its `os`, so the effects pass through an effect
variable here (a pure function type would reject every real main).

[Source: `std/testing.xo:313`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L313)

### peer_listen {#peer_listen}

```xo
fn peer_listen(net: Net) -> Listener ! NetErr uses net.listen
```

A loopback listener for a peer-reference property (decision 0764 item
9, task #1519): 127.0.0.1:0, the address the module's client and the Go
reference client (the reference's KIND client dials it) both connect
to. The test keeps what the connections sent, by closing over its own
Mutex in the serve script.

[Source: `std/testing.xo:320`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L320)

### peer_serve {#peer_serve}

```xo
fn peer_serve(n: Int, l: Listener, script: fn(ServerConn, Int) -> Bytes uses (net.listen, sync)) -> () ! NetErr uses net.listen
```

Serves n connections of l in turn, each through script: the script
talks the connection's protocol (it reads the request and writes the
answer) and returns what the test wants kept. Blocking: run it in a
scope task beside the clients; closing l ends a task still in accept.

[Source: `std/testing.xo:326`](https://github.com/xo-lang/xo/blob/main/std/testing.xo#L326)
