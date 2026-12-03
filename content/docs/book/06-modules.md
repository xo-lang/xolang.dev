---
title: "Modules"
description: "xo.mod names a module, its edition and its dependencies; deny rules fix which packages may import which, effect ceilings cap what a dependency may do, and xo.lock pins both the code and its effects."
weight: 6
---

A module is a tree of packages with an `xo.mod` at its root. The file
names the module, the edition it is written in, and the modules it
requires. Two things in it have no counterpart in Go's `go.mod`: rules
for which of your own packages may import which, and a ceiling on the
effects each dependency may perform. Both are checked on every build, so
the architecture you wrote down cannot drift.

## xo.mod and packages

{{% file "book/mod-layers" "xo.mod" %}}

- `module` is the module's path. For a module others fetch, it is the
  git location: `github.com/acme/billing` is fetched from
  `https://github.com/acme/billing.git`.
- `edition preview` is the only edition before 1.0. A file without the
  line is on the current edition.
- Each directory is a package, imported by the module path and the
  directory: `use example.com/notes/domain`. The root directory is the
  module's own path, and its `main` is the program.
- Only `pub` declarations are visible to other packages.

{{% file "book/mod-layers" "domain/note.xo" %}}

{{% file "book/mod-layers" "store/store.xo" %}}

{{% example "book/mod-layers" %}}

`xo test ./...` runs the tests of every package; `xo test .` runs only
the package in the current directory.

## Deny rules

A `deny` line says which packages may not import which. The two rules
above say that `domain`, the core of the program, imports std alone and
nothing of its own module, and that no package of the module may import
`std/http`. A pattern is a package path, or a path ending in `/...` for
every package under it.

{{% file "mistakes/nonet" "xo.mod" %}}

{{% mistake "nonet" %}}

- A broken rule is error `XO1312` on the import, naming the rule and its
  line in xo.mod. It is not a lint: the program does not build.
- A rule that names a package that does not exist is `XO1301`, so a
  rename cannot leave a rule that guards nothing.
- `xo query imports PKG` lists what a package imports when you need to
  find the path that broke a rule.

## Dependencies and effect ceilings

`require PATH VERSION` requires another module at a tag `vX.Y.Z`.
Versions are picked by minimal version selection, as in Go: each
module gets the highest version any requirement asks for, never a newer
one, so a build does not change until you change a version.

A requirement can carry a ceiling: `uses none`, or a list of effects
such as `uses fs.read, clock`. Every call into that module may perform
only effects within it. A workspace (`xo.work`) puts modules you are
editing side by side and overrides their `require` lines with the local
directories; its `use` lines take a ceiling too.

{{% file "book/mod-workspace" "xo.work" %}}

{{% file "book/mod-workspace" "xo.mod" %}}

{{% file "book/mod-workspace" "money/money.xo" %}}

{{% example "book/mod-workspace" %}}

`money` is pure, so the ceiling holds. Suppose a later version adds a
logging variant that writes to the terminal, and `main` calls it:

```xo
// in money
pub fn split_logged(out: Stdio, total: Int, n: Int) -> List[Int] uses stdio requires n > 0 {
  out.println("splitting ${total} ${n} ways")
  split(total, n)
}
```

The call does not build:

```text
main.xo:15:3: error XO1309: `split_logged` of example.com/money performs `stdio`, above the effect ceiling `uses none` of that dependency in xo.mod
  note: xo.mod:5:1: the ceiling is declared here
  note: review why example.com/money needs `stdio`; then raise the ceiling, or require a version within it (decision 0086)
```

- The ceiling is checked where you call the dependency, so an upgrade
  that adds an effect to a function you use fails at that call, and one
  that adds an effect elsewhere costs nothing.
- A require without `uses` has no ceiling.
- `xo get` prints, for every requirement whose version changes, the
  exports added, removed or changed and the effects added or removed.

## xo.lock

The toolchain writes `xo.lock`; you never edit it. It holds two things
for every selected module version:

- A hash of its source tree and of its xo.mod, like `go.sum`. Every
  command that loads the program checks them; a moved tag or an edited
  module cache is `XO1304` and nothing builds.
- The effects its exported API can reach, as a line such as
  `github.com/acme/billing effects net.dial,stdio`. A new version that
  needs more is `XO1317`. `xo get` and `xo mod tidy` refuse it and write
  nothing; `xo mod accept-effects` (or `xo get --accept-effects`)
  records the wider set after you have looked at it. `xo check` and
  `xo build` never widen it.

The commands that change requirements:

- `xo get PATH[@version|@latest|@none]` sets one requirement and
  rewrites xo.mod and xo.lock; `xo get -u` upgrades them all.
- `xo mod tidy` requires every module your code imports and removes the
  ones nothing imports.
- `xo vendor` copies every selected version into `vendor/`; when
  `vendor/modules.txt` exists, builds use only that, with no cache and
  no network.
- `xo mod graph` prints the requirement graph.

A workspace never writes xo.lock, and `xo build --release` fails while a
workspace overrides a required module, so a release always builds from
tagged versions.

## Publishing

A version is a git tag. `xo publish` compares the module's exports and
their effects with the previous tag and says which version the changes
need: a removed export, a changed signature, or an effect added to a
function needs a major version (before v1.0.0, a minor one), and in a
smaller release each is `XO1310`. It prints the `git tag` and
`git push` commands and runs neither; `xo publish --check` only
reports. Major versions 2 and up live at a path ending in `/v2`.

## What to take away

- Write the architecture into xo.mod with `deny` lines; the build keeps
  it.
- Give each dependency the smallest effect ceiling it needs. `uses none`
  for pure code means an upgrade cannot start reading files or opening
  sockets without a build failure.
- xo.lock pins both the code and the effects of every dependency; widen
  the effects on purpose with `xo mod accept-effects`.
- Use a workspace to edit modules together; release from tags.

Back to the [book overview](/docs/book/).
