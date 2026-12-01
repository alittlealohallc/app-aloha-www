// Every #anchor must resolve, ids must be unique, and every <img> needs alt, width, and height.
import { readFileSync } from 'node:fs';
const html = readFileSync('public/index.html', 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const errors = [];
const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
if (dup.length) errors.push('duplicate ids: ' + [...new Set(dup)].join(', '));
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) errors.push(`broken anchor #${m[1]}`);
for (const m of html.matchAll(/<img\b[^>]*>/g)) {
  for (const a of ['alt=', 'width=', 'height=']) if (!m[0].includes(a)) errors.push(`img missing ${a} -> ${m[0].slice(0, 70)}`);
}
if (errors.length) { console.error('Anchor check failed:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`Anchor check OK (${ids.length} ids)`);
