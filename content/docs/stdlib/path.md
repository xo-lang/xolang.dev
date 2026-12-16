---
title: "std/path"
linkTitle: "path"
description: "Pure helpers for `/` separated paths, the form every Fs capability uses on every OS."
toc: true
module: "std/path"
source: "https://github.com/xo-lang/xo/blob/main/std/path.xo"
generated: "scripts/sync-content.py from `xo doc std/path`; edit the doc comments in the Xo repo, not this file"
---
18 declarations that are not pub are not shown (`xo doc --all` shows them).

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
- fn [`to_slash`](#to_slash)
- fn [`from_slash`](#from_slash)
- fn [`split_list`](#split_list)
- fn [`abs`](#abs)
- fn [`rel`](#rel)
- fn [`is_local`](#is_local)
- fn [`is_match`](#is_match)
- fn [`eval_symlinks`](#eval_symlinks)

## Types

### PathErr {#PathErr}

```xo
pub struct PathErr {
  pub pattern: Str
}
```

A path pattern `is_match` cannot parse (Go's path.ErrBadPattern).

[Source: `std/path.xo:484`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L484)

#### PathErr.display {#PathErr.display}

```xo
pub fn (e: PathErr) display() -> Str
```

[Source: `std/path.xo:488`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L488)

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

### to_slash {#to_slash}

```xo
pub fn to_slash(p: Str) -> Str
```

p with `\` as `/` on Windows, p elsewhere (Go's filepath.ToSlash). std
gives paths in the `/` form on every OS; this reads the form the OS
writes (std.md 3.1).

[Source: `std/path.xo:333`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L333)

### from_slash {#from_slash}

```xo
pub fn from_slash(p: Str) -> Str
```

p with `/` as `\` on Windows, p elsewhere (Go's filepath.FromSlash), for a
path an OS level program takes.

[Source: `std/path.xo:342`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L342)

### split_list {#split_list}

```xo
pub fn split_list(p: Str) -> List[Str]
```

The paths of a list joined by the target's list separator, as PATH and
GOPATH hold them (Go's filepath.SplitList): empty text is no path; `:` off
Windows, `;` on Windows, where a quoted span keeps its `;` and every quote
is then removed.

[Source: `std/path.xo:362`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L362)

### abs {#abs}

```xo
pub fn abs(fs: Fs, p: Str) -> Str ! FsErr uses fs.read
```

p made absolute (Go's filepath.Abs): cleaned when it is absolute, else the
working directory's path joined with p. On Windows a path rooted at `/` is
on the working directory's drive, and a drive-relative path (`C:foo`) is on
that drive when it is wd's, else on its root, as os.fs reads it (std.md
3.1).

[Source: `std/path.xo:377`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L377)

### rel {#rel}

```xo
pub fn rel(base: Str, target: Str) -> Str?
```

The path of target relative to base (Go's filepath.Rel, lexical): so
that `join(base, rel(base, target))` cleans to `clean(target)`. None
where Go errors: one path absolute and the other not, or base reaching
above target with `..` (which needs the file system).

[Source: `std/path.xo:398`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L398)

### is_local {#is_local}

```xo
pub fn is_local(p: Str) -> Bool
```

Whether p is local (Go's filepath.IsLocal on Unix): not empty, not
absolute, and not reaching above its start with `..` once cleaned, so
joining it to a directory stays inside it.

[Source: `std/path.xo:461`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L461)

### is_match {#is_match}

```xo
pub fn is_match(pattern: Str, name: Str) -> Bool ! PathErr
```

Whether name matches the shell pattern: `*` any sequence of non-`/`
characters, `?` one non-`/` character, `[a-z]` and `[^a-z]` a byte
class, `\c` the character c. The pattern must match all of name.

[Source: `std/path.xo:493`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L493)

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

[Source: `std/path.xo:871`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L871)
