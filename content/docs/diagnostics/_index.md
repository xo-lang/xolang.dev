---
title: "Diagnostic codes"
description: "Every XOnnnn code the xo toolchain reports, with an example and a fix."
weight: 40
generated: "scripts/sync-content.py; edit the source, not this file"
---
Every problem `xo check` reports has a stable code. A code never changes
meaning; new problems get new codes. `xo check --json` reports them as
JSON with notes and machine applicable fixes, and `xo explain <code>`
prints the explanation below in a terminal.

| Code | Severity | Phase | Meaning |
|---|---|---|---|
| [`XO0101`](xo0101/) | error | checker | name breaks the enforced naming rules (core 1.5) |
| [`XO0110`](xo0110/) | error | checker | unused local binding or import (core 3.1) |
| [`XO0150`](xo0150/) | error | lexer | character that cannot start any token |
| [`XO0151`](xo0151/) | error | lexer | string, raw string, bytes, or triple quoted string not closed |
| [`XO0152`](xo0152/) | error | lexer | rune literal that is empty, unterminated, or holds more than one character |
| [`XO0153`](xo0153/) | error | lexer | unknown or malformed escape sequence |
| [`XO0154`](xo0154/) | error | lexer | bad digit, misplaced `_`, missing digits, or out of range integer |
| [`XO0155`](xo0155/) | error | lexer | unknown duration unit, fractional or non decimal duration |
| [`XO0156`](xo0156/) | error | lexer | `${` without a matching `}` in the same string |
| [`XO0157`](xo0157/) | error | lexer | `${}` with no expression |
| [`XO0158`](xo0158/) | error | lexer | `use` not followed by a valid import path |
| [`XO0160`](xo0160/) | error | parser, checker | a token that does not fit the grammar here; the checker reports a struct literal's field written `name` alone or its `..`, or a list literal's `..`, which only a destructuring assignment's target takes (decision 0538) |
| [`XO0161`](xo0161/) | error | parser | list element followed by a newline instead of a comma (core 1.3) |
| [`XO0162`](xo0162/) | error | parser | `else` must be on the line of the closing brace (core 1.3) |
| [`XO0163`](xo0163/) | error | parser | unparenthesized struct literal in a condition (core 1.4) |
| [`XO0164`](xo0164/) | error | parser | `(`, `[`, or `{` not closed before end of file |
| [`XO0165`](xo0165/) | error | parser | syntax that is not a pattern (core 3.5) |
| [`XO0166`](xo0166/) | error | parser | `while cond` used as an expression; only `while { }` is one |
| [`XO0167`](xo0167/) | error | parser | top level declaration (fn, struct, const, ...) inside a block |
| [`XO0168`](xo0168/) | error | parser | statement (let, expression, ...) at top level |
| [`XO0169`](xo0169/) | error | parser | match or select arms separated by `,` instead of newlines |
| [`XO0170`](xo0170/) | error | parser, checker | several effects in a function type must be parenthesized (core 15); the checker reports it inside type arguments, where only the arity tells a second effect from a type argument (decision 0438) |
| [`XO0171`](xo0171/) | error | parser | `..` used more than once or not last in pattern fields |
| [`XO0172`](xo0172/) | error | parser | function declaration without a body |
| [`XO0173`](xo0173/) | error | parser | `use` after the first declaration (core 15: File) |
| [`XO0174`](xo0174/) | error | parser | bare `self` parameter outside an interface method signature |
| [`XO0175`](xo0175/) | error | parser | two statements or arms on one line |
| [`XO0176`](xo0176/) | error | parser | `pub` before something that cannot be exported |
| [`XO0177`](xo0177/) | error | parser | syntax from another language (Go, Rust, TypeScript, Python, Swift, Kotlin); names the habit and the Xo form (decision 0087) |
| [`XO0178`](xo0178/) | error | parser | a line starts with a binary operator (`\|\|`, `&&`, `+`, `==`, ...); end the previous line with it (core 1.3, decision 0136) |
| [`XO0180`](xo0180/) | error | parser, checker | a format spec in an interpolation (`${x:SPEC}`, core 1.6, decision 0617 A) that does not parse, or that the value's type does not take (a precision on an integer, `x` on a Float, `+` on text, `0` with an alignment); the note lists the spec forms |
| [`XO0179`](xo0179/) | error | parser | retired, never reported; was: `var` with a tuple or list pattern; decision 0384 allows `var PATTERN = e` (the code stays reserved) |
| [`XO0201`](xo0201/) | error | checker | Result value is never used (core 2.6) |
| [`XO0202`](xo0202/) | error | checker | error type does not convert to the enclosing error type (core 2.6) |
| [`XO0203`](xo0203/) | error | checker | success of a Result typed T must be written Ok(x) (core 2.6) |
| [`XO0204`](xo0204/) | error | checker | `?` on an Option in a function returning a Result (core 2.5) |
| [`XO0205`](xo0205/) | error | checker | `?` where the enclosing function cannot return the failure (core 2.5, 2.6) |
| [`XO0206`](xo0206/) | error | checker | `let _ =` discards a Result; use `.ignore_err("reason")` (core 2.6) |
| [`XO0207`](xo0207/) | warning | vet | method chain on the right of `??` starts at a literal, so it applies only to the default (core 15 precedence) |
| [`XO0208`](xo0208/) | note | vet | `.ignore_err("reason")` discards an error; listed with its reason for review (core 2.6) |
| [`XO0209`](xo0209/) | error | checker | an expression statement discards the result of a call that only computes it, such as `xs.reverse()` (core 2.6) |
| [`XO0210`](xo0210/) | error | SSA (after reference counting; `xo check` and builds) | a `MutBytes.with_bytes` function may keep its `Bytes` past the call: returns, stores, captures or sends it, a slice or `to_str` of it, or passes it to a function that takes it owned, an interface method or a function value (decision 0821 (c)); copy with `b.clone()` |
| [`XO0301`](xo0301/) | error | checker | match does not cover every case (core 2.3) |
| [`XO0302`](xo0302/) | error | checker | pattern does not fit the type of the matched value (core 3.5) |
| [`XO0303`](xo0303/) | error | checker | refutable pattern where an irrefutable one is required (core 3.5), and an assignment's list target other than `[..]` (core 5.2, decision 0538) |
| [`XO0304`](xo0304/) | error | checker | alternatives of an or pattern bind different names or types (core 3.5) |
| [`XO0305`](xo0305/) | warning | checker | `_` arm hides variants of an enum declared in this module (core 3.5) |
| [`XO0306`](xo0306/) | error | checker | match on an open enum of another package has no `_` arm for the variants its owner may add (core 2.3; a warning from 0.52 to 0.55, decision 0649) |
| [`XO0307`](xo0307/) | error | checker | `open` on an enum that is not `pub` (core 2.3, decision 0649) |
| [`XO0308`](xo0308/) | warning | vet | with `xo vet --open-enums`: a `_` arm on an open enum of another package hides variants the match does not name (Swift's `@unknown default`; decision 0649) |
| [`XO0401`](xo0401/) | error | checker | value of the wrong type; only three implicit conversions exist (core 2.10) |
| [`XO0402`](xo0402/) | error | checker | type arguments cannot be inferred (core 2.7) |
| [`XO0403`](xo0403/) | error | checker | wrong arguments or fields: count, names, missing, or duplicates |
| [`XO0404`](xo0404/) | error | checker | type does not implement a required interface or constraint (core 2.4) |
| [`XO0405`](xo0405/) | error | checker | type cannot be inferred here; annotate it |
| [`XO0406`](xo0406/) | error | checker | operator, index, slice, or iteration not defined for the type |
| [`XO0407`](xo0407/) | error | checker | name used as the wrong kind of thing (a type as a value, a value that is not callable) |
| [`XO0408`](xo0408/) | error | checker | a block const initializer is not a compile time value (core 3.1) |
| [`XO0409`](xo0409/) | error | checker | invalid explicit conversion (core 2.1) |
| [`XO0410`](xo0410/) | error | checker | reading a Map by index; use `get` or `get_or_fault` (core 3.6) |
| [`XO0411`](xo0411/) | error | checker | two fields have one wire key under a derive the struct has (core 2.2, decision 0277) |
| [`XO0412`](xo0412/) | error | checker | empty wire name, `as ""` (core 2.2) |
| [`XO0413`](xo0413/) | error | checker | unknown derive argument or `case:`, `match:` or `tag_rule:` value, a `tag:` that is not an unsigned integer, a `tag_rule:` without `tag:`, or an argument on a derive that takes none (core 2.2) |
| [`XO0414`](xo0414/) | warning | checker | a wire name on a struct with no derive that maps fields to keys (core 2.2) |
| [`XO0415`](xo0415/) | error | checker | a top-level constant's initializer performs an effect (core 3.1, decision 0332) |
| [`XO0416`](xo0416/) | error | checker | a constant's value holds a handle (`Mutex`, `Chan`, `Atomic`, `Task`, a file) (core 3.1, decision 0332) |
| [`XO0420`](xo0420/) | error | checker | constant std/time layout is invalid: unknown field, bad field form, or stray brace (std.md 13.3) |
| [`XO0443`](xo0443/) | error | checker | a constant byte argument has the wrong length for a std function that needs exactly N bytes (`random.seeded`'s 32 byte seed); the run time check stays |
| [`XO0421`](xo0421/) | error | checker | integer literal does not fit the integer type it takes in context (1.6) |
| [`XO0422`](xo0422/) | error | checker | unknown or repeated wire name option; the options are `omitempty` and `string` (core 2.2, decisions 0309, 0555); for `derive Proto`, a bad field number, a repeated number or an unknown option (decision 0530); for `derive Cbor(tag:)`, a tag number CBOR fixes (0 to 3, 55799; decision 0665) |
| [`XO0423`](xo0423/) | error | checker | a field has two wire strings for one format (`json "a" json "b"`) (core 2.2, decision 0315) |
| [`XO0424`](xo0424/) | error | checker | a format's wire string (`json`, `sql`, `xml`) on a struct that does not derive that format (core 2.2, decision 0315) |
| [`XO0425`](xo0425/) | error | checker | a field type, a type parameter list, or a nested struct that `derive Xml` cannot map (core 2.9, decision 0315) |
| [`XO0426`](xo0426/) | error | checker | a bad `xml` wire string: an unknown or unsupported option, `attr` with a path, `chardata` or `attr` on a type that cannot hold it (core 2.9, decision 0315) |
| [`XO0427`](xo0427/) | error | checker | `xml.encode_value` or `xml.decode` of a type parameter instead of a concrete struct (core 2.9, decision 0315) |
| [`XO0428`](xo0428/) | error | checker | two variants of a valued enum have the same value (core 2.3, decision 0269) |
| [`XO0429`](xo0429/) | error | checker | an invalid valued enum: a value type other than `Int` or `Str`, a value on an enum with no value type, a variant with fields, type parameters, or a value that is not a constant of the value type (core 2.3, decision 0269) |
| [`XO0430`](xo0430/) | error | checker | a pattern name spelled like a constant (upper case) that is neither a `const` in scope nor a variant: a misspelled constant pattern (core 3.5, decision 0269) |
| [`XO0431`](xo0431/) | error | checker | a variant of an internally tagged enum (`derive Json(tag: "type")` without `content:`) whose payload is not an object: one field that is not a struct (core 2.3, decision 0478) |
| [`XO0432`](xo0432/) | error | checker | `derive Json(via: P, to: f, from: g)` whose `to:` or `from:` names no non generic, non method function of the type's module (core 2.3, decision 0478) |
| [`XO0433`](xo0433/) | error | checker | a mistyped `to:` or `from:` of `derive Json(via: ...)`: `to` must be `fn(T) -> P` with no error, `from` `fn(P) -> T ! E` with E implementing Display (core 2.3, decision 0478) |
| [`XO0434`](xo0434/) | error | checker | a variant with fields in a valued enum that is not its catch-all: the catch-all is the last variant, with one field of the value type and no value (core 2.3, decision 0493) |
| [`XO0435`](xo0435/) | error | checker | a valued enum's catch-all built from a constant that a named variant has (`StorageClass.Unknown("STANDARD")`): a second spelling of that variant, unequal to it (core 2.3, decision 0493) |
| [`XO0436`](xo0436/) | error | checker | `for` over a type with `next()` whose `?` does not match it: `for x in v` where `next()` can fail (write `for x? in v`), `for x? in v` where it cannot or over a builtin iteration, or a `next()` that does not return `T?` (core 3.5, decision 0494) |
| [`XO0437`](xo0437/) | error | checker | the `string` wire option on a field that is not a Bool, integer, float or Str, or an Option of one (core 2.2, decision 0555) |
| [`XO0438`](xo0438/) | warning | checker | an argument of a `log.debug`, `log.info`, `log.warn` or `log.error` call (or a Logger's) performs an effect other than `log`; it runs only when the record is at or above the configured level (decision 0558, std.md 6) |
| [`XO0440`](xo0440/) | error | checker | a field left out of a derive with `-` (decision 0622) has no default and its type no zero value (a struct, an enum, a function); add a default, or write `-,` for the key `-` (core 2.2) |
| [`XO0441`](xo0441/) | error | checker | a `server` field (decision 0719) has no default: a client's copy of the value holds the default in its place |
| [`XO0442`](xo0442/) | error | checker | a value converts to an interface with a generic method (one with type parameters of its own), or such a method is called through a value of it: the interface is a generic bound only (decision 0768) |
| [`XO0439`](xo0439/) | error | checker | a type's `var` method where an interface's method of its name takes a plain `self`: the type does not implement the interface, since a call through it would lose the update; declare the interface method `var self` or make the method plain (core 2.4, decision 0613) |
| [`XO0501`](xo0501/) | error | checker | var method called on a non var binding (core 3.4) |
| [`XO0502`](xo0502/) | error | checker | assignment to an immutable binding, to a captured variable, or to an element of `Bytes` (core 5.2, 3.3) |
| [`XO0503`](xo0503/) | error | checker | one variable or overlapping places passed to two `var` parameters of one call (core 5.2, decision 0111) |
| [`XO0510`](xo0510/) | error | checker | use of a moved Buf, StrBuilder, BytesBuilder, or std move only handle (core 5.3) |
| [`XO0520`](xo0520/) | error | checker | mutation of a copied or stored collection element is never written back (core 5.2) |
| [`XO0530`](xo0530/) | warning | vet | binding the payload of a field shares every heap field of a large value (decision 0263) |
| [`XO0531`](xo0531/) | warning | vet | a large parameter is only stored while each caller passes its last use, so its heap fields are shared and dropped again (decision 0263) |
| [`XO0532`](xo0532/) | note | vet | a Map value read into a `var`, changed, and stored back; `Map.update` does it in one lookup (decision 0266) |
| [`XO0534`](xo0534/) | note | vet | a task captures a value with many heap fields (32 or more), sharing each at the spawn (core 5.1, decision 0294) |
| [`XO0535`](xo0535/) | note | vet | `${x.debug()}` in a string, which `${x:?}` writes shorter; its fix rewrites it (core 1.6, decision 0296) |
| [`XO0536`](xo0536/) | note | vet | a collection copied out of a list element, changed, and stored back, so its first change copies all of it; change the element in place (core 5.1, decision 0294) |
| [`XO0537`](xo0537/) | warning | vet | retired, never reported; was: a by value receiver read before an argument that changes it; decision 0326 defines that order, so the check is gone (the code stays reserved) |
| [`XO0538`](xo0538/) | warning | vet | a `var` local written after a closure that reads it was created and before the closure is used: the closure keeps the value from its creation (core 5.1) |
| [`XO0539`](xo0539/) | error | checker | a destructuring assignment names the same place twice (core 5.2, decision 0536) |
| [`XO0540`](xo0540/) | warning | checker | a `Mutex.with` closure writes its `var` value, then a path returns `Err`, which undoes the write (core 5.4) |
| [`XO0541`](xo0541/) | warning | vet | a slice of a `raw.bytes_buf` buffer that a loop reads into again is kept past the iteration (pushed, stored outside the loop, returned) without `.clone()`: the next read changes it (decision 0330 views) |
| [`XO0542`](xo0542/) | warning | vet | `x ?? lit <op> z`: an operator binding tighter than `??` after a literal default applies only to the default (`x ?? (lit <op> z)`); `(x ?? lit) <op> z` is likely meant (core 15 precedence) |
| [`XO0543`](xo0543/) | error | checker | an argument of a `var` parameter needs an implicit conversion (a value to an interface, Some wrapping): the place must have the parameter's type (core 5.2) |
| [`XO0601`](xo0601/) | error | checker | name does not resolve (core 4.3) |
| [`XO0602`](xo0602/) | error | checker | import path does not yield a valid local name (core 4.1) |
| [`XO0603`](xo0603/) | error | checker | name declared twice in one scope, or a predeclared name redefined (core 3.1, 1.4) |
| [`XO0604`](xo0604/) | error | checker | cyclic package imports (core 4.1) |
| [`XO0605`](xo0605/) | error | checker | name is not `pub` in its module, a field of a std struct documented `@internal` outside std (decision 0440), or the std type is an opaque handle (core 1.5) |
| [`XO0606`](xo0606/) | error | checker | method declared outside the module of its type (core 3.4) |
| [`XO0607`](xo0607/) | error | checker | `break` or `continue` outside a loop, or an unknown label (core 3.5) |
| [`XO0608`](xo0608/) | error | checker | two C ABI export modules of the native std (std/native/llrt/cabi*.xo) define the same function name, one symbol `xo_x_<name>` (decision 0207) |
| [`XO0609`](xo0609/) | error | checker | a merged std module calls an intrinsic of native/rt that is not portable (decision 0597: only `rt.cast`) |
| [`XO0610`](xo0610/) | error | checker | a program's `main` takes parameters other than one `Os`, returns something other than `()` or `ExitCode`, or has type parameters (core 2.6, 6.3) |
| [`XO0611`](xo0611/) | error | checker | `ExitCode(n)` of a constant outside 0 to 255 (core 2.6, decision 0826) |
| [`XO0701`](xo0701/) | error | checker | effect performed outside the declared set, including `sync` for a closure that captures shared state (core 6.1, 6.2) |
| [`XO0702`](xo0702/) | error | checker | unknown effect label (core 6.1) |
| [`XO0703`](xo0703/) | warning | vet | effect declared in `uses` is never performed (core 6.2) |
| [`XO0704`](xo0704/) | error | checker | the function given to `crypto.with_data_independent_timing` can park or yield (decision 0656) |
| [`XO0801`](xo0801/) | error | checker | child or group task error does not convert to the enclosing error type (core 7.1) |
| [`XO0802`](xo0802/) | error | checker | scope handle, or a value containing a task group, escapes its scope (core 7.1) |
| [`XO0803`](xo0803/) | error | checker | task started without a scope handle (core 7.1) |
| [`XO0804`](xo0804/) | warning | checker | value read in one `Mutex.with` is written back in a later one (core 5.4); `// xo:allow XO0804 <reason>` on the line or above it allows one |
| [`XO0900`](xo0900/) | warning | checker | typed hole report (core 3.7) |
| [`XO0901`](xo0901/) | warning | vet | `dbg(...)` left in code (core 11.4) |
| [`XO0902`](xo0902/) | warning | vet | `tls.Verify.None`: a TLS client that checks no certificate (std.md 27, decision 0281) |
| [`XO0903`](xo0903/) | warning | vet | the error of a filesystem, network, or process call turned into a default (`.ok() ?? d`, or `Err(_) => <empty>` with no NotFound arm), so a transient error gives a smaller answer instead of an error; `// xo:allow XO0903 <reason>` on the line or above it allows one |
| [`XO0906`](xo0906/) | note | vet | a `match` that only unwraps an Option or a Result or leaves, which `x ?? return v` (`r ?? e => return v`) writes in one line (core 2.5, 2.6, decision 0321) |
| [`XO0907`](xo0907/) | note | vet --cost | a loop that copies every entry of a map before it starts (a log-mode map through a forked view, or a body the in-place walk does not take; decision 0327) |
| [`XO0908`](xo0908/) | note | vet --cost | in a loop, an element of a collection made outside it is counted up and down each iteration (passed to a function value whose result has its type, which takes it), or a prelude method hands each element holding heap memory to such a function value (`map`, `filter`, `find`, `any`, `all`, `fold` of a List, Map, or Set; decisions 0327, 0337) |
| [`XO0909`](xo0909/) | note | vet --cost | a list update in a loop that copies the whole list every iteration: the list is also kept in the same iteration (stored, captured, or a name used after the update), so it is shared when the update runs (decision 0327) |
| [`XO0910`](xo0910/) | note | vet --cost | a value over 8 words copied where the source shows no copy: captured by a closure, or, in a loop or in a function called from one, an element of a collection wrapped whole in an Option or enum value (decision 0327) |
| [`XO0911`](xo0911/) | note | vet --cost | a view of a parameter's text or bytes (a slice, trim or cut made in a loop, or an element of its split or lines) stored in a field or a returned collection keeps the whole input alive; `clone()` it (decision 0330) |
| [`XO0912`](xo0912/) | warning | vet | retired in 0.34.0 (no longer reported): `u.0`, the pattern `uuid.Uuid(p)`, or `uuid.Uuid(s)` on a `uuid.Uuid` was deprecated in 0.33.0; a `uuid.Uuid` is now two Ints and those uses are type errors (std.md 24, decision 0387) |
| [`XO0913`](xo0913/) | note | vet --cost | in a loop, a slice of a Str or Bytes read only by index, length or equality: each iteration makes a view (a range check, a count and a drop); read the whole by offsets (knowledgebase/std-performance-guide.md) |
| [`XO0914`](xo0914/) | note | vet --cost | in a loop, a List of at most 8 elements made and only filled and read in the iteration: an allocation and a free every iteration; keep the values in locals or reuse one list made before the loop (knowledgebase/std-performance-guide.md) |
| [`XO0915`](xo0915/) | warning | vet --cost | a raw address (`raw.data`, `raw.bytes_addr`, `rt.obj_addr`, std internals) used after its value was released in the same block: a value is released at its last use, even inside the arguments of the call that takes its address, so the call reads freed memory; keep it alive with `raw.alive` or `raw.alive_str` after the last access (gotchas/raw-address-outlives-bytes.md) |
| [`XO0916`](xo0916/) | warning | vet | `time.format` or `time.parse` called with a layout that is a compile time string (a literal, a constant, or a `+` of them): each call parses the layout text again (5.4 and 4.7 of Go's wall), where a `const Layout` made with `time.layout` is parsed once (2.0 and 1.9); a layout built at run time is not reported, and `// xo:allow XO0916 REASON` silences a cold call (decision 0464) |
| [`XO0917`](xo0917/) | warning | vet | a valued enum's catch-all built directly from a run time value (`StorageClass.Unknown(s)`): a value a named variant has would become a second spelling of it; `E.from(s)` picks the named variant (decision 0493) |
| [`XO0904`](xo0904/) | warning | vet | a file an embed constant embeds is ignored or untracked by git, so a build of a clean checkout embeds something else or fails (decision 0304) |
| [`XO0918`](xo0918/) | note | vet | a tuple let whose names are only stored, in order, into other places: one destructuring assignment `(a, b) = e` says it (decision 0536, 0653) |
| [`XO0919`](xo0919/) | note | vet --cost | a struct element copied out of a List in a loop, or in a function called from one, only to read its fields, counting two or more of its heap fields up and down each time; read the fields in place (`xs[i].field`) or pass the index (knowledgebase/std-performance-guide.md) |
| [`XO0920`](xo0920/) | note | vet --cost | in a loop over a parameter's text or bytes, a builder push of one byte or rune from its elements in a function that appends no run: a runtime call per element; append runs of the source that stay as they are (knowledgebase/std-performance-guide.md) |
| [`XO0921`](xo0921/) | note | vet --cost | a List of constants, only read, made in a loop or in a function called from one: an allocation, a push per element and a free each time; make it a top level `const`, made once (knowledgebase/std-performance-guide.md) |
| [`XO0922`](xo0922/) | note | vet | std/json's `encode` output (`encode`, `encode_str`, `encode_indent`, `encode_indent_str`) in a function that writes a `<script` literal, not passed through `json.html_escape`: a value holding `</script>` closes the element (std 5) |
| [`XO0923`](xo0923/) | warning | vet | Int `+`, `-`, `*` or `<<` (or the assignment forms) on a value decoded from input (a byte of a Bytes or region.Region, a `get_`/`read_` u16 to u64 reader, a varint) that can reach 64 bits, in a function with no `if` comparing that value: a hostile input faults the program (section 8) instead of returning an error; `checked_*` or a bound first, or `// xo:allow XO0923 REASON` (decision 0761) |
| [`XO0924`](xo0924/) | warning | vet | retired before any release (0.57 development, task #1106): the png and jpeg image type deprecation it reported is `XO0925` from the types' `// xo:deprecated` markers (decision 0775) |
| [`XO0925`](xo0925/) | warning | checker | a name marked `// xo:deprecated` by the module that declares it (a function, type, constant, field, variant, or the module) used from another module, outside a deprecated declaration; xo build prints at most three per name and a count; the JSON carries `deprecated_since` and `use`; `xo fix` rewrites a `use =` or `use inline` mark (decision 0775) |
| [`XO0926`](xo0926/) | error | checker | an `// xo:deprecated` or `// xo:removed` marker that does not read, marks no declaration, names a `use` target the file cannot reach, asks `use inline` of what is not a one expression function, or (std) gives a SINCE later than the minor after std/VERSION (decision 0775) |
| [`XO0927`](xo0927/) | warning | vet | a `while` loop whose condition reads locals and calls nothing, with no `bound`, whose body never changes any of those locals (an assignment, a `var` method, a `var` argument) and cannot leave the loop (no break, return, `?`, or call that never returns): once the condition holds the loop never ends; `// xo:allow XO0927 REASON` keeps one (task #1189) |
| [`XO0928`](xo0928/) | warning | vet | a function that calls itself on every path through its body before it can return (an `if` with the call in both branches, a `match` with it in every arm; not in a loop body, a closure, or the right side of `&&`, `\|\|` or `??`): no call returns and the stack overflows; `// xo:allow XO0928 REASON` keeps one (task #1189) |
| [`XO0929`](xo0929/) | warning | vet | `Db.exec`, `Db.query` or `Db.query_row` of std/sql given a compile time string whose first statement (after spaces and `--` or `/* */` comments, any case) is `BEGIN`, `START TRANSACTION` or `SET autocommit = 0`: the pool closes a connection given back inside a transaction (task #1806), so the transaction ends with the call; use `Db.begin` or `Db.conn` (`Tx` and `Conn` are not reported; owner decision xw #815 C, task #1848) |
| [`XO0930`](xo0930/) | note | vet --cost | a `Mutex.with` closure that can return `Err` or be canceled at a wait (5.4) while its value holds a Bytes, List or Map: it keeps the value it was given, so its first write to that collection copies it on every call; do the waits and the fallible work outside `with` |
| [`XO0931`](xo0931/) | note | vet | a `while true`, `while { }` or `for _ in RANGE` loop whose body is only a match with an arm that only breaks (`None`, `Err`, `_`) and a `Some` or `Ok` arm with the work: write `while let PATTERN = EXPR { work }` (3.5); on a range the note says the range also caps the drain |
| [`XO1001`](xo1001/) | error | reserved | `std/sys/<os>` used outside the matching target arm (core 12.2) |
| [`XO1101`](xo1101/) | error | checker | Go package cannot be bound (not found, does not build, main package, or binding error) (retired in 0.56 with `use go`, decision 0746) |
| [`XO1102`](xo1102/) | error | checker | Go name exists but its signature does not map to Xo, so the binding skipped it (retired in 0.56 with `use go`, decision 0746) |
| [`XO1103`](xo1103/) | note | vet | per module report of `use go` packages and the functions that perform `go` (decision 0041) (retired in 0.56 with `use go`, decision 0746) |
| [`XO1104`](xo1104/) | error | checker | C header cannot be bound (not found, clang cannot read it, a `link` file is missing, or an unknown effect in its `uses`) |
| [`XO1105`](xo1105/) | error | checker | C function exists in the header but its signature does not map to Xo, so the binding skipped it |
| [`XO1106`](xo1106/) | error | checker | a value with no Go value passed to Go as `any`: `go.any(x)`'s argument or an element of a list literal for a `...any` parameter (decision 0412) (retired in 0.56 with `use go`, decision 0746) |
| [`XO1107`](xo1107/) | warning | checker | a List, Map or Set given to a Go function as `any` (`go.any(xs)` for an `any` parameter, or an element of a `...any` list): Go receives a copy, so a change it makes is not seen; not for a function compiler/check/goreads.xo lists as only reading, nor with `// xo:allow XO1107 <reason>` (core 4.4, decision 0491) (retired in 0.56 with `use go`, decision 0746) |
| [`XO1108`](xo1108/) | error | checker | `use go`, removed in 0.56 (decision 0746 stage 2): port the package to Xo, run it as a separate program or a service, or use a C library with `use c` (4.4) |
| [`XO1109`](xo1109/) | error | checker | a `fails` clause of `use c` names a function the header does not declare, or one whose result it cannot test (void, floating point, or unsigned or a pointer for `on negative`) (decision 0748 part 4) |
| [`XO1112`](xo1112/) | error | checker | a `nullable` clause of `use c` names a function the header does not declare, a position past its parameters, or a parameter that is not a pointer to a flat struct (xw decision #575 on ADR 0748) |
| [`XO1110`](xo1110/) | error | checker | an `in` clause of `use c` names a function the header does not declare, a position past its parameters, or a parameter that is not a pointer (decision 0748 part 7) |
| [`XO1201`](xo1201/) | error | no GC check | construct, std API, or effect not available on the native backends (arm64, amd64, LLVM); planned or impossible |
| [`XO1202`](xo1202/) | error | native build | internal compiler error: an expression the checker recorded no type for reached the native build (a compiler bug; the build stops at its position instead of faulting) |
| [`XO1301`](xo1301/) | error | modules | malformed xo.mod require or deny line, xo.lock, or xo.work line, or a deny rule naming a package that does not exist (core 4.2, 4.3) |
| [`XO1302`](xo1302/) | error | modules | module version cannot be fetched from git or a module proxy (XO_PROXY): repository, tag, or version missing, or its xo.mod declares another path |
| [`XO1303`](xo1303/) | error | modules | module version is not in the module cache and the build is offline (XO_OFFLINE, --offline) |
| [`XO1304`](xo1304/) | error | modules | module tree does not match its xo.lock content hash (core 4.3) |
| [`XO1305`](xo1305/) | error | modules | xo.lock has no hash for a module version the build uses; run `xo mod tidy` |
| [`XO1306`](xo1306/) | error | checker | import of a package from a module that xo.mod does not require |
| [`XO1307`](xo1307/) | error | modules | vendor/ does not match xo.mod; run `xo vendor` |
| [`XO1308`](xo1308/) | error | build | release build (`xo build --release`, or `--ci`) while an xo.work workspace overrides required modules |
| [`XO1309`](xo1309/) | error | checker | call into a dependency performs an effect above its ceiling (`require ... uses ...` in xo.mod, `use ... uses ...` in xo.work) |
| [`XO1310`](xo1310/) | error | publish | `xo publish`: a minor or patch release removes or changes an export, or adds an effect to one |
| [`XO1311`](xo1311/) | error | publish | `xo publish`: the release cannot be made (not in a git repository, a subdirectory module path not ending in its directory, uncommitted changes, tag exists, version not above the last, wrong /vN path) |
| [`XO1312`](xo1312/) | error | checker | `use` of a package that a `deny` rule of xo.mod forbids (decision 0095) |
| [`XO1313`](xo1313/) | error | modules | a fetched module version disagrees with the checksum log (XO_SUMDB), or the log's signature or proofs do not verify (4.3, decision 0124) |
| [`XO1314`](xo1314/) | error | modules | the checksum log cannot be consulted, or XO_PROXY, XO_SUMDB, XO_NOPROXY, or XO_NOSUMDB is malformed (4.2, decisions 0124, 0126) |
| [`XO1315`](xo1315/) | note | checker | `edition 2026` in xo.mod (or `xo 2026` in xo.work) is the old name of `edition preview`; the fix rewrites it (13, decision 0155) |
| [`XO1316`](xo1316/) | error | checker, xo get | `use c` (and, until 0.56, `use go` of an impure Go package) in a required module without the consumer's `vouch` for that version (4.2, decision 0156) |
| [`XO1317`](xo1317/) | error | modules | a dependency's effects are wider than its `effects` line in xo.lock (4.3, decision 0156) |
| [`XO1318`](xo1318/) | error | modules | a module's tree cannot be read (an I/O error) for its content hash, the effect or escape hatch audit, or `xo mod tidy`'s import scan, so none of them answers from a partial tree (4.3, decision 0156) |
| [`XO1319`](xo1319/) | error | modules | a `use go` of a package outside Go's standard library whose Go module has no `require go` line in xo.mod (builds would follow its latest version); the fix adds the line with the version the binding resolved, and `xo mod tidy` adds it too (decision 0356) (retired in 0.56 with `use go`, decision 0746) |
| [`XO1320`](xo1320/) | error | modules | `xo mod tidy` with a `require go` pin whose go.sum hashes no binding has fetched yet (a fresh clone: .xo/gobind is not committed) and xo.lock does not hold: nothing is written; run `xo check` once, then tidy again (decision 0356) (retired in 0.56 with `use go`, decision 0746: tidy drops a `require go` line instead) |
| [`XO1321`](xo1321/) | error | modules | `xo vuln`: an entry of the vulnerability database affects this toolchain's version and the program imports a std module it names (or the toolchain itself); the fix is the first release that has the fix (decision 0647) |
| [`XO1322`](xo1322/) | error | modules | `xo vuln`: an entry of the vulnerability database affects a module version the program requires (xo.mod, xo.lock); the fix is the first version that has the fix (decision 0647) |
| [`XO1323`](xo1323/) | error | modules | `xo vuln`: the vulnerability database (`--db`, `$XO_VULNDB`, else https://vuln.xolang.org) cannot be read or is not OSV; exit 1, nothing is reported as safe (decision 0647) |
| [`XO1401`](xo1401/) | error | checker | allocation in a real-time function (literal, interpolation, `+` on Str or List, closure, growth method) |
| [`XO1402`](xo1402/) | error | checker | loop without a provable bound in a real-time function, or a `bound N` that is not a constant or is exceeded by a constant range |
| [`XO1403`](xo1403/) | error | checker | call in a real-time function of a function that is not real-time, a function value, or an interface method |
| [`XO1404`](xo1404/) | error | checker | recursion among real-time functions |
| [`XO1405`](xo1405/) | error | checker | blocking operation (channel, Mutex, scope, select, task) or capability effect in a real-time function |
| [`XO1406`](xo1406/) | error | checker | `CallSite.caller()` outside a function marked `uses caller` (in an unmarked function, at the top level, or in a closure; core 6.6, decision 0800) |
| [`XO1407`](xo1407/) | error | checker | a function marked `uses caller` named as a value (a function or method value): it is only called directly (core 6.6, decision 0800) |
| [`XO1501`](xo1501/) | error | build | `--stamp NAME=VALUE` names no `const NAME: Str = "..."` (a plain string literal) of the main module (decision 0165) |
| [`XO1502`](xo1502/) | error | build | the go command the Go backend runs (`$XO_GO`, else `go` on PATH) is older than Go 1.24, the oldest Go that builds generated programs and the runtime (decision 0176) Retired with the Go backend (decision 0746 stage 4): no build reports it. |
| [`XO1503`](xo1503/) | error | build | the Go backend finds no go command: `$XO_GO` is not an executable file, or there is no `go` on PATH; the native backends need none (decision 0176) Retired with the Go backend (decision 0746 stage 4): no build reports it. |
| [`XO1504`](xo1504/) | error | build | the program uses a std API the native runtime does not support on the build's target yet: reported by no build since stage 2 of decision 0197 (2026-10-12; stage 1 left out processes on Windows), and Windows builds default to the amd64 backend (decisions 0254, 0270); the message would name them, and the Go backend builds the program |
| [`XO1505`](xo1505/) | error | build | the LLVM backend's clang (`$XO_CLANG`, else `clang`, or `--cc`) is an LLVM clang older than 16, whose LLVM lacks llvm.threadlocal.address; Apple's clang (numbered apart) is not checked (gotchas/llvm-thread-local-constant.md) |
| [`XO1506`](xo1506/) | error | checker | `embed("...")` names no file, more than one for a `Str` or `Bytes` constant, a file that cannot be read, or more than an embed may hold (64 MiB each, 256 MiB a program; decision 0304) |
| [`XO1507`](xo1507/) | error | checker | an `embed` path leaves the module: absolute, `..`, `.`, an empty segment, or a symbolic link (decision 0304) |
| [`XO1508`](xo1508/) | error | checker | a `Str` embed constant's file is not valid UTF-8; declare it `Bytes` (decision 0304) |
| [`XO1509`](xo1509/) | error | checker | `embed` used other than as the initializer of a constant typed `Str`, `Bytes`, or `embed.Dir`, with one plain string literal (decision 0304) |
| [`XO1510`](xo1510/) | error | build | a function the native backends are about to generate disagrees with this build's definitions: a call's argument or result types, a closure, or a field or payload access do not match the callee or type (decision 0342: a stale cached piece, such as a front end body naming a helper this build defines otherwise, or, when it repeats with the cache off, a code generator bug such as a call resolved to the wrong method); rebuild with `XO_BACKEND_CACHE=off` and report it |
| [`XO1511`](xo1511/) | warning | checker | `read`, `read_text`, or `contains` on an `embed.Dir` constant, or a literal `.sub` of one, with a literal path it holds no file at; a key ending in the path is offered as a fix (decision 0304) |
| [`XO1512`](xo1512/) | error | build | under `XO_BACKEND_CACHE=verify`, a build, run, or test the run cache would have served differs from its rebuild, in the binary or in what the build printed: an input the entry does not list, or a build that is not reproducible (decision 0360) |
| [`XO1513`](xo1513/) | error | build | a command the WASI build of xo (`xo` built for wasip1/wasm) does not offer: it needs a process, a socket or a system tool that WASI preview1 does not have (`run`, `test`, `serve`, `get`, `build --backend=llvm`, ...); printed as `xo: COMMAND is not available in the WASI build`, exit status 2 (decision 0405) |
| [`XO1514`](xo1514/) | error | build | a program that calls `http.serve_component` built for wasip1/wasm, which `--backend=wasm` alone is; it builds with `--targets=wasip2/wasm` (decision 0447) |
| [`XO1515`](xo1515/) | error | build | a program built for wasip2/wasm reaches what its world does not have: processes, or files or sockets in a `wasi:http` component (a command has `wasi:filesystem` since 2026-11-02 and `wasi:sockets` since 2026-11-03); the message names the call and how it is reached (decision 0447); on wasip3/wasm also a program that is not a `wasi:http` component (stage 5) |
| [`XO1516`](xo1516/) | error | build | a program built for wasip2/wasm whose main never calls `http.serve_component` (decision 0447); no longer reported since stage 3 (2026-11-02), when such a program became a `wasi:cli/command` component |
| [`XO1517`](xo1517/) | error | build | a windows program's resource input that cannot be used: the `--versioninfo` JSON cannot be read or parsed, an `--icon` file cannot be read or is not an icon, a `--manifest` file cannot be read; the message carries goversioninfo's text (decision 0560) |
| [`XO1518`](xo1518/) | error | checker | a function's `as c "name"` clause breaks a C export rule: a method, not `pub fn`, generic, a `var` parameter, a Bool or function type parameter, more than 8 integer parameter words, a Bytes, Str, Bool or function type result, a name that is not a C identifier or starts with `xo_` (decision 0574) |
| [`XO1519`](xo1519/) | error | checker | `embed.build` breaks a rule: a target other than `wasip1/wasm`, a package outside the declaring module (or the declaring package itself), arguments that are not two plain string literals, a constant not typed `Bytes`, or an `embed.build` in a package that `embed.build` builds (decision 0663) |
| [`XO1522`](xo1522/) | error | checker | a kernel made by name (a `@kernel_new` call in a struct literal of a `@kernel_source` struct) that none of the struct's embedded kernel sources declares (decision 0770) |
| [`XO1523`](xo1523/) | error | checker | a `@kernel_call` call passes a number of buffers that is not the kernel's highest buffer slot plus one (more than it, when part of the list has an unknown length) (decision 0770) |
| [`XO1524`](xo1524/) | error | checker | a `@kernel_call` call passes fewer parameter words than the kernel reads (decision 0770) |
| [`XO1525`](xo1525/) | error | checker | a `@kernel_call` call whose kernel argument the checker cannot follow to the name it was made with, outside a `@kernel_unchecked` function (decision 0770) |
| [`XO1529`](xo1529/) | error | checker | a parameter word made by a `@kernel_word: uint` (or `float`) function is passed where the kernel's source reads the word as a float's bits (or an integer) (decision 0770) |
| [`XO1528`](xo1528/) | error | checker | a buffer whose field is tagged `@kernel_buf: const ...` is passed to a kernel slot the source declares without `const` (decision 0770) |
| [`XO1527`](xo1527/) | error | checker | a kernel name that two of a struct's `@kernel_source` files declare with different buffers or parameter words (decision 0770) |
| [`XO1526`](xo1526/) | error | checker | a buffer whose field is tagged `@kernel_buf: TYPE` is passed to a kernel slot of another element type (decision 0770 stage 2) |
| [`XO1530`](xo1530/) | error | checker | a tensor expression's static or symbolic dimension disagrees with the expected shape contract (`@shape`, `matmul`, `rmsnorm`, broadcast; decision 0794) |
| [`XO1531`](xo1531/) | error | checker | a tensor expression's rank differs from what a `@shape` contract or fixed-rank `std/ndarray` operation requires (decision 0794) |
| [`XO1533`](xo1533/) | error | build | `xo cover`: the coverage profile names a source file that is not under the directory (positional or `--dir=DIR`, default the working directory) or the std in use (decision 0808) |
| [`XO1532`](xo1532/) | error | checker | invalid static `reshape`, `permute`, axis index, or element count on a `std/ndarray` operation (decision 0794) |
| [`XO1521`](xo1521/) | error | build | a Linux program linked with no C library (no `use c`, decision 0206), built with the LLVM backend and `$XO_CLANG`, whose link adds an object (a clang wrapper's) that calls a symbol such a link does not define; found before the compile by a probe link through that clang, and names the object and the symbol (`XO_NOLIBC=0` links the C library) |
{.codes}
