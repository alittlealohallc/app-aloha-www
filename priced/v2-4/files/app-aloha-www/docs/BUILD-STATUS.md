# Build status (2026-11-08)

**Variant:** Aurora v2.4 (merged tabbed Services section, pricing model v7.2, CLI-managed prices).

## Verified in a Linux sandbox
- `npm run validate`: html-validate, header and CSP policy, anchors, site price ranges.
- `npm audit`: 0 vulnerabilities (49 packages). `@lhci/cli` is no longer a dependency; Lighthouse runs on demand with `npm run lighthouse`. Wrangler is pinned to 4.153.0, the first release that clears the audit (newer than the usual 14-day rule; chosen for the security fix).
- Pricing CLI: all three input modes, validation, dry runs, and idempotent sync tested.
- Shell scripts pass shellcheck and `bash -n`; no GNU-only constructs found.
- **Not tested on macOS.** Tested on Node 22; Node 24 is the target.

## Local development
- `npm run dev` serves over http. The CSP no longer includes `upgrade-insecure-requests`: with it, some browsers (notably Safari) tried to load CSS and JS from `https://localhost` and failed. HTTPS is still enforced in production by HSTS and Cloudflare's Always Use HTTPS setting (verify that setting is on). If you ever served localhost over https with HSTS, clear the HSTS entry for localhost in the browser.

## Pricing v7.2
- Prices, effort estimates, founding prices, and service levels live in `pricing/pricing-data.json`; the CLI keeps 8 targets in sync.
- Sources graded with aloha-source-validator; see `docs/business/pricing-strategy-plan.mdx`.
- Payments verified from first-party pages: Square, PayPal, Wise. Unverified: Square international surcharge, Square ACH waiver with Square Checking, Wise "from 0.23%".

## Not done here
- The hero photo is a generated placeholder: run `npm run hero`.
- DNS review (`scripts/dns-check.sh`), the Cloudflare token, and the first deploy.
- One real form submission to confirm Formspree receives several checked services.
- Lawyer review of the service levels, warranty, and call-out wording before they go into contracts.
