#!/usr/bin/env bash
# Validates, then deploys public/ to Cloudflare Pages. Credentials come from .env.local or your shell, never from git.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f .env.local ]; then set -a; . ./.env.local; set +a; fi
: "${CF_PROJECT_NAME:=app-aloha-www}"
: "${CF_ACCOUNT_ID:?Set CF_ACCOUNT_ID in .env.local}"
: "${CF_API_TOKEN:?Set CF_API_TOKEN in .env.local}"
npm run validate
read -r -p "Deploy to Cloudflare Pages project '$CF_PROJECT_NAME' (production)? [y/N] " ok
[ "$ok" = "y" ] || { echo "Cancelled."; exit 0; }
CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID" CLOUDFLARE_API_TOKEN="$CF_API_TOKEN" npx wrangler pages deploy public --project-name="$CF_PROJECT_NAME" --branch=main
