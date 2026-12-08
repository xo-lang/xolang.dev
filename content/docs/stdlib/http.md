---
title: "std/http"
linkTitle: "http"
description: "HTTP servers and clients: routing, requests and responses, TLS, and response compression (Go's net/http)."
toc: true
module: "std/http"
source: "https://github.com/xo-lang/xo/blob/main/std/http.xo"
generated: "scripts/sync-content.py from `xo doc std/http`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CONTINUE`](#CONTINUE)
- const [`SWITCHING_PROTOCOLS`](#SWITCHING_PROTOCOLS)
- const [`PROCESSING`](#PROCESSING)
- const [`EARLY_HINTS`](#EARLY_HINTS)
- const [`OK`](#OK)
- const [`CREATED`](#CREATED)
- const [`ACCEPTED`](#ACCEPTED)
- const [`NON_AUTHORITATIVE_INFO`](#NON_AUTHORITATIVE_INFO)
- const [`NO_CONTENT`](#NO_CONTENT)
- const [`RESET_CONTENT`](#RESET_CONTENT)
- const [`PARTIAL_CONTENT`](#PARTIAL_CONTENT)
- const [`MULTI_STATUS`](#MULTI_STATUS)
- const [`ALREADY_REPORTED`](#ALREADY_REPORTED)
- const [`IM_USED`](#IM_USED)
- const [`MULTIPLE_CHOICES`](#MULTIPLE_CHOICES)
- const [`MOVED_PERMANENTLY`](#MOVED_PERMANENTLY)
- const [`FOUND`](#FOUND)
- const [`SEE_OTHER`](#SEE_OTHER)
- const [`NOT_MODIFIED`](#NOT_MODIFIED)
- const [`USE_PROXY`](#USE_PROXY)
- const [`TEMPORARY_REDIRECT`](#TEMPORARY_REDIRECT)
- const [`PERMANENT_REDIRECT`](#PERMANENT_REDIRECT)
- const [`BAD_REQUEST`](#BAD_REQUEST)
- const [`UNAUTHORIZED`](#UNAUTHORIZED)
- const [`PAYMENT_REQUIRED`](#PAYMENT_REQUIRED)
- const [`FORBIDDEN`](#FORBIDDEN)
- const [`NOT_FOUND`](#NOT_FOUND)
- const [`METHOD_NOT_ALLOWED`](#METHOD_NOT_ALLOWED)
- const [`NOT_ACCEPTABLE`](#NOT_ACCEPTABLE)
- const [`PROXY_AUTH_REQUIRED`](#PROXY_AUTH_REQUIRED)
- const [`REQUEST_TIMEOUT`](#REQUEST_TIMEOUT)
- const [`CONFLICT`](#CONFLICT)
- const [`GONE`](#GONE)
- const [`LENGTH_REQUIRED`](#LENGTH_REQUIRED)
- const [`PRECONDITION_FAILED`](#PRECONDITION_FAILED)
- const [`REQUEST_ENTITY_TOO_LARGE`](#REQUEST_ENTITY_TOO_LARGE)
- const [`REQUEST_URI_TOO_LONG`](#REQUEST_URI_TOO_LONG)
- const [`UNSUPPORTED_MEDIA_TYPE`](#UNSUPPORTED_MEDIA_TYPE)
- const [`REQUESTED_RANGE_NOT_SATISFIABLE`](#REQUESTED_RANGE_NOT_SATISFIABLE)
- const [`EXPECTATION_FAILED`](#EXPECTATION_FAILED)
- const [`TEAPOT`](#TEAPOT)
- const [`MISDIRECTED_REQUEST`](#MISDIRECTED_REQUEST)
- const [`UNPROCESSABLE_ENTITY`](#UNPROCESSABLE_ENTITY)
- const [`LOCKED`](#LOCKED)
- const [`FAILED_DEPENDENCY`](#FAILED_DEPENDENCY)
- const [`TOO_EARLY`](#TOO_EARLY)
- const [`UPGRADE_REQUIRED`](#UPGRADE_REQUIRED)
- const [`PRECONDITION_REQUIRED`](#PRECONDITION_REQUIRED)
- const [`TOO_MANY_REQUESTS`](#TOO_MANY_REQUESTS)
- const [`REQUEST_HEADER_FIELDS_TOO_LARGE`](#REQUEST_HEADER_FIELDS_TOO_LARGE)
- const [`UNAVAILABLE_FOR_LEGAL_REASONS`](#UNAVAILABLE_FOR_LEGAL_REASONS)
- const [`INTERNAL_SERVER_ERROR`](#INTERNAL_SERVER_ERROR)
- const [`NOT_IMPLEMENTED`](#NOT_IMPLEMENTED)
- const [`BAD_GATEWAY`](#BAD_GATEWAY)
- const [`SERVICE_UNAVAILABLE`](#SERVICE_UNAVAILABLE)
- const [`GATEWAY_TIMEOUT`](#GATEWAY_TIMEOUT)
- const [`HTTP_VERSION_NOT_SUPPORTED`](#HTTP_VERSION_NOT_SUPPORTED)
- const [`VARIANT_ALSO_NEGOTIATES`](#VARIANT_ALSO_NEGOTIATES)
- const [`INSUFFICIENT_STORAGE`](#INSUFFICIENT_STORAGE)
- const [`LOOP_DETECTED`](#LOOP_DETECTED)
- const [`NOT_EXTENDED`](#NOT_EXTENDED)
- const [`NETWORK_AUTHENTICATION_REQUIRED`](#NETWORK_AUTHENTICATION_REQUIRED)
- type [`Router`](#Router)
  - method [`Router.handle`](#Router.handle)
  - method [`Router.handle_stream`](#Router.handle_stream)
  - method [`Router.try_handle`](#Router.try_handle)
  - method [`Router.try_handle_stream`](#Router.try_handle_stream)
  - method [`Router.wrap`](#Router.wrap)
  - method [`Router.mount`](#Router.mount)
  - method [`Router.not_found`](#Router.not_found)
  - method [`Router.method_not_allowed`](#Router.method_not_allowed)
  - method [`Router.call`](#Router.call)
- type [`Next`](#Next)
- type [`PatternErr`](#PatternErr)
  - method [`PatternErr.display`](#PatternErr.display)
- type [`Status`](#Status)
- type [`StatusError`](#StatusError)
- type [`Request`](#Request)
  - method [`Request.param`](#Request.param)
  - method [`Request.param_opt`](#Request.param_opt)
  - method [`Request.param_int`](#Request.param_int)
  - method [`Request.query`](#Request.query)
  - method [`Request.query_all`](#Request.query_all)
  - method [`Request.gone`](#Request.gone)
  - method [`Request.form`](#Request.form)
  - method [`Request.multipart_form`](#Request.multipart_form)
  - method [`Request.header`](#Request.header)
  - method [`Request.json`](#Request.json)
  - method [`Request.with_header`](#Request.with_header)
  - method [`Request.without_header`](#Request.without_header)
  - method [`Request.basic_auth`](#Request.basic_auth)
  - method [`Request.with_basic_auth`](#Request.with_basic_auth)
  - method [`Request.with_timeout`](#Request.with_timeout)
  - method [`Request.with_host`](#Request.with_host)
  - method [`Request.with_expect_continue`](#Request.with_expect_continue)
  - method [`Request.with_idle_timeout`](#Request.with_idle_timeout)
  - method [`Request.with_body_reader`](#Request.with_body_reader)
  - method [`Request.with_trailers`](#Request.with_trailers)
  - method [`Request.with_trace`](#Request.with_trace)
  - method [`Request.header_values`](#Request.header_values)
  - method [`Request.host`](#Request.host)
  - method [`Request.protocol`](#Request.protocol)
  - method [`Request.tls`](#Request.tls)
  - method [`Request.tls_state`](#Request.tls_state)
  - method [`Request.raw_query`](#Request.raw_query)
  - method [`Request.escaped_path`](#Request.escaped_path)
  - method [`Request.add_header`](#Request.add_header)
  - method [`Request.client_ip`](#Request.client_ip)
  - method [`Request.with_value`](#Request.with_value)
  - method [`Request.value`](#Request.value)
  - method [`Request.cookie`](#Request.cookie)
  - method [`Request.cookies`](#Request.cookies)
  - method [`Request.with_cookie`](#Request.with_cookie)
- type [`TraceEvent`](#TraceEvent)
  - method [`TraceEvent.at`](#TraceEvent.at)
  - method [`TraceEvent.name`](#TraceEvent.name)
- type [`ProxyHeader`](#ProxyHeader)
- type [`TlsState`](#TlsState)
- type [`Cookie`](#Cookie)
  - method [`Cookie.display`](#Cookie.display)
- type [`SameSite`](#SameSite)
- type [`CookieErr`](#CookieErr)
  - method [`CookieErr.display`](#CookieErr.display)
- type [`Key`](#Key)
  - method [`Key.name`](#Key.name)
- type [`Response`](#Response)
  - method [`Response.with_trailer_names`](#Response.with_trailer_names)
  - method [`Response.with_full_duplex`](#Response.with_full_duplex)
  - method [`Response.with_late_head`](#Response.with_late_head)
  - method [`Response.with_header`](#Response.with_header)
  - method [`Response.without_header`](#Response.without_header)
  - method [`Response.header`](#Response.header)
  - method [`Response.header_values`](#Response.header_values)
  - method [`Response.add_header`](#Response.add_header)
  - method [`Response.with_cookie`](#Response.with_cookie)
  - method [`Response.cookies`](#Response.cookies)
  - method [`Response.text`](#Response.text)
  - method [`Response.tls_state`](#Response.tls_state)
  - method [`Response.decode_json`](#Response.decode_json)
- type [`BodyReader`](#BodyReader)
  - method [`BodyReader.read`](#BodyReader.read)
  - method [`BodyReader.read_all`](#BodyReader.read_all)
  - method [`BodyReader.multipart`](#BodyReader.multipart)
  - method [`BodyReader.trailers`](#BodyReader.trailers)
- type [`PartReader`](#PartReader)
  - method [`PartReader.next`](#PartReader.next)
  - method [`PartReader.read`](#PartReader.read)
- type [`StreamPart`](#StreamPart)
  - method [`StreamPart.header_values`](#StreamPart.header_values)
- type [`BodyWriter`](#BodyWriter)
  - method [`BodyWriter.write`](#BodyWriter.write)
  - method [`BodyWriter.flush`](#BodyWriter.flush)
  - method [`BodyWriter.set_trailer`](#BodyWriter.set_trailer)
  - method [`BodyWriter.set_header`](#BodyWriter.set_header)
- type [`PipeWriter`](#PipeWriter)
  - method [`PipeWriter.write`](#PipeWriter.write)
  - method [`PipeWriter.close`](#PipeWriter.close)
  - method [`PipeWriter.close_with_error`](#PipeWriter.close_with_error)
- type [`Server`](#Server)
  - method [`Server.serve`](#Server.serve)
  - method [`Server.addr`](#Server.addr)
  - method [`Server.with_tls`](#Server.with_tls)
  - method [`Server.with_client_auth`](#Server.with_client_auth)
  - method [`Server.with_read_timeout`](#Server.with_read_timeout)
  - method [`Server.with_read_header_timeout`](#Server.with_read_header_timeout)
  - method [`Server.with_idle_timeout`](#Server.with_idle_timeout)
  - method [`Server.with_max_header_bytes`](#Server.with_max_header_bytes)
  - method [`Server.with_max_body`](#Server.with_max_body)
  - method [`Server.with_protocols`](#Server.with_protocols)
  - method [`Server.with_h2_config`](#Server.with_h2_config)
- type [`Protocol`](#Protocol)
- type [`H2Config`](#H2Config)
- type [`CrossOrigin`](#CrossOrigin)
  - method [`CrossOrigin.check`](#CrossOrigin.check)
  - method [`CrossOrigin.middleware`](#CrossOrigin.middleware)
- type [`CrossOriginErr`](#CrossOriginErr)
  - method [`CrossOriginErr.display`](#CrossOriginErr.display)
- type [`TlsCert`](#TlsCert)
- type [`TlsErr`](#TlsErr)
  - method [`TlsErr.display`](#TlsErr.display)
- type [`HttpErr`](#HttpErr)
  - method [`HttpErr.display`](#HttpErr.display)
- type [`Client`](#Client)
  - method [`Client.get`](#Client.get)
  - method [`Client.send`](#Client.send)
  - method [`Client.post_json`](#Client.post_json)
  - method [`Client.with_roots`](#Client.with_roots)
  - method [`Client.with_server_name`](#Client.with_server_name)
  - method [`Client.with_verify_conn`](#Client.with_verify_conn)
  - method [`Client.with_verify`](#Client.with_verify)
  - method [`Client.tls_options`](#Client.tls_options)
  - method [`Client.with_cert`](#Client.with_cert)
  - method [`Client.with_protocols`](#Client.with_protocols)
  - method [`Client.with_h2_config`](#Client.with_h2_config)
  - method [`Client.with_idle_pings`](#Client.with_idle_pings)
  - method [`Client.open`](#Client.open)
  - method [`Client.with_redirects`](#Client.with_redirects)
  - method [`Client.with_max_idle_per_host`](#Client.with_max_idle_per_host)
  - method [`Client.with_max_response_header_bytes`](#Client.with_max_response_header_bytes)
  - method [`Client.with_dial_addr`](#Client.with_dial_addr)
  - method [`Client.with_proxy`](#Client.with_proxy)
  - method [`Client.with_proxy_for`](#Client.with_proxy_for)
  - method [`Client.with_proxy_func`](#Client.with_proxy_func)
  - method [`Client.with_jar`](#Client.with_jar)
- type [`TlsOptions`](#TlsOptions)
- type [`ReverseProxy`](#ReverseProxy)
  - method [`ReverseProxy.with_rewrite`](#ReverseProxy.with_rewrite)
  - method [`ReverseProxy.serve`](#ReverseProxy.serve)
- type [`ResponseHead`](#ResponseHead)
- type [`ClientStream`](#ClientStream)
  - method [`ClientStream.head`](#ClientStream.head)
  - method [`ClientStream.tls_state`](#ClientStream.tls_state)
  - method [`ClientStream.read`](#ClientStream.read)
  - method [`ClientStream.read_all`](#ClientStream.read_all)
  - method [`ClientStream.close`](#ClientStream.close)
  - method [`ClientStream.trailers`](#ClientStream.trailers)
- type [`CookieStore`](#CookieStore)
- type [`ClientErr`](#ClientErr)
  - method [`ClientErr.display`](#ClientErr.display)
- type [`Url`](#Url)
  - method [`Url.display`](#Url.display)
  - method [`Url.redacted`](#Url.redacted)
  - method [`Url.to_url`](#Url.to_url)
- type [`UrlErr`](#UrlErr)
  - method [`UrlErr.display`](#UrlErr.display)
- type [`BodyCoder`](#BodyCoder)
- fn [`router`](#router)
- fn [`check_pattern`](#check_pattern)
- fn [`serve_component`](#serve_component)
- fn [`parse_cookie`](#parse_cookie)
- fn [`parse_set_cookie`](#parse_set_cookie)
- fn [`key`](#key)
- fn [`new_request`](#new_request)
- fn [`dump_request`](#dump_request)
- fn [`dump_request_out`](#dump_request_out)
- fn [`dump_response`](#dump_response)
- fn [`json`](#json)
- fn [`serve_content`](#serve_content)
- fn [`file_server`](#file_server)
- fn [`text`](#text)
- fn [`empty`](#empty)
- fn [`redirect`](#redirect)
- fn [`status_text`](#status_text)
- fn [`error_page`](#error_page)
- fn [`not_found`](#not_found)
- fn [`error_html`](#error_html)
- fn [`stream`](#stream)
- fn [`pipe`](#pipe)
- fn [`server`](#server)
- fn [`max_body`](#max_body)
- fn [`timeout_handler`](#timeout_handler)
- fn [`cross_origin`](#cross_origin)
- fn [`tls_cert`](#tls_cert)
- fn [`client`](#client)
- fn [`reverse_proxy`](#reverse_proxy)
- fn [`parse_url`](#parse_url)
- fn [`gzip_responses`](#gzip_responses)
- fn [`encoded_responses`](#encoded_responses)

## Constants

### CONTINUE {#CONTINUE}

```xo
const CONTINUE: Status = Status(100)
```

The codes Go's net/http names (std.md 4).

[Source: `std/http.xo:68`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L68)

### SWITCHING_PROTOCOLS {#SWITCHING_PROTOCOLS}

```xo
const SWITCHING_PROTOCOLS: Status = Status(101)
```

[Source: `std/http.xo:69`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L69)

### PROCESSING {#PROCESSING}

```xo
const PROCESSING: Status = Status(102)
```

[Source: `std/http.xo:70`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L70)

### EARLY_HINTS {#EARLY_HINTS}

```xo
const EARLY_HINTS: Status = Status(103)
```

[Source: `std/http.xo:71`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L71)

### OK {#OK}

```xo
const OK: Status = Status(200)
```

[Source: `std/http.xo:72`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L72)

### CREATED {#CREATED}

```xo
const CREATED: Status = Status(201)
```

[Source: `std/http.xo:73`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L73)

### ACCEPTED {#ACCEPTED}

```xo
const ACCEPTED: Status = Status(202)
```

[Source: `std/http.xo:74`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L74)

### NON_AUTHORITATIVE_INFO {#NON_AUTHORITATIVE_INFO}

```xo
const NON_AUTHORITATIVE_INFO: Status = Status(203)
```

[Source: `std/http.xo:75`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L75)

### NO_CONTENT {#NO_CONTENT}

```xo
const NO_CONTENT: Status = Status(204)
```

[Source: `std/http.xo:76`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L76)

### RESET_CONTENT {#RESET_CONTENT}

```xo
const RESET_CONTENT: Status = Status(205)
```

[Source: `std/http.xo:77`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L77)

### PARTIAL_CONTENT {#PARTIAL_CONTENT}

```xo
const PARTIAL_CONTENT: Status = Status(206)
```

[Source: `std/http.xo:78`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L78)

### MULTI_STATUS {#MULTI_STATUS}

```xo
const MULTI_STATUS: Status = Status(207)
```

[Source: `std/http.xo:79`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L79)

### ALREADY_REPORTED {#ALREADY_REPORTED}

```xo
const ALREADY_REPORTED: Status = Status(208)
```

[Source: `std/http.xo:80`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L80)

### IM_USED {#IM_USED}

```xo
const IM_USED: Status = Status(226)
```

[Source: `std/http.xo:81`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L81)

### MULTIPLE_CHOICES {#MULTIPLE_CHOICES}

```xo
const MULTIPLE_CHOICES: Status = Status(300)
```

[Source: `std/http.xo:82`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L82)

### MOVED_PERMANENTLY {#MOVED_PERMANENTLY}

```xo
const MOVED_PERMANENTLY: Status = Status(301)
```

[Source: `std/http.xo:83`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L83)

### FOUND {#FOUND}

```xo
const FOUND: Status = Status(302)
```

[Source: `std/http.xo:84`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L84)

### SEE_OTHER {#SEE_OTHER}

```xo
const SEE_OTHER: Status = Status(303)
```

[Source: `std/http.xo:85`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L85)

### NOT_MODIFIED {#NOT_MODIFIED}

```xo
const NOT_MODIFIED: Status = Status(304)
```

[Source: `std/http.xo:86`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L86)

### USE_PROXY {#USE_PROXY}

```xo
const USE_PROXY: Status = Status(305)
```

[Source: `std/http.xo:87`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L87)

### TEMPORARY_REDIRECT {#TEMPORARY_REDIRECT}

```xo
const TEMPORARY_REDIRECT: Status = Status(307)
```

[Source: `std/http.xo:88`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L88)

### PERMANENT_REDIRECT {#PERMANENT_REDIRECT}

```xo
const PERMANENT_REDIRECT: Status = Status(308)
```

[Source: `std/http.xo:89`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L89)

### BAD_REQUEST {#BAD_REQUEST}

```xo
const BAD_REQUEST: Status = Status(400)
```

[Source: `std/http.xo:90`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L90)

### UNAUTHORIZED {#UNAUTHORIZED}

```xo
const UNAUTHORIZED: Status = Status(401)
```

[Source: `std/http.xo:91`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L91)

### PAYMENT_REQUIRED {#PAYMENT_REQUIRED}

```xo
const PAYMENT_REQUIRED: Status = Status(402)
```

[Source: `std/http.xo:92`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L92)

### FORBIDDEN {#FORBIDDEN}

```xo
const FORBIDDEN: Status = Status(403)
```

[Source: `std/http.xo:93`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L93)

### NOT_FOUND {#NOT_FOUND}

```xo
const NOT_FOUND: Status = Status(404)
```

[Source: `std/http.xo:94`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L94)

### METHOD_NOT_ALLOWED {#METHOD_NOT_ALLOWED}

```xo
const METHOD_NOT_ALLOWED: Status = Status(405)
```

[Source: `std/http.xo:95`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L95)

### NOT_ACCEPTABLE {#NOT_ACCEPTABLE}

```xo
const NOT_ACCEPTABLE: Status = Status(406)
```

[Source: `std/http.xo:96`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L96)

### PROXY_AUTH_REQUIRED {#PROXY_AUTH_REQUIRED}

```xo
const PROXY_AUTH_REQUIRED: Status = Status(407)
```

[Source: `std/http.xo:97`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L97)

### REQUEST_TIMEOUT {#REQUEST_TIMEOUT}

```xo
const REQUEST_TIMEOUT: Status = Status(408)
```

[Source: `std/http.xo:98`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L98)

### CONFLICT {#CONFLICT}

```xo
const CONFLICT: Status = Status(409)
```

[Source: `std/http.xo:99`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L99)

### GONE {#GONE}

```xo
const GONE: Status = Status(410)
```

[Source: `std/http.xo:100`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L100)

### LENGTH_REQUIRED {#LENGTH_REQUIRED}

```xo
const LENGTH_REQUIRED: Status = Status(411)
```

[Source: `std/http.xo:101`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L101)

### PRECONDITION_FAILED {#PRECONDITION_FAILED}

```xo
const PRECONDITION_FAILED: Status = Status(412)
```

[Source: `std/http.xo:102`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L102)

### REQUEST_ENTITY_TOO_LARGE {#REQUEST_ENTITY_TOO_LARGE}

```xo
const REQUEST_ENTITY_TOO_LARGE: Status = Status(413)
```

[Source: `std/http.xo:103`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L103)

### REQUEST_URI_TOO_LONG {#REQUEST_URI_TOO_LONG}

```xo
const REQUEST_URI_TOO_LONG: Status = Status(414)
```

[Source: `std/http.xo:104`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L104)

### UNSUPPORTED_MEDIA_TYPE {#UNSUPPORTED_MEDIA_TYPE}

```xo
const UNSUPPORTED_MEDIA_TYPE: Status = Status(415)
```

[Source: `std/http.xo:105`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L105)

### REQUESTED_RANGE_NOT_SATISFIABLE {#REQUESTED_RANGE_NOT_SATISFIABLE}

```xo
const REQUESTED_RANGE_NOT_SATISFIABLE: Status = Status(416)
```

[Source: `std/http.xo:106`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L106)

### EXPECTATION_FAILED {#EXPECTATION_FAILED}

```xo
const EXPECTATION_FAILED: Status = Status(417)
```

[Source: `std/http.xo:107`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L107)

### TEAPOT {#TEAPOT}

```xo
const TEAPOT: Status = Status(418)
```

[Source: `std/http.xo:108`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L108)

### MISDIRECTED_REQUEST {#MISDIRECTED_REQUEST}

```xo
const MISDIRECTED_REQUEST: Status = Status(421)
```

[Source: `std/http.xo:109`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L109)

### UNPROCESSABLE_ENTITY {#UNPROCESSABLE_ENTITY}

```xo
const UNPROCESSABLE_ENTITY: Status = Status(422)
```

[Source: `std/http.xo:110`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L110)

### LOCKED {#LOCKED}

```xo
const LOCKED: Status = Status(423)
```

[Source: `std/http.xo:111`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L111)

### FAILED_DEPENDENCY {#FAILED_DEPENDENCY}

```xo
const FAILED_DEPENDENCY: Status = Status(424)
```

[Source: `std/http.xo:112`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L112)

### TOO_EARLY {#TOO_EARLY}

```xo
const TOO_EARLY: Status = Status(425)
```

[Source: `std/http.xo:113`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L113)

### UPGRADE_REQUIRED {#UPGRADE_REQUIRED}

```xo
const UPGRADE_REQUIRED: Status = Status(426)
```

[Source: `std/http.xo:114`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L114)

### PRECONDITION_REQUIRED {#PRECONDITION_REQUIRED}

```xo
const PRECONDITION_REQUIRED: Status = Status(428)
```

[Source: `std/http.xo:115`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L115)

### TOO_MANY_REQUESTS {#TOO_MANY_REQUESTS}

```xo
const TOO_MANY_REQUESTS: Status = Status(429)
```

[Source: `std/http.xo:116`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L116)

### REQUEST_HEADER_FIELDS_TOO_LARGE {#REQUEST_HEADER_FIELDS_TOO_LARGE}

```xo
const REQUEST_HEADER_FIELDS_TOO_LARGE: Status = Status(431)
```

[Source: `std/http.xo:117`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L117)

### UNAVAILABLE_FOR_LEGAL_REASONS {#UNAVAILABLE_FOR_LEGAL_REASONS}

```xo
const UNAVAILABLE_FOR_LEGAL_REASONS: Status = Status(451)
```

[Source: `std/http.xo:118`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L118)

### INTERNAL_SERVER_ERROR {#INTERNAL_SERVER_ERROR}

```xo
const INTERNAL_SERVER_ERROR: Status = Status(500)
```

[Source: `std/http.xo:119`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L119)

### NOT_IMPLEMENTED {#NOT_IMPLEMENTED}

```xo
const NOT_IMPLEMENTED: Status = Status(501)
```

[Source: `std/http.xo:120`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L120)

### BAD_GATEWAY {#BAD_GATEWAY}

```xo
const BAD_GATEWAY: Status = Status(502)
```

[Source: `std/http.xo:121`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L121)

### SERVICE_UNAVAILABLE {#SERVICE_UNAVAILABLE}

```xo
const SERVICE_UNAVAILABLE: Status = Status(503)
```

[Source: `std/http.xo:122`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L122)

### GATEWAY_TIMEOUT {#GATEWAY_TIMEOUT}

```xo
const GATEWAY_TIMEOUT: Status = Status(504)
```

[Source: `std/http.xo:123`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L123)

### HTTP_VERSION_NOT_SUPPORTED {#HTTP_VERSION_NOT_SUPPORTED}

```xo
const HTTP_VERSION_NOT_SUPPORTED: Status = Status(505)
```

[Source: `std/http.xo:124`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L124)

### VARIANT_ALSO_NEGOTIATES {#VARIANT_ALSO_NEGOTIATES}

```xo
const VARIANT_ALSO_NEGOTIATES: Status = Status(506)
```

[Source: `std/http.xo:125`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L125)

### INSUFFICIENT_STORAGE {#INSUFFICIENT_STORAGE}

```xo
const INSUFFICIENT_STORAGE: Status = Status(507)
```

[Source: `std/http.xo:126`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L126)

### LOOP_DETECTED {#LOOP_DETECTED}

```xo
const LOOP_DETECTED: Status = Status(508)
```

[Source: `std/http.xo:127`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L127)

### NOT_EXTENDED {#NOT_EXTENDED}

```xo
const NOT_EXTENDED: Status = Status(510)
```

[Source: `std/http.xo:128`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L128)

### NETWORK_AUTHENTICATION_REQUIRED {#NETWORK_AUTHENTICATION_REQUIRED}

```xo
const NETWORK_AUTHENTICATION_REQUIRED: Status = Status(511)
```

[Source: `std/http.xo:129`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L129)

## Types

### Router {#Router}

```xo
struct Router {}
```

[Source: `std/http.xo:20`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L20)

#### Router.handle {#Router.handle}

```xo
fn (var r: Router) handle[E: Error, fx: Effects](pattern: Str, h: fn(Request) -> Response ! E uses fx) uses fx
```

[Source: `std/http.xo:24`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L24)

#### Router.handle_stream {#Router.handle_stream}

```xo
fn (var r: Router) handle_stream[E: Error, fx: Effects](pattern: Str, h: fn(Request, BodyReader) -> Response ! E uses fx) uses fx
```

A route whose handler reads the request body as a stream (decision
0310): the server calls h before reading the body; req.body is empty.

[Source: `std/http.xo:27`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L27)

#### Router.try_handle {#Router.try_handle}

```xo
fn (var r: Router) try_handle[E: Error, fx: Effects](pattern: Str, h: fn(Request) -> Response ! E uses fx) -> () ! PatternErr uses fx
```

handle without the fault (ADR 0798): a pattern Go's ServeMux refuses,
or one that conflicts with a route already added, is an Err with Go's
text (`handle` faults on both, as Go's Handle panics) and adds nothing.

[Source: `std/http.xo:31`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L31)

#### Router.try_handle_stream {#Router.try_handle_stream}

```xo
fn (var r: Router) try_handle_stream[E: Error, fx: Effects](pattern: Str, h: fn(Request, BodyReader) -> Response ! E uses fx) -> () ! PatternErr uses fx
```

handle_stream without the fault (ADR 0798), as `try_handle`.

[Source: `std/http.xo:33`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L33)

#### Router.wrap {#Router.wrap}

```xo
fn (var r: Router) wrap[E: Error, fx: Effects](m: fn(Request, Next) -> Response ! E uses fx) uses fx
```

[Source: `std/http.xo:46`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L46)

#### Router.mount {#Router.mount}

```xo
fn (var r: Router) mount(prefix: Str, sub: Router)
```

Adds every route of `sub` under `prefix`, behind the middleware of `sub`
(std.md 4.1).

[Source: `std/http.xo:49`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L49)

#### Router.not_found {#Router.not_found}

```xo
fn (var r: Router) not_found[E: Error, fx: Effects](h: fn(Request) -> Response ! E uses fx) uses fx
```

The response of a request no route matches, in place of the 404
(std.md 4.1); a mounted router's hook is not copied.

[Source: `std/http.xo:52`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L52)

#### Router.method_not_allowed {#Router.method_not_allowed}

```xo
fn (var r: Router) method_not_allowed[E: Error, fx: Effects](h: fn(Request) -> Response ! E uses fx) uses fx
```

The response of a request whose path a route matches with another
method, in place of the 405 (std.md 4.1); it gets the Allow header
when it lacks one.

[Source: `std/http.xo:56`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L56)

#### Router.call {#Router.call}

```xo
fn (r: Router) call(req: Request) -> Response
```

[Source: `std/http.xo:57`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L57)

### Next {#Next}

```xo
type Next = fn(Request) -> Response
```

[Source: `std/http.xo:21`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L21)

### PatternErr {#PatternErr}

```xo
struct PatternErr {
  msg: Str
}
```

A pattern `try_handle` or `check_pattern` refuses (ADR 0798).

[Source: `std/http.xo:39`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L39)

#### PatternErr.display {#PatternErr.display}

```xo
fn (e: PatternErr) display() -> Str
```

The message: Go's ServeMux text.

[Source: `std/http.xo:44`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L44)

### Status {#Status}

```xo
type Status struct(Int)
```

An HTTP status code (decision 0269): a distinct integer type, so a
status cannot be mixed up with another Int.

[Source: `std/http.xo:65`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L65)

### StatusError {#StatusError}

```xo
interface StatusError {
  fn status(self) -> Int
  fn display(self) -> Str
}
```

[Source: `std/http.xo:131`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L131)

### Request {#Request}

```xo
struct Request {
  method: Str
  path: Str
  url: Url
  headers: Map[Str, Str]
  body: Bytes
  remote_ip: Str
}
```

[Source: `std/http.xo:136`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L136)

#### Request.param {#Request.param}

```xo
fn (r: Request) param(name: Str) -> Str
```

The path parameter `name` of the matched route; faults if the route has no such segment (`param_opt` answers
None instead).

[Source: `std/http.xo:146`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L146)

#### Request.param_opt {#Request.param_opt}

```xo
fn (r: Request) param_opt(name: Str) -> Str?
```

The path parameter `name`, or None when the route has no such segment.

[Source: `std/http.xo:148`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L148)

#### Request.param_int {#Request.param_int}

```xo
fn (r: Request) param_int(name: Str) -> Int
```

[Source: `std/http.xo:149`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L149)

#### Request.query {#Request.query}

```xo
fn (r: Request) query(name: Str) -> Str?
```

[Source: `std/http.xo:150`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L150)

#### Request.query_all {#Request.query_all}

```xo
fn (r: Request) query_all(name: Str) -> List[Str]
```

Every value of name in the query, in order (decision 0279).

[Source: `std/http.xo:152`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L152)

#### Request.gone {#Request.gone}

```xo
fn (r: Request) gone() -> Chan[()]
```

A channel closed when the client of a server's request is gone: its HTTP/2 stream reset (RST_STREAM), the
connection ended, or the stream finished after the handler (Go's `r.Context().Done()`, decision 0718). Never
closed for an HTTP/1.1 request yet, a request built as a struct literal, or on wasm.

[Source: `std/http.xo:156`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L156)

#### Request.form {#Request.form}

```xo
fn (r: Request) form() -> url.Values ! url.EscapeErr
```

The body of an `application/x-www-form-urlencoded` POST, PUT, or
PATCH as Values; empty Values for any other request (decision 0279).

[Source: `std/http.xo:159`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L159)

#### Request.multipart_form {#Request.multipart_form}

```xo
fn (r: Request) multipart_form() -> multipart.Form ! multipart.MultipartErr
```

The body of a `multipart/form-data` request as a Form (Go's
ParseMultipartForm with its 32 MB limit); MultipartErr `request
Content-Type isn't multipart/form-data` or `no multipart boundary param
in Content-Type` for any other (decision 0282).

[Source: `std/http.xo:164`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L164)

#### Request.header {#Request.header}

```xo
fn (r: Request) header(name: Str) -> Str?
```

[Source: `std/http.xo:165`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L165)

#### Request.json {#Request.json}

```xo
fn (r: Request) json[T: Json]() -> T ! json.DecodeErr
```

[Source: `std/http.xo:166`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L166)

#### Request.with_header {#Request.with_header}

```xo
fn (r: Request) with_header(name: Str, value: Str) -> Request
```

[Source: `std/http.xo:167`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L167)

#### Request.without_header {#Request.without_header}

```xo
fn (r: Request) without_header(name: Str) -> Request
```

Go's Header.Del: a copy of the request without the header (all its values).

[Source: `std/http.xo:169`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L169)

#### Request.basic_auth {#Request.basic_auth}

```xo
fn (r: Request) basic_auth() -> (Str, Str)?
```

Go's Request.BasicAuth: the user and password of the `Authorization:
Basic` header (the scheme in any case, the rest standard base64 of
`user:password`, split at the first colon); None without one or when
it does not decode.

[Source: `std/http.xo:174`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L174)

#### Request.with_basic_auth {#Request.with_basic_auth}

```xo
fn (r: Request) with_basic_auth(user: Str, password: Str) -> Request
```

Go's SetBasicAuth: a copy with `Authorization: Basic` and the base64 of
`user:password` (neither is checked: a colon in user is ambiguous).

[Source: `std/http.xo:177`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L177)

#### Request.with_timeout {#Request.with_timeout}

```xo
fn (r: Request) with_timeout(d: Duration) -> Request
```

The request with its own time limit in place of its client's, for the
whole exchange with the body (Go's Client.Timeout); a client side
builder (decision 0404).

[Source: `std/http.xo:181`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L181)

#### Request.with_host {#Request.with_host}

```xo
fn (r: Request) with_host(host: Str) -> Request
```

The request sent with Host (HTTP/1.1) and :authority (HTTP/2) host in place of the URL's (Go's Request.Host), on
the request and each redirect whose Location is relative; the connection and the TLS name stay the URL's. "" is the
URL's host.

[Source: `std/http.xo:185`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L185)

#### Request.with_expect_continue {#Request.with_expect_continue}

```xo
fn (r: Request) with_expect_continue(timeout: Duration = 1s) -> Request
```

The request with `Expect: 100-continue` (Go's Transport.ExpectContinueTimeout,
default 1s): an HTTP/1.1 client sends the head, waits up to timeout for
the server's `100 Continue`, then sends the body; a final response
first (a 401, a 413) is the result and the body is never sent; other
1xx are skipped. A request without a body, and an HTTP/2 or
Client.open request, send as before.

[Source: `std/http.xo:192`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L192)

#### Request.with_idle_timeout {#Request.with_idle_timeout}

```xo
fn (r: Request) with_idle_timeout(d: Duration) -> Request
```

The limit for each read of an opened stream's body in place of its
client's timeout; a client side builder (decision 0404).

[Source: `std/http.xo:195`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L195)

#### Request.with_body_reader {#Request.with_body_reader}

```xo
fn (r: Request) with_body_reader(b: BodyReader) -> Request
```

The request with its body read from b as it is sent (a handle_stream
route's body, decision 0404): chunked unless the header gives
Content-Length, never sent twice (a 307 or 308 returns the 3xx).

[Source: `std/http.xo:199`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L199)

#### Request.with_trailers {#Request.with_trailers}

```xo
fn (r: Request) with_trailers(names: List[Str], f: fn() -> Map[Str, Str]) -> Request
```

The request with trailers (Go's Request.Trailer, decision 0433): names
are declared in its head (an HTTP/2 server keeps only declared ones),
f is asked once its body has been sent and its values for those names
go after it; other names, and names Go forbids in a trailer, are
dropped. An HTTP/1.1 body is then chunked.

[Source: `std/http.xo:205`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L205)

#### Request.with_trace {#Request.with_trace}

```xo
fn (r: Request) with_trace(on: fn(TraceEvent) uses sync) -> Request
```

The request with on receiving its exchange's trace events (Go's
httptrace.WithClientTrace, decision 0677): the transport records each
event as it reaches it, with its time, and on is called for them in
order when send returns or open returns the head (or either fails),
and for the rest (PutIdleConn last) when an opened body is read to its
end or closed. Redirects' exchanges trace too. A client side builder.

[Source: `std/http.xo:212`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L212)

#### Request.header_values {#Request.header_values}

```xo
fn (r: Request) header_values(name: Str) -> List[Str]
```

Every field of name, in order (decision 0288).

[Source: `std/http.xo:254`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L254)

#### Request.host {#Request.host}

```xo
fn (r: Request) host() -> Str
```

Go's Request.Host: the Host header as sent (host, or host:port;
HTTP/2's :authority); `url.host` is the name alone. "" for a request
built as a struct literal (std.md 4.3).

[Source: `std/http.xo:258`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L258)

#### Request.protocol {#Request.protocol}

```xo
fn (r: Request) protocol() -> Str
```

RFC 8441's `:protocol` of an HTTP/2 extended CONNECT (Go's
`r.Header[":protocol"]`; decision 0687), such as "websocket"; "" for
any other request.

[Source: `std/http.xo:262`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L262)

#### Request.tls {#Request.tls}

```xo
fn (r: Request) tls() -> Bool
```

Whether the request came over TLS (Go's `r.TLS != nil`); `url.scheme`
is then "https".

[Source: `std/http.xo:265`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L265)

#### Request.tls_state {#Request.tls_state}

```xo
fn (r: Request) tls_state() -> TlsState?
```

Go's r.TLS (a tls.ConnectionState): what the connection's handshake
negotiated; None for a plain connection or a request built as a
struct literal.

[Source: `std/http.xo:269`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L269)

#### Request.raw_query {#Request.raw_query}

```xo
fn (r: Request) raw_query() -> Str
```

Go's URL.RawQuery: the query as sent, before any unescaping.

[Source: `std/http.xo:271`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L271)

#### Request.escaped_path {#Request.escaped_path}

```xo
fn (r: Request) escaped_path() -> Str
```

Go's URL.EscapedPath: the path as sent when it is a valid escaping of
`path`, else `path` escaped (std/url's path_escape).

[Source: `std/http.xo:274`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L274)

#### Request.add_header {#Request.add_header}

```xo
fn (r: Request) add_header(name: Str, value: Str) -> Request
```

The request with one more field of name.

[Source: `std/http.xo:276`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L276)

#### Request.client_ip {#Request.client_ip}

```xo
fn (r: Request) client_ip(trusted: List[netip.Prefix] = [], header: ProxyHeader = ProxyHeader.XForwardedFor) -> netip.Addr?
```

The client's address behind trusted proxies (std.md 4.3): the peer
(`remote_ip`) when it is not inside a prefix of trusted, else the
rightmost address of header (every field of it, in order) that is not
inside one; None when an address does not parse.

[Source: `std/http.xo:281`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L281)

#### Request.with_value {#Request.with_value}

```xo
fn (r: Request) with_value[T](k: Key[T], v: T) -> Request
```

[Source: `std/http.xo:291`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L291)

#### Request.value {#Request.value}

```xo
fn (r: Request) value[T](k: Key[T]) -> T?
```

[Source: `std/http.xo:292`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L292)

#### Request.cookie {#Request.cookie}

```xo
fn (r: Request) cookie(name: Str) -> Cookie?
```

The first cookie of that name in the Cookie fields (Go's
Request.Cookie, decision 0288).

[Source: `std/http.xo:295`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L295)

#### Request.cookies {#Request.cookies}

```xo
fn (r: Request) cookies() -> List[Cookie]
```

Every cookie of the Cookie fields that parses (Go's Request.Cookies).

[Source: `std/http.xo:297`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L297)

#### Request.with_cookie {#Request.with_cookie}

```xo
fn (r: Request) with_cookie(c: Cookie) -> Request
```

The request with name=value appended to its Cookie field (Go's
Request.AddCookie).

[Source: `std/http.xo:300`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L300)

### TraceEvent {#TraceEvent}

```xo
enum TraceEvent {
  GetConn(host_port: Str, at: Time)
  GotConn(reused: Bool, was_idle: Bool, idle: Duration, at: Time)
  DnsStart(host: Str, at: Time)
  DnsDone(addrs: List[Str], err: Str?, at: Time)
  ConnectStart(network: Str, addr: Str, at: Time)
  ConnectDone(network: Str, addr: Str, err: Str?, at: Time)
  TlsHandshakeStart(at: Time)
  TlsHandshakeDone(version: Str, alpn: Str, err: Str?, at: Time)
  WroteHeaders(at: Time)
  WroteRequest(err: Str?, at: Time)
  GotFirstResponseByte(at: Time)
  Got100Continue(at: Time)
  PutIdleConn(err: Str?, at: Time)
}
```

An event of a client exchange (Go's httptrace.ClientTrace hooks,
decision 0677), with at, the instant the transport saw it. An err is
None for success, else Go's error text.

[Source: `std/http.xo:216`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L216)

#### TraceEvent.at {#TraceEvent.at}

```xo
fn (e: TraceEvent) at() -> Time
```

The event's at.

[Source: `std/http.xo:247`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L247)

#### TraceEvent.name {#TraceEvent.name}

```xo
fn (e: TraceEvent) name() -> Str
```

The event's Go hook name: "GetConn", "GotConn", "DNSStart", "DNSDone",
"ConnectStart", "ConnectDone", "TLSHandshakeStart", "TLSHandshakeDone",
"WroteHeaders", "WroteRequest", "GotFirstResponseByte",
"Got100Continue", "PutIdleConn".

[Source: `std/http.xo:252`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L252)

### ProxyHeader {#ProxyHeader}

```xo
enum ProxyHeader {
  XForwardedFor
  Forwarded
} derive Display
```

The header a server's trusted proxies write the client chain to:
`X-Forwarded-For: client, proxy1` or RFC 7239's `Forwarded:
for=client, for=proxy1`. Only that one is read: a proxy that writes one
passes a client's own copy of the other through.

[Source: `std/http.xo:287`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L287)

### TlsState {#TlsState}

```xo
struct TlsState {
  version: Str
  cipher_suite: Str
  server_name: Str
  resumed: Bool
  peer_certificates: List[x509.Certificate]
  verified_chains: List[List[x509.Certificate]]
}
```

What a TLS connection's handshake negotiated (std.md 4.3; Go's
tls.ConnectionState).

[Source: `std/http.xo:304`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L304)

### Cookie {#Cookie}

```xo
struct Cookie {
  name: Str
  value: Str
  quoted: Bool = false
  path: Str = ""
  domain: Str = ""
  expires: Time? = None
  max_age: Int = 0
  secure: Bool = false
  http_only: Bool = false
  same_site: SameSite = SameSite.Default
  partitioned: Bool = false
}
```

An HTTP cookie (std.md 4.3, decision 0288; net/http's Cookie).

[Source: `std/http.xo:323`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L323)

#### Cookie.display {#Cookie.display}

```xo
fn (c: Cookie) display() -> Str
```

The Set-Cookie value (Go's Cookie.String); "" for a name that is not
a token.

[Source: `std/http.xo:351`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L351)

### SameSite {#SameSite}

```xo
enum SameSite {
  Default
  Lax
  Strict
  None
} derive Display
```

[Source: `std/http.xo:342`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L342)

### CookieErr {#CookieErr}

```xo
struct CookieErr {
  msg: Str
}
```

[Source: `std/http.xo:357`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L357)

#### CookieErr.display {#CookieErr.display}

```xo
fn (e: CookieErr) display() -> Str
```

The message (decision 0358).

[Source: `std/http.xo:362`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L362)

### Key {#Key}

```xo
struct Key[T] {}
```

A typed request value key (std.md 4.3).

[Source: `std/http.xo:365`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L365)

#### Key.name {#Key.name}

```xo
fn (k: Key[T]) name() -> Str
```

[Source: `std/http.xo:367`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L367)

### Response {#Response}

```xo
struct Response {
  status: Int
  headers: Map[Str, Str]
  body: Bytes
}
```

[Source: `std/http.xo:388`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L388)

#### Response.with_trailer_names {#Response.with_trailer_names}

```xo
fn (r: Response) with_trailer_names(names: List[Str]) -> Response
```

The response declaring trailer names in its `Trailer` header (HTTP/1.1;
decision 0433); set_trailer sends a name whether declared or not.

[Source: `std/http.xo:480`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L480)

#### Response.with_full_duplex {#Response.with_full_duplex}

```xo
fn (r: Response) with_full_duplex() -> Response
```

The streamed response whose function may read the request's body
while it writes (Go's ResponseController.EnableFullDuplex, decision
0433): its head goes out at once, so on HTTP/1.1 no `100 Continue`
follows it (net/http's rule, GO-2021-0224): a client waiting for one
sends the body after its own timeout. HTTP/1.1 only needs it; an
HTTP/2 stream always is.

[Source: `std/http.xo:487`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L487)

#### Response.with_late_head {#Response.with_late_head}

```xo
fn (r: Response) with_late_head() -> Response
```

A full duplex response whose head waits for the first write or flush, or the function's end, as Go's
EnableFullDuplex (decision 0699), so `BodyWriter.set_header` can still add to it: for a protocol whose client
sends without waiting for the head (gRPC).

[Source: `std/http.xo:491`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L491)

#### Response.with_header {#Response.with_header}

```xo
fn (r: Response) with_header(name: Str, value: Str) -> Response
```

[Source: `std/http.xo:504`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L504)

#### Response.without_header {#Response.without_header}

```xo
fn (r: Response) without_header(name: Str) -> Response
```

Go's Header.Del on a response: a copy without the header.

[Source: `std/http.xo:506`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L506)

#### Response.header {#Response.header}

```xo
fn (r: Response) header(name: Str) -> Str?
```

[Source: `std/http.xo:507`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L507)

#### Response.header_values {#Response.header_values}

```xo
fn (r: Response) header_values(name: Str) -> List[Str]
```

Every field of name, in order (decision 0288).

[Source: `std/http.xo:509`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L509)

#### Response.add_header {#Response.add_header}

```xo
fn (r: Response) add_header(name: Str, value: Str) -> Response
```

The response with one more field of name.

[Source: `std/http.xo:511`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L511)

#### Response.with_cookie {#Response.with_cookie}

```xo
fn (r: Response) with_cookie(c: Cookie) -> Response
```

One more Set-Cookie field (Go's SetCookie); none for an invalid name.

[Source: `std/http.xo:513`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L513)

#### Response.cookies {#Response.cookies}

```xo
fn (r: Response) cookies() -> List[Cookie]
```

Every Set-Cookie field that parses (Go's Response.Cookies).

[Source: `std/http.xo:515`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L515)

#### Response.text {#Response.text}

```xo
fn (r: Response) text() -> Str?
```

The body as text; None if it is not valid UTF-8 (std.md 4.3).

[Source: `std/http.xo:517`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L517)

#### Response.tls_state {#Response.tls_state}

```xo
fn (r: Response) tls_state() -> TlsState?
```

A client's response over TLS: what its connection negotiated (Go's
Response.TLS), the server's certificates in peer_certificates; None over
a plain connection and for a response the program built.

[Source: `std/http.xo:521`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L521)

#### Response.decode_json {#Response.decode_json}

```xo
fn (r: Response) decode_json[T: Json]() -> T ! json.DecodeErr
```

[Source: `std/http.xo:522`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L522)

### BodyReader {#BodyReader}

```xo
struct BodyReader {}
```

The body of a request to a handle_stream route (decision 0310).

[Source: `std/http.xo:431`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L431)

#### BodyReader.read {#BodyReader.read}

```xo
fn (b: BodyReader) read(max: Int = 32768) -> Bytes? ! IoErr
```

The next bytes of the body (at most max, at least 1), None at its end.

[Source: `std/http.xo:433`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L433)

#### BodyReader.read_all {#BodyReader.read_all}

```xo
fn (b: BodyReader) read_all() -> Bytes ! IoErr
```

The rest of the body.

[Source: `std/http.xo:435`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L435)

#### BodyReader.multipart {#BodyReader.multipart}

```xo
fn (b: BodyReader) multipart(req: Request) -> PartReader ! multipart.MultipartErr
```

The body as `multipart/form-data` parts, read as they arrive
(decision 0310 phase 3; Go's Request.MultipartReader): MultipartErr
as Request.multipart_form's for another Content-Type or no boundary.

[Source: `std/http.xo:439`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L439)

#### BodyReader.trailers {#BodyReader.trailers}

```xo
fn (b: BodyReader) trailers() -> Map[Str, Str]
```

The request's trailers (Go's Request.Trailer, decision 0433), names
canonical; empty until read has returned None.

[Source: `std/http.xo:442`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L442)

### PartReader {#PartReader}

```xo
struct PartReader {}
```

A multipart body read part by part (Go's multipart.Reader).

[Source: `std/http.xo:445`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L445)

#### PartReader.next {#PartReader.next}

```xo
fn (p: PartReader) next() -> StreamPart? ! multipart.MultipartErr
```

The next part, the open part's unread data dropped (NextPart); None
after the last part. An error sticks.

[Source: `std/http.xo:448`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L448)

#### PartReader.read {#PartReader.read}

```xo
fn (p: PartReader) read(max: Int = 32768) -> Bytes? ! multipart.MultipartErr
```

The open part's next bytes (at most max, at least 1; decoded when
quoted-printable, as Go's NextPart), None at its end or before the
first next.

[Source: `std/http.xo:452`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L452)

### StreamPart {#StreamPart}

```xo
struct StreamPart {
  name: Str
  filename: Str?
  headers: Map[Str, Str]
}
```

A part of a PartReader: multipart.Part's fields but its data, which
PartReader.read reads; headers holds each header's first value.

[Source: `std/http.xo:456`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L456)

#### StreamPart.header_values {#StreamPart.header_values}

```xo
fn (p: StreamPart) header_values(name: Str) -> List[Str]
```

Every value of the part's header name, in order (MIMEHeader's
values); [] when it has none.

[Source: `std/http.xo:463`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L463)

### BodyWriter {#BodyWriter}

```xo
struct BodyWriter {}
```

The body of a streamed response (std.md 4.3).

[Source: `std/http.xo:466`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L466)

#### BodyWriter.write {#BodyWriter.write}

```xo
fn (w: BodyWriter) write(data: Bytes) -> () ! IoErr
```

[Source: `std/http.xo:467`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L467)

#### BodyWriter.flush {#BodyWriter.flush}

```xo
fn (w: BodyWriter) flush() -> () ! IoErr
```

[Source: `std/http.xo:468`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L468)

#### BodyWriter.set_trailer {#BodyWriter.set_trailer}

```xo
fn (w: BodyWriter) set_trailer(name: Str, value: Str)
```

A trailer sent after the body (Go's TrailerPrefix, decision 0433),
the name made canonical; a name Go forbids in a trailer (Content-Length,
Host, Trailer, ...) is dropped. Not sent on a response with a
Content-Length.

[Source: `std/http.xo:473`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L473)

#### BodyWriter.set_header {#BodyWriter.set_header}

```xo
fn (w: BodyWriter) set_header(name: Str, value: Str) -> Bool
```

Sets response header name to value while the head has not gone out (Go's `w.Header().Set` before the first
Write or Flush, decision 0699): before the first write or flush, or the function's end; false once the head is
sent (the header is not sent then). A full duplex response sends its head at once unless `with_late_head`.

[Source: `std/http.xo:477`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L477)

### PipeWriter {#PipeWriter}

```xo
struct PipeWriter {}
```

The writing end of http.pipe.

[Source: `std/http.xo:497`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L497)

#### PipeWriter.write {#PipeWriter.write}

```xo
fn (w: PipeWriter) write(data: Bytes) -> () ! IoErr
```

Io("io: read/write on closed pipe") once either end is closed.

[Source: `std/http.xo:499`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L499)

#### PipeWriter.close {#PipeWriter.close}

```xo
fn (w: PipeWriter) close()
```

The reader's next read is None (the body's end).

[Source: `std/http.xo:501`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L501)

#### PipeWriter.close_with_error {#PipeWriter.close_with_error}

```xo
fn (w: PipeWriter) close_with_error(e: IoErr)
```

The reader's next read is Err(e) (Go's CloseWithError).

[Source: `std/http.xo:503`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L503)

### Server {#Server}

```xo
struct Server {}
```

[Source: `std/http.xo:524`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L524)

#### Server.serve {#Server.serve}

```xo
fn (s: Server) serve() -> () ! HttpErr uses net.listen
```

[Source: `std/http.xo:526`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L526)

#### Server.addr {#Server.addr}

```xo
fn (s: Server) addr() -> Str
```

[Source: `std/http.xo:527`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L527)

#### Server.with_tls {#Server.with_tls}

```xo
fn (s: Server) with_tls(certs: List[TlsCert]) -> Server
```

The server with HTTPS (std.md 4.6): certs[0] unless SNI names another
certificate's host.

[Source: `std/http.xo:530`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L530)

#### Server.with_client_auth {#Server.with_client_auth}

```xo
fn (s: Server) with_client_auth(mode: tls.ClientAuth, roots: tls.Roots? = None) -> Server
```

The server asks a TLS client for its certificate (Go's
tls.Config.ClientAuth and ClientCAs; decision 0433): roots verify it,
the system's when None. A request's tls_state has the client's
certificates and verified chains.

[Source: `std/http.xo:535`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L535)

#### Server.with_read_timeout {#Server.with_read_timeout}

```xo
fn (s: Server) with_read_timeout(d: Duration) -> Server
```

Go's Server.ReadTimeout: the time a request's head and body may take
to arrive, from its first byte; a connection whose request is late
closes without a reply, as net/http's does; over TLS the handshake's
waits count too.

[Source: `std/http.xo:540`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L540)

#### Server.with_read_header_timeout {#Server.with_read_header_timeout}

```xo
fn (s: Server) with_read_header_timeout(d: Duration) -> Server
```

Go's Server.ReadHeaderTimeout: the time the head alone may take.

[Source: `std/http.xo:542`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L542)

#### Server.with_idle_timeout {#Server.with_idle_timeout}

```xo
fn (s: Server) with_idle_timeout(d: Duration) -> Server
```

Go's Server.IdleTimeout: how long a kept alive connection waits for
its next request's first byte (the read timeout when 0).

[Source: `std/http.xo:545`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L545)

#### Server.with_max_header_bytes {#Server.with_max_header_bytes}

```xo
fn (s: Server) with_max_header_bytes(n: Int) -> Server
```

Go's Server.MaxHeaderBytes (plus net/http's 4096 bytes of slack): a
longer head is `431 Request Header Fields Too Large` (1 MB when 0, as
Go's DefaultMaxHeaderBytes).

[Source: `std/http.xo:549`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L549)

#### Server.with_max_body {#Server.with_max_body}

```xo
fn (s: Server) with_max_body(n: Int) -> Server
```

The largest request body the server reads before a handler (64 MB when
0, XO_HTTP_MAX_BODY's default); a longer one is `413 Content Too
Large`. A route that needs a smaller cap wraps `max_body(n)`.

[Source: `std/http.xo:553`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L553)

#### Server.with_protocols {#Server.with_protocols}

```xo
fn (s: Server) with_protocols(p: Set[Protocol]) -> Server
```

The server speaking the protocols of p (Go's Server.Protocols;
decision 0434): #{Http1, Http2} by default; UnencryptedHttp2 serves
h2c with prior knowledge on a plain listener. serve fails on an empty
set or a TLS server with neither Http1 nor Http2.

[Source: `std/http.xo:619`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L619)

#### Server.with_h2_config {#Server.with_h2_config}

```xo
fn (s: Server) with_h2_config(c: H2Config) -> Server
```

The server's HTTP/2 settings (Go's Server.HTTP2; decision 0434).

[Source: `std/http.xo:621`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L621)

### Protocol {#Protocol}

```xo
enum Protocol {
  Http1
  Http2
  UnencryptedHttp2
} derive Display
```

The protocols a server or client speaks (Go's http.Protocols,
decision 0434).

[Source: `std/http.xo:556`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L556)

### H2Config {#H2Config}

```xo
struct H2Config {
  max_concurrent_streams: Int = 0
  max_read_frame_size: Int = 0
  max_receive_buffer_per_connection: Int = 0
  max_receive_buffer_per_stream: Int = 0
  max_decoder_header_table_size: Int = 0
  max_encoder_header_table_size: Int = 0
  send_ping_timeout: Duration = 0s
  ping_timeout: Duration = 0s
  write_byte_timeout: Duration = 0s
  extended_connect: Bool = false
  min_ping_interval: Duration = 0s
  ping_without_stream: Bool = false
  max_connection_age: Duration = 0s
  max_connection_age_grace: Duration = 0s
}
```

HTTP/2 settings (Go's http.HTTP2Config, decision 0434); 0 is the
default of each, and an out of range value is clamped as Go does.

[Source: `std/http.xo:567`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L567)

### CrossOrigin {#CrossOrigin}

```xo
struct CrossOrigin {
  trusted: Set[Str]
  bypass: List[Str]
}
```

Go's CrossOriginProtection (net/http, Go 1.25): rejects a cross origin
browser request that is not GET, HEAD or OPTIONS, by its Sec-Fetch-Site
field, or by an Origin whose host is not the request's Host when the
browser sends no Sec-Fetch-Site. A request from a trusted origin, or one
a bypass pattern (a Router pattern, `"POST /hook"`) matches, passes.

[Source: `std/http.xo:643`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L643)

#### CrossOrigin.check {#CrossOrigin.check}

```xo
fn (c: CrossOrigin) check(req: Request) -> () ! CrossOriginErr
```

Go's CrossOriginProtection.Check: Ok for a request it lets through.

[Source: `std/http.xo:660`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L660)

#### CrossOrigin.middleware {#CrossOrigin.middleware}

```xo
fn (c: CrossOrigin) middleware() -> fn(Request, Next) -> Response
```

CrossOriginProtection.Handler as a middleware: 403 with check's text,
as Go's http.Error writes it, for a request check rejects.

[Source: `std/http.xo:663`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L663)

### CrossOriginErr {#CrossOriginErr}

```xo
struct CrossOriginErr {
  msg: Str
}
```

The error of cross_origin and CrossOrigin.check: Go's texts.

[Source: `std/http.xo:649`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L649)

#### CrossOriginErr.display {#CrossOriginErr.display}

```xo
fn (e: CrossOriginErr) display() -> Str
```

[Source: `std/http.xo:653`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L653)

### TlsCert {#TlsCert}

```xo
type TlsCert = tls.TlsCert
```

A certificate chain with its private key (std.md 4.6): std/tls's
(decision 0433).

[Source: `std/http.xo:667`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L667)

### TlsErr {#TlsErr}

```xo
struct TlsErr {
  msg: Str
}
```

[Source: `std/http.xo:671`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L671)

#### TlsErr.display {#TlsErr.display}

```xo
fn (e: TlsErr) display() -> Str
```

The message (decision 0358).

[Source: `std/http.xo:676`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L676)

### HttpErr {#HttpErr}

```xo
enum HttpErr {
  Io(msg: Str)
  Canceled
}
```

[Source: `std/http.xo:678`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L678)

#### HttpErr.display {#HttpErr.display}

```xo
fn (e: HttpErr) display() -> Str
```

MSG for an Io, `canceled` (decision 0358).

[Source: `std/http.xo:684`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L684)

### Client {#Client}

```xo
struct Client {}
```

[Source: `std/http.xo:686`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L686)

#### Client.get {#Client.get}

```xo
fn (c: Client) get(url: Str) -> Response ! ClientErr uses net.dial
```

[Source: `std/http.xo:688`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L688)

#### Client.send {#Client.send}

```xo
fn (c: Client) send(req: Request) -> Response ! ClientErr uses net.dial
```

[Source: `std/http.xo:689`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L689)

#### Client.post_json {#Client.post_json}

```xo
fn (c: Client) post_json[T: Json](url: Str, v: T) -> Response ! ClientErr uses net.dial
```

[Source: `std/http.xo:690`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L690)

#### Client.with_roots {#Client.with_roots}

```xo
fn (c: Client) with_roots(pem: Bytes) -> Client ! TlsErr
```

The client trusting the certificates of pem instead of the system's
roots for https (std.md 4.6).

[Source: `std/http.xo:693`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L693)

#### Client.with_server_name {#Client.with_server_name}

```xo
fn (c: Client) with_server_name(name: Str) -> Client
```

The client's name for the server (Go's tls.Config.ServerName): sent as SNI and verified against the certificate in
place of the URL's host; "" keeps the URL's. A client with one has its own connections (decision 0541).

[Source: `std/http.xo:696`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L696)

#### Client.with_verify_conn {#Client.with_verify_conn}

```xo
fn (c: Client) with_verify_conn(f: fn(List[x509.Certificate]) -> () ! Str uses sync) -> Client
```

The client calling f with the server's certificates (leaf first) after the TLS handshake and its verification, before
any request byte is sent (Go's tls.Config.VerifyConnection); Err(text) fails the connection with that text. It runs
on every new connection, so a pinning check works with a self signed server. A client with one has its own
connections.

[Source: `std/http.xo:701`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L701)

#### Client.with_verify {#Client.with_verify}

```xo
fn (c: Client) with_verify(v: tls.Verify) -> Client
```

How the client checks the server's certificate for https (Go's InsecureSkipVerify when Verify.None, with
Verify.ChainOnly the chain without the name); the default is Verify.Full. UNSAFE alone: Verify.None accepts any
certificate, so a request on such a client fails ("tls: Verify.None needs a verify_conn ...") unless
with_verify_conn is set, which should pin the certificate (tls.pin_sha256, tls.pin_sha1). A client with one has
its own connections.

[Source: `std/http.xo:707`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L707)

#### Client.tls_options {#Client.tls_options}

```xo
fn (c: Client) tls_options() -> TlsOptions
```

[Source: `std/http.xo:716`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L716)

#### Client.with_cert {#Client.with_cert}

```xo
fn (c: Client) with_cert(cert: TlsCert) -> Client
```

The client presenting cert when an https server asks for a
certificate (Go's tls.Config.Certificates on a client; decision 0433).

[Source: `std/http.xo:719`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L719)

#### Client.with_protocols {#Client.with_protocols}

```xo
fn (c: Client) with_protocols(p: Set[Protocol]) -> Client
```

The client speaking the protocols of p (Go's Transport.Protocols;
decision 0434): with UnencryptedHttp2 and not Http1, an http:// URL
opens HTTP/2 with prior knowledge.

[Source: `std/http.xo:723`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L723)

#### Client.with_h2_config {#Client.with_h2_config}

```xo
fn (c: Client) with_h2_config(cfg: H2Config) -> Client
```

The client's HTTP/2 settings (Go's Transport.HTTP2; decision 0434).

[Source: `std/http.xo:725`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L725)

#### Client.with_idle_pings {#Client.with_idle_pings}

```xo
fn (c: Client) with_idle_pings(tasks: task.Group, clock: Clock) -> Client uses clock
```

The client's HTTP/2 connections pinged while idle too, as Go's http2
Transport pings a connection with no stream after ReadIdleTimeout:
a task in tasks takes each idle connection whose read silence reached
H2Config.send_ping_timeout out of the pool, sends a PING, and gives it
back at the ack, or closes it when no ack comes within ping_timeout,
so a dead connection is gone before a request picks it. Without it a
PING goes only while a request is open. The task ends with tasks.
Without send_ping_timeout it pings nothing. The connections it pings
keep their idle time (90 s, IdleConnTimeout, from their last
request). The HTTP/2 pool is process wide: a running task pings every
pooled connection of a client with idle pings, also one whose own
task's group has ended. On the Go backend, Go's Transport pings idle connections
itself, with or without this call, so it adds nothing; on wasm
nothing either.

[Source: `std/http.xo:740`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L740)

#### Client.open {#Client.open}

```xo
fn (c: Client) open(req: Request) -> ClientStream ! ClientErr uses net.dial
```

The request sent and the response's head read; its body follows on
the stream (redirects followed as send follows them).

[Source: `std/http.xo:775`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L775)

#### Client.with_redirects {#Client.with_redirects}

```xo
fn (c: Client) with_redirects(max: Int) -> Client
```

The client following at most max redirects (10 by default); 0 returns
a 3xx response as it came, its Location as the server sent it (Go's
ErrUseLastResponse; decision 0404).

[Source: `std/http.xo:794`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L794)

#### Client.with_max_idle_per_host {#Client.with_max_idle_per_host}

```xo
fn (c: Client) with_max_idle_per_host(n: Int) -> Client
```

The client keeping up to n idle HTTP/1.1 connections per host (its
address, and for https its server name) between requests (Go's
Transport.MaxIdleConnsPerHost): 0 is the default, 2 as Go's
DefaultMaxIdleConnsPerHost; a negative n keeps none. A service making
many concurrent calls to one backend raises it so connections are
reused instead of redialed. At most 100 idle connections are kept in
all (Go's MaxIdleConns).

[Source: `std/http.xo:802`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L802)

#### Client.with_max_response_header_bytes {#Client.with_max_response_header_bytes}

```xo
fn (c: Client) with_max_response_header_bytes(n: Int) -> Client
```

The client refusing an HTTP/1 response whose head (status line, fields
and the blank line) is over n bytes (Go's
Transport.MaxResponseHeaderBytes): the request fails with `net/http:
server response headers exceeded N bytes; aborted`. 0 or less is the
default, 1052672 (1 MiB plus 4096, the server's own cap), a deliberate
difference from Go's 10 MiB (decision #764).

[Source: `std/http.xo:809`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L809)

#### Client.with_dial_addr {#Client.with_dial_addr}

```xo
fn (c: Client) with_dial_addr(addr: Str) -> Client
```

The client dialing addr for every request (Go's Transport.DialContext to one address): `host:port`, or
`unix:PATH` for a Unix domain socket; the URL still gives the Host header, :authority and the TLS name. No proxy
is used, and an attenuated Net (Net.only) must admit addr.

[Source: `std/http.xo:813`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L813)

#### Client.with_proxy {#Client.with_proxy}

```xo
fn (c: Client) with_proxy(url: Url) -> Client
```

The client sending every request through the proxy at url (decision
0617 B; Go's http.ProxyURL): plain http in absolute form, https
through a CONNECT tunnel with TLS to the server inside; the URL's
user and password become Proxy-Authorization: Basic. An attenuated
Net must admit the proxy as well as each request's target.

[Source: `std/http.xo:819`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L819)

#### Client.with_proxy_for {#Client.with_proxy_for}

```xo
fn (c: Client) with_proxy_for(f: fn(Url) -> Url?) -> Client
```

The client asking f for each request's proxy, None to connect
directly, again for each redirect (Go's Transport.Proxy).

[Source: `std/http.xo:822`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L822)

#### Client.with_proxy_func {#Client.with_proxy_func}

```xo
fn (c: Client) with_proxy_func(f: fn(Url) -> Url? ! Str) -> Client
```

The client asking f for each request's proxy, None to connect
directly, again for each redirect (Go's Transport.Proxy, decision
0685): an Err fails the request as a ClientErr.Connect,
`proxyconnect: MESSAGE`. `httpproxy.proxy_from_env(env)` is one; it
follows HTTP_PROXY, HTTPS_PROXY and NO_PROXY.

[Source: `std/http.xo:828`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L828)

#### Client.with_jar {#Client.with_jar}

```xo
fn (c: Client) with_jar(store: CookieStore, clock: Clock) -> Client uses clock
```

The client keeping cookies in store (decision 0617 B; Go's
Client.Jar): each request, redirects too, carries store's cookies for
its URL after the request's own Cookie field, and each response's
Set-Cookie fields are stored, a redirect's included, at clock's time.
The installer pays (core 6.3): this call performs the store's effects
and `clock`; send, get and open stay `uses net.dial`. Use
`cookiejar.new_with()` (the public suffix list) for a jar a client
shares across sites.

[Source: `std/http.xo:844`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L844)

### TlsOptions {#TlsOptions}

```xo
struct TlsOptions {
  server_name: Str
  verify_conn: Bool
  custom_roots: Bool
  client_cert: Bool
  verify: tls.Verify
}
```

What a client's TLS settings are, for tests and diagnostics.

[Source: `std/http.xo:709`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L709)

### ReverseProxy {#ReverseProxy}

```xo
struct ReverseProxy {}
```

[Source: `std/http.xo:750`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L750)

#### ReverseProxy.with_rewrite {#ReverseProxy.with_rewrite}

```xo
fn (p: ReverseProxy) with_rewrite(f: fn(Request, Request) -> Request uses sync) -> ReverseProxy
```

The proxy applying f(in, out) to each outgoing request out after its
own rewrite, in being the request received (httputil's Rewrite with
ProxyRequest.In and Out).
A query that parses is forwarded as written, every value of a repeated
key included (as Go's); `url.query` shows each key's first value only,
so f checks a key that may repeat with query_all or raw_query. A query
that does not parse is forwarded rebuilt from what parsed (Go's
cleanQueryParams).

[Source: `std/http.xo:759`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L759)

#### ReverseProxy.serve {#ReverseProxy.serve}

```xo
fn (p: ReverseProxy) serve(req: Request, body: BodyReader) -> Response uses net.dial
```

Forwards req, its body read from body, and returns the target's
response with its body streamed back.

[Source: `std/http.xo:762`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L762)

### ResponseHead {#ResponseHead}

```xo
struct ResponseHead {
  status: Int
  headers: Map[Str, Str]
}
```

A response's status and header, without its body (decision 0404).

[Source: `std/http.xo:764`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L764)

### ClientStream {#ClientStream}

```xo
struct ClientStream {}
```

A response whose body is read as it arrives (decision 0404): from
Client.open, read with read or read_all and released with close (or
when the last copy goes): a body read to its end gives its connection
back to the client's pool, any other is closed.

[Source: `std/http.xo:772`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L772)

#### ClientStream.head {#ClientStream.head}

```xo
fn (s: ClientStream) head() -> ResponseHead
```

[Source: `std/http.xo:776`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L776)

#### ClientStream.tls_state {#ClientStream.tls_state}

```xo
fn (s: ClientStream) tls_state() -> TlsState?
```

What the response's TLS connection negotiated (Go's Response.TLS): the
server's certificates in peer_certificates and the chains that verified
them; None over a plain connection.

[Source: `std/http.xo:780`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L780)

#### ClientStream.read {#ClientStream.read}

```xo
fn (s: ClientStream) read(max: Int = 32768) -> Bytes? ! ClientErr uses net.dial
```

The next bytes of the body, at most max, None at its end; a body cut
short is Protocol (unexpected EOF), never an end.

[Source: `std/http.xo:783`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L783)

#### ClientStream.read_all {#ClientStream.read_all}

```xo
fn (s: ClientStream) read_all(max_size: Int = 1073741824) -> Bytes ! ClientErr uses net.dial
```

The rest of the body; Protocol past max_size bytes.

[Source: `std/http.xo:785`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L785)

#### ClientStream.close {#ClientStream.close}

```xo
fn (s: ClientStream) close()
```

Releases the stream's connection; again does nothing.

[Source: `std/http.xo:787`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L787)

#### ClientStream.trailers {#ClientStream.trailers}

```xo
fn (s: ClientStream) trailers() -> Map[Str, Str]
```

The response's trailers (Go's Response.Trailer, decision 0433), names
canonical; empty until read has returned None.

[Source: `std/http.xo:790`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L790)

### CookieStore {#CookieStore}

```xo
interface CookieStore[fx: Effects] {
  fn set_cookies(self, url: Url, cookies: List[Cookie], now: Time) uses fx
  fn cookies(self, url: Url, now: Time) -> List[Cookie] uses fx
}
```

Where a Client keeps cookies between requests (decision 0617 B;
Go's http.CookieJar): `cookiejar.Jar` is one. The store is given the
time (`now`) rather than reading a clock.

[Source: `std/http.xo:832`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L832)

### ClientErr {#ClientErr}

```xo
enum ClientErr {
  InvalidUrl(msg: Str)
  Connect(msg: Str)
  Timeout
  Protocol(msg: Str)
  Canceled
  Tls(err: tls.TlsErr)
}
```

[Source: `std/http.xo:846`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L846)

#### ClientErr.display {#ClientErr.display}

```xo
fn (e: ClientErr) display() -> Str
```

`invalid URL: MSG`, MSG for a Connect, `request timed out`, `protocol
error: MSG` (a Tls error's msg too), `canceled` (decision 0358).

[Source: `std/http.xo:861`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L861)

### Url {#Url}

```xo
struct Url {
  scheme: Str
  host: Str
  port: Int?
  path: Str
  query: Map[Str, Str]
  user: Str = ""
  password: Str? = None
}
```

[Source: `std/http.xo:865`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L865)

#### Url.display {#Url.display}

```xo
fn (u: Url) display() -> Str
```

The URL's text with its userinfo (Go's URL.String writes
Userinfo.String: the user and the password escaped, `@`, `/`, `?`
and `:` among them). Logs should use redacted.

[Source: `std/http.xo:882`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L882)

#### Url.redacted {#Url.redacted}

```xo
fn (u: Url) redacted() -> Str
```

display with a set password as `xxxxx` (Go's URL.Redacted).

[Source: `std/http.xo:885`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L885)

#### Url.to_url {#Url.to_url}

```xo
fn (u: Url) to_url() -> url.Url
```

The URL as std/url's full type (spec std 20.1), as Go's Request.URL
holds it: the host with brackets for an IPv6 address (its zone
decoded, as url.parse gives it) and `:port` when set, user and
password as its Userinfo (none when both are unset), the path as
it is (decoded, so raw_path is empty and escaped_path is Go's escape
of it), and the query as raw_query, Values.encode of its pairs (keys
sorted). http.Url keeps no fragment.

[Source: `std/http.xo:894`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L894)

### UrlErr {#UrlErr}

```xo
struct UrlErr {
  msg: Str
}
```

[Source: `std/http.xo:896`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L896)

#### UrlErr.display {#UrlErr.display}

```xo
fn (e: UrlErr) display() -> Str
```

The message (decision 0358).

[Source: `std/http.xo:901`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L901)

### BodyCoder {#BodyCoder}

```xo
struct BodyCoder {
  write: fn(Bytes) -> Bytes uses sync
  flush: fn() -> Bytes uses sync
  finish: fn() -> Bytes uses sync
}
```

A stream encoder for a streamed response body (decision 0674): each
call returns the encoded bytes it made, as std/compress's and
std/brotli's Compressor do (write, flush, finish). The functions may
lock (`uses sync`): a coder keeps its compressor behind a Mutex.

[Source: `std/http.xo:911`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L911)

## Functions

### router {#router}

```xo
fn router() -> Router
```

[Source: `std/http.xo:23`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L23)

### check_pattern {#check_pattern}

```xo
fn check_pattern(pattern: Str) -> () ! PatternErr
```

Whether `handle` takes pattern (ADR 0798): Go's parse error, such as
`http: parsing "/{x": bad wildcard segment (must end with '}')`.

[Source: `std/http.xo:36`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L36)

### serve_component {#serve_component}

```xo
fn serve_component(r: Router)
```

Serves the request a wasi:http component was called with through r
(decision 0447): main builds the router and calls this; faults off
the wasm backend.

[Source: `std/http.xo:61`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L61)

### parse_cookie {#parse_cookie}

```xo
fn parse_cookie(line: Str) -> List[Cookie] ! CookieErr
```

The cookies of a Cookie field's value (Go's ParseCookie).

[Source: `std/http.xo:353`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L353)

### parse_set_cookie {#parse_set_cookie}

```xo
fn parse_set_cookie(line: Str) -> Cookie ! CookieErr
```

The cookie of a Set-Cookie field's value (Go's ParseSetCookie).

[Source: `std/http.xo:355`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L355)

### key {#key}

```xo
fn key[T](name: Str) -> Key[T]
```

[Source: `std/http.xo:366`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L366)

### new_request {#new_request}

```xo
fn new_request(method: Str, url: Str, headers: Map[Str, Str] = {}, body: Bytes = b"") -> Request
```

[Source: `std/http.xo:369`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L369)

### dump_request {#dump_request}

```xo
fn dump_request(req: Request, body: Bool = true) -> Bytes
```

req as an HTTP/1.1 server received it (Go's httputil.DumpRequest): the
request line with the URL's path and query, Host, the header fields
sorted by name (Transfer-Encoding and Trailer left out), a blank line,
and the body when body. For debugging; the output is Go's byte for byte.

[Source: `std/http.xo:374`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L374)

### dump_request_out {#dump_request_out}

```xo
fn dump_request_out(req: Request, body: Bool = true) -> Bytes ! ClientErr
```

req as the client sends it (Go's httputil.DumpRequestOut): the request
line, Host, User-Agent (Go-http-client/1.1 unless set), Content-Length,
the other fields sorted by name, then the client's Accept-Encoding:
gzip, a blank line, and the body when body. ClientErr.Protocol for a
URL the client cannot send (another scheme, no host).

[Source: `std/http.xo:380`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L380)

### dump_response {#dump_response}

```xo
fn dump_response(resp: Response, body: Bool = true) -> Bytes
```

resp as a server writes it over HTTP/1.1 (Go's httputil.DumpResponse):
the status line, Content-Length, the fields sorted by name
(Content-Length, Transfer-Encoding and Trailer from the header left
out), a blank line, and the body when body. A stream's body is not
included.

[Source: `std/http.xo:386`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L386)

### json {#json}

```xo
fn json[T: Json](status: Int, v: T) -> Response
```

[Source: `std/http.xo:393`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L393)

### serve_content {#serve_content}

```xo
fn serve_content(req: Request, name: Str, modtime: Time?, content: Bytes, headers: Map[Str, Str] = {}) -> Response
```

The response net/http's ServeContent writes for req from content
(decision 0306): Range requests (206, or multipart/byteranges for
several), the conditional requests against modtime and an ETag in
headers (304, 412), 416 for a range outside the content, the
Content-Type from headers, name's extension, or the content, and
Last-Modified, Accept-Ranges, Content-Length. headers are the fields
a Go handler sets on its ResponseWriter before the call.

[Source: `std/http.xo:401`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L401)

### file_server {#file_server}

```xo
fn file_server(fs: Fs, strip: Str = "") -> fn(Request) -> Response uses fs.read
```

Go's FileServer over fs, behind StripPrefix(strip) when strip is set
(decision 0607): the request's path cleaned and read through fs (the
sandbox), `index.html` for a directory, Go's redirects and directory
listing, files through serve_content, and Go's error texts (`404 page
not found`, `403 Forbidden`, `500 Internal Server Error`).

[Source: `std/http.xo:407`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L407)

### text {#text}

```xo
fn text(status: Int, s: Str) -> Response
```

[Source: `std/http.xo:408`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L408)

### empty {#empty}

```xo
fn empty(status: Int) -> Response
```

[Source: `std/http.xo:409`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L409)

### redirect {#redirect}

```xo
fn redirect(req: Request, url: Str, status: Int) -> Response
```

Go's Redirect: a response of status with `Location: url`; a url with
no scheme and no host is resolved against req's escaped path (Go's
rules: the path's directory, `.` and `..` cleaned, a trailing slash
kept, the query kept apart), non ASCII bytes of the Location percent
encoded; a GET or HEAD gets `text/html; charset=utf-8` and a GET the
body `<a href="URL">Status Text</a>.` and two newlines (Go prints the body with Fprintln).

[Source: `std/http.xo:416`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L416)

### status_text {#status_text}

```xo
fn status_text(code: Int) -> Str
```

The text of an HTTP status code, as Go's http.StatusText (`Not Found` for 404); empty for a code Go does not name.

[Source: `std/http.xo:419`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L419)

### error_page {#error_page}

```xo
fn error_page(status: Int, msg: Str) -> Response
```

Go's Error: `text/plain; charset=utf-8`, `X-Content-Type-Options:
nosniff`, the body msg and a newline.

[Source: `std/http.xo:422`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L422)

### not_found {#not_found}

```xo
fn not_found() -> Response
```

Go's NotFound: error_page(404, "404 page not found").

[Source: `std/http.xo:424`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L424)

### error_html {#error_html}

```xo
fn error_html(status: Int, title: Str, detail: Str) -> Response
```

An HTML error page: text/html (nosniff), the title in \<title> and
\<h1>, the detail in \<p>, both escaped (std.md 4.3).

[Source: `std/http.xo:427`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L427)

### stream {#stream}

```xo
fn stream[fx: Effects](status: Int, f: fn(BodyWriter) -> () ! IoErr uses fx) -> Response uses fx
```

[Source: `std/http.xo:428`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L428)

### pipe {#pipe}

```xo
fn pipe() -> (PipeWriter, BodyReader)
```

A body written by one task while another sends it (Go's io.Pipe,
decision 0433): the reader goes to Request.with_body_reader, each
write waits until the request has taken its bytes.

[Source: `std/http.xo:495`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L495)

### server {#server}

```xo
fn server(l: Listener, r: Router) -> Server
```

[Source: `std/http.xo:525`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L525)

### max_body {#max_body}

```xo
fn max_body(n: Int) -> fn(Request, Next) -> Response
```

A middleware that answers `413` with Go's MaxBytesReader text
(`http: request body too large`) for a body over n bytes (a streamed
body is capped at n as it is read).

[Source: `std/http.xo:626`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L626)

### timeout_handler {#timeout_handler}

```xo
fn timeout_handler(clock: Clock[clock], d: Duration, msg: Str = "") -> fn(Request, Next) -> Response uses clock
```

Go's TimeoutHandler as middleware: the rest of the chain runs under
task.with_timeout(clock, d); one that has not returned its Response by
then is canceled and the client gets 503 Service Unavailable with msg
as the body (Go's Timeout HTML page when msg is empty), its
Content-Type sniffed as Go does. A stream response's body is written
after the handler returns, so only the time to return it counts. The
handler is canceled at its next cancellation point (core 7.2): one
that computes without blocking answers when it reaches one, where Go
answers 503 at the deadline and leaves its goroutine running.

[Source: `std/http.xo:636`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L636)

### cross_origin {#cross_origin}

```xo
fn cross_origin(trusted: List[Str] = [], bypass: List[Str] = []) -> CrossOrigin ! CrossOriginErr
```

A CrossOrigin trusting the origins `scheme://host[:port]` given (Go's
AddTrustedOrigin, whose errors these are) and passing requests the
bypass patterns match (AddInsecureBypassPattern).

[Source: `std/http.xo:658`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L658)

### tls_cert {#tls_cert}

```xo
fn tls_cert(cert_pem: Bytes, key_pem: Bytes) -> TlsCert ! TlsErr
```

Parses a PEM certificate chain and its PEM private key (std.md 4.6).

[Source: `std/http.xo:669`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L669)

### client {#client}

```xo
fn client(net: Net, timeout: Duration = 30s) -> Client
```

[Source: `std/http.xo:687`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L687)

### reverse_proxy {#reverse_proxy}

```xo
pub fn reverse_proxy(client: Client, target: Url) -> ReverseProxy
```

A reverse proxy to target, for a handle_stream route:
`r.handle_stream("/api/", fn(req, body) { p.serve(req, body) })`. It forwards each request to
target (decision 0404, httputil.ReverseProxy with SetURL and
SetXForwarded): the target's scheme and host, its path joined before
the request's, the queries merged; hop-by-hop fields removed both
ways; X-Forwarded-For, -Host and -Proto set; rewrite applied last;
the body streamed both ways, redirects returned as they came. A
failure to reach the target is 502, a timeout 504.

[Source: `std/http.xo:749`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L749)

### parse_url {#parse_url}

```xo
fn parse_url(s: Str) -> Url ! UrlErr
```

[Source: `std/http.xo:863`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L863)

### gzip_responses {#gzip_responses}

```xo
fn gzip_responses(min_size: Int = 1024, level: compress.Level = compress.Level.Default) -> fn(Request, Next) -> Response
```

A middleware that compresses responses with gzip when the request
accepts it (std.md 4.7, decision 0305): `r.wrap(http.gzip_responses())`.

[Source: `std/http.xo:905`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L905)

### encoded_responses {#encoded_responses}

```xo
fn encoded_responses(token: Str, min_size: Int, whole: fn(Bytes) -> Bytes, stream: fn() -> BodyCoder) -> fn(Request, Next) -> Response
```

A middleware that encodes responses as gzip_responses does, with the
Content-Encoding `token` (decision 0674): the same rules (status, an
existing Content-Encoding or Content-Range, compressed types, Vary,
weak ETags, min_size for a buffered body, no sniffing of a stream),
when Accept-Encoding allows `token` or `*` with q > 0. `whole`
encodes a buffered body; `stream` makes a coder for each streamed
response, which its writes go through (a flush after the coder's).
std/brotli's `responses` is `encoded_responses("br", ...)`.

[Source: `std/http.xo:925`](https://github.com/xo-lang/xo/blob/main/std/http.xo#L925)
