# 06 — Global Config Matrix

Every important system value classified for Apollo migration. Phoenix example values are reference only — **never copy secrets or production credentials**.

## Classification Legend

| Class | Meaning | Apollo action |
|-------|---------|---------------|
| **GLOBAL** | Reusable engine | Keep |
| **BRAND** | Business identity | Replace |
| **MARKET** | Geography/regulatory market | Replace for Ontario |
| **BUSINESS** | Service catalog / operational content | Validate for Apollo |
| **SECURITY** | Auth, cookies, API keys | Reconfigure per deploy |
| **VERIFY** | Confirm against Apollo before copying | Review |
| **DO NOT COPY** | Must not migrate | Omit entirely |

---

## Framework and Platform

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Next.js App Router | GLOBAL | 16.2.x | Keep |
| React | GLOBAL | 19.2.x | Keep |
| TypeScript | GLOBAL | 5.9.x | Keep |
| Tailwind CSS | GLOBAL | v4 | Keep |
| Zod validation | GLOBAL | v4 | Keep |
| Node engine | GLOBAL | >=20.9.0 | Keep |
| Path alias `@/*` | GLOBAL | `src/*` | Keep |
| `server-only` pattern | GLOBAL | Used in lib | Keep |
| Standalone output (non-Vercel) | GLOBAL | `output: "standalone"` | Keep |
| Edge proxy pattern | GLOBAL | `src/proxy.ts` | Keep |
| No NextAuth | GLOBAL | Custom auth | Keep |
| No external DB | GLOBAL | Blob JSON CMS | Keep unless approved otherwise |

---

## Environment Variables — Public

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| `NEXT_PUBLIC_SITE_URL` | BRAND/MARKET | Primary domain | Replace with Apollo domain |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | SECURITY | reCAPTCHA v3 site key | New key for Apollo domain |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | SECURITY | GSC HTML tag | New GSC property |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | SECURITY | GA4 property ID | New GA4 property |
| `NEXT_PUBLIC_GA_GATEWAY_PATH` | VERIFY | Cloudflare gateway path | Configure if using gateway |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | SECURITY | Maps JS key | New key with Apollo referrers |
| `NEXT_PUBLIC_GOOGLE_MAPS_ALLOWED_HOSTS` | SECURITY | Staging hostnames | Apollo staging hosts |

---

## Environment Variables — Server

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| `PORTAL_URL` | BRAND | Portal subdomain origin | Replace |
| `DEPLOYMENT_VERSION` | GLOBAL | Local/dev label | Keep pattern |
| `RECAPTCHA_SECRET_KEY` | SECURITY | reCAPTCHA secret | New key pair |
| `RECAPTCHA_MIN_SCORE` | GLOBAL | 0.5 default | Keep unless tuned |
| `ADMIN_USERNAME` | SECURITY | Admin login | New credential |
| `ADMIN_PASSWORD_HASH` | SECURITY | scrypt hash | Generate new |
| `ADMIN_PASSWORD` | SECURITY | Plain fallback | Avoid in prod |
| `OFFICE_USERNAME` | SECURITY | Office login | New credential |
| `OFFICE_PASSWORD_HASH` | SECURITY | scrypt hash | Generate new |
| `OFFICE_PASSWORD` | SECURITY | Plain fallback | Avoid in prod |
| `ADMIN_SESSION_SECRET` | SECURITY | HMAC signing key | New secret |
| `NEXTAUTH_SECRET` | SECURITY | Fallback secret | New if used |
| `BLOB_READ_WRITE_TOKEN` | SECURITY | Vercel Blob token | New Apollo store |
| `BLOB_STORE_ACCESS` | GLOBAL | private (default) | Keep |
| `ALLOW_LOCAL_CMS_STORAGE` | GLOBAL | Vercel escape hatch | Keep for emergencies |
| `DEEPSEEK_API_KEY` | SECURITY | AI runtime key | New or shared key |
| `DEEPSEEK_MODEL` | GLOBAL | deepseek-chat | Keep unless changed |
| `OPENAI_MODEL` | VERIFY | CMS default only | Stale — runtime uses DeepSeek |
| `CRON_SECRET` | SECURITY | Cron bearer token | New secret |
| `BREVO_API_KEY` | SECURITY | Email API | Apollo sender domain |
| `WIZFIELD_API_BASE_URL` | VERIFY | CRM base URL | Confirm Apollo endpoint |
| `WIZFIELD_INTEGRATION_SECRET` | SECURITY | CRM auth | New secret |
| `WEATHER_RULES_ENABLED` | GLOBAL | Feature flag | Keep; validate thresholds |
| `WEATHER_ARTICLE_STRIP_ENABLED` | GLOBAL | Feature flag | Keep |
| `GOOGLE_RATING` | BRAND/VERIFY | Owner-verified rating | Apollo verified value |
| `GOOGLE_REVIEW_COUNT` | BRAND/VERIFY | Owner-verified count | Apollo verified value |
| `BUSINESS_STREET_ADDRESS` | BRAND/MARKET | Physical address | Apollo address |
| `BUSINESS_ADDRESS_LOCALITY` | BRAND/MARKET | City | Apollo city |
| `BUSINESS_ADDRESS_REGION` | MARKET | AB | ON |
| `BUSINESS_ADDRESS_POSTAL_CODE` | BRAND/MARKET | Postal code | Apollo postal code |
| `BUSINESS_ADDRESS_COUNTRY` | GLOBAL | CA | Keep |
| `BUSINESS_GEO_LATITUDE` | BRAND/MARKET | Geo coordinates | Apollo coordinates |
| `BUSINESS_GEO_LONGITUDE` | BRAND/MARKET | Geo coordinates | Apollo coordinates |
| `GOOGLE_BUSINESS_PROFILE_URL` | BRAND | GBP URL | Apollo GBP |
| `BUSINESS_SAME_AS_URLS` | BRAND | Social/profile URLs | Apollo profiles |

---

## Platform Runtime (Vercel)

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| `VERCEL` | GLOBAL | Platform detection | Keep |
| `VERCEL_ENV` | GLOBAL | production/preview | Keep |
| `VERCEL_DEPLOYMENT_ID` | GLOBAL | Deploy ID | Automatic |
| `NODE_ENV` | GLOBAL | development/production | Keep |
| `TMPDIR` | GLOBAL | Ephemeral storage path | Keep |

---

## CMS Storage Keys

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| `cms/articles.json` | GLOBAL | Plain JSON | New empty store |
| `cms/articles.snapshot.*.json` | GLOBAL | Snapshots | Keep pattern |
| `cms/settings.json` | GLOBAL | Encrypted | New Apollo settings |
| `cms/leads.json` | GLOBAL | Encrypted | New empty inbox |
| `cms/evidence.json` | GLOBAL | Encrypted | New empty |
| `cms/office-daily-state.json` | GLOBAL | Encrypted | New empty |
| `cms/weather.json` | GLOBAL | Plain cache | New cache |
| `articles/images/*` | GLOBAL | Public uploads | New images |
| `evidence/images/*` | GLOBAL | Public uploads | New images |
| Local dev path `data/cms/` | GLOBAL | Filesystem | Keep |
| Vercel fallback `/tmp/{project}/cms/` | GLOBAL | Ephemeral | Keep pattern |

---

## Authentication and Session

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Cookie name | BRAND/SECURITY | `phoenix_admin_session` | Rename (e.g. `apollo_admin_session`) |
| HMAC-SHA256 token format | GLOBAL | Signed payload | Keep |
| Session max age | GLOBAL | 14 days | Keep |
| Remember me max age | GLOBAL | 90 days | Keep |
| scrypt password hash | GLOBAL | `scrypt:salt:hash` | Keep |
| Login max attempts | GLOBAL | 5 | Keep |
| Login window | GLOBAL | 15 min | Keep |
| Login lockout | GLOBAL | 15 min | Keep |
| Login delay | GLOBAL | 700 ms | Keep |
| Rate limit store key | BRAND/SECURITY | `__phoenixAdminLoginRateLimit` | Rename prefix |
| Role: admin | GLOBAL | Full CMS minus office | Keep |
| Role: office | GLOBAL | Limited CMS | Keep |

---

## Brand Identity

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Business name | BRAND | Phoenix Chimney & Fireplace Services | Replace |
| Legal name | BRAND | Same | Replace |
| Primary domain | BRAND | phoenixfireplace.ca | Replace |
| Portal host | BRAND | portal.phoenixfireplace.ca | Replace |
| Phone display | BRAND | (825) 823-9556 | Replace |
| Phone href | BRAND | +18258239556 | Replace |
| Email | BRAND | Service@... | Replace |
| Hours label | BUSINESS | Sunday-Friday | Validate Apollo |
| Hours detail | BUSINESS/MARKET | 9AM-6PM + timezone label | Replace |
| Map embed URL | MARKET | Calgary-centered | Ontario hub |
| Social preview image | BRAND | Brand hero photo | Apollo assets |
| Default author name | BRAND | Editorial team name | Replace |
| Health service id | BRAND | papoon_fireplacerepair | Replace |
| Email sender name | BRAND | Business name in Brevo | Replace |
| SMTP from label | BRAND | "website leads" label | Replace |

---

## Geography and Market

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Province | MARKET | Alberta (AB) | Ontario (ON) |
| City registry | MARKET | calgary, edmonton, red-deer | **APOLLO GAP** — design Ontario hubs |
| Default city slug | MARKET | calgary | Apollo primary hub |
| Service radius | MARKET | 100 km | Validate Apollo coverage |
| Timezone IANA | MARKET | America/Edmonton | America/Toronto or appropriate Eastern |
| Timezone UI label | MARKET | "Calgary time" | Apollo city label |
| Locale | GLOBAL | en_CA | Keep |
| ECCC weather city IDs | MARKET | ab-52, ab-50, ab-29 | Ontario city IDs |
| Canadian province enum | GLOBAL | All provinces incl. ON | Keep (form already supports ON) |
| City serviceAreas[] | MARKET | Named Alberta communities | Ontario communities |
| City weatherContext | MARKET | Alberta climate copy | Ontario climate — new research |
| City regulationContext | MARKET | Alberta/WETT copy | **ONTARIO VERIFICATION REQUIRED** |
| City articleAudience | MARKET | Calgary homeowners, etc. | Ontario audiences |
| Legacy redirect default city | MARKET | Calgary | Apollo primary hub |
| Maps allowed hosts | BRAND/SECURITY | phoenixfireplace.ca | Apollo domains |

---

## Services and Business Content

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Service families | BUSINESS | gas-fireplace, chimney, wett | VERIFY Apollo catalog |
| Canonical service slugs (6) | BUSINESS | See service-taxonomy.ts | Validate |
| Service landing slugs (4) | BUSINESS | maintenance, sweep, masonry, install | Validate |
| Legacy slug aliases | GLOBAL | Alias map pattern | Keep pattern |
| Service catalog titles | BUSINESS | Form dropdown values | Validate Apollo |
| Service landing page content | BUSINESS | site-data.ts objects | Rewrite for Ontario |
| WETT service scope | MARKET | Alberta WETT context | **ONTARIO VERIFICATION REQUIRED** |
| FAQ content | BUSINESS/MARKET | Service landing FAQs | Rewrite |
| Internal link sets | BUSINESS/MARKET | Contextual links | Rebuild for Ontario graph |

---

## Leads and CRM

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Lead pipeline pattern | GLOBAL | save-before-email | Keep |
| Lead data shape | GLOBAL | Lead type in cms/types | Keep |
| Honeypot field name | GLOBAL | `honey` | Keep |
| reCAPTCHA action | GLOBAL | contact_form_submit | Register in console |
| WizField endpoint path | BRAND | `/api/integrations/phoenix/...` | **APOLLO GAP** — new path |
| WizField timeout | GLOBAL | 4 seconds | Keep |
| WizField idempotency | GLOBAL | lead UUID as requestId | Keep |
| Brevo vs Gmail fallback | GLOBAL | Brevo primary | Keep |
| Notification recipient chain | GLOBAL | notificationEmail → sendingEmail → email | Keep |
| Disposition states | GLOBAL | pending/added/not-added | Keep |
| SLA tier thresholds | GLOBAL | 30/60/120 min | Keep (UI unwired) |
| CTA location enum | GLOBAL | REQUEST_SERVICE_CTA_LOCATIONS | Keep pattern |

---

## Content and SEO

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Metadata helper | GLOBAL | createPageMetadata | Keep |
| Canonical builder | GLOBAL | absoluteUrl | Keep |
| Sitemap generation | GLOBAL | Dynamic from CMS + cities | Keep; new geography |
| Robots rules | GLOBAL | disallow admin/api/portal | Keep |
| JSON-LD builders | GLOBAL | seo.ts schema functions | Keep |
| OG image generation | GLOBAL | 1200×630 | Keep |
| RSS feed | GLOBAL | feed.xml route | Keep |
| Article quality gates | GLOBAL | article-quality.ts | Keep |
| Cross-city similarity check | GLOBAL | 85%/72% thresholds | Keep |
| Article scopes | GLOBAL | general + city | Keep |
| Article statuses | GLOBAL | draft/scheduled/published | Keep |
| Scheduled publish cron | GLOBAL | daily 15:05 UTC | Keep |
| Auto-generate cron | GLOBAL | HTTP 410 disabled | Keep disabled |
| AI runtime | GLOBAL | DeepSeek | Keep |
| CMS AI default (stale) | VERIFY | openai/gpt-4.1 in defaults | Update or ignore |
| Seed articles | DO NOT COPY | Alberta content | New Ontario content |
| Article source files | DO NOT COPY | docs/content/article-source/* | New Ontario program |
| Blog index title/description | BRAND/MARKET | Alberta-focused | Rewrite |
| AI system prompt | BRAND/MARKET | Alberta editorial prompt | Rewrite for Ontario |

---

## Analytics

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| GA4 event names | GLOBAL | cta_click, lead_submitted, etc. | Keep |
| Manual page views | GLOBAL | send_page_view: false | Keep |
| Vercel Analytics | GLOBAL | Admin excluded | Keep |
| Admin path exclusion | GLOBAL | /admin excluded | Keep |

---

## Deployment and Operations

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Vercel crons | GLOBAL | publish + weather | Keep |
| Health endpoint | GLOBAL | /api/health | Keep; rename service id |
| Security headers | GLOBAL | next.config.ts | Keep |
| Portal host isolation | GLOBAL | proxy.ts pattern | Keep; new host |
| Cron auth pattern | GLOBAL | Bearer CRON_SECRET | Keep |
| Deployment version exposure | GLOBAL | health + next config | Keep |

---

## Assets and Media

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Brand logo/images | BRAND | /images/brand/ | Replace |
| Field photos | BRAND | /images/photos/ | Replace |
| Article cover images | BRAND | Blob uploads + seeds | New Ontario images |
| Evidence photos | BRAND | Admin uploads | New |
| Favicon/manifest | BRAND | manifest.ts | Replace |

---

## Regulatory and Legal Content

| Setting | Class | Phoenix reference | Apollo action |
|---------|-------|-------------------|---------------|
| Building code claims | DO NOT COPY | Alberta-specific | **ONTARIO VERIFICATION REQUIRED** |
| Fire code claims | DO NOT COPY | Alberta-specific | **ONTARIO VERIFICATION REQUIRED** |
| Municipal requirements | DO NOT COPY | Alberta cities | **ONTARIO VERIFICATION REQUIRED** |
| Gas regulatory material | DO NOT COPY | Alberta context | **ONTARIO VERIFICATION REQUIRED** |
| Chimney requirements | DO NOT COPY | Alberta context | **ONTARIO VERIFICATION REQUIRED** |
| Permit/inspection claims | DO NOT COPY | Alberta context | **ONTARIO VERIFICATION REQUIRED** |
| WETT market claims | DO NOT COPY | Alberta WETT | **ONTARIO VERIFICATION REQUIRED** |
| Insurance wording | DO NOT COPY | Alberta context | **ONTARIO VERIFICATION REQUIRED** |

---

## Summary Counts

| Classification | Approximate count |
|----------------|-------------------|
| GLOBAL | 75+ |
| BRAND | 20+ |
| MARKET | 25+ |
| BUSINESS | 15+ |
| SECURITY | 25+ |
| VERIFY | 5+ |
| DO NOT COPY | 10+ |

**Total rows: 80+**
