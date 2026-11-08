# Build status (2026-10-30)

**Variant:** Aurora v2.3 (merged tabbed Services section, pricing model v7.1, CLI-managed prices). **Tier:** 1 static. **Repo/Pages name:** `app-aloha-www`.

## Verified locally
- html-validate, header/CSP policy check, and anchor check all pass (`npm run validate`).
- Lighthouse (mobile, simulated throttling, placeholder hero, 3 runs): accessibility, best practices, and SEO 100 on every run; performance 100, 83, 100 (one noisy run with TBT 596 ms; the others 23 ms and 6 ms); LCP about 1.4–1.5 s; CLS under 0.01. Re-check on PageSpeed Insights after deploy.
- No horizontal scroll at 390 px and 1280 px. No console or CSP errors with the production `_headers` CSP applied.
- Help Me Choose quiz, plan-card selection, and "Request consultation" pre-fill (service checkboxes plus message text) tested end to end. Home button hides in the hero and appears after it; nav highlights the section in view.

## Standards verified 2026-10-20
- WCAG 2.2 AA is the current W3C Recommendation target. WCAG 3.0 is still a draft.
- Core Web Vitals "good": LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less. The hero image is preloaded and never lazy-loaded.
- Wrangler 4.147.0 pinned (latest is 4.151.2, released 2026-10-19; the pin is the newest release at least 14 days old). Node 24 pinned: Node 22 is maintenance-only (end of life April 2027).
- FAQPage rich results ended May 2026, so no FAQPage schema is used. Organization, WebSite, and ProfessionalService JSON-LD only.
- Security headers follow the OWASP baseline: strict CSP (no inline script or style), HSTS, nosniff, referrer policy, permissions policy, COOP/CORP, `frame-ancestors 'none'`.

## Dependencies and macOS
- Verified in a Linux sandbox only (Node 22.22.2). **Not tested on macOS.** Shell scripts pass shellcheck and `bash -n`, and a scan found no GNU-only constructs.
- `npm install` now adds 49 packages and `npm audit` reports 0 vulnerabilities. The earlier 21 warnings came from `@lhci/cli`; it is no longer a dependency. Lighthouse runs on demand with `npm run lighthouse` (`npx @lhci/cli@0.15.1`). Wrangler is pinned to 4.153.0, the first release that clears the audit (newer than the usual 14-day rule; chosen for the security fix).
- Do not run `npm audit fix --force`; it tries to downgrade packages and fetch from git over ssh.

## Pricing v7.1
- Prices, hours assumptions, founding-client rates, and the rate card live in `pricing/pricing-data.json`; the CLI keeps 8 targets in sync (`npm run check:prices`).
- Sources graded with aloha-source-validator; see `docs/business/pricing-strategy-plan.mdx`.
- Payments verified from first-party pages: Square, PayPal, Wise. Unverified: Square international surcharge, Square ACH waiver with Square Checking, Wise "from 0.23%".

## Not done here (needs your machine or accounts)
- [ ] `npm run hero` (sandbox cannot reach unsplash.com). Ships with a generated placeholder.
- [ ] `scripts/dns-check.sh` (sandbox cannot run dig or whois). Review output before cutover.
- [ ] Confirm the GitHub repo name (`app-aloha-www`) and push.
- [ ] Create `CF_API_TOKEN`, then `npm run deploy`.
- [ ] After deploy: check headers at securityheaders.com, run PageSpeed Insights, send one test form submission.
- [ ] HSTS is `max-age=31536000` without `includeSubDomains` or `preload` on purpose. Add them only after confirming every subdomain serves HTTPS.
- [ ] GitHub Actions are pinned to major versions (`checkout@v4`, `setup-node@v4`); verify newer majors before bumping.
