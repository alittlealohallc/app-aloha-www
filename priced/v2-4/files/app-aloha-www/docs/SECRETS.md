# Secrets

Names only. Values live in `.env.local` (git-ignored) or your shell, never in git.

| Name | Purpose | Where |
|---|---|---|
| CF_ACCOUNT_ID | Cloudflare account for `wrangler pages deploy` | `.env.local` |
| CF_API_TOKEN | Cloudflare API token, scoped to Pages edit for this project | `.env.local` |
| CF_PROJECT_NAME | Pages project, `app-aloha-www` | `.env.local` |

The Formspree form id in `index.html` is public by design. No other credentials are used.
