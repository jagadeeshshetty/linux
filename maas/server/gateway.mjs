// MaaS gateway: one port that serves each app's built front-end and proxies its API.
// No dependencies, so it runs on Termux's plain `node`. Apps are listed in apps.json.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(process.env.MAAS_APPS ?? path.join(here, 'apps.json'), 'utf8'));
const PORT = Number(process.env.MAAS_PORT ?? config.port ?? 8080);
const APPS_DIR = path.resolve(here, config.appsDir ?? '../apps');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain',
  '.map': 'application/json', '.wasm': 'application/wasm',
};

function proxy(req, res, target, upstreamPath) {
  const url = new URL(target);
  const upstream = http.request({
    hostname: url.hostname, port: url.port, method: req.method, path: upstreamPath,
    headers: { ...req.headers, host: url.host },
  }, (up) => {
    res.writeHead(up.statusCode ?? 502, up.headers);
    up.pipe(res);
  });
  upstream.on('error', (err) => {
    res.writeHead(502, { 'content-type': 'text/plain' });
    res.end(`Upstream ${target} unavailable: ${err.code ?? err.message}\n`);
  });
  req.pipe(upstream);
}

function serveStatic(req, res, root, relPath) {
  // Resolve inside root only; unknown paths fall back to index.html for client-side routing.
  let file = path.join(root, path.normalize(decodeURIComponent(relPath)).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(root + path.sep)) file = path.join(root, 'index.html');
  fs.stat(file, (err, st) => {
    if (err || st.isDirectory()) file = err ? path.join(root, 'index.html') : path.join(file, 'index.html');
    const ext = path.extname(file);
    const stream = fs.createReadStream(file);
    stream.on('error', () => { res.writeHead(404); res.end('Not found\n'); });
    stream.on('open', () => {
      res.writeHead(200, {
        'content-type': MIME[ext] ?? 'application/octet-stream',
        // Vite puts content hashes in asset names, so they can be cached for good.
        'cache-control': file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache',
      });
      stream.pipe(res);
    });
  });
}

const server = http.createServer((req, res) => {
  const { pathname, search } = new URL(req.url, 'http://local');

  if (pathname === '/healthz') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, uptime: process.uptime(), apps: config.apps.map((a) => a.prefix) }));
  }

  for (const app of config.apps) {
    for (const api of app.api ?? []) {
      if (pathname === api.prefix || pathname.startsWith(`${api.prefix}/`)) {
        return proxy(req, res, api.target, (api.rewrite ?? api.prefix) + pathname.slice(api.prefix.length) + search);
      }
    }
    if (pathname === app.prefix) {
      res.writeHead(301, { location: `${app.prefix}/` });
      return res.end();
    }
    if (pathname.startsWith(`${app.prefix}/`)) {
      return serveStatic(req, res, path.join(APPS_DIR, app.dist), pathname.slice(app.prefix.length + 1));
    }
  }

  if (pathname === '/' && config.home) {
    res.writeHead(302, { location: config.home });
    return res.end();
  }
  res.writeHead(404, { 'content-type': 'text/plain' });
  res.end('Not found\n');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[maas-gateway] http://127.0.0.1:${PORT} serving ${config.apps.map((a) => a.prefix).join(', ')}`);
});
