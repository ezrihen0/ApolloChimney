# Apollo Chimney & Fireplace — Current Architecture

**Document status:** Current-state technical source of truth  
**Updated:** 2026-08-25  
**Codebase:** this repository under `src/`  
**Does not describe:** the prior Alpha inspected 2026-08-21, Phoenix market IA, or production DNS.

This document describes the system **as implemented in this checkout**.

Related files:

- [`docs/APOLLO_IMPLEMENTATION_STATUS.md`](docs/APOLLO_IMPLEMENTATION_STATUS.md) — subsystem classification
- [`10_APOLLO_ACCEPTANCE_CHECKLIST.md`](10_APOLLO_ACCEPTANCE_CHECKLIST.md) — launch validation
- [`APOLLO-OWNER-VERIFICATION.md`](APOLLO-OWNER-VERIFICATION.md) — public claims source of truth

---

## 1. Project overview

| Layer | Implementation |
| --- | --- |
| Framework | Next.js **16.2.3** App Router |
| UI | React **19.2.4** / react-dom **19.2.4** |
| Language | TypeScript **5.9.3**, `strict: true`, `@/*` → `./src/*` |
| Runtime | Node `>=20.9.0` |
| Package manager | npm |
| Hosting | Vercel-oriented (`vercel.json` crons, Blob, Analytics) |
| Module type | `"type": "module"` |
| License | `UNLICENSED` |
| Edge | `src/proxy.ts` (Next 16 proxy / middleware replacement) |

**Public IA is Apollo, not Phoenix city-first.** There is no `/{city}/services/{slug}` catalog and no homepage city chooser. Ottawa has five high-intent revenue URLs. Other hubs are service-area pages that pass `?city=` into `/request-service`.

---

## 2. Public information architecture

| Route | Role | Index |
|---|---|---|
| `/` | Regional conversion homepage | index |
| `/services`, `/services/[slug]` | 7 service families | index |
| `/ottawa/{5 revenue slugs}` | High-intent Ottawa money pages | index |
| `/ottawa` `/kanata` `/barrhaven` `/orleans` `/stittsville` `/manotick` | Service-area hubs, not offices | index |
| `/service-areas` `/about` `/contact` | Regional | index |
| `/request-service` | Global 5-step lead funnel | **noindex** |
| `/thank-you` | Confirmation | **noindex, follow** |
| `/articles`, `/articles/[slug]` | CMS engine; empty at launch | index when published |
| `/admin/*` | Operating system | blocked / noindex |

Ottawa revenue slugs: `gas-fireplace-repair`, `chimney-repair`, `chimney-cleaning`, `wett-inspection`, `chimney-leak-repair`.

Wood-burning and electric stay on `/services/{slug}` only. Electric is owner-verified and is **not** an Ottawa revenue page or nav highlight.

Legacy one-hop 301s live in `next.config.ts` (including `/electric-fireplace-repairs` → `/services/electric-fireplace-repair`).

---

## 3. Identity and market data

Canonical origin: `https://fireplacerepairottawa.ca` via `NEXT_PUBLIC_SITE_URL`.

| Field | Source |
|---|---|
| Name | Apollo Chimney & Fireplace |
| Phone | 613.519.1344 / `tel:+16135191344` |
| Email | contact@fireplacerepairottawa.ca |
| Address | 1338 Wellington St. W Unit 10, Ottawa, ON K1Y 3B7 |
| Hours | Monday–Sunday, 7:00 AM–8:00 PM |
| Timezone | `America/Toronto`, label Ottawa |
| Trust | Licensed & Insured, WETT Levels 1–3, workmanship warranty, urgent service available |
| Never published | Free estimate, 24/7 emergency, fake reviews, years-of-experience, Quebec/Gatineau, fake offices |

Hubs (`src/lib/cities.ts`): all six `launchStage: "full"`, `noPhysicalOffice: true`, ECCC weather id `on-118`.

Services (`src/lib/services.ts`): Apollo’s 7 slugs. Phoenix’s 6 canonical slugs are not imported.

---

## 4. GLOBAL engine

Ported from the sibling Phoenix engine and rebound to Apollo. Alberta articles, Phoenix Blob data, and Phoenix secrets are not in this store.

| Subsystem | Bind |
|---|---|
| Session cookie | `apollo_admin_session` |
| Login throttle | `__apolloAdminLoginRateLimit`, 5 / 15 min / 700 ms, scrypt |
| Login route | POST `/admin/login/submit` |
| Blob keys | `apollo-cms/*` (empty new store) |
| Encryption | AES-256-GCM for settings, leads, evidence, office daily state |
| Lead sources | `"website"` (request-service), `"contact-form"` (contact) |
| Pipeline | validate → honeypot → reCAPTCHA → **saveLead** → WizField best-effort → email → `{ ok: true }` |
| reCAPTCHA | action `contact_form_submit`, min score `RECAPTCHA_MIN_SCORE` default 0.5 |
| WizField | `{baseUrl}/api/integrations/apollo/request-service`, 4s timeout |
| Headers | `X-Frame-Options: DENY` |
| Health | `service: "apollo_chimney_fireplace"` |
| Cron | publish-scheduled + refresh-weather; `/api/cron/generate-article` is **HTTP 410** |
| Portal | host isolation in `proxy.ts` if `PORTAL_URL` is set; **no customer portal UI** |

Admin ACL: admin denied `/admin/office`; office denied settings, evidence, migrate, and the admin overview.

No in-source production password fallbacks. Local `.env.local` is gitignored.

---

## 5. Brand and chrome

Palette: gold `#D4AF37`, amber `#C5832B`, ink `#1A1A1A` / `#222222`, cream `#FDFBF7` / `#F7F5F0`, red `#7A1E1E`, muted `#6B6B6B`.

Fonts: Cormorant Garamond (display) + Source Sans 3 via `next/font`.

Public chrome (`SiteHeader`, `SiteFooter`, mobile dock) is omitted on `/admin/*`. Sticky header is transparent over the homepage hero and solid after scroll. Mobile drawer + Call / Request Service dock at ≤860px.

---

## 6. Media

Registry: `src/lib/images.ts`. Roles: ATTRACT | EXPLAIN | PROVE | CONVERT.

- ATTRACT/EXPLAIN: generated presentation and diagrams under `public/images/ai/`. Captioned as presentation, never field evidence.
- PROVE: registered field paths under `public/images/real/`. Real JPEGs were **not found** at bootstrap. Proof UI degrades to a fallback when files are missing.
- Crown before/after slider is owned by `/ottawa/chimney-leak-repair`, with a compact homepage teaser linking there. It is not the main proof on `/ottawa/chimney-repair`.

Scripts: `scripts/optimize-images.mjs`, `scripts/generate-slider-crops.mjs`.

---

## 7. SEO

- `createPageMetadata` + canonicals on the Apollo domain
- Sitemap: indexable public routes only
- robots: disallow admin/api/portal/request-service/thank-you
- JSON-LD: WebSite, Organization, LocalBusiness (verified NAP, no review aggregates unless env-verified, no emergency flags, no fake offices), Service, BreadcrumbList, FAQPage, Article
- OG/Twitter 1200×630 generated in `opengraph-image.tsx` / `twitter-image.tsx`
- GSC verification via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- RSS at `/feed.xml`

---

## 8. Out of scope / blocked by credential

Not in this launch: production DNS changes, irreversible migration, customer portal UI, Phoenix articles/secrets/Blob, unverified Ontario regulatory copy, thin `/{city}/{service}` doorway pages except Ottawa’s five revenue URLs.

Integrations that are wired but inactive until the owner supplies secrets: Blob, admin/office auth in production, Brevo/SMTP, reCAPTCHA, GA4, GSC, Maps, WizField, DeepSeek, `CRON_SECRET`, real field JPEGs.
