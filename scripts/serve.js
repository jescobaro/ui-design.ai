// Zero-dependency dev server: serves the repo and builds /registry.json on every request.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { contextFor, llmsFor } from './lib/agent.js';
import { buildRegistry, ROOT } from './lib/registry.js';

const START_PORT = Number(process.env.PORT) || 4321;
// Local only by default; HOST=0.0.0.0 exposes the server (and the repo path in /registry.json) to the network.
const HOST = process.env.HOST || '127.0.0.1';
const MAX_ATTEMPTS = 10;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);

  if (pathname === '/registry.json') {
    const registry = await buildRegistry(ROOT);
    return send(res, 200, JSON.stringify({ ...registry, root: ROOT }), TYPES['.json']);
  }

  // Agent context, generated on each request so edits show up on refresh.
  const base = `http://${req.headers.host ?? 'localhost'}/`;
  if (pathname === '/llms.txt') {
    return send(res, 200, llmsFor(await buildRegistry(ROOT), base), TYPES['.txt']);
  }
  const contextMatch = pathname.match(/^\/context\/([\w-]+)\.md$/);
  if (contextMatch) {
    const design = (await buildRegistry(ROOT)).designs.find((d) => d.slug === contextMatch[1]);
    if (!design) return send(res, 404, `Unknown design: ${contextMatch[1]}`);
    return send(res, 200, await contextFor(ROOT, design, base), TYPES['.md']);
  }

  let file = path.join(ROOT, path.normalize(pathname));
  const relative = path.relative(ROOT, file);
  if (relative.startsWith('..') || path.isAbsolute(relative) || /(^|[\\/])(\.|node_modules)/.test(relative)) {
    return send(res, 403, 'Forbidden');
  }

  let info = await stat(file).catch(() => null);
  if (info?.isDirectory()) {
    file = path.join(file, 'index.html');
    info = await stat(file).catch(() => null);
  }
  if (!info?.isFile()) return send(res, 404, `Not found: ${pathname}`);

  res.writeHead(200, {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
}

function listen(port, attempt = 1) {
  const server = http.createServer((req, res) => {
    handle(req, res).catch((error) => send(res, 500, String(error?.stack ?? error)));
  });
  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE' && attempt < MAX_ATTEMPTS) return listen(port + 1, attempt + 1);
    console.error(error.message);
    process.exit(1);
  });
  server.listen(port, HOST, () => {
    const shown = HOST === '127.0.0.1' || HOST === '0.0.0.0' ? 'localhost' : HOST;
    console.log(`\n  Design Library running at http://${shown}:${port}\n  Press Ctrl+C to stop.\n`);
  });
}

listen(START_PORT);
