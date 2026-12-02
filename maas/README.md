# Mobile Device As A Server (MaaS)

Use an old Android phone or tablet as an always-on server for small web apps. The device runs the apps inside **Termux**, and a
**Cloudflare tunnel** gives them a public HTTPS link, with no cloud bill and no router port-forwarding.

Idea source: the reel in [`docs/`](docs/) (MadeToScale, "Purana phone = server"): Termux from F-Droid,
`python -m http.server 8080`, `cloudflared tunnel --url localhost:8080`. This project turns that demo into something that survives
crashes, reboots and multiple apps.

## How it works

```
 Mac (build + deploy)                        Tablet (Termux)                                Internet
 ─────────────────────                       ──────────────────────────────────────         ─────────
 scripts/build-<app>.sh  ──►  apps/<app>/     supervisor.mjs  (restarts anything that dies)
   vite build → dist/                          ├─ node apps/the-stocks/server.cjs  :5179
   esbuild API → server.cjs                    ├─ gateway.mjs  :8080  (static dist/ + /api proxy)
 scripts/deploy.sh  ── adb forward 8022 ──►    └─ cloudflared ─────────────────────────────►  https://….trycloudflare.com
   rsync over ssh                              ~/.termux/boot/start-maas  (Termux:Boot, on reboot)
```

- **Build on the Mac, run on the tablet.** `tsc` + Vite builds are slow on a phone CPU, and Vite's dev/preview servers are not for
  24/7 use. The API is bundled by esbuild into one `server.cjs` (express etc. included), so the tablet needs **no `npm install`**.
- **One gateway port.** `server/gateway.mjs` (no dependencies) serves each app's `dist/` under its prefix (`/the-stocks/`) and
  proxies its API, so one tunnel covers every app. Apps are listed in `server/apps.json`.
- **Supervisor.** `server/supervisor.mjs` starts the APIs, the gateway and `cloudflared`, and restarts any that exit (backoff up
  to 60 s). Logs: `~/maas/logs/<name>.log`.
- **Your source projects are never modified.** Build scripts work on a temporary copy.

## Status (2026-11-19)

| Check | Result |
|---|---|
| Termux 0.118.3, Termux:Boot 0.8.1, Termux:API 0.53.0 (F-Droid, signer `228fb2cf…`) | ✅ Installed via adb |
| Battery exemptions (Doze allowlist, background appops) | ✅ Applied via adb |
| ssh into Termux over USB (`adb forward 8022`) | ✅ Works |
| Packages: Node 24.22.3 LTS, cloudflared 2026.11.1, rsync, termux-api | ✅ Installed by `bootstrap.sh` |
| the-stocks via quick tunnel: page, `/api/health`, `/api/market-status` | ✅ 200 over `https://…trycloudflare.com` (page in ~0.5 s) |
| Memory | supervisor 48 MB, stocks API 55 MB, gateway 55 MB, cloudflared 43 MB (~200 MB in all); 2.1 GB still free |
| Live NSE data | ⚠️ NSE returns 403 to this network from **both** the Mac and the tablet, so the app shows its built-in fallback data. Not tablet-specific |
| Auto-start after reboot (Termux:Boot) | ✅ Boot broadcast ran `start-maas` 27 s after boot; stack up with a new URL ~1 min after boot, **without unlocking** |
| Staying alive (first version) | ❌ Killed after ~27 min: the boot script backgrounded the supervisor and exited, so Termux lost its foreground service and Android killed it as an "empty" process (`am_kill … com.termux,965,empty`) |
| Staying alive (fixed: `maas-run` as a TermuxService task) | ✅ `TermuxService isForeground=true`, Termux `oom_score_adj` **50** (was 965) with Termux in the background. Long-run (24 h) not yet observed |
| adb after reboot | ⚠️ The tablet stayed invisible on USB (even in `ioreg`) until it was unlocked/replugged; the server itself didn't need that |

## Layout

| Path | Runs on | Purpose |
|---|---|---|
| `server/gateway.mjs` | tablet | Static file server + API reverse proxy, port 8080, `/healthz` |
| `server/supervisor.mjs` | tablet | Starts/restarts APIs, gateway, cloudflared |
| `server/apps.json` | tablet | Which apps to serve: prefix, `dist`, API routes, start command |
| `termux/maasctl` | tablet | `maasctl start\|stop\|restart\|status\|url\|logs [name]` |
| `termux/maas-run` | tablet | Runs the supervisor in the foreground as a TermuxService task (see "Keeping Termux alive") |
| `termux/bootstrap.sh` | tablet | One-time package install, boot hook, `~/.maas.env` |
| `termux/boot-start-maas` | tablet | Termux:Boot hook → `~/.termux/boot/start-maas` |
| `scripts/build-the-stocks.sh` | Mac | Builds the-stocks into `apps/the-stocks/` |
| `scripts/deploy.sh` | Mac | rsync to the tablet over adb + ssh, restart, show status |
| `apps/` | both | Build output (generated) |
| `docs/` | — | Source video + transcript |

## Device: realme Pad (RMP2102)

Checked over adb on 2026-11-19.

| Item | Value | Notes |
|---|---|---|
| SoC | MediaTek Helio G80 (`mt6768`), 8 cores, 2 GHz | Enough for Node/Express |
| ABI | `arm64-v8a` | Termux packages available |
| Android | 11 (SDK 30), patch 2024-02-05, build `RMP2102_11_A.18` | **No "phantom process killer"** (that arrived in Android 12) |
| OEM killers | No ColorOS `athena`/app-freezer installed | Near-stock behaviour; standard Doze on |
| RAM | 3.9 GB, ~2.1 GB available, ~650 MB swap already used | **The limiting factor**: ~4–6 small Node services |
| Storage | 51 GB, 48 GB free | Plenty |
| Battery | ~7,000 mAh, health good, 31 °C | Keep an eye on swelling under 24/7 charging |
| Wi-Fi | 2.4 GHz, −61 dBm, 65 Mbps | Fine for small sites |

`uptime` shows a load average of ~30; that is MediaTek kernel threads in uninterruptible sleep, not real work (CPU was ~77% idle).

### App compatibility (`~/data/learn/ai-support-system`)

| App | Stack | Verdict |
|---|---|---|
| **the-stocks** | React + Express, shells out to `curl` | ✅ **Deployed** (first app) |
| the-coding-playground | React + Express + `better-sqlite3` | ✅ Likely; native module must be built in Termux (`pkg install python make clang`) or kept on Mac |
| Hub, the-web, other Vite front-ends | Static | ✅ Add to `apps.json` as `dist` only |
| support-tickets-app | Express + Prisma + Postgres | ⚠️ Postgres runs in Termux, but Prisma has no Android engine → needs `proot-distro` Debian; 300–500 MB RAM |
| the-multimedia | Express + Whisper/**MLX** | ❌ MLX is Apple-Silicon only; keep processing on the Mac |
| a-friend | Expo / React Native | ➖ A client app, not a server |

## Setup guide

### 0. Prerequisites (Mac)

- Android platform-tools (`~/Library/Android/sdk/platform-tools/adb`), Node 20+, `rsync`, `curl`.
- On the tablet: **Settings → About tablet → Version → tap Build number ×7**, then **Additional settings → Developer options → USB
  debugging ON**. Re-plug the cable and accept **Always allow from this computer**.

```bash
~/Library/Android/sdk/platform-tools/adb devices -l   # should list RMP2102 as "device"
```

### 1. Install Termux + add-ons (from F-Droid, not the Play Store)

The Play Store Termux is outdated and broken. Termux and its plugins must all come from the **same source** (same signing key),
so take all three from F-Droid:

```bash
mkdir -p ~/Downloads/termux && cd ~/Downloads/termux
for f in com.termux_1002 com.termux.boot_1000 com.termux.api_1002; do
  curl -fLO https://f-droid.org/repo/$f.apk
done
for f in *.apk; do ~/Library/Android/sdk/platform-tools/adb install -r "$f"; done
```

| App | Version | Why |
|---|---|---|
| Termux | 0.118.3 | Linux userland + `pkg` |
| Termux:Boot | 0.8.1 | Starts the stack after reboot. **Open it once** so Android registers its boot receiver |
| Termux:API | 0.53.0 | `termux-battery-status`, notifications (optional, for monitoring) |

### 2. Stop Android from killing Termux

```bash
ADB=~/Library/Android/sdk/platform-tools/adb
$ADB shell dumpsys deviceidle whitelist +com.termux        # exempt from Doze / battery optimisation
$ADB shell cmd appops set com.termux RUN_ANY_IN_BACKGROUND allow
$ADB shell cmd appops set com.termux.boot RUN_ANY_IN_BACKGROUND allow
```

Also on the tablet: **Settings → Apps → Termux → Battery → Unrestricted** (same as the video's "Ek shart"), and lock Termux in the
recents screen. `maasctl start` takes a `termux-wake-lock` (visible as a persistent Termux notification).

### 3. First Termux run: enable ssh (once, typed on the tablet)

Open Termux, wait for it to finish installing, then type (the key is the Mac's `~/.ssh/maas_tablet_ed25519.pub`):

```bash
pkg update -y && pkg install -y openssh rsync
mkdir -p ~/.ssh && echo 'ssh-ed25519 AAAA… maas-tablet' >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys
sshd     # listens on port 8022
```

If `pkg` stops at `*** openssl.cnf (Y/I/N/O/D/Z) [default=N] ?`, answer **Y** (fresh install, nothing customised).
`bootstrap.sh` later uses `apt-get --force-confnew` so this can't stall unattended runs.

Instead of typing it on the tablet, the Mac can type it into the open Termux window
(spaces become `%s`):

```bash
KEY=$(cat ~/.ssh/maas_tablet_ed25519.pub)
CMD="pkg update -y && pkg install -y openssh rsync && mkdir -p ~/.ssh && echo \"$KEY\" >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && sshd"
adb shell "input text '${CMD// /%s}'" && adb shell input keyevent KEYCODE_ENTER
```

Create the key on the Mac first if needed: `ssh-keygen -t ed25519 -N "" -C maas-tablet -f ~/.ssh/maas_tablet_ed25519`.
From then on the Mac reaches Termux over USB with `adb forward tcp:8022 tcp:8022` (no Wi-Fi or IP needed):

```bash
ssh -p 8022 -i ~/.ssh/maas_tablet_ed25519 localhost
```

### 4. Build and deploy

```bash
cd ~/data/linux/maas
scripts/build-the-stocks.sh          # → apps/the-stocks/{dist,server.cjs}
scripts/deploy.sh --bootstrap        # first time: installs nodejs-lts, cloudflared, termux-api, boot hook, ~/.maas.env
scripts/deploy.sh                    # later deploys: sync + restart
```

`deploy.sh` prints `maasctl status`, including the public URL.

### 5. Operate it (inside Termux or via ssh)

```bash
maasctl status        # supervisor pid, /healthz, public URL
maasctl url           # current trycloudflare URL
maasctl logs          # supervisor log; `maasctl logs the-stocks|gateway|cloudflared`
maasctl restart
```

From the Mac without ssh: `adb forward tcp:8080 tcp:8080` then open <http://localhost:8080/>.

### 6. A stable public URL (recommended)

Quick tunnels (`*.trycloudflare.com`) get a **new random URL every restart** and are meant for testing. For a fixed address:

1. Free Cloudflare account + a domain on Cloudflare.
2. **Zero Trust → Networks → Tunnels → Create tunnel (cloudflared)**, copy the token.
3. Add a public hostname, e.g. `apps.example.com` → `http://127.0.0.1:8080`.
4. On the tablet: put `CLOUDFLARE_TUNNEL_TOKEN=…` in `~/.maas.env`, then `maasctl restart`.

### Adding another app

1. Write `scripts/build-<app>.sh` (copy the stocks one): Vite build with the app's `base` path, esbuild-bundle its API to
   `server.cjs`. Native modules (`better-sqlite3`, Prisma) cannot be bundled; see the compatibility table.
2. Add an entry to `server/apps.json` with its `prefix`, `dist`, `api` routes, a unique API port in `env`, and `start`.
3. `scripts/deploy.sh`.

## Keeping Termux alive (why `maas-run` exists)

Android kills background apps that have no foreground service ("empty" processes) whenever it wants memory. Termux has a
foreground service (its persistent notification) only **while a terminal session or a service task is running**.

- ❌ `nohup node supervisor.mjs &` from a boot script or ssh: the script returns, the task ends, Termux drops to a background
  "empty" process, and Android kills it and every child (`node`, `cloudflared`, `sshd`) about 30 minutes later.
- ✅ The supervisor runs **as the task itself**. `maas-run` does `exec node supervisor.mjs`. Termux:Boot `exec`s it, and `maasctl start`
  hands it to Termux with
  `am startservice -n com.termux/com.termux.app.TermuxService -a com.termux.service_execute -d file://~/maas/termux/maas-run --ez com.termux.execute.background true`,
  the same call Termux:Boot makes. It stays foreground until `maasctl stop`.

Check it:

```bash
adb shell 'cat /proc/$(pidof com.termux)/oom_score_adj'      # ~50 = protected; 900+ = about to be killed
adb shell dumpsys activity services com.termux | grep isForeground
adb shell 'logcat -d -b events | grep -E "am_kill.*termux"'   # any kills
```

## Running 24/7: care and limits

- **Power:** use a wall charger. The Mac's USB port gives only 500 mA (2.5 W).
- **Battery:** lithium cells kept at 100% for months can swell. Check the back cover monthly; `termux-battery-status` reports
  temperature. Keep it out of direct sun, and ideally where it can't damage anything if it does swell.
- **Heat:** screen off. CPU idles at ~37 °C.
- **Wi-Fi drops / router reboots:** cloudflared reconnects on its own; the supervisor restarts it if it exits.
- **Reboots:** Termux:Boot runs `~/.termux/boot/start-maas` (sshd + stack) after the device unlocks once.
- **Security:** everything listens on `127.0.0.1` only; the tunnel is the only way in. Anything served is public, so put no secrets
  in `dist/`. Keep `~/.maas.env` at mode 600. The tablet's last security patch is Feb 2024: don't use it for anything else
  sensitive.
- **Not for:** heavy CPU work (Whisper/MLX), large databases, or anything that needs real uptime guarantees.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `adb devices` empty | USB debugging off, or prompt not accepted; re-plug the cable |
| `ssh: connection refused` | Run `sshd` in Termux; re-run `adb forward tcp:8022 tcp:8022` |
| Site 502 "Upstream unavailable" | API crashed or still starting: `maasctl logs the-stocks` |
| Stack gone after ~30 min | Started outside a Termux task (e.g. `nohup … &`); use `maasctl start`. See "Keeping Termux alive". Also redo step 2 |
| New quick-tunnel URL "couldn't resolve host" on the Mac | Local DNS cached the miss; wait a minute or `sudo dscacheutil -flushcache` |
| Nothing after reboot | Open Termux:Boot once; unlock the device once after boot |
| Public URL changed | Expected with quick tunnels; use step 6 |
| `pkg` waits on `openssl.cnf (Y/I/N/O/D/Z)` | Answer `Y`; see step 3 |
| the-stocks shows "too static" data | NSE blocks the request (403); app falls back to built-in data. Same on the Mac |
| Tablet missing from `adb devices` after reboot | Look at the screen: stuck boot, powered off, or USB set to charge-only. Unlock it once |

## References

- Termux: <https://f-droid.org/packages/com.termux/> · Wiki: <https://wiki.termux.com/>
- Termux:Boot: <https://f-droid.org/packages/com.termux.boot/>
- Cloudflare Quick Tunnels: <https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/>
- Cloudflare named tunnels: <https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/>
