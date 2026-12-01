# Default Design Standard — A Little Aloha LLC

This applies whenever Kent asks for a page, site, document, or visual
artifact and hasn't given a specific brief. If he gives explicit direction
(different palette, a client's existing brand, a specific framework), that
direction wins — this is the fallback, not a mandate.

## Structure & performance
- Prefer plain HTML/CSS. Add JavaScript only for genuine interactivity, not
  for effects that CSS alone can do (transitions, hover states, simple
  reveals).
- No component framework (React, Vue, etc.) unless the task has real state
  or interaction complexity. A brochure/landing page/proposal doesn't need
  one.
- No CSS framework (Bootstrap, Tailwind's full build, etc.) for anything
  under a handful of pages — hand-rolled CSS is smaller and faster.
- Every external request (font, script, icon set) has a render-speed cost.
  Default to zero external requests; add one only if it clearly pays for
  itself, and only from an approved source (see vendor/CDN ethics, SKILL.md §3).
- Image-heavy designs: use modern formats (webp/avif) and explicit
  width/height to avoid layout shift.

## Palette
| Role | Color |
|---|---|
| Primary (structure, headers, links) | `#008000` green |
| Accent (warmth, script/logo elements) | `#F4B861` gold |
| Spark accent (thin rules, small highlights only — don't overuse) | `#C96AFF` purple |
| Background | warm off-white, e.g. `#fffdf8`, not stark white |
| Text | near-black, e.g. `#1a1a1a`, not pure `#000` |

## Type
- Serif for headings/brand voice (Charter — no CDN needed, it's a system
  font with wide support; fall back to Georgia).
- A geometric/technical sans for body and data (e.g. Chakra Petch via
  fonts.bunny.net) — reflects the engineering background without feeling cold.
- A script accent (e.g. Sarina) used sparingly, for the "Aloha" wordmark or
  similar single flourish — not for body text or multiple words.

## Tone: warmth without cliché
- Aloha shows up as: genuine care in the copy, a "Mahalo" sign-off, generous
  whitespace, an unhurried pace to the page. It does not show up as: palm
  tree icons, tiki/luau imagery, beach stock photos, or ukulele sound bites.
- This is a serious enterprise-engineering practice with island warmth in
  its bearing — not a tourism or hospitality brand.

## Marketing voice on a page
- Lead with the visitor's problem and what they get (clarity, a working
  system, documentation, no lock-in) — not with adjectives about how great
  the business is.
- No exclamation points as a default habit. No "amazing," "revolutionary,"
  "game-changing." Confidence reads as calm, specific claims backed by the
  25-year track record, not enthusiasm.
- One clear call to action per page/section. Don't compete with yourself.

## What "done" looks like
A page built to this standard should load fast on a slow connection, hold
up with zero JavaScript if it fails to load, and look intentionally
designed rather than templated — closer to a well-typeset print piece than
a typical SaaS landing page.

## Websites for Kent's own properties: the "Aurora" system (v3.0)
Set by Kent's review of the alittlealoha.pro redesign (2026-10). Applies to web
pages; the light palette and Charter/Sarina type above still apply to documents
and the branded proposal template. A different brief always wins.
- **Look:** dark `#0d1117` page with colorful glow (purple `#c58bff`, green
  `#3fb950`, gold `#f4b861`, optional teal), GitHub-landing feel, fast CSS-only
  transitions, uncluttered top menu with one-word links.
- **Type:** Chakra Petch only. No Charter and no Sarina on the page; the script
  face lives only inside the logo artwork.
- **Boxes:** black 1px border, fill slightly lighter than the page, colored
  light glowing from behind the box (layered `box-shadow`, visible in the gaps).
- **Layout:** full-viewport hero with all items centered (logo, DBA as sub
  header, tagline as body text, photo background); then a centered content
  column; action/benefit section headers; three-step process; single-line
  footer with small icons.
- **Production rules:** no inline script or style (strict CSP), self-hosted
  fonts, explicit image dimensions, hero image preloaded and never lazy-loaded.
