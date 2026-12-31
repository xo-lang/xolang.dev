---
title: "Extended packages (xo-lang/x)"
linkTitle: "Extended packages"
description: "xo-lang/x: 45 official first-party extended modules maintained by the Xo team outside the lean ~40-package core standard library (typed OS bindings, AI/LLM, gRPC, Protobuf, OTLP, MCP, OAuth2, WebSocket, WebRTC, WebAuthn, UI/TUI/VT, XML/TOML/YAML/CSV/CBOR, HTML/Template, Image, Mail, Crypto, Hash, Collections, Profiling)."
weight: 16
toc: true
---

[xo-lang/x](https://github.com/xo-lang/x) holds 45 official first-party
extended modules maintained by the Xo team outside the lean ~40-package core
standard library (`std/`), each an independent subdirectory module under
`github.com/xo-lang/x/<package>`.

Where `std/` covers the core runtime, networking, TLS, HTTP, SQL, JSON,
cryptography, compression, regular expressions, archives, and testing,
`xo-lang/x` holds higher-level protocols, data formats, media codecs, web
templates, AI and model formats, UI and terminal frameworks, profiling
handlers, and typed OS foreign-symbol bindings (`sys/darwin`, `sys/linux`,
`sys/windows`) that evolve independently of the core standard library and are
served from `proxy.xolang.org`. For community ports of third-party Go
libraries, see [Community packages](/docs/community-packages/).

## Use a package

Each package is its own module in a subdirectory. Require only the ones your
program needs in `xo.mod`:

```text
module example.com/myapp
edition preview

require github.com/xo-lang/x/yaml v0.1.0
```

or with `xo get`:

```sh
xo get github.com/xo-lang/x/yaml@v0.1.0
```

then import it in your source:

```xo
use github.com/xo-lang/x/yaml
```

Packages that use typed OS foreign-symbol bindings (`extern "<os>"`, such as
`sys/darwin`, `sys/linux`, and `sys/windows`) require Xo 0.68.0+ and a `vouch`
entry in `xo.mod` (see [Dependencies and capabilities](/docs/dependencies/)).

## The packages

### System bindings

| Module | Import Path | Description |
| --- | --- | --- |
| [sys/darwin](https://github.com/xo-lang/x/tree/main/sys/darwin) | `github.com/xo-lang/x/sys/darwin` | Typed Darwin `libSystem.B.dylib` process, `sysctl`, `ioctl`/`fcntl`, and Mach bindings (`extern "darwin"`). Requires Xo 0.68.0+. |
| [sys/linux](https://github.com/xo-lang/x/tree/main/sys/linux) | `github.com/xo-lang/x/sys/linux` | Typed Linux `libc.so.6` process, `prctl`, `ioctl`/`fcntl`, and `epoll` bindings (`extern "linux"`). Requires Xo 0.68.0+. |
| [sys/windows](https://github.com/xo-lang/x/tree/main/sys/windows) | `github.com/xo-lang/x/sys/windows` | Typed Windows `kernel32.dll` process, job object, and console bindings (`extern "windows"`). Requires Xo 0.68.0+. |

### AI, model formats, and numerics

| Module | Import Path | Description |
| --- | --- | --- |
| [ai](https://github.com/xo-lang/x/tree/main/ai) | `github.com/xo-lang/x/ai` | Unified streaming, tool-calling, and structured-output LLM client across OpenAI, Anthropic, and local `xollm`. |
| [gguf](https://github.com/xo-lang/x/tree/main/gguf) | `github.com/xo-lang/x/gguf` | GGUF v2/v3 model file reader and metadata inspector. |
| [ndarray](https://github.com/xo-lang/x/tree/main/ndarray) | `github.com/xo-lang/x/ndarray` | Multi-dimensional dense numeric arrays and views. |
| [quant](https://github.com/xo-lang/x/tree/main/quant) | `github.com/xo-lang/x/quant` | Quantized tensor formats (FP8 E4M3/E5M2, INT8, NF4) over `x/ndarray`. |
| [safetensors](https://github.com/xo-lang/x/tree/main/safetensors) | `github.com/xo-lang/x/safetensors` | SafeTensors model file reader, writer, and tensor decoder. |
| [tokenizer](https://github.com/xo-lang/x/tree/main/tokenizer) | `github.com/xo-lang/x/tokenizer` | Pure-Xo BPE, SentencePiece, GGUF/HuggingFace vocab, and chat-template tokenization without GPU deps. |

### Networking, RPC, auth, and protocols

| Module | Import Path | Description |
| --- | --- | --- |
| [amqp](https://github.com/xo-lang/x/tree/main/amqp) | `github.com/xo-lang/x/amqp` | AMQP 0-9-1 client and in-memory test broker (`amqp/amqptest`). |
| [crypto](https://github.com/xo-lang/x/tree/main/crypto) | `github.com/xo-lang/x/crypto` | Extended cryptography: `crypto/bcrypt`, `crypto/hpke` (RFC 9180), and `crypto/otp` (TOTP/HOTP). |
| [grpc](https://github.com/xo-lang/x/tree/main/grpc) | `github.com/xo-lang/x/grpc` | gRPC over HTTP/2 client, server, interceptors, load balancing, health (`grpc/grpchealth`), and reflection (`grpc/grpcreflect`). |
| [httpext](https://github.com/xo-lang/x/tree/main/httpext) | `github.com/xo-lang/x/httpext` | Extended HTTP helpers: `norm`, `idna`, `publicsuffix`, `cookiejar`, and `httpproxy`. |
| [jwt](https://github.com/xo-lang/x/tree/main/jwt) | `github.com/xo-lang/x/jwt` | JSON Web Token (RFC 7519) signing and verification. |
| [mail](https://github.com/xo-lang/x/tree/main/mail) | `github.com/xo-lang/x/mail` | RFC 5322 mail message parser and `mail/smtp` client. |
| [mcp](https://github.com/xo-lang/x/tree/main/mcp) | `github.com/xo-lang/x/mcp` | Model Context Protocol (MCP) server and client over `std/jsonrpc` and SSE for tools, resources, and prompts. |
| [oauth2](https://github.com/xo-lang/x/tree/main/oauth2) | `github.com/xo-lang/x/oauth2` | OAuth 2.0 authorization code + PKCE (RFC 7636), device-code flow (RFC 8628), client credentials, token refresh, and token cache. |
| [otlp](https://github.com/xo-lang/x/tree/main/otlp) | `github.com/xo-lang/x/otlp` | OpenTelemetry OTLP/HTTP and OTLP/gRPC exporter for traces, metrics, and logs. |
| [protobuf](https://github.com/xo-lang/x/tree/main/protobuf) | `github.com/xo-lang/x/protobuf` | Protocol Buffers wire format plus `protowire`, `protoparse`, `protodesc`, `protowkt`, `protojson`, and `prototext`. |
| [sse](https://github.com/xo-lang/x/tree/main/sse) | `github.com/xo-lang/x/sse` | Server-Sent Events (WHATWG) parser, writer, and client `Source`. |
| [webauthn](https://github.com/xo-lang/x/tree/main/webauthn) | `github.com/xo-lang/x/webauthn` | Pure-Xo WebAuthn / passkey registration and ES256 (ECDSA P-256) assertion verification. |
| [webrtc](https://github.com/xo-lang/x/tree/main/webrtc) | `github.com/xo-lang/x/webrtc` | Pure-Xo WebRTC data-channel stack: STUN/ICE, DTLS, SCTP, relay, and agent/pipe framing. |
| [websocket](https://github.com/xo-lang/x/tree/main/websocket) | `github.com/xo-lang/x/websocket` | RFC 6455 WebSocket client (`dial`) and server (`accept`/`accept_tls`) with permessage-deflate. |

### Data formats, encoding, templates, and media

| Module | Import Path | Description |
| --- | --- | --- |
| [asn1](https://github.com/xo-lang/x/tree/main/asn1) | `github.com/xo-lang/x/asn1` | ASN.1 DER/BER encoding and decoding plus `asn1/charset` character-set transcoding. |
| [brotli](https://github.com/xo-lang/x/tree/main/brotli) | `github.com/xo-lang/x/brotli` | Pure-Xo Brotli (RFC 7932) decompressor. |
| [cbor](https://github.com/xo-lang/x/tree/main/cbor) | `github.com/xo-lang/x/cbor` | CBOR (RFC 8949) encoder, decoder, diagnostic notation, and JSON bridge. |
| [csv](https://github.com/xo-lang/x/tree/main/csv) | `github.com/xo-lang/x/csv` | RFC 4180 CSV reader, writer, streaming `Reader`, and map parser. |
| [hash](https://github.com/xo-lang/x/tree/main/hash) | `github.com/xo-lang/x/hash` | Non-cryptographic hashes and encodings: `base32`, `crc64`, `adler32`, `fnv`, and `maphash`. |
| [html](https://github.com/xo-lang/x/tree/main/html) | `github.com/xo-lang/x/html` | HTML escaping, `htmlent` entities, `htmltok` tokenizer, and `htmlparse` WHATWG tree builder. |
| [image](https://github.com/xo-lang/x/tree/main/image) | `github.com/xo-lang/x/image` | Image types and pure-Xo `image/png`, `image/jpeg`, and `image/gif` codecs. |
| [template](https://github.com/xo-lang/x/tree/main/template) | `github.com/xo-lang/x/template` | Text and context-aware HTML templates over `std/json.Value`. |
| [toml](https://github.com/xo-lang/x/tree/main/toml) | `github.com/xo-lang/x/toml` | TOML v1.0 parser, encoder, and `std/json` decoder. |
| [xml](https://github.com/xo-lang/x/tree/main/xml) | `github.com/xo-lang/x/xml` | XML 1.0 tokenizer, tree parser, encoder, and `xml/xmlcodec`. |
| [yaml](https://github.com/xo-lang/x/tree/main/yaml) | `github.com/xo-lang/x/yaml` | YAML 1.2 / `yaml.v3` scanner, parser, node composer, resolver, and emitter. |

### Scheduling, data structures, and utilities

| Module | Import Path | Description |
| --- | --- | --- |
| [backoff](https://github.com/xo-lang/x/tree/main/backoff) | `github.com/xo-lang/x/backoff` | Exponential backoff and retry policies with jitter. |
| [collections](https://github.com/xo-lang/x/tree/main/collections) | `github.com/xo-lang/x/collections` | Generic `collections/deque` ring-buffer deque and `collections/heap` binary heap. |
| [cron](https://github.com/xo-lang/x/tree/main/cron) | `github.com/xo-lang/x/cron` | Cron expression parser and next-run schedule calculator. |
| [migrate](https://github.com/xo-lang/x/tree/main/migrate) | `github.com/xo-lang/x/migrate` | SQL schema migration runner and version tracker. |
| [rate](https://github.com/xo-lang/x/tree/main/rate) | `github.com/xo-lang/x/rate` | Token-bucket rate limiter. |
| [tabwriter](https://github.com/xo-lang/x/tree/main/tabwriter) | `github.com/xo-lang/x/tabwriter` | Elastic tab-stop column aligner. |
| [timego](https://github.com/xo-lang/x/tree/main/timego) | `github.com/xo-lang/x/timego` | Go-style reference-time (`Mon Jan 2 15:04:05 MST 2006`) formatter and parser. |

### UI, terminal, and profiling

| Module | Import Path | Description |
| --- | --- | --- |
| [pprof](https://github.com/xo-lang/x/tree/main/pprof) | `github.com/xo-lang/x/pprof` | HTTP profiling handlers (`index`, `cmdline`, `profile`, `heap`, `goroutine`, `trace`, `symbol`) for `std/http.Router`. |
| [tui](https://github.com/xo-lang/x/tree/main/tui) | `github.com/xo-lang/x/tui` | Terminal UI primitives, ANSI Markdown renderer, Mermaid diagram renderer, and spinners. |
| [ui](https://github.com/xo-lang/x/tree/main/ui) | `github.com/xo-lang/x/ui` | Server-authoritative reactive UI framework with optimistic client replicas and WebSocket sync. |
| [vt](https://github.com/xo-lang/x/tree/main/vt) | `github.com/xo-lang/x/vt` | Headless VT100/ANSI terminal screen buffer, scrollback snapshots, and repaint diffing. |

## Checking and license

The repository's `scripts/check.sh` runs `xo test` for every module and
`xo bind --check` on generated OS binding files:

```sh
bash scripts/check.sh
```

All packages in `xo-lang/x` are licensed under the MIT license (see
[LICENSE](https://github.com/xo-lang/x/blob/main/LICENSE)).
