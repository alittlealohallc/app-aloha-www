// Site-only check: every range on a plan card must match the generated public/pricing.json.
// Independent of the pricing/ folder, so this repo validates even when the pricing CLI lives in another repo.
import { readFileSync } from 'node:fs';
const data = JSON.parse(readFileSync('public/pricing.json', 'utf8'));
const html = readFileSync('public/index.html', 'utf8');
const money = (n) => '$' + n.toLocaleString('en-US');
const errors = [];
let n = 0;
for (const c of data.categories) for (const o of c.offerings) {
  const t = o.tiers;
  const want = c.unit === 'month' ? `${money(t[0])}–${money(t[3])}/mo` : `${money(t[0])}–${money(t[3])}+`;
  const m = html.match(new RegExp(`data-id="${o.id}"[^>]*data-range="([^"]+)"`));
  if (!m) errors.push(`no plan card for ${o.id}`);
  else if (m[1] !== want) errors.push(`${o.id}: page shows ${m[1]}, pricing.json gives ${want}`);
  if (t.length !== 4 || t.some((v, i) => i && v <= t[i - 1])) errors.push(`${o.id}: tiers must be 4 ascending numbers`);
  n++;
}
for (const m of html.matchAll(/data-id="([^"]+)"/g)) if (!data.categories.some((c) => c.offerings.some((o) => o.id === m[1]))) errors.push(`page has unknown plan ${m[1]}`);
if (errors.length) { console.error('Site price check failed:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`Site price check OK (${n} offerings)`);
