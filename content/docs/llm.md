---
title: "LLM inference in Xo"
linkTitle: "LLM inference"
description: "xo-lang/llm: language model inference on macOS (Metal) and on Windows and Linux (Vulkan), an OpenAI and Anthropic compatible API server, and a coding agent, all written in Xo."
weight: 17
toc: true
---

[xo-lang/llm](https://github.com/xo-lang/llm) is a larger program written
in Xo: language model inference, an API server and a coding agent. It is
open source under the MIT license, like Xo.

The engine runs models on the GPU with no ML framework, through one of two
backends:

- **Metal** (macOS on Apple silicon): Metal Shading Language kernels built
  in Xo and compiled when the engine starts. A model's safetensors files
  are read in place, so a model of any size opens at the cost of its
  header.
- **Vulkan** (Windows and Linux): a Vulkan 1.1 compute backend with its
  SPIR-V shaders embedded, which loads the system's Vulkan library at run
  time, so no Vulkan SDK is needed. It reads GGUF (`Q4_0`, `Q4_K`, `Q5_K`,
  `Q6_K`, `Q8_0`) and safetensors checkpoints, on NVIDIA, AMD and Intel
  GPUs.

## What is in it

- **engine**: the Metal and Vulkan kernels and model code for several
  model families. Metal reads 4 bit MLX safetensors checkpoints as
  downloaded from Hugging Face; Vulkan reads GGUF and safetensors. Both
  load LoRA adapters while running. The repository's
  [engine/README.md](https://github.com/xo-lang/llm/blob/main/engine/README.md)
  lists each family's checkpoint, settings and measured speed.
- **serve**: the engine's server, the same on both backends, speaks the OpenAI
  (`/v1/chat/completions`, `/v1/models`) and Anthropic (`/v1/messages`)
  APIs, and `serve/proxy` puts the Anthropic endpoint in front of
  llama.cpp's server.
- **agent**: a coding agent daemon and CLI that talks to any Anthropic
  style server over HTTP.

## Requirements

- Xo: any release since 0.58.0.
- **macOS (Metal)**: an Apple silicon Mac with enough memory for the
  model's weights, and the Xcode command line tools (clang), for the
  engine's small Objective-C bridge to Metal.
- **Windows or Linux (Vulkan)**: a GPU driver with Vulkan 1.1 or later
  (NVIDIA, AMD or Intel), and clang with `llvm-ar` (or `ar`). No Vulkan
  SDK.

## Quick start

On macOS (Metal):

```sh
git clone https://github.com/xo-lang/llm && cd llm
sh engine/chat/build.sh && sh engine/metal/build.sh
(cd engine/metal && xo build -o ../../bin/metal .)
./bin/metal kcheck
./bin/metal gen MODEL_DIR "Write a haiku about Metal." 64
./bin/metal serve MODEL_DIR 127.0.0.1:8089
```

On Linux (Vulkan):

```sh
git clone https://github.com/xo-lang/llm && cd llm
sh engine/chat/build.sh && sh engine/vulkan/build.sh
(cd engine/vulkan && xo build -o ../../bin/vulkan .)
./bin/vulkan kcheck
./bin/vulkan gen MODEL.gguf "What is 2+2?" 32
./bin/vulkan serve MODEL.gguf 127.0.0.1:8089
```

`kcheck` compiles every kernel and exits nonzero if one fails. On
Windows the steps are the same in PowerShell; the repository's
[README](https://github.com/xo-lang/llm#readme) has them, with the model
list for each backend, the layout and a `curl` example for the server.

## How it was built

[How we built an inference library in Xo that runs faster than MLX](/blog/inference-faster-than-mlx/)
tells how the engine was written and measured against MLX.

xo-lang/llm is updated with each Xo release. Model names in the
repository say which checkpoints the engine reads; the project is not
affiliated with or endorsed by their makers.
