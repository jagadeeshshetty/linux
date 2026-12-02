#!/usr/bin/env bash
# Build the-stocks on the Mac into maas/apps/the-stocks (static dist/ + one bundled server.cjs).
# Works on a temporary copy, so the source project gets no node_modules, lockfile or dist changes.
set -euo pipefail

SRC="${STOCKS_SRC:-$HOME/data/learn/ai-support-system/the-stocks}"
MAAS="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$MAAS/apps/the-stocks"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

rsync -a --exclude node_modules --exclude dist "$SRC/" "$WORK/"
cd "$WORK"
npm install --no-audit --no-fund
npm run build
# Bundle the Express API (and express/cors) into one file: no npm install needed on the tablet.
npx --yes esbuild@0.25.10 src/backend/server.ts --bundle --platform=node --target=node20 --format=cjs --outfile=server.cjs

rm -rf "$OUT" && mkdir -p "$OUT"
cp -R dist "$OUT/dist"
cp server.cjs "$OUT/server.cjs"
echo "Built $OUT"
