---
title: "std/regexp"
linkTitle: "regexp"
description: "Regular expressions with RE2 syntax and guarantees (Go's regexp): matching takes time linear in the input, so a pattern from a user cannot hang the program."
toc: true
module: "std/regexp"
source: "https://github.com/xo-lang/xo/blob/main/std/regexp.xo"
generated: "scripts/sync-content.py from `xo doc std/regexp`; edit the doc comments in the Xo repo, not this file"
---
182 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- type [`Regex`](#Regex)
  - method [`Regex.pattern`](#Regex.pattern)
  - method [`Regex.is_match`](#Regex.is_match)
  - method [`Regex.find`](#Regex.find)
  - method [`Regex.find_index`](#Regex.find_index)
  - method [`Regex.find_all`](#Regex.find_all)
  - method [`Regex.captures`](#Regex.captures)
  - method [`Regex.named`](#Regex.named)
  - method [`Regex.replace_all`](#Regex.replace_all)
  - method [`Regex.replace_all_literal`](#Regex.replace_all_literal)
  - method [`Regex.replace_all_with`](#Regex.replace_all_with)
  - method [`Regex.find_all_index`](#Regex.find_all_index)
  - method [`Regex.captures_all`](#Regex.captures_all)
  - method [`Regex.captures_index`](#Regex.captures_index)
  - method [`Regex.captures_all_index`](#Regex.captures_all_index)
  - method [`Regex.split`](#Regex.split)
- type [`RegexErr`](#RegexErr)
  - method [`RegexErr.display`](#RegexErr.display)
- fn [`must`](#must)
- fn [`compile`](#compile)
- fn [`quote`](#quote)

## Types

### Regex {#Regex}

```xo
pub struct Regex {}
```

A compiled expression: an immutable compiled value, comparable (not a
handle, decision 0112 addendum).

[Source: `std/regexp.xo:18`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L18)

#### Regex.pattern {#Regex.pattern}

```xo
pub fn (r: Regex) pattern() -> Str
```

[Source: `std/regexp.xo:103`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L103)

#### Regex.is_match {#Regex.is_match}

```xo
pub fn (r: Regex) is_match(s: Str) -> Bool
```

[Source: `std/regexp.xo:105`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L105)

#### Regex.find {#Regex.find}

```xo
pub fn (r: Regex) find(s: Str) -> Str?
```

The leftmost match.

[Source: `std/regexp.xo:108`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L108)

#### Regex.find_index {#Regex.find_index}

```xo
pub fn (r: Regex) find_index(s: Str) -> (Int, Int)?
```

The byte offsets `(start, end)` of the leftmost match.

[Source: `std/regexp.xo:117`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L117)

#### Regex.find_all {#Regex.find_all}

```xo
pub fn (r: Regex) find_all(s: Str) -> List[Str]
```

Every match, left to right, not overlapping.

[Source: `std/regexp.xo:126`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L126)

#### Regex.captures {#Regex.captures}

```xo
pub fn (r: Regex) captures(s: Str) -> List[Str?]?
```

The leftmost match and its groups: element 0 is the whole match, then
one per group, None for a group that did not take part.

[Source: `std/regexp.xo:136`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L136)

#### Regex.named {#Regex.named}

```xo
pub fn (r: Regex) named(s: Str) -> Map[Str, Str]?
```

The named groups (`(?P<name>...)`) of the leftmost match that took part.

[Source: `std/regexp.xo:145`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L145)

#### Regex.replace_all {#Regex.replace_all}

```xo
pub fn (r: Regex) replace_all(s: Str, repl: Str) -> Str
```

Every match replaced by `repl`, in which `$1` and `${name}` stand for
groups (`$$` for a dollar sign).

[Source: `std/regexp.xo:164`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L164)

#### Regex.replace_all_literal {#Regex.replace_all_literal}

```xo
pub fn (r: Regex) replace_all_literal(s: Str, repl: Str) -> Str
```

Every match replaced by `repl` as written (no `$` expansion).

[Source: `std/regexp.xo:167`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L167)

#### Regex.replace_all_with {#Regex.replace_all_with}

```xo
pub fn (r: Regex) replace_all_with(s: Str, f: fn(Str) -> Str) -> Str
```

Every match replaced by `f` of the matched text (Go's
ReplaceAllStringFunc); f's result is written as it is.

[Source: `std/regexp.xo:171`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L171)

#### Regex.find_all_index {#Regex.find_all_index}

```xo
pub fn (r: Regex) find_all_index(s: Str) -> List[(Int, Int)]
```

The byte offsets `(start, end)` of every match, left to right, not
overlapping (Go's FindAllStringIndex).

[Source: `std/regexp.xo:205`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L205)

#### Regex.captures_all {#Regex.captures_all}

```xo
pub fn (r: Regex) captures_all(s: Str) -> List[List[Str?]]
```

The groups of every match, left to right, as `captures` gives them for
one (Go's FindAllStringSubmatch).

[Source: `std/regexp.xo:215`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L215)

#### Regex.captures_index {#Regex.captures_index}

```xo
pub fn (r: Regex) captures_index(s: Str) -> List[(Int, Int)?]?
```

The byte offsets of the leftmost match and its groups: element 0 is the
whole match, then one per group, None for a group that did not take
part (Go's FindStringSubmatchIndex, whose -1 pairs are None).

[Source: `std/regexp.xo:226`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L226)

#### Regex.captures_all_index {#Regex.captures_all_index}

```xo
pub fn (r: Regex) captures_all_index(s: Str) -> List[List[(Int, Int)?]]
```

captures_index of every match, left to right (Go's
FindAllStringSubmatchIndex).

[Source: `std/regexp.xo:236`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L236)

#### Regex.split {#Regex.split}

```xo
pub fn (r: Regex) split(s: Str) -> List[Str]
```

s split around the matches.

[Source: `std/regexp.xo:277`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L277)

### RegexErr {#RegexErr}

```xo
pub struct RegexErr {
  pub pattern: Str
  pub msg: Str
}
```

Displays as `invalid regexp "(a": missing closing ): ...`.

[Source: `std/regexp.xo:25`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L25)

#### RegexErr.display {#RegexErr.display}

```xo
pub fn (e: RegexErr) display() -> Str
```

[Source: `std/regexp.xo:30`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L30)

## Functions

### must {#must}

```xo
pub fn must(pattern: Str) -> Regex
```

compile, faulting on a bad pattern (for patterns written in the
program). On the native backends std/native/regexp_native.xo's, which
faults at the caller's line; on the Go backend std/rt/regexp.go's.

[Source: `std/regexp.xo:35`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L35)

### compile {#compile}

```xo
pub fn compile(pattern: Str) -> Regex ! RegexErr
```

[Source: `std/regexp.xo:42`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L42)

### quote {#quote}

```xo
pub fn quote(text: Str) -> Str
```

text with every metacharacter escaped: a pattern matching text literally.

[Source: `std/regexp.xo:89`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L89)
