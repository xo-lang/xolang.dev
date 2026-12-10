#!/bin/bash
# check-titles.sh: page names are in sentence case (owner, 2026-12-10, task
# #1906: "Community Packages" -> "Community packages"). Fails when a page's
# front matter title or linkTitle capitalizes a word that is not its first
# word (or the first after a colon), unless the word is a proper noun on
# the allowlist below or is not a plain word (an acronym such as GGUF, a
# code name such as std/http or XO0101, a word with digits). Blog posts and
# release notes keep the titles they were published with and are not
# checked. README.md "Page names" states the rule.
# CHECK_TITLES_DIR names the content directory (default content; tests).
set -euo pipefail
cd "$(dirname "$0")/.."
exec python3 -I - "${CHECK_TITLES_DIR:-content}" <<'PY'
import os, re, sys

# proper nouns that keep their capital anywhere in a title
ALLOW = set("""
Xo Go Hxo Ambient Claude Code Codex Cursor Aider Metal Vulkan Windows Linux
macOS GitHub Homebrew Finan Python Rust Mac Apple Intel AMD NVIDIA Docker
Unicode Mermaid Markdown JSON Google Azure Amazon Cloudflare Anthropic
OpenAI DeepSeek Qwen Gemma WebAssembly Wasm Hugo Playground Proven Solid
TypeScript JavaScript Swift Kotlin Java
""".split())
# Xo's prelude types and std type names (code identifiers, as in the
# diagnostic titles "a Map value read, changed, and stored back")
ALLOW |= set("""
Result Option Ok Err Some None Map Set List Str Bytes Int Float Bool Buf
StrBuilder BytesBuilder Mutex Xml Json Duration Time Chan Task
""".split())

root = sys.argv[1]
bad = []
for dirpath, dirs, files in os.walk(root):
    rel = os.path.relpath(dirpath, root)
    if rel.split(os.sep)[0] in ("blog", "releases"):
        continue
    for f in sorted(files):
        if not f.endswith(".md"):
            continue
        p = os.path.join(dirpath, f)
        with open(p, encoding="utf-8") as fh:
            text = fh.read()
        m = re.match(r"---\n(.*?)\n---\n", text, re.S)
        if not m:
            continue
        for key in ("title", "linkTitle"):
            km = re.search(r'^%s:\s*"?(.*?)"?\s*$' % key, m.group(1), re.M)
            if not km:
                continue
            t = km.group(1)
            first = True
            for w in re.findall(r"\S+", t):
                word = w.strip("()[],.;!?\"'`")
                if first:
                    first = w.endswith(":")
                    continue
                if w.endswith(":"):
                    first = True
                if re.fullmatch(r"[A-Z][a-z]+", word) and word not in ALLOW:
                    bad.append(f"{p}: {key} {t!r}: {word!r} (sentence case: lowercase it, or add a proper noun to check-titles.sh's ALLOW)")
for b in bad:
    print("check-titles: " + b)
if bad:
    sys.exit(1)
print("check-titles: ok")
PY
