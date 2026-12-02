#!/data/data/com.termux/files/usr/bin/bash
# One-time Termux setup, run inside Termux (deploy.sh runs it over ssh). Safe to re-run.
set -euo pipefail

# apt-get directly so config-file prompts (e.g. openssl.cnf) take the package version instead of stalling.
APT=(apt-get -y -o Dpkg::Options::=--force-confnew -o Dpkg::Options::=--force-confdef)
pkg update -y
DEBIAN_FRONTEND=noninteractive "${APT[@]}" full-upgrade
DEBIAN_FRONTEND=noninteractive "${APT[@]}" install nodejs-lts cloudflared rsync curl openssh termux-api

mkdir -p "$HOME/.termux/boot" "$HOME/maas/logs"
install -m 755 "$HOME/maas/termux/boot-start-maas" "$HOME/.termux/boot/start-maas"
chmod 755 "$HOME/maas/termux/maasctl" "$HOME/maas/termux/maas-run"
ln -sf "$HOME/maas/termux/maasctl" "$PREFIX/bin/maasctl"

# ~/.maas.env holds secrets and per-device settings; created once, never overwritten.
if [ ! -f "$HOME/.maas.env" ]; then
  cat >"$HOME/.maas.env" <<'EOF'
# CLOUDFLARE_TUNNEL_TOKEN=eyJ...   # set for a named tunnel with a fixed hostname; empty = quick tunnel
# MAAS_TUNNEL=off                  # set to disable the tunnel (LAN/adb only)
MAAS_PORT=8080
EOF
  chmod 600 "$HOME/.maas.env"
fi

echo "node $(node -v), $(cloudflared --version 2>&1 | head -1)"
