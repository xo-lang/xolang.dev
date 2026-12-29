---
title: "Extended packages (xo-lang/x)"
linkTitle: "Extended packages"
description: "xo-lang/x: 19 official first-party extended packages maintained by the Xo team outside the core standard library (typed OS bindings, AI/LLM, gRPC, Protobuf, OTLP, MCP, OAuth2, WebRTC, WebAuthn, UI/TUI/VT, YAML, AMQP)."
weight: 16
toc: true
---

[xo-lang/x](https://github.com/xo-lang/x) holds 19 official first-party
extended packages maintained by the Xo team outside the core standard library
(`std/`), each an independent subdirectory module under
`github.com/xo-lang/x/<package>`.

Where `std/` covers the core runtime, networking, cryptography, HTTP, SQL,
and data formats, `xo-lang/x` holds higher-level protocols, AI and model
formats, UI and terminal frameworks, and typed OS foreign-symbol bindings
(`sys/darwin`, `sys/linux`, `sys/windows`) that evolve independently of the
core standard library. For community ports of third-party Go libraries, see
[Community packages](/docs/community-packages/).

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

### AI and model formats

| Module | Import Path | Description |
| --- | --- | --- |
| [ai](https://github.com/xo-lang/x/tree/main/ai) | `github.com/xo-lang/x/ai` | Unified streaming, tool-calling, and structured-output LLM client across OpenAI, Anthropic, and local `xollm`. |
| [gguf](https://github.com/xo-lang/x/tree/main/gguf) | `github.com/xo-lang/x/gguf` | GGUF v2/v3 model file reader and metadata inspector. |
| [safetensors](https://github.com/xo-lang/x/tree/main/safetensors) | `github.com/xo-lang/x/safetensors` | SafeTensors model file reader, writer, and tensor decoder. |
| [tokenizer](https://github.com/xo-lang/x/tree/main/tokenizer) | `github.com/xo-lang/x/tokenizer` | Pure-Xo BPE, SentencePiece, GGUF/HuggingFace vocab, and chat-template tokenization without GPU deps. |

### Networking, RPC, auth, and protocols

| Module | Import Path | Description |
| --- | --- | --- |
| [amqp](https://github.com/xo-lang/x/tree/main/amqp) | `github.com/xo-lang/x/amqp` | AMQP 0-9-1 client and in-memory test broker (`amqp/amqptest`). |
| [grpc](https://github.com/xo-lang/x/tree/main/grpc) | `github.com/xo-lang/x/grpc` | gRPC over HTTP/2 client, server, interceptors, load balancing, health (`grpc/grpchealth`), and reflection (`grpc/grpcreflect`). |
| [mcp](https://github.com/xo-lang/x/tree/main/mcp) | `github.com/xo-lang/x/mcp` | Model Context Protocol (MCP) server and client over `std/jsonrpc` and `std/sse` for tools, resources, and prompts. |
| [oauth2](https://github.com/xo-lang/x/tree/main/oauth2) | `github.com/xo-lang/x/oauth2` | OAuth 2.0 authorization code + PKCE (RFC 7636), device-code flow (RFC 8628), client credentials, token refresh, and token cache. |
| [otlp](https://github.com/xo-lang/x/tree/main/otlp) | `github.com/xo-lang/x/otlp` | OpenTelemetry OTLP/HTTP and OTLP/gRPC exporter for traces, metrics, and logs. |
| [protobuf](https://github.com/xo-lang/x/tree/main/protobuf) | `github.com/xo-lang/x/protobuf` | Protocol Buffers wire format plus `protowire`, `protoparse`, `protodesc`, `protowkt`, `protojson`, and `prototext`. |
| [webauthn](https://github.com/xo-lang/x/tree/main/webauthn) | `github.com/xo-lang/x/webauthn` | Pure-Xo WebAuthn / passkey registration and ES256 (ECDSA P-256) assertion verification. |
| [webrtc](https://github.com/xo-lang/x/tree/main/webrtc) | `github.com/xo-lang/x/webrtc` | Pure-Xo WebRTC data-channel stack: STUN/ICE, DTLS, SCTP, relay, and agent/pipe framing. |

### UI, terminal, and serialization

| Module | Import Path | Description |
| --- | --- | --- |
| [tui](https://github.com/xo-lang/x/tree/main/tui) | `github.com/xo-lang/x/tui` | Terminal UI primitives, ANSI Markdown renderer, Mermaid diagram renderer, and spinners. |
| [ui](https://github.com/xo-lang/x/tree/main/ui) | `github.com/xo-lang/x/ui` | Server-authoritative reactive UI framework with optimistic client replicas and WebSocket sync. |
| [vt](https://github.com/xo-lang/x/tree/main/vt) | `github.com/xo-lang/x/vt` | Headless VT100/ANSI terminal screen buffer, scrollback snapshots, and repaint diffing. |
| [yaml](https://github.com/xo-lang/x/tree/main/yaml) | `github.com/xo-lang/x/yaml` | YAML 1.2 / `yaml.v3` scanner, parser, node composer, resolver, and emitter. |

## Checking and license

The repository's `scripts/check.sh` runs `xo test` for every module and
`xo bind --check` on generated OS binding files:

```sh
bash scripts/check.sh
```

All packages in `xo-lang/x` are licensed under the MIT license (see
[LICENSE](https://github.com/xo-lang/x/blob/main/LICENSE)).
