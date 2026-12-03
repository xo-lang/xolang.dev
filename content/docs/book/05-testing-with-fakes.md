---
title: "Testing with fakes"
description: "Every test gets a fake Os: an in-memory file system, virtual time, and a network that never leaves the process."
weight: 5
---

A function in Xo reaches the outside world only through the capabilities it
is handed (see [chapter 1](/docs/book/01-effects-and-capabilities/)). A test
uses that to hand it fakes. Every `test` block gets an `os` whose fields are
fakes that look like the real capabilities, plus control methods for the
test:

| Field | Fake | What the test can do |
|---|---|---|
| `os.fs` | `MemFs` | read every file with `files()`, fail the next operation with `fail_next` |
| `os.clock` | `FakeClock` | virtual time: `advance`, `set`, and the list of `sleeps()` |
| `os.net` | `FakeNet` | answer requests with `handle`, fail them with `fail` and `fail_next`, list them with `requests()` |
| `os.env` | `FakeEnv` | `set` variables and `set_args` |
| `os.stdio` | `FakeStdio` | `set_input`, then read `output()` and `errors()` |
| `os.proc` | `FakeProc` | answer commands with `on_run`, list them with `runs()`, read `exit_code()` |
| `os.rand` | `Rand` | seeded from the test seed, so a run repeats |

Nothing needs to be set up or torn down. Each test starts with an empty
file system, no environment, no handlers, and the clock at
2026-01-01T00:00:00Z.

## Files and the environment

{{% example "book/fakes-files" %}}

- `add_note` takes `fs` and `env` as parameters, so the tests pass it
  `os.fs` and `os.env`, the fakes. The program passes the real ones.
- `os.fs.files()` returns every file in the fake file system as a map, so
  the first test checks the whole state with one `expect`.
- `os.fs.fail_next(Write, path, err)` makes the next write to that path
  fail once. The test checks that the error comes back and that the old
  notes are still there.
- `testing.run_main(main, os, args)` runs the program's `main` against the
  fakes and returns its exit status: 0, 1 for an error returned from
  `main`, or the code passed to `os.proc.exit`. `os.stdio.output()` and
  `os.stdio.errors()` hold what it printed.

A fake should behave like the real thing, but check where they differ.
MemFs's `write` creates missing parent directories and the real file system
does not, so `add_note` calls `fs.create_dir_all` first. Without that line
every test passes and the program fails on its first real run.

## Virtual time

{{% example "book/fakes-time" %}}

- `retry` takes a `Clock`. In the tests it is `os.clock`, which runs on
  virtual time: `sleep(1s)` returns at once and moves the clock forward.
- `os.clock.sleeps()` lists every sleep that was asked for, so the test
  checks the backoff (1s, then 2s) without waiting for it.
- A test can sleep for a day: when every task in the test is blocked, the
  clock jumps to the next timer.
- `main` passes the real clock, so the program does wait about three
  seconds before it prints.

The control methods belong to the fake only. A program's `main` gets a
real `Clock`, and asking it for `sleeps` does not check:

{{% mistake "fakeinmain" %}}

## The network

{{% example "book/fakes-net" %}}

- `http.client(os.net)` is a client whose requests go to the handlers the
  test registered with `os.net.handle`. A pattern is a method and a URL,
  and `{name}` captures a path segment that the handler reads with
  `req.param("name")`.
- `os.net.fail_next(pattern, err)` fails the next matching request with a
  client error, as a dropped connection would.
- `os.net.requests()` lists every request the code made, failed ones
  included.
- A request with no handler fails with a `Connect` error that says
  `no fake handler`, so a test never reaches a real server by accident.

`os.net.listen(":0")` gives an in-memory listener too, so a real
`http.server` can be tested end to end with `http.client(os.net)`.

## When a test needs the real thing

A test that must reach a real service declares it: `test "name" uses net {
... }`. Plain `xo test` skips it, and the summary line names the reason;
`xo test --real` runs it with real capabilities for the effects it lists.
Keep these few, and keep the rest on fakes.

## What to take away

- Pass capabilities as parameters, and a test can hand the function fakes.
- Check the result through the fake: `files()`, `sleeps()`, `requests()`,
  `output()`.
- Use `fail_next` to test the error paths that are hard to reach on a real
  machine.
- Know where a fake is more forgiving than the real capability, and run
  the program once for real.

Back to the [book overview](/docs/book/).
