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
- fn [`windows`](#windows)
- fn [`to_slash_win`](#to_slash_win)
- fn [`from_slash_win`](#from_slash_win)
- fn [`volume_win`](#volume_win)
- fn [`abs_path_win`](#abs_path_win)
- fn [`split_list_win`](#split_list_win)
- fn [`clean_win`](#clean_win)
- fn [`abs_win`](#abs_win)
- fn [`volume`](#volume)
- fn [`to_slash`](#to_slash)
- fn [`from_slash`](#from_slash)
- fn [`abs_path`](#abs_path)
- fn [`split_list`](#split_list)
- fn [`abs`](#abs)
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

### windows {#windows}

```xo
fn windows() -> Bool
```

Whether paths follow Windows' rules (std.md 3.1): `\` separates, and a
drive or UNC path is absolute. The build's target, resolved at compile
time.

[Source: `std/path.xo:224`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L224)

### to_slash_win {#to_slash_win}

```xo
fn to_slash_win(p: Str) -> Str
```

p with `\` as `/` (Go's filepath.ToSlash on Windows).

[Source: `std/path.xo:235`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L235)

### from_slash_win {#from_slash_win}

```xo
fn from_slash_win(p: Str) -> Str
```

p with `/` as `\` (Go's filepath.FromSlash on Windows).

[Source: `std/path.xo:238`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L238)

### volume_win {#volume_win}

```xo
fn volume_win(p: Str) -> Str
```

The volume of a `/` separated Windows path (Go's filepath.VolumeName):
"C:" of "C:/x", "//host/share" of a UNC path; "" for others.

[Source: `std/path.xo:242`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L242)

### abs_path_win {#abs_path_win}

```xo
fn abs_path_win(p: Str) -> Bool
```

Go's filepath.IsAbs on Windows, where a slash separated path is absolute
when it has a volume and a root: a drive with `/`, or a UNC path.

[Source: `std/path.xo:258`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L258)

### split_list_win {#split_list_win}

```xo
fn split_list_win(p: Str) -> List[Str]
```

Go's Windows filepath.SplitList: split on `;` outside quotes, then remove
every quote.

[Source: `std/path.xo:269`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L269)

### clean_win {#clean_win}

```xo
fn clean_win(p: Str) -> Str
```

Go's Windows Clean for a `/` separated path: the volume is kept as it is
and the rest is cleaned as `/` (a bare volume is `<volume>.`, a UNC volume
with nothing after it is kept as it is).

[Source: `std/path.xo:293`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L293)

### abs_win {#abs_win}

```xo
fn abs_win(wd: Str, p: Str) -> Str
```

filepath.Abs's Windows rule for a path that is not absolute: on the same
volume as wd it joins wd; on another drive it is that drive's root joined
with the rest, as an Fs holds no per-drive working directory to consult.

[Source: `std/path.xo:309`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L309)

### volume {#volume}

```xo
fn volume(p: Str) -> Str
```

The volume of a `/` separated Windows path; "" off Windows.

[Source: `std/path.xo:323`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L323)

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

### abs_path {#abs_path}

```xo
fn abs_path(p: Str) -> Bool
```

Go's filepath.IsAbs in the target's form: rooted at `/` off Windows; on
Windows a drive with a root or a UNC path.

[Source: `std/path.xo:351`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L351)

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

### cut {#cut}

```xo
fn cut(p: Str, a: Int, b: Int) -> Str
```

p[a..b] where both ends are at a `/` or `.` byte or an end of p (every
cut path makes): a view with no UTF-8 boundary check, which a Str slice
makes at each end (a call on the hot path of parts; profile and timings
in std/evidence/path/perf.md, row parts).

[Source: `std/path.xo:565`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L565)

### is_clean {#is_clean}

```xo
fn is_clean(path: Bytes) -> Bool
```

Whether path has no empty, `.` or `..` element and no trailing `/`
(`/` alone counts as clean): clean returns such a path as it is.

[Source: `std/path.xo:569`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L569)

### clean_list {#clean_list}

```xo
fn clean_list(p: Str) -> Str
```

clean of a path that keeps more than 8 elements at once: their ranges
in a list.

[Source: `std/path.xo:594`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L594)

### last_slash {#last_slash}

```xo
fn last_slash(p: Str) -> Int
```

[Source: `std/path.xo:680`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L680)

### get_esc {#get_esc}

```xo
fn get_esc(p: Bytes, i0: Int, end: Int) -> (Int, Int, Bool)
```

[Source: `std/path.xo:694`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L694)

### match_chunk {#match_chunk}

```xo
fn match_chunk(p: Bytes, c0: Int, ce: Int, s: Bytes, s0: Int) -> (Int, Bool, Bool)
```

[Source: `std/path.xo:727`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L727)

### scan_chunk {#scan_chunk}

```xo
fn scan_chunk(p: Bytes, i0: Int) -> (Bool, Int, Int, Int)
```

[Source: `std/path.xo:822`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L822)

### last_sep {#last_sep}

```xo
fn last_sep(d: Str, lo: Int) -> Int
```

The index of the last `/` in d at or after lo, or lo - 1 for none.

[Source: `std/path.xo:853`](https://github.com/xo-lang/xo/blob/main/std/path.xo#L853)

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
