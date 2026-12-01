// Fails the build if the security header policy regresses or the page uses inline code the CSP would block.
import { readFileSync } from 'node:fs';
const headers = readFileSync('public/_headers', 'utf8');
const html = readFileSync('public/index.html', 'utf8');
const errors = [];
for (const h of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options: nosniff', 'Referrer-Policy', 'Permissions-Policy', 'Cross-Origin-Opener-Policy']) {
  if (!headers.includes(h)) errors.push(`_headers is missing ${h}`);
}
const csp = (headers.match(/Content-Security-Policy:\s*(.*)/) || [])[1] || '';
for (const bad of ["'unsafe-inline'", "'unsafe-eval'", ' *', 'data:']) if (csp.includes(bad)) errors.push(`CSP contains ${bad.trim()}`);
// upgrade-insecure-requests breaks http://localhost development (some browsers refuse CSS and JS); HSTS and Cloudflare enforce https in production.
if (csp.includes('upgrade-insecure-requests')) errors.push('CSP contains upgrade-insecure-requests (breaks local http development)');
for (const need of ["default-src 'none'", "frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'", 'form-action https://formspree.io']) if (!csp.includes(need)) errors.push(`CSP is missing ${need}`);
const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/g)];
if (inlineScripts.length) errors.push(`${inlineScripts.length} inline <script> block(s) would be blocked by the CSP`);
if (/\sstyle\s*=/.test(html)) errors.push('inline style="" attribute would be blocked by the CSP');
if (/\son[a-z]+\s*=\s*["']/.test(html)) errors.push('inline event handler attribute would be blocked by the CSP');
if (/https?:\/\/(?!alittlealoha\.pro|formspree\.io|github\.com\/alittlealohallc|www\.linkedin\.com\/company\/a-little-aloha-llc|maps\.apple\.com|jim\.com|www\.cleveroad\.com|schema\.org|www\.sitemaps\.org|www\.w3\.org)[^"' <]+/.test(html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ''))) errors.push('unexpected third-party URL in index.html');
if (errors.length) { console.error('Header/CSP check failed:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log('Header and CSP policy OK');
