#!/usr/bin/env bash
# Push maas/ (server, termux scripts, built apps) to the tablet over adb + ssh and restart the stack.
#   scripts/deploy.sh              sync files and restart
#   scripts/deploy.sh --bootstrap  also run the one-time Termux package setup first
set -euo pipefail

MAAS="$(cd "$(dirname "$0")/.." && pwd)"
ADB="${ADB:-$HOME/Library/Android/sdk/platform-tools/adb}"
KEY="${MAAS_SSH_KEY:-$HOME/.ssh/maas_tablet_ed25519}"
RSH="ssh -p 8022 -i $KEY -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=$HOME/.ssh/known_hosts_maas"

"$ADB" forward tcp:8022 tcp:8022 >/dev/null
rsync -az --delete -e "$RSH" \
  --exclude docs --exclude logs --exclude .git --exclude README.md \
  "$MAAS/" localhost:maas/

[ "${1:-}" = "--bootstrap" ] && $RSH localhost 'bash ~/maas/termux/bootstrap.sh'
$RSH localhost 'chmod 755 ~/maas/termux/*; install -m 755 ~/maas/termux/boot-start-maas ~/.termux/boot/start-maas;
  ~/maas/termux/maasctl restart; sleep 8; ~/maas/termux/maasctl status'
