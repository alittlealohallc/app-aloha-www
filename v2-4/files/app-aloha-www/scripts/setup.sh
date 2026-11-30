#!/usr/bin/env bash
# One-time local setup.
set -euo pipefail
cd "$(dirname "$0")/.."
major=$(node -p "process.versions.node.split('.')[0]")
if [ "$major" -lt 24 ]; then echo "Node 24 or newer is required (found $(node -v))."; exit 1; fi
npm ci
[ -f .env.local ] || { cp .env.local.template .env.local; echo "Created .env.local - fill in CF_ACCOUNT_ID and CF_API_TOKEN."; }
echo
echo "Next steps:"
echo "  1. npm run hero        # downloads and optimizes the Unsplash hero photo"
echo "  2. npm run validate    # HTML, header policy, anchors, site prices"
echo "  3. npm run dev         # local preview via wrangler (http)"
echo "  4. git remote add origin https://github.com/alittlealohallc/app-aloha-www.git  (if not cloned)"
echo "  5. npm run deploy      # validates, then deploys to Cloudflare Pages"
