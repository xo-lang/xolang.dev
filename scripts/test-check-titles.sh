#!/bin/bash
# test-check-titles.sh: check-titles.sh fails on a Title Case title or
# linkTitle ("Community Packages", task #1906) and passes sentence case,
# proper nouns on its allowlist, code names, the first word after a colon,
# and blog and release titles (not checked).
set -euo pipefail
cd "$(dirname "$0")/.."
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
page() { # PATH TITLE [LINKTITLE]
  mkdir -p "$(dirname "$t/$1")"
  { echo ---; echo "title: \"$2\""; [ -z "${3:-}" ] || echo "linkTitle: \"$3\""; echo ---; echo body; } >"$t/$1"
}
fail=0
check() { # NAME WANT(ok|fail) [GREP]
  local out rc=0
  out=$(CHECK_TITLES_DIR=$t scripts/check-titles.sh 2>&1) || rc=$?
  if { [ "$2" = ok ] && [ $rc = 0 ]; } || { [ "$2" = fail ] && [ $rc != 0 ] && grep -q -- "${3:-}" <<<"$out"; }; then
    echo "PASS $1"
  else
    echo "FAIL $1 (rc $rc)"; printf '%s\n' "$out" | sed 's/^/    /'; fail=1
  fi
}
page docs/a.md "Community packages" "Community packages"
page docs/b.md "LLM inference with Metal and Vulkan on macOS"
page docs/c.md "XO0204: a Result from a Map, std/http and GGUF"
page docs/d.md "Use it with Claude Code"
page blog/e.md "Malware Blocked: A Post Title"
page releases/f.md "Xo 0.60.2 Release Notes"
check "sentence case, proper nouns, code names and blog titles pass" ok
page docs/g.md "Community Packages"
check "a Title Case title fails, naming the word" fail "'Packages'"
rm "$t/docs/g.md"
page docs/h.md "Community packages" "Standard Library"
check "a Title Case linkTitle fails" fail "linkTitle 'Standard Library'"
rm "$t/docs/h.md"
page _index.md "Xo Language"
check "a home page title is checked too" fail "'Language'"
exit "$fail"
