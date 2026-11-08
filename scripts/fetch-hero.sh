#!/usr/bin/env bash
# Downloads the chosen Unsplash hero photo and optimizes it. Run once: npm run hero
# Photo: "sea waves" by Silas Baisch, Unsplash License. https://unsplash.com/photos/sea-waves-ceITO2rlDgc
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets-src
curl -fL --retry 2 "https://images.unsplash.com/photo-1559827260-dc66d52bef19?fm=jpg&q=85&w=2400&fit=max" -o assets-src/hero-original.jpg
node scripts/optimize-hero.mjs
ls -la public/assets/img/hero-*.webp
