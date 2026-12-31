---
title: "Documentation"
description: "Start here: install Xo, write a first program, and find the specification."
---

Xo (pronounced *ex-oh*) is a small, statically typed language for backends, tools, web
services, and AI, designed so AI agents can write, check, cross compile, and debug
programs with fast, structured feedback.

- [Why Xo? (FAQ)](faq/): what Xo is for, how it relates to Go, and what experimental means.
- [Xo and Go](xo-and-go/): how they relate, where each is the better choice, and measured numbers with sources.
- [Xo and Rust](xo-and-rust/), [Xo and TypeScript](xo-and-typescript/), [Xo and Python](xo-and-python/): the same comparison against each, with the rows where Xo is slower.
- [Performance](performance/): measured speed, memory, compile time and binary size against Go, each figure linked to its results file, with the rows where Xo is behind.
- [Getting started](getting-started/): build the toolchain and run a first program.
- [A tour of Xo](tour/): twelve short steps through the language.
- [Dependencies and capabilities](dependencies/): limit what a dependency can do, with ceilings, the effect lock, vouches, and `xo audit`.
- [Cloud SDKs](sdks/): community SDKs for AWS, Azure and Google Cloud, checked against their Go SDKs.
- [Extended packages (xo-lang/x)](extended-packages/): 45 official first-party extended modules maintained by the Xo team outside the lean ~40-package core `std/` (typed OS bindings, AI/LLM, gRPC, Protobuf, OTLP, MCP, OAuth2, WebSocket, WebRTC, WebAuthn, UI/TUI/VT, XML/TOML/YAML/CSV/CBOR, HTML/Template, Image, Mail, Crypto, Hash, Collections, Profiling).
- [Community packages](community-packages/): xo-lang/ports, Xo ports of 30 widely used Go libraries, each its own module with its upstream license and ported tests.
- [LLM inference](llm/): xo-lang/llm, model inference on macOS (Metal) and Windows and Linux (Vulkan), LoRA and GRPO training on Metal, an OpenAI and Anthropic compatible server that Claude Code connects to, and the Ambient plugin framework and Hxo coding agent built on it, written in Xo.
- [Diagnostic codes](diagnostics/): every error code, with an example and a fix.
- [Roadmap](/roadmap/): what is done, in progress, and next on the way to 1.0.
- [Core language specification](spec/core/): the source of truth for syntax and semantics.
- [Standard library](spec/std/): prelude methods and the `std` packages.
- [Conventions](spec/conventions/): how to write Xo, each rule marked enforced (by the checker, `xo fmt` or `xo vet`) or advisory, with its source.
- [Standard library reference](https://pkg.xolang.org/std/): every std module's API at the current release, with its status and a one-line summary, on pkg.xolang.org.
- [Standard library coverage](std-coverage/): which of Go's standard library packages Xo covers, what is beyond Go, the gaps, and a maturity level for each module with its evidence.

Every page is also available as Markdown for agents: add `index.md` to its URL,
or start from [/llms.txt](/llms.txt).
