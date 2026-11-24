---
title: "std/path"
linkTitle: "path"
description: "Pure helpers for `/` separated paths, the form every Fs capability uses on every OS."
toc: true
module: "std/path"
source: "https://github.com/xo-lang/xo/blob/main/std/path.xo"
generated: "scripts/sync-content.py from `xo doc std/path`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`PathErr`](#PathErr)
  - method [`PathErr.display`](#PathErr.display)
- fn [`join`](#join)
- fn [`split`](#split)
- fn [`dir`](#dir)
- fn [`base`](#base)
- fn [`ext`](#ext)
- fn [`clean`](#clean)
- fn [`is_abs`](#is_abs)
- fn [`rel`](#rel)
- fn [`is_local`](#is_local)
- fn [`is_match`](#is_match)
- fn [`cut`](#cut)
- fn [`is_clean`](#is_clean)
- fn [`clean_list`](#clean_list)
- fn [`last_slash`](#last_slash)
- fn [`get_esc`](#get_esc)
- fn [`match_chunk`](#match_chunk)
- fn [`scan_chunk`](#scan_chunk)
- fn [`last_sep`](#last_sep)
- fn [`eval_symlinks`](#eval_symlinks)

## Types

### PathErr {#PathErr}

```xo
pub struct PathErr {
  pub pattern: Str
}
```

A path pattern `is_match` cannot parse (Go's path.ErrBadPattern).

[Source: `std/path.xo:311`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L311)

#### PathErr.display {#PathErr.display}

```xo
pub fn (e: PathErr) display() -> Str
```

[Source: `std/path.xo:315`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L315)

## Functions

### join {#join}

```xo
pub fn join(a: Str, b: Str) -> Str
```

[Source: `std/path.xo:12`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L12)

### split {#split}

```xo
pub fn split(p: Str) -> (Str, Str)
```

[Source: `std/path.xo:25`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L25)

### dir {#dir}

```xo
pub fn dir(p: Str) -> Str
```

[Source: `std/path.xo:30`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L30)

### base {#base}

```xo
pub fn base(p: Str) -> Str
```

[Source: `std/path.xo:38`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L38)

### ext {#ext}

```xo
pub fn ext(p: Str) -> Str
```

[Source: `std/path.xo:69`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L69)

### clean {#clean}

```xo
pub fn clean(p: Str) -> Str
```

[Source: `std/path.xo:86`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L86)

### is_abs {#is_abs}

```xo
pub fn is_abs(p: Str) -> Bool
```

[Source: `std/path.xo:219`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L219)

### rel {#rel}

```xo
pub fn rel(base: Str, target: Str) -> Str?
```

The path of target relative to base (Go's filepath.Rel, lexical): so
that `join(base, rel(base, target))` cleans to `clean(target)`. None
where Go errors: one path absolute and the other not, or base reaching
above target with `..` (which needs the file system).

[Source: `std/path.xo:225`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L225)

### is_local {#is_local}

```xo
pub fn is_local(p: Str) -> Bool
```

Whether p is local (Go's filepath.IsLocal on Unix): not empty, not
absolute, and not reaching above its start with `..` once cleaned, so
joining it to a directory stays inside it.

[Source: `std/path.xo:288`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L288)

### is_match {#is_match}

```xo
pub fn is_match(pattern: Str, name: Str) -> Bool ! PathErr
```

Whether name matches the shell pattern: `*` any sequence of non-`/`
characters, `?` one non-`/` character, `[a-z]` and `[^a-z]` a byte
class, `\c` the character c. The pattern must match all of name.

[Source: `std/path.xo:320`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L320)

### cut {#cut}

```xo
fn cut(p: Str, a: Int, b: Int) -> Str
```

p[a..b] where both ends are at a `/` or `.` byte or an end of p (every
cut path makes): a view with no UTF-8 boundary check, which a Str slice
makes at each end (a call on the hot path of parts; profile and timings
in std/evidence/path/perf.md, row parts).

[Source: `std/path.xo:392`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L392)

### is_clean {#is_clean}

```xo
fn is_clean(path: Bytes) -> Bool
```

Whether path has no empty, `.` or `..` element and no trailing `/`
(`/` alone counts as clean): clean returns such a path as it is.

[Source: `std/path.xo:396`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L396)

### clean_list {#clean_list}

```xo
fn clean_list(p: Str) -> Str
```

clean of a path that keeps more than 8 elements at once: their ranges
in a list.

[Source: `std/path.xo:421`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L421)

### last_slash {#last_slash}

```xo
fn last_slash(p: Str) -> Int
```

[Source: `std/path.xo:507`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L507)

### get_esc {#get_esc}

```xo
fn get_esc(p: Bytes, i0: Int, end: Int) -> (Int, Int, Bool)
```

[Source: `std/path.xo:521`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L521)

### match_chunk {#match_chunk}

```xo
fn match_chunk(p: Bytes, c0: Int, ce: Int, s: Bytes, s0: Int) -> (Int, Bool, Bool)
```

[Source: `std/path.xo:554`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L554)

### scan_chunk {#scan_chunk}

```xo
fn scan_chunk(p: Bytes, i0: Int) -> (Bool, Int, Int, Int)
```

[Source: `std/path.xo:649`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L649)

### last_sep {#last_sep}

```xo
fn last_sep(d: Str, lo: Int) -> Int
```

The index of the last `/` in d at or after lo, or lo - 1 for none.

[Source: `std/path.xo:680`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L680)

### eval_symlinks {#eval_symlinks}

```xo
pub fn eval_symlinks(fs: Fs, p: Str) -> Str ! FsErr uses fs.read
```

p with every symbolic link in it replaced by its target, cleaned (Go's
filepath.EvalSymlinks): each component is looked up in fs in turn, a
link's target (relative to the link's directory, or absolute) joined
with the rest. NotFound for a component that is not there, NotDir
for a file before more components, and `EvalSymlinks: too many links`
(an Io error on p) after 255 links. A relative p stays relative.

[Source: `std/path.xo:698`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L698)
