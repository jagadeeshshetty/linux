// MaaS supervisor: starts every app API from apps.json, the gateway and the Cloudflare tunnel,
// and restarts any of them that exits. Logs go to ../logs/<name>.log.
//
// Tunnel mode: with CLOUDFLARE_TUNNEL_TOKEN set (from ~/.maas.env) it runs a named tunnel with a
// fixed hostname; otherwise a quick tunnel, whose random *.trycloudflare.com URL is written to
// ../logs/public-url.txt each time it starts.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(process.env.MAAS_APPS ?? path.join(here, 'apps.json'), 'utf8'));
const APPS_DIR = path.resolve(here, config.appsDir ?? '../apps');
const LOG_DIR = path.resolve(here, '../logs');
const PORT = Number(process.env.MAAS_PORT ?? config.port ?? 8080);
fs.mkdirSync(LOG_DIR, { recursive: true });

function log(msg) {
  const line = `${new Date().toISOString()} ${msg}\n`;
  process.stdout.write(line);
  fs.appendFileSync(path.join(LOG_DIR, 'supervisor.log'), line);
}

const children = new Map();
let stopping = false;

function run(name, command, args, { cwd, env = {}, onOutput } = {}) {
  let delay = 1000;
  const start = () => {
    const out = fs.createWriteStream(path.join(LOG_DIR, `${name}.log`), { flags: 'a' });
    const child = spawn(command, args, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
    const startedAt = Date.now();
    children.set(name, child);
    log(`start ${name} (pid ${child.pid})`);
    for (const stream of [child.stdout, child.stderr]) {
      stream.on('data', (chunk) => { out.write(chunk); onOutput?.(chunk.toString()); });
    }
    child.on('exit', (code, signal) => {
      out.end();
      children.delete(name);
      if (stopping) return;
      // Back off up to 60 s when a process keeps crashing; reset once it has stayed up a minute.
      delay = Date.now() - startedAt > 60_000 ? 1000 : Math.min(delay * 2, 60_000);
      log(`exit ${name} code=${code} signal=${signal}; restarting in ${delay / 1000}s`);
      setTimeout(start, delay);
    });
  };
  start();
}

for (const app of config.apps) {
  if (!app.start) continue;
  const [cmd, ...args] = app.start.split(' ');
  run(app.name, cmd, args, { cwd: APPS_DIR, env: app.env });
}

run('gateway', process.execPath, [path.join(here, 'gateway.mjs')], { env: { MAAS_PORT: String(PORT) } });

if (process.env.MAAS_TUNNEL !== 'off') {
  const token = process.env.CLOUDFLARE_TUNNEL_TOKEN;
  const args = token
    ? ['tunnel', '--no-autoupdate', 'run', '--token', token]
    : ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${PORT}`];
  run('cloudflared', 'cloudflared', args, {
    onOutput: (text) => {
      const url = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)?.[0];
      if (url) {
        fs.writeFileSync(path.join(LOG_DIR, 'public-url.txt'), `${url}\n`);
        log(`public url ${url}`);
      }
    },
  });
}

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    stopping = true;
    log(`received ${sig}, stopping`);
    for (const child of children.values()) child.kill('SIGTERM');
    setTimeout(() => process.exit(0), 2000);
  });
}
