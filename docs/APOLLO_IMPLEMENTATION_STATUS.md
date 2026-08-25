# Apollo Implementation Status

**Updated:** 2026-08-25  
**Repo state:** production-shaped Next.js 16 app in this checkout. Prior Alpha described in older architecture notes is **not** the running code.

Classification vs GLOBAL SOT + Apollo Ontario adapter.

| Classification | Meaning |
|---|---|
| READY | Implemented and aligned |
| CONFLICT | Intentional Apollo divergence from Phoenix city-first IA |
| BLOCKED BY EXTERNAL CREDENTIAL | Interface built; live integration needs owner secrets |

## Subsystems

| Subsystem | Status | Notes |
|---|---|---|
| Next.js App Router / TS strict / Zod | READY | Next 16.2.3, React 19, Zod 4, Tailwind v4 |
| `src/proxy.ts` HMAC ACL | READY | Cookie `apollo_admin_session`; portal host isolation if `PORTAL_URL` set |
| Auth admin + office | READY | POST `/admin/login/submit`, throttle, scrypt; no hardcoded prod fallbacks |
| Encrypted CMS / Blob `apollo-cms/` | READY | New empty store; local `data/cms/` in dev |
| Public IA (hubs + Ottawa revenue) | CONFLICT | Apollo IA, not Phoenix `/{city}/services/{slug}` |
| Brand / visual system | READY | Gold/ink/cream tokens, sticky header, footer, mobile dock; admin excluded |
| Homepage / services / hubs | READY | Funnel + 7 families + 5 Ottawa revenue + 6 hubs |
| Lead pipeline save-first | READY | GLOBAL order + Ontario enums; sources `website` / `contact-form` |
| reCAPTCHA / honeypot | READY | Action `contact_form_submit`; skipped locally if keys unset |
| Admin OS / leads inbox | READY | ACL matrix, 20/page inbox, disposition, logout |
| Articles CMS | READY | Empty Ontario library; auto-gen cron HTTP 410 |
| SEO sitemap/robots/schema/OG | READY | Apollo domain; one-hop legacy 301s including electric |
| Images ATTRACT/EXPLAIN/PROVE | READY | AI presentation generated; field JPEGs not on disk — PROVE degrades |
| Legacy 301s | READY | `next.config.ts` |
| ECCC weather | READY | Ottawa metro `on-118` |
| Brevo / SMTP | BLOCKED BY EXTERNAL CREDENTIAL | Lead still saves |
| Vercel Blob | BLOCKED BY EXTERNAL CREDENTIAL | Local `data/cms/` in dev; unhealthy on Vercel without token |
| GA4 / GSC | BLOCKED BY EXTERNAL CREDENTIAL | Env-gated |
| Maps | BLOCKED BY EXTERNAL CREDENTIAL | Text address fallback |
| WizField | BLOCKED BY EXTERNAL CREDENTIAL | `/api/integrations/apollo/request-service` |
| DeepSeek | BLOCKED BY EXTERNAL CREDENTIAL | Wizard disabled without key |
| Customer portal UI | CONFLICT | Out of scope; host isolation retained |
| Phoenix/Alberta content | READY | Absent from production strings except a CMS “never mention” instruction and the national `AB` province enum |

## External blockers (do not stop implementation)

- `BLOB_READ_WRITE_TOKEN`
- `ADMIN_SESSION_SECRET` + admin/office credentials
- `BREVO_API_KEY` or CMS Gmail app password
- reCAPTCHA site/secret pair
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- `WIZFIELD_API_BASE_URL` + `WIZFIELD_INTEGRATION_SECRET`
- `DEEPSEEK_API_KEY`
- `CRON_SECRET`
- Real Apollo field JPEGs (not located at bootstrap)

## QA this pass

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run build` — pass (Next 16.2.3)
- Contamination greps — no unintended Phoenix/Alberta/timezone/cookie matches in production code
