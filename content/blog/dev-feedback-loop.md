---
title: "How agents build Xo with Xo's own tools"
date: 2026-12-03T10:00:00-05:00
description: "Xo is written by AI agents, in Xo, with tools written in Xo. How they find code, see what an edit did, and land a change, with the figures from the committed results files, and where we got it wrong."
---

Xo is written by AI agents, in Xo, with tools that are themselves written
in Xo. Several agents work in parallel, each in its own git worktree, on
the compiler, the runtime, the standard library and the benchmarks. A
large share of their work has gone into the loop around the code: how
fast an agent finds what it needs, sees what an edit did, and proves
that a change is safe to land. This post covers what that loop is made
of, what each part changed, and where we got it wrong. Every figure
links the committed results file it comes from.

## Finding code: ask the compiler, not grep

`xo def`, `xo refs`, `xo type FILE:LINE:COL`, `xo doc` and `xo symbols`
([decision 0261](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0261-agent-commands.md))
answer the questions an agent otherwise answers with grep and a guess:
where a name is declared, who calls it, what type an expression has, and
which methods a type has. The guess was the expensive part. Agents wrote
calls to methods that did not exist while the real one sat in the
prelude, and the same mistake was behind one of the habit failures in
the early benchmark programs written blind from the spec
([habit-diagnostics-2026-10-09.md](https://github.com/xo-lang/xo/blob/main/bench/results/habit-diagnostics-2026-10-09.md)).
The agents' rules now say to use these commands before grep, and to say
in a report when one fell short.

## The edit loop: the compiler at Go's edit speed

Every compiler change rebuilds the compiler, so the time to rebuild it
after a one-line edit is the agents' inner loop. In October the first
caches took that rebuild from 60.15 s with no cache to 6.20 to 6.45 s
([fast-builds-2026-10-13.md](https://github.com/xo-lang/xo/blob/main/bench/results/fast-builds-2026-10-13.md)).
The cache is checked, not trusted: a cache-off build must produce the
same file byte for byte.

The current measure is against Go itself: one one-line edit, then a
build, for each tool, alternating, both with their default caches
([edit-vs-go-2026-12-02.md](https://github.com/xo-lang/xo/blob/main/bench/results/edit-vs-go-2026-12-02.md)):

| program | Xo median | Go median | Xo / Go |
|---|---:|---:|---:|
| fib | 70.0 ms | 111.2 ms | 0.63 |
| HTTP service | 131.2 ms | 248.2 ms | 0.53 |
| the compiler | 4258.2 ms | 4120.8 ms | 1.03 |

The compiler row compares two different programs of similar size, Xo's
compiler and toolchain against Go's cmd/compile; fib and the HTTP
service are the same program in each language. At the start of that
task the compiler row was 7767.5 ms against Go's 4343.2 ms (1.79). Three
cache fixes brought it to 1.03, each found by reading the build's phase
times rather than guessing.

A release build is another matter. `xo build --release` compiles the
whole program, std included, as one unit, and takes 3.31 to 3.89 times
Go's build on the same edits
([edit-release-vs-go-2026-12-02.md](https://github.com/xo-lang/xo/blob/main/bench/results/edit-release-vs-go-2026-12-02.md)).
Agents iterate on default builds.

## Seeing what an edit did

Performance work runs against instruction counts, not wall time: on a
shared machine, wall time moves by up to 2x between identical builds
([fast-builds-2026-10-13.md](https://github.com/xo-lang/xo/blob/main/bench/results/fast-builds-2026-10-13.md)).
The HTTP benchmark runs the server under callgrind and reports
instructions per request. `xo dev compare BASE NEW`
([decision 0264](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0264-compare-and-provenance.md))
puts two runs side by side and lists the functions whose costs changed
most, with names as Xo writes them, not as the linker mangles them. A
claim that a change is faster still needs a timed A/B run, `xo bench
--ab`, on a quiet host; instruction counts explain where time goes but
do not prove a speedup.

The useful habit is to read the function list, not just the total. One
shape of an out-of-line release path for the LLVM backend took the
compiler's code to 31.10 MB but made HTTP about 1.5% slower. The
function list showed why at once: a string literal's reference count is
immortal, and every copy and release of one now took the out-of-line
call. The shape that landed kept that check inline: 51.51 MB of code to
32.59 MB (-36.7%), and 0.6% to 1.1% fewer instructions per request on
four of the five HTTP scenarios
([xo-code-size-2026-10-18.md](https://github.com/xo-lang/xo/blob/main/bench/results/xo-code-size-2026-10-18.md)).

When a program misbehaves, `xo dev bisect-pass DIR` turns the
optimizer's passes on one prefix at a time and names the first pass that
changes the output, and a reducer shrinks the failing program.

## Landing a change

Each agent gates its own change, and only on what the change needs. A
push that changes what the compiler is built from gates on a build of
the compiler by itself and by the release seed, plus the one or two
tests that prove the change; a push that changes only std modules gates
on those modules' own tests. The full suites, every backend, run on main
every 12 hours on linux/arm64 offload hosts, and a failure there is
fixed forward by the commit's owner
([test-policy.md](https://github.com/xo-lang/xo/blob/main/knowledgebase/infrastructure/test-policy.md),
[decision 0774](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0774-continuous-testing-replaces-proven.md)).
Pushes go through one queue that rebases onto main and refuses a push
whose gate did not run the checks the change needs. Every bug fix lands
with a test that fails before the fix and passes after it.

The work itself is tracked in one system
([decision 0658](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0658-agent-work-system.md)):
tasks, owner decisions, jobs, gates and pushes. The build and gate
scripts record their own jobs there, so an agent starts a long run,
works on the next item, and is told when the run ends instead of
polling it.

## What we got wrong

- **LLVM was not measured.** For a long time, size and speed tables had
  only the native backend. The LLVM-built compiler was 2.83 times the
  native one's size before anyone looked
  ([xo-code-size-2026-10-18.md](https://github.com/xo-lang/xo/blob/main/bench/results/xo-code-size-2026-10-18.md)),
  and two causes alone were about 12 MB. A code generation change now
  reports an LLVM column next to the native one.
- **Capacity before profiling.** A burst of 2,000 connections in a Linux
  container on the Mac sometimes took over a second. The first suspect
  was the runtime's fiber stack cache. Profiling showed the real cause:
  the whole Linux VM was descheduled by macOS under the other agents'
  load, and with client and server on separate CPUs the Xo server
  matched Go's
  ([docker-burst-stalls-on-loaded-mac.md](https://github.com/xo-lang/xo/blob/main/knowledgebase/gotchas/docker-burst-stalls-on-loaded-mac.md)).
- **Running everything on every push.** For weeks each push ran the
  package suites of every backend it might touch, and gates spent hours
  waiting for hosts. Moving the suites to main every 12 hours, with
  fixes forward, costs an occasional quick fix on main in exchange for
  gates that take minutes.
- **Polling.** Agents once spent a large share of their calls checking
  on their own jobs. The work system now tells them when a job ends.

## What is next

The default edit build of the compiler is at Go's speed; the release
build is not, because it compiles std with the program every time.
Inlining std's bodies without recompiling them
([decision 0762](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0762-std-store-inline-bodies.md))
is the next step there.
