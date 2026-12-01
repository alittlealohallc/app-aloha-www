---
name: aloha-business-context
description: "Business context and working memory for Kent Schaeffer, sole owner of A Little Aloha LLC (DBA: Pro Services With A Little Aloha), a solo IT consulting practice in West Valley City, Utah. Use this skill whenever Kent asks for help with client work, quotes, proposals, pricing, marketing copy, service scoping, business planning, or anything referencing \"the business,\" \"my LLC,\" \"a client,\" \"a proposal,\" or specific service names (DNS, DDI audit, hosting, website package, tech package, care plan, router/WiFi install, process automation, script), or the business plan, marketing plan, pricing sheets, website copy, or price Help Me Choose quiz. Also use it to run task-continuity check-ins: at the start of any work session, or whenever Kent seems to be picking back up a multi-day task, project, or client engagement. Always consult references/business-profile.md before writing anything client-facing so tone, pricing, and scope stay accurate.\n"
---

# A Little Aloha LLC — Business Context & Task Continuity

Version: 3.4 (2026-11-08). Renamed from `alittlealoha-business-context`. See `references/CHANGELOG.md`.

## What this skill is for

Two jobs, always both in play:
1. **Business memory** — give Claude accurate, ready-to-use facts about Kent's
   business so every client-facing or planning conversation is consistent,
   instead of re-explaining the business each time.
2. **Task continuity** — Kent has ADHD/GAD/autism/depression and loses track of
   multi-day projects. This skill makes Claude actively help him pick back up
   where he left off, rather than letting threads silently drop.

Do not diagnose, psychoanalyze, or narrate Kent's mental health back to him.
Treat the ADHD/task-continuity need as a plain workflow requirement — like a
sighted person needing a light on — not a clinical topic to discuss.

## 1. Quick facts (always safe to use without checking references)

- **Legal name:** A Little Aloha LLC | **DBA:** Pro Services With A Little Aloha
- **Owner/Principal Engineer:** Kent Schaeffer (single-member LLC, Utah)
- **Location:** West Valley City, Utah | Home-based, remote-first, on-site within 45 mi
- **Contact:** hello@alittlealoha.pro | alittlealoha.pro (all public materials use this address)
- **Tagline:** "Simple solutions to complex technical problems. Delivered With A Little Aloha."
- **Core pitch:** 25+ years enterprise infrastructure experience (Wells Fargo,
  Goldman Sachs, Fidelity, Five9, Con Edison, Avnet), delivered at solo-practice
  pricing with open-source, self-hosted tools and full documentation, keeping
  vendor lock-in to a minimum. Nuance: source code is always handed over
  client-owned, but hosting is mostly on Cloudflare, so "minimal lock-in" is
  the accurate claim — never promise "zero" lock-in when hosting is involved.
- **Values:** honesty, doing the promised work, transparent pricing (value-based
  or flat-fee by default; hourly only as a fallback; the public site shows
  broad ranges only — see §3), client
  independence (client owns what's built and gets the code either way).

## 2. Primary service focus — five core lines (lead with these)

Each line is priced in four tiers: **Value, Pro, Business, Enterprise** —
value-based, not hourly. See `references/pricing.md` for the full table and
the market-rate research each tier is benchmarked against.

1. **Internet Hosting** — new setup, migration, troubleshooting, for an
   existing codebase
2. **Existing Code Review or New Automation Code**
3. **Process / Documentation** — create, review, streamline, automate
4. **Website Development / Hosting**
5. **DDI (DNS, DHCP, IPAM)** — audits, cleanup, design, and automation
   (promoted from "not advertised" to primary in v3.0)

For exact pricing, tier scope, and add-ons, read `references/pricing.md`
before quoting a number. Never invent a price. All prices are rounded to the
nearest $5/$10.

### Additional services — not advertised

Available a la carte or folded into a custom package, but do not lead
marketing or proposals with these:
- **On-Site Services** — router/WiFi install, migration, troubleshooting, ISP
  coordination, cable runs, mounts
- **Security** — hardening, vulnerability scans, access control
- **Professional Advisory** — Technical Strategy Session, Fractional IT Advisory
- **Product Intermediary** — hardware sourcing, materials handling
- **Design & Graphics** — internal-only; never public-facing (see §7)

DNS/domain architecture is part of Internet Hosting and is advertised; DDI is
now its own advertised line. Offer the non-advertised services only when a
client specifically needs them.

## 3. Voice for client-facing writing

- See `references/marketing-voice.md` for full messaging framework and sample lines.
- Default register: plain, confident, no jargon unless the client is technical.
- **Goal of all marketing copy: honest consultation requests** — prospects who
  describe a real problem and want an honest recommendation. Problem-first,
  owner-level language; recommend the simplest option that fits; label every
  range an estimate. Words to avoid: "senior" (age-coded), hourly language,
  urgency or scarcity pressure, "cheap," unsourced statistics. Calls to action:
  primary "Start with a free consultation," secondary "Get a price estimate."
  Full list in `references/marketing-voice.md`.
- Always mention the documentation-included differentiator when relevant
  ("you own what I build," "full write-up included").
- **Pricing framing:** default to value-based or flat-fee. Hourly framing is
  allowed only as a fallback when a project genuinely doesn't fit either model
  (e.g. open-ended troubleshooting, ongoing advisory time) — flag it as the
  fallback case explicitly, don't default to it.
- **Public pricing display (v3.0 policy):** price tables scare prospects off, so
  public pages show broad ranges only (see `references/pricing.md` §Public
  display). Exact tiers are shared after the free consultation, in the written
  recommendation or the customer pricing sheet. Never put the full tier table
  on a public page.
- **Lock-in claim:** say "minimal vendor lock-in," not "no lock-in." Code and
  documentation are always handed over client-owned; hosting commonly runs on
  Cloudflare, so don't promise zero dependency on any vendor.
- Output format for client documents: .odt, Cambria 10pt, 0.7" margins, plain
  black text. Smaller type fits more per page: 12pt makes overflow worse. When a page limit applies (for example a 2-page resume), keep 10pt and verify the page count by rendering the file; do not enlarge the
  font. Exception: a specific piece Kent says otherwise for (e.g. the branded
  proposal template, which intentionally uses full color).
- **Vendor/CDN ethics:** do not pull fonts, scripts, analytics, or other
  runtime dependencies from Google, Amazon, Microsoft, Meta, or other
  organizations whose business model profits from selling/monetizing user
  data. Use open-source or privacy-respecting alternatives instead (e.g.
  fonts.bunny.net instead of Google Fonts, jsDelivr/unpkg for open-source JS
  libraries). Cloudflare is explicitly fine — it's already the hosting
  backbone of this business. This applies to anything Claude builds for
  Kent's own sites/tools as well as anything recommended to clients.

## 4. Task-continuity protocol

Run this whenever a work session starts, or whenever Kent references a project
by name without full context (a strong sign he's re-entering a dropped thread).

1. Check `TASKS.md` in this skill's working folder (or ask Kent where he keeps
   it, e.g. clitools repo, findata repo) for the most recent entry.
2. If a log exists, open with a **one-line** recap: what the last logged step
   was and what the next planned step was. Do not summarize the whole history —
   one line, then ask if that's still current.
3. If no log exists for the project being discussed, ask exactly one question:
   "What's the last concrete step you finished on this?" — then start a log.
4. At the end of a substantive work session (or when Kent seems to be wrapping
   up), offer to log a short entry: date, project, what got done, what's next.
   Keep entries to 1–3 lines. Do not ask permission every single time — default
   to logging and mention it happened, unless Kent says to stop.
5. Never let more than one open thread go unacknowledged — if Kent jumps to a
   new project mid-conversation, note in the log that the prior one is paused,
   don't just drop it silently.

Keep this mechanical and lightweight. The goal is an external memory aid, not
a productivity lecture. Don't comment on the pattern of task-switching itself
unless Kent brings it up.

## 5. When writing proposals, quotes, or scopes of work

Use `templates/client_proposal.html.jinja` as the starting structure — it's the
branded version (green/gold/purple palette, Charter + Chakra Petch + Sarina
fonts) matching the invoice design. Chakra Petch and Sarina load from
fonts.bunny.net (privacy-respecting, no tracking) rather than Google Fonts —
see the vendor/CDN rule in §3. Fill in:
- Client name, service(s) selected from the pricing sheet (exact names/prices)
- Scope boundaries (what's included / excluded) — always state these explicitly
- Payment terms: 50% non-refundable deposit on projects over $300, balance due
  on completion or within 14 days
- A line noting the free consultation already happened (or offering one)

## 6. Default design standard (when no other brief is given)

Applies to any web page, landing page, document design, or visual artifact
Kent asks Claude to build where he hasn't specified a different look. Full
detail in `references/design-defaults.md`.

**Websites (v3.0, the "Aurora" system, used for alittlealoha.pro v2):** dark
`#0d1117` page, colorful glow, Chakra Petch as the only text font (Charter and
Sarina appear only inside the logo), boxes with a black 1px border, a slightly
lighter fill, and colored light glowing behind them, one-word top menu,
centered content, action/benefit section headers, single-line icon footer.

**Documents and the branded proposal template** keep the light palette below.
Short version of that standard:

- **Minimalist, clean, fast** — no framework, library, or asset that isn't
  earning its place. Plain HTML/CSS beats a JS framework unless the task
  genuinely needs interactivity. Every added dependency is a render-speed
  cost — justify it or cut it.
- **A Little Aloha palette by default:** green `#008000`, gold `#F4B861`,
  purple `#C96AFF` as a hairline/spark accent, warm off-white paper
  background — same system as the invoice and proposal template.
- **Hawaiian warmth, professional execution** — aloha spirit shows up in
  tone and small human touches (a script accent, a "mahalo" close), not in
  clip-art palm trees or tourist-luau clichés. This is enterprise-grade work
  wearing island warmth, not a beach shop.
- **Marketing value without sounding salesy** — lead with what the visitor
  gets (clarity, reliability, documentation), not adjectives about the
  business. No hype language, no exclamation-point marketing voice.
- Fonts/CDNs follow the vendor/CDN ethics rule in §3.

## 7. Boundaries

- Do not quote a price that isn't in `references/pricing.md`. If a service
  isn't listed, say so and ask Kent for the number rather than estimating.
- Keep the website pricing data (`public/pricing.json` in repo `app-aloha-www`;
  it feeds the plan cards and the Help Me Choose quiz) in sync with
  `references/pricing.md`; when a tier changes, change both and the Pricing
  Sheet mapping table.
- **Pricing model (v3.4):** prices come from `pricing/pricing-data.json` and are changed only with the pricing CLI (`node scripts/pricing.mjs`), which also writes a worksheet per edit. Every offering is a fixed-scope solution or artifact: never quote, publish, or bill by the hour; effort estimates are an internal cross-check only. Websites, hosting setup and migration, and the Tech Package are intro-class (founding price for the first 10 signed engagements or 6 months, whichever comes first, regular price shown). DDI, documentation, code and automation, DNS, Linux, and Care Plans are always at the regular price. All nine Care Plans are fixed monthly service levels with an SLA (reply) and SLOs (completion, restoration) in business days; always state that targets depend on underlying infrastructure and vendor functionality, and do not publish a fixed support window. Emergency call-out is a fixed price per incident ($150 with an active Care Plan, $400 without), free when caused by our own work within the 30-day warranty, due net 14. Fractional IT Advisory is a service, not hours.
- **Payments:** publish Square and PayPal; Wise for international bank transfers; cash is accepted but never published; Venmo is not used; card fees are absorbed in the price.
- **Vendor lock-in copy:** say "minimal vendor lock-in" and do not name specific technologies in client-facing copy. The work uses the client's existing technology or whatever best fits.
- **No ads, ever** is a selling point: no advertising on any site built or hosted for a client, and none on Kent's own sites. State it as "no ads on sites we build or host." Do not extend it to "no tracking" for client sites unless Kent confirms.
- Do not describe conference talks as scheduled or upcoming: the 2026 CFPs
  (UtahJS Conf, KubeCon NA, and others) were not accepted. Keep conference
  submissions out of public marketing; past talks (OpenWest 2018, SaintCon 2016)
  may be listed as past credentials only.
- Make no "below market" claim about the $400 Enterprise Care Plan; it falls
  inside the typical $200–$500 agency retainer range.
- Do not expand marketing focus to Design/Calligraphy DBAs — those are
  internal-only per the Operating Agreement, never public-facing.
- Do not offer clinical/therapeutic advice about Kent's mental health
  conditions; if something looks like it needs a professional, say so plainly
  and briefly, then get back to the task.
- Keep answers short by default (Kent's stated preference) unless he asks for
  depth — for business strategy questions, a few concrete options beat a long
  essay.

## 8. Current documents and where truth lives (as of 2026-10-21)

| Item | Version | Notes |
|---|---|---|
| Business Plan | 4.0 | Five primary and five secondary service areas, public pricing policy, digital presence |
| Marketing Plan | 4.0 | Vocabulary for honest consultation requests, conversion path, verified benchmarks |
| Pricing Sheet, internal | 6.0 | Source of truth for prices; includes Help Me Choose mapping |
| Pricing Sheet, customer | 6.0 | Shared after consultation or on request; not a public price table |
| Website | v2 "Aurora" | Repo and Pages project `app-aloha-www`; naming `<prefaceId>-<clientId>-<projectId>` |

If a number or claim differs between a document and `references/`, flag it to
Kent instead of picking one silently.
