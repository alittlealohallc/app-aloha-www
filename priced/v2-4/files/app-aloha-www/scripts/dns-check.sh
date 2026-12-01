#!/usr/bin/env bash
# Pre-launch DNS and registrar review for alittlealoha.pro. Run from a machine with dig and whois.
set -uo pipefail
D="${1:-alittlealoha.pro}"
echo "== WHOIS (registrar, expiry, lock status)"; whois "$D" 2>/dev/null | grep -iE "registrar:|expir|status|name server" | sort -u
for R in 1.1.1.1 8.8.8.8 9.9.9.9; do
  echo; echo "== Resolver $R"
  for T in NS SOA A AAAA MX CAA; do echo "-- $T"; dig +noall +answer @"$R" "$D" "$T"; done
  echo "-- TXT (SPF)"; dig +noall +answer @"$R" "$D" TXT | grep -i spf1 || echo "no SPF record"
  echo "-- DMARC"; dig +noall +answer @"$R" "_dmarc.$D" TXT || true
done
echo; echo "== DNSSEC"; dig +dnssec +noall +answer "$D" DNSKEY | head -3; dig +noall +answer "$D" DS @1.1.1.1
echo; echo "Review: nameservers match Cloudflare, TTLs are sane, SPF/DMARC/CAA exist, DNSSEC is signed, registrar lock is on, expiry is more than 90 days out."
