---
title: "std/term"
linkTitle: "term"
description: "Colors for terminal output that follow the user's settings: NO_COLOR, FORCE_COLOR, TERM=dumb, and whether standard output is a terminal."
toc: true
module: "std/term"
source: "https://github.com/xo-lang/xo/blob/main/std/term.xo"
generated: "scripts/sync-content.py from `xo doc std/term`; edit the doc comments in the Xo repo, not this file"
---
307 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

- const [`DEFAULT_SCROLLBACK`](#DEFAULT_SCROLLBACK)
- type [`Underline`](#Underline)
- type [`CellStyle`](#CellStyle)
  - method [`CellStyle.term_style`](#CellStyle.term_style)
- type [`Link`](#Link)
- type [`Cell`](#Cell)
- type [`CursorShape`](#CursorShape)
- type [`Cursor`](#Cursor)
- type [`Event`](#Event)
- type [`Emulator`](#Emulator)
  - method [`Emulator.write`](#Emulator.write)
  - method [`Emulator.replies`](#Emulator.replies)
  - method [`Emulator.set_events`](#Emulator.set_events)
  - method [`Emulator.events`](#Emulator.events)
  - method [`Emulator.resize`](#Emulator.resize)
  - method [`Emulator.rows`](#Emulator.rows)
  - method [`Emulator.cols`](#Emulator.cols)
  - method [`Emulator.text`](#Emulator.text)
  - method [`Emulator.render`](#Emulator.render)
  - method [`Emulator.cell`](#Emulator.cell)
  - method [`Emulator.cursor`](#Emulator.cursor)
  - method [`Emulator.alt_screen`](#Emulator.alt_screen)
  - method [`Emulator.title`](#Emulator.title)
  - method [`Emulator.set_scrollback`](#Emulator.set_scrollback)
  - method [`Emulator.scrollback_len`](#Emulator.scrollback_len)
  - method [`Emulator.scrollback_text`](#Emulator.scrollback_text)
  - method [`Emulator.scrollback_render`](#Emulator.scrollback_render)
  - method [`Emulator.scrollback_cell`](#Emulator.scrollback_cell)
  - method [`Emulator.scrollback_texts`](#Emulator.scrollback_texts)
  - method [`Emulator.clear_scrollback`](#Emulator.clear_scrollback)
  - method [`Emulator.send`](#Emulator.send)
  - method [`Emulator.send_text`](#Emulator.send_text)
  - method [`Emulator.set_default_colors`](#Emulator.set_default_colors)
  - method [`Emulator.set_palette`](#Emulator.set_palette)
  - method [`Emulator.draw`](#Emulator.draw)
- fn [`new`](#new)

## Constants

### DEFAULT_SCROLLBACK {#DEFAULT_SCROLLBACK}

```xo
pub const DEFAULT_SCROLLBACK: Int = 10000
```

The scrollback lines kept when none is set (vt's
DefaultScrollbackSize).

[Source: `std/term/vt.xo:130`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L130)

## Types

### Underline {#Underline}

```xo
pub enum Underline {
  None
  Single
  Double
  Curly
  Dotted
  Dashed
} derive Eq, Display
```

How a cell's text is underlined (SGR 4 and 4:N).

[Source: `std/term/vt.xo:40`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L40)

### CellStyle {#CellStyle}

```xo
pub struct CellStyle {
  pub fg: term.Color = term.Color.Default
  pub bg: term.Color = term.Color.Default
  pub underline_color: term.Color = term.Color.Default
  pub underline: Underline = Underline.None
  pub bold: Bool = false
  pub dim: Bool = false
  pub italic: Bool = false
  pub blink: Bool = false
  pub rapid_blink: Bool = false
  pub reverse: Bool = false
  pub conceal: Bool = false
  pub strike: Bool = false
} derive Eq, Display
```

A cell's colors and attributes: std/term's Style and what a terminal
also keeps (an underline style and color, blink, conceal).

[Source: `std/term/vt.xo:51`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L51)

#### CellStyle.term_style {#CellStyle.term_style}

```xo
pub fn (s: CellStyle) term_style() -> term.Style
```

The term.Style closest to s, for drawing on a term.Screen: an
underline of any kind is `underline`, blink and conceal drop.

[Source: `std/term/vt.xo:68`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L68)

### Link {#Link}

```xo
pub struct Link {
  pub url: Str = ""
  pub params: Str = ""
} derive Eq, Display
```

An OSC 8 hyperlink; an empty url is none.

[Source: `std/term/vt.xo:73`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L73)

### Cell {#Cell}

```xo
pub struct Cell {
  pub text: Str = " "
  pub width: Int = 1
  pub style: CellStyle = CellStyle{}
  pub link: Link = Link{}
} derive Eq, Display
```

One column of the screen. A wide character's cell has width 2 and the
cell after it width 0 and empty text.

[Source: `std/term/vt.xo:80`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L80)

### CursorShape {#CursorShape}

```xo
pub enum CursorShape {
  Block
  Underline
  Bar
} derive Eq, Display
```

The cursor's shape (DECSCUSR).

[Source: `std/term/vt.xo:88`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L88)

### Cursor {#Cursor}

```xo
pub struct Cursor {
  pub row: Int = 0
  pub col: Int = 0
  pub hidden: Bool = false
  pub shape: CursorShape = CursorShape.Block
  pub blink: Bool = true
} derive Eq, Display
```

Where the cursor is (row and col from 0) and how it shows.

[Source: `std/term/vt.xo:95`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L95)

### Event {#Event}

```xo
pub enum Event {
  Bell
  Title(text: Str)
  IconName(text: Str)
  WorkingDirectory(url: Str)
  AltScreen(on: Bool)
  CursorVisible(on: Bool)
  CursorShape(shape: CursorShape, blink: Bool)
  ForegroundColor(c: term.Color?)
  BackgroundColor(c: term.Color?)
  CursorColor(c: term.Color?)
  Mode(n: Int, private: Bool, on: Bool)
} derive Eq, Display
```

What the program asked of the terminal, in the order it asked: vt's
callbacks as values, read with `events`.

[Source: `std/term/vt.xo:105`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L105)

### Emulator {#Emulator}

```xo
pub struct Emulator {}
```

A terminal of rows by cols: a screen, an alternate screen, a cursor,
modes, a scrollback, and the bytes it has to send back. A value: one
task owns it (vt's SafeEmulator, a mutex around it, has no port).

[Source: `std/term/vt.xo:135`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L135)

#### Emulator.write {#Emulator.write}

```xo
pub fn (var e: Emulator) write(b: Bytes)
```

Interpret b, the program's output: text, controls, and escape
sequences, any of them split across calls. A grapheme cluster at b's
end is drawn when b ends, as vt's Write does.

[Source: `std/term/vt.xo:184`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L184)

#### Emulator.replies {#Emulator.replies}

```xo
pub fn (var e: Emulator) replies() -> Bytes
```

The bytes the terminal sends to the program since the last call, in
order: replies to queries (device attributes, cursor position, colors,
modes) and what `send` or `send_text` encoded. vt's Read, without
blocking: empty when there is nothing. It interleaves program replies
and sent input; the caller drains it (vt's blocking Read is the back
pressure; nothing bounds this queue: decision 0828).

[Source: `std/term/vt.xo:192`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L192)

#### Emulator.set_events {#Emulator.set_events}

```xo
pub fn (var e: Emulator) set_events(on: Bool)
```

Turn event recording on (default off: nothing is queued while off).
While on, every event is kept in order until events() drains it
(decision 0828).

[Source: `std/term/vt.xo:201`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L201)

#### Emulator.events {#Emulator.events}

```xo
pub fn (var e: Emulator) events() -> List[Event]
```

The events since the last call, oldest first and empty while
set_events(true) has not been called (decision 0828).

[Source: `std/term/vt.xo:205`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L205)

#### Emulator.resize {#Emulator.resize}

```xo
pub fn (var e: Emulator) resize(rows: Int, cols: Int)
```

Change the size to rows by cols (each at least 1). Lines are not
reflowed (vt's Resize); rows that leave the top of the main screen go
to the scrollback.

[Source: `std/term/vt.xo:214`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L214)

#### Emulator.rows {#Emulator.rows}

```xo
pub fn (e: Emulator) rows() -> Int
```

[Source: `std/term/vt.xo:220`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L220)

#### Emulator.cols {#Emulator.cols}

```xo
pub fn (e: Emulator) cols() -> Int
```

[Source: `std/term/vt.xo:222`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L222)

#### Emulator.text {#Emulator.text}

```xo
pub fn (e: Emulator) text() -> Str
```

The screen as text: one line per row, joined by \n, trailing spaces of
each line and trailing empty lines dropped (vt's String).

[Source: `std/term/vt.xo:226`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L226)

#### Emulator.render {#Emulator.render}

```xo
pub fn (e: Emulator) render() -> Str
```

The screen as text with its styles and links as escape sequences (SGR
and OSC 8), one line per row (vt's Render).

[Source: `std/term/vt.xo:230`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L230)

#### Emulator.cell {#Emulator.cell}

```xo
pub fn (e: Emulator) cell(row: Int, col: Int) -> Cell?
```

The cell at row and col (from 0); None outside the screen.

[Source: `std/term/vt.xo:233`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L233)

#### Emulator.cursor {#Emulator.cursor}

```xo
pub fn (e: Emulator) cursor() -> Cursor
```

[Source: `std/term/vt.xo:240`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L240)

#### Emulator.alt_screen {#Emulator.alt_screen}

```xo
pub fn (e: Emulator) alt_screen() -> Bool
```

Whether the alternate screen is showing.

[Source: `std/term/vt.xo:247`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L247)

#### Emulator.title {#Emulator.title}

```xo
pub fn (e: Emulator) title() -> Str
```

The last title the program set (OSC 0 or 2); "" before any.

[Source: `std/term/vt.xo:250`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L250)

#### Emulator.set_scrollback {#Emulator.set_scrollback}

```xo
pub fn (var e: Emulator) set_scrollback(lines: Int)
```

Keep at most lines lines of scrollback (lines \<= 0 is
DEFAULT_SCROLLBACK, as vt), dropping the oldest beyond it.

[Source: `std/term/vt.xo:254`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L254)

#### Emulator.scrollback_len {#Emulator.scrollback_len}

```xo
pub fn (e: Emulator) scrollback_len() -> Int
```

The scrollback's lines, oldest first.

[Source: `std/term/vt.xo:261`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L261)

#### Emulator.scrollback_text {#Emulator.scrollback_text}

```xo
pub fn (e: Emulator) scrollback_text(i: Int) -> Str
```

Scrollback line i (from 0, the oldest) as text, trailing spaces
dropped; "" outside.

[Source: `std/term/vt.xo:265`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L265)

#### Emulator.scrollback_render {#Emulator.scrollback_render}

```xo
pub fn (e: Emulator) scrollback_render(i: Int) -> Str
```

Scrollback line i with its styles and links as escape sequences.

[Source: `std/term/vt.xo:273`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L273)

#### Emulator.scrollback_cell {#Emulator.scrollback_cell}

```xo
pub fn (e: Emulator) scrollback_cell(i: Int, col: Int) -> Cell?
```

The cell at col of scrollback line i: a cell past the line's end is the
blank width-1 cell, as cell does; None for a negative col or a line
outside the scrollback.

[Source: `std/term/vt.xo:283`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L283)

#### Emulator.scrollback_texts {#Emulator.scrollback_texts}

```xo
pub fn (e: Emulator) scrollback_texts(from: Int, to: Int) -> List[Str]
```

Scrollback lines from (inclusive) to to (exclusive) as text, as
scrollback_text gives each; both clamped to the scrollback.

[Source: `std/term/vt.xo:295`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L295)

#### Emulator.clear_scrollback {#Emulator.clear_scrollback}

```xo
pub fn (var e: Emulator) clear_scrollback()
```

[Source: `std/term/vt.xo:310`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L310)

#### Emulator.send {#Emulator.send}

```xo
pub fn (var e: Emulator) send(k: term.Key)
```

Send k to the program, encoded as this terminal's modes ask (cursor
keys mode, keypad mode, bracketed paste for Key.Paste, the mouse
tracking and encoding for Key.Mouse, focus events for Key.Focus): the
bytes go to `replies`. decode_key's inverse; nothing for a key the
modes do not report. vt's SendKey, SendText, Paste, SendMouse, Focus
and Blur.

[Source: `std/term/vt.xo:318`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L318)

#### Emulator.send_text {#Emulator.send_text}

```xo
pub fn (var e: Emulator) send_text(text: Str)
```

Send text as typed, unbracketed (vt's SendText).

[Source: `std/term/vt.xo:321`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L321)

#### Emulator.set_default_colors {#Emulator.set_default_colors}

```xo
pub fn (var e: Emulator) set_default_colors(fg: term.Color, bg: term.Color, cursor: term.Color)
```

The default foreground, background and cursor colors, which OSC 10,
11 and 12 queries answer and their resets restore.

[Source: `std/term/vt.xo:325`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L325)

#### Emulator.set_palette {#Emulator.set_palette}

```xo
pub fn (var e: Emulator) set_palette(n: Int, c: term.Color)
```

Palette entry n (0 to 255), which OSC 4 queries answer.

[Source: `std/term/vt.xo:332`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L332)

#### Emulator.draw {#Emulator.draw}

```xo
pub fn (e: Emulator) draw(s: term.Screen, top: Int, left: Int) -> term.Screen
```

s with the emulator's screen drawn at row top and col left, clipped to
s (vt's Draw onto a std/term cell buffer): each cell's text and
term_style.

[Source: `std/term/vt.xo:341`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L341)

## Functions

### new {#new}

```xo
pub fn new(rows: Int, cols: Int) -> Emulator
```

A blank terminal of rows by cols (each at least 1), with
DEFAULT_SCROLLBACK lines of scrollback. vt.NewEmulator(w, h): the
arguments are rows first, as term.new_screen.

[Source: `std/term/vt.xo:175`](https://github.com/xo-lang/xo/blob/main/std/term/vt.xo#L175)
