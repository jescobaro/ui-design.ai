// Headless Chrome/Edge helpers for the QA and screenshot scripts: a throwaway static server and a browser runner.
// No dependencies: the browser is found on disk (or via BROWSER_PATH) and driven with its command-line flags.
import { spawn } from 'node:child_process';
import { createReadStream, existsSync } from 'node:fs';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { buildRegistry, ROOT } from './registry.js';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

export function findBrowser() {
  const fromEnv = process.env.BROWSER_PATH || process.env.CHROME_PATH;
  if (fromEnv) return fromEnv;
  const env = (name) => process.env[name] ?? '';
  const candidates = {
    win32: [
      path.join(env('ProgramFiles(x86)'), 'Microsoft/Edge/Application/msedge.exe'),
      path.join(env('ProgramFiles'), 'Microsoft/Edge/Application/msedge.exe'),
      path.join(env('ProgramFiles'), 'Google/Chrome/Application/chrome.exe'),
      path.join(env('ProgramFiles(x86)'), 'Google/Chrome/Application/chrome.exe'),
      path.join(env('LOCALAPPDATA'), 'Google/Chrome/Application/chrome.exe'),
    ],
    darwin: [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ],
    linux: ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', '/snap/bin/chromium'],
  }[process.platform] ?? [];
  const found = candidates.find((file) => file && existsSync(file));
  if (!found) throw new Error('No Chrome, Edge or Chromium found. Set BROWSER_PATH to the browser executable.');
  return found;
}

// Serves the repository on a free port, plus /registry.json and in-memory pages (path → html) for the scripts.
export async function startServer(pages = {}) {
  const server = http.createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (pages[pathname]) {
      res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' });
      return res.end(pages[pathname]);
    }
    if (pathname === '/registry.json') {
      res.writeHead(200, { 'Content-Type': TYPES['.json'], 'Cache-Control': 'no-store' });
      return res.end(JSON.stringify({ ...(await buildRegistry(ROOT)), root: ROOT }));
    }
    let file = path.join(ROOT, path.normalize(pathname));
    const relative = path.relative(ROOT, file);
    if (relative.startsWith('..') || path.isAbsolute(relative) || /(^|[\\/])(\.|node_modules)/.test(relative)) {
      res.writeHead(403);
      return res.end();
    }
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      file = path.join(file, 'index.html');
      info = await stat(file).catch(() => null);
    }
    if (!info?.isFile()) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
    createReadStream(file).pipe(res);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((resolve) => server.close(resolve)) };
}

// Runs the browser once in headless mode. Returns stdout (the DOM with dump: true).
export async function runBrowser(url, { width = 1440, height = 900, scale = 1, dump = false, screenshot = null, budget = 8000, timeout = 120000 } = {}) {
  const profile = await mkdtemp(path.join(os.tmpdir(), 'design-browser-'));
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    `--virtual-time-budget=${budget}`,
  ];
  if (scale !== 1) args.push(`--force-device-scale-factor=${scale}`);
  if (dump) args.push('--dump-dom');
  if (screenshot) args.push(`--screenshot=${screenshot}`);
  args.push(url);
  try {
    return await new Promise((resolve, reject) => {
      const child = spawn(findBrowser(), args, { stdio: ['ignore', 'pipe', 'ignore'] });
      let out = '';
      const timer = setTimeout(() => {
        child.kill();
        reject(new Error(`The browser did not finish within ${timeout / 1000}s`));
      }, timeout);
      child.stdout.on('data', (chunk) => (out += chunk));
      child.on('error', reject);
      child.on('close', () => {
        clearTimeout(timer);
        resolve(out);
      });
    });
  } finally {
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
