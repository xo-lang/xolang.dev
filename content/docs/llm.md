---
title: "LLM inference and training in Xo"
linkTitle: "LLM inference"
description: "xo-lang/llm: language model inference and LoRA/GRPO training on macOS (Metal), inference on Windows and Linux (Vulkan), an OpenAI and Anthropic compatible API server that Claude Code and other coding harnesses connect to, and a coding agent, all written in Xo."
weight: 17
toc: true
---

[xo-lang/llm](https://github.com/xo-lang/llm) is a larger program written
in Xo: language model inference and training, an API server, evaluation
tools and a coding agent, with no Python and no ML framework. It is open
source under the MIT license, like Xo. This page follows the repository
as published on 2026-12-09
([e2c57d9](https://github.com/xo-lang/llm/commit/e2c57d9c0abb)).

## What is in it

- **engine/metal** (macOS on Apple silicon): Metal Shading Language
  kernels built in Xo and compiled when the engine starts. It reads 4 bit
  and 8 bit MLX safetensors checkpoints in place, decodes requests in
  continuous batches, decodes speculatively with a model's MTP
  (multi-token prediction) head, loads LoRA adapters while running, trains
  LoRA adapters and runs GRPO on the GPU, and fuses an adapter into a
  model's weights (`bin/metal fuse-lora`).
- **engine/vulkan** (Windows and Linux): a Vulkan 1.1 compute backend with
  its SPIR-V shaders embedded, which loads the system's Vulkan library at
  run time, so no Vulkan SDK is needed. It reads GGUF (`Q4_0`, `Q4_K`,
  `Q5_K`, `Q6_K`, `Q8_0`) and safetensors checkpoints on NVIDIA, AMD and
  Intel GPUs, and loads LoRA adapters while running.
- **engine/chat** and **serve**: the server both backends share. It speaks
  the OpenAI and Anthropic APIs, with chat templates, tool-call parsers,
  sampler plugins and optional LLGuidance constrained decoding;
  `serve/proxy` puts the Anthropic endpoint in front of llama.cpp's
  server.
- **agent**: a coding agent CLI and daemon with tools confined to its
  workspace (read, search, edit with `xo check` and `xo test` after each
  edit, write, shell, checkpoints, memory, MCP and subagents). It talks to
  `bin/metal serve`, `bin/vulkan serve` or any OpenAI or Anthropic style
  server, and its `bench-swe` command runs SWE-bench style tasks and
  collects multi-turn trajectories for GRPO. It does not depend on the
  engine and builds on its own.
- **train**: Xo benchmark runners (`eval`, `eval-agent`), a GRPO
  rollout collector (`collect-grpo`), a miner of fail-to-pass commits for
  SWE tasks (`mine-swe`), and Xo drill and eval suites.
- **bench** and **docs**: benchmark scripts with dated results, and a
  playbook of what was learned about training, Metal and agent harnesses.

The repository's
[README](https://github.com/xo-lang/llm#readme) lists the model families
each backend reads, and
[engine/README.md](https://github.com/xo-lang/llm/blob/main/engine/README.md)
gives each family's checkpoint, settings and measured speed.

## Requirements

As the repository's README lists them:

- **macOS (Metal)**: an Apple silicon Mac, the Xcode command line tools
  (`clang`), and Xo from the
  [releases](https://github.com/xo-lang/xo/releases).
- **Windows or Linux (Vulkan)**: a GPU driver with Vulkan 1.1 or later
  (NVIDIA, AMD or Intel), `clang` with `llvm-ar` (or `ar`), and Xo. No
  Vulkan SDK.
- **Optional, for LLGuidance**: Rust (`cargo`), only to build the
  `libllguidance` shared library for grammar and JSON Schema constrained
  decoding.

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
Windows the steps are the same in PowerShell; the
[README](https://github.com/xo-lang/llm#quick-start) has them.

## The API server

`metal serve` and `vulkan serve` expose the same HTTP server:

- **OpenAI**: `POST /v1/chat/completions` (streaming, tool calling,
  `reasoning_content`) and `GET /v1/models`.
- **Anthropic**: `POST /v1/messages` and `POST /v1/messages/count_tokens`
  (streaming, tool use, thinking blocks, prompt KV cache reuse).
- **LoRA hot loading**: `POST /v1/lora` with `{"dir": "/path/to/adapter"}`
  loads an adapter, `{"dir": ""}` unloads it.
- **Diagnostics**: `GET /stats`.

### Structured outputs with LLGuidance

Constrained decoding (JSON Schema, Lark grammars, regular expressions)
works the same on Metal and Vulkan through
[LLGuidance](https://github.com/guidance-ai/llguidance), loaded at run
time from an optional shared library: nothing is needed when it is not
used. `scripts/build-llguidance.sh` builds it on macOS and Linux; the
server finds it in `bin/`, or at `XO_LLGUIDANCE_LIB`. A request then
takes `response_format` (`json_object` or `json_schema`), `grammar` (Lark,
compatible with llama.cpp), `lark_grammar`, `json_schema` or `regex`. On
thinking models the constraint starts after the thinking block, and
requests with `tools` get their tool calls constrained to the tools'
schemas. The
[README](https://github.com/xo-lang/llm#structured-outputs-with-llguidance-optional)
has the details and the switches.

## Use it with Claude Code and other harnesses

Start the server once with enough context for a coding agent
(`XO_QWEN_POS=65536` on Metal, `XO_VULKAN_CTX=32768` on Vulkan):

```sh
XO_QWEN_POS=65536 ./bin/metal serve MODEL_DIR 127.0.0.1:8089
```

**Claude Code** connects directly, with no proxy, because the server
implements the Anthropic Messages API:

```sh
ANTHROPIC_BASE_URL=http://127.0.0.1:8089 ANTHROPIC_AUTH_TOKEN=local ANTHROPIC_API_KEY=local claude --model local
```

The server ignores the token's value and serves the loaded model whatever
the `--model` name.

**OpenAI compatible harnesses** (Codex, Aider, OpenCode, Cline, Continue,
Cursor) use `http://127.0.0.1:8089/v1` as the base URL with any API key,
for example Aider:

```sh
OPENAI_API_BASE=http://127.0.0.1:8089/v1 OPENAI_API_KEY=local aider --model openai/local
```

The [README](https://github.com/xo-lang/llm#using-with-claude-code-and-other-harnesses)
has the Codex CLI provider settings, the settings for editor extensions,
and two optional server guards for long agent loops on thinking models
(`XO_THINKING_BUDGET`, `XO_REPEAT_BREAKER`).

**The repository's own agent** runs against the same server:

```sh
./bin/agent run --workspace /path/to/project --llm http://127.0.0.1:8089/v1 --model local --xo xo "Fix the failing test and run xo test ./..."
```

[agent/README.md](https://github.com/xo-lang/llm/blob/main/agent/README.md)
describes its tools, the daemon and `bench-swe`.

## Training and fusion on Metal

`bin/metal` trains LoRA adapters and runs GRPO on Apple silicon with its
own Metal autograd, and fuses an adapter into the model in one pass, with
no Python, PyTorch or `mlx_lm`:

```sh
./bin/metal train-lora --model MODEL_DIR --data train.jsonl --out out-lora --rank 16 --alpha 32 --steps 50
./bin/metal train-grpo --model MODEL_DIR --data rollouts.jsonl --out out-grpo --kl-beta 0.08
./bin/metal fuse-lora --model MODEL_DIR --adapter out-grpo/final --out fused-model-4bit --align 64
```

`train-lora` and `train-grpo` cover dense transformers (Llama, Gemma,
Qwen); `train-q4-lora` and `train-q4-grpo` the Qwen4-35B-A3B mixture of
experts model. `bin/train` evaluates a served model on the Xo suites and
collects GRPO rollouts with the agent, so serving, rollouts, training and
fusion run in one loop of Xo programs.

The repository's README compares this with Python's `mlx==0.32.5` and
`mlx_lm` on `Qwen4-35B-A3B-MLX-4bit` on an Apple M5 Ultra and reports, in
its own words, a warm SFT step at `T=2048` "`1.38×` faster/step" (with
`--fast-sft 1`), "`~1.5×–1.8×` less total peak RAM", and a 35B LoRA fuse
"`2.95×` faster" with "`21.5×` less peak RAM"; its
[table](https://github.com/xo-lang/llm#native-metal-training--fusion-vs-python--mlx)
gives the measured times, memory and gradient parity behind each figure.

## How it was built

[How we built an inference library in Xo that runs faster than MLX](/blog/inference-faster-than-mlx/)
tells how the engine was written and measured against MLX.

xo-lang/llm is updated with each Xo release. Model names in the
repository say which checkpoints the engine reads; the project is not
affiliated with or endorsed by their makers.
