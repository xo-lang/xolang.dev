---
title: "Standard library coverage"
linkTitle: "Std coverage"
description: "Which of Go's 176 standard packages Xo covers, what is beyond Go, what is not applicable by design, what is a gap with its priority, and how each std module is tested."
weight: 7
toc: true
---

As of Xo 0.64.0 (development, main c189e63728 of 2026-12-16); Go 1.26.11. Every count below comes from a command run on that commit: `go list std` without internal and vendor packages, and the table in the repository's [std-coverage.md](https://github.com/xo-lang/xo/blob/main/knowledgebase/infrastructure/std-coverage.md) (decision 0276: Go's standard library is std's reference scope).

## Summary

Go has **176** public standard library packages. Xo has **106** `std` modules besides the prelude (the builtin types and capabilities every program sees).

| Status | Go packages |
|---|---|
| Covered (done) | 104 |
| Partial | 5 |
| Not applicable by design | 48 |
| Gap, potentially planned | 19 |

Beyond Go: modules with no Go standard library counterpart, or going past it, are listed under [Beyond Go](#beyond-go).

## How std is tested

Std is tested the way Go's standard library is: every push runs the checks its change needs, main runs every backend's full suites, race and long tests on a schedule, a fuzz rotation runs on idle hosts, and every bug fix lands with a test that fails before it ([decision 0774](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0774-continuous-testing-replaces-proven.md)). A release ships when main is green on every target.

The table's test codes, with how many of the 107 (the prelude and 106 modules) have each:

- **own**: the module's own tests, `xo test --std-module` (107; 16 have only these).
- **Go**: Go's tests ported, `internal/stdtest/testdata/corpus` (88).
- **D**: a differential test against Go (2).
- **T**N: N cases of Go's test tables run through Go and the module (51).
- **R**, **S**, **V**: a recorded race, stress or review run under `std/evidence/` (107, 107, 20). Every module also has a stress program checked against Go, run by hand.
- **F**: a fuzz harness in the fuzz rotation, or a recorded fuzz run (107).
- **\***: after R, S, F or V, the recorded run is older than the module's code, kept as history.

### Per module

One row per `std/NAME` module and the prelude. Status is the module's features against Go: **Proven** when every Go package it covers is done and the field audit has no open gap, else **Solid**. Gaps counts the open ones, named under the table. vs Go is a multiple of Go's time (lower is faster). Added is the first release with the module. The test codes are explained [above](#how-std-is-tested); the Go packages each module covers are under [Go packages](#go-packages).

| Module | Status | Gaps | Tests | vs Go | Added |
|---|---|---|---|---|---|
| {{< anchor "mod-prelude" >}}`prelude` | Solid | [31](#gaps-prelude) | own Go R S F* | 0.91-1.62x | first |
| {{< anchor "mod-adler32" >}}`adler32` | Proven | 0 | own Go T32 R S F | 0.969x | 0.38.0 |
| {{< anchor "mod-amqp" >}}`amqp` | Proven | 0 | own Go R* S F* | none | 0.41.0 |
| {{< anchor "mod-amqptest" >}}`amqptest` | Proven | 0 | own R S F | none | 0.41.0 |
| {{< anchor "mod-archive" >}}`archive` | Solid | [9](#gaps-archive) | own Go T65 R S F | 0.93-1.266x | 0.11.0 |
| {{< anchor "mod-asn1" >}}`asn1` | Proven | 0 | own Go T117 R S F | none | 0.49.0 |
| {{< anchor "mod-backoff" >}}`backoff` | Proven | 0 | own Go R S F | 0.776x | 0.35.0 |
| {{< anchor "mod-base32" >}}`base32` | Proven | 0 | own Go T53 R S F | 0.702x | 0.23.0 |
| {{< anchor "mod-base64" >}}`base64` | Proven | 0 | own Go T57 R S F | 0.849x | 0.23.0 |
| {{< anchor "mod-bcrypt" >}}`bcrypt` | Proven | 0 | own Go T5 R S F | 1.009x | 0.38.0 |
| {{< anchor "mod-big" >}}`big` | Proven | 0 | own Go T677 R S F | 0.49-1.23x | 0.24.0 |
| {{< anchor "mod-binary" >}}`binary` | Proven | 0 | own Go T21 R S F | 0.929x | 0.23.0 |
| {{< anchor "mod-brotli" >}}`brotli` | Proven | 0 | own Go R S F | none | 0.53.0 |
| {{< anchor "mod-bufio" >}}`bufio` | Proven | 0 | own Go T68 R S F | none | 0.38.0 |
| {{< anchor "mod-cbor" >}}`cbor` | Solid | [8](#gaps-cbor) | own Go T289 R S F | 1.001-2.934x | 0.37.0 |
| {{< anchor "mod-charset" >}}`charset` | Proven | 0 | own Go T14 R S F | none | 0.38.0 |
| {{< anchor "mod-cli" >}}`cli` | Proven | 0 | own Go T5 R S F | none | 0.11.0 |
| {{< anchor "mod-compress" >}}`compress` | Proven | 0 | own Go T61 R S F V | 0.91-0.96x | 0.24.0 |
| {{< anchor "mod-cookiejar" >}}`cookiejar` | Proven | 0 | own Go R S F | none | 0.38.0 |
| {{< anchor "mod-crc32" >}}`crc32` | Proven | 0 | own Go T31 R S F | 0.37-0.96x | 0.35.0 |
| {{< anchor "mod-crc64" >}}`crc64` | Proven | 0 | own Go T32 R S F | none | 0.38.0 |
| {{< anchor "mod-cron" >}}`cron` | Proven | 0 | own Go T96 R S F | none | 0.38.0 |
| {{< anchor "mod-crypto" >}}`crypto` | Proven | 0 | own Go T249 R S F V | 1.12-1.2x | 0.7.0 |
| {{< anchor "mod-csv" >}}`csv` | Proven | 0 | own Go T65 R S F V | 0.92-1.01x | 0.11.0 |
| {{< anchor "mod-debug" >}}`debug` | Proven | 0 | own R S F | none | 0.25.0 |
| {{< anchor "mod-deque" >}}`deque` | Proven | 0 | own Go R S F | 0.13-0.17x | 0.36.0 |
| {{< anchor "mod-dns" >}}`dns` | Proven | 0 | own R S F | 0.928x | 0.35.0 |
| {{< anchor "mod-embed" >}}`embed` | Proven | 0 | own R S F | none | 0.24.0 |
| {{< anchor "mod-float16" >}}`float16` | Solid | [11](#gaps-float16) | own Go T456 R S F V | 0.927x | 0.56.0 |
| {{< anchor "mod-fnv" >}}`fnv` | Proven | 0 | own Go T24 R S F V | 0.942x | 0.35.0 |
| {{< anchor "mod-gguf" >}}`gguf` | Solid | 0 | own Go R S F V | none | 0.56.0 |
| {{< anchor "mod-gif" >}}`gif` | Proven | 0 | own Go T3 R S F | 0.909x | 0.46.0 |
| {{< anchor "mod-grapheme" >}}`grapheme` | Solid | 0 | own R S F | none | 0.61.0 |
| {{< anchor "mod-grpc" >}}`grpc` | Proven | 0 | own Go R S F | 0.975x | 0.43.0 |
| {{< anchor "mod-grpchealth" >}}`grpchealth` | Proven | 0 | own R S F | none | 0.54.0 |
| {{< anchor "mod-grpcreflect" >}}`grpcreflect` | Solid | 0 | own R S F | none | 0.54.0 |
| {{< anchor "mod-heap" >}}`heap` | Proven | 0 | own Go R S F | none | 0.38.0 |
| {{< anchor "mod-hpke" >}}`hpke` | Proven | 0 | own Go R S F | none | 0.52.0 |
| {{< anchor "mod-html" >}}`html` | Proven | 0 | own T11 R S F V | 0.957x | 0.35.0 |
| {{< anchor "mod-htmlent" >}}`htmlent` | Proven | 0 | own R S F | see notes | 0.44.0 |
| {{< anchor "mod-htmlparse" >}}`htmlparse` | Proven | 0 | own Go T251 R S F | none | 0.45.0 |
| {{< anchor "mod-htmltok" >}}`htmltok` | Proven | 0 | own Go T248 R S F | 0.593x | 0.44.0 |
| {{< anchor "mod-http" >}}`http` | Solid | [2](#gaps-http) | own Go D R* S F* V* | see notes | 0.7.0 |
| {{< anchor "mod-httpproxy" >}}`httpproxy` | Proven | 0 | own Go R S F | none | 0.51.0 |
| {{< anchor "mod-idna" >}}`idna` | Proven | 0 | own Go T608 R S F V | 0.828x | 0.38.0 |
| {{< anchor "mod-image" >}}`image` | Proven | 0 | own Go R S F | none | 0.46.0 |
| {{< anchor "mod-jpeg" >}}`jpeg` | Proven | 0 | own Go T26 R S F V | none | 0.37.0 |
| {{< anchor "mod-json" >}}`json` | Proven | 0 | own Go T123 R S F V | 0.33-0.49x instr. | 0.7.0 |
| {{< anchor "mod-jsonrpc" >}}`jsonrpc` | Proven | 0 | own Go R S F | none | 0.49.1 |
| {{< anchor "mod-jwt" >}}`jwt` | Proven | 0 | own Go T18 R S F | none | 0.38.0 |
| {{< anchor "mod-log" >}}`log` | Proven | 0 | own R S F | 0.97x | 0.7.0 |
| {{< anchor "mod-mail" >}}`mail` | Proven | 0 | own Go T131 R S F | 0.45-1.15x | 0.23.0 |
| {{< anchor "mod-metrics" >}}`metrics` | Solid | [10](#gaps-metrics) | own Go R S F | 0.805x | 0.25.0 |
| {{< anchor "mod-migrate" >}}`migrate` | Proven | 0 | own Go R S F | none | 0.52.0 |
| {{< anchor "mod-mime" >}}`mime` | Proven | 0 | own Go T54 R S F | 0.925x | 0.23.0 |
| {{< anchor "mod-mmap" >}}`mmap` | Solid | 0 | own Go R S F | none | 0.60.0 |
| {{< anchor "mod-multipart" >}}`multipart` | Proven | 0 | own Go T17 R S F | 1.15x instr. | 0.23.0 |
| {{< anchor "mod-ndarray" >}}`ndarray` | Solid | 0 | own Go R S F | 0.977x | 0.60.0 |
| {{< anchor "mod-netip" >}}`netip` | Proven | 0 | own Go T135 R S F | 0.992x | 0.23.0 |
| {{< anchor "mod-norm" >}}`norm` | Proven | 0 | own Go R* S F* V* | none | 0.38.0 |
| {{< anchor "mod-otlp" >}}`otlp` | Proven | 0 | own Go R S F | none | 0.44.0 |
| {{< anchor "mod-otp" >}}`otp` | Proven | 0 | own Go T56 R S F | 0.928-1.272x | 0.38.0 |
| {{< anchor "mod-path" >}}`path` | Proven | 0 | own Go T170 R S F | 1.08-1.4x | 0.7.0 |
| {{< anchor "mod-png" >}}`png` | Proven | 0 | own Go T44 R S F V | 0.94-1.04x | 0.37.0 |
| {{< anchor "mod-proctree" >}}`proctree` | Solid | 0 | own Go R S F | 0.618x | 0.58.0 |
| {{< anchor "mod-protobuf" >}}`protobuf` | Proven | 0 | own Go T13 R S F | 0.49x | 0.42.0 |
| {{< anchor "mod-protodesc" >}}`protodesc` | Proven | 0 | own Go R* S F* | none | 0.44.0 |
| {{< anchor "mod-protojson" >}}`protojson` | Proven | 0 | own Go R S F | none | 0.44.0 |
| {{< anchor "mod-protoparse" >}}`protoparse` | Proven | 0 | own Go R* S F* | none | 0.42.0 |
| {{< anchor "mod-prototext" >}}`prototext` | Proven | 0 | own Go R S F | none | 0.53.0 |
| {{< anchor "mod-protowire" >}}`protowire` | Proven | 0 | own Go R S F | see notes | 0.49.0 |
| {{< anchor "mod-protowkt" >}}`protowkt` | Proven | 0 | own Go R S F | none | 0.44.0 |
| {{< anchor "mod-pty" >}}`pty` | Solid | 0 | own R S F | none | 0.56.0 |
| {{< anchor "mod-publicsuffix" >}}`publicsuffix` | Proven | 0 | own Go T139 R S F | 0.77x | 0.51.0 |
| {{< anchor "mod-quant" >}}`quant` | Solid | 0 | own Go R S F | none | 0.60.0 |
| {{< anchor "mod-random" >}}`random` | Proven | 0 | own Go T372 R S F | 0.787x | 0.49.1 |
| {{< anchor "mod-rate" >}}`rate` | Proven | 0 | own Go T12 R S F | 0.909x | 0.35.0 |
| {{< anchor "mod-regexp" >}}`regexp` | Proven | 0 | own Go T203 R S F | 0.933x | 0.11.0 |
| {{< anchor "mod-region" >}}`region` | Solid | 0 | own Go R S F V | none | 0.56.0 |
| {{< anchor "mod-safetensors" >}}`safetensors` | Solid | 0 | own Go R S F V | none | 0.56.0 |
| {{< anchor "mod-simd" >}}`simd` | Solid | 0 | own Go R S F | 0.969x | 0.60.0 |
| {{< anchor "mod-smtp" >}}`smtp` | Proven | 0 | own Go R S F | none | 0.24.0 |
| {{< anchor "mod-sql" >}}`sql` | Solid | [20](#gaps-sql) | own Go R S F* | none | 0.7.0 |
| {{< anchor "mod-sqlite" >}}`sqlite` | Solid | [1](#gaps-sqlite) | own Go R S F | none | 0.42.0 |
| {{< anchor "mod-sse" >}}`sse` | Proven | 0 | own Go R S F | none | 0.49.1 |
| {{< anchor "mod-tabwriter" >}}`tabwriter` | Proven | 0 | own Go T45 R S F | 0.873x | 0.35.0 |
| {{< anchor "mod-task" >}}`task` | Proven | 0 | own R S F | none | 0.7.0 |
| {{< anchor "mod-template" >}}`template` | Proven | 0 | own Go T600 R S F | 0.892-1.209x | 0.24.0 |
| {{< anchor "mod-term" >}}`term` | Proven | 0 | own Go R S F | none | 0.11.0 |
| {{< anchor "mod-testing" >}}`testing` | Proven | 0 | own R S F* | none | 0.7.0 |
| {{< anchor "mod-textproto" >}}`textproto` | Proven | 0 | own Go T18 R S F | 0.738x | 0.49.0 |
| {{< anchor "mod-time" >}}`time` | Proven | 0 | own Go T19 R S F V | 1.9-3.7x | 0.7.0 |
| {{< anchor "mod-timego" >}}`timego` | Proven | 0 | own Go T192 R S F | 0.893x | 0.43.0 |
| {{< anchor "mod-tls" >}}`tls` | Proven | 0 | own D R* S F* V* | see notes | 0.23.0 |
| {{< anchor "mod-toml" >}}`toml` | Proven | 0 | own Go T316 R S F | 0.483-1.135x | 0.11.0 |
| {{< anchor "mod-trace" >}}`trace` | Proven | 0 | own R S F | none | 0.25.0 |
| {{< anchor "mod-udp" >}}`udp` | Proven | 0 | own R S F | none | 0.35.0 |
| {{< anchor "mod-ui" >}}`ui` | Proven | 0 | own Go R S F | none | 0.52.0 |
| {{< anchor "mod-uniclass" >}}`uniclass` | Proven | 0 | own T74 R S F | see notes | 0.49.0 |
| {{< anchor "mod-url" >}}`url` | Proven | 0 | own Go T307 R S F V | none | 0.23.0 |
| {{< anchor "mod-uuid" >}}`uuid` | Proven | 0 | own Go T105 R S F V | none | 0.23.0 |
| {{< anchor "mod-websocket" >}}`websocket` | Proven | 0 | own R S F* | 0.4-1.12x | 0.24.0 |
| {{< anchor "mod-width" >}}`width` | Solid | 0 | own R S F | none | 0.61.0 |
| {{< anchor "mod-x509" >}}`x509` | Solid | [1](#gaps-x509) | own Go R S F* V* | 0.98x | 0.35.0 |
| {{< anchor "mod-xml" >}}`xml` | Solid | [1](#gaps-xml) | own Go T150 R S F | 0.749x | 0.24.0 |
| {{< anchor "mod-xmlcodec" >}}`xmlcodec` | Proven | 0 | own Go R S F | 0.57-1.13x | 0.24.0 |
| {{< anchor "mod-yaml" >}}`yaml` | Proven | 0 | own Go T532 R S F | none | 0.40.0 |
{.stdcov}

### Open gaps

The Go symbols each module does not have yet, from the field audit ([scripts/stdaudit/map.txt](https://github.com/xo-lang/xo/blob/main/scripts/stdaudit/map.txt), which says what each one is).

- {{< anchor "gaps-prelude" >}}[`prelude`](#mod-prelude): `exec.Cmd.Stderr`, `exec.Cmd.Stdout`, `maphash.Bytes`, `maphash.Comparable`, `maphash.Hash`, `maphash.Hash.BlockSize`, `maphash.Hash.Clone`, `maphash.Hash.Reset`, `maphash.Hash.Seed`, `maphash.Hash.SetSeed`, `maphash.Hash.Size`, `maphash.Hash.Sum`, `maphash.Hash.Sum64`, `maphash.Hash.Write`, `maphash.Hash.WriteByte`, `maphash.Hash.WriteString`, `maphash.MakeSeed`, `maphash.Seed`, `maphash.String`, `maphash.WriteComparable`, `net.DNSError.IsNotFound`, `net.Dialer.KeepAlive`, `net.Dialer.KeepAliveConfig`, `net.Dialer.LocalAddr`, `net.KeepAliveConfig.Count`, `net.KeepAliveConfig.Enable`, `net.KeepAliveConfig.Idle`, `net.KeepAliveConfig.Interval`, `net.ListenConfig.KeepAlive`, `net.ListenConfig.KeepAliveConfig`, `syscall.SysProcAttr.Setsid`
- {{< anchor "gaps-archive" >}}[`std/archive`](#mod-archive): `tar.Header.Gid`, `tar.Header.Gname`, `tar.Header.Linkname`, `tar.Header.PAXRecords`, `tar.Header.Typeflag`, `tar.Header.Uid`, `tar.Header.Uname`, `zip.FileHeader.Comment`, `zip.FileHeader.Extra`
- {{< anchor "gaps-cbor" >}}[`std/cbor`](#mod-cbor): `cbor.DiagOptions.ByteStringEmbeddedCBOR`, `cbor.DiagOptions.ByteStringHexWhitespace`, `cbor.DiagOptions.ByteStringText`, `cbor.DiagOptions.CBORSequence`, `cbor.DiagOptions.FloatPrecisionIndicator`, `cbor.DupMapKeyError.Index`, `cbor.DupMapKeyError.Key`, `cbor.UnmarshalTypeError.StructFieldName`
- {{< anchor "gaps-float16" >}}[`std/float16`](#mod-float16): `float16.ErrInvalidNaNValue`, `float16.Float16.IsNormal`, `float16.Float16.IsQuietNaN`, `float16.FromNaN32ps`, `float16.Precision`, `float16.PrecisionExact`, `float16.PrecisionFromfloat32`, `float16.PrecisionInexact`, `float16.PrecisionOverflow`, `float16.PrecisionUnderflow`, `float16.PrecisionUnknown`
- {{< anchor "gaps-http" >}}[`std/http`](#mod-http): `http.Transport.MaxConnsPerHost`, `httptrace.DNSDoneInfo.Coalesced`
- {{< anchor "gaps-metrics" >}}[`std/metrics`](#mod-metrics): `prometheus.HistogramOpts.NativeHistogramBucketFactor`, `prometheus.HistogramOpts.NativeHistogramExemplarTTL`, `prometheus.HistogramOpts.NativeHistogramMaxBucketNumber`, `prometheus.HistogramOpts.NativeHistogramMaxExemplars`, `prometheus.HistogramOpts.NativeHistogramMaxZeroThreshold`, `prometheus.HistogramOpts.NativeHistogramMinResetDuration`, `prometheus.HistogramOpts.NativeHistogramZeroThreshold`, `promhttp.HandlerOpts.EnableOpenMetricsTextCreatedSamples`, `promhttp.HandlerOpts.MaxRequestsInFlight`, `promhttp.HandlerOpts.ProcessStartTime`
- {{< anchor "gaps-sql" >}}[`std/sql`](#mod-sql): `pgconn.Config.MaxProtocolMessageBodyLen`, `pgconn.Config.MaxProtocolVersion`, `pgconn.Config.MinProtocolVersion`, `pgconn.Config.OAuthTokenProvider`, `pgconn.Config.SSLCertMode`, `pgconn.PgError.ColumnName`, `pgconn.PgError.DataTypeName`, `pgconn.PgError.Hint`, `pgconn.PgError.InternalPosition`, `pgconn.PgError.InternalQuery`, `pgconn.PgError.Position`, `pgconn.PgError.SchemaName`, `pgconn.PgError.Severity`, `pgconn.PgError.SeverityUnlocalized`, `pgconn.PgError.TableName`, `pgconn.PgError.Where`, `pgconn.StatementDescription.Fields`, `pgconn.StatementDescription.ParamOIDs`, `pgtype.Array.Dims`, `pgtype.ArrayDimension.LowerBound`
- {{< anchor "gaps-sqlite" >}}[`std/sqlite`](#mod-sqlite): `go-sqlite3.Error.SystemErrno`
- {{< anchor "gaps-x509" >}}[`std/x509`](#mod-x509): `x509.VerifyOptions.MaxConstraintComparisions`
- {{< anchor "gaps-xml" >}}[`std/xml`](#mod-xml): `xml.Decoder.DefaultSpace`

### Notes

Only the modules that differ from the table's pattern: partial packages, symbols not planned by category (decision 0655 rule 8), a feature audit of a module no Go package maps to.

- {{< anchor "note-float16" >}}[`std/float16`](#mod-float16): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-gguf" >}}[`std/gguf`](#mod-gguf): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-grapheme" >}}[`std/grapheme`](#mod-grapheme): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-grpc" >}}[`std/grpc`](#mod-grpc): 10 Go symbols not planned by category (rule 8).
- {{< anchor "note-grpchealth" >}}[`std/grpchealth`](#mod-grpchealth): Feature audit: all 10 features tested, none open (decision 0691).
- {{< anchor "note-grpcreflect" >}}[`std/grpcreflect`](#mod-grpcreflect): Feature audit: 11 of 12 features tested, 1 done without a test (requests and responses read as protobuf-go reads them (merged repeated fields, UTF-8 checked) (no file internal/stdtest/grpcreflectfuzz_test.go)).
- {{< anchor "note-htmlent" >}}[`std/htmlent`](#mod-htmlent): Time against Go: the lowest of its users' marks (html, htmltok).
- {{< anchor "note-http" >}}[`std/http`](#mod-http): Time against Go: HTTP/2 14 us a request against Go's 32; /alloc 0.97 of v0.35.0 (2026-11-02).
- {{< anchor "note-migrate" >}}[`std/migrate`](#mod-migrate): 8 Go symbols not planned by category (rule 8).
- {{< anchor "note-mmap" >}}[`std/mmap`](#mod-mmap): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-ndarray" >}}[`std/ndarray`](#mod-ndarray): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-proctree" >}}[`std/proctree`](#mod-proctree): Feature audit: 5 of 11 features tested, 6 done without a test (kill: the child and the background grandchild it started both end (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), kill after the root's wait is no error (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), pids: the root and its grandchild (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), list: this program, sorted by pid; descendants: the child and grandchild, not the pid itself (no file std/proctree_test.xo, internal/llvm/testdata/golden/proctree), 2 more).
- {{< anchor "note-protoparse" >}}[`std/protoparse`](#mod-protoparse): 2 Go symbols not planned by category (rule 8).
- {{< anchor "note-protowire" >}}[`std/protowire`](#mod-protowire): Time against Go: the lowest of its users' marks (protodesc, protojson, protowkt).
- {{< anchor "note-pty" >}}[`std/pty`](#mod-pty): Feature audit: 18 of 21 features tested, 3 done without a test (close from another task ends a waiting read (creack TestReadClose) (no file std/rt/pty_late_test.go), output written before the first read survives the child's exit (FreeBSD revoke) (no file std/rt/pty_late_test.go), Windows: a ConPTY on both backends (empty slave path, size as set, set_raw a no-op) (no file std/rt/pty_windows_test.go)).
- {{< anchor "note-quant" >}}[`std/quant`](#mod-quant): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-region" >}}[`std/region`](#mod-region): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-safetensors" >}}[`std/safetensors`](#mod-safetensors): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-simd" >}}[`std/simd`](#mod-simd): No Go package maps to it; no feature audit yet (decision 0691).
- {{< anchor "note-tls" >}}[`std/tls`](#mod-tls): Time against Go: HTTP/2 14 us a request against Go's 32; handshakes mixed (2026-10-21).
- {{< anchor "note-ui" >}}[`std/ui`](#mod-ui): Feature audit: all 85 features tested, none open (decision 0691).
- {{< anchor "note-uniclass" >}}[`std/uniclass`](#mod-uniclass): Time against Go: the lowest of its users' marks (regexp).
- {{< anchor "note-width" >}}[`std/width`](#mod-width): No Go package maps to it; no feature audit yet (decision 0691).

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
