#!/usr/bin/env node
// Aloha pricing CLI. One source of truth (pricing/pricing-data.json) feeds the website, both pricing sheets,
// the business, marketing, and strategy documents, and the skill's pricing reference. Zero dependencies (Node 22+).
//
//   node scripts/pricing.mjs show
//   node scripts/pricing.mjs set                         (1) prompts for the change
//   node scripts/pricing.mjs apply --from <file>         (2) edit ONE file, use it as the input
//   node scripts/pricing.mjs apply --input <file>        (3) external .json or .csv of changes
//   node scripts/pricing.mjs founding --off | --on       toggle founding prices
//   node scripts/pricing.mjs sync | check                regenerate / verify every target
// Options: --dry-run  --no-backup  --reason "text"  --yes  --scope site
// Paths: ALOHA_WWW_DIR (site repo, default "."), ALOHA_DOCS_DIR (documents), ALOHA_SKILL_DIR (installed skill).
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const DATA = P('pricing/pricing-data.json');
const TIERS = ['Value', 'Pro', 'Business', 'Enterprise'];
const argv = process.argv.slice(2);
const cmd = argv[0];
const flag = (n) => argv.includes('--' + n);
const opt = (n) => { const i = argv.indexOf('--' + n); return i > -1 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : undefined; };
const DRY = flag('dry-run');

const readJSON = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const money = (n) => '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const roundPrice = (n) => (n < 400 ? Math.round(n / 10) * 10 : Math.round(n / 50) * 50);
const allOfferings = (d) => d.categories.flatMap((c) => c.offerings.map((o) => ({ ...o, cat: c })));
const isCare = (o) => o.unit === 'month';
const isPublic = (o) => o.advertised !== false;
const pubOfferings = (d) => allOfferings(d).filter(isPublic);
const foundingOn = (d, o) => d.founding.active && o.class === 'intro' && !isCare(o);
const active = (o, d) => (foundingOn(d, o) ? o.regular.map((v, i) => (i < 3 ? roundPrice(v * d.founding.factor) : v)) : [...o.regular]);
const rangeOf = (tiers, unit) => (unit === 'month' ? `${money(tiers[0])}–${money(tiers[3])}/mo` : `${money(tiers[0])}–${money(tiers[3])}+`);
const tierPrice = (v, i, o) => (i === 3 && !isCare(o) ? 'from ' + money(v) : money(v));
const hrs = (o, i) => (o.effort && o.effort[i] != null ? o.effort[i] : null);
const rateFor = (o, d) => d.estimating[o.rateKey];
const bdays = (n) => `${n} business day${n === 1 ? '' : 's'}`;

// ---------------------------------------------------------------- renderers (markdown)
const internalHead = '| Id | Offering | Tier | Regular price | Founding price | Effort estimate (hrs, internal) | Implied $/hr (internal check) | Scope |\n|---|---|---|---|---|---|---|---|';
function internalTable(d, o) {
  const a = active(o, d);
  return TIERS.map((t, i) => {
    const h = hrs(o, i);
    const implied = h ? money(Math.round(o.regular[i] / h)) : 'scoped';
    const f = foundingOn(d, o) && i < 3 ? money(a[i]) : i === 3 && foundingOn(d, o) ? 'n/a (scoped)' : 'n/a';
    return `| \`${o.id}\` | ${o.key} ${o.label} | ${t} | ${tierPrice(o.regular[i], i, o)} | ${f} | ${h ?? 'scoped'} | ${implied} | ${o.scopes[i]} |`;
  }).join('\n');
}
function renderInternal(d, pkg) {
  const f = d.founding;
  const parts = [`${d.estimatingNote}\n\nInternal estimating reference (per hour, never published): DDI ${money(d.estimating.ddi)}, documentation ${money(d.estimating.docs)}, code and automation ${money(d.estimating.code)}, DNS, Linux, and hosting care ${money(d.estimating.infra)}, intro lines ${money(d.estimating.intro)}. Founding prices: ${f.active ? `ON, ${f.factor * 100}% of regular for the first ${f.clients} signed engagements or ${f.months} months, whichever comes first (intro-class offerings, Value to Business tiers)` : 'OFF'}.`];
  for (const c of d.categories) {
    if (c.id === 'care') continue;
    for (const o of c.offerings.filter((x) => (pkg ? x.kind === 'pkg' : x.kind !== 'pkg'))) {
      parts.push(`**${c.label}: ${o.label}** (${o.class === 'intro' ? 'intro line, founding prices apply' : 'professional line, regular price'})\n\n${internalHead}\n${internalTable(d, o)}${pkg && o.includes ? '\n\n' + o.includes : ''}`);
    }
  }
  if (!pkg) parts.push('**Unit offerings** (fixed, not tiered)\n\n| Key | Offering | Price |\n|---|---|---|\n' + d.units.map((u) => `| ${u.key} | ${u.label} | ${money(u.price)}/${u.per} |`).join('\n'));
  return parts.join('\n\n');
}
function priceCell(o, d, i) {
  if (i === 3) return 'from ' + money(o.regular[3]);
  const a = active(o, d);
  return foundingOn(d, o) ? `${money(a[i])} founding (regular ${money(o.regular[i])})` : money(a[i]);
}
function renderCustomer(d, pkg) {
  const parts = [];
  for (const c of d.categories) {
    if (c.id === 'care') continue;
    for (const o of c.offerings.filter((x) => (pkg ? x.kind === 'pkg' : x.kind !== 'pkg'))) {
      parts.push(`**${o.label}**\n\n| Tier | Price | Scope |\n|---|---|---|\n${TIERS.map((t, i) => `| ${t} | ${priceCell(o, d, i)} | ${o.scopes[i]} |`).join('\n')}${pkg && o.includes ? '\n\n' + o.includes : ''}`);
    }
  }
  if (!pkg) parts.push('**Per-item add-ons**\n\n| Offering | Price |\n|---|---|\n' + d.units.map((u) => `| ${u.label} | ${money(u.price)} per ${u.per} |`).join('\n'));
  if (d.founding.active) parts.push(`Founding prices apply to the first ${d.founding.clients} signed engagements or ${d.founding.months} months, whichever comes first. The regular price is shown beside each founding price.`);
  return parts.join('\n\n');
}
function careTable(d, o, internal) {
  const m = d.careOnSiteMultiplier;
  const head = internal
    ? '| Tier | Price per month | On-site | Requests | Reply (SLA) | Routine requests (SLO) | Critical restoration (SLO) | Review | Effort (hrs, internal) | Implied $/hr |\n|---|---|---|---|---|---|---|---|---|---|'
    : '| Tier | Price per month | On-site | Requests per month | Reply (SLA) | Routine requests (SLO) | Critical restoration (SLO) | Review |\n|---|---|---|---|---|---|---|---|';
  const rows = TIERS.map((t, i) => {
    const sv = o.service[i];
    const base = `| ${t} | ${money(o.regular[i])} | ${money(o.regular[i] * m)} | ${sv.requests} | ${bdays(sv.reply)} | ${bdays(sv.completion)} | ${bdays(sv.restore)} | ${sv.review}`;
    return internal ? `${base} | ${o.effort[i]} | ${money(Math.round(o.regular[i] / o.effort[i]))} |` : base + ' |';
  });
  return head + '\n' + rows.join('\n');
}
function slaText(d) {
  return `Service levels are measured in business days (${d.sla.businessDay}). ${d.sla.sla} ${d.sla.slo} ${d.sla.caveat}`;
}
function renderCare(d, internal) {
  const care = d.categories.find((c) => c.id === 'care');
  const intro = `Care Plans keep a solution running for a fixed monthly price. Each plan covers monitoring and upkeep plus a set number of requests per month. ${d.careRequestDefinition} ${slaText(d)} On-site is ${d.careOnSiteMultiplier}x remote. Combine 3 or more plans for 20% off. Founding prices never apply to recurring plans.`;
  const list = care.offerings.filter((o) => internal || isPublic(o));
  return intro + '\n\n' + list.map((o) => `**${o.label}**${internal ? (isPublic(o) ? ' (Primary)' : ' (Secondary, internal)') : ''}: ${o.includes}\n\n${careTable(d, o, internal)}`).join('\n\n');
}
const LINES = [['hosting', 'Internet Hosting', 'Hosting setup, migration, DNS, server provisioning, and technical reviews'], ['website', 'Website Development', 'Website design, development, email setup, and page additions'], ['code', 'Code & Automation', 'Code review, shell and automation scripting, application builds'], ['process', 'Process & Documentation', 'Documentation, process design, procedures, and diagrams'], ['ddi', 'DDI (DNS, DHCP, IPAM)', 'Infrastructure audits, cleanup, design, and automation for DNS, DHCP, and IP address management']];

function renderProjection(d) {
  const f = d.founding, P2 = d.projection, cap = d.capacity;
  const byId = Object.fromEntries(allOfferings(d).map((o) => [o.id, o]));
  const months = [];
  let cum = 0;
  for (let m = 1; m <= 12; m++) {
    const period = P2.periods.find((p) => m >= p.months[0] && m <= p.months[1]);
    const lines = [];
    let webEffort = 0;
    for (const it of period.items) {
      const o = byId[it.id], ti = TIERS.indexOf(it.tier);
      for (let k = 0; k < it.count; k++) {
        const founding = !it.recurring && f.active && o.class === 'intro' && ti < 3 && m <= f.months && cum < f.clients;
        const price = founding ? roundPrice(o.regular[ti] * f.factor) : o.regular[ti];
        if (!it.recurring) cum += 1;
        const key = `${o.label}, ${it.tier}|${price}|${founding}`;
        const ex = lines.find((l) => l.key === key);
        if (ex) { ex.n += 1; ex.amount += price; } else lines.push({ key, label: `${o.label}, ${it.tier}`, price, founding, n: 1, amount: price });
        if (o.line === 'website' && !isCare(o)) webEffort += o.effort[ti] || 0;
      }
    }
    for (const fx of period.fixed || []) { lines.push({ key: fx.label, label: fx.label, price: null, founding: false, n: 1, amount: fx.amount }); cum += fx.engagements || 0; }
    months.push({ m, lines, total: lines.reduce((a, l) => a + l.amount, 0), webEffort });
  }
  const sig = (x) => JSON.stringify(x.lines.map((l) => [l.key, l.n, l.amount]));
  const groups = [];
  for (const x of months) { const g = groups[groups.length - 1]; if (g && sig(g[0]) === sig(x)) g.push(x); else groups.push([x]); }
  const capMonthly = Math.round(cap.webHoursPerWeek * cap.weeksPerMonth);
  const out = groups.map((g) => {
    const first = g[0];
    const range = g.length > 1 ? `Months ${g[0].m}–${g[g.length - 1].m}` : `Month ${g[0].m}`;
    const founding = first.lines.some((l) => l.founding);
    const rows = first.lines.map((l) => `| ${l.n > 1 ? l.n + 'x ' : ''}${l.label}${l.founding ? ' (founding)' : ''} | ${l.price == null ? 'fixed' : money(l.price)} | ${money(l.amount)} |`).join('\n');
    const flag = first.webEffort > capMonthly ? ` This is above the ${capMonthly}-hour cap.` : '';
    return `**${range}${founding ? ' (founding prices apply)' : ''}**\n\n| Mix | Price each | Monthly revenue |\n|---|---|---|\n${rows}\n| **Total** | | **${money(first.total)}** |\n\nInternal check: website build effort about ${first.webEffort} hours against a ${capMonthly}-hour monthly cap (${cap.webHoursPerWeek} hours a week).${flag} If every invoice is paid by card, absorbed processing is about ${money(Math.round(first.total * 0.033))} a month.`;
  });
  const hit = months.find((x) => x.total >= cap.targetMonthly);
  return out.join('\n\n') + `\n\nTarget check: the ${money(cap.targetMonthly)} monthly target is ${hit ? 'first reached in month ' + hit.m : 'not reached in the first 12 months'} at these prices. ${P2.note}`;
}

function renderBlock(name, d) {
  const offers = allOfferings(d).filter((o) => !isCare(o));
  switch (name) {
    case 'internal-offerings': case 'skill-offerings': return renderInternal(d, false);
    case 'internal-packages': return renderInternal(d, true);
    case 'customer-offerings': return renderCustomer(d, false);
    case 'customer-packages': return renderCustomer(d, true);
    case 'customer-care': return renderCare(d, false);
    case 'care-plans': return renderCare(d, true);
    case 'plan-offerings': {
      const rows = offers.map((o) => `| ${o.label} | ${TIERS.slice(0, 3).map((t, i) => (foundingOn(d, o) ? `${money(active(o, d)[i])} (reg ${money(o.regular[i])})` : money(o.regular[i]))).join(' | ')} | from ${money(o.regular[3])} |`);
      return `| Offering | Value | Pro | Business | Enterprise |\n|---|---|---|---|---|\n${rows.join('\n')}\n\nFounding prices: ${d.founding.active ? `ON (${d.founding.factor * 100}% of regular for the first ${d.founding.clients} signed engagements or ${d.founding.months} months)` : 'OFF'}. Internal reference only; the public site shows ranges.`;
    }
    case 'public-ranges': {
      const rows = pubOfferings(d).map((o) => `| ${o.label} | ${rangeOf(active(o, d), o.unit)} | ${foundingOn(d, o) ? rangeOf(o.regular, o.unit) : 'same'} |`);
      return `| Offering | Public range now | Regular range |\n|---|---|---|\n${rows.join('\n')}`;
    }
    case 'public-mapping': {
      const rows = pubOfferings(d).map((o) => `| ${o.cat.label} | ${o.id} | ${o.label} | ${active(o, d).map((v, i) => (i === 3 && !isCare(o) ? money(v) + '+' : money(v))).join(' | ')} | ${rangeOf(active(o, d), o.unit)} |`);
      return `| Category | Key | Offering | Value | Pro | Business | Enterprise | Public range |\n|---|---|---|---|---|---|---|---|\n${rows.join('\n')}`;
    }
    case 'care-summary': {
      const care = d.categories.find((c) => c.id === 'care').offerings[0];
      return `| Tier | Price per month | Requests per month | Reply (SLA) | Routine requests (SLO) | Critical restoration (SLO) | Review |\n|---|---|---|---|---|---|---|\n${TIERS.map((t, i) => { const v = care.service[i]; return `| ${t} | ${money(care.regular[i])} | ${v.requests} | ${bdays(v.reply)} | ${bdays(v.completion)} | ${bdays(v.restore)} | ${v.review} |`; }).join('\n')}\n\nFive advertised Care Plans (Hosting, Website, Technical Writing, Code & Automation, DDI Support) and four on request (Security, Tech Maintenance, Technical Advisory, Design). ${d.careRequestDefinition} ${slaText(d)} Never discounted for founding clients.`;
    }
    case 'support-window': return slaText(d) + ' ' + d.careRequestDefinition;
    case 'emergency-callout': return d.emergency.text;
    case 'revenue-projection': return renderProjection(d);
    case 'service-areas': {
      const rows = LINES.map(([k, label, desc]) => {
        const os = offers.filter((o) => o.line === k);
        const mins = os.map((o) => ({ o, v: active(o, d)[0] })).sort((a, b) => a.v - b.v)[0];
        return `| **${label}** | ${desc} | ${money(mins.v)}${foundingOn(d, mins.o) ? ' (founding price)' : ''} |`;
      });
      return `| Service area | What it covers | Starting price |\n|---|---|---|\n${rows.join('\n')}`;
    }
    default: throw new Error('Unknown block ' + name);
  }
}

// ---------------------------------------------------------------- target patchers
const blockRe = (n) => new RegExp(`(\\{/\\* pricing:begin ${n} \\*/\\}|<!-- pricing:begin ${n} -->)[\\s\\S]*?(\\{/\\* pricing:end ${n} \\*/\\}|<!-- pricing:end ${n} -->)`);
function patchBlocks(text, names, d, file) {
  let out = text;
  for (const n of names) {
    const re = blockRe(n);
    const m = out.match(re);
    if (!m) throw new Error(`${file}: missing marker pricing:begin/end ${n}`);
    const begin = m[1], end = m[2];
    out = out.replace(re, () => `${begin}\n\n${renderBlock(n, d)}\n\n${end}`);
  }
  return out;
}
function publicJSON(d) {
  const out = { levels: TIERS, founding: { active: d.founding.active, clients: d.founding.clients, months: d.founding.months }, categories: d.categories.map((c) => ({ id: c.id, label: c.label, form: c.form, unit: c.unit || '', offerings: c.offerings.filter(isPublic).map((o) => ({ id: o.id, label: o.label, class: o.class, tiers: active(o, d), regular: o.regular })) })) };
  return JSON.stringify(out, null, 1) + '\n';
}
function patchCards(html, d) {
  let out = html;
  for (const o of pubOfferings(d)) {
    const re = new RegExp(`(<div class="plan box rv"><input[^>]*data-id="${o.id}"[^>]*>)([\\s\\S]*?)(</div>)`);
    const m = out.match(re);
    if (!m) throw new Error(`index.html: no plan card for ${o.id}`);
    const a = active(o, d), range = rangeOf(a, o.unit);
    const head = m[1].replace(/data-range="[^"]*"/, () => `data-range="${range}"`);
    let body = m[2].replace(/(<span class="pr">)[^<]*(<small>)/, (_, x, y) => x + range.replace('/mo', '') + y);
    body = body.replace(/<span class="reg">[^<]*<\/span>/, '');
    if (foundingOn(d, o)) body = body.replace(/(<span class="pr">[\s\S]*?<\/span>)/, (x) => x + `<span class="reg">Regular ${rangeOf(o.regular, o.unit)}</span>`);
    out = out.replace(re, () => head + body + m[3]);
  }
  return out;
}
function targets() {
  const cfg = readJSON(P('pricing/targets.json'));
  const skill = process.env[cfg.skillEnv] || cfg.skillDefault;
  const list = [];
  for (const t of cfg.targets) {
    if (opt('scope') === 'site' && !['public-json', 'html-cards'].includes(t.type)) continue;
    const docs = process.env.ALOHA_DOCS_DIR || cfg.docsRoot;
    const www = process.env.ALOHA_WWW_DIR || '.';
    const file = path.resolve(ROOT, t.file.replace('{docs}', docs).replace('{skill}', skill).replace('{www}', www));
    if (!fs.existsSync(file) && t.type === 'blocks') { if (t.optional) { console.warn('skip (not found): ' + path.relative(ROOT, file)); continue; } throw new Error('Missing target ' + file); }
    list.push({ ...t, abs: file });
  }
  return { list, cfg };
}
function render(t, d) {
  if (t.type === 'public-json') return publicJSON(d);
  const cur = fs.readFileSync(t.abs, 'utf8');
  if (t.type === 'html-cards') return patchCards(cur, d);
  return patchBlocks(cur, t.blocks, d, path.relative(ROOT, t.abs));
}
function syncAll(d, { write }) {
  const { list, cfg } = targets();
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const results = [];
  for (const t of list) {
    const cur = fs.existsSync(t.abs) ? fs.readFileSync(t.abs, 'utf8') : '';
    const next = render(t, d);
    const changed = cur !== next;
    results.push({ file: path.relative(ROOT, t.abs), changed });
    if (changed && write) {
      if (!flag('no-backup')) { const b = P(cfg.backupDir, stamp, path.relative(ROOT, t.abs).replace(/\.\.[\\/]/g, '_up/')); fs.mkdirSync(path.dirname(b), { recursive: true }); if (fs.existsSync(t.abs)) fs.copyFileSync(t.abs, b); }
      fs.writeFileSync(t.abs, next);
    }
  }
  return results;
}

// ---------------------------------------------------------------- change inputs
const tierIdx = (t) => { const s = String(t).trim().toLowerCase(); const i = TIERS.findIndex((x) => x.toLowerCase() === s); if (i > -1) return i; if (/^[0-3]$/.test(s)) return Number(s); throw new Error('Unknown tier ' + t); };
function csvChanges(text) {
  const [h, ...rows] = text.trim().split(/\r?\n/);
  const cols = h.split(',').map((x) => x.trim().toLowerCase());
  return rows.filter(Boolean).map((r) => { const v = r.split(','); const o = {}; cols.forEach((c, i) => { o[c] = (v[i] ?? '').trim(); }); return { id: o.id, tier: o.tier, regular: Number(o.regular), effort: (o.effort || o.hours) ? Number(o.effort || o.hours) : undefined, reason: o.reason }; });
}
function diffData(d, other) {
  const ch = [];
  const cur = Object.fromEntries(allOfferings(d).map((o) => [o.id, o]));
  for (const c of other.categories) for (const o of c.offerings) {
    const base = cur[o.id];
    if (!base) continue;
    (o.regular || o.tiers || []).forEach((v, i) => { if (o.regular || !foundingOn(d, base)) if (Number(v) !== base.regular[i]) ch.push({ id: o.id, tier: TIERS[i], regular: Number(v) }); });
  }
  return ch;
}
function parseBlockFile(text, d) {
  const ch = [];
  const byId = Object.fromEntries(allOfferings(d).map((o) => [o.id, o]));
  for (const line of text.split('\n')) {
    if (!line.startsWith('|')) continue;
    const c = line.split('|').map((x) => x.trim());
    const id = (c[1] || '').match(/^`([a-z0-9-]+)`$/)?.[1];
    if (!id || !byId[id]) continue;
    const t = TIERS.findIndex((x) => x === c[3]);
    const v = Number((c[4] || '').replace(/[^0-9.]/g, ''));
    if (t > -1 && v && v !== byId[id].regular[t]) ch.push({ id, tier: TIERS[t], regular: v });
  }
  return ch;
}
function changesFromFile(file, d, mode) {
  const f = path.resolve(file);
  const text = fs.readFileSync(f, 'utf8');
  if (f.endsWith('.csv')) return csvChanges(text);
  if (f.endsWith('.json')) { const j = JSON.parse(text); if (Array.isArray(j)) return j; if (j.changes) return j.changes; if (j.categories) return diffData(d, j); throw new Error('Unrecognized JSON shape'); }
  if (mode === 'from') return parseBlockFile(text, d);
  throw new Error('Use .json, .csv, or (with --from) a managed .mdx/.md file');
}

// ---------------------------------------------------------------- worksheets and changelog
function worksheet(ch, d, reason) {
  const o = allOfferings(d).find((x) => x.id === ch.id);
  const i = ch.i;
  const date = new Date().toISOString().slice(0, 10);
  const a = active(o, d);
  const h = hrs(o, i);
  const src = readJSON(P('pricing/sources.json'));
  const bandKey = isCare(o) ? 'care' : o.line;
  const bands = readJSON(P('pricing/market-bands.json'))[bandKey] || [];
  const bandRows = bands.map((b) => `| ${b.label} | ${b.unit === 'word' ? '$' + b.lo + '–$' + b.hi : money(b.lo) + (b.hi !== b.lo ? '–' + money(b.hi) : '')} per ${b.unit} | ${b.src.map((s) => `${src[s]?.name || s} (grade ${src[s]?.grade || '?'})`).join('; ')} |`);
  const file = P('pricing/worksheets', `${date}-${ch.id}-${TIERS[i].toLowerCase()}.mdx`);
  let f = file, k = 1;
  while (fs.existsSync(f)) f = file.replace(/\.mdx$/, `-${++k}.mdx`);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const body = `---
title: "Pricing worksheet: ${o.label}, ${TIERS[i]}"
date: "${date}"
offering: "${o.id}"
tier: "${TIERS[i]}"
status: "open"
---

# Pricing worksheet: ${o.label}, ${TIERS[i]}

## The change
| | Before | After |
|---|---|---|
| Regular price | ${money(ch.old)} | ${money(ch.regular)} |
| Price clients see now | ${money(ch.oldActive)} | ${money(a[i])}${foundingOn(d, o) && i < 3 ? ' (founding)' : ''} |

Reason: ${reason || '(add a reason)'}

## Basis
- Class: ${o.class} (${o.class === 'intro' ? 'founding prices can apply' : 'regular price always'})
- Internal estimating reference: ${money(rateFor(o, d))}/hr (${d.estimatingNotes[o.rateKey]}). Prices are fixed per artifact; this is a cross-check only.
- Effort estimate (internal): ${h ?? 'scoped, no fixed effort'} hrs
- Implied $/hr at regular price (internal check): ${h ? money(Math.round(ch.regular / h)) + '/hr' : 'n/a'}${h && foundingOn(d, o) && i < 3 ? `; at founding price: ${money(Math.round(a[i] / h))}/hr` : ''}

## Market check (bands from \`pricing/market-bands.json\`)
| Reference | Band | Source and validator grade |
|---|---|---|
${bandRows.join('\n') || '| (none on file) | | |'}

## Experiment tracker (fill in as quotes go out)
Review after the next 10 quotes or 30 days, whichever comes first.

| Quotes issued | Accepted | Declined | Negotiated down | Notes |
|---|---|---|---|---|
| | | | | |

Decision after review: keep / raise / lower / reconsider the effort estimate. Next review date: ____
(Heuristic, not research: if almost every quote is accepted without discussion, the price is probably too low.)
`;
  fs.writeFileSync(f, body);
  const log = P('pricing/CHANGELOG.mdx');
  if (!fs.existsSync(log)) fs.writeFileSync(log, '---\ntitle: "Pricing change log"\n---\n\n# Pricing change log\n\n| Date | Offering | Tier | Regular before | Regular after | Reason | Worksheet |\n|---|---|---|---|---|---|---|\n');
  fs.appendFileSync(log, `| ${date} | ${o.id} | ${TIERS[i]} | ${money(ch.old)} | ${money(ch.regular)} | ${reason || ''} | ${path.basename(f)} |\n`);
  return f;
}

// ---------------------------------------------------------------- apply
function applyChanges(d, changes, reason) {
  const next = JSON.parse(JSON.stringify(d));
  const applied = [];
  for (const c of changes) {
    const o = allOfferings(next).find((x) => x.id === c.id);
    if (!o) throw new Error('Unknown offering id: ' + c.id);
    const i = tierIdx(c.tier);
    const price = Number(c.regular);
    if (!(price > 0)) throw new Error(`Bad price for ${c.id} ${TIERS[i]}`);
    const target = next.categories.flatMap((x) => x.offerings).find((x) => x.id === c.id);
    const before = allOfferings(d).find((x) => x.id === c.id);
    const old = target.regular[i];
    const eff = c.effort ?? c.hours;
    if (old === price && !eff) continue;
    target.regular[i] = price;
    if (eff) target.effort[i] = Number(eff);
    applied.push({ id: c.id, i, tier: TIERS[i], old, regular: price, oldActive: active(before, d)[i], reason: c.reason || reason });
  }
  for (const o of allOfferings(next)) for (let i = 1; i < 4; i++) if (o.regular[i] <= o.regular[i - 1]) throw new Error(`${o.id}: ${TIERS[i]} (${money(o.regular[i])}) must be higher than ${TIERS[i - 1]} (${money(o.regular[i - 1])})`);
  return { next, applied };
}
function finish(d, next, applied, reason) {
  console.log(applied.length ? applied.map((a) => `  ${a.id} ${a.tier}: ${money(a.old)} -> ${money(a.regular)}`).join('\n') : '  (no price changes)');
  const res = syncAll(next, { write: false });
  console.log((DRY ? 'Would update' : 'Updating') + ' files:\n' + res.map((r) => `  ${r.changed ? 'CHANGE' : 'same  '} ${r.file}`).join('\n'));
  if (DRY) { console.log('\nDry run: nothing written.'); return; }
  next.meta.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(DATA, JSON.stringify(next, null, 1) + '\n');
  syncAll(next, { write: true });
  for (const a of applied) console.log('  worksheet: ' + path.relative(ROOT, worksheet(a, next, a.reason || reason)));
  console.log('\nDone. Run `npm run validate` before deploying.');
}
async function ask(q, def) { const rl = readline.createInterface({ input: process.stdin, output: process.stdout }); const a = (await rl.question(q + (def ? ` [${def}]` : '') + ': ')).trim(); rl.close(); return a || def || ''; }

// ---------------------------------------------------------------- commands
async function main() {
  const d = readJSON(DATA);
  const reason = opt('reason');
  if (cmd === 'show') {
    for (const o of allOfferings(d)) console.log(`${o.id.padEnd(14)} ${o.class.padEnd(12)} regular ${o.regular.map((v) => money(v)).join(' / ').padEnd(34)} now ${rangeOf(active(o, d), o.unit)}${isPublic(o) ? '' : '  (not advertised)'}`);
    console.log(`\nFounding: ${d.founding.active ? 'ON' : 'OFF'} (${d.founding.factor * 100}%, first ${d.founding.clients} signed engagements or ${d.founding.months} months)`);
  } else if (cmd === 'sync') {
    const res = syncAll(d, { write: !DRY });
    console.log(res.map((r) => `${r.changed ? (DRY ? 'would change' : 'updated') : 'in sync'}  ${r.file}`).join('\n'));
  } else if (cmd === 'check') {
    const res = syncAll(d, { write: false });
    const bad = res.filter((r) => r.changed);
    console.log(bad.length ? 'Out of sync:\n' + bad.map((r) => '  ' + r.file).join('\n') + '\nRun: node scripts/pricing.mjs sync' : `Pricing check OK (${res.length} targets in sync, ${allOfferings(d).length} offerings)`);
    for (const o of allOfferings(d)) for (let i = 1; i < 4; i++) if (o.regular[i] <= o.regular[i - 1]) { console.error(`${o.id}: tiers must ascend`); process.exit(1); }
    if (bad.length) process.exit(1);
  } else if (cmd === 'set') {
    let id = opt('id'), tier = opt('tier'), price = opt('price');
    if (!id) { console.log(allOfferings(d).map((o) => `  ${o.id}`).join('\n')); id = await ask('Offering id'); }
    if (!tier) tier = await ask('Tier (Value, Pro, Business, Enterprise)');
    const o = allOfferings(d).find((x) => x.id === id);
    if (!o) throw new Error('Unknown id ' + id);
    if (!price) price = await ask(`New regular price (now ${money(o.regular[tierIdx(tier)])})`);
    const why = reason || (await ask('Reason for the change', ''));
    const { next, applied } = applyChanges(d, [{ id, tier, regular: price }], why);
    if (!flag('yes') && !DRY) { const ok = await ask(`Apply ${id} ${tier} -> ${money(price)}? (y/N)`, 'N'); if (ok.toLowerCase() !== 'y') return console.log('Cancelled.'); }
    finish(d, next, applied, why);
  } else if (cmd === 'apply') {
    const file = opt('from') || opt('input');
    if (!file) throw new Error('apply needs --from <file> or --input <file>');
    const changes = changesFromFile(file, d, opt('from') ? 'from' : 'input');
    if (!changes.length) return console.log('No differences found in ' + file);
    const { next, applied } = applyChanges(d, changes, reason);
    finish(d, next, applied, reason);
  } else if (cmd === 'founding') {
    const next = JSON.parse(JSON.stringify(d));
    if (flag('off')) next.founding.active = false; else if (flag('on')) next.founding.active = true;
    if (opt('factor')) next.founding.factor = Number(opt('factor'));
    if (opt('clients')) next.founding.clients = Number(opt('clients'));
    if (opt('months')) next.founding.months = Number(opt('months'));
    console.log(`Founding prices: ${next.founding.active ? 'ON' : 'OFF'}, factor ${next.founding.factor}, ${next.founding.clients} signed engagements, ${next.founding.months} months`);
    const res = syncAll(next, { write: false });
    console.log(res.map((r) => `  ${r.changed ? 'CHANGE' : 'same  '} ${r.file}`).join('\n'));
    if (DRY) return console.log('\nDry run: nothing written.');
    next.meta.updated = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(DATA, JSON.stringify(next, null, 1) + '\n');
    syncAll(next, { write: true });
    const log = P('pricing/CHANGELOG.mdx');
    if (fs.existsSync(log)) fs.appendFileSync(log, `| ${next.meta.updated} | founding | all | ${d.founding.active ? 'on' : 'off'} | ${next.founding.active ? 'on' : 'off'} | ${reason || 'founding setting changed'} | n/a |\n`);
  } else {
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  }
}
main().catch((e) => { console.error('Error: ' + e.message); process.exit(1); });
