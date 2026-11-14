#!/usr/bin/env python3
# gen-stdcov.py XO_REPO WEBSITE_REPO: writes content/docs/std-coverage.md from the xo repo's committed files.
# The generator lives in the xo repository as scripts/stdcov (decision 0616 section 5); this wrapper runs it in
# XO_REPO, a checkout of xo-lang/xo at the commit to describe (it needs go, git and the checkout's tags):
#   python3 scripts/gen-stdcov.py ~/path/to/xo . [-today YYYY-MM-DD]   then review the diff.
# Further arguments go to scripts/stdcov (-today pins the date its staleness notes are judged on).
import os, subprocess, sys

if len(sys.argv) < 3:
    sys.exit("usage: gen-stdcov.py XO_REPO WEBSITE_REPO [stdcov flags]")
xo, web = sys.argv[1], sys.argv[2]
if not os.path.isfile(os.path.join(xo, "scripts", "stdcov", "main.go")):
    sys.exit(f"gen-stdcov.py: {xo} has no scripts/stdcov (xo main after c474fdd4a, release 0.52 or later)")
out = os.path.abspath(os.path.join(web, "content", "docs", "std-coverage.md"))
sys.exit(subprocess.run(["go", "run", "./scripts/stdcov", "-o", out] + sys.argv[3:], cwd=xo).returncode)
