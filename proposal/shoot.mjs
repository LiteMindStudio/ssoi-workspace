// Usage: node shot.mjs <url> <out.png> <width> <height> <dpr> <mobile 0|1> [waitMs] [fullPage 0|1] [scrollY]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [url, out, W, H, DPR, MOB, WAIT = "6000", FULL = "0", SCROLLY = "0"] = process.argv.slice(2);
const CH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9300 + Math.floor(Math.random() * 500);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "shotprof-"));
const chrome = spawn(CH, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try {
    const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    wsUrl = t.find((x) => x.type === "page")?.webSocketDebuggerUrl;
  } catch {}
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

const mobile = MOB === "1";
await send("Emulation.setDeviceMetricsOverride", { width: +W, height: +H, deviceScaleFactor: +DPR, mobile });
if (mobile) {
  await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36" });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
}
// MOTION=1 keeps animations on (default: reduced motion, for steady shots).
if (process.env.MOTION !== "1") await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.enable");
await send("Page.navigate", { url });
await sleep(+WAIT);
if (+SCROLLY) { await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${+SCROLLY})` }); await sleep(+(process.env.SCROLL_WAIT || 1500)); }
const opts = { format: "png" };
if (FULL === "1") {
  // Full page: load lazy images first, or everything below the first screen comes out blank.
  await send("Runtime.evaluate", { expression: `document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager"))` });
  await sleep(2500);
  const m = await send("Page.getLayoutMetrics");
  const cs = m.result.cssContentSize || m.result.contentSize;
  opts.captureBeyondViewport = true;
  opts.clip = { x: 0, y: 0, width: +W, height: Math.ceil(cs.height), scale: 1 };
}
const shot = await send("Page.captureScreenshot", opts);
fs.writeFileSync(out, Buffer.from(shot.result.data, "base64"));
console.log("wrote", out);
ws.close(); chrome.kill();
await sleep(500);
try { fs.rmSync(prof, { recursive: true, force: true }); } catch {}
process.exit(0);
