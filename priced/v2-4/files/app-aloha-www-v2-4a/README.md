# app-aloha-www

Static site for **A Little Aloha LLC** (alittlealoha.pro). Tier 1: HTML, CSS, and vanilla JavaScript on Cloudflare Pages. No framework, no build step, no third-party scripts, fonts, or CDNs (self-hosted Chakra Petch, OFL).

## Quick start
```bash
bash scripts/setup.sh      # Node 24+, installs dependencies, creates .env.local
npm run hero               # downloads and optimizes the Unsplash hero photo (once)
npm run validate           # HTML, header/CSP policy, anchors, site price ranges
npm run dev                # local preview over http (CSP no longer forces https, so CSS and JS load)
npm run dev:https          # optional: local https with a self-signed certificate
npm run lighthouse         # Lighthouse CI on demand (not a dependency, so npm audit stays clean)
npm run deploy             # validates, then deploys to Cloudflare Pages
```

## Pricing (one source, one CLI)
See `MIGRATION.md` for moving `docs/` and `pricing/` into the private docs repo. All advertised prices live in `pricing/pricing-data.json`. Never edit a price by hand in the site, the sheets, the plans, or the skill; run:
```bash
node scripts/pricing.mjs show                         # current prices and founding status
node scripts/pricing.mjs set                          # 1) prompts: offering, tier, new regular price, reason
node scripts/pricing.mjs apply --from <file>          # 2) edit ONE file (pricing-data.json, public/pricing.json, or a managed table in a sheet), use it as the input
node scripts/pricing.mjs apply --input changes.csv    # 3) external file: .json or .csv (id,tier,regular,effort,reason; effort is an optional internal estimate)
node scripts/pricing.mjs founding --off               # end founding prices everywhere
node scripts/pricing.mjs check                        # verify every managed file is in sync
```
Add `--dry-run` to preview and `--reason "text"` to log why. Each change backs up files to `.pricing-backups/`, updates every target in `pricing/targets.json`, writes a worksheet in `pricing/worksheets/`, and appends `pricing/CHANGELOG.mdx`. Environment: `ALOHA_WWW_DIR` (site repo), `ALOHA_DOCS_DIR` (documents), `ALOHA_SKILL_DIR` (installed skill). Managed blocks in the documents sit between `pricing:begin` and `pricing:end` markers and are regenerated.

## Layout
```
public/                    the deployed site (index.html, index.css, main.js, choose.js, pricing.json (generated), _headers, assets/)
scripts/                   setup, deploy, hero, dns-check, checks, pricing CLI
pricing/                   pricing-data.json, sources.json, market-bands.json, targets.json, worksheets/
docs/                      SECRETS, BUILD-STATUS, MARKETING-PLAN-CHANGES, business/ (plans and sheets), skill/
brand/                     source logo (SVG)
customs.yaml               site and naming configuration for the website-builder skill
```

## Conventions
- Naming standard `<prefaceId>-<clientId>-<projectId>`: `app-aloha-www`. Repo and Cloudflare Pages project share the name.
- Contact email: hello@alittlealoha.pro. Form: Formspree.
- Security headers and a strict CSP live in `public/_headers`; `npm run check:headers` fails the build on regressions.
- Fonts, scripts, and services from Google, Amazon, Microsoft, or Meta are not used. Cloudflare is the exception.
