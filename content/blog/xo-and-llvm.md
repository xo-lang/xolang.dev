---
title: "Xo and LLVM"
date: 2026-12-03T10:00:00-05:00
description: "Xo started by compiling to Go, added an LLVM backend in its second day, and now builds with its own arm64 and x86-64 backends by default. What LLVM still does for Xo, what the native backends trade against it, measured, and the goal they are held to."
---

Xo has two ways to machine code. Its own native backends (arm64 and
x86-64, with Xo's own assembler and linkers) are the default on every
target they serve. The LLVM backend, which emits LLVM IR and hands it to
clang, is still supported, still tested, and still the first backend a new
target gets. This post is about how that came about, what LLVM still gives
Xo, and what the native backends trade against it, in measured numbers.

## From Go to LLVM to native

The first Xo compiler translated Xo to Go
([decision 0002](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0002-transpile-to-go-first.md),
2026-10-07). That was the fastest way to test the language's design
(types, effects, diagnostics) without first writing a backend, a collector
and a scheduler. LLVM was considered then and set aside as "slower to first
working program."

Compiling to Go made Go's speed the ceiling. The next day
([decision 0040](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0040-path-to-beating-go-performance.md))
an LLVM backend prototype asked whether Xo could run its compute code at
Go's speed or better while keeping its semantics: checked integer
arithmetic that faults with the values and position, value semantics, and
faults that exit with status 70. On six compute workloads it ran at 0.47x
to 1.13x of hand written Go with the same algorithm, every overflow check
kept (bench/results/llvm-prototype-2026-10-08.md). Both backends lowered
from one typed SSA IR
([decision 0045](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0045-shared-ssa-ir.md)),
with reference counting in place of a tracing collector
([decision 0046](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0046-reference-counting-ownership.md)).

The same day, the SSA IR got a second consumer: a native arm64 backend
([decision 0049](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0049-native-arm64-backend.md)).
An x86-64 backend followed
([decision 0254](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0254-amd64-backend.md),
2026-10-17), and on 2026-10-19 native became the default backend on every
host, amd64 included
([decision 0270](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0270-amd64-native-default.md)).
The owner accepted it with the speed gap still open, rather than waiting
for it to close.

## How a new target starts

A new target starts on LLVM because that costs least. linux/riscv64 was
approved as a target "through the LLVM backend first"
([decision 0571](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0571-linux-riscv64-llvm.md)):
Xo's runtime and system calls are ported, with Go's riscv64 port as the
reference, and clang does the instruction selection, scheduling and
object files. The target works end to end before any of Xo's own code
generation exists for it.

The native backend comes second
([decision 0645](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0645-riscv64-native-backend.md)).
Its first stage is an encoder whose output is checked against LLVM's,
byte for byte: 595 instruction forms match llvm-mc's bytes, and the
objects of four test sources are equal to clang's. The second stage
retargets the arm64 backend's machine IR to riscv64. The owner accepted
the native backend on 2026-12-02, after two more LLVM tasks and an
opt-in for the RVA22U64 profile
([decision 0779](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0779-riscv64-rva22u64-opt-in.md)),
and that work is under way. Until it lands, riscv64 builds go through LLVM.

## What LLVM still gives Xo

[Decision 0745](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0745-llvm-role-native-over-llvm.md)
(owner, 2026-11-22) keeps LLVM as a supported backend, for these reasons:

- **Bring-up of new targets**, as riscv64 shows.
- **The reference output.** Native code is read against LLVM's on the same
  programs, in instructions and in time. When a native row runs more
  instructions than LLVM's, the gap is the work list.
- **The sanitizer reference.** `--race` started on the LLVM backend
  ([decision 0241's addendum](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0241-runtime-tests-in-xo.md)).
  Since 2026-10-22 it builds with the native backend by default, with a
  prebuilt ThreadSanitizer runtime linked by Xo's own linkers, so it needs
  no clang
  ([decision 0273](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0273-native-race-prebuilt-tsan.md)).
  LLVM falls back only on a target with no shipped runtime. The goldens
  run under clang's ThreadSanitizer and AddressSanitizer on the LLVM
  backend stay as the clang reference those native builds are checked
  against.
- **Peak loops.** On some loops LLVM's optimizer still does better than the
  native backends, as the numbers below show.

LLVM is also held to compliance: every language and runtime feature has to
work on LLVM too, and a feature is not done until its LLVM lowering and
its goldens pass. LLVM is tested less than the native backends, though: the continuous
tests on main run a rotating fifth of the LLVM goldens each run, so every
golden runs at least once a day.

## The measured trade

All figures below come from
[bench/results/native-vs-llvm-2026-11-20.md](https://github.com/xo-lang/xo/blob/main/bench/results/native-vs-llvm-2026-11-20.md).
Every binary was built with one xo for both sides.

**Build time.** These are whole program builds, with a cold backend cache
and the front end's caches warm (the second of two builds), in wall
seconds, on hosts that were not exclusive:

| target | native build s | LLVM build s |
|---|---:|---:|
| linux/arm64 (8 benches) | 1.33 to 6.35 | 8.32 to 38.38 |
| linux/amd64 (8 benches) | 2.01 to 7.14 | 13.83 to 79.54 |

The largest case is the text bench on x86-64: 6.59 s native against
79.54 s through LLVM.

**Run speed.** These are callgrind instruction counts for the default
build, native divided by LLVM, as the geometric mean of each bench's
workloads. Under 1 means native runs fewer instructions.

| bench | arm64 | x86-64 |
|---|---:|---:|
| ctx | 0.626 | 0.765 |
| digest | 0.750 | 0.927 |
| json | 0.939 | 1.069 |
| rsa | 0.948 | 1.175 |
| text | 1.014 | 1.125 |
| fault | 1.159 | 1.224 |
| atomic | 1.252 | 1.461 |
| portable | 1.268 | 1.251 |

The results file lists the x86-64 atomic rows but does not rank them:
callgrind runs a bench's threads one at a time.

On the HTTP server, measured in instructions per request, x86-64 native
is below LLVM on TLS (0.741) and HTTP/2 (0.725) and above it on plain HTTP
(1.070). On arm64, plain HTTP is 0.978.

Instructions explain, but they do not prove speed
([decision 0340](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0340-xo-bench-ab.md)).
The results file also times the ranked rows on the wall on arm64. RSA
signing is faster native (0.939 and 0.946 of LLVM for 2048 and 4096 bit
keys). Fault handling with defer is slower (1.373), and so is trim
(1.237).

The largest gaps are in rows that call small std functions inside their
loops. On arm64, portable's checked arithmetic runs 3.036 times LLVM's
instructions in the default build. A whole program build of the same
source, where those std calls are inlined, runs 1.038. Atomic contended is
1.873 by default and 0.501 whole program. The native code generator can
do the work. It is not yet seeing the std code to inline it.

## The goal

Decision 0745 sets the target: the native backends better than LLVM on
every native target, by four measures. Those are compile time, peak
memory of the compile, code size, and run speed. "Better than LLVM" is
claimed per target and per measure, from a committed results file, never
in general.

On build time the native backends are already ahead on every bench in the
results file. Run speed is where the work went next, each part under its
own decision:

- **A native loop optimizer and auto-vectorizer**
  ([decision 0758](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0758-native-loop-optimizer-vectorizer.md)).
  Since 0.56.0 the arm64 and x86-64 backends vectorize common loops by
  default. Floats stay strict
  ([decision 0287](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0287-strconv-math-netip.md)),
  so there is no automatic FMA and no fast math.
- **Inlining std into the default build**: profile-guided inlining of hot
  std call sites
  ([decision 0757](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0757-pgo-inline-std-sites.md))
  and std's inline bodies kept with its compiled code
  ([decision 0762](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0762-std-store-inline-bodies.md)).
  Both are built and opt in for now; they aim at the portable, atomic and
  text rows above.

The figures in this post predate both, and the comparison will be run
again on a later release. LLVM stays the reference the native backends
are measured against.
