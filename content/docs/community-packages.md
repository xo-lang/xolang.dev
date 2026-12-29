---
title: "Community packages"
linkTitle: "Community packages"
description: "xo-lang/ports: Xo ports of 30 widely used Go libraries (routing, configuration, serialization, text, CLI flags, data structures, hashing, concurrency), each its own module with its upstream license and ported tests."
weight: 16
toc: true
---

[xo-lang/ports](https://github.com/xo-lang/ports) holds Xo ports of 30 widely
used Go libraries, each an independent module under
`github.com/xo-lang/ports/<package>`. Where Xo's standard library covers what
Go's does, these packages cover the libraries Go programs most often add
on top of it: an HTTP router, CORS, TOML and INI, JSON queries, Markdown,
a SQL builder, command line flags, B-trees and Bloom filters, xxhash and
LZ4, UUIDs and ULIDs, a circuit breaker and retries, decimals.

The ports are experimental, at v0.1: each is an independent port, not
affiliated with or endorsed by the upstream authors. In the repository's
[README](https://github.com/xo-lang/ports#readme), the packages are verified
by their ported unit tests ("893 tests total across 304 .xo
files") and "have not yet been security-audited".

## Use a package

Each package is its own module, tagged `<package>/v0.1.0` (Xo's tags for
a module in a subdirectory). Require only the ones a program needs, in
`xo.mod`:

```text
module example.com/myapp
edition preview

require github.com/xo-lang/ports/chi v0.1.0
```

or with `xo get`:

```sh
xo get github.com/xo-lang/ports/chi@v0.1.0
```

then use it in the source:

```xo
use github.com/xo-lang/ports/chi
use github.com/xo-lang/ports/chi/middleware
```

`doublestar` and `pflag` are also tagged `v0.1.1`, which keeps them
building with the released Xo 0.58.0. Each package's own README (linked
from the list below) names its subpackages and the API it implements.
A dependency is held to what it may do like any other module: see
[Dependencies and capabilities](/docs/dependencies/).

## The packages

As the repository's README groups them, each with the Go library it
ports:

| Area | Packages (upstream) |
|---|---|
| HTTP, routing and middleware | [chi](https://github.com/xo-lang/ports/tree/main/chi) ([go-chi/chi](https://github.com/go-chi/chi)), [httprouter](https://github.com/xo-lang/ports/tree/main/httprouter) ([julienschmidt/httprouter](https://github.com/julienschmidt/httprouter)), [cors](https://github.com/xo-lang/ports/tree/main/cors) ([rs/cors](https://github.com/rs/cors)) |
| Configuration and serialization | [toml](https://github.com/xo-lang/ports/tree/main/toml) ([BurntSushi/toml](https://github.com/BurntSushi/toml)), [ini](https://github.com/xo-lang/ports/tree/main/ini) ([go-ini/ini](https://github.com/go-ini/ini)), [godotenv](https://github.com/xo-lang/ports/tree/main/godotenv) ([joho/godotenv](https://github.com/joho/godotenv)), [gjson](https://github.com/xo-lang/ports/tree/main/gjson) ([tidwall/gjson](https://github.com/tidwall/gjson)), [sjson](https://github.com/xo-lang/ports/tree/main/sjson) ([tidwall/sjson](https://github.com/tidwall/sjson)), [msgpack](https://github.com/xo-lang/ports/tree/main/msgpack) ([vmihailenco/msgpack](https://github.com/vmihailenco/msgpack)) |
| Text, markup, query and matching | [goldmark](https://github.com/xo-lang/ports/tree/main/goldmark) ([yuin/goldmark](https://github.com/yuin/goldmark)), [squirrel](https://github.com/xo-lang/ports/tree/main/squirrel) ([Masterminds/squirrel](https://github.com/Masterminds/squirrel)), [expr](https://github.com/xo-lang/ports/tree/main/expr) ([expr-lang/expr](https://github.com/expr-lang/expr)), [go-diff](https://github.com/xo-lang/ports/tree/main/go-diff) ([sergi/go-diff](https://github.com/sergi/go-diff)), [doublestar](https://github.com/xo-lang/ports/tree/main/doublestar) ([bmatcuk/doublestar](https://github.com/bmatcuk/doublestar)), [fuzzysearch](https://github.com/xo-lang/ports/tree/main/fuzzysearch) ([lithammer/fuzzysearch](https://github.com/lithammer/fuzzysearch)), [go-humanize](https://github.com/xo-lang/ports/tree/main/go-humanize) ([dustin/go-humanize](https://github.com/dustin/go-humanize)) |
| Command line and flags | [pflag](https://github.com/xo-lang/ports/tree/main/pflag) ([spf13/pflag](https://github.com/spf13/pflag)), [ff](https://github.com/xo-lang/ports/tree/main/ff) ([peterbourgon/ff](https://github.com/peterbourgon/ff)) |
| Data structures and utilities | [gods](https://github.com/xo-lang/ports/tree/main/gods) ([emirpasic/gods](https://github.com/emirpasic/gods)), [btree](https://github.com/xo-lang/ports/tree/main/btree) ([tidwall/btree](https://github.com/tidwall/btree)), [bloom](https://github.com/xo-lang/ports/tree/main/bloom) ([bits-and-blooms/bloom](https://github.com/bits-and-blooms/bloom)), [lo](https://github.com/xo-lang/ports/tree/main/lo) ([samber/lo](https://github.com/samber/lo)) |
| Hashing, compression and identifiers | [xxhash](https://github.com/xo-lang/ports/tree/main/xxhash) ([cespare/xxhash](https://github.com/cespare/xxhash)), [lz4](https://github.com/xo-lang/ports/tree/main/lz4) ([pierrec/lz4](https://github.com/pierrec/lz4)), [uuid](https://github.com/xo-lang/ports/tree/main/uuid) ([google/uuid](https://github.com/google/uuid)), [ulid](https://github.com/xo-lang/ports/tree/main/ulid) ([oklog/ulid](https://github.com/oklog/ulid)) |
| Concurrency, resilience and math | [xsync](https://github.com/xo-lang/ports/tree/main/xsync) ([golang/sync](https://github.com/golang/sync)), [gobreaker](https://github.com/xo-lang/ports/tree/main/gobreaker) ([sony/gobreaker](https://github.com/sony/gobreaker)), [backoff](https://github.com/xo-lang/ports/tree/main/backoff) ([cenkalti/backoff](https://github.com/cenkalti/backoff)), [decimal](https://github.com/xo-lang/ports/tree/main/decimal) ([shopspring/decimal](https://github.com/shopspring/decimal)) |

The README's [package tables](https://github.com/xo-lang/ports#packages-30)
give each package's license and the number of its ported tests.

## How the ports are made and licensed

Each package ports one Go library at a recorded upstream commit: its
code is rewritten in Xo and its Go unit tests are ported with it, and the
package passes `xo fmt --check`, `xo check` with every warning on,
`xo vet` and `xo test` (the repository's `scripts/check.sh` runs all four
over every package).

The repository's own scaffolding, documentation and scripts are under the
MIT license. Each package directory keeps its upstream library's license
text unchanged, with any extra license or patent files the upstream
ships, so a package is under its upstream's license (MIT, BSD, Apache 2.0
or a combination).
[THIRD_PARTY_LICENSES.md](https://github.com/xo-lang/ports/blob/main/THIRD_PARTY_LICENSES.md)
lists each package's upstream repository, tag, commit and date, license
and license files, and
[upstream.json](https://github.com/xo-lang/ports/blob/main/upstream.json)
holds the same record in machine readable form.

## Contribute

Problems with a port and proposals go to the
[repository](https://github.com/xo-lang/ports) on GitHub. A new or updated
port follows the layout above: its own directory and module, the
upstream's license files, its rows in THIRD_PARTY_LICENSES.md and
upstream.json, its ported tests, and a clean run of `scripts/check.sh`:

```sh
./scripts/check.sh /path/to/xo
```

For official first-party extended packages maintained by the Xo team outside
`std/` (typed OS bindings, gRPC, Protobuf, OTLP, MCP, OAuth2, WebRTC,
WebAuthn, AI/LLM, UI/TUI/VT, YAML, AMQP), see
[Extended packages (xo-lang/x)](/docs/extended-packages/). For a library
that belongs in the standard library instead, see
[Standard library coverage](/docs/std-coverage/).
