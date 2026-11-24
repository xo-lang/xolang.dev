---
title: "std/term"
linkTitle: "term"
description: "Colors for terminal output that follow the user's settings: NO_COLOR, FORCE_COLOR, TERM=dumb, and whether standard output is a terminal."
toc: true
module: "std/term"
source: "https://github.com/xo-lang/xo/blob/main/std/term.xo"
generated: "scripts/sync-content.py from `xo doc std/term`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`KEY_CTRL_C`](#KEY_CTRL_C)
- const [`KEY_CTRL_D`](#KEY_CTRL_D)
- const [`KEY_CTRL_U`](#KEY_CTRL_U)
- const [`KEY_ENTER`](#KEY_ENTER)
- const [`KEY_LF`](#KEY_LF)
- const [`KEY_ESCAPE`](#KEY_ESCAPE)
- const [`KEY_BACKSPACE`](#KEY_BACKSPACE)
- const [`KEY_UNKNOWN`](#KEY_UNKNOWN)
- const [`KEY_UP`](#KEY_UP)
- const [`KEY_DOWN`](#KEY_DOWN)
- const [`KEY_LEFT`](#KEY_LEFT)
- const [`KEY_RIGHT`](#KEY_RIGHT)
- const [`KEY_ALT_LEFT`](#KEY_ALT_LEFT)
- const [`KEY_ALT_RIGHT`](#KEY_ALT_RIGHT)
- const [`KEY_HOME`](#KEY_HOME)
- const [`KEY_END`](#KEY_END)
- const [`KEY_DELETE_WORD`](#KEY_DELETE_WORD)
- const [`KEY_DELETE_LINE`](#KEY_DELETE_LINE)
- const [`KEY_DELETE`](#KEY_DELETE)
- const [`KEY_CLEAR_SCREEN`](#KEY_CLEAR_SCREEN)
- const [`KEY_TRANSPOSE`](#KEY_TRANSPOSE)
- const [`KEY_PASTE_START`](#KEY_PASTE_START)
- const [`KEY_PASTE_END`](#KEY_PASTE_END)
- const [`KEY_NONE`](#KEY_NONE)
- const [`MAX_LINE`](#MAX_LINE)
- type [`Painter`](#Painter)
  - method [`Painter.bold`](#Painter.bold)
  - method [`Painter.dim`](#Painter.dim)
  - method [`Painter.underline`](#Painter.underline)
  - method [`Painter.red`](#Painter.red)
  - method [`Painter.green`](#Painter.green)
  - method [`Painter.yellow`](#Painter.yellow)
  - method [`Painter.blue`](#Painter.blue)
  - method [`Painter.magenta`](#Painter.magenta)
  - method [`Painter.cyan`](#Painter.cyan)
  - method [`Painter.gray`](#Painter.gray)
- type [`Port`](#Port)
- type [`History`](#History)
- type [`Ring`](#Ring)
  - method [`Ring.add`](#Ring.add)
  - method [`Ring.len`](#Ring.len)
  - method [`Ring.at`](#Ring.at)
- type [`RingState`](#RingState)
- type [`Line`](#Line)
- type [`TermErr`](#TermErr)
- type [`EscapeCodes`](#EscapeCodes)
- type [`TermState`](#TermState)
  - method [`TermState.queue`](#TermState.queue)
  - method [`TermState.queue_of`](#TermState.queue_of)
  - method [`TermState.queue_bytes`](#TermState.queue_bytes)
  - method [`TermState.take_out`](#TermState.take_out)
  - method [`TermState.queue_move`](#TermState.queue_move)
  - method [`TermState.move`](#TermState.move)
  - method [`TermState.move_to`](#TermState.move_to)
  - method [`TermState.clear_right`](#TermState.clear_right)
  - method [`TermState.set_line`](#TermState.set_line)
  - method [`TermState.advance`](#TermState.advance)
  - method [`TermState.erase_prev`](#TermState.erase_prev)
  - method [`TermState.left_word`](#TermState.left_word)
  - method [`TermState.right_word`](#TermState.right_word)
  - method [`TermState.write_line`](#TermState.write_line)
  - method [`TermState.add_key`](#TermState.add_key)
  - method [`TermState.history_at`](#TermState.history_at)
  - method [`TermState.handle_key`](#TermState.handle_key)
  - method [`TermState.step`](#TermState.step)
  - method [`TermState.repaint`](#TermState.repaint)
- type [`Terminal`](#Terminal)
  - method [`Terminal.read_line`](#Terminal.read_line)
  - method [`Terminal.read_password`](#Terminal.read_password)
  - method [`Terminal.write`](#Terminal.write)
  - method [`Terminal.set_prompt`](#Terminal.set_prompt)
  - method [`Terminal.set_size`](#Terminal.set_size)
  - method [`Terminal.set_bracketed_paste`](#Terminal.set_bracketed_paste)
  - method [`Terminal.set_history`](#Terminal.set_history)
  - method [`Terminal.set_autocomplete`](#Terminal.set_autocomplete)
  - method [`Terminal.escape`](#Terminal.escape)
- type [`Step`](#Step)
- fn [`color_enabled`](#color_enabled)
- fn [`forced`](#forced)
- fn [`painter`](#painter)
- fn [`strip`](#strip)
- fn [`strip_esc`](#strip_esc)
- fn [`sgr`](#sgr)
- fn [`func_port`](#func_port)
- fn [`stdio_port`](#stdio_port)
- fn [`conn_port`](#conn_port)
- fn [`ring_history`](#ring_history)
- fn [`vt100`](#vt100)
- fn [`bytes_to_key`](#bytes_to_key)
- fn [`full_rune`](#full_rune)
- fn [`printable`](#printable)
- fn [`visual_len`](#visual_len)
- fn [`visual_len_of`](#visual_len_of)
- fn [`runes_of`](#runes_of)
- fn [`str_of`](#str_of)
- fn [`new_terminal`](#new_terminal)
- fn [`crlf`](#crlf)

## Constants

### KEY_CTRL_C {#KEY_CTRL_C}

```xo
const KEY_CTRL_C: Int = 3
```

[Source: `std/term.xo:238`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L238)

### KEY_CTRL_D {#KEY_CTRL_D}

```xo
const KEY_CTRL_D: Int = 4
```

[Source: `std/term.xo:239`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L239)

### KEY_CTRL_U {#KEY_CTRL_U}

```xo
const KEY_CTRL_U: Int = 21
```

[Source: `std/term.xo:240`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L240)

### KEY_ENTER {#KEY_ENTER}

```xo
const KEY_ENTER: Int = 13
```

[Source: `std/term.xo:241`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L241)

### KEY_LF {#KEY_LF}

```xo
const KEY_LF: Int = 10
```

[Source: `std/term.xo:242`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L242)

### KEY_ESCAPE {#KEY_ESCAPE}

```xo
const KEY_ESCAPE: Int = 27
```

[Source: `std/term.xo:243`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L243)

### KEY_BACKSPACE {#KEY_BACKSPACE}

```xo
const KEY_BACKSPACE: Int = 127
```

[Source: `std/term.xo:244`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L244)

### KEY_UNKNOWN {#KEY_UNKNOWN}

```xo
pub const KEY_UNKNOWN: Int = 55296
```

Go's keyUnknown and the keys after it: 0xd800 and up.

[Source: `std/term.xo:246`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L246)

### KEY_UP {#KEY_UP}

```xo
const KEY_UP: Int = 55297
```

[Source: `std/term.xo:247`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L247)

### KEY_DOWN {#KEY_DOWN}

```xo
const KEY_DOWN: Int = 55298
```

[Source: `std/term.xo:248`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L248)

### KEY_LEFT {#KEY_LEFT}

```xo
const KEY_LEFT: Int = 55299
```

[Source: `std/term.xo:249`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L249)

### KEY_RIGHT {#KEY_RIGHT}

```xo
const KEY_RIGHT: Int = 55300
```

[Source: `std/term.xo:250`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L250)

### KEY_ALT_LEFT {#KEY_ALT_LEFT}

```xo
const KEY_ALT_LEFT: Int = 55301
```

[Source: `std/term.xo:251`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L251)

### KEY_ALT_RIGHT {#KEY_ALT_RIGHT}

```xo
const KEY_ALT_RIGHT: Int = 55302
```

[Source: `std/term.xo:252`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L252)

### KEY_HOME {#KEY_HOME}

```xo
const KEY_HOME: Int = 55303
```

[Source: `std/term.xo:253`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L253)

### KEY_END {#KEY_END}

```xo
const KEY_END: Int = 55304
```

[Source: `std/term.xo:254`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L254)

### KEY_DELETE_WORD {#KEY_DELETE_WORD}

```xo
const KEY_DELETE_WORD: Int = 55305
```

[Source: `std/term.xo:255`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L255)

### KEY_DELETE_LINE {#KEY_DELETE_LINE}

```xo
const KEY_DELETE_LINE: Int = 55306
```

[Source: `std/term.xo:256`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L256)

### KEY_DELETE {#KEY_DELETE}

```xo
const KEY_DELETE: Int = 55307
```

[Source: `std/term.xo:257`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L257)

### KEY_CLEAR_SCREEN {#KEY_CLEAR_SCREEN}

```xo
const KEY_CLEAR_SCREEN: Int = 55308
```

[Source: `std/term.xo:258`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L258)

### KEY_TRANSPOSE {#KEY_TRANSPOSE}

```xo
const KEY_TRANSPOSE: Int = 55309
```

[Source: `std/term.xo:259`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L259)

### KEY_PASTE_START {#KEY_PASTE_START}

```xo
const KEY_PASTE_START: Int = 55310
```

[Source: `std/term.xo:260`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L260)

### KEY_PASTE_END {#KEY_PASTE_END}

```xo
const KEY_PASTE_END: Int = 55311
```

[Source: `std/term.xo:261`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L261)

### KEY_NONE {#KEY_NONE}

```xo
const KEY_NONE: Int = 65533
```

utf8.RuneError: no whole key yet.

[Source: `std/term.xo:263`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L263)

### MAX_LINE {#MAX_LINE}

```xo
const MAX_LINE: Int = 4096
```

Go's maxLineLength.

[Source: `std/term.xo:266`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L266)

## Types

### Painter {#Painter}

```xo
pub struct Painter {
  pub on: Bool
}
```

Wraps text in ANSI styles when `on`, else returns it unchanged. Make
one with `painter`; `Painter{on: false}` in tests.

[Source: `std/term.xo:13`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L13)

#### Painter.bold {#Painter.bold}

```xo
pub fn (p: Painter) bold(s: Str) -> Str
```

[Source: `std/term.xo:52`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L52)

#### Painter.dim {#Painter.dim}

```xo
pub fn (p: Painter) dim(s: Str) -> Str
```

[Source: `std/term.xo:54`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L54)

#### Painter.underline {#Painter.underline}

```xo
pub fn (p: Painter) underline(s: Str) -> Str
```

[Source: `std/term.xo:56`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L56)

#### Painter.red {#Painter.red}

```xo
pub fn (p: Painter) red(s: Str) -> Str
```

[Source: `std/term.xo:58`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L58)

#### Painter.green {#Painter.green}

```xo
pub fn (p: Painter) green(s: Str) -> Str
```

[Source: `std/term.xo:60`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L60)

#### Painter.yellow {#Painter.yellow}

```xo
pub fn (p: Painter) yellow(s: Str) -> Str
```

[Source: `std/term.xo:62`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L62)

#### Painter.blue {#Painter.blue}

```xo
pub fn (p: Painter) blue(s: Str) -> Str
```

[Source: `std/term.xo:64`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L64)

#### Painter.magenta {#Painter.magenta}

```xo
pub fn (p: Painter) magenta(s: Str) -> Str
```

[Source: `std/term.xo:66`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L66)

#### Painter.cyan {#Painter.cyan}

```xo
pub fn (p: Painter) cyan(s: Str) -> Str
```

[Source: `std/term.xo:68`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L68)

#### Painter.gray {#Painter.gray}

```xo
pub fn (p: Painter) gray(s: Str) -> Str
```

[Source: `std/term.xo:70`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L70)

### Port {#Port}

```xo
pub struct Port[fx: Effects] {
  read: fn(Int) -> Bytes? ! Str uses fx
  write: fn(Bytes) -> () ! Str uses fx
}
```

Where a Terminal reads keys and writes its echo: read returns at most
max bytes, None at the end of input; write writes every byte. Made by
stdio_port, conn_port or func_port.

[Source: `std/term.xo:130`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L130)

### History {#History}

```xo
pub interface History {
  fn add(self, entry: Str)
  fn len(self) -> Int
  fn at(self, i: Int) -> Str
}
```

The lines a Terminal recalls with the up and down keys: add is called
with each line read (not passwords), at(0) is the latest. Go's History.

[Source: `std/term.xo:159`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L159)

### Ring {#Ring}

```xo
struct Ring {
  st: Mutex[RingState]
}
```

[Source: `std/term.xo:165`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L165)

#### Ring.add {#Ring.add}

```xo
fn (r: Ring) add(entry: Str)
```

[Source: `std/term.xo:181`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L181)

#### Ring.len {#Ring.len}

```xo
fn (r: Ring) len() -> Int
```

[Source: `std/term.xo:191`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L191)

#### Ring.at {#Ring.at}

```xo
fn (r: Ring) at(n: Int) -> Str
```

[Source: `std/term.xo:193`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L193)

### RingState {#RingState}

```xo
struct RingState {
  entries: List[Str]
  max: Int
  head: Int = 0
  size: Int = 0
}
```

[Source: `std/term.xo:169`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L169)

### Line {#Line}

```xo
pub struct Line {
  pub text: Str
  pub pasted: Bool
}
```

A line read_line returned; pasted is Go's ErrPasteIndicator: the whole
line arrived inside a bracketed paste, not typed.

[Source: `std/term.xo:208`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L208)

### TermErr {#TermErr}

```xo
pub enum TermErr {
  Eof
  Io(msg: Str)
} derive Eq, Display
```

Eof: the input ended, or Ctrl-D on an empty line, or Ctrl-C (Go's
io.EOF for all three). Io: the Port failed.

[Source: `std/term.xo:215`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L215)

### EscapeCodes {#EscapeCodes}

```xo
pub struct EscapeCodes {
  pub black: Bytes
  pub red: Bytes
  pub green: Bytes
  pub yellow: Bytes
  pub blue: Bytes
  pub magenta: Bytes
  pub cyan: Bytes
  pub white: Bytes
  pub reset: Bytes
}
```

VT100 color sequences (Go's EscapeCodes), for text a program writes.

[Source: `std/term.xo:221`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L221)

### TermState {#TermState}

```xo
struct TermState {
  prompt: List[Int]
  line: List[Int] = []
  pos: Int = 0
  echo: Bool = true
  paste: Bool = false
  cx: Int = 0
  cy: Int = 0
  max_line: Int = 0
  width: Int = 80
  height: Int = 24
  out: List[UInt8] = []
  rest: Bytes = b""
  err: TermErr? = None
  hist_index: Int = -1
  hist_pending: Str = ""
  hist: History
  complete: (fn(Str, Int, Int) -> (Str, Int)?)? = None
}
```

[Source: `std/term.xo:402`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L402)

#### TermState.queue {#TermState.queue}

```xo
fn (var s: TermState) queue(rs: List[Int])
```

[Source: `std/term.xo:436`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L436)

#### TermState.queue_of {#TermState.queue_of}

```xo
fn (var s: TermState) queue_of(rs: List[Int], from: Int, to: Int)
```

queue of rs[from..to], without copying it.

[Source: `std/term.xo:439`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L439)

#### TermState.queue_bytes {#TermState.queue_bytes}

```xo
fn (var s: TermState) queue_bytes(b: Bytes)
```

[Source: `std/term.xo:454`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L454)

#### TermState.take_out {#TermState.take_out}

```xo
fn (var s: TermState) take_out() -> Bytes
```

[Source: `std/term.xo:460`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L460)

#### TermState.queue_move {#TermState.queue_move}

```xo
fn (var s: TermState) queue_move(n: Int, c: Int)
```

Queues ESC [ n c (ESC [ c when n is 1), Go's cursor movement.

[Source: `std/term.xo:467`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L467)

#### TermState.move {#TermState.move}

```xo
fn (var s: TermState) move(up: Int, down: Int, left: Int, right: Int)
```

[Source: `std/term.xo:483`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L483)

#### TermState.move_to {#TermState.move_to}

```xo
fn (var s: TermState) move_to(pos: Int)
```

[Source: `std/term.xo:498`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L498)

#### TermState.clear_right {#TermState.clear_right}

```xo
fn (var s: TermState) clear_right()
```

[Source: `std/term.xo:514`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L514)

#### TermState.set_line {#TermState.set_line}

```xo
fn (var s: TermState) set_line(line: List[Int], pos: Int)
```

[Source: `std/term.xo:516`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L516)

#### TermState.advance {#TermState.advance}

```xo
fn (var s: TermState) advance(places: Int)
```

[Source: `std/term.xo:531`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L531)

#### TermState.erase_prev {#TermState.erase_prev}

```xo
fn (var s: TermState) erase_prev(count: Int)
```

[Source: `std/term.xo:544`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L544)

#### TermState.left_word {#TermState.left_word}

```xo
fn (s: TermState) left_word() -> Int
```

[Source: `std/term.xo:562`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L562)

#### TermState.right_word {#TermState.right_word}

```xo
fn (s: TermState) right_word() -> Int
```

[Source: `std/term.xo:583`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L583)

#### TermState.write_line {#TermState.write_line}

```xo
fn (var s: TermState) write_line(line: List[Int], from: Int = 0)
```

Go's writeLine of line[from..]: wraps at the terminal's width.

[Source: `std/term.xo:601`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L601)

#### TermState.add_key {#TermState.add_key}

```xo
fn (var s: TermState) add_key(key: Int)
```

[Source: `std/term.xo:612`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L612)

#### TermState.history_at {#TermState.history_at}

```xo
fn (var s: TermState) history_at(i: Int) -> Str?
```

[Source: `std/term.xo:621`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L621)

#### TermState.handle_key {#TermState.handle_key}

```xo
fn (var s: TermState) handle_key(key: Int) -> Str?
```

Go's handleKey: Some(line) when key ends one.

[Source: `std/term.xo:629`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L629)

#### TermState.step {#TermState.step}

```xo
fn (var s: TermState) step(pasted0: Bool) -> (Step, Bool)
```

Go's readLine between reads: the prompt when the line is empty, then
every whole key buffered.

[Source: `std/term.xo:768`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L768)

#### TermState.repaint {#TermState.repaint}

```xo
fn (var s: TermState) repaint(prev: Int)
```

[Source: `std/term.xo:951`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L951)

### Terminal {#Terminal}

```xo
pub struct Terminal[fx: Effects] {
  port: Port[fx]
  st: Mutex[TermState]
}
```

A line editor over a Port (Go's Terminal): a prompt, editing keys,
history, bracketed paste and password reads, and writes above the
prompt from other tasks while a read waits. A handle: copies share it.

[Source: `std/term.xo:425`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L425)

#### Terminal.read_line {#Terminal.read_line}

```xo
pub fn (t: Terminal[fx]) read_line() -> Line ! TermErr uses fx
```

Reads a line with the prompt, echo and editing (Go's ReadLine). Eof
when the input ends, on Ctrl-C, or on Ctrl-D with the line empty.

[Source: `std/term.xo:821`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L821)

#### Terminal.read_password {#Terminal.read_password}

```xo
pub fn (t: Terminal[fx]) read_password(prompt: Str) -> Line ! TermErr uses fx
```

Reads a line with prompt, without echo, not added to history, and with
no autocomplete (Go's ReadPassword); the old prompt comes back. pasted
is set as read_line sets it.

[Source: `std/term.xo:883`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L883)

#### Terminal.write {#Terminal.write}

```xo
pub fn (t: Terminal[fx]) write(data: Bytes) -> () ! TermErr uses fx
```

Writes data above the prompt (Go's Write): the prompt and line are
erased, data written with each LF as CRLF, then the prompt and line
written again. Safe while another task waits in read_line.

[Source: `std/term.xo:916`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L916)

#### Terminal.set_prompt {#Terminal.set_prompt}

```xo
pub fn (t: Terminal[fx]) set_prompt(prompt: Str)
```

Go's SetPrompt: used from the next read_line.

[Source: `std/term.xo:947`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L947)

#### Terminal.set_size {#Terminal.set_size}

```xo
pub fn (t: Terminal[fx]) set_size(width: Int, height: Int) -> () ! TermErr uses fx
```

The terminal's size (Go's SetSize, with its repaint when the width
changes mid line); a width of 0 is 1.

[Source: `std/term.xo:972`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L972)

#### Terminal.set_bracketed_paste {#Terminal.set_bracketed_paste}

```xo
pub fn (t: Terminal[fx]) set_bracketed_paste(on: Bool) -> () ! TermErr uses fx
```

Turns bracketed paste on or off at the terminal (Go's
SetBracketedPasteMode): pasted text then arrives marked, and a line
that was all pasted has Line.pasted set.

[Source: `std/term.xo:999`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L999)

#### Terminal.set_history {#Terminal.set_history}

```xo
pub fn (t: Terminal[fx]) set_history(h: History)
```

Replaces the history (Go's Terminal.History).

[Source: `std/term.xo:1004`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L1004)

#### Terminal.set_autocomplete {#Terminal.set_autocomplete}

```xo
pub fn (t: Terminal[fx]) set_autocomplete(f: (fn(Str, Int, Int) -> (Str, Int)?)?)
```

Go's AutoCompleteCallback: called with the line, the cursor's byte
offset and a key the editor does not handle itself (a code point, or
KEY_UNKNOWN); Some((line, byte offset)) replaces the line, None leaves
the key to the editor.

[Source: `std/term.xo:1012`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L1012)

#### Terminal.escape {#Terminal.escape}

```xo
pub fn (t: Terminal[fx]) escape() -> EscapeCodes
```

The escape codes for this terminal (Go's Terminal.Escape).

[Source: `std/term.xo:1017`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L1017)

### Step {#Step}

```xo
enum Step {
  More
  Done(line: Line)
  Fail(e: TermErr)
  Stop
}
```

What one pass over the buffered input gave: a line, an error, or
neither (read more).

[Source: `std/term.xo:757`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L757)

## Functions

### color_enabled {#color_enabled}

```xo
pub fn color_enabled(out: Stdio, env: Env) -> Bool uses (stdio, env)
```

Whether to color standard output: NO_COLOR set and not empty is off;
FORCE_COLOR or CLICOLOR_FORCE set, not empty, and not "0" is on;
TERM=dumb is off; otherwise on when standard output is a terminal.

[Source: `std/term.xo:20`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L20)

### forced {#forced}

```xo
fn forced(env: Env, name: Str) -> Bool uses env
```

Whether the variable name asks for color: set, not empty and not "0".

[Source: `std/term.xo:40`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L40)

### painter {#painter}

```xo
pub fn painter(out: Stdio, env: Env) -> Painter uses (stdio, env)
```

A Painter that colors when `color_enabled(out, env)`.

[Source: `std/term.xo:48`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L48)

### strip {#strip}

```xo
pub fn strip(s: Str) -> Str
```

s without ANSI escape sequences (to measure or log painted text).

[Source: `std/term.xo:73`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L73)

### strip_esc {#strip_esc}

```xo
fn strip_esc(s: Str) -> Str
```

strip of an s that holds an ESC.

[Source: `std/term.xo:82`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L82)

### sgr {#sgr}

```xo
fn sgr(p: Painter, code: Str, s: Str) -> Str
```

[Source: `std/term.xo:115`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L115)

### func_port {#func_port}

```xo
pub fn func_port[fx: Effects](read: fn(Int) -> Bytes? ! Str uses fx, write: fn(Bytes) -> () ! Str uses fx) -> Port[fx]
```

A Port over any two functions (a test's scripted input, a pipe).

[Source: `std/term.xo:136`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L136)

### stdio_port {#stdio_port}

```xo
pub fn stdio_port(io: Stdio) -> Port[stdio]
```

Standard input and output. Put the terminal in raw mode first
(`io.raw_input(true)`), as Go's callers call MakeRaw.

[Source: `std/term.xo:142`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L142)

### conn_port {#conn_port}

```xo
pub fn conn_port(c: Conn) -> Port[net.dial]
```

A connection (a socket, an SSH channel's stream).

[Source: `std/term.xo:150`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L150)

### ring_history {#ring_history}

```xo
pub fn ring_history(cap: Int = 100) -> History
```

Go's default History: the last cap lines (100 in Go), a ring.

[Source: `std/term.xo:177`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L177)

### vt100 {#vt100}

```xo
pub fn vt100() -> EscapeCodes
```

Go's vt100EscapeCodes.

[Source: `std/term.xo:234`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L234)

### bytes_to_key {#bytes_to_key}

```xo
fn bytes_to_key(b: Bytes, at: Int, paste: Bool) -> (Int, Int)
```

Go's bytesToKey: the key at the start of b and where the rest starts.

[Source: `std/term.xo:269`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L269)

### full_rune {#full_rune}

```xo
fn full_rune(b: Bytes, at: Int) -> Bool
```

utf8.FullRune of b[at..]: false only for a valid sequence cut short.

[Source: `std/term.xo:345`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L345)

### printable {#printable}

```xo
fn printable(key: Int) -> Bool
```

Go's isPrintable.

[Source: `std/term.xo:368`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L368)

### visual_len {#visual_len}

```xo
fn visual_len(rs: List[Int]) -> Int
```

Go's visualLength: escape sequences count nothing.

[Source: `std/term.xo:371`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L371)

### visual_len_of {#visual_len_of}

```xo
fn visual_len_of(rs: List[Int], from: Int, to: Int) -> Int
```

visual_len of rs[from..to], without copying it.

[Source: `std/term.xo:374`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L374)

### runes_of {#runes_of}

```xo
fn runes_of(s: Str) -> List[Int]
```

[Source: `std/term.xo:392`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L392)

### str_of {#str_of}

```xo
fn str_of(rs: List[Int]) -> Str
```

[Source: `std/term.xo:394`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L394)

### new_terminal {#new_terminal}

```xo
pub fn new_terminal[fx: Effects](port: Port[fx], prompt: Str) -> Terminal[fx]
```

Go's NewTerminal: 80 by 24, the VT100 escape codes, a ring history of
100 lines.

[Source: `std/term.xo:432`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L432)

### crlf {#crlf}

```xo
fn crlf(data: Bytes) -> Bytes
```

data with each LF as CRLF (Go's writeWithCRLF).

[Source: `std/term.xo:902`](https://github.com/xo-lang/xo/blob/main/std/term.xo#L902)
