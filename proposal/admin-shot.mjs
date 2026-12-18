// Screenshots of the local admin page (Sveltia "Work with Local Repository") without a folder picker.
// The site's content files are copied into the browser's private storage (OPFS) and
// window.showDirectoryPicker is replaced so it returns that folder.
// Needs the dev server running (npm run dev, port 4321). Writes <outDir>/admin-1.png, admin-2.png, ... one per route.
// Usage: node admin-shot.mjs <repoDir> <outDir> <origin> <width> <height> <dpr> <route>...
// Routes go without "#/" (Git Bash would turn "#/..." into a Windows path), e.g. collections/home/entries/banners
// Deck slide 7 (banner slide 1 opened, D70): OPEN_FIRST=Headline node admin-shot.mjs ../ssoi-website <outDir> http://localhost:4321 1100 688 2.32727 collections/home/entries/banners
//   then crop to 2560 × 1600 and save as shots/admin-banner.jpg (sharp, quality 86).
// Editor pages come out clean; list pages may show a passing "GitHub is experiencing an incident" notice at the top.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [repo, outDir, origin, W, H, DPR, ...routes] = process.argv.slice(2);
const CH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9300 + Math.floor(Math.random() * 500);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "adminprof-"));
const chrome = spawn(CH, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page")?.webSocketDebuggerUrl; } catch {}
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const logs = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") logs.push("EXC " + JSON.stringify(d.params.exceptionDetails).slice(0, 400));
  if (d.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(d.params.type)) logs.push(d.params.type + " " + d.params.args.map((a) => a.value ?? a.description ?? "").join(" ").slice(0, 400));
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 500)); return r.result?.result?.value; };

await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +W, height: +H, deviceScaleFactor: +DPR, mobile: false });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }, { name: "prefers-reduced-motion", value: "reduce" }] });

// 1) Copy the content the admin page reads into OPFS (same origin as the admin page).
await send("Page.navigate", { url: `${origin}/robots.txt` });
await sleep(1500);
const files = [];
const walk = (rel) => { for (const e of fs.readdirSync(path.join(repo, rel), { withFileTypes: true })) { const r = path.posix.join(rel, e.name); e.isDirectory() ? walk(r) : files.push(r); } };
["src/data", "src/content/services", "src/content/projects", "src/assets/uploads"].forEach(walk);
const writeFn = `async (p, b64) => { const root = await navigator.storage.getDirectory(); let dir = await root.getDirectoryHandle('ssoi-website', { create: true });
  const parts = p.split('/'); const name = parts.pop(); for (const x of parts) dir = await dir.getDirectoryHandle(x, { create: true });
  const fh = await dir.getFileHandle(name, { create: true }); const w = await fh.createWritable();
  const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); await w.write(bin); await w.close(); return bin.length; }`;
await evalJs(`(${writeFn})(".git/HEAD", ${JSON.stringify(Buffer.from("ref: refs/heads/main\n").toString("base64"))})`);
let bytes = 0;
for (const f of files) bytes += await evalJs(`(${writeFn})(${JSON.stringify(f)}, ${JSON.stringify(fs.readFileSync(path.join(repo, f)).toString("base64"))})`);
console.log(`copied ${files.length} files, ${bytes} bytes`);

// 2) The folder picker returns that OPFS folder.
await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.showDirectoryPicker = async () => (await navigator.storage.getDirectory()).getDirectoryHandle('ssoi-website');` });

// 3) Open the admin page and choose "Work with Local Repository".
await send("Page.navigate", { url: `${origin}/admin/index.html` });
let clicked = false;
for (let i = 0; i < 180 && !clicked; i++) {
  await sleep(500);
  clicked = await evalJs(`(() => { const b = [...document.querySelectorAll('button')].find((b) => /local repository/i.test(b.textContent)); if (b) { b.click(); return true; } return false; })()`);
}
console.log("clicked local repository:", clicked);
let ready = false;
for (let i = 0; i < 60 && !ready; i++) {
  await sleep(500);
  ready = await evalJs(`!/work with local repository/i.test(document.body.innerText) && /Local/.test(document.body.innerText)`);
}
console.log("admin ready:", ready);
await sleep(2500);

// 4) One screenshot per route.
fs.mkdirSync(outDir, { recursive: true });
let n = 0;
for (const route of routes) {
  await evalJs(`location.hash = ${JSON.stringify("#/" + route)}`);
  await sleep(3800);
  // Optional: OPEN_FIRST=<field label> opens the first folded list item and scrolls that field near the top.
  if (process.env.OPEN_FIRST) {
    console.log("OPEN_FIRST:", await evalJs(`(async () => {
      const b = document.querySelector('[role=group][aria-label^="Item 1 of"] button[aria-label=Expand]');
      if (!b) return "no folded item"; b.click(); await new Promise((r) => setTimeout(r, 900));
      const lab = [...document.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === ${JSON.stringify(process.env.OPEN_FIRST)});
      if (!lab) return "label not found";
      let p = lab.parentElement;
      while (p && !(p.scrollHeight > p.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
      if (!p) return "no scroll box";
      p.scrollTop += lab.getBoundingClientRect().top - p.getBoundingClientRect().top - 70; return "ok";
    })()`));
    await sleep(1500);
  }
  // Optional: ADMIN_JS=<script> runs on each route before the shot.
  if (process.env.ADMIN_JS) { console.log("ADMIN_JS:", await evalJs(process.env.ADMIN_JS)); await sleep(1500); }
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const out = path.join(outDir, `admin-${++n}.png`);
  fs.writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log("wrote", out, route);
}
console.log(logs.slice(0, 15).join("\n"));
ws.close(); chrome.kill();
await sleep(500);
try { fs.rmSync(prof, { recursive: true, force: true }); } catch {}
process.exit(0);
