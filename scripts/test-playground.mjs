#!/usr/bin/env node
// End to end test of the playground in headless Chrome, over the DevTools
// protocol (no npm dependencies).
//
// Usage: .tools/bin/hugo --gc --minify && node scripts/test-playground.mjs [url]
//
// Without a url it serves public/ on a free localhost port. It runs every
// example (tour programs must print examples/tour/*/output.txt; mistakes
// must report the code in examples/mistakes/*/check.txt; `use go` and a
// server are refused) with its run times, and the safety limits, and
// checks the download notice, example links, share links, highlighting,
// squiggles and their tooltips, the refusal of tests (for now), the REPL
// page's walkthrough (every entry of data/repl.json typed by its button
// and run, its output as the step expects), the layout
// at phone width of the playground and the home page (SHOTS=dir saves
// screenshots of it), and the section highlight of the docs index.
// CHROME_FLAGS adds browser flags
// (CI passes --no-sandbox: Ubuntu runners forbid Chrome's sandbox). Set
// CHROME to the browser binary if it is not in the default macOS place.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, normalize } from "node:path";

const SITE = new URL("..", import.meta.url).pathname;
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".gz": "application/gzip", ".png": "image/png", ".webp": "image/webp", ".xml": "application/xml" };

let failures = 0;
const BEACON = /cloudflareinsights\.com/;
const fail = (name, msg) => { failures++; console.log(`FAIL ${name}: ${msg}`); };
const pass = (name, msg = "") => console.log(`ok   ${name}${msg ? ": " + msg : ""}`);

// ---- static server for public/ ----

function serve() {
  const root = join(SITE, "public");
  if (!existsSync(join(root, "play", "index.html"))) throw new Error("build the site first: .tools/bin/hugo --gc --minify");
  const server = createServer((req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (p.includes("..")) { res.writeHead(400).end(); return; }
    let f = join(root, p);
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
    if (!existsSync(f)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "content-type": TYPES[extname(f)] || "application/octet-stream" });
    res.end(readFileSync(f));
  });
  return new Promise((r) => server.listen(0, "127.0.0.1", () => r(server)));
}

// ---- Chrome over the DevTools protocol ----

async function browser() {
  const profile = mkdtempSync(join(tmpdir(), "xo-play-test-"));
  const port = 9300 + Math.floor(Math.random() * 500);
  const extra = (process.env.CHROME_FLAGS || "").split(" ").filter(Boolean);
  const proc = spawn(CHROME, ["--headless=new", ...extra, `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--window-size=1300,900", "about:blank"], { stdio: "ignore" });
  let ws;
  for (let i = 0; i < 100 && !ws; i++) {
    try {
      const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
      if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
    } catch (e) {}
    if (!ws) await new Promise((r) => setTimeout(r, 200));
  }
  if (!ws) throw new Error("Chrome did not start");
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waits = new Map();
  const logs = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waits.has(d.id)) { waits.get(d.id)(d); waits.delete(d.id); }
    else if (d.method === "Runtime.exceptionThrown") logs.push("exception: " + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
    // Cloudflare's analytics beacon runs only on xolang.dev (baseof.html);
    // its reports can fail in a headless browser, which is not the page's fault
    else if (d.method === "Log.entryAdded" && d.params.entry.level === "error" && !BEACON.test((d.params.entry.url || "") + " " + d.params.entry.text)) logs.push("error: " + d.params.entry.text);
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; waits.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Page.enable");
  return {
    logs,
    async go(url) {
      await send("Page.navigate", { url });
      // the page's module script has run: its ready flag, or (before the flag
      // was deployed) the problems list its start fills
      await this.until("document.readyState === 'complete' && (document.getElementById('play-code') || document.getElementById('repl')) && (document.documentElement.dataset.playReady === '1' || document.getElementById('play-problems').childElementCount > 0)");
    },
    async eval(expr) {
      const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || "evaluation failed");
      return r.result.result.value;
    },
    async until(expr, ms = 120000) {
      const t = Date.now();
      for (;;) {
        const v = await this.eval(expr).catch(() => null);
        if (v) return v;
        if (Date.now() - t > ms) throw new Error("timed out waiting for " + expr);
        await new Promise((r) => setTimeout(r, 150));
      }
    },
    // viewport emulates a screen of w by h CSS pixels (a phone if mobile)
    async viewport(w, h, mobile) {
      await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: mobile ? 3 : 1, mobile });
    },
    // shot saves a screenshot when SHOTS names a directory
    async shot(name) {
      if (!process.env.SHOTS) return;
      const r = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(process.env.SHOTS, name + ".png"), Buffer.from(r.result.data, "base64"));
    },
    // close stops the Chrome this function started and removes its
    // profile once it has exited (the caller exits right after)
    async close() {
      ws.close();
      const exited = new Promise((r) => proc.once("exit", r));
      proc.kill();
      await Promise.race([exited, new Promise((r) => setTimeout(r, 5000))]);
      // Chrome's helper processes can still be writing the profile after
      // the main process exits (ENOTEMPTY on CI): retry, and never let
      // the cleanup fail a run whose tests passed
      try {
        rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
      } catch (e) {
        console.log(`warning: could not remove the Chrome profile ${profile}: ${e.code || e.message}`);
      }
    },
  };
}

// ---- page helpers (evaluated in the page) ----

const HELPERS = `
window.t = {
  set(src) { const c = document.getElementById('play-code'); c.value = src; c.dispatchEvent(new Event('input')); },
  idle() { const r = document.getElementById('play-run'), s = document.getElementById('play-test'); return !r.disabled && !s.disabled && r.textContent === 'run' && s.textContent === 'test'; },
  async press(id) {
    document.getElementById(id).click();
    await new Promise(r => setTimeout(r, 250));
    while (!this.idle()) await new Promise(r => setTimeout(r, 100));
    return { out: document.getElementById('play-output').innerText, problems: document.getElementById('play-problems').innerText };
  },
};
true`;

function examples(group) {
  const dir = join(SITE, "examples", group);
  return readdirSync(dir).filter((d) => statSync(join(dir, d)).isDirectory()).map((name) => {
    const read = (f) => existsSync(join(dir, name, f)) ? readFileSync(join(dir, name, f), "utf8") : null;
    const native = readdirSync(join(dir, name)).some((f) => f.endsWith(".c"));
    // deny rules in its xo.mod: the playground compiles main.xo alone
    const mod = /^deny /m.test(read("xo.mod") ?? "");
    return { name, source: read("main.xo"), output: read("output.txt"), check: read("check.txt"), native, mod };
  });
}

const SAFETY = [
  ["infinite loop is stopped", "fn main(os: Os) {\n  var i = 0\n  while true {\n    i = i + 1\n  }\n}\n", (r) => /ran for more than 10 s/.test(r.out)],
  ["output is capped, HTML stays text", "fn main(os: Os) {\n  while true {\n    os.stdio.println(\"<img src=x onerror=alert(1)>\")\n  }\n}\n", (r) => /truncated at 1 MB/.test(r.out)],
  ["memory is capped", "fn main(os: Os) {\n  var xs: List[Str] = []\n  while true {\n    xs.push(\"abcdefghijabcdefghijabcdefghijabcdefghij${xs.len()}\")\n  }\n}\n", (r) => /out of memory/.test(r.out) && /\[exit 2/.test(r.out)],
  ["no files", "fn main(os: Os) ! {\n  let s = os.fs.read_text(\"/etc/passwd\")?\n  os.stdio.println(s)\n}\n", (r) => /error: (Io|.*(input\/output error|not permitted|not found|no such file))/.test(r.out) && !/root:/.test(r.out)],
  ["use go is refused", "use go \"os/exec\"\n\nfn main(os: Os) {\n}\n", (r) => /`use go` is not supported in the playground/.test(r.out)],
  ["sleep works", "fn main(os: Os) {\n  os.stdio.println(\"a\")\n  os.clock.sleep(200ms)\n  os.stdio.println(\"b\")\n}\n", (r) => /a\nb\n/.test(r.out)],
];

// replPage runs the REPL page's walkthrough (see main).
async function replPage(b, base) {
  const steps = JSON.parse(readFileSync(join(SITE, "data", "repl.json"), "utf8")).steps;
  await b.go(base + "/repl/");
  // a session's entries keep its definitions, a value prints with its
  // type, an error says its code, an entry's output shows, and a std
  // module the first load lacks is fetched; then a fresh page for the
  // walkthrough. Without JSPI the page says why.
  await b.eval(`(() => { const ok = document.getElementById('play-consent-ok'); if (ok && !ok.closest('[hidden]')) ok.click(); return true; })()`);
  if (await b.eval(`typeof WebAssembly.Suspending === 'function'`)) {
    const replRun = async (src) => {
      const n = await b.eval(`Number(document.getElementById('repl').dataset.replDone || 0)`);
      await b.eval(`(() => { const i = document.getElementById('play-repl-in'); i.value = ${JSON.stringify(src)}; document.getElementById('play-repl-form').requestSubmit(); return true; })()`);
      await b.until(`Number(document.getElementById('repl').dataset.replDone || 0) > ${n}`, 120000);
      return b.eval(`document.getElementById('play-repl-log').innerText`);
    };
    const t0 = Date.now();
    await replRun("1 + 2");
    const first = Date.now() - t0;
    await replRun("let xs = [3, 1, 2]");
    await replRun("fn sq(x: Int) -> Int { x * x }");
    const t1 = Date.now();
    await replRun("sq(xs.len())");
    const later = Date.now() - t1;
    await replRun("nope(1)");
    await replRun("os.stdio.println(\"hi\")");
    // a std module the first load does not have: its pack is fetched
    await replRun("use std/path");
    const log = await replRun("path.base(\"/a/b.txt\")");
    const want = [/› 1 \+ 2\n3( {2}: Int)?\n/, /› sq\(xs\.len\(\)\)\n9( {2}: Int)?\n/, /› nope\(1\)\n1:1: XO0601 [^\n]*\n›/, /\nhi\n/, /› path\.base\("\/a\/b\.txt"\)\n"?b\.txt"?/];
    const miss = want.filter((r) => !r.test(log));
    if (miss.length) fail("repl page", miss.join(" ") + "\n" + log.slice(-800));
    else pass("repl page keeps definitions, values, errors, output", `first ${first} ms, later ${later} ms, compiler memory ${await b.eval(`document.getElementById('repl').dataset.replMem`)} MB`);
  } else {
    const msg = await b.eval(`document.getElementById('play-repl-log').innerText + (document.getElementById('play-repl-in').disabled ? ' [disabled]' : '')`);
    if (/needs WebAssembly JavaScript Promise Integration/.test(msg) && /\[disabled\]/.test(msg)) pass("repl page says it needs JSPI");
    else fail("repl page without JSPI", msg);
  }
  await b.go(base + "/repl/");
  if (!(await b.eval(`typeof WebAssembly.Suspending === 'function'`))) {
    pass("repl page skipped: no JSPI in this browser");
    return;
  }
  const n = () => b.eval(`Number(document.getElementById('repl').dataset.replDone || 0)`);
  const typed = () => b.eval(`Number(document.getElementById('repl').dataset.typed || 0)`);
  // the button types the entry a character at a time: part of it shows
  // first, then all of it
  await b.eval(`document.querySelector('#repl-step [data-try="0"]').click(); true`);
  const part = await b.eval(`new Promise((r) => setTimeout(() => r(document.getElementById('play-repl-in').value), 30))`);
  await b.until(`Number(document.getElementById('repl').dataset.typed || 0) >= 1`, 15000);
  const whole = await b.eval(`document.getElementById('play-repl-in').value`);
  if (whole === steps[0].tries[0].src && part.length < whole.length) pass("repl page: type it types the entry", JSON.stringify(part) + " then " + JSON.stringify(whole));
  else fail("repl page: type it", JSON.stringify({ part, whole }));
  await b.eval(`document.getElementById('play-repl-in').value = ''; true`);
  const t0 = Date.now();
  let entries = 0;
  for (const [k, s] of steps.entries()) {
    await b.eval(`document.querySelectorAll('#repl-progress button')[${k}].click(); true`);
    const bad = [];
    for (const [j, t] of s.tries.entries()) {
      const before = await b.eval(`document.getElementById('play-repl-log').innerText`);
      const errs = await b.eval(`document.querySelectorAll('#play-repl-log .play-err').length`);
      const done = await n(), ty = await typed();
      await b.eval(`document.querySelector('#repl-step [data-try="${j}"]').click(); true`);
      await b.until(`Number(document.getElementById('repl').dataset.typed || 0) > ${ty}`, 15000);
      // Enter, as the visitor presses it
      await b.eval(`document.getElementById('play-repl-in').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); true`);
      await b.until(`Number(document.getElementById('repl').dataset.replDone || 0) > ${done}`, 120000);
      entries++;
      const after = await b.eval(`document.getElementById('play-repl-log').innerText`);
      // the reply: what the entry added after its own echo
      // (a value's type, which a compiler with 99bc271e2 prints after it, is
      // not part of what the step expects)
      const out = after.slice(before.length).split("\n").slice(t.src.split("\n").length).map((l) => l.replace(/ {2}: .*$/, "")).join("\n").trim();
      const newErrs = (await b.eval(`document.querySelectorAll('#play-repl-log .play-err').length`)) - errs;
      const ok = t.expect === "" ? newErrs === 0 : new RegExp(t.expect, "m").test(out);
      if (!ok) bad.push(JSON.stringify(t.src) + " printed " + JSON.stringify(out.slice(0, 300)) + ", want " + (t.expect === "" ? "no error" : "/" + t.expect + "/"));
    }
    if (bad.length) fail("repl page step " + (k + 1) + " (" + s.title + ")", bad.join("\n  "));
    else pass("repl page step " + (k + 1) + " (" + s.title + "): " + s.tries.length + " entries");
    if (k === 4) await b.shot("repl-desktop");
    // every code card shows its whole entry: long lines wrap, never clip
    const clipped = await b.eval(`[...document.querySelectorAll('.repl-try pre, #play-repl-in')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent.slice(0, 30))`);
    if (clipped.length) fail("repl page step " + (k + 1) + ": code cards clipped", clipped.join(", "));
  }
  pass("repl page: " + entries + " entries", ((Date.now() - t0) / 1000).toFixed(1) + " s");
  // the step reached survives a reload
  await b.eval(`document.querySelectorAll('#repl-progress button')[3].click(); true`);
  await b.go(base + "/repl/");
  const kept = await b.eval(`document.getElementById('repl').dataset.step`);
  if (kept === "3") pass("repl page: the step reached survives a reload");
  else fail("repl page: step after a reload", kept);
}

async function main() {
  const server = process.argv[2] ? null : await serve();
  const base = process.argv[2] || `http://127.0.0.1:${server.address().port}`;
  const b = await browser();
  try {
    // the notice: nothing is checked or downloaded before consent
    await b.go(base + "/play/");
    await b.eval(HELPERS);
    const before = await b.eval(`({ shown: !document.getElementById('play-consent').hidden, problems: document.getElementById('play-problems').innerText })`);
    if (before.shown && /Download the toolchain/.test(before.problems)) pass("download notice shown, nothing checked before consent");
    else fail("download notice", JSON.stringify(before));
    await b.eval(`document.getElementById('play-run').click(); true`);
    if (await b.eval(`document.getElementById('play-output').innerText.includes('Press run')`)) pass("run before consent does nothing");
    else fail("run before consent", "the output changed");
    await b.eval(`document.getElementById('play-consent-ok').click(); true`);
    await b.until(`/No problems/.test(document.getElementById('play-problems').innerText)`);
    pass("consent loads the compiler and checks");

    // highlighting
    const hl = await b.eval(`[...document.querySelectorAll('#play-hl span')].map(s => s.className + ':' + s.textContent).slice(0, 400).join(' ')`);
    for (const want of ["xk:fn", "xs:\"hello\"", "xt:Str", "xf:greet", "xsi:${"]) {
      if (hl.includes(want)) pass("highlights " + want);
      else fail("highlighting", "missing " + want);
    }

    // the tour's examples run with their output (times after the first
    // are printed); a server cannot run here, and `use go` is refused
    const times = [];
    for (const x of examples("tour")) {
      if (x.native) {
        // C files (use c): native only, so not in the example menu and no playground link on its page
        const listed = await b.eval(`[...document.querySelectorAll('#play-example option')].some((o) => o.textContent === ${JSON.stringify(x.name)})`);
        if (!listed) pass("tour/" + x.name + " not offered (C files, native only)");
        else fail("tour/" + x.name, "listed in the playground's examples though it needs C files");
        continue;
      }
      await b.eval(`t.set(${JSON.stringify(x.source)}); true`);
      const t0 = Date.now();
      const r = await b.eval(`t.press('play-run')`);
      if (/^\s*use\s+go\b/m.test(x.source)) {
        if (/`use go` is not supported in the playground/.test(r.out)) pass("tour/" + x.name + " refused (use go)");
        else fail("tour/" + x.name, JSON.stringify(r.out.slice(0, 300)));
      } else if (x.name === "webservice") {
        if (/does not support/.test(r.out) && !/\[exit 0 in/.test(r.out)) pass("tour/webservice refused to run");
        else fail("tour/webservice", JSON.stringify(r.out.slice(0, 300)));
      } else if (x.output) {
        times.push(Date.now() - t0);
        if (r.out.startsWith(x.output) && /\[exit 0 in/.test(r.out)) pass("tour/" + x.name);
        else fail("tour/" + x.name, JSON.stringify(r.out.slice(0, 300)));
      }
    }
    pass("run times", times.map((t) => (t / 1000).toFixed(1) + " s").join(", "));
    for (const x of examples("mistakes")) {
      if (x.mod) {
        // needs its xo.mod: not in the example menu and no playground link on its page
        const listed = await b.eval(`[...document.querySelectorAll('#play-example option')].some((o) => o.textContent === ${JSON.stringify(x.name)})`);
        if (!listed) pass("mistakes/" + x.name + " not offered (needs its xo.mod's deny rules)");
        else fail("mistakes/" + x.name, "listed in the playground's examples though it needs its xo.mod's deny rules");
        continue;
      }
      await b.eval(`t.set(${JSON.stringify(x.source)}); true`);
      const r = await b.eval(`t.press('play-run')`);
      const code = /error (XO\d{4})/.exec(x.check)[1];
      if (r.problems.includes(code)) pass("mistakes/" + x.name, code);
      else fail("mistakes/" + x.name, JSON.stringify(r.problems.slice(0, 200)));
    }
    for (const [name, src, ok] of SAFETY) {
      await b.eval(`t.set(${JSON.stringify(src)}); true`);
      const r = await b.eval(`t.press('play-run')`);
      if (ok(r)) pass(name);
      else fail(name, JSON.stringify({ out: r.out.slice(-200), problems: r.problems.slice(0, 200) }));
    }

    // tests are refused for now, with a clear message
    await b.eval(`t.set(${JSON.stringify('test "t" {\n  expect(1) == 1\n}\n\nfn main(os: Os) {\n}\n')}); true`);
    const ft = await b.eval(`t.press('play-test')`);
    if (/does not run tests yet/.test(ft.out)) pass("tests refused for now");
    else fail("tests", JSON.stringify(ft.out.slice(0, 300)));

    // diagnostics are underlined in the editor
    const ignored = examples("mistakes").find((x) => x.name === "ignored");
    await b.eval(`t.set(${JSON.stringify(ignored.source)}); true`);
    const marked = await b.until(`[...document.querySelectorAll('#play-hl .xmark-error')].map(e => e.textContent).join('')`, 15000).catch(() => "");
    if (marked.startsWith("parse_port")) pass("diagnostics underlined", marked);
    else fail("squiggles", JSON.stringify(marked));

    // their message shows on hover, and with the caret inside them
    const hover = await b.eval(`(() => {
      const s = document.querySelector('#play-hl .xmark-error'), r = s.getBoundingClientRect();
      document.getElementById('play-code').dispatchEvent(new MouseEvent('mousemove', { clientX: r.left + 3, clientY: r.top + r.height / 2, bubbles: true }));
      return true;
    })()`);
    const tipText = await b.until(`!document.getElementById('play-tip').hidden && document.getElementById('play-tip').textContent`, 5000).catch(() => "");
    if (hover && /error XO0201/.test(tipText)) pass("hover shows the diagnostic", tipText.slice(0, 60));
    else fail("hover", JSON.stringify(tipText));
    await b.eval(`(() => {
      const c = document.getElementById('play-code');
      c.dispatchEvent(new MouseEvent('mouseleave'));
      c.focus();
      const at = c.value.indexOf('parse_port("8080")') + 2;
      c.setSelectionRange(at, at);
      c.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight' }));
      return true;
    })()`);
    const caretText = await b.until(`!document.getElementById('play-tip').hidden && document.getElementById('play-tip').textContent`, 5000).catch(() => "");
    if (/XO0201/.test(caretText)) pass("the caret shows the diagnostic");
    else fail("caret tip", JSON.stringify(caretText));

    // example links from the tour
    await b.go(base + "/play/#example=tour/matching");
    const src = await b.until(`document.getElementById('play-code').value.includes('match')
      && document.getElementById('play-code').value`, 15000).catch(() => "");
    if (src === examples("tour").find((x) => x.name === "matching").source) pass("#example= opens the tour example");
    else fail("#example=", src.slice(0, 80));
    const tourLink = await b.eval(`fetch('/docs/tour/01-basics/').then(r => r.text()).then(t => t.includes('/play/#example=tour/basics'))`);
    if (tourLink) pass("tour pages link to the playground");
    else fail("tour link", "no /play/#example=tour/basics on the basics page");

    // share links round trip, and a deflate bomb is refused
    await b.eval(HELPERS);
    await b.eval(`t.set('fn main(os: Os) {\\n  os.stdio.println("shared ✓")\\n}\\n'); document.getElementById('play-share').click(); true`);
    const hash = await b.until(`location.hash.startsWith('#code=') && location.hash`);
    await b.go(base + "/play/" + hash);
    if (await b.until(`document.getElementById('play-code').value.includes("shared ✓")`, 15000).catch(() => false)) pass("share link round trip");
    else fail("share link", "code differs");
    const bomb = await b.eval(`(async () => {
      const big = new Uint8Array(10 << 20).fill(65);
      const z = new Uint8Array(await new Response(new Blob([big]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
      let s = ''; for (const c of z) s += String.fromCharCode(c);
      return btoa(s).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
    })()`);
    await b.go(base + "/play/#code=" + bomb);
    const note = await b.until(`document.getElementById('play-note').textContent.includes('could not be read') && document.getElementById('play-note').textContent`, 15000);
    if (/too large/.test(note)) pass("oversized share link refused");
    else fail("oversized link", note);

    // the REPL lives on /repl/ only (owner, 2026-11-12): no repl tab here
    if (await b.eval(`!document.querySelector('[data-tab=repl]') && !document.getElementById('play-repl-in')`)) pass("play page has no repl tab");
    else fail("play page", "a repl tab is still there");
    if (await b.eval(`[...document.querySelectorAll('.play-callout a')].some((a) => new URL(a.href).pathname === '/repl/')`)) pass("play page links to the REPL page");
    else fail("play page", "no link to /repl/ at the top");
    await b.go(base + "/play/");
    await b.shot("play-desktop");

    // the REPL page (/repl/): each walkthrough step's entries, typed by
    // their buttons and run with Enter, print what data/repl.json expects
    // (an empty expect: no error); the step reached survives a reload
    await replPage(b, base);

    // phones: nothing is wider than the screen, the toolbar, test options,
    // tooltip, and Go tab fit, and the editor is above the output
    await b.viewport(390, 844, true);
    await b.go(base + "/play/");
    await b.shot("play-phone");
    await b.eval(HELPERS);
    await b.eval(`t.set(${JSON.stringify(ignored.source)}); true`);
    await b.until(`document.querySelector('#play-hl .xmark-error')`, 15000);
    const fits = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -0.5 || r.right > innerWidth + 0.5); }).map((e) => (e.id || e.className || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().left) + '..' + Math.round(e.getBoundingClientRect().right))`;
    const wide = async (what) => {
      const over = await b.eval(`[...${fits(".play-bar > *, .play-opts-body, #play-tip:not([hidden]), .play-go-bar, .play-editor, .play-out, .play-consent")}, ...(document.documentElement.scrollWidth > innerWidth ? ['page ' + document.documentElement.scrollWidth] : [])]`);
      if (over.length) fail("phone: " + what, over.join(", "));
      else pass("phone: " + what + " fits 390 px");
    };
    await b.shot("phone-editor");
    await wide("toolbar and editor");
    const tops = await b.eval(`[...document.querySelectorAll('.play-bar > .btn, .play-opts summary')].map((e) => Math.round(e.getBoundingClientRect().top))`);
    if (Math.max(...tops) - Math.min(...tops) < 12) pass("phone: the buttons are on one row");
    else fail("phone toolbar", "button tops " + tops.join(", "));
    const stacked = await b.eval(`document.querySelector('.play-out').getBoundingClientRect().top >= document.querySelector('.play-editor').getBoundingClientRect().bottom`);
    if (stacked) pass("phone: output below the editor");
    else fail("phone layout", "the editor and output are side by side");
    await b.eval(`document.querySelector('.play-opts').open = true; true`);
    await b.shot("phone-options");
    await wide("test options");
    const pushed = await b.eval(`document.getElementById('play-note').getBoundingClientRect().top`);
    await b.eval(`document.querySelector('.play-opts').open = false; true`);
    if (pushed === await b.eval(`document.getElementById('play-note').getBoundingClientRect().top`)) pass("phone: test options float over the page");
    else fail("phone options", "opening them moves the page");
    await b.eval(`(() => {
      const s = document.querySelector('#play-hl .xmark-error'), r = s.getBoundingClientRect();
      document.getElementById('play-code').dispatchEvent(new MouseEvent('mousemove', { clientX: r.left + 3, clientY: r.top + r.height / 2 }));
      return true;
    })()`);
    await b.until(`!document.getElementById('play-tip').hidden`, 5000).catch(() => {});
    await b.shot("phone-tooltip");
    await wide("tooltip");

    // the home page at phone width: the cards, terminals, and tour
    // steps fit, and the page does not scroll sideways
    await b.eval(`location.href = ${JSON.stringify(base + "/")}; true`);
    await b.until(`location.pathname === '/' && document.readyState === 'complete' && document.querySelector('.supply .term') && document.querySelector('.tour-steps li')`, 15000);
    const homeOver = await b.eval(`[...${fits(".wrap > *, .cell, .term, .tour-steps li, .limits, .ix")}, ...(document.documentElement.scrollWidth > innerWidth ? ['page ' + document.documentElement.scrollWidth] : [])]`);
    await b.eval(`document.querySelector('.supply').scrollIntoView(); true`);
    await b.shot("phone-home-supply");
    if (homeOver.length) fail("phone: home page", homeOver.join(", "));
    else pass("phone: home page fits 390 px");
    // the REPL page at phone width, mid-walkthrough
    await b.go(base + "/repl/");
    await b.eval(`document.querySelectorAll('#repl-progress button')[4].click(); true`);
    await b.eval(`document.querySelector('#repl-step [data-try="1"]').click(); true`);
    await b.until(`!document.getElementById('play-repl-in').classList.contains('typing')`, 15000);
    const replOver = await b.eval(`[...${fits(".repl-page > *, .repl-term, .repl-guide, .repl-try, .repl-nav, .repl-cmds, .play-repl-form")}, ...(document.documentElement.scrollWidth > innerWidth ? ['page ' + document.documentElement.scrollWidth] : []), ...(scrollX ? ['scrolled sideways ' + scrollX] : [])]`);
    await b.shot("phone-repl");
    // the bar under the input types the step's next entry, with the input
    // (and the bar) in view, without going to the step card
    const barWant = await b.eval(`(() => { const b = document.getElementById('repl-bar-type'); return b.hidden ? null : JSON.parse(document.getElementById('repl-steps').textContent)[4].tries[Number(b.dataset.try)].src; })()`);
    await b.eval(`document.getElementById('repl-bar-type').click(); true`);
    await b.until(`!document.getElementById('play-repl-in').classList.contains('typing')`, 15000);
    await new Promise((r) => setTimeout(r, 600));
    const barSeen = await b.eval(`(() => {
      const inView = (e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; };
      return [document.getElementById('play-repl-in').value, inView(document.getElementById('play-repl-in')), inView(document.getElementById('repl-bar'))];
    })()`);
    await b.shot("phone-repl-bar");
    if (barWant && barSeen[0] === barWant && barSeen[1] && barSeen[2]) pass("phone: the step bar types the next entry, input in view");
    else fail("phone: step bar", JSON.stringify({ want: barWant, got: barSeen }));
    // the header's nav wraps below the title instead of crowding it
    const navBelow = await b.eval(`document.querySelector('header nav ul').getBoundingClientRect().top >= document.querySelector('.brand').getBoundingClientRect().bottom - 2`);
    if (navBelow) pass("phone: the nav wraps below the title");
    else fail("phone header", "the nav shares the title's line");
    await b.eval(`document.getElementById('repl-step').scrollIntoView(); true`);
    await b.shot("phone-repl-step");
    const clipped = await b.eval(`[...document.querySelectorAll('.repl-try pre, #play-repl-in')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent.slice(0, 30))`);
    if (replOver.length || clipped.length) fail("phone: REPL page", [...replOver, ...clipped.map((c) => "clipped " + c)].join(", "));
    else pass("phone: REPL page fits 390 px, no code card clipped");
    await b.viewport(1300, 900, false);

    // on a tall desktop window the playground leaves room for the footer
    await b.viewport(1300, 1600, false);
    await b.go(base + "/play/");
    const [footerBottom, winHeight] = await b.eval(`[Math.round(document.querySelector('footer').getBoundingClientRect().bottom), innerHeight]`);
    if (footerBottom <= winHeight) pass("playground footer in view on a tall window", `bottom ${footerBottom} of ${winHeight}`);
    else fail("playground footer", `bottom at ${footerBottom} of ${winHeight}`);
    await b.viewport(1300, 900, false);

    // the "On this page" index highlights the section being read, by
    // scrolling and by following an index link
    await b.eval(`location.href = ${JSON.stringify(base + "/docs/spec/std/")}; true`);
    await b.until(`location.pathname === '/docs/spec/std/' && document.readyState === 'complete' && document.querySelectorAll('.toc a[href^="#"]').length > 10`, 15000);
    const tocAt = async (how) => {
      const want = await b.eval(`(() => {
        const a = document.querySelectorAll('.toc a[href^="#"]')[8];
        const h = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
        ${how === "click" ? "a.click();" : "scrollTo(0, h.getBoundingClientRect().top + scrollY - 40);"}
        return a.getAttribute('href');
      })()`);
      await new Promise((r) => setTimeout(r, 300));
      return [want, await b.eval(`document.querySelector('.toc a.active')?.getAttribute('href') || 'none'`)];
    };
    for (const how of ["scroll", "click"]) {
      const [want, got] = await tocAt(how);
      if (want === got) pass("index highlights the section after a " + how, want);
      else fail("index highlight after a " + how, `want ${want}, got ${got}`);
      if (how === "click") await b.shot("toc-active");
      await b.eval(`scrollTo(0, 0); true`);
    }

    if (b.logs.length) fail("console", b.logs.join("\n"));
    else pass("no errors in the console");
  } finally {
    await b.close();
    if (server) server.close();
  }
  console.log(failures ? `${failures} failure(s)` : "all passed");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(2); });
