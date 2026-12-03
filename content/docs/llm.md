---
title: "LLM inference in Xo"
linkTitle: "LLM inference"
description: "xo-lang/llm: language model inference on Apple silicon Metal, an OpenAI and Anthropic compatible API server, and a coding agent, all written in Xo."
weight: 17
toc: true
---

[xo-lang/llm](https://github.com/xo-lang/llm) is a larger program written
in Xo: language model inference, an API server and a coding agent. It is
open source under the MIT license, like Xo.

The engine runs models on the GPU of an Apple silicon Mac through Metal,
with no ML framework. Its kernels are Metal Shading Language text built in
Xo and compiled when the engine starts, and a model's safetensors files are
read in place, so a model of any size opens at the cost of its header.

## What is in it

- **engine**: Metal kernels and model code for several model families,
  read from 4 bit MLX safetensors checkpoints as downloaded from Hugging
  Face. The repository's
  [engine/README.md](https://github.com/xo-lang/llm/blob/main/engine/README.md)
  lists each family's checkpoint, settings and measured speed.
- **serve**: the engine's server speaks the OpenAI
  (`/v1/chat/completions`, `/v1/models`) and Anthropic (`/v1/messages`)
  APIs, and `serve/proxy` puts the Anthropic endpoint in front of
  llama.cpp's server.
- **agent**: a coding agent daemon and CLI that talks to any Anthropic
  style server over HTTP.

## Requirements

- macOS on Apple silicon, with enough memory for the model's weights.
- Xo: any release since 0.58.0.
- The Xcode command line tools (clang), for the engine's small Objective-C
  bridge to Metal.

## Quick start

```sh
git clone https://github.com/xo-lang/llm && cd llm/engine/metal
./build.sh && xo build -o metalgen .
./metalgen kcheck
./metalgen gen MODEL_DIR "Write a haiku about Metal." 64
./metalgen serve MODEL_DIR 127.0.0.1:8089
```

`kcheck` compiles every Metal kernel and exits nonzero if one fails.
The repository's [README](https://github.com/xo-lang/llm#readme) has the
model list, the layout and a `curl` example for the server.

## How it was built

[How we built an inference library in Xo that runs faster than MLX](/blog/inference-faster-than-mlx/)
tells how the engine was written and measured against MLX.

xo-lang/llm is updated with each Xo release. Model names in the
repository say which checkpoints the engine reads; the project is not
affiliated with or endorsed by their makers.
