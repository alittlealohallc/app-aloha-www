# Secrets

Names only. Values live in GitHub Actions secrets, `.env.local` (git-ignored), or your shell. Never commit values.

| Name | Used by | Notes |
|---|---|---|
| `CF_ACCOUNT_ID` | `scripts/deploy.sh` | Cloudflare account ID (not secret, but kept out of git). |
| `CF_API_TOKEN` | `scripts/deploy.sh` | Create at Cloudflare, My Profile, API Tokens. Scope: Account, Cloudflare Pages, Edit. Nothing broader. |

The contact form needs no secret. The Formspree endpoint is a public form ID by design.
CI (`validate.yml`) only validates and never deploys, so it needs no Cloudflare secret.
