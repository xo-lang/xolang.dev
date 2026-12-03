---
title: "HTTP services"
description: "Handlers return a Response or an error, a Router matches them to paths, middleware wraps them, and a Server puts them on the network."
weight: 4
---

`std/http` is the whole web stack: a router, middleware, a server with
HTTP/1.1, HTTP/2 and TLS, and a client. A handler is a plain function
from a `Request` to a `Response`, so most of a service is tested by
calling it, with no port and no network.

## Handlers and routing

{{% example "book/http-routes" %}}

- `r.handle("METHOD /path", f)` registers a handler. Without a method,
  any method matches; a `GET` route also answers `HEAD`.
- `{id:Int}` matches one path segment and must parse as an `Int`, or the
  router answers 400 before the handler runs; `req.param_int("id")` reads
  it. `{name}` takes any segment, `{rest...}` the rest of the path.
  `req.query("tag")` reads the query string.
- When two routes match, the more specific one wins, as in Go 1.22's
  `ServeMux`. Two routes that match the same requests are a fault when
  the second is registered, not a surprise at run time.
- `http.json(status, v)` writes any value that derives `Json`, and
  `req.json[T]()` reads one from the body.
- A handler may fail. When its error has `status()` and `display()`
  methods (the `StatusError` interface), the answer is that status with
  `{"error": display()}`; any other error is a 500 that says only
  `internal error` and is logged with its frames, so an internal message
  never reaches the client.
- A path with no route is 404, and a path whose routes take other
  methods is 405 with an `Allow` header. `r.not_found` and
  `r.method_not_allowed` replace those answers.
- The links live in a `Mutex`, so concurrent requests share them safely
  ([chapter 3](/docs/book/03-concurrency/)).
- `r.call(req)` runs a request through the router in process: the tests
  and `main` above never open a socket.

## Middleware and mounted routers

{{% example "book/http-middleware" %}}

- A middleware is a function of the request and `next`, the rest of the
  chain. It can answer without calling `next`, change the request before
  it, or change the response after it.
- Middleware may fail like handlers: `auth`'s `AuthErr` becomes a 401
  through its `status()`.
- `req.with_value(key, v)` passes a value down the chain, typed by its
  `http.Key[T]`; the handler reads it back with `req.value(key)`.
- `r.mount("/api", api)` adds `api`'s routes under `/api`. A request to
  them runs `r`'s middleware, then `api`'s, then the handler, so `auth`
  guards the API alone and `served_by` sees every response, the 401s
  included.
- Registering a handler or a middleware counts as using its effects, so
  a function that builds a router declares what its handlers reach
  ([chapter 1](/docs/book/01-effects-and-capabilities/)).

## Serving

{{% example "book/http-serve" %}}

- `http.server(listener, router)` serves a router. The listener comes
  from `os.net.listen`, so only code handed the network can serve; with
  `127.0.0.1:0` the system picks a free port, and `srv.addr()` says which.
- The `with_` options are Go's `http.Server` fields: a client slow to
  send its request head, or one that idles on a kept alive connection,
  is cut off. `http.max_body(n)` answers 413 to a larger body before the
  handler runs.
- `serve` runs until it fails or its task is cancelled. Here it runs as a
  background task of a scope, and leaving the scope stops it: the same
  shape works for a test that needs a real socket.
- A fault in a handler is a 500 for that request; the server keeps
  serving.

## What to take away

- A handler is a function from a `Request` to a `Response`, or an error
  whose `status()` says how to answer.
- Routes, path parameters and their types, 404s and 405s are the
  router's job, not the handler's.
- Put cross-cutting checks in middleware, and scope them by mounting a
  router.
- Test through `r.call`; open a port only to test the server itself.

Back to the [book overview](/docs/book/).
