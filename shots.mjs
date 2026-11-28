// NusaData — shots.mjs: memotret situs lewat Chrome headless + CDP (stdlib Node saja).
// Membaca shots.json (daftar {file, path, viewport}), menunggu window.__shotReady,
// lalu menyimpan JPEG ke screenshots/. Melaporkan error console, exception, dan
// request jaringan apa pun yang keluar dari localhost (situs harus 100% offline).
//
//   node shots.mjs --chrome <path chrome> --base http://localhost:8080
//   node shots.mjs --chrome <path> --base http://localhost:8080 --only 1

import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const here = fileURLToPath(new URL('.', import.meta.url));

const args = process.argv.slice(2);
const opt = { chrome: null, base: 'http://localhost:8080', only: null, port: 9333 };
for (let i = 0; i < args.length; i++) {
  const v = () => args[++i];
  if (args[i] === '--chrome') opt.chrome = v();
  else if (args[i] === '--base') opt.base = v();
  else if (args[i] === '--only') opt.only = v();
  else if (args[i] === '--port') opt.port = Number(v());
}
if (!opt.chrome) throw new Error('butuh --chrome <path>');

const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const picked = opt.only ? shots.filter((s) => s.file.startsWith(opt.only)) : shots;
if (picked.length === 0) throw new Error('tidak ada shot yang cocok');

const chrome = spawn(opt.chrome, [
  '--headless=new',
  `--remote-debugging-port=${opt.port}`,
  '--no-sandbox',
  '--disable-gpu',
  '--hide-scrollbars',
  '--user-data-dir=/tmp/nusadata-chrome-profile',
  'about:blank',
], { stdio: 'ignore' });

let id = 0;
const pending = new Map();
let ws;
const externalRequests = [];
const consoleErrors = [];
const exceptions = [];

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
}

async function waitFor(predicate, timeoutMs, label) {
  const start = Date.now();
  for (;;) {
    const value = await predicate();
    if (value) return value;
    if (Date.now() - start > timeoutMs) throw new Error(`timeout: ${label}`);
    await sleep(150);
  }
}

try {
  const target = await waitFor(async () => {
    try {
      const res = await fetch(`http://127.0.0.1:${opt.port}/json/list`);
      const targets = await res.json();
      return targets.find((t) => t.type === 'page') ?? null;
    } catch {
      return null;
    }
  }, 15000, 'chrome devtools');
  if (!target) throw new Error('tidak ada target page');

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id).resolve(msg.result ?? {});
      pending.delete(msg.id);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      exceptions.push(msg.params.exceptionDetails?.text ?? 'exception');
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
    } else if (msg.method === 'Network.requestWillBeSent') {
      const url = msg.params.request.url;
      if (!url.startsWith('http://localhost') && !url.startsWith('http://127.0.0.1') && !url.startsWith('data:') && !url.startsWith('blob:')) {
        externalRequests.push(url);
      }
    } else if (msg.method === 'Network.loadingFailed') {
      consoleErrors.push(`loadingFailed: ${msg.params.errorText}`);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  mkdirSync(join(here, 'screenshots'), { recursive: true });
  for (const shot of picked) {
    const { width, height } = shot.viewport;
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    await send('Page.navigate', { url: `${opt.base}/#${shot.path.replace(/^#/, '')}` });
    await waitFor(async () => {
      const r = await send('Runtime.evaluate', { expression: 'window.__shotReady === true', returnByValue: true });
      return r.result?.value === true;
    }, 15000, `__shotReady ${shot.file}`);
    await sleep(400);
    const snap = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
    const bytes = Buffer.from(snap.data, 'base64');
    writeFileSync(join(here, 'screenshots', shot.file), bytes);
    console.log(`${shot.file}: ${width}x${height} ${(bytes.length / 1024).toFixed(0)} KiB`);
  }

  console.log(`console errors: ${consoleErrors.length}, exceptions: ${exceptions.length}, external requests: ${externalRequests.length}`);
  for (const e of consoleErrors) console.log('  console:', e);
  for (const e of exceptions) console.log('  exception:', e);
  for (const u of externalRequests) console.log('  external:', u);
  if (consoleErrors.length || exceptions.length || externalRequests.length) process.exitCode = 1;
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
}
