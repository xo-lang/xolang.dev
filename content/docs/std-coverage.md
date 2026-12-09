---
title: "Standard library coverage"
linkTitle: "Std coverage"
description: "Which of Go's 176 standard packages Xo covers, what is beyond Go, what is not applicable by design, what is a gap with its priority, and how each std module is tested."
weight: 7
toc: true
---

As of Xo 0.60.0 (development, main f6feffa3b3 of 2026-12-09); Go 1.26.11. Every count below comes from a command run on that commit: `go list std` without internal and vendor packages, and the table in the repository's [std-coverage.md](https://github.com/xo-lang/xo/blob/main/knowledgebase/infrastructure/std-coverage.md) (decision 0276: Go's standard library is std's reference scope).

## Summary

Go has **176** public standard library packages. Xo has **104** `std` modules besides the prelude (the builtin types and capabilities every program sees).

| Status | Go packages |
|---|---|
| Covered (done) | 104 |
| Partial | 5 |
| Not applicable by design | 48 |
| Gap, potentially planned | 19 |

Beyond Go: modules with no Go standard library counterpart, or going past it, are listed under [Beyond Go](#beyond-go).

## How std is tested

Std is tested the way Go's standard library is: continuously, on every change and on a schedule, rather than by certifying modules one by one ([decision 0774](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0774-continuous-testing-replaces-proven.md)). A release ships when main is green on every target.

- **Every push** runs the checks its change needs: an xo build with the change, the module's own tests and the std checks, and the tests that prove the change.
- **On main, on a schedule**: the full test suites on every backend, and race and long tests across targets.
- **Fuzzing** runs as a rotation over the std fuzz harnesses on idle host time; a crash is filed as a bug and its input becomes a regression test.
- **Stress** runs by hand when a flake or concurrency bug is suspected, and for a new concurrency heavy module, with the module's stress program checking every result against Go's answer.
- **Every bug fix** lands with a test that fails before the fix and passes after it.

What the 105 (the prelude and 104 modules) have at this commit:

| Tests | Modules |
|---|---|
| Own tests (`xo test --std-module`) | 105 |
| Go's tests ported (`internal/stdtest/testdata/corpus`) | 88 |
| A Go differential, or Go's test tables run through Go and the module | 57 |
| Own tests only | 14 |
| Fuzz harnesses | 0 |
| A stress program checked against Go | 105 |

Earlier releases graded each module Early, Solid or Proven from committed race, stress, fuzz and review runs (decisions 0461, 0616 and 0760). Those grades no longer gate a release; the runs stay under `std/evidence/` as history and are listed in each module's note.

### Per module

Each module's coverage of its Go packages (mapped rows done of all), its tests, and its time against Go; times are multiples of Go's time, so lower is faster and 0.47x is better than Go. The prose behind each (which rows are partial, the timings, the test files) is under [Module notes](#module-notes); each module name links to its note.

| Module | Go rows | Tests | Time against Go |
|---|---|---|---|
| [`prelude`](#mod-prelude) | 18/18 | Go's tests | 1.019x |
| [`std/adler32`](#mod-adler32) | 1/1 | Go's tests | 0.969x |
| [`std/amqp`](#mod-amqp) | 1/1 | Go's tests | 0.728x |
| [`std/amqptest`](#mod-amqptest) | 1/1 | own tests | 1.02x |
| [`std/archive`](#mod-archive) | 2/2 | Go's tests | 0.958x |
| [`std/asn1`](#mod-asn1) | 1/1 | Go's tests | 0.431x |
| [`std/backoff`](#mod-backoff) | 1/1 | Go's tests | 0.776x |
| [`std/base32`](#mod-base32) | 1/1 | Go's tests | 0.702x |
| [`std/base64`](#mod-base64) | 1/1 | Go's tests | 0.875x |
| [`std/bcrypt`](#mod-bcrypt) | 1/1 | Go's tests | 1.009x |
| [`std/big`](#mod-big) | 2/2 | Go's tests | 1.013x |
| [`std/binary`](#mod-binary) | 1/1 | Go's tests | 0.878x |
| [`std/brotli`](#mod-brotli) | 1/1 | Go's tests | 1.024x |
| [`std/bufio`](#mod-bufio) | 1/1 | Go's tests | 0.701x |
| [`std/cbor`](#mod-cbor) | 1/1 | Go's tests | 0.955x |
| [`std/charset`](#mod-charset) | 2/2 | Go's tests | 0.921x |
| [`std/cli`](#mod-cli) | 1/1 | Go's tests | 0.924x |
| [`std/compress`](#mod-compress) | 2/2 | Go's tests | 0.943x |
| [`std/cookiejar`](#mod-cookiejar) | 1/1 | Go's tests | 0.887x |
| [`std/crc32`](#mod-crc32) | 1/1 | Go's tests | 0.978x |
| [`std/crc64`](#mod-crc64) | 1/1 | Go's tests | 1.019x |
| [`std/cron`](#mod-cron) | 1/1 | Go's tests | 0.216x |
| [`std/crypto`](#mod-crypto) | 18/18 | Go's tests | 1.12 to 1.2x |
| [`std/csv`](#mod-csv) | 1/1 | Go's tests | 0.949x |
| [`std/debug`](#mod-debug) | 1/1 | own tests | 0.896x |
| [`std/deque`](#mod-deque) | 1/1 | Go's tests | 0.13 to 0.17x |
| [`std/dns`](#mod-dns) | 1/1 | own tests | 0.928x |
| [`std/embed`](#mod-embed) | 1/1 | own tests | 0.479x |
| [`std/float16`](#mod-float16) | own domain | Go's tests | 1.041x |
| [`std/fnv`](#mod-fnv) | 1/1 | Go's tests | 0.942x |
| [`std/gguf`](#mod-gguf) | own domain | Go's tests | 0.759x |
| [`std/gif`](#mod-gif) | 1/1 | Go's tests | 0.909x |
| [`std/grpc`](#mod-grpc) | 1/1 | Go's tests | 0.932x |
| [`std/grpchealth`](#mod-grpchealth) |  | own tests | 0.93x |
| [`std/grpcreflect`](#mod-grpcreflect) |  | own tests | no row |
| [`std/heap`](#mod-heap) | 1/1 | Go's tests | 1.013x |
| [`std/hpke`](#mod-hpke) | 1/1 | Go's tests | 0.817x |
| [`std/html`](#mod-html) | 1/1 | Go differential | 0.957x |
| [`std/htmlent`](#mod-htmlent) | 1/1 | own tests | see notes |
| [`std/htmlparse`](#mod-htmlparse) | 1/1 | Go's tests | 0.936x |
| [`std/htmltok`](#mod-htmltok) | 1/1 | Go's tests | 0.593x |
| [`std/http`](#mod-http) | 7/7 | Go's tests | 0.943x |
| [`std/httpproxy`](#mod-httpproxy) | 1/1 | Go's tests | 0.926x |
| [`std/idna`](#mod-idna) | 1/1 | Go's tests | 1.047x |
| [`std/image`](#mod-image) | 4/4 | Go's tests | 0.96x |
| [`std/jpeg`](#mod-jpeg) | 1/1 | Go's tests | 1.032x |
| [`std/json`](#mod-json) | 1/1 | Go's tests | 0.33 to 0.49x instr. |
| [`std/jsonrpc`](#mod-jsonrpc) | 1/1 | Go's tests | 0.478x |
| [`std/jwt`](#mod-jwt) | 1/1 | Go's tests | 0.935x |
| [`std/log`](#mod-log) | 2/2 | own tests | 0.982x |
| [`std/mail`](#mod-mail) | 1/1 | Go's tests | 1.032x |
| [`std/metrics`](#mod-metrics) | 2/2 | Go's tests | 0.984x |
| [`std/migrate`](#mod-migrate) | 1/1 | Go's tests | 0.564x |
| [`std/mime`](#mod-mime) | 2/2 | Go's tests | 0.925x |
| [`std/mmap`](#mod-mmap) | own domain | Go's tests | 1.195x |
| [`std/multipart`](#mod-multipart) | 1/1 | Go's tests | 0.489x |
| [`std/ndarray`](#mod-ndarray) | own domain | Go's tests | no row |
| [`std/netip`](#mod-netip) | 2/2 | Go's tests | 0.96x |
| [`std/norm`](#mod-norm) | 1/1 | Go's tests | 0.942x |
| [`std/otlp`](#mod-otlp) | 1/1 | Go's tests | 0.463x |
| [`std/otp`](#mod-otp) | 1/1 | Go's tests | 0.989x |
| [`std/path`](#mod-path) | 2/2 | Go's tests | 1.08 to 1.4x |
| [`std/png`](#mod-png) | 1/1 | Go's tests | 1.024x |
| [`std/proctree`](#mod-proctree) |  | Go's tests | no row |
| [`std/protobuf`](#mod-protobuf) | 1/1 | Go's tests | 0.49x |
| [`std/protodesc`](#mod-protodesc) | 1/1 | Go's tests | 0.959x |
| [`std/protojson`](#mod-protojson) | 1/1 | Go's tests | 0.934x |
| [`std/protoparse`](#mod-protoparse) | 1/1 | Go's tests | 0.276x |
| [`std/prototext`](#mod-prototext) | 1/1 | Go's tests | 1.048x |
| [`std/protowire`](#mod-protowire) | 1/1 | Go's tests | see notes |
| [`std/protowkt`](#mod-protowkt) | 1/1 | Go's tests | 0.509x |
| [`std/pty`](#mod-pty) |  | own tests | 0.98x |
| [`std/publicsuffix`](#mod-publicsuffix) | 1/1 | Go's tests | 0.77x |
| [`std/quant`](#mod-quant) | own domain | Go's tests | no row |
| [`std/random`](#mod-random) | 1/1 | Go's tests | 0.787x |
| [`std/rate`](#mod-rate) | 1/1 | Go's tests | 0.909x |
| [`std/regexp`](#mod-regexp) | 2/2 | Go's tests | 0.998x |
| [`std/region`](#mod-region) | own domain | Go's tests | no row |
| [`std/safetensors`](#mod-safetensors) | own domain | Go's tests | 0.996x |
| [`std/simd`](#mod-simd) | own domain | Go's tests | no row |
| [`std/smtp`](#mod-smtp) | 1/1 | Go's tests | 0.668x |
| [`std/sql`](#mod-sql) | 4/4 | Go's tests | 0.82x |
| [`std/sqlite`](#mod-sqlite) | 1/1 | Go's tests | no row |
| [`std/sse`](#mod-sse) | 1/1 | Go's tests | 1.025x |
| [`std/tabwriter`](#mod-tabwriter) | 1/1 | Go's tests | 0.873x |
| [`std/task`](#mod-task) | 1/1 | own tests | 0.557x |
| [`std/template`](#mod-template) | 2/2 | Go's tests | 0.607x |
| [`std/term`](#mod-term) | 1/1 | Go's tests | 1.048x |
| [`std/testing`](#mod-testing) | 2/2 | own tests | 0.129x |
| [`std/textproto`](#mod-textproto) | 1/1 | Go's tests | 1.04x |
| [`std/time`](#mod-time) | 1/1 | Go's tests | 0.952x |
| [`std/timego`](#mod-timego) | 1/1 | Go's tests | 0.893x |
| [`std/tls`](#mod-tls) | 1/1 | Go differential | 0.761x |
| [`std/toml`](#mod-toml) | 1/1 | Go's tests | 0.952x |
| [`std/trace`](#mod-trace) | 1/1 | own tests | 0.967x |
| [`std/udp`](#mod-udp) | 1/1 | own tests | 0.917x |
| [`std/ui`](#mod-ui) |  | Go's tests | 0.576x |
| [`std/uniclass`](#mod-uniclass) | 1/1 | Go differential | see notes |
| [`std/url`](#mod-url) | 1/1 | Go's tests | 1.002x |
| [`std/uuid`](#mod-uuid) | 1/1 | Go's tests | 0.954x |
| [`std/websocket`](#mod-websocket) | 1/1 | own tests | 0.925x |
| [`std/x509`](#mod-x509) | 2/2 | Go's tests | 0.94x |
| [`std/xml`](#mod-xml) | 1/1 | Go's tests | 0.749x |
| [`std/xmlcodec`](#mod-xmlcodec) | 1/1 | Go's tests | 0.57 to 1.13x |
| [`std/yaml`](#mod-yaml) | 1/1 | Go's tests | 1.001x |

### Module notes

One entry per module: its features against Go, its tests, its time against Go, and when it was added.

#### `prelude` {#mod-prelude}

Added go-compiler-final (2026-10-08).

- Features: all 18 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/prelude)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/prelude/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-19, fuzz 2026-11-19.
- Performance: worst case 1.019 of Go's wall over 107 cases of 13 twin directories (2026-11-19).

#### `std/adler32` {#mod-adler32}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/adler32)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (32 cases from 1 table); a stress program checked against Go (`std/evidence/adler32/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-24.
- Performance: worst case 0.969 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

#### `std/amqp` {#mod-amqp}

Added v0.41.0 (2026-11-05).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/amqp)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/amqp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-12-05.
- Performance: worst case 0.728 of Go's wall over 3 cases of 1 twin directories (2026-11-18).

#### `std/amqptest` {#mod-amqptest}

Added v0.41.0 (2026-11-05).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/amqptest/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-18, fuzz 2026-11-18.
- Performance: worst case 1.020 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/archive` {#mod-archive}

Added v0.11.0 (2026-10-11).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/archive)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (65 cases from 2 tables); a stress program checked against Go (`std/evidence/archive/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.958 of Go's wall over 8 cases of 1 twin directories (2026-11-17).

#### `std/asn1` {#mod-asn1}

Added v0.49.0 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/asn1)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (117 cases from 10 tables); a stress program checked against Go (`std/evidence/asn1/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.431 of Go's wall over 3 cases of 1 twin directories (2026-11-15).

#### `std/backoff` {#mod-backoff}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/backoff)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/backoff/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-06.
- Performance: worst case 0.776 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/base32` {#mod-base32}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/base32)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (53 cases from 3 tables); a stress program checked against Go (`std/evidence/base32/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-01.
- Performance: worst case 0.702 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/base64` {#mod-base64}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/base64)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (57 cases from 3 tables); a stress program checked against Go (`std/evidence/base64/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-06.
- Performance: worst case 0.875 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/bcrypt` {#mod-bcrypt}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/bcrypt)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (5 cases from 1 table); a stress program checked against Go (`std/evidence/bcrypt/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 1.009 of Go's wall over 3 cases of 1 twin directories (2026-12-08).

#### `std/big` {#mod-big}

Added v0.24.0 (2026-10-21).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/big)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (677 cases from 27 tables); a stress program checked against Go (`std/evidence/big/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-17, fuzz 2026-11-18.
- Performance: worst case 1.013 of Go's wall over 21 cases of 3 twin directories (2026-11-18).

#### `std/binary` {#mod-binary}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/binary)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (21 cases from 2 tables); a stress program checked against Go (`std/evidence/binary/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-09, stress 2026-12-09, fuzz 2026-12-01.
- Performance: worst case 0.878 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/brotli` {#mod-brotli}

Added v0.53.0 (2026-11-15).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/brotli)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/brotli/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 1.024 of Go's wall over 7 cases of 1 twin directories (2026-11-20).

#### `std/bufio` {#mod-bufio}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/bufio)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (68 cases from 8 tables); a stress program checked against Go (`std/evidence/bufio/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-18, fuzz 2026-11-16.
- Performance: worst case 0.701 of Go's wall over 4 cases of 1 twin directories (2026-12-01).

#### `std/cbor` {#mod-cbor}

Added v0.37.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/cbor)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (289 cases from 8 tables); a stress program checked against Go (`std/evidence/cbor/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.955 of Go's wall over 6 cases of 1 twin directories (2026-11-16).

#### `std/charset` {#mod-charset}

Added v0.38.0 (2026-11-03).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/charset)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (14 cases from 4 tables); a stress program checked against Go (`std/evidence/charset/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.921 of Go's wall over 5 cases of 1 twin directories (2026-11-17).

#### `std/cli` {#mod-cli}

Added v0.11.0 (2026-10-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/cli)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (5 cases from 1 table); a stress program checked against Go (`std/evidence/cli/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.924 of Go's wall over 2 cases of 1 twin directories (2026-11-15).

#### `std/compress` {#mod-compress}

Added v0.24.0 (2026-10-21).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/compress)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (61 cases from 5 tables); a stress program checked against Go (`std/evidence/compress/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-01, review 2026-12-01.
- Performance: worst case 0.943 of Go's wall over 6 cases of 1 twin directories (2026-12-01).

#### `std/cookiejar` {#mod-cookiejar}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/cookiejar)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (73 cases from 6 tables); a stress program checked against Go (`std/evidence/cookiejar/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-23.
- Performance: worst case 0.887 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

#### `std/crc32` {#mod-crc32}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/crc32)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (31 cases from 1 table); a stress program checked against Go (`std/evidence/crc32/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-15, stress 2026-11-15, fuzz 2026-11-15.
- Performance: worst case 0.978 of Go's wall over 6 cases of 1 twin directories (2026-11-15).

#### `std/crc64` {#mod-crc64}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/crc64)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (32 cases from 1 table); a stress program checked against Go (`std/evidence/crc64/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-16.
- Performance: worst case 1.019 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

#### `std/cron` {#mod-cron}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/cron)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (96 cases from 4 tables); a stress program checked against Go (`std/evidence/cron/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-16.
- Performance: worst case 0.216 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

#### `std/crypto` {#mod-crypto}

Added v0.7.0 (2026-10-08).

- Features: all 18 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/crypto)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (249 cases from 8 tables); a stress program checked against Go (`std/evidence/crypto/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-16, review 2026-12-01.
- Performance: AES-GCM bulk loop 1.12, ChaCha20-Poly1305 1.2 of Go (2026-10-22).

#### `std/csv` {#mod-csv}

Added v0.11.0 (2026-10-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/csv)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (64 cases from 1 table); a stress program checked against Go (`std/evidence/csv/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-01, review 2026-12-01.
- Performance: worst case 0.949 of Go's wall over 4 cases of 1 twin directories (2026-12-01).

#### `std/debug` {#mod-debug}

Added v0.25.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/debug/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-18, fuzz 2026-11-24.
- Performance: worst case 0.896 of Go's wall over 4 cases of 1 twin directories (2026-11-18).

#### `std/deque` {#mod-deque}

Added v0.36.0 (2026-10-30).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/deque)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/deque/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-18, fuzz 2026-11-24.
- Performance: queue and both-ends workloads 0.13 to 0.17 of Go's wall (2026-11-03).

#### `std/dns` {#mod-dns}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/dns/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-11-18.
- Performance: mx 0.928 of Go's wall (2026-11-03).

#### `std/embed` {#mod-embed}

Added v0.24.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/embed/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-06, fuzz 2026-11-18.
- Performance: worst case 0.479 of Go's wall over 4 cases of 1 twin directories (2026-12-01).

#### `std/float16` {#mod-float16}

Added v0.56.0 (2026-11-23).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/float16)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (456 cases from 2 tables); a stress program checked against Go (`std/evidence/float16/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-24, stress 2026-11-24, fuzz 2026-12-06, review 2026-11-24.
- Performance: worst case 1.041 of Go's wall over 5 cases of 1 twin directories (2026-12-01).

#### `std/fnv` {#mod-fnv}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/fnv)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (24 cases from 6 tables); a stress program checked against Go (`std/evidence/fnv/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-14, stress 2026-11-14, fuzz 2026-11-14, review 2026-11-14.
- Performance: worst case 0.942 of Go's wall over 7 cases of 1 twin directories (2026-11-14).

#### `std/gguf` {#mod-gguf}

Added v0.56.0 (2026-11-23).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/gguf)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/gguf/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-24, stress 2026-11-24, fuzz 2026-11-24, review 2026-11-23.
- Performance: worst case 0.759 of Go's wall over 3 cases of 1 twin directories (2026-11-24).

#### `std/gif` {#mod-gif}

Added v0.46.0 (2026-11-09).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/gif)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (3 cases from 1 table); a stress program checked against Go (`std/evidence/gif/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.909 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/grpc` {#mod-grpc}

Added v0.43.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap (10 not planned by category, decision 0655 rule 8).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/grpc)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/grpc/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-18, fuzz 2026-11-23.
- Performance: worst case 0.932 of Go's wall over 3 cases of 1 twin directories (2026-11-18).

#### `std/grpchealth` {#mod-grpchealth}

Added v0.54.0 (2026-11-17).

- Features: feature audit: all 10 features tested, none open (decision 0691).
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/grpchealth/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-19, fuzz 2026-11-18.
- Performance: worst case 0.930 of Go's wall over 3 cases of 1 twin directories (2026-11-19).

#### `std/grpcreflect` {#mod-grpcreflect}

Added v0.54.0 (2026-11-17).

- Features: feature audit: 11 of 12 features tested, 1 done without a test (requests and responses read as protobuf-go reads them (merged repeated fields, UTF-8 checked) (no file internal/stdtest/grpcreflectfuzz_test.go)).
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/grpcreflect/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-20, fuzz 2026-11-17.
- Performance: no committed row against Go.

#### `std/heap` {#mod-heap}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/heap)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/heap/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-16.
- Performance: worst case 1.013 of Go's wall over 4 cases of 1 twin directories (2026-12-01).

#### `std/hpke` {#mod-hpke}

Added v0.52.0 (2026-11-15).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/hpke)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/hpke/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.817 of Go's wall over 3 cases of 1 twin directories (2026-11-15).

#### `std/html` {#mod-html}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/std/evidence/html/gotests.md)): its own tests (`xo test --std-module`); Go's test tables run through Go and the module (11 cases from 1 table); a stress program checked against Go (`std/evidence/html/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-14, stress 2026-11-14, fuzz 2026-11-15, review 2026-11-14.
- Performance: worst case 0.957 of Go's wall over 6 cases of 2 twin directories (2026-11-14).

#### `std/htmlent` {#mod-htmlent}

Added v0.44.0 (2026-11-07).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/htmlent/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-16, fuzz 2026-11-16.
- Performance: the lowest of its users' marks (html, htmltok).

#### `std/htmlparse` {#mod-htmlparse}

Added v0.45.0 (2026-11-08).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/htmlparse)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (251 cases from 4 tables); a stress program checked against Go (`std/evidence/htmlparse/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.936 of Go's wall over 5 cases of 1 twin directories (2026-11-16).

#### `std/htmltok` {#mod-htmltok}

Added v0.44.0 (2026-11-07).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/htmltok)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (248 cases from 3 tables); a stress program checked against Go (`std/evidence/htmltok/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-07, stress 2026-12-07, fuzz 2026-12-07.
- Performance: worst case 0.593 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/http` {#mod-http}

Added v0.7.0 (2026-10-08).

- Features: all 7 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/http)): its own tests (`xo test --std-module`); Go's tests ported; a Go differential (HTTP/1 differential against Go); Go's test tables run through Go and the module (244 cases from 5 tables); a stress program checked against Go (`std/evidence/http/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-14, stress 2026-11-18, fuzz 2026-11-23, review 2026-12-01.
- Performance: worst case 0.943 of Go's wall over 8 workload and backend figures (2026-11-13).

#### `std/httpproxy` {#mod-httpproxy}

Added v0.51.0 (2026-11-12).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/httpproxy)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (79 cases from 3 tables); a stress program checked against Go (`std/evidence/httpproxy/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-24.
- Performance: worst case 0.926 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/idna` {#mod-idna}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/idna)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (608 cases from 32 tables); a stress program checked against Go (`std/evidence/idna/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-15, stress 2026-11-15, fuzz 2026-11-16, review 2026-11-14.
- Performance: worst case 1.047 of Go's wall over 8 cases of 1 twin directories (2026-11-15).

#### `std/image` {#mod-image}

Added v0.46.0 (2026-11-09).

- Features: all 4 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/image)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/image/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-06, fuzz 2026-12-06.
- Performance: worst case 0.960 of Go's wall over 5 cases of 1 twin directories (2026-11-19).

#### `std/jpeg` {#mod-jpeg}

Added v0.37.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/jpeg)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (26 cases from 3 tables); a stress program checked against Go (`std/evidence/jpeg/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-15, stress 2026-11-15, fuzz 2026-11-15, review 2026-12-01.
- Performance: worst case 1.032 of Go's wall over 5 cases of 1 twin directories (2026-12-01).

#### `std/json` {#mod-json}

Added v0.7.0 (2026-10-08).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/json)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (123 cases from 9 tables); a stress program checked against Go (`std/evidence/json/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-06, fuzz 2026-12-06, review 2026-12-08.
- Performance: 0.33 to 0.49 of Go's instructions on native (2026-10-21).

#### `std/jsonrpc` {#mod-jsonrpc}

Added v0.49.1 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/jsonrpc)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/jsonrpc/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-18.
- Performance: worst case 0.478 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/jwt` {#mod-jwt}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/jwt)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (18 cases from 5 tables); a stress program checked against Go (`std/evidence/jwt/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.935 of Go's wall over 6 cases of 1 twin directories (2026-11-15).

#### `std/log` {#mod-log}

Added v0.7.0 (2026-10-08).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/log/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.982 of Go's wall over 4 cases of 1 twin directories (2026-11-19).

#### `std/mail` {#mod-mail}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/mail)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (131 cases from 6 tables); a stress program checked against Go (`std/evidence/mail/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 1.032 of Go's wall over 6 cases of 1 twin directories (2026-11-15).

#### `std/metrics` {#mod-metrics}

Added v0.25.0 (2026-10-21).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/metrics)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/metrics/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.984 of Go's wall over 6 cases of 1 twin directories (2026-11-19).

#### `std/migrate` {#mod-migrate}

Added v0.52.0 (2026-11-15).

- Features: all 1 mapped Go rows done, no open stdaudit gap (8 not planned by category, decision 0655 rule 8).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/migrate)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/migrate/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-18, fuzz 2026-11-18.
- Performance: worst case 0.564 of Go's wall over 2 cases of 1 twin directories (2026-11-18).

#### `std/mime` {#mod-mime}

Added v0.23.0 (2026-10-20).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/mime)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (54 cases from 3 tables); a stress program checked against Go (`std/evidence/mime/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-01, fuzz 2026-12-06.
- Performance: worst case 0.925 of Go's wall over 7 cases of 1 twin directories (2026-12-01).

#### `std/mmap` {#mod-mmap}

Added v0.60.0 (2026-12-07).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/mmap)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/mmap/stress`), run by hand.
- Performance: worst case 1.195 of Go's wall over 4 cases of 1 twin directories (2026-12-09).

#### `std/multipart` {#mod-multipart}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/multipart)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (17 cases from 2 tables); a stress program checked against Go (`std/evidence/multipart/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.489 of Go's wall over 3 cases of 1 twin directories (2026-11-15).

#### `std/ndarray` {#mod-ndarray}

Added v0.60.0 (2026-12-07).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/ndarray)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/ndarray/stress`), run by hand. Earlier evidence runs, kept as history: stress 2026-12-09.
- Performance: no committed row against Go.

#### `std/netip` {#mod-netip}

Added v0.23.0 (2026-10-20).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/netip)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (135 cases from 11 tables); a stress program checked against Go (`std/evidence/netip/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-07, fuzz 2026-12-07.
- Performance: worst case 0.960 of Go's wall over 7 cases of 1 twin directories (2026-11-19).

#### `std/norm` {#mod-norm}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/norm)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (308 cases from 28 tables); a stress program checked against Go (`std/evidence/norm/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-15, stress 2026-11-15, fuzz 2026-11-15, review 2026-11-14.
- Performance: worst case 0.942 of Go's wall over 5 cases of 1 twin directories (2026-11-15).

#### `std/otlp` {#mod-otlp}

Added v0.44.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/otlp)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/otlp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-20, fuzz 2026-12-08.
- Performance: worst case 0.463 of Go's wall over 3 cases of 1 twin directories (2026-11-19).

#### `std/otp` {#mod-otp}

Added v0.38.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/otp)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (56 cases from 4 tables); a stress program checked against Go (`std/evidence/otp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08.
- Performance: worst case 0.989 of Go's wall over 4 cases of 1 twin directories (2026-11-16).

#### `std/path` {#mod-path}

Added v0.7.0 (2026-10-08).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/path)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (170 cases from 8 tables); a stress program checked against Go (`std/evidence/path/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08.
- Performance: clean 1.08, join 1.13, parts 1.40 of Go's wall (2026-11-03).

#### `std/png` {#mod-png}

Added v0.37.0 (2026-11-03).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/png)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (44 cases from 3 tables); a stress program checked against Go (`std/evidence/png/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-15, stress 2026-11-15, fuzz 2026-11-15, review 2026-12-08.
- Performance: worst case 1.024 of Go's wall over 3 cases of 1 twin directories (2026-11-14).

#### `std/proctree` {#mod-proctree}

Added v0.58.0 (2026-12-03).

- Features: feature audit: 5 of 11 features tested, 6 done without a test (kill: the child and the background grandchild it started both end (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), kill after the root's wait is no error (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), pids: the root and its grandchild (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), list: this program, sorted by pid; descendants: the child and grandchild, not the pid itself (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), 2 more).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/proctree)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/proctree/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-05, stress 2026-12-05, fuzz 2026-12-05.
- Performance: no committed row against Go.

#### `std/protobuf` {#mod-protobuf}

Added v0.42.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protobuf)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (13 cases from 1 table); a stress program checked against Go (`std/evidence/protobuf/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 0.490 of Go's wall over 3 cases of 1 twin directories (2026-12-01).

#### `std/protodesc` {#mod-protodesc}

Added v0.44.0 (2026-11-07).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protodesc)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/protodesc/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-09, fuzz 2026-12-09.
- Performance: worst case 0.959 of Go's wall over 3 cases of 1 twin directories (2026-11-16).

#### `std/protojson` {#mod-protojson}

Added v0.44.0 (2026-11-07).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protojson)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/protojson/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-12-08.
- Performance: worst case 0.934 of Go's wall over 3 cases of 1 twin directories (2026-11-18).

#### `std/protoparse` {#mod-protoparse}

Added v0.42.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap (2 not planned by category, decision 0655 rule 8).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protoparse)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/protoparse/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-18, fuzz 2026-11-18.
- Performance: worst case 0.276 of Go's wall over 2 cases of 1 twin directories (2026-12-01).

#### `std/prototext` {#mod-prototext}

Added v0.53.0 (2026-11-16).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/prototext)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/prototext/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-09, fuzz 2026-12-08.
- Performance: worst case 1.048 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/protowire` {#mod-protowire}

Added v0.49.0 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protowire)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/protowire/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08.
- Performance: the lowest of its users' marks (protodesc, protojson, protowkt).

#### `std/protowkt` {#mod-protowkt}

Added v0.44.0 (2026-11-07).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/protowkt)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/protowkt/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-09, stress 2026-12-08, fuzz 2026-12-08.
- Performance: worst case 0.509 of Go's wall over 3 cases of 1 twin directories (2026-11-16).

#### `std/pty` {#mod-pty}

Added v0.56.0 (2026-11-22).

- Features: feature audit: 18 of 21 features tested, 3 done without a test (close from another task ends a waiting read (creack TestReadClose) (no file std/rt/pty_late_test.go), output written before the first read survives the child's exit (FreeBSD revoke) (no file std/rt/pty_late_test.go), Windows: a ConPTY on both backends (empty slave path, size as set, set_raw a no-op) (no file std/rt/pty_windows_test.go)).
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/pty/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-22, stress 2026-11-23, fuzz 2026-11-23.
- Performance: worst case 0.980 of Go's wall over 6 cases of 1 twin directories (2026-12-01).

#### `std/publicsuffix` {#mod-publicsuffix}

Added v0.51.0 (2026-11-12).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/publicsuffix)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (139 cases from 2 tables); a stress program checked against Go (`std/evidence/publicsuffix/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.770 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/quant` {#mod-quant}

Added v0.60.0 (2026-12-07).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/quant)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/quant/stress`), run by hand.
- Performance: no committed row against Go.

#### `std/random` {#mod-random}

Added v0.49.1 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/random)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (372 cases from 1 table); a stress program checked against Go (`std/evidence/random/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-01.
- Performance: worst case 0.787 of Go's wall over 6 cases of 1 twin directories (2026-12-02).

#### `std/rate` {#mod-rate}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/rate)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (12 cases from 1 table); a stress program checked against Go (`std/evidence/rate/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-12-06, fuzz 2026-12-06.
- Performance: worst case 0.909 of Go's wall over 2 cases of 1 twin directories (2026-12-01).

#### `std/regexp` {#mod-regexp}

Added v0.11.0 (2026-10-11).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/regexp)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (203 cases from 6 tables); a stress program checked against Go (`std/evidence/regexp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.998 of Go's wall over 6 cases of 1 twin directories (2026-11-17).

#### `std/region` {#mod-region}

Added v0.56.0 (2026-11-23).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/region)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/region/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-07, stress 2026-11-24, fuzz 2026-12-07, review 2026-12-01.
- Performance: no committed row against Go.

#### `std/safetensors` {#mod-safetensors}

Added v0.56.0 (2026-11-23).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/safetensors)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/safetensors/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08, review 2026-12-08.
- Performance: worst case 0.996 of Go's wall over 3 cases of 1 twin directories (2026-11-24).

#### `std/simd` {#mod-simd}

Added v0.60.0 (2026-12-07).

- Features: no Go package maps to it; no feature audit yet (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/simd)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/simd/stress`), run by hand.
- Performance: no committed row against Go.

#### `std/smtp` {#mod-smtp}

Added v0.24.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/smtp)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/smtp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-23.
- Performance: worst case 0.668 of Go's wall over 2 cases of 1 twin directories (2026-11-15).

#### `std/sql` {#mod-sql}

Added v0.7.0 (2026-10-08).

- Features: all 4 mapped Go rows done, no open stdaudit gap (207 not planned by category, decision 0655 rule 8).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/sql)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/sql/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-16, stress 2026-11-17, fuzz 2026-11-19.
- Performance: worst case 0.820 of Go's wall over 2 cases of 1 twin directories (2026-11-15).

#### `std/sqlite` {#mod-sqlite}

Added v0.42.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap (31 not planned by category, decision 0655 rule 8).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/sqlite)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/sqlite/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-18, fuzz 2026-11-24.
- Performance: no committed row against Go.

#### `std/sse` {#mod-sse}

Added v0.49.1 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/sse)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/sse/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-18, stress 2026-11-18, fuzz 2026-11-24.
- Performance: worst case 1.025 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/tabwriter` {#mod-tabwriter}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/tabwriter)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (45 cases from 1 table); a stress program checked against Go (`std/evidence/tabwriter/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-12-06.
- Performance: worst case 0.873 of Go's wall over 3 cases of 1 twin directories (2026-11-17).

#### `std/task` {#mod-task}

Added v0.7.0 (2026-10-08).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/task/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-01, stress 2026-12-01, fuzz 2026-12-06.
- Performance: worst case 0.557 of Go's wall over 4 cases of 1 twin directories (2026-11-20).

#### `std/template` {#mod-template}

Added v0.24.0 (2026-10-21).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/template)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (600 cases from 4 tables); a stress program checked against Go (`std/evidence/template/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08.
- Performance: worst case 0.607 of Go's wall over 3 cases of 1 twin directories (2026-11-15).

#### `std/term` {#mod-term}

Added v0.11.0 (2026-10-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/term)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/term/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-06, fuzz 2026-11-18.
- Performance: worst case 1.048 of Go's wall over 7 cases of 2 twin directories (2026-12-01).

#### `std/testing` {#mod-testing}

Added v0.7.0 (2026-10-08).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/testing/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-19, fuzz 2026-11-18.
- Performance: worst case 0.129 of Go's wall over 1 cases of 1 twin directories (2026-11-19).

#### `std/textproto` {#mod-textproto}

Added v0.49.0 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/textproto)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (18 cases from 2 tables); a stress program checked against Go (`std/evidence/textproto/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-17.
- Performance: worst case 1.040 of Go's wall over 4 cases of 1 twin directories (2026-11-17).

#### `std/time` {#mod-time}

Added v0.7.0 (2026-10-08).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/time)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (19 cases from 1 table); a stress program checked against Go (`std/evidence/time/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-09, stress 2026-12-09, fuzz 2026-11-14, review 2026-12-01.
- Performance: worst case 0.952 of Go's wall over 10 cases of 2 twin directories (2026-11-14).

#### `std/timego` {#mod-timego}

Added v0.43.0 (2026-11-06).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/timego)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (192 cases from 8 tables); a stress program checked against Go (`std/evidence/timego/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08.
- Performance: worst case 0.893 of Go's wall over 3 cases of 1 twin directories (2026-12-08).

#### `std/tls` {#mod-tls}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/llvm/tls13_diff_test.go)): its own tests (`xo test --std-module`); a Go differential (TLS 1.3 client and server differential against Go); a stress program checked against Go (`std/evidence/tls/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-18, fuzz 2026-11-17, review 2026-12-08.
- Performance: worst case 0.761 of Go's wall over 2 cases of 1 twin directories (2026-11-19).

#### `std/toml` {#mod-toml}

Added v0.11.0 (2026-10-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/toml)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (316 cases from 15 tables); a stress program checked against Go (`std/evidence/toml/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-16.
- Performance: worst case 0.952 of Go's wall over 3 cases of 1 twin directories (2026-11-18).

#### `std/trace` {#mod-trace}

Added v0.25.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/trace/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-18.
- Performance: worst case 0.967 of Go's wall over 4 cases of 1 twin directories (2026-11-18).

#### `std/udp` {#mod-udp}

Added v0.35.0 (2026-10-29).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/udp/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-17, fuzz 2026-11-18.
- Performance: worst case 0.917 of Go's wall over 2 cases of 1 twin directories (2026-12-01).

#### `std/ui` {#mod-ui}

Added v0.52.0 (2026-11-15).

- Features: feature audit: all 85 features tested, none open (decision 0691).
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/ui)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/ui/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-20, fuzz 2026-11-19.
- Performance: worst case 0.576 of Go's wall over 3 cases of 1 twin directories (2026-11-19).

#### `std/uniclass` {#mod-uniclass}

Added v0.49.0 (2026-11-11).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/std/evidence/uniclass/gotests.md)): its own tests (`xo test --std-module`); Go's test tables run through Go and the module (74 cases from 2 tables); a stress program checked against Go (`std/evidence/uniclass/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-06, stress 2026-12-01, fuzz 2026-12-06.
- Performance: the lowest of its users' marks (regexp).

#### `std/url` {#mod-url}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/url)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (307 cases from 10 tables); a stress program checked against Go (`std/evidence/url/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-09, stress 2026-12-09, fuzz 2026-11-14, review 2026-12-01.
- Performance: worst case 1.002 of Go's wall over 5 cases of 1 twin directories (2026-11-14).

#### `std/uuid` {#mod-uuid}

Added v0.23.0 (2026-10-20).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/uuid)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (105 cases from 3 tables); a stress program checked against Go (`std/evidence/uuid/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-12-08, review 2026-12-08.
- Performance: worst case 0.954 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

#### `std/websocket` {#mod-websocket}

Added v0.24.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests: its own tests (`xo test --std-module`); a stress program checked against Go (`std/evidence/websocket/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-17, stress 2026-11-19, fuzz 2026-11-24.
- Performance: worst case 0.925 of Go's wall over 4 cases of 1 twin directories (2026-11-18).

#### `std/x509` {#mod-x509}

Added v0.35.0 (2026-10-29).

- Features: all 2 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/x509)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (37 cases from 3 tables); a stress program checked against Go (`std/evidence/x509/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-13, stress 2026-11-18, fuzz 2026-11-23, review 2026-12-01.
- Performance: worst case 0.940 of Go's wall over 7 cases of 1 twin directories (2026-11-13).

#### `std/xml` {#mod-xml}

Added v0.24.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/xml)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (150 cases from 16 tables); a stress program checked against Go (`std/evidence/xml/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-07, stress 2026-12-07, fuzz 2026-12-07.
- Performance: worst case 0.749 of Go's wall over 5 cases of 1 twin directories (2026-12-01).

#### `std/xmlcodec` {#mod-xmlcodec}

Added v0.24.0 (2026-10-21).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/xmlcodec)): its own tests (`xo test --std-module`); Go's tests ported; a stress program checked against Go (`std/evidence/xmlcodec/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-12-08, stress 2026-12-08, fuzz 2026-11-16.
- Performance: encode 0.57, decode 1.13 of Go's wall (2026-11-03).

#### `std/yaml` {#mod-yaml}

Added v0.40.0 (2026-11-05).

- Features: all 1 mapped Go rows done, no open stdaudit gap.
- Tests ([files](https://github.com/xo-lang/xo/blob/main/internal/stdtest/testdata/corpus/yaml)): its own tests (`xo test --std-module`); Go's tests ported; Go's test tables run through Go and the module (532 cases from 7 tables); a stress program checked against Go (`std/evidence/yaml/stress`), run by hand. Earlier evidence runs, kept as history: race 2026-11-19, stress 2026-11-17, fuzz 2026-12-08.
- Performance: worst case 1.001 of Go's wall over 4 cases of 1 twin directories (2026-11-15).

## Go packages

All 176 packages of `go list std`, by status. A package that maps to a module names it; the repository's coverage table has the notes per row.

### Covered (104)

The module covers what a backend uses of the package, on every backend.

| Go package | Xo |
|---|---|
| `archive/tar` | std/archive |
| `archive/zip` | std/archive |
| `bufio` | std/bufio |
| `bytes` | prelude Bytes, BytesBuilder |
| `cmp` | prelude List, Map, Set, Ord |
| `compress/flate` | std/compress (and std/archive gzip, gunzip) |
| `compress/gzip` | std/compress (and std/archive gzip, gunzip) |
| `compress/zlib` | std/compress zlib, unzlib |
| `container/heap` | std/heap |
| `context` | scopes, cancellation, task.with_timeout |
| `crypto/aes` | std/crypto |
| `crypto/cipher` | std/crypto |
| `crypto/ecdh` | std/crypto |
| `crypto/ecdsa` | std/crypto |
| `crypto/ed25519` | std/crypto |
| `crypto/elliptic` | std/crypto |
| `crypto/hkdf` | std/crypto |
| `crypto/hmac` | std/crypto hmac, hmac_hasher |
| `crypto/hpke` | std/hpke |
| `crypto/md5` | std/crypto Hash.Md5 |
| `crypto/mlkem` | std/crypto |
| `crypto/pbkdf2` | std/crypto pbkdf2, hash_password |
| `crypto/rand` | prelude Rand, crypto.random_bytes, token, random_text; std/big |
| `crypto/rsa` | std/crypto |
| `crypto/sha1` | std/crypto Hash.Sha1 |
| `crypto/sha256` | std/crypto |
| `crypto/sha3` | std/crypto Hash, Shake |
| `crypto/sha512` | std/crypto Hash, Shake |
| `crypto/subtle` | std/crypto equal, xor, ct_*, with_data_independent_timing |
| `crypto/tls` | std/tls (client and server), std/http (with_tls, with_roots, with_cert, tls_cert) |
| `crypto/x509` | std/x509, std/crypto (keys) |
| `crypto/x509/pkix` | std/x509, std/crypto (keys) |
| `database/sql` | std/sql |
| `database/sql/driver` | std/sql Driver, DriverConn, DriverRows, open_driver |
| `embed` | std/embed (with core 3.1's `embed`) |
| `encoding/asn1` | std/asn1 (std/native/llrt/asn1.xo for X.509) |
| `encoding/base32` | std/base32 |
| `encoding/base64` | std/base64, prelude Bytes |
| `encoding/binary` | std/binary |
| `encoding/csv` | std/csv |
| `encoding/hex` | prelude Bytes |
| `encoding/json` | std/json |
| `encoding/pem` | std/crypto |
| `encoding/xml` | std/xml, std/xmlcodec (derive Xml) |
| `errors` | !` results, Error interface |
| `expvar` | std/metrics |
| `flag` | std/cli |
| `hash` | std/crypto Hasher |
| `hash/crc32` | std/crc32 |
| `hash/fnv` | std/fnv |
| `html` | std/html, std/htmlent (the entity tables, internal) |
| `html/template` | std/template |
| `image` | std/image |
| `image/color` | std/image |
| `image/color/palette` | std/image |
| `image/draw` | std/image |
| `image/gif` | std/gif |
| `image/jpeg` | std/jpeg |
| `image/png` | std/png |
| `log` | std/log |
| `log/slog` | std/log fields, Format.Json, std/trace |
| `maps` | prelude List, Map, Set, Ord |
| `math` | prelude Float |
| `math/big` | std/big |
| `math/bits` | prelude Int word methods |
| `math/rand` | prelude Rand capability, std/random (NormFloat64, ExpFloat64, Perm, Shuffle; decision 0606; Zipf 2026-11-15) |
| `math/rand/v2` | prelude Rand capability, std/random (NormFloat64, ExpFloat64, Perm, Shuffle; decision 0606; Zipf 2026-11-15) |
| `mime` | std/mime |
| `mime/multipart` | std/multipart |
| `mime/quotedprintable` | std/mime |
| `net` | prelude Net (TCP, Unix sockets, lookup_host, dial_timeout, interfaces, Conn deadlines), std/udp, std/dns (MX, TXT, SRV, PTR, CNAME, NS), std/netip (join_host_port, split_host_port), DNS client in std/native/llrt/dns.xo (Windows resolver config too) |
| `net/http` | std/http Client |
| `net/http/cookiejar` | std/cookiejar |
| `net/http/httptest` | std/testing FakeNet, Router.call |
| `net/http/httptrace` | std/http Request.with_trace, TraceEvent |
| `net/http/httputil` | std/http reverse_proxy |
| `net/http/pprof` | std/debug router (decision 0325) |
| `net/mail` | std/mail |
| `net/netip` | std/netip |
| `net/smtp` | std/smtp |
| `net/textproto` | std/textproto |
| `net/url` | std/url, std/http parse_url and Url |
| `os` | prelude Fs, Env, Proc, Stdio |
| `os/exec` | prelude Proc, Cmd, Child |
| `path` | std/path |
| `path/filepath` | prelude Fs paths, std/path |
| `regexp` | std/regexp |
| `regexp/syntax` | std/regexp |
| `slices` | prelude List, Map, Set, Ord |
| `sort` | prelude List, Map, Set, Ord |
| `strconv` | prelude Int.parse, parse_base, to_str_base, Float.parse, Bool.parse, quote, unquote |
| `strings` | prelude Str |
| `sync` | prelude Mutex, Atomic, Chan, std/task (once, semaphore, groups, concurrent maps) |
| `sync/atomic` | prelude Mutex, Atomic, Chan, std/task (once, semaphore, groups, concurrent maps) |
| `testing` | test blocks, std/testing |
| `testing/fstest` | MemFs |
| `testing/quick` | property tests |
| `testing/synctest` | FakeClock, deterministic scheduling under xo test |
| `text/tabwriter` | std/tabwriter (decision 0410) |
| `text/template` | std/template |
| `time` | prelude Time, Duration, std/time |
| `time/tzdata` | std/tzdata, embedded per use |
| `unicode` | prelude Rune, std/uniclass (std/regexp's \p classes, internal) |
| `unicode/utf8` | prelude Str, Bytes |

### Partial (5)

Some of it; the notes in the coverage table name what is missing.

| Go package | Xo |
|---|---|
| `fmt` | string interpolation, Display, Debug |
| `io` | File, Conn, Child read and write, Fs.walk |
| `io/fs` | File, Conn, Child read and write, Fs.walk |
| `io/ioutil` | File, Conn, Child read and write, Fs.walk |
| `os/signal` | core 7.5 shutdown, task.stop_requested, Proc.kill |

### Not applicable by design (48)

Reflection, Go source tooling, cgo and the runtime's internals are replaced by language features or the toolchain, or the algorithm is broken or legacy.

`container/list`, `crypto`, `crypto/fips140`, `crypto/mlkem/mlkemtest`, `debug/buildinfo`, `debug/dwarf`, `debug/elf`, `debug/gosym`, `debug/macho`, `debug/pe`, `debug/plan9obj`, `encoding`, `encoding/ascii85`, `go/ast`, `go/build`, `go/build/constraint`, `go/constant`, `go/doc`, `go/doc/comment`, `go/format`, `go/importer`, `go/parser`, `go/printer`, `go/scanner`, `go/token`, `go/types`, `go/version`, `iter`, `math/cmplx`, `net/http/cgi`, `net/http/fcgi`, `plugin`, `reflect`, `runtime`, `runtime/cgo`, `runtime/coverage`, `runtime/debug`, `runtime/metrics`, `runtime/pprof`, `runtime/race`, `runtime/trace`, `structs`, `syscall`, `testing/cryptotest`, `testing/iotest`, `testing/slogtest`, `text/template/parse`, `unsafe`

### Gaps, potentially planned (19)

Nothing yet, wanted. See [Roadmap of gaps](#roadmap-of-gaps).

| Go package | Xo |
|---|---|
| `compress/bzip2` | none |
| `compress/lzw` | none |
| `container/ring` | none |
| `crypto/des` | none |
| `crypto/dsa` | none |
| `crypto/rc4` | none |
| `encoding/gob` | none |
| `hash/adler32` | std/adler32 |
| `hash/crc64` | std/crc64 |
| `hash/maphash` | none |
| `index/suffixarray` | none |
| `log/syslog` | none |
| `net/rpc` | none |
| `net/rpc/jsonrpc` | none |
| `os/user` | Env.home |
| `text/scanner` | none |
| `unicode/utf16` | std/charset |
| `unique` | none |
| `weak` | none |

### Beyond Go

Modules with no Go standard library counterpart, or that go past it: `std/backoff` (no Go std package), `std/dns` (net.Resolver covers part), `std/metrics` (expvar plus a Prometheus registry), `std/rate` (x/time/rate is outside std), `std/sql` (database/sql plus a PostgreSQL driver), `std/toml` (Go has no TOML in std), `std/trace` (no Go std tracing API of this kind), `std/udp` (net.UDPConn), `std/uuid` (Go has no UUID in std), `std/websocket` (Go has no websocket in std). Also in `std/crypto`: Argon2id password hashing, AES-GCM and ChaCha20-Poly1305 as public AEAD, HKDF.

## Function level checks

The coverage table is checked against the code, not only the package names. Examples from this commit (`xo symbols --module=... --pub`):

- `crypto/md5`, `crypto/sha1`: `Hash.Md5` and `Hash.Sha1` in `std/crypto`, one-shot and streaming (`Hasher`), also through `hmac`. Covered.
- `encoding/hex`: `Bytes.to_hex` and `Bytes.from_hex` in the prelude. Covered; Go's `Dump` is not offered.
- `hash/crc32`: `std/crc32` with `Poly.Ieee` and `Poly.Castagnoli`, `checksum` and `update`. Covered. `hash/crc64` and `hash/adler32` have no module: gaps.
- `net/http/cookiejar`: `std/http` reads and writes cookies on a `Request` (`cookie`, `cookies`, `with_cookie`) but the client has no jar. Gap, planned with client cookies.

## Roadmap of gaps

The gaps are *potentially planned*: a priority and a realistic timeframe, not a commitment. The ordering is the std owner's estimate (2026-11-02) from port effort and demand, and the owner decides.

| Priority | Gap | Timeframe |
|---|---|---|
| 1 | `encoding/gob`, `net/rpc`; `compress/bzip2`, `compress/lzw`; small hashes (`hash/crc64`, `hash/adler32`); `os/user`; `log/syslog`; `expvar`; `text/scanner`; `container/ring`; `unicode/utf16`; `index/suffixarray` | Q1 2027 |
| 2 | legacy crypto (`crypto/des`, `crypto/dsa`, `crypto/rc4`); `weak`, `unique` | last, or possibly never |

The repository's coverage table still lists some of these as not planned (for example `encoding/gob`, `net/rpc`, `text/scanner`, `log/syslog`, `container/ring`, `index/suffixarray`); this page follows the owner's list, and the table moves with the decision. CBOR is not a Go package; it is listed because it is first on the list.

Sources: [std-coverage.md](https://github.com/xo-lang/xo/blob/main/knowledgebase/infrastructure/std-coverage.md), [std/changes](https://github.com/xo-lang/xo/blob/main/std/changes/README.md) (every module's change log), [decision 0276](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0276-std-follows-go-std.md) and [decision 0774](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0774-continuous-testing-replaces-proven.md).
