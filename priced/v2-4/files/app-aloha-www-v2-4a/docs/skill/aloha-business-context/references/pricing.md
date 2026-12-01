# Pricing Reference (Pricing Sheet v7.2, 2026-11-08)

Source of truth for every number Claude may quote. All advertised prices below are GENERATED from `pricing/pricing-data.json` by `node scripts/pricing.mjs`; never edit the blocks by hand. If a service is not listed, ask Kent. Free consultation: always $0, up to 90 minutes, ending in a written recommendation.

## Model
- **Every offering is a fixed-scope solution or artifact. Never quote, publish, or bill by the hour.** Effort estimates and reference rates exist only as an internal cross-check (shown in the internal sheet), never to customers.
- Intro-class lines (websites, hosting setup and migration, Tech Package): founding prices at 60% of regular for the **first 10 signed engagements or 6 months, whichever comes first**, regular price shown beside it. DDI, documentation, code and automation, DNS plan, Linux server, and Care Plans always use the regular price. Enterprise tiers are "from" prices (scoped).
- All nine Care Plans are fixed monthly service levels: requests per month plus an SLA (reply) and SLOs (routine completion, critical restoration) in business days (Monday to Friday, excluding US federal holidays, Mountain Time). Every target depends on underlying infrastructure and vendor functionality and includes a buffer day; no fixed support window is published. Unused requests do not roll over; on-site is 2x; combine 3 or more plans for 20% off.
- Emergency call-out: fixed price per incident, $150 with an active Care Plan and $400 without one; no charge when caused by our own work within the 30-day warranty (excludes client or third-party changes and vendor failures); invoiced when resolved, due net 14.
- Public pages show ranges on plan cards; exact tiers come after consultation. Estimates are never quotes.
- Payments: Square (card or ACH invoice) and PayPal published; Wise bank transfer for international clients; cash accepted but not published; card fees absorbed in the price. Venmo is not used.

## Public ranges and Care Plans

<!-- pricing:begin public-ranges -->

| Offering | Public range now | Regular range |
|---|---|---|
| Website Package | $600–$4,000+ | $1,000–$4,000+ |
| Website Development & Hosting | $700–$5,000+ | $1,200–$5,000+ |
| Hosting Setup & Migration | $240–$2,000+ | $400–$2,000+ |
| DNS/Domain Architecture Services | $150–$900+ | same |
| Linux Server Setup | $350–$1,800+ | same |
| Code Review & Automation | $200–$2,000+ | same |
| Process & Documentation | $180–$2,500+ | same |
| DDI Infrastructure Audit | $250–$3,000+ | same |
| Tech Package | $180–$2,500+ | $300–$2,500+ |
| Hosting Care Plan | $100–$800/mo | same |
| Website Care Plan | $100–$800/mo | same |
| Technical Writing Care Plan | $100–$800/mo | same |
| Code & Automation Care Plan | $100–$800/mo | same |
| DDI Support Care Plan | $100–$800/mo | same |

<!-- pricing:end public-ranges -->

<!-- pricing:begin care-summary -->

| Tier | Price per month | Requests per month | Reply (SLA) | Routine requests (SLO) | Critical restoration (SLO) | Review |
|---|---|---|---|---|---|---|
| Value | $100 | 2 | 3 business days | 6 business days | 4 business days | none |
| Pro | $200 | 4 | 2 business days | 5 business days | 3 business days | quarterly 30-minute review |
| Business | $400 | 8 | 2 business days | 4 business days | 2 business days | monthly 30-minute review |
| Enterprise | $800 | 16 | 2 business days | 3 business days | 2 business days | monthly review and planned maintenance |

Five advertised Care Plans (Hosting, Website, Technical Writing, Code & Automation, DDI Support) and four on request (Security, Tech Maintenance, Technical Advisory, Design). A request is one small, well-defined task. Unused requests do not roll over. Service levels are measured in business days (Monday to Friday, excluding US federal holidays, Mountain Time). Reply (SLA): Aloha acknowledges a complete request by email within the number of business days shown for the plan. Restoration and completion (SLO): targets, not guarantees, for restoring service after a critical issue (site offline, security incident) and for completing routine requests. Every target depends on the underlying infrastructure and on vendor functionality, including hosting, DNS, CDN, registrar, email, and other third-party services. An outage or limit at a provider pauses the clock; Aloha relays status and workarounds. A target starts when a complete request is received on a business day. Targets include a buffer day. No financial remedy applies unless the proposal says so. Never discounted for founding clients.

<!-- pricing:end care-summary -->

## Advertised offerings (tiers, internal effort check, implied rate)

<!-- pricing:begin skill-offerings -->

INTERNAL CROSS-CHECK ONLY. Prices are fixed per artifact or solution and are never built from, quoted in, or billed by the hour. Effort estimates and these reference rates only test whether a fixed price is realistic. They are not published.

Internal estimating reference (per hour, never published): DDI $125, documentation $90, code and automation $100, DNS, Linux, and hosting care $100, intro lines $100. Founding prices: ON, 60% of regular for the first 10 signed engagements or 6 months, whichever comes first (intro-class offerings, Value to Business tiers).

**Websites: Website Development & Hosting** (intro line, founding prices apply)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `site-custom` | WD-001 Website Development & Hosting | Value | $1,200 | $700 | 12 | $100 | Starter, 1 page, 1-3 sections |
| `site-custom` | WD-001 Website Development & Hosting | Pro | $2,000 | $1,200 | 20 | $100 | Standard, 1-3 pages |
| `site-custom` | WD-001 Website Development & Hosting | Business | $3,200 | $1,900 | 32 | $100 | Growth, 4-6 pages, integrations |
| `site-custom` | WD-001 Website Development & Hosting | Enterprise | from $5,000 | n/a (scoped) | scoped | scoped | Custom e-commerce, multi-integration (scoped) |

**Hosting & DNS: Hosting Setup & Migration** (intro line, founding prices apply)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `host-setup` | IH-001 Hosting Setup & Migration | Value | $400 | $240 | 4 | $100 | Single small or simple site |
| `host-setup` | IH-001 Hosting Setup & Migration | Pro | $700 | $400 | 7 | $100 | Standard business site + email |
| `host-setup` | IH-001 Hosting Setup & Migration | Business | $1,100 | $650 | 11 | $100 | Multi-environment + monitoring |
| `host-setup` | IH-001 Hosting Setup & Migration | Enterprise | from $2,000 | n/a (scoped) | scoped | scoped | Zero-downtime complex migration (scoped) |

**Hosting & DNS: DNS/Domain Architecture Services** (professional line, regular price)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `dns-plan` | IH-002 DNS/Domain Architecture Services | Value | $150 | n/a | 1.5 | $100 | Technical DNS design and record planning |
| `dns-plan` | IH-002 DNS/Domain Architecture Services | Pro | $350 | n/a | 3.5 | $100 | Full domain strategy and implementation plan |
| `dns-plan` | IH-002 DNS/Domain Architecture Services | Business | $550 | n/a | 5.5 | $100 | Complete DNS migration and restructure |
| `dns-plan` | IH-002 DNS/Domain Architecture Services | Enterprise | from $900 | n/a | scoped | scoped | Multi-zone enterprise DNS redesign (scoped) |

**Hosting & DNS: Linux Server Setup** (professional line, regular price)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `linux` | IH-004 Linux Server Setup | Value | $350 | n/a | 3.5 | $100 | Basic LAMP/LEMP stack |
| `linux` | IH-004 Linux Server Setup | Pro | $550 | n/a | 5.5 | $100 | App stack + basic config |
| `linux` | IH-004 Linux Server Setup | Business | $900 | n/a | 9 | $100 | Full provisioning + app stack |
| `linux` | IH-004 Linux Server Setup | Enterprise | from $1,800 | n/a | scoped | scoped | Multi-server, HA, custom config (scoped) |

**Code & Automation: Code Review & Automation** (professional line, regular price)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `code-review` | CA-001 Code Review & Automation | Value | $200 | n/a | 2 | $100 | Up to 2 hrs, single file or module (shell scripts, automation) |
| `code-review` | CA-001 Code Review & Automation | Pro | $400 | n/a | 4 | $100 | Up to 4 hrs, full module, findings |
| `code-review` | CA-001 Code Review & Automation | Business | $800 | n/a | 8 | $100 | Extended review + remediation, or scoped script build |
| `code-review` | CA-001 Code Review & Automation | Enterprise | from $2,000 | n/a | scoped | scoped | Production application build (scoped) |

**Documentation: Process & Documentation** (professional line, regular price)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `docs` | PD-001 Process & Documentation | Value | $180 | n/a | 2 | $90 | Single doc or diagram |
| `docs` | PD-001 Process & Documentation | Pro | $450 | n/a | 5 | $90 | Procedure/guide or workflow diagram |
| `docs` | PD-001 Process & Documentation | Business | $1,100 | n/a | 12 | $92 | Full documentation package (Network Owner's Manual) |
| `docs` | PD-001 Process & Documentation | Enterprise | from $2,500 | n/a | scoped | scoped | Large-scale project or retainer (scoped) |

**DDI: DDI Infrastructure Audit** (professional line, regular price)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `ddi-audit` | AD-001 DDI Infrastructure Audit | Value | $250 | n/a | 2 | $125 | Single DNS zone review |
| `ddi-audit` | AD-001 DDI Infrastructure Audit | Pro | $650 | n/a | 5 | $130 | Multi-zone DNS + DHCP scope audit |
| `ddi-audit` | AD-001 DDI Infrastructure Audit | Business | $1,250 | n/a | 10 | $125 | Full DDI audit + written report |
| `ddi-audit` | AD-001 DDI Infrastructure Audit | Enterprise | from $3,000 | n/a | scoped | scoped | Multi-site DDI infrastructure audit (scoped) |

**Unit offerings** (fixed, not tiered)

| Key | Offering | Price |
|---|---|---|
| WD-002 | Email Setup | $100/mailbox |
| WD-003 | Website Add-On Page | $100/page |
| IH-002T | DNS/Domain Troubleshooting | $150/session |
| ER-001 | Emergency call-out, client with an active Care Plan | $150/incident |
| ER-002 | Emergency call-out, no Care Plan | $400/incident |

<!-- pricing:end skill-offerings -->

<!-- pricing:begin internal-packages -->

INTERNAL CROSS-CHECK ONLY. Prices are fixed per artifact or solution and are never built from, quoted in, or billed by the hour. Effort estimates and these reference rates only test whether a fixed price is realistic. They are not published.

Internal estimating reference (per hour, never published): DDI $125, documentation $90, code and automation $100, DNS, Linux, and hosting care $100, intro lines $100. Founding prices: ON, 60% of regular for the first 10 signed engagements or 6 months, whichever comes first (intro-class offerings, Value to Business tiers).

**Websites: Website Package** (intro line, founding prices apply)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `site-package` | PKG-WEB Website Package | Value | $1,000 | $600 | 10 | $100 | 1 domain, 1 email, 1-page website |
| `site-package` | PKG-WEB Website Package | Pro | $1,500 | $900 | 15 | $100 | 1 domain, 4 email aliases, 2-page website |
| `site-package` | PKG-WEB Website Package | Business | $2,200 | $1,300 | 22 | $100 | 1 domain, 10 email aliases, 5-page website |
| `site-package` | PKG-WEB Website Package | Enterprise | from $4,000 | n/a (scoped) | scoped | scoped | Custom e-commerce or multi-integration site (scoped) |

All tiers include Cloudflare DNS configuration, SSL certificate setup, mobile-friendly design, a technical documentation package, and a recommendation report. Domain registration is billed at registrar cost.

**Tech Review: Tech Package** (intro line, founding prices apply)

| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |
|---|---|---|---|---|---|---|---|
| `tech-package` | PKG-TECH Tech Package | Value | $300 | $180 | 3 | $100 | Up to 3 PCs + network + printer |
| `tech-package` | PKG-TECH Tech Package | Pro | $600 | $360 | 6 | $100 | Up to 10 PCs + full network scan |
| `tech-package` | PKG-TECH Tech Package | Business | $1,200 | $700 | 12 | $100 | Up to 100 PCs + infrastructure review |
| `tech-package` | PKG-TECH Tech Package | Enterprise | from $2,500 | n/a (scoped) | scoped | scoped | Enterprise infrastructure audit, multi-site (scoped) |

All tiers include a review of computers, printers, cabling, Wi-Fi, and internet connection, a written assessment report, and a technical documentation package.

<!-- pricing:end internal-packages -->

## Emergency call-out

<!-- pricing:begin emergency-callout -->

Emergency call-out: a fixed price per incident for urgent work outside a plan's published targets. $150 for a client with an active Care Plan; $400 for a client without one. It covers triage and the fix for the incident; larger repairs are quoted separately. Invoiced when resolved, due net 14. No charge when the incident is caused by Aloha's own work within the 30-day warranty period after delivery. The warranty excludes changes made by the client or third parties and failures at hosting, DNS, registrar, or other vendors.

<!-- pricing:end emergency-callout -->

## Not advertised (a la carte or custom package)
On-site: PC or network troubleshooting $150/visit; ISP liaison $150/engagement; cable run $85/drop; TV/display mount $100/visit; shelf/storage install $75+/visit. Security hardening Value $250 / Pro $400 / Business $850 / Enterprise $2,000+. Advisory: Technical Strategy Session $250/session (2 hrs); Fractional IT Advisory $950/month, a service (a standing advisor with a monthly strategy review, an architecture and vendor decision log, contract and vendor review, and priority email advice; not hours). Product intermediary: hardware sourcing $50/order; cabling materials cost + 10%. Design & Graphics: internal-only and never public; the price list is in the internal Pricing Sheet. The four secondary Care Plans (Security, Tech Maintenance, Technical Advisory, Design) are available on request and use the same service-level model.

## Fees and payment terms
Travel $1.00/mile round trip beyond 45 mi. Rush +25% within 48 hrs of booking. Cancellation $50 within 24 hrs of an on-site visit. 50% non-refundable deposit on projects over $300; balance due on completion or within 14 days of invoice (net 14). Domain and hosting costs pass through at cost. Hardware: client pays vendor cost plus shipping.

## Evidence and verification (2026-11-08)
Graded with the aloha-source-validator skill: first-party fee pages (PayPal, Square, Wise), BLS wage data, named job postings, posted SLAs, and open contract templates are grade A or B; real posted prices from single vendors are B or C; vendor guides (Cleveroad, Jim.com, Marketing By Magnet) are conditional and used for direction only. Utah evidence is mixed (BLS: Utah network admin pay about 9% below national; SLC vendor pages at or above). Corrected claims: "46% local searches" is a 2018 Google statement; "80% more direction requests" was not found. Full table in the Pricing Strategy Plan.
