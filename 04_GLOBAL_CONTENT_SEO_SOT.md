# 04 — Global Content and SEO SOT

Reusable SEO and content architecture. Alberta-specific research conclusions are **not** included.

---

## Metadata Generation

### Core helper (`createPageMetadata()` in `lib/seo.ts`)

| Output | Source |
|--------|--------|
| `title`, `description`, `keywords` | Page-specific args |
| `alternates.canonical` | `absoluteUrl(path)` → `new URL(path, siteConfig.url)` |
| `openGraph` | type, title, description, url, siteName, locale `en_CA`, images |
| `twitter` | `summary_large_image`, title, description, images |
| Article OG | `publishedTime`, `modifiedTime`, `authors` when `openGraphType === "article"` |

### Share images

- Custom: `imagePath` + `imageAlt` → absolute URL
- Default: `/opengraph-image` (1200×630 generated) and `/twitter-image`

### Root layout

- `metadataBase` from site settings URL
- RSS alternate: `/feed.xml`
- Google Search Console verification via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

---

## Canonical Architecture

- Every indexable page sets canonical via `createPageMetadata({ path })`
- `absoluteUrl()` is the single canonical builder
- Noindex pages still may set canonical but are excluded from sitemap
- Duplicate city article URLs 301 to general `/articles/...` equivalents

---

## Sitemap

**File:** `src/app/sitemap.ts` — `revalidate = 3600`

### Included routes

| Category | Paths | Priority notes |
|----------|-------|----------------|
| Root hub | `/`, `/services`, `/articles` | 0.68–0.78 |
| Province services | `/services/[slug]` for each landing | 0.55 |
| City static (full launch only) | city home, gas-repair, services, service landings, wett, about, contact, articles | City home: 1.0; gas-repair: 0.92; articles: 0.9 |
| Published articles | general + city-scoped | General: 0.78; city: 0.62 |

### Excluded routes

- `/request-service`, `/thank-you`
- `/admin/*`, `/portal/*`, `/api/*`
- Placeholder cities (`launchStage !== "full"`)

### Deduplication

Article URLs deduped by URL string before return.

---

## Robots

**File:** `src/app/robots.ts`

```
Allow: /
Disallow: /admin, /admin/, /api/, /portal, /portal/, /feed.xml?*
Sitemap: {siteUrl}/sitemap.xml
Host: {siteUrl}
```

### Noindex pages

| Page | Mechanism |
|------|-----------|
| `/request-service` | metadata `robots: { index: false, follow: false }` + `X-Robots-Tag` header |
| `/thank-you` | `index: false, follow: true` |
| Portal routes | portal layout robots + proxy `X-Robots-Tag` |
| Placeholder cities | `index: false` when `!cityHasFullContent()` |

---

## JSON-LD (Schema.org)

### Renderer

`<StructuredData>` component injects `<script type="application/ld+json">`.

### Builders (`lib/seo.ts`)

| Type | Usage |
|------|-------|
| `WebSite` | Root layout — every page |
| `Organization` | Root layout — every page |
| `LocalBusiness` | City pages, service landings — optional verified env fields |
| `Service` | Service landing pages |
| `Article` | Article pages — wordCount, dates, author, publisher logo |
| `BreadcrumbList` | City/service/article pages |
| `FAQPage` | Service landings with FAQ sections |

### LocalBusiness optional env fields

`GOOGLE_RATING`, `GOOGLE_REVIEW_COUNT`, `BUSINESS_STREET_ADDRESS`, `BUSINESS_ADDRESS_*`, `BUSINESS_GEO_*`, `GOOGLE_BUSINESS_PROFILE_URL`, `BUSINESS_SAME_AS_URLS`

**Classification:** GLOBAL SYSTEM (schema builders); MARKET/BRAND (address, rating values)

---

## Service Landing Architecture

### Taxonomy (`lib/service-taxonomy.ts`)

| Concept | Values |
|---------|--------|
| Service families | `gas-fireplace`, `chimney`, `wett` |
| Canonical slugs (6) | gas-fireplace-repair, gas-fireplace-maintenance, gas-fireplace-installation, chimney-sweeping-inspection, chimney-repair-masonry, wett-inspections |
| Landing page slugs (4) | gas-fireplace-maintenance, chimney-sweeping-inspection, chimney-repair-masonry, gas-fireplace-installation |
| Legacy aliases | Mapped to canonical (e.g. `chimney-sweep-repair` → `chimney-sweeping-inspection`) |

### URL patterns

| Scope | Pattern |
|-------|---------|
| Province | `/services/[slug]` |
| City | `/[city]/services/[slug]` |
| Primary revenue | `/[city]/gas-fireplace-repair`, `/[city]/wett` |

### Content objects

Large structured objects in `lib/site-data.ts` (`serviceLandingPages[]`):

- Title, description, hero, FAQs, contextual links, related services
- City/province metadata variants
- Evidence integration optional

**Classification:** GLOBAL SYSTEM (page structure); MARKET/BUSINESS (all copy and service definitions)

---

## City / Location Architecture

### City registry (`lib/cities.ts`)

Each city definition includes:

| Field | Purpose |
|-------|---------|
| slug, name, province | Identity |
| latitude, longitude | Service area + maps |
| ecccCitypageId | Weather provider ID |
| launchStage | `full` or `placeholder` |
| serviceAreas[] | Named communities list |
| serviceRadius | Display string |
| contactFormEnabled, articlesEnabled | Feature flags |
| weatherContext, regulationContext, articleAudience | Content context strings |

### Routing

- `src/app/[city]/` — dynamic city segment
- Root `/` — city chooser hub
- Default city slug used for legacy redirects

### Service radius

Configurable constant (e.g. 100 km) — used for service area evaluation, not automatic page generation for every town in radius.

**Classification:** MARKET-SPECIFIC — entire city registry must be replaced for Ontario.

---

## Internal Linking

### Contextual links (`lib/internal-links.ts`)

- Curated link sets: WETT, gas repair, city hub
- `resolveContextualLinkHref()` scopes paths to city except `/articles/*` (province-wide)

### Service landings

`contextualLinks` + `relatedServices` in content objects.

### Articles

- `buildRelatedArticles()` in `lib/cms/helpers.ts`
- `ArticleRelatedServices` component
- Related slugs stored on article record

### Request Service CTAs

`getRequestServiceHref()` — allowlisted query params: `city`, `service`, `problem`, `urgency`, `cta`, `from`

Blocks `/admin`, `/api`, `/portal` in `from` param.

---

## Article CMS

### Article type

```typescript
type Article = {
  id, scope: "general" | "city", city?, slug, title, excerpt, body,
  seoTitle, seoDescription, keywords[], relatedSlugs[], relatedServiceSlugs?,
  weatherTags?, status: "draft" | "scheduled" | "published",
  scheduledAt?, authorName, authorType, coverImage?, coverImageAlt?,
  createdAt, updatedAt, publishedAt, aiGenerated
};
```

### Storage

- Blob key: `cms/articles.json` (plain JSON)
- Snapshots: `cms/articles.snapshot.{timestamp}.json`
- Seed articles in `lib/cms/seed-articles/`

### Admin operations

- CRUD via server actions
- AI generate (DeepSeek)
- Guided wizard (multi-step)
- Migration tool (admin only)
- Overlap checker (`lib/article-workflow/overlap-check.ts`)

---

## Article Lifecycle

```
Draft → (optional schedule) → Scheduled → Published
                              ↓ cron
                         Auto-publish when scheduledAt <= now
```

### Scheduling

- `parseScheduleDateTime()` — input in site timezone, stored as UTC ISO
- Cron: `/api/cron/publish-scheduled` (daily, Bearer auth)
- `revalidatePath` for sitemap, feed, affected routes

### Auto-generation cron

`/api/cron/generate-article` — **HTTP 410 disabled**. Drafts created in admin for human review only.

### Publishing gate

`assertPublishableArticle()` must pass before publish/schedule.

---

## Article Quality Gates

**File:** `lib/cms/article-quality.ts`

| Code | Severity | Rule |
|------|----------|------|
| `missing_excerpt` | error | Excerpt required |
| `thin_body` | error | Body < 120 chars |
| `missing_cover_alt` | error | Alt required when cover set |
| `title_as_alt` | error | Alt must not duplicate title |
| `thin_direct_answer` | warning | Opening < 20 words before first heading |
| `generic_heading` | warning | Blocks "Introduction", "Conclusion", etc. |
| `cross_city_duplicate` | error | ≥85% body similarity across cities (same topic) |
| `cross_city_borderline` | warning | ≥72% similarity |

### Admin Zod validation

title ≥8, excerpt ≥24, body ≥120, seo fields required on save.

### Cross-city originality

Fingerprints normalize body text with city names replaced by `{city}` token. Prevents city-cloned articles.

---

## Article Schema (JSON-LD)

- `wordCount` from body
- `datePublished`, `dateModified`
- Author: Person or Organization
- Publisher with logo
- Cover image when set (1200×630 recommended)

---

## Image Requirements

| Context | Rule |
|---------|------|
| Cover images | Alt required if cover set; used in Article schema |
| CMS uploads | Max 8 MB, `image/*` only; public Blob at `articles/images/{uuid}.{ext}` |
| Evidence uploads | Same limits; `evidence/images/{uuid}.{ext}`; admin-only |
| Editorial (future) | Two-slot: real field photo first, AI educational second |

Live CMS uses single `coverImage` field. Two-slot body rendering deferred until approved source handoff.

---

## RSS Feed

**File:** `src/app/feed.xml/route.ts`

- RSS 2.0 + media namespace
- Published articles only
- Linked in root layout metadata as alternate

---

## Search Console Integration

| Mechanism | Env var |
|-----------|---------|
| HTML tag verification | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |

Set in root layout metadata `verification.google`.

---

## Analytics

| Component | Behavior |
|-----------|----------|
| Google Analytics 4 | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| Cloudflare GA gateway | `NEXT_PUBLIC_GA_GATEWAY_PATH` — first-party gtag path |
| Page views | Manual via `GoogleAnalyticsTracker` (`send_page_view: false`) |
| Vercel Analytics | Excludes `/admin` paths |
| Conversion events | See [03_GLOBAL_LEADS_AND_CONVERSION_SOT.md](./03_GLOBAL_LEADS_AND_CONVERSION_SOT.md) |

### GA events (`lib/analytics/events.ts`)

`cta_click`, `phone_click`, `form_start`, `lead_submitted`, `thank_you_view`, weather events

---

## Weather Module (SEO-adjacent)

| Component | Purpose |
|-----------|---------|
| ECCC GeoMet provider | No API key; city-specific IDs |
| Blob cache | `cms/weather.json` |
| Cron refresh | Hourly via `/api/cron/refresh-weather` |
| Feature flags | `WEATHER_RULES_ENABLED`, `WEATHER_ARTICLE_STRIP_ENABLED` |
| Article strip | Matches published articles to weather tags in header |

**Classification:** GLOBAL SYSTEM (module pattern); MARKET-SPECIFIC (city weather IDs, context copy)

---

## Article Research Program Methodology

Extracted from Phoenix editorial process — **reuse the process, not Alberta research results**.

### Two-layer model

**Editorial / Research Layer** (human + AI assistant):

1. Select one real homeowner question
2. Research using current authoritative sources
3. Separate code requirements from guidance, manufacturer requirements, best practice, and field experience
4. Ask owner for field knowledge where it materially improves the article
5. Draft one complete Markdown source file
6. Review technical claims, safety boundaries, geography, service relevance, and sources
7. Mark `STATUS: APPROVED` only after owner approval

**Publishing / Implementation Layer** (coding agent):

1. Receive approved Markdown source
2. Import/adapt into CMS architecture
3. Preserve approved technical meaning
4. Add metadata, schema, images, internal links
5. Run article/site QA
6. Publish or schedule only when instructed

**The coding agent is not the primary author and must not silently rewrite technical claims.**

### Source file workflow

- Location pattern: `docs/content/article-source/NNN-topic-slug.md`
- Template with metadata frontmatter
- Inventory tracking file
- `STATUS: APPROVED` required before CMS import
- DRAFT and OWNER REVIEW files are not imported

### Evidence classification labels

Use in source files — never blend recommendation into fake law:

- CODE REQUIREMENT
- OFFICIAL GUIDANCE
- MANUFACTURER REQUIREMENT
- INDUSTRY BEST PRACTICE
- FIELD EXPERIENCE (brand-specific label in Phoenix: "PHOENIX FIELD EXPERIENCE")

### Content rules

- DIY vs qualified-work distinction in every gas/chimney article
- City articles only when geography materially changes the answer
- Nearby towns inside service radius are **not** article or landing-page identities
- Monthly topic list from Search Console, ads, field notes — rolling 90-day backlog, not a publish quota
- Overlap checker stays in admin
- Authority links use descriptive anchor text, never raw URLs on published pages
- Request Service links in articles: `/request-service` with `cta=article` — do not hardcode city paths

### Image methodology (editorial)

1. **Real field photo first** — approved field photo; placeholder if none; never fabricate a job
2. **AI educational image second** — explain component/concept only; never present AI as field evidence

### Planning targets (structural, not quota)

Category distribution example for initial authority set:

| Category | Purpose |
|----------|---------|
| Gas Fireplace | Problems, maintenance, components, startup |
| Chimney / Masonry | Crown, flashing, liners, leaks, inspection |
| Wood burning / inspections | Inspection, safety, reports, insurance |
| Seasonal / Weather | Winter prep, freeze/thaw, seasonal risk |
| Home / Insurance | Homeowner decisions, insurance situations |

**Do not create weak articles to fill categories.**

### Ontario adaptation

- Reuse this **process and CMS architecture**
- Create new Ontario source files with Ontario regulatory source hierarchy
- Mark all regulatory claims **ONTARIO VERIFICATION REQUIRED**
- **DO NOT COPY** Phoenix Alberta article source files or seed content

---

## Redirect Architecture

Legacy root paths 301 to default city. City request-service 301 to global form. Duplicate city-general articles 301 to province-wide article URLs.

**Classification:** GLOBAL SYSTEM (redirect pattern); MARKET-SPECIFIC (default city, city slugs in rules)
