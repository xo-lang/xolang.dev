---
title: "std/regexp"
linkTitle: "regexp"
description: "Regular expressions with RE2 syntax and guarantees (Go's regexp): matching takes time linear in the input, so a pattern from a user cannot hang the program."
toc: true
module: "std/regexp"
source: "https://github.com/xo-lang/xo/blob/main/std/regexp.xo"
generated: "scripts/sync-content.py from `xo doc std/regexp`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`OP_NO_MATCH`](#OP_NO_MATCH)
- const [`OP_EMPTY_MATCH`](#OP_EMPTY_MATCH)
- const [`OP_LITERAL`](#OP_LITERAL)
- const [`OP_CHAR_CLASS`](#OP_CHAR_CLASS)
- const [`OP_ANY_CHAR_NOT_NL`](#OP_ANY_CHAR_NOT_NL)
- const [`OP_ANY_CHAR`](#OP_ANY_CHAR)
- const [`OP_BEGIN_LINE`](#OP_BEGIN_LINE)
- const [`OP_END_LINE`](#OP_END_LINE)
- const [`OP_BEGIN_TEXT`](#OP_BEGIN_TEXT)
- const [`OP_END_TEXT`](#OP_END_TEXT)
- const [`OP_WORD_BOUNDARY`](#OP_WORD_BOUNDARY)
- const [`OP_NO_WORD_BOUNDARY`](#OP_NO_WORD_BOUNDARY)
- const [`OP_CAPTURE`](#OP_CAPTURE)
- const [`OP_STAR`](#OP_STAR)
- const [`OP_PLUS`](#OP_PLUS)
- const [`OP_QUEST`](#OP_QUEST)
- const [`OP_REPEAT`](#OP_REPEAT)
- const [`OP_CONCAT`](#OP_CONCAT)
- const [`OP_ALTERNATE`](#OP_ALTERNATE)
- const [`OP_LEFT_PAREN`](#OP_LEFT_PAREN)
- const [`OP_VERTICAL_BAR`](#OP_VERTICAL_BAR)
- const [`FOLD_CASE`](#FOLD_CASE)
- const [`CLASS_NL`](#CLASS_NL)
- const [`DOT_NL`](#DOT_NL)
- const [`ONE_LINE`](#ONE_LINE)
- const [`NON_GREEDY`](#NON_GREEDY)
- const [`PERL_X`](#PERL_X)
- const [`UNICODE_GROUPS`](#UNICODE_GROUPS)
- const [`PERL`](#PERL)
- const [`MAX_RUNE`](#MAX_RUNE)
- const [`MIN_FOLD`](#MIN_FOLD)
- const [`MAX_FOLD`](#MAX_FOLD)
- const [`MAX_SIZE`](#MAX_SIZE)
- const [`MAX_RUNES`](#MAX_RUNES)
- const [`I_ALT`](#I_ALT)
- const [`I_CAPTURE`](#I_CAPTURE)
- const [`I_EMPTY`](#I_EMPTY)
- const [`I_MATCH`](#I_MATCH)
- const [`I_FAIL`](#I_FAIL)
- const [`I_NOP`](#I_NOP)
- const [`I_RUNE`](#I_RUNE)
- const [`I_RUNE1`](#I_RUNE1)
- const [`I_ANY`](#I_ANY)
- const [`I_ANY_NOT_NL`](#I_ANY_NOT_NL)
- const [`E_BEGIN_LINE`](#E_BEGIN_LINE)
- const [`E_END_LINE`](#E_END_LINE)
- const [`E_BEGIN_TEXT`](#E_BEGIN_TEXT)
- const [`E_END_TEXT`](#E_END_TEXT)
- const [`E_WORD_BOUNDARY`](#E_WORD_BOUNDARY)
- const [`E_NO_WORD_BOUNDARY`](#E_NO_WORD_BOUNDARY)
- const [`OP_ALT_MATCH`](#OP_ALT_MATCH)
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
  - method [`Regex.expand`](#Regex.expand)
  - method [`Regex.replace`](#Regex.replace)
- type [`RegexErr`](#RegexErr)
  - method [`RegexErr.display`](#RegexErr.display)
- type [`PErr`](#PErr)
- type [`Parser`](#Parser)
  - method [`Parser.check_limits`](#Parser.check_limits)
  - method [`Parser.check_size`](#Parser.check_size)
  - method [`Parser.calc_size`](#Parser.calc_size)
  - method [`Parser.node`](#Parser.node)
  - method [`Parser.push`](#Parser.push)
  - method [`Parser.maybe_concat`](#Parser.maybe_concat)
  - method [`Parser.op`](#Parser.op)
  - method [`Parser.literal`](#Parser.literal)
  - method [`Parser.class_node`](#Parser.class_node)
  - method [`Parser.pop`](#Parser.pop)
  - method [`Parser.append_group`](#Parser.append_group)
  - method [`Parser.parse_unicode_class`](#Parser.parse_unicode_class)
  - method [`Parser.parse_class`](#Parser.parse_class)
  - method [`Parser.repeat_is_valid`](#Parser.repeat_is_valid)
  - method [`Parser.repeat`](#Parser.repeat)
  - method [`Parser.collapse`](#Parser.collapse)
  - method [`Parser.run_start`](#Parser.run_start)
  - method [`Parser.take_from`](#Parser.take_from)
  - method [`Parser.is_char_class`](#Parser.is_char_class)
  - method [`Parser.match_rune`](#Parser.match_rune)
  - method [`Parser.merge_char_class`](#Parser.merge_char_class)
  - method [`Parser.clean_alt`](#Parser.clean_alt)
  - method [`Parser.leading_string`](#Parser.leading_string)
  - method [`Parser.remove_leading_string`](#Parser.remove_leading_string)
  - method [`Parser.leading_regexp`](#Parser.leading_regexp)
  - method [`Parser.remove_leading_regexp`](#Parser.remove_leading_regexp)
  - method [`Parser.equal`](#Parser.equal)
  - method [`Parser.factor`](#Parser.factor)
  - method [`Parser.concat`](#Parser.concat)
  - method [`Parser.alternate`](#Parser.alternate)
  - method [`Parser.swap_vertical_bar`](#Parser.swap_vertical_bar)
  - method [`Parser.parse_vertical_bar`](#Parser.parse_vertical_bar)
  - method [`Parser.parse_right_paren`](#Parser.parse_right_paren)
  - method [`Parser.parse_perl_flags`](#Parser.parse_perl_flags)
  - method [`Parser.height`](#Parser.height)
  - method [`Parser.parse`](#Parser.parse)
  - method [`Parser.parse_backslash`](#Parser.parse_backslash)
  - method [`Parser.simplify1`](#Parser.simplify1)
  - method [`Parser.simplify`](#Parser.simplify)
- type [`Prog`](#Prog)
  - method [`Prog.inst`](#Prog.inst)
  - method [`Prog.patch`](#Prog.patch)
  - method [`Prog.append_list`](#Prog.append_list)
  - method [`Prog.nop`](#Prog.nop)
  - method [`Prog.cap`](#Prog.cap)
  - method [`Prog.cat`](#Prog.cat)
  - method [`Prog.alt`](#Prog.alt)
  - method [`Prog.quest`](#Prog.quest)
  - method [`Prog.loop_frag`](#Prog.loop_frag)
  - method [`Prog.plus`](#Prog.plus)
  - method [`Prog.star`](#Prog.star)
  - method [`Prog.empty`](#Prog.empty)
  - method [`Prog.rune_frag`](#Prog.rune_frag)
  - method [`Prog.compile`](#Prog.compile)
  - method [`Prog.ascii_bytes`](#Prog.ascii_bytes)
  - method [`Prog.first_bytes`](#Prog.first_bytes)
  - method [`Prog.one_pass`](#Prog.one_pass)
- type [`Frag`](#Frag)
- type [`Queue`](#Queue)
  - method [`Queue.clear`](#Queue.clear)
  - method [`Queue.contains`](#Queue.contains)
- type [`BT`](#BT)
  - method [`BT.should_visit`](#BT.should_visit)
  - method [`BT.job`](#BT.job)
  - method [`BT.push`](#BT.push)
- type [`OnePassB`](#OnePassB)
- fn [`must`](#must)
- fn [`simple_fold`](#simple_fold)
- fn [`compile`](#compile)
- fn [`quote`](#quote)
- fn [`groups_of`](#groups_of)
- fn [`spans_of`](#spans_of)
- fn [`perr`](#perr)
- fn [`min_fold_rune`](#min_fold_rune)
- fn [`byte_at`](#byte_at)
- fn [`esc2`](#esc2)
- fn [`sl`](#sl)
- fn [`decode_at`](#decode_at)
- fn [`find_from`](#find_from)
- fn [`zeros`](#zeros)
- fn [`next_rune`](#next_rune)
- fn [`check_utf8`](#check_utf8)
- fn [`is_alnum`](#is_alnum)
- fn [`unhex`](#unhex)
- fn [`append_range`](#append_range)
- fn [`append_folded_range`](#append_folded_range)
- fn [`append_class`](#append_class)
- fn [`append_folded_class`](#append_folded_class)
- fn [`append_negated_class`](#append_negated_class)
- fn [`clean_class`](#clean_class)
- fn [`negate_class`](#negate_class)
- fn [`in_class`](#in_class)
- fn [`perl_group`](#perl_group)
- fn [`posix_group`](#posix_group)
- fn [`canonical_name`](#canonical_name)
- fn [`class_table`](#class_table)
- fn [`u24`](#u24)
- fn [`unicode_table`](#unicode_table)
- fn [`parse_escape`](#parse_escape)
- fn [`parse_class_char`](#parse_class_char)
- fn [`parse_repeat`](#parse_repeat)
- fn [`parse_int`](#parse_int)
- fn [`append_literal`](#append_literal)
- fn [`same_runes`](#same_runes)
- fn [`is_valid_capture_name`](#is_valid_capture_name)
- fn [`fail_frag`](#fail_frag)
- fn [`ascii_set`](#ascii_set)
- fn [`ascii_range`](#ascii_range)
- fn [`next_start`](#next_start)
- fn [`is_word_char`](#is_word_char)
- fn [`empty_context`](#empty_context)
- fn [`step_at`](#step_at)
- fn [`rune_before`](#rune_before)
- fn [`new_queue`](#new_queue)
- fn [`rune_matches`](#rune_matches)
- fn [`add`](#add)
- fn [`with_at`](#with_at)
- fn [`own`](#own)
- fn [`literal_prefix`](#literal_prefix)
- fn [`try_backtrack`](#try_backtrack)
- fn [`rune_at`](#rune_at)
- fn [`anchored_start`](#anchored_start)
- fn [`one_pass_runes`](#one_pass_runes)
- fn [`merge_rune_sets`](#merge_rune_sets)
- fn [`one_pass_check`](#one_pass_check)
- fn [`one_pass_exec`](#one_pass_exec)
- fn [`backtrack`](#backtrack)
- fn [`exec`](#exec)
- fn [`all_matches`](#all_matches)
- fn [`extract`](#extract)

## Constants

### OP_NO_MATCH {#OP_NO_MATCH}

```xo
const OP_NO_MATCH: Int = 1
```

[Source: `std/regexp.xo:298`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L298)

### OP_EMPTY_MATCH {#OP_EMPTY_MATCH}

```xo
const OP_EMPTY_MATCH: Int = 2
```

[Source: `std/regexp.xo:300`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L300)

### OP_LITERAL {#OP_LITERAL}

```xo
const OP_LITERAL: Int = 3
```

[Source: `std/regexp.xo:302`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L302)

### OP_CHAR_CLASS {#OP_CHAR_CLASS}

```xo
const OP_CHAR_CLASS: Int = 4
```

[Source: `std/regexp.xo:304`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L304)

### OP_ANY_CHAR_NOT_NL {#OP_ANY_CHAR_NOT_NL}

```xo
const OP_ANY_CHAR_NOT_NL: Int = 5
```

[Source: `std/regexp.xo:306`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L306)

### OP_ANY_CHAR {#OP_ANY_CHAR}

```xo
const OP_ANY_CHAR: Int = 6
```

[Source: `std/regexp.xo:308`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L308)

### OP_BEGIN_LINE {#OP_BEGIN_LINE}

```xo
const OP_BEGIN_LINE: Int = 7
```

[Source: `std/regexp.xo:310`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L310)

### OP_END_LINE {#OP_END_LINE}

```xo
const OP_END_LINE: Int = 8
```

[Source: `std/regexp.xo:312`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L312)

### OP_BEGIN_TEXT {#OP_BEGIN_TEXT}

```xo
const OP_BEGIN_TEXT: Int = 9
```

[Source: `std/regexp.xo:314`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L314)

### OP_END_TEXT {#OP_END_TEXT}

```xo
const OP_END_TEXT: Int = 10
```

[Source: `std/regexp.xo:316`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L316)

### OP_WORD_BOUNDARY {#OP_WORD_BOUNDARY}

```xo
const OP_WORD_BOUNDARY: Int = 11
```

[Source: `std/regexp.xo:318`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L318)

### OP_NO_WORD_BOUNDARY {#OP_NO_WORD_BOUNDARY}

```xo
const OP_NO_WORD_BOUNDARY: Int = 12
```

[Source: `std/regexp.xo:320`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L320)

### OP_CAPTURE {#OP_CAPTURE}

```xo
const OP_CAPTURE: Int = 13
```

[Source: `std/regexp.xo:322`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L322)

### OP_STAR {#OP_STAR}

```xo
const OP_STAR: Int = 14
```

[Source: `std/regexp.xo:324`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L324)

### OP_PLUS {#OP_PLUS}

```xo
const OP_PLUS: Int = 15
```

[Source: `std/regexp.xo:326`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L326)

### OP_QUEST {#OP_QUEST}

```xo
const OP_QUEST: Int = 16
```

[Source: `std/regexp.xo:328`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L328)

### OP_REPEAT {#OP_REPEAT}

```xo
const OP_REPEAT: Int = 17
```

[Source: `std/regexp.xo:330`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L330)

### OP_CONCAT {#OP_CONCAT}

```xo
const OP_CONCAT: Int = 18
```

[Source: `std/regexp.xo:332`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L332)

### OP_ALTERNATE {#OP_ALTERNATE}

```xo
const OP_ALTERNATE: Int = 19
```

[Source: `std/regexp.xo:334`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L334)

### OP_LEFT_PAREN {#OP_LEFT_PAREN}

```xo
const OP_LEFT_PAREN: Int = 128
```

[Source: `std/regexp.xo:336`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L336)

### OP_VERTICAL_BAR {#OP_VERTICAL_BAR}

```xo
const OP_VERTICAL_BAR: Int = 129
```

[Source: `std/regexp.xo:338`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L338)

### FOLD_CASE {#FOLD_CASE}

```xo
const FOLD_CASE: Int = 1
```

[Source: `std/regexp.xo:341`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L341)

### CLASS_NL {#CLASS_NL}

```xo
const CLASS_NL: Int = 4
```

[Source: `std/regexp.xo:343`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L343)

### DOT_NL {#DOT_NL}

```xo
const DOT_NL: Int = 8
```

[Source: `std/regexp.xo:345`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L345)

### ONE_LINE {#ONE_LINE}

```xo
const ONE_LINE: Int = 16
```

[Source: `std/regexp.xo:347`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L347)

### NON_GREEDY {#NON_GREEDY}

```xo
const NON_GREEDY: Int = 32
```

[Source: `std/regexp.xo:349`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L349)

### PERL_X {#PERL_X}

```xo
const PERL_X: Int = 64
```

[Source: `std/regexp.xo:351`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L351)

### UNICODE_GROUPS {#UNICODE_GROUPS}

```xo
const UNICODE_GROUPS: Int = 128
```

[Source: `std/regexp.xo:353`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L353)

### PERL {#PERL}

```xo
const PERL: Int = 212
```

[Source: `std/regexp.xo:355`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L355)

### MAX_RUNE {#MAX_RUNE}

```xo
const MAX_RUNE: Int = 0x10ffff
```

[Source: `std/regexp.xo:357`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L357)

### MIN_FOLD {#MIN_FOLD}

```xo
const MIN_FOLD: Int = 0x41
```

[Source: `std/regexp.xo:359`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L359)

### MAX_FOLD {#MAX_FOLD}

```xo
const MAX_FOLD: Int = 0x1e943
```

[Source: `std/regexp.xo:361`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L361)

### MAX_SIZE {#MAX_SIZE}

```xo
const MAX_SIZE: Int = 3355443
```

maxSize: 128 MB of 40 byte Insts (parse.go).

[Source: `std/regexp.xo:395`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L395)

### MAX_RUNES {#MAX_RUNES}

```xo
const MAX_RUNES: Int = 33554432
```

maxRunes: 128 MB of 4 byte runes (parse.go).

[Source: `std/regexp.xo:398`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L398)

### I_ALT {#I_ALT}

```xo
const I_ALT: Int = 0
```

[Source: `std/regexp.xo:2205`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2205)

### I_CAPTURE {#I_CAPTURE}

```xo
const I_CAPTURE: Int = 2
```

[Source: `std/regexp.xo:2207`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2207)

### I_EMPTY {#I_EMPTY}

```xo
const I_EMPTY: Int = 3
```

[Source: `std/regexp.xo:2209`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2209)

### I_MATCH {#I_MATCH}

```xo
const I_MATCH: Int = 4
```

[Source: `std/regexp.xo:2211`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2211)

### I_FAIL {#I_FAIL}

```xo
const I_FAIL: Int = 5
```

[Source: `std/regexp.xo:2213`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2213)

### I_NOP {#I_NOP}

```xo
const I_NOP: Int = 6
```

[Source: `std/regexp.xo:2215`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2215)

### I_RUNE {#I_RUNE}

```xo
const I_RUNE: Int = 7
```

[Source: `std/regexp.xo:2217`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2217)

### I_RUNE1 {#I_RUNE1}

```xo
const I_RUNE1: Int = 8
```

[Source: `std/regexp.xo:2219`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2219)

### I_ANY {#I_ANY}

```xo
const I_ANY: Int = 9
```

[Source: `std/regexp.xo:2221`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2221)

### I_ANY_NOT_NL {#I_ANY_NOT_NL}

```xo
const I_ANY_NOT_NL: Int = 10
```

[Source: `std/regexp.xo:2223`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2223)

### E_BEGIN_LINE {#E_BEGIN_LINE}

```xo
const E_BEGIN_LINE: Int = 1
```

[Source: `std/regexp.xo:2226`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2226)

### E_END_LINE {#E_END_LINE}

```xo
const E_END_LINE: Int = 2
```

[Source: `std/regexp.xo:2228`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2228)

### E_BEGIN_TEXT {#E_BEGIN_TEXT}

```xo
const E_BEGIN_TEXT: Int = 4
```

[Source: `std/regexp.xo:2230`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2230)

### E_END_TEXT {#E_END_TEXT}

```xo
const E_END_TEXT: Int = 8
```

[Source: `std/regexp.xo:2232`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2232)

### E_WORD_BOUNDARY {#E_WORD_BOUNDARY}

```xo
const E_WORD_BOUNDARY: Int = 16
```

[Source: `std/regexp.xo:2234`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2234)

### E_NO_WORD_BOUNDARY {#E_NO_WORD_BOUNDARY}

```xo
const E_NO_WORD_BOUNDARY: Int = 32
```

[Source: `std/regexp.xo:2236`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2236)

### OP_ALT_MATCH {#OP_ALT_MATCH}

```xo
const OP_ALT_MATCH: Int = 11
```

[Source: `std/regexp.xo:3072`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3072)

## Types

### Regex {#Regex}

```xo
pub struct Regex {
  expr: Str
  prog: Prog
  names: List[Str]
}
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

#### Regex.expand {#Regex.expand}

```xo
fn (r: Regex) expand(var b: BytesBuilder, tpl: Str, s: Str, m: List[Int])
```

expand: the template with `$n`, `${name}`, and `$$` replaced.

[Source: `std/regexp.xo:3778`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3778)

#### Regex.replace {#Regex.replace}

```xo
fn (r: Regex) replace(s: Str, repl: Str, expand: Bool) -> Str
```

replaceAll: literal repl, or expanded when expand.

[Source: `std/regexp.xo:3818`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3818)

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

### PErr {#PErr}

```xo
struct PErr {
  code: Str
  expr: Str
}
```

A parse error: its code's text and the expression it names.

[Source: `std/regexp.xo:364`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L364)

### Parser {#Parser}

```xo
struct Parser {
  flags: Int
  ops: List[Int]
  nflags: List[Int]
  runes: List[List[Int]]
  mins: List[Int]
  maxs: List[Int]
  caps: List[Int]
  names: List[Str]
  subs: List[List[Int]]
  stack: List[Int]
  num_cap: Int
  whole: Str
  num_runes: Int
  repeats: Int
  size_on: Bool
  sizes: List[Int]
  limit: Str
}
```

[Source: `std/regexp.xo:371`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L371)

#### Parser.check_limits {#Parser.check_limits}

```xo
fn (var p: Parser) check_limits(re: Int)
```

checkLimits: the runes pushed and the compiled size against Go's
limits; the first one passed is kept in p.limit (Go panics with
ErrLarge). The height is checked once, at the end of parse.

[Source: `std/regexp.xo:403`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L403)

#### Parser.check_size {#Parser.check_size}

```xo
fn (var p: Parser) check_size(re: Int)
```

checkSize: sizes are tracked only once the nodes made times the
product of the repeats seen could pass MAX_SIZE.

[Source: `std/regexp.xo:416`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L416)

#### Parser.calc_size {#Parser.calc_size}

```xo
fn (var p: Parser) calc_size(re: Int, force: Bool) -> Int
```

calcSize: re's compiled size in Insts, as Go counts it.

[Source: `std/regexp.xo:453`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L453)

#### Parser.node {#Parser.node}

```xo
fn (var p: Parser) node(op: Int) -> Int
```

[Source: `std/regexp.xo:491`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L491)

#### Parser.push {#Parser.push}

```xo
fn (var p: Parser) push(n: Int) -> Int
```

push (with maybeConcat): a one-rune class becomes a literal, and the
literal on top of the stack joins the one below it.

[Source: `std/regexp.xo:508`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L508)

#### Parser.maybe_concat {#Parser.maybe_concat}

```xo
fn (var p: Parser) maybe_concat(r: Int, flags: Int) -> Bool
```

maybeConcat: the literal on top of the stack joins the literal below
it, so ab* stays a and b* (the top literal is still open to an
operator). With r >= 0 the freed node is reused to push r with flags;
whether r was pushed.

[Source: `std/regexp.xo:551`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L551)

#### Parser.op {#Parser.op}

```xo
fn (var p: Parser) op(op: Int) -> Int
```

[Source: `std/regexp.xo:573`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L573)

#### Parser.literal {#Parser.literal}

```xo
fn (var p: Parser) literal(r: Int)
```

[Source: `std/regexp.xo:594`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L594)

#### Parser.class_node {#Parser.class_node}

```xo
fn (var p: Parser) class_node(ranges: List[Int])
```

[Source: `std/regexp.xo:604`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L604)

#### Parser.pop {#Parser.pop}

```xo
fn (var p: Parser) pop() -> Int
```

[Source: `std/regexp.xo:610`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L610)

#### Parser.append_group {#Parser.append_group}

```xo
fn (var p: Parser) append_group(var r: List[Int], sign: Int, class: List[Int])
```

[Source: `std/regexp.xo:898`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L898)

#### Parser.parse_unicode_class {#Parser.parse_unicode_class}

```xo
fn (var p: Parser) parse_unicode_class(s: Str, i: Int, r: List[Int]) -> (List[Int], Int)? ! PErr
```

parseUnicodeClass at s[i:]: None when s[i:] does not start one, else
the class with the index after it.

[Source: `std/regexp.xo:981`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L981)

#### Parser.parse_class {#Parser.parse_class}

```xo
fn (var p: Parser) parse_class(s: Str, i0: Int) -> Int ! PErr
```

parseClass at s[i:] (a `[`): pushes the class, the index after it.

[Source: `std/regexp.xo:1133`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1133)

#### Parser.repeat_is_valid {#Parser.repeat_is_valid}

```xo
fn (var p: Parser) repeat_is_valid(re: Int, n0: Int) -> Bool
```

[Source: `std/regexp.xo:1266`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1266)

#### Parser.repeat {#Parser.repeat}

```xo
fn (var p: Parser) repeat(op: Int, min: Int, max: Int, s: Str, before: Int, after0: Int, last: Int) -> Int ! PErr
```

repeat: the top of the stack repeated; before is where the operator
starts, after where it ends; last the start of the operator before it
(-1 none). The index after the operator.

[Source: `std/regexp.xo:1292`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1292)

#### Parser.collapse {#Parser.collapse}

```xo
fn (var p: Parser) collapse(subs: List[Int], op: Int) -> Int
```

[Source: `std/regexp.xo:1325`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1325)

#### Parser.run_start {#Parser.run_start}

```xo
fn (var p: Parser) run_start() -> Int
```

The index of the bottom of the stack's top run above a pseudo op.

[Source: `std/regexp.xo:1351`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1351)

#### Parser.take_from {#Parser.take_from}

```xo
fn (var p: Parser) take_from(i: Int) -> List[Int]
```

[Source: `std/regexp.xo:1359`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1359)

#### Parser.is_char_class {#Parser.is_char_class}

```xo
fn (var p: Parser) is_char_class(re: Int) -> Bool
```

[Source: `std/regexp.xo:1372`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1372)

#### Parser.match_rune {#Parser.match_rune}

```xo
fn (var p: Parser) match_rune(re: Int, r: Int) -> Bool
```

matchRune: does the literal or class re match r.

[Source: `std/regexp.xo:1378`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1378)

#### Parser.merge_char_class {#Parser.merge_char_class}

```xo
fn (var p: Parser) merge_char_class(dst: Int, src: Int)
```

mergeCharClass: src added to dst, which is at least as complex.

[Source: `std/regexp.xo:1409`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1409)

#### Parser.clean_alt {#Parser.clean_alt}

```xo
fn (var p: Parser) clean_alt(re: Int)
```

cleanAlt: a class about to join an alternation is sorted and merged,
and may turn out to be any character.

[Source: `std/regexp.xo:1437`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1437)

#### Parser.leading_string {#Parser.leading_string}

```xo
fn (var p: Parser) leading_string(re0: Int) -> Int
```

The literal node re begins with (itself, or the first of a
concatenation), -1 for none.

[Source: `std/regexp.xo:1466`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1466)

#### Parser.remove_leading_string {#Parser.remove_leading_string}

```xo
fn (var p: Parser) remove_leading_string(re0: Int, n: Int) -> Int
```

removeLeadingString: re without its first n runes.

[Source: `std/regexp.xo:1478`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1478)

#### Parser.leading_regexp {#Parser.leading_regexp}

```xo
fn (var p: Parser) leading_regexp(re: Int) -> Int
```

The first piece of re (itself, or the first of a concatenation), -1
for an empty match.

[Source: `std/regexp.xo:1521`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1521)

#### Parser.remove_leading_regexp {#Parser.remove_leading_regexp}

```xo
fn (var p: Parser) remove_leading_regexp(re: Int) -> Int
```

[Source: `std/regexp.xo:1535`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1535)

#### Parser.equal {#Parser.equal}

```xo
fn (var p: Parser) equal(x: Int, y: Int) -> Bool
```

Equal, for the pieces round 2 of factor compares: a literal, a class,
or a repeat of one.

[Source: `std/regexp.xo:1574`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1574)

#### Parser.factor {#Parser.factor}

```xo
fn (var p: Parser) factor(sub0: List[Int]) -> List[Int]
```

factor: common prefixes of the alternation list sub0 factored out,
  ABC|ABD|AEF|BCX|BCY  =>  A(B[CD]|EF)|BC[XY]
by common literal prefix, common leading class (or fixed repeat of
one), a run of single runes into one class, and a run of empty
matches into one.

[Source: `std/regexp.xo:1599`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1599)

#### Parser.concat {#Parser.concat}

```xo
fn (var p: Parser) concat() -> Int
```

[Source: `std/regexp.xo:1761`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1761)

#### Parser.alternate {#Parser.alternate}

```xo
fn (var p: Parser) alternate() -> Int
```

[Source: `std/regexp.xo:1775`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1775)

#### Parser.swap_vertical_bar {#Parser.swap_vertical_bar}

```xo
fn (var p: Parser) swap_vertical_bar() -> Bool
```

swapVerticalBar: a literal or class above and below a vertical bar
merge into one class; else an element above a vertical bar goes
below it.

[Source: `std/regexp.xo:1789`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1789)

#### Parser.parse_vertical_bar {#Parser.parse_vertical_bar}

```xo
fn (var p: Parser) parse_vertical_bar()
```

[Source: `std/regexp.xo:1816`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1816)

#### Parser.parse_right_paren {#Parser.parse_right_paren}

```xo
fn (var p: Parser) parse_right_paren() -> () ! PErr
```

[Source: `std/regexp.xo:1823`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1823)

#### Parser.parse_perl_flags {#Parser.parse_perl_flags}

```xo
fn (var p: Parser) parse_perl_flags(s: Str, i: Int) -> Int ! PErr
```

parsePerlFlags at s[i:] (`(?`): the index after the flags.

[Source: `std/regexp.xo:1863`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1863)

#### Parser.height {#Parser.height}

```xo
fn (var p: Parser) height(re: Int) -> Int
```

The height of the tree at re (checkHeight).

[Source: `std/regexp.xo:1934`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1934)

#### Parser.parse {#Parser.parse}

```xo
fn (var p: Parser) parse(s: Str) -> Int ! PErr
```

[Source: `std/regexp.xo:1945`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1945)

#### Parser.parse_backslash {#Parser.parse_backslash}

```xo
fn (var p: Parser) parse_backslash(s: Str, i: Int) -> Int ! PErr
```

A backslash at s[i:]: an assertion, \Q...\E, a class, or an escaped
rune. The index after it.

[Source: `std/regexp.xo:2047`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2047)

#### Parser.simplify1 {#Parser.simplify1}

```xo
fn (var p: Parser) simplify1(op: Int, flags: Int, sub: Int) -> Int
```

[Source: `std/regexp.xo:2116`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2116)

#### Parser.simplify {#Parser.simplify}

```xo
fn (var p: Parser) simplify(re: Int) -> Int
```

[Source: `std/regexp.xo:2129`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2129)

### Prog {#Prog}

```xo
struct Prog {
  op: List[Int]
  out: List[Int]
  arg: List[Int]
  rune: List[List[Int]]
  fold: List[Bool]
  start: Int
  num_cap: Int
  first_ok: Bool
  first: List[Int]
  ascii: List[Int]
  prefix: Str
  has_empty: Bool
  one: List[Int]
}
```

[Source: `std/regexp.xo:2238`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2238)

#### Prog.inst {#Prog.inst}

```xo
fn (var g: Prog) inst(op: Int) -> Frag
```

[Source: `std/regexp.xo:2281`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2281)

#### Prog.patch {#Prog.patch}

```xo
fn (var g: Prog) patch(head0: Int, val: Int)
```

[Source: `std/regexp.xo:2290`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2290)

#### Prog.append_list {#Prog.append_list}

```xo
fn (var g: Prog) append_list(h1: Int, t1: Int, h2: Int, t2: Int) -> (Int, Int)
```

The patch list l1 then l2 (head, tail).

[Source: `std/regexp.xo:2305`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2305)

#### Prog.nop {#Prog.nop}

```xo
fn (var g: Prog) nop() -> Frag
```

[Source: `std/regexp.xo:2321`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2321)

#### Prog.cap {#Prog.cap}

```xo
fn (var g: Prog) cap(arg: Int) -> Frag
```

[Source: `std/regexp.xo:2328`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2328)

#### Prog.cat {#Prog.cat}

```xo
fn (var g: Prog) cat(f1: Frag, f2: Frag) -> Frag
```

[Source: `std/regexp.xo:2339`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2339)

#### Prog.alt {#Prog.alt}

```xo
fn (var g: Prog) alt(f1: Frag, f2: Frag) -> Frag
```

[Source: `std/regexp.xo:2347`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2347)

#### Prog.quest {#Prog.quest}

```xo
fn (var g: Prog) quest(f1: Frag, nongreedy: Bool) -> Frag
```

[Source: `std/regexp.xo:2364`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2364)

#### Prog.loop_frag {#Prog.loop_frag}

```xo
fn (var g: Prog) loop_frag(f1: Frag, nongreedy: Bool) -> Frag
```

[Source: `std/regexp.xo:2380`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2380)

#### Prog.plus {#Prog.plus}

```xo
fn (var g: Prog) plus(f1: Frag, nongreedy: Bool) -> Frag
```

[Source: `std/regexp.xo:2394`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2394)

#### Prog.star {#Prog.star}

```xo
fn (var g: Prog) star(f1: Frag, nongreedy: Bool) -> Frag
```

[Source: `std/regexp.xo:2399`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2399)

#### Prog.empty {#Prog.empty}

```xo
fn (var g: Prog) empty(op: Int) -> Frag
```

[Source: `std/regexp.xo:2408`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2408)

#### Prog.rune_frag {#Prog.rune_frag}

```xo
fn (var g: Prog) rune_frag(r: List[Int], fold0: Bool) -> Frag
```

[Source: `std/regexp.xo:2416`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2416)

#### Prog.compile {#Prog.compile}

```xo
fn (var g: Prog) compile(p: Parser, re: Int) -> Frag
```

[Source: `std/regexp.xo:2437`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2437)

#### Prog.ascii_bytes {#Prog.ascii_bytes}

```xo
fn (var g: Prog) ascii_bytes()
```

ascii_bytes: the ASCII bitmap of every rune instruction.

[Source: `std/regexp.xo:2560`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2560)

#### Prog.first_bytes {#Prog.first_bytes}

```xo
fn (var g: Prog) first_bytes()
```

first_bytes: walks the instructions a match can begin with and sets the
first byte filter (a start filter beyond Go's literal prefix: a match
cannot start at an ASCII byte no first instruction accepts).

[Source: `std/regexp.xo:2604`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2604)

#### Prog.one_pass {#Prog.one_pass}

```xo
fn (var g: Prog) one_pass()
```

compileOnePass: when the program is one-pass, sets g.onepass and the
tables its matcher reads.

[Source: `std/regexp.xo:3244`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3244)

### Frag {#Frag}

```xo
struct Frag {
  i: Int
  head: Int
  tail: Int
  nullable: Bool
}
```

A fragment: its first instruction (0 a failure), its patch list's head
and tail, and whether it matches the empty text.

[Source: `std/regexp.xo:2272`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2272)

### Queue {#Queue}

```xo
struct Queue {
  pcs: List[Int]
  has: List[Int]
  caps: List[Int]
  sparse: List[Int]
  len: Int
  ncap: Int
}
```

A run queue: the instructions in order with their threads' group
positions (an empty list: no thread), and a sparse index.
All of it preallocated once per exec: entry j is the j-th instruction
added, has[j] is 1 when a thread waits there, and its group positions
are caps[j * ncap ..][..ncap] (one flat list, not a list per entry).

[Source: `std/regexp.xo:2711`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2711)

#### Queue.clear {#Queue.clear}

```xo
fn (var q: Queue) clear()
```

[Source: `std/regexp.xo:2724`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2724)

#### Queue.contains {#Queue.contains}

```xo
fn (var q: Queue) contains(pc: Int) -> Bool
```

[Source: `std/regexp.xo:2728`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2728)

### BT {#BT}

```xo
struct BT {
  end: Int
  buf: List[Int]
  ncap: Int
  vis0: Int
  job0: Int
  jn: Int
  matchcap: List[Int]
  nprog: Int
}
```

Go's bitState (backtrack.go): the backtracker's visited bits, job stack
(instruction, position, and a flag for "continue a visit"), and group
positions.
One buffer per search (one allocation where there were three lists;
task #271): buf holds the capture positions (0 to ncap), then the
visited bits from vis0, then the job stack from job0, which grows at
the end.

[Source: `std/regexp.xo:2883`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2883)

#### BT.should_visit {#BT.should_visit}

```xo
fn (var b: BT) should_visit(pc: Int, pos: Int) -> Bool
```

Whether (pc, pos) is new, marking it visited.

[Source: `std/regexp.xo:2895`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2895)

#### BT.job {#BT.job}

```xo
fn (var b: BT) job(pc: Int, pos: Int, arg: Int)
```

A job is one Int: pos \<\< 12 | pc \<\< 1 | arg (backtrack runs only for
programs of at most 500 instructions, so pc \<\< 1 | arg is under 4096).

[Source: `std/regexp.xo:2909`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2909)

#### BT.push {#BT.push}

```xo
fn (var b: BT) push(g: Prog, pc: Int, pos: Int, arg: Int)
```

[Source: `std/regexp.xo:2920`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2920)

### OnePassB {#OnePassB}

```xo
struct OnePassB {
  op: List[Int]
  out: List[Int]
  arg: List[Int]
  runes: List[List[Int]]
  next: List[List[Int]]
  done: List[Bool]
  vis: List[Int]
  stamp: Int
  m: List[Bool]
  iq: List[Int]
  inq: List[Bool]
}
```

The analysis state of makeOnePass.

[Source: `std/regexp.xo:3157`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3157)

## Functions

### must {#must}

```xo
pub fn must(pattern: Str) -> Regex
```

compile, faulting on a bad pattern (for patterns written in the
program). On the native backends std/native/regexp_native.xo's, which
faults at the caller's line; on the Go backend std/rt/regexp.go's.

[Source: `std/regexp.xo:35`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L35)

### simple_fold {#simple_fold}

```xo
fn simple_fold(r: Int) -> Int
```

unicode.SimpleFold: the next rune of r's case orbit (r itself for none).
On the native backends native/llrt/unicode's table (regexp_native.xo);
on the Go backend Go's unicode.SimpleFold (std/rt/regexp.go).

[Source: `std/regexp.xo:40`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L40)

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

### groups_of {#groups_of}

```xo
fn groups_of(s: Str, m: List[Int], n: Int) -> List[Str?]
```

The n groups of match m (n is the parsed group count with the whole
match: a group the program dropped, as (a){0}, has no positions in m
and is None, as Go's pad).

[Source: `std/regexp.xo:247`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L247)

### spans_of {#spans_of}

```xo
fn spans_of(m: List[Int], n: Int) -> List[(Int, Int)?]
```

groups_of's spans.

[Source: `std/regexp.xo:262`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L262)

### perr {#perr}

```xo
fn perr(code: Str, expr: Str) -> PErr
```

[Source: `std/regexp.xo:369`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L369)

### min_fold_rune {#min_fold_rune}

```xo
fn min_fold_rune(r: Int) -> Int
```

minFoldRune: the least rune fold-equivalent to r.

[Source: `std/regexp.xo:579`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L579)

### byte_at {#byte_at}

```xo
fn byte_at(s: Str, i: Int) -> Int
```

[Source: `std/regexp.xo:617`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L617)

### esc2 {#esc2}

```xo
fn esc2(s: Str, i: Int) -> Str
```

The two bytes of an escape at i (`\d`), or "" when the second starts a
rune of more than one byte (`\é`, no Perl class: Go's t[:2] there cut
the rune, which a Str slice may not; 2026-11-16, regexpfuzz).

[Source: `std/regexp.xo:627`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L627)

### sl {#sl}

```xo
fn sl(s: Str, a: Int, b: Int) -> Str
```

s[a..b] with the ends clamped to s (a text's offsets here are at rune
boundaries).

[Source: `std/regexp.xo:636`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L636)

### decode_at {#decode_at}

```xo
fn decode_at(b: Bytes, i: Int) -> Int
```

The rune at byte i of b and its size packed as rune \<\< 3 | size, U+FFFD
of size 1 for an invalid byte, and U+FFFD of size 0 past the end.

[Source: `std/regexp.xo:645`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L645)

### find_from {#find_from}

```xo
fn find_from(s: Str, sub: Str, from: Int) -> Int
```

The offset of the first sub in s at or after from, -1 for none
(bytes.Index of s[from:]).

[Source: `std/regexp.xo:655`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L655)

### zeros {#zeros}

```xo
fn zeros(n: Int) -> List[Int]
```

n zeros, made as one zeroed allocation: native/llrt/raw.zero_ints on
the native backends (regexp_native.xo), Go's make on the Go backend
(std/rt/regexp.go). A push loop measured 1.067 on the match workload.

[Source: `std/regexp.xo:670`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L670)

### next_rune {#next_rune}

```xo
fn next_rune(s: Str, i: Int) -> (Int, Int) ! PErr
```

nextRune: the rune at i and the index after it, or ErrInvalidUTF8
naming the rest of s.

[Source: `std/regexp.xo:674`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L674)

### check_utf8 {#check_utf8}

```xo
fn check_utf8(s: Str, a: Int, b: Int) -> () ! PErr
```

checkUTF8 of s[a:b]: ErrInvalidUTF8 naming s[bad:b].

[Source: `std/regexp.xo:688`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L688)

### is_alnum {#is_alnum}

```xo
fn is_alnum(c: Int) -> Bool
```

[Source: `std/regexp.xo:699`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L699)

### unhex {#unhex}

```xo
fn unhex(c: Int) -> Int
```

[Source: `std/regexp.xo:701`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L701)

### append_range {#append_range}

```xo
fn append_range(var r: List[Int], lo: Int, hi: Int)
```

appendRange: merged with one of the last two ranges when they touch.

[Source: `std/regexp.xo:715`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L715)

### append_folded_range {#append_folded_range}

```xo
fn append_folded_range(var r: List[Int], lo0: Int, hi0: Int)
```

[Source: `std/regexp.xo:738`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L738)

### append_class {#append_class}

```xo
fn append_class(var r: List[Int], x: List[Int])
```

[Source: `std/regexp.xo:769`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L769)

### append_folded_class {#append_folded_class}

```xo
fn append_folded_class(var r: List[Int], x: List[Int])
```

[Source: `std/regexp.xo:777`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L777)

### append_negated_class {#append_negated_class}

```xo
fn append_negated_class(var r: List[Int], x: List[Int])
```

appendNegatedClass of the sorted class x.

[Source: `std/regexp.xo:786`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L786)

### clean_class {#clean_class}

```xo
fn clean_class(r: List[Int]) -> List[Int]
```

cleanClass: sorted by lo (hi decreasing on ties), merged. A range is
sorted as one key, lo * 2^21 + (2^21 - 1 - hi).

[Source: `std/regexp.xo:805`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L805)

### negate_class {#negate_class}

```xo
fn negate_class(r: List[Int]) -> List[Int]
```

[Source: `std/regexp.xo:829`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L829)

### in_class {#in_class}

```xo
fn in_class(r: Int, class: List[Int]) -> Bool
```

[Source: `std/regexp.xo:835`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L835)

### perl_group {#perl_group}

```xo
fn perl_group(name: Str) -> (Int, List[Int])
```

The Perl (\d \s \w) and POSIX ([:alpha:]) groups: the sign (0 none)
and the class.

[Source: `std/regexp.xo:853`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L853)

### posix_group {#posix_group}

```xo
fn posix_group(name: Str) -> (Int, List[Int])
```

[Source: `std/regexp.xo:865`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L865)

### canonical_name {#canonical_name}

```xo
fn canonical_name(name: Str) -> Str
```

canonicalName: a leading capital, lowercase after it, no `_`, `-`, or
space.

[Source: `std/regexp.xo:919`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L919)

### class_table {#class_table}

```xo
fn class_table(k: Int) -> List[Int]
```

Table k of unicode_classes as inclusive [lo, hi, ...] ranges.

[Source: `std/regexp.xo:943`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L943)

### u24 {#u24}

```xo
fn u24(t: Bytes, i: Int) -> Int
```

[Source: `std/regexp.xo:958`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L958)

### unicode_table {#unicode_table}

```xo
fn unicode_table(name: Str) -> (Int, List[Int], List[Int])
```

unicodeTable: the ranges of a Unicode class, the sign (1, or -1 to
invert), and its case fold ranges (empty: none); a sign 0 for a name
Go's regexp does not know.

[Source: `std/regexp.xo:965`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L965)

### parse_escape {#parse_escape}

```xo
fn parse_escape(s: Str, i: Int) -> (Int, Int) ! PErr
```

parseEscape at s[i:] (a backslash): the rune and the index after it.

[Source: `std/regexp.xo:1041`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1041)

### parse_class_char {#parse_class_char}

```xo
fn parse_class_char(s: Str, i: Int, whole: Str) -> (Int, Int) ! PErr
```

[Source: `std/regexp.xo:1122`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1122)

### parse_repeat {#parse_repeat}

```xo
fn parse_repeat(s: Str, i: Int) -> (Bool, Int, Int, Int)
```

parseRepeat at s[i:] (a `{`): ok, min, max (-1 none), the index after
it; min -1 when a number is too big.

[Source: `std/regexp.xo:1205`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1205)

### parse_int {#parse_int}

```xo
fn parse_int(s: Str, i: Int) -> (Bool, Int, Int)
```

parseInt: ok, the value (-1 when too big), the index after it.

[Source: `std/regexp.xo:1243`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1243)

### append_literal {#append_literal}

```xo
fn append_literal(var r: List[Int], x: Int, flags: Int)
```

[Source: `std/regexp.xo:1400`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1400)

### same_runes {#same_runes}

```xo
fn same_runes(a: List[Int], b: List[Int]) -> Bool
```

[Source: `std/regexp.xo:1558`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1558)

### is_valid_capture_name {#is_valid_capture_name}

```xo
fn is_valid_capture_name(name: Str) -> Bool
```

[Source: `std/regexp.xo:1849`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L1849)

### fail_frag {#fail_frag}

```xo
fn fail_frag() -> Frag
```

[Source: `std/regexp.xo:2279`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2279)

### ascii_set {#ascii_set}

```xo
fn ascii_set(var a: List[Int], b: Int, r: Int)
```

ascii_set: sets rune r's bit in the bitmap at base b when r is ASCII.

[Source: `std/regexp.xo:2540`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2540)

### ascii_range {#ascii_range}

```xo
fn ascii_range(var a: List[Int], b: Int, lo: Int, hi: Int)
```

ascii_range: sets the bits of runes lo to hi (all below 128) in the
bitmap at base b, a 32 bit word at a time (2026-10-28: a bit at a time
was most of ascii_bytes, which was 7.7% of compile).

[Source: `std/regexp.xo:2549`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2549)

### next_start {#next_start}

```xo
fn next_start(g: Prog, s: Str, pos0: Int) -> Int
```

The first position at or after pos where a match can start (g.first_ok),
or -1.

[Source: `std/regexp.xo:2636`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2636)

### is_word_char {#is_word_char}

```xo
fn is_word_char(r: Int) -> Bool
```

[Source: `std/regexp.xo:2653`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2653)

### empty_context {#empty_context}

```xo
fn empty_context(r1: Int, r2: Int) -> Int
```

EmptyOpContext of the runes before and after a position (-1 the
edge of the text).

[Source: `std/regexp.xo:2657`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2657)

### step_at {#step_at}

```xo
fn step_at(s: Str, pos: Int) -> Int
```

The rune at pos (times 8 plus its size), -8 at the end.

[Source: `std/regexp.xo:2681`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2681)

### rune_before {#rune_before}

```xo
fn rune_before(s: Str, pos: Int) -> Int
```

The rune before pos for empty width conditions: only ASCII runes
matter there, so any other rune is U+FFFD.

[Source: `std/regexp.xo:2695`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2695)

### new_queue {#new_queue}

```xo
fn new_queue(n: Int, ncap: Int) -> Queue
```

[Source: `std/regexp.xo:2720`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2720)

### rune_matches {#rune_matches}

```xo
fn rune_matches(g: Prog, pc: Int, r: Int) -> Bool
```

[Source: `std/regexp.xo:2733`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2733)

### add {#add}

```xo
fn add(g: Prog, var q: Queue, pc0: Int, pos: Int, var cap: List[Int], cb: Int, cond: Int)
```

add: the threads that pc leads to at pos, in priority order, with the
group positions cap.

[Source: `std/regexp.xo:2756`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2756)

### with_at {#with_at}

```xo
fn with_at(l: List[Int], i: Int, v: Int) -> List[Int]
```

l with element i set to v.

[Source: `std/regexp.xo:2842`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2842)

### own {#own}

```xo
fn own(l: List[Int]) -> List[Int]
```

l, as a value of its own (a thread's group positions to update).

[Source: `std/regexp.xo:2849`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2849)

### literal_prefix {#literal_prefix}

```xo
fn literal_prefix(g: Prog) -> Str
```

The literal text every match starts with (Prog.Prefix of Go's regexp):
the single runes the program begins with after nops and captures, or
"".

[Source: `std/regexp.xo:2854`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2854)

### try_backtrack {#try_backtrack}

```xo
fn try_backtrack(g: Prog, s: Str, var b: BT, pc0: Int, pos0: Int) -> Bool
```

tryBacktrack: the first match (leftmost-first priority) starting at
pos, its positions in b.matchcap.

[Source: `std/regexp.xo:2928`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L2928)

### rune_at {#rune_at}

```xo
fn rune_at(s: Str, pos: Int) -> Int
```

The rune at pos, or -1 at the end.

[Source: `std/regexp.xo:3055`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3055)

### anchored_start {#anchored_start}

```xo
fn anchored_start(g: Prog) -> Bool
```

Go's backtrack: the search by backtracking with a visited bit for each
(instruction, position), for small programs and texts.
Whether every match must start at the beginning of the text: the
program begins, after nops and captures, with `\A` (Go's startCond).

[Source: `std/regexp.xo:3064`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3064)

### one_pass_runes {#one_pass_runes}

```xo
fn one_pass_runes(g: Prog, pc: Int) -> List[Int]
```

The rune ranges (sorted pairs) a rune instruction accepts.

[Source: `std/regexp.xo:3075`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3075)

### merge_rune_sets {#merge_rune_sets}

```xo
fn merge_rune_sets(l: List[Int], r: List[Int], lpc: Int, rpc: Int) -> (Bool, List[Int], List[Int])
```

mergeRuneSets: the two rune range lists merged in order, with the
instruction each range leads to; false when they intersect.

[Source: `std/regexp.xo:3117`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3117)

### one_pass_check {#one_pass_check}

```xo
fn one_pass_check(g: Prog, var b: OnePassB, pc: Int) -> Bool
```

check: the paths from the alternations at pc are unambiguous (Go's
closure in makeOnePass).

[Source: `std/regexp.xo:3173`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3173)

### one_pass_exec {#one_pass_exec}

```xo
fn one_pass_exec(g: Prog, o: List[Int], s: Str, pos0: Int, ncap: Int) -> List[Int]
```

The matcher of a one-pass program: the group positions of the match at
the start of s, or the empty list.

[Source: `std/regexp.xo:3372`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3372)

### backtrack {#backtrack}

```xo
fn backtrack(g: Prog, s: Str, pos0: Int, ncap: Int, prefix: Str) -> List[Int]
```

[Source: `std/regexp.xo:3504`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3504)

### exec {#exec}

```xo
fn exec(g: Prog, s: Str, pos0: Int, ncap: Int) -> List[Int]
```

The group positions of the leftmost first match at or after pos (ncap
of them, at least 2), or the empty list.

[Source: `std/regexp.xo:3556`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3556)

### all_matches {#all_matches}

```xo
fn all_matches(g: Prog, s: Str, ncap: Int) -> List[List[Int]]
```

The group positions of every match (FindAllIndex): no empty match
right after another.

[Source: `std/regexp.xo:3695`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3695)

### extract {#extract}

```xo
fn extract(t: Str, i0: Int) -> (Bool, Str, Int, Int)
```

extract of a `$` template at t[i:]: the name (or ""), the group
number (-1 a name), and the index after it; ok false when malformed.

[Source: `std/regexp.xo:3729`](https://github.com/xo-lang/xo/blob/main/std/regexp.xo#L3729)
