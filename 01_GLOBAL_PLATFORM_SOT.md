# 01 — Global Platform SOT

Brand-neutral technical engine extracted from production code. Phoenix-specific business copy is omitted.

## Stack

| Layer | Technology | Version / Notes |
|-------|------------|-----------------|
| Framework | Next.js App Router | 16.2.x |
| UI | React | 19.2.x (Server + Client Components) |
| Language | TypeScript | 5.9.x, path alias `@/*` → `src/*` |
| Styling | Tailwind CSS | v4 via `@tailwindcss/postcss`, CSS variables in `globals.css` |
| Validation | Zod | v4 |
| Hosting | Vercel | Blob, Analytics, Crons |
| Email | Brevo API (primary), nodemailer/Gmail SMTP (fallback) | Server-only |
| AI (runtime) | DeepSeek API | `DEEPSEEK_API_KEY`, `DEEPSEEK_MODEL` |
| PDF | @react-pdf/renderer | Portal finance preview |
| Markdown | react-markdown + remark-gfm | Article rendering |
| Images | sharp (Next), @vercel/blob | Admin uploads |
| Maps | Google Maps JS + Places | Client-side address selection |
| Weather | ECCC MSC GeoMet | No API key; Blob cache |
| CRM sync | WizField HTTP integration | Server-only, best-effort |
| Edge routing | `src/proxy.ts` | Next.js 16 proxy convention (no `middleware.ts`) |

**Not present:** NextAuth, Prisma, Supabase, OpenAI SDK, tRPC, Redux. Auth and CMS are custom.

**Deploy modes:**
- Vercel: default Next output
- Non-Vercel: `output: "standalone"` with `start:standalone` script

**Node requirement:** `>=20.9.0`

## Directory Architecture

### `src/app/` — Routing

| Pattern | Purpose | Indexing |
|---------|---------|----------|
| `/` | Market hub / city chooser | index |
| `/services`, `/services/[slug]` | Province-wide service hub | index |
| `/articles`, `/articles/[slug]` | General-scope articles | index |
| `/[city]` | City home | index when `launchStage === "full"` |
| `/[city]/services`, `/[city]/services/[slug]` | City service pages | index when full |
| `/[city]/gas-fireplace-repair`, `/wett`, `/about`, `/contact` | City revenue pages | index when full |
| `/[city]/articles`, `/[city]/articles/[slug]` | City-scoped articles | index when full |
| `/request-service` | Global Smart Form | **noindex** |
| `/thank-you` | Post-conversion confirmation | **noindex** (follow allowed) |
| `/admin/*` | Admin CMS | blocked in robots |
| `/portal/*` | Customer portal shell | noindex; portal host isolated |
| `/api/*` | REST endpoints | blocked in robots |

**Infrastructure routes:**
- `sitemap.ts` — dynamic sitemap (`revalidate: 3600`)
- `robots.ts`, `manifest.ts`
- `feed.xml/route.ts` — RSS
- `opengraph-image.tsx`, `twitter-image.tsx` — generated OG images

**Redirects:** Legacy root paths (e.g. `/contact`, `/wett`) 301 to default city. City-specific `/request-service` 301 to global form with `?city=` query. Duplicate city article URLs 301 to general `/articles/...`.

### `src/components/` — UI Domains

| Folder | Responsibility |
|--------|----------------|
| `admin/` | CMS shell, leads inbox, office dashboard, AI wizard, publish workspace |
| `portal/` | Customer portal UI (preview/deferred) |
| `forms/` | Lead capture (request-service form, address map field) |
| `articles/` | Public article rendering |
| `services/` | Service landing views |
| `homepage/` | Hub sections, city chooser |
| `weather/` | Conditions UI, fireplace conditions panel |
| `internal-links/` | SEO contextual link grids |
| `motion/` | Reveal animations |
| Root | Site header/footer, structured data, analytics, mobile action dock |

**Pattern:** Server pages fetch from `src/lib/*` and pass props. Client components (`"use client"`) for forms, maps, admin interactivity, analytics.

### `src/lib/` — Domain Logic

| Module | Purpose |
|--------|---------|
| `cms/` | JSON CMS + Blob persistence, types, defaults, helpers, secure-json, seed-articles |
| `auth/` | Admin/office sessions, permissions, token signing |
| `ai/` | Article generation (DeepSeek client, guided wizard, model options) |
| `wizfield/` | CRM intake sync, request-service mapping |
| `portal/` | Portal adapter boundary (deferred), host detection, finance PDF |
| `weather/` | ECCC fetch, Blob cache, content tags, article strip |
| `email/` | Lead notification delivery |
| `office/` | Office daily checklist state, office users |
| `leads/` | Disposition logic, SLA helpers, inbox summary |
| `article-workflow/` | Editorial categories, overlap check |
| `analytics/` | GA4 event helpers |
| `maps/` | Google Maps host allowlist, Places loader |
| Domain data | `cities.ts`, `site-data.ts`, `service-taxonomy.ts`, `internal-links.ts`, `seo.ts`, `contact.ts`, `request-service.ts`, `recaptcha.ts`, `evidence.ts`, `reviews.ts`, `datetime.ts` |

**Convention:** Server-only modules import `"server-only"`. Business logic lives in `lib/`; route handlers and server actions stay thin.

## API and Server Action Pattern

### REST API Routes (`src/app/api/`)

| Route | Method | Auth | Delegates to |
|-------|--------|------|--------------|
| `/api/request-service` | POST | reCAPTCHA | `routeServiceRequestSubmission()` |
| `/api/contact` | POST | reCAPTCHA | `routeLeadSubmission()` (legacy, no frontend caller) |
| `/api/health` | GET | none | Storage/auth/integration status |
| `/api/weather?city=` | GET | none | Weather store |
| `/api/portal/login` | POST | none | Portal adapter (returns deferred) |
| `/api/cron/publish-scheduled` | GET | Bearer `CRON_SECRET` | `publishDueScheduledArticles()` |
| `/api/cron/refresh-weather` | GET | Bearer `CRON_SECRET` | Weather refresh |
| `/api/cron/generate-article` | GET | — | **HTTP 410 disabled** |
| `/admin/login/submit` | POST | form login | Auth options → cookie |
| `/portal/finance/pdf` | GET | none | Preview PDF |
| `/feed.xml` | GET | none | RSS generation |

**Handler pattern:**

```typescript
export async function POST(request: Request) {
  const payload = await request.json();
  const result = await routeServiceRequestSubmission(payload, { remoteIp });
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
```

### Server Actions

- `src/app/admin/actions.ts` — articles, settings, evidence, AI, image upload, logout
- `src/app/admin/lead-actions.ts` — lead disposition
- `src/app/admin/office/actions.ts` — office checklist

All use `"use server"` + `requireAdmin()` / `requireArticlesAccess()` / etc. from `lib/auth/permissions.ts`.

## Storage Boundaries

| Data | Location | Encrypted |
|------|----------|-----------|
| Articles | Blob `cms/articles.json` or local `data/cms/` | No |
| Article snapshots | Blob `cms/articles.snapshot.{timestamp}.json` | No |
| Site settings | Blob `cms/settings.json` | **Yes** |
| Leads | Blob `cms/leads.json` | **Yes** |
| Evidence | Blob `cms/evidence.json` | **Yes** |
| Office daily state | Blob `cms/office-daily-state.json` | **Yes** |
| Weather cache | Blob `cms/weather.json` | No |
| Article images | Blob `articles/images/{uuid}.ext` | No (public upload) |
| Evidence images | Blob `evidence/images/{uuid}.ext` | No (public upload) |
| Admin session | HMAC-signed httpOnly cookie | N/A (not Blob) |

**Storage modes (`getCmsStorageStatus()`):**

| Mode | Healthy | Condition |
|------|---------|-----------|
| `blob` | yes | `BLOB_READ_WRITE_TOKEN` set |
| `local` | yes | Dev filesystem |
| `local-fallback` | **no** | Vercel without blob — ephemeral `/tmp` |
| `misconfigured` | **no** | Vercel, no blob, `ALLOW_LOCAL_CMS_STORAGE` not `1` |

## Environment Architecture

See [06_GLOBAL_CONFIG_MATRIX.md](./06_GLOBAL_CONFIG_MATRIX.md) for full classified list.

**Categories:**
- **Public (`NEXT_PUBLIC_*`):** Site URL, reCAPTCHA site key, GA measurement ID, GA gateway path, Google Maps key, GSC verification
- **Server-only:** Auth credentials, session secret, Blob token, CRM secret, Brevo key, DeepSeek key, cron secret, portal URL
- **Feature flags:** `WEATHER_RULES_ENABLED`, `WEATHER_ARTICLE_STRIP_ENABLED`, `ALLOW_LOCAL_CMS_STORAGE`
- **Business address (optional env):** `BUSINESS_*`, `GOOGLE_RATING`, etc. for LocalBusiness schema

## System Dependency Chain

```
UI (pages + components)
  → Client logic (forms, GA tracker, maps, Vercel Analytics)
    → API routes / Server actions
      → Domain services (lib/contact, lib/cms, lib/wizfield, lib/email, lib/ai, lib/weather)
        → Storage (Vercel Blob / local JSON)
          → External APIs (Brevo, DeepSeek, WizField, ECCC, reCAPTCHA, Google Maps, GA)
  → Edge proxy (src/proxy.ts)
    → Auth cookie validation + route ACL
    → Portal host isolation
```

### Lead Intake Sequence (Authoritative Order)

1. **UI:** Request service form → `POST /api/request-service`
2. **API:** Zod validate → `routeServiceRequestSubmission()`
3. **Anti-spam:** Honeypot + reCAPTCHA v3 (required in production when keys configured)
4. **Storage:** `saveLead()` to Blob/local **always first** (disposition: pending)
5. **CRM:** WizField sync best-effort (4s timeout); failure does not fail customer response
6. **Storage:** Update lead with WizField sync metadata
7. **Email:** Brevo or Gmail SMTP notification
8. **Storage:** Update lead with email delivery status
9. **UI:** Redirect `/thank-you`; GA `lead_submitted` / `thank_you_view`

## Portal Host Routing

On portal subdomain (configured via `PORTAL_URL` / `isPortalHost()`):

- `/` → `/portal`, `/login` → `/portal/login`
- Custom `robots.txt` (`Disallow: /`)
- Only `/portal/*` and `/api/portal/*` allowed; everything else **404**
- All responses: `X-Robots-Tag: noindex, nofollow, noarchive`

Portal CRM adapter is **DEFERRED** — returns `connected: false`. Intake sync is separate via WizField client.

## Doc/Code Conflicts (Code Wins)

| Topic | Docs/UI may say | Code actually does |
|-------|-----------------|-------------------|
| AI provider | CMS defaults: `aiProvider: "openai"`, GPT model picker | Runtime uses **DeepSeek** via `DEEPSEEK_API_KEY` |
| Middleware | Historical references to middleware | **`src/proxy.ts`** is edge entry (Next.js 16) |
| Auto article cron | Mentioned in content-engine | Route returns **HTTP 410** |
| Contact form API | Fully implemented | **No frontend caller** — public contact pages route to request-service |
| Article scope | General + city scopes exist | `saveArticleAction` hardcodes `scope: "city"` for standard admin save |

## Reusable Component Structure

**Admin shell:** `AdminShell` wraps all admin pages — role badge, nav from `getNavLinksForRole()`, storage health banner, sign-out.

**Lead form:** 5-step wizard (City → Service → Problem → Timing → Contact) with address map, UTM capture, reCAPTCHA.

**Service landing:** Shared view component fed by `serviceLandingPages` content objects with city/province metadata, FAQs, contextual links.

**Article rendering:** Markdown body, cover image, related articles/services, Article schema, weather tags optional.

**Structured data:** Central `<StructuredData>` component injects JSON-LD from `lib/seo.ts` builders.
