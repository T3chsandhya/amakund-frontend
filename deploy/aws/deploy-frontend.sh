#!/usr/bin/env bash
# Run on EC2 after git pull (also called from GitHub Actions). Requires .env.production on server.
set -euo pipefail

APP_DIR="${CHAIRDEKHO_FRONTEND_DIR:-/srv/chairdekho/chairdekho-frontend}"
cd "$APP_DIR"

git fetch origin main
git reset --hard origin/main

if [[ ! -f .env.production ]]; then
  echo "Missing .env.production — copy from .env.production.example once on the server." >&2
  exit 1
fi

npm install --no-audit --no-fund

AVAIL_KB="$(df -k / | awk 'NR==2 {print $4}')"
if [[ "${AVAIL_KB:-0}" -lt 1500000 ]]; then
  echo "ERROR: Less than ~1.5 GB free on / (df -h /). Free disk or grow the EBS volume before building." >&2
  df -h / >&2
  exit 1
fi

rm -rf .next
npm cache clean --force 2>/dev/null || true

export NODE_ENV=production
npm run build

if command -v systemctl >/dev/null 2>&1; then
  sudo systemctl restart chairdekho-frontend
else
  echo "systemctl not found — run: PORT=3101 npm run start"
fi

echo "ChairDekho frontend deploy done at $(date -u +"%Y-%m-%dT%H:%M:%SZ")"