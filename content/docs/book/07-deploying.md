---
title: "Deploying"
description: "One xo build makes static binaries for every target from any host, with the version stamped in, the files it serves embedded, and the build settings recorded inside it."
weight: 7
---

Deploying an Xo program is copying one file. `xo build` makes a static
binary with no runtime to install and no C toolchain to set up, for any
supported target from any host, and the binary records how it was built.

## A service to ship

{{% example "book/deploy-app" %}}

Two constants do the deployment work:

- `const PAGE: Str = embed("static/index.html")` puts the file's text
  into the binary at build time. `Bytes` takes a file's bytes, and an
  `embed.Dir` takes a whole directory. A change to an embedded file
  rebuilds what reads it.
- `const VERSION: Str = "dev"` is what a plain build and `xo run`
  print. `xo build --stamp VERSION=v1.4.0` sets it for one build; a
  stamp that names no such constant is `XO1501`.

Configuration that differs per host, such as the listen address, comes
from the environment through `os.env`, so the same binary runs
everywhere.

## Cross compiling

```sh
xo build --release --stamp VERSION=v1.4.0 --targets=linux/amd64,linux/arm64,darwin/arm64,windows/amd64 -o dist .
```

On a Mac this took 9.5 seconds and wrote:

```text
darwin/arm64: dist/deploy-app-darwin-arm64
linux/amd64: dist/deploy-app-linux-amd64
linux/arm64: dist/deploy-app-linux-arm64
windows/amd64: dist/deploy-app-windows-amd64.exe
```

```text
deploy-app-darwin-arm64:      Mach-O 64-bit executable arm64
deploy-app-linux-amd64:       ELF 64-bit LSB executable, x86-64, version 1 (SYSV), statically linked, not stripped
deploy-app-linux-arm64:       ELF 64-bit LSB executable, ARM aarch64, version 1 (SYSV), statically linked, not stripped
deploy-app-windows-amd64.exe: MS-DOS executable PE32+ executable (console) x86-64, for MS Windows
```

- `--targets=all` builds every target: linux, darwin and windows on
  amd64 and arm64, and `wasi/wasm32`. Each target uses Xo's own native
  backend and linker, so nothing else needs to be installed.
- Several targets write `NAME-OS-ARCH` files into the `-o` directory,
  with `.exe` for windows and `.wasm` for wasi.
- Some targets are not part of `all` and are named on their own:
  `freebsd/amd64` and `freebsd/arm64` (static FreeBSD 14 executables),
  `linux/riscv64` (with `--backend=llvm`), and `wasip2/wasm` for a
  WASI 0.2 component.
- The linux binaries are statically linked: copy one to a server, or
  into a container image, and run it.

## Release builds

`--release` is a preset of build settings. A release build and a debug
build compute the same thing; the preset changes only what the binary
carries:

| flag | debug | release |
|---|---|---|
| `--debug-contracts` | on | off: clauses marked `(debug)` are compiled out |
| `--dbg` | on | off: `dbg(x)` is `x` |
| `--error-args` | on | on |
| `--debug-info` | on | off |
| `--profile-support` | on | off |
| `--trace-support` | on | off |

Any setting can be given either way: `--release --debug-info=split`
writes the debug information beside the program (`PROG.dSYM` on darwin,
`PROG.debug` on linux) so crash reports can be symbolized without
shipping it. Every other contract, invariant and fault check stays in a
release build.

The darwin/arm64 build above is 3,382,148 bytes; a debug build of the
same program is 9,981,368.

A release build fails while an `xo.work` workspace overrides a required
module (`XO1308`, [chapter 6](/docs/book/06-modules/)), so what ships
is built from tagged versions. In a pipeline, `xo build --ci` also fails
on unformatted files; it does not imply `--release`, so a pipeline that
ships the binary passes both.

## What is in the binary

`xo version -m` reads the build information back out of a binary:

```text
dist/deploy-app-darwin-arm64: xo 0.58.0
	backend	arm64
	target	darwin/arm64
	id	a8dc4ace26644d4c3d3a3354
	build	mode=release
	build	debug-contracts=off
	build	dbg=off
	build	error-args=on
	build	debug-info=off
	build	profile-support=off
	build	trace-support=off
	build	tzdata=embedded
	stamp	VERSION=v1.4.0
	source	<std>	3ddb400d8e61737814f43af972796b241956a3d9ecb0820a93a77820fadc39b0
	source	main.xo	9f22e47d111b494241d89995322e5f1ee07759d2f56a89307699eaf135bb0110
```

It names the compiler, the target, every build setting, the stamps, and
a hash of each source, so you can tell which code a running binary was
built from. `tzdata=embedded` means the time zone data it uses is inside
it; `--tzdata=system` reads the host's instead. A crash report's
`build:` line names the same settings.

Run on the Mac, the stamped binary prints:

```text
version v1.4.0, would listen on 0.0.0.0:8080
GET /version -> 200 v1.4.0
GET / -> 200, 66 bytes
```

## What to take away

- `xo build --targets=...` builds every platform from one machine, with
  no other toolchain.
- Embed the files a service serves and stamp its version in, so the
  binary is the whole deployment.
- Ship `--release` builds; keep the debug information beside them with
  `--debug-info=split` when you want symbolized crash reports.
- `xo version -m` tells you exactly how any binary was built.

Back to the [book overview](/docs/book/).
