---
title: "One todo app, built two ways in Xo: std/ui against a hand written front end"
date: 2026-12-03T10:00:00-05:00
description: "We built the same shared todo app with std/ui and with the traditional split of a JSON API and hand written HTML, CSS and JavaScript, then measured both in a real browser: lines of code, first load bytes, the time until a click shows, and server CPU."
---

Xo gives you two ways to put a web app in front of people. The
traditional way is a back end that speaks JSON and a front end of HTML,
CSS and JavaScript. Xo can embed that front end in the server binary
([decision 0304](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0304-embed-files.md)),
so the whole site is still one file to deploy. The other way is
`std/ui`: you write the model, the messages, `update` and `view` once in
Xo. The server runs them, and the same code built for WebAssembly runs
in the browser to show each change before the server confirms it.

To compare them we built one app, `examples/ui-todo`, and served it
three ways from the same Model and the same `todo.update`:

- **ui**: std/ui with its wasm client. The page is rendered on the
  server, and the browser runs `update` and `view` itself to predict
  each message.
- **thin**: the same server, with std/ui's runtime JavaScript only.
  Every message waits for the server's view.
- **split**: the traditional design. A static HTML, CSS and JavaScript
  front end written by hand, embedded and served by `http.file_server`,
  plus a JSON API and server-sent events. The browser renders the
  Model itself.

All figures below come from
[bench/results/ui-vs-split-2026-11-20.md](https://github.com/xo-lang/xo/blob/main/bench/results/ui-vs-split-2026-11-20.md).
They were measured on a Mac Studio in headless Chrome, with the server
and the browser on the same machine: 30 adds per site, then 30 more with
100 ms of latency added to every request, three rounds each.

## How much code

Both versions share the Model, the messages and `update`. Beyond that:

| | ui and thin | split |
|---|---|---|
| Rendering | `view` 28 lines of Xo, `app` 5 | `static/app.js` 57 lines of JavaScript, `static/index.html` 21 lines of HTML |
| Styles | `CSS` 19 lines (a Xo string) | `static/style.css` 16 lines |
| Server | `server/main.xo` 23 | `split/main.xo` 91 (the API, the event stream, a subscriber map) |
| Client build | `client/main.xo` 9 | none |
| Total | 84 lines, one language | 185 lines, four languages |

The line count is not the main difference. The split side's `app.js`
repeats `view` by hand: the message's JSON form and the Model's field
names are written twice, and nothing checks one against the other. A
renamed field in `todo.Model` is a compile error for ui and thin, and a
blank list for split.

## What the browser waits for

| | ui | thin | split |
|---|---|---|---|
| Add, until the todo is in the page, p50 / p95 ms, no added latency | 1.3 to 1.6 / 4.0 to 9.9 | 1.9 to 2.4 / 2.9 to 5.5 | 1.7 to 2.3 / 2.7 to 71.3 |
| Add, p50 / p95 ms, 100 ms added latency | 1.5 to 1.9 / 2.4 to 3.3 | 108.7 to 109.7 / 112.2 to 113.2 | 107.9 to 110.8 / 111.9 to 220.2 |

Ranges are the three rounds' lowest and highest. On a local connection
all three are fast. With 100 ms of latency, an add shows in 2 ms on ui
and in one round trip, about 109 ms, on thin and on split. Thin and
split are the same design for latency: both wait for the server's
answer. The wasm client does not wait for the network.

## What the browser downloads

| | ui | thin | split |
|---|---|---|---|
| Cold load, bytes on the wire | 106,025 in 6 requests | 11,685 in 4 | 4,410 in 5 |
| of which: page HTML | 2,415 | 2,231 | 807 |
| of which: script | ui.js 9,059; app.wasm 93,863 | ui.js 9,059 | app.js 2,297; style.css 1,130 |
| Todos in the HTML before any script runs | yes | yes | no (an empty `<ul>`) |

split is the smallest first load and ui the largest, with 94 KB of it
the wasm module. That module buys the latency above. Thin is the choice
when the first load matters more. std/ui gzips its runtime and the wasm
module; `http.file_server` sent split's files uncompressed, and gzip
would make them smaller still.

Only std/ui sends the rendered todos in the page HTML, which helps
search engines, readers without JavaScript, and a first paint before
scripts load. split's HTML is an empty list until `app.js` fetches the
state.

## What the server spends

Server CPU was not a difference at one viewer: all three spent 10 to 40
ms over a drive of 60 adds and three page loads. The server binary is
larger for std/ui (6,682,110 bytes against 4,917,601), because it embeds
the wasm client.

## A bug the comparison found

Adds sent back to back took 215 ms on thin at 100 ms latency: two round
trips. Each action made a second, redundant sync, because the live
channel's notice for the change arrived while the change's own sync was
in flight and queued another. The first sync's reply already carried
the new view. That was task #500, and std/ui's runtime no longer sends
the extra sync
([std/changes/ui.md](https://github.com/xo-lang/xo/blob/main/std/changes/ui.md)).

## Hosting

The traditional front end is static: `index.html` and `app.js` can go
on any static host or CDN, with only the API on a server, or stay
embedded in the binary as here. std/ui renders the page on the server
for each visit, so the page needs the Xo server. Its runtime and wasm
client are static, content-stamped files that a CDN can cache.

## Sign in

std/ui's `ui.host` takes an `auth` function that maps a request to a
user, and every message the client sends carries the user it returned.
`allow` and `redact` decide what each user may send and see, in the
same Xo as the rest of the app
([decision 0664](https://github.com/xo-lang/xo/blob/main/knowledgebase/decisions/0664-ui-authorization-redaction.md)).
The traditional server checks the session in each handler, or in one
middleware, and the JavaScript has to handle a 401 on every call.
Neither is hard; std/ui's is in one place.

## When to pick which

- **std/ui** when the app is mostly shared state with rules, when you
  want clicks to show at once even on a slow network, and when one
  language for the whole app, checked by one compiler, matters more
  than about 94 KB on the first visit. Use the thin client when the
  first load matters most.
- **A JSON API plus a page** when the front end is someone else's (a
  mobile app, a partner, a team that writes React), or when the page
  must be hosted as static files.

Both live in one Xo binary, and a site can use both: a std/ui app mounts
under a path prefix beside ordinary routes.

These are measurements of one small app at one viewer, on one machine.
What std/ui costs per viewer with many open pages is measured separately
in commit 6c37aa8c3 (1,000 viewers).
