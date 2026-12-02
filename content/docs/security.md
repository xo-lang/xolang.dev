---
title: "Security"
linkTitle: "Security"
description: "How to report a vulnerability in Xo, how fixes are released, and how to check a program against the vulnerability database with xo vuln."
weight: 17
toc: true
draft: false
aliases: ["/security/"]
---

<!-- Xo Lang 2, 2026-11-15, decision 0647: vuln.xolang.org is live (2026-11-15); `xo vuln` ships since 0.52.0. Facts checked against xo main 2026-12-01 (cmdhelp vuln_text, compiler/cli/modules/vuln.xo). draft: true until the owner's go. -->

## Report a vulnerability

Report a vulnerability in the Xo compiler, the `xo` toolchain, or the
standard library privately, through GitHub's private vulnerability
reporting: the **Security** tab of
[xo-lang/xo](https://github.com/xo-lang/xo/security), then **Report a
vulnerability**. Please do not open a public issue.

Include what is affected, how to reproduce it, and its impact as you
understand it. You will get an answer in the report's thread: an
acknowledgement within 3 days, and a fix or a plan within 30 days,
sooner for a critical issue.

## How fixes are released

Security fixes go to the current release only, shipped as a point
release (0.56.1 for 0.56.0); older releases get no backports, so the
fix for an older version is to upgrade. Every fix is a `Security` line in the
[CHANGELOG](https://github.com/xo-lang/xo/blob/main/CHANGELOG.md),
naming the std module or tool and the versions it affects, and gets an
entry in the vulnerability database below.

## The vulnerability database

[vuln.xolang.org](https://vuln.xolang.org) holds one entry per fixed
issue, in the [OSV](https://ossf.github.io/osv-schema/) 1.6 format and
the same layout as Go's vuln.go.dev:

| Path | What it holds |
|---|---|
| `/index/db.json` | when the database last changed |
| `/index/modules.json` | each module (`std`, `toolchain`, or a module path) and the ids of its entries |
| `/index/vulns.json` | each entry's id, modified time and aliases |
| `/ID/XO-YYYY-NNNN.json` | one entry |
| `/vulndb.zip` | every file above, for offline use |

An entry for `std` is versioned by the Xo release (std ships with the
toolchain) and names the std modules it affects, so a program that does
not import them is not affected. An entry can also be limited to some
backends (native, LLVM, wasm) or platforms. The reports the database
is built from are in [xo-lang/vulndb](https://github.com/xo-lang/vulndb);
aliases name the CVE or Go advisory a fix follows.

## Check a program: `xo vuln`

```
xo vuln .
xo vuln --json ./...
```

`xo vuln` checks the program in a directory (or `DIR/...`) against the
database: the toolchain's version and the std modules the program
imports (diagnostic `XO1321`), and the module versions it requires
(`XO1322`). Each finding names the entry, the affected versions and the
version that fixes it. It exits 0 when nothing is found and 3 when
something is, so a CI step can fail on it, and 1 when the database
cannot be read (`XO1323`), so an outage never reads as "safe".

The database is `--db`, else `$XO_VULNDB`, else
`https://vuln.xolang.org`. For an offline check, unpack `vulndb.zip`
and pass `--db=file:///path/to/dir`.

`xo vuln` matches imports today; matching only the affected functions a
program can reach is planned.
