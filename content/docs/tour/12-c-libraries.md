---
title: "Calling C"
description: "use c to call a C library, with bindings generated from its header."
weight: 12
aliases: ["/docs/tour/12-go-packages/"]
---

A C library is one line away: name its header and what to link.

{{% example "cinterop" %}}

- `use c "greet.h" link "greet.c"` binds the header and builds the C file
  with the program. `link` also takes an archive (`libgreet.a`) or a
  system library by name (`link "z"` links `-lz`).
- `xo check`, `build`, `run`, and `test` generate the bindings themselves
  (into `.xo/cbind/`); `xo bind --c greet.h` does it explicitly.
- Names follow Xo's style: `zlibVersion` is `zlib_version`.
- Values are copied at the boundary: `int64_t` is `Int`, `double` is
  `Float`, a `const char *` with its length is one `Str`, and a
  `const char *` result is a `Str`. Functions the binding cannot express
  (output pointers, callbacks, variadics) are listed with the reason at
  the top of the binding.
- Every C call performs the `ffi` effect. `uses none` is your claim that
  this library touches no files, network or clock; in a dependency, the
  consuming module's `vouch` line decides.

Xo 0.56 removed `use go`; section 4.4 of the
[specification](../../spec/core/#44-go-packages-removed-in-056) lists what
to do instead, and section 4.5 covers `use c` in
[full](../../spec/core/#45-c-headers-p2-native-builds).

That is the tour. The [specification](../../spec/core/) covers everything in
full, and the [diagnostics reference](../../diagnostics/) explains every
error code.
