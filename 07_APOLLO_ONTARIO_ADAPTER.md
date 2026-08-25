# 07 — Apollo Ontario Adapter

This document explains exactly how the GLOBAL SOT must be adapted when implemented for Apollo in Ontario. Read after files 01–06.

---

## Migration Principle

```
GLOBAL SOT engine  →  Apollo Ontario Adapter (this file)  →  Apollo implementation
```

**Never:** rename Phoenix → Apollo and Alberta → Ontario in place.

---

## Brand Replacements

Replace all Phoenix brand identity with Apollo equivalents:

| Phoenix element | Apollo action |
|-----------------|---------------|
| Business name and legal name | Apollo registered business name |
| Logo and brand assets (`/images/brand/`) | Apollo logo and visual identity |
| Primary domain | Apollo production domain |
| Portal subdomain | Apollo portal host (e.g. `portal.{apollo-domain}`) |
| Phone display and tel: href | Apollo phone number |
| Email addresses (public, notification, sending) | Apollo email addresses |
| Email subject lines and sender names | Apollo-branded copy |
| Cookie name (`phoenix_admin_session`) | New name (e.g. `apollo_admin_session`) |
| Login rate-limit global key prefix | Rename from `__phoenix` to `__apollo` |
| Health endpoint `service` id | Apollo project identifier |
| SMTP from label ("website leads") | Apollo-branded label |
| Brevo sender name | Apollo business name |
| Default author name | Apollo editorial team name |
| AI system prompt | Rewrite for Ontario/Apollo (not Alberta/Phoenix) |
| Public marketing copy (all pages) | Full Apollo rewrite |
| OG/Twitter default image alt text | Apollo-branded description |
| Favicon and manifest | Apollo assets |

---

## Geography — Remove All Alberta Assumptions

Ontario implementation requires its own geographic foundation. **Do not automatically copy** Calgary, Edmonton, Red Deer, or any Alberta values.

### Must replace entirely

| Component | Phoenix (Alberta) | Apollo (Ontario) |
|-----------|-------------------|------------------|
| City registry (`lib/cities.ts`) | calgary, edmonton, red-deer | **APOLLO GAP — DESIGN DECISION REQUIRED:** Ontario hub cities (e.g. Ottawa, Toronto, etc.) |
| Default city slug | calgary | Apollo primary hub |
| City coordinates | Alberta lat/lng | Ontario hub coordinates |
| ECCC weather IDs | ab-52, ab-50, ab-29 | Ontario citypage IDs |
| Service areas lists | Alberta communities | Ontario communities per hub |
| Service radius display | "100 km" Alberta copy | Apollo operational radius |
| Map embed URLs | Calgary/Edmonton/Red Deer | Ontario hub maps |
| Legacy redirect target | Calgary default | Apollo primary hub |
| City chooser blurbs | Alberta city descriptions | Ontario descriptions |
| weatherContext strings | Alberta climate (chinook, freeze-thaw) | Ontario climate context — new research |
| regulationContext strings | Alberta/WETT references | **ONTARIO VERIFICATION REQUIRED** |
| articleAudience strings | Alberta homeowner audiences | Ontario audiences |
| Province in schema/address | AB | ON |
| Nearby areas references | Airdrie, Cochrane, etc. | Ontario communities |

### City page rules (keep pattern, replace data)

- Keep city-first URL architecture: `/[city]/...`
- Keep launch stage model (`full` vs `placeholder`)
- Keep service area evaluation logic (coordinates + radius)
- Replace all city definitions with Ontario data
- Do not create pages for every town in radius — same discipline as Phoenix

---

## Timezone

### Phoenix current configuration

| Setting | Value |
|---------|-------|
| IANA timezone | `America/Edmonton` |
| UI label | "Calgary" / "Calgary time" |
| Used in | Article scheduling, lead timestamps, office daily state, datetime formatting |

### Apollo requirement

| Setting | Required action |
|---------|-----------------|
| IANA timezone | `America/Toronto` (or appropriate Eastern Ontario zone) |
| UI labels | Apollo primary city name — **not** Calgary or Edmonton |
| Admin schedule input | Label must match Apollo timezone |
| Cron publish | UTC storage unchanged; input/display uses Apollo timezone |

**Critical:** Do not leave `America/Edmonton` anywhere in Apollo code, env, or copy.

Files to update:
- `lib/datetime.ts` — `SITE_TIMEZONE`, `SITE_TIMEZONE_LABEL`
- CMS defaults — hours detail string
- Admin publish UI — schedule timezone label
- Any hardcoded "Calgary time" strings

---

## Regulations and Technical Content

### Absolute rule

**Do not convert Alberta requirements into Ontario requirements by changing the province name.**

Every regulatory or technical market-dependent claim must be marked **ONTARIO VERIFICATION REQUIRED** until researched from authoritative Ontario sources.

### Categories requiring Ontario research

| Category | Why |
|----------|-----|
| Building code | Ontario Building Code differs from Alberta |
| Fire code | Ontario Fire Code differs |
| Municipal requirements | City-by-city in Ontario |
| Gas-related regulatory material | TSSA (Ontario) vs Alberta equivalents |
| Chimney requirements | Provincial and municipal differences |
| Permits and inspections | Ontario municipal processes |
| WETT-related market claims | WETT is national but local practice/insurance context differs |
| Insurance wording | Ontario insurer requirements may differ |

### Source hierarchy for Ontario articles

When building Apollo article research program, use:

1. Ontario Building Code / Fire Code (current edition)
2. TSSA and Ontario gas safety requirements
3. Municipal bylaws (per target city)
4. Manufacturer documentation
5. Industry best practice (CSA, etc.)
6. Apollo field experience (after verified)

**Never:** copy Phoenix Alberta source files and find-replace province names.

### Evidence labels in Ontario articles

Keep the classification system from the GLOBAL SOT:

- CODE REQUIREMENT
- OFFICIAL GUIDANCE
- MANUFACTURER REQUIREMENT
- INDUSTRY BEST PRACTICE
- APOLLO FIELD EXPERIENCE

Each label must cite Ontario-appropriate sources.

---

## SEO Adaptations

### Keep (GLOBAL engine)

- `createPageMetadata()` pattern
- Canonical via `absoluteUrl()`
- Dynamic sitemap generation logic
- Robots disallow rules
- JSON-LD builder functions
- OG/Twitter image generation
- RSS feed
- Article quality gates
- Cross-city originality checker
- Internal linking architecture pattern
- Noindex on request-service and thank-you

### Replace (MARKET/BRAND)

| Element | Action |
|---------|--------|
| Site URL / metadataBase | Apollo domain |
| All metadata title/description copy | Ontario/Apollo copy |
| Sitemap geography | Ontario city routes only |
| City URL slugs | Ontario hub slugs |
| Service landing content | Rewrite for Ontario |
| Internal link graph | Rebuild for Ontario page structure |
| LocalBusiness schema address | Apollo verified address |
| LocalBusiness geo coordinates | Apollo location |
| Google rating/review env vars | Apollo verified values |
| Redirect rules | Apollo default city + Ontario slugs |
| Blog index title/description | Ontario-focused |
| Province service hub copy | Ontario province context |
| City/service canonical paths | Ontario URL graph |

### Do not clone Alberta articles

- Do not copy seed articles from Phoenix
- Do not rename city names in existing article bodies
- Start fresh Ontario article research program
- Reuse the **process** from [04_GLOBAL_CONTENT_SEO_SOT.md](./04_GLOBAL_CONTENT_SEO_SOT.md)

---

## Content Adaptations

### Reuse from Phoenix

| Asset | Classification |
|-------|----------------|
| Two-layer editorial model | GLOBAL |
| Source file workflow (NNN-slug.md) | GLOBAL |
| STATUS: APPROVED gate | GLOBAL |
| Evidence classification labels | GLOBAL (adapt brand label) |
| DIY vs qualified-work rule | GLOBAL |
| Two-slot image methodology | GLOBAL |
| Quality gates and overlap checker | GLOBAL |
| CMS article type and lifecycle | GLOBAL |
| Admin guided wizard pattern | GLOBAL |

### Do not reuse from Phoenix

| Asset | Classification |
|-------|----------------|
| All files in `docs/content/article-source/` | DO NOT COPY |
| Seed articles in CMS defaults | DO NOT COPY |
| Service landing FAQ content | DO NOT COPY |
| Alberta seasonal/weather articles | DO NOT COPY |
| WETT articles with Alberta insurance context | DO NOT COPY |
| AI system prompt with Alberta references | DO NOT COPY |

### Apollo content program

1. Define Ontario article priority list (new research)
2. Create `docs/content/article-source/` equivalent in Apollo repo
3. Research each topic against Ontario authoritative sources
4. Owner approval before CMS import
5. Publish only when instructed

---

## Leads and Admin Adaptations

### Keep

- Full lead pipeline (save-before-email)
- Lead data shape and disposition model
- Admin/office role ACL
- Office daily checklist pattern
- reCAPTCHA + honeypot
- Brevo/Gmail notification pattern

### Replace/configure

| Item | Action |
|------|--------|
| City enum in validation | Ontario city slugs |
| Service catalog titles | Apollo service list |
| WizField endpoint | **APOLLO GAP** — new integration path |
| Notification email addresses | Apollo addresses |
| Admin inbox city filter | Ontario cities |
| Email subject/body branding | Apollo copy |
| Google Maps referrer allowlist | Apollo domains |
| reCAPTCHA domain registration | Apollo domain |

---

## Integrations

| Integration | Phoenix | Apollo action |
|-------------|---------|---------------|
| WizField CRM | `/api/integrations/phoenix/request-service` | **APOLLO GAP — DESIGN DECISION REQUIRED** |
| Brevo | Phoenix sender domain | Apollo sender domain |
| DeepSeek AI | Shared or separate API key | Configure per policy |
| Google Maps | Phoenix referrers | Apollo referrers |
| GA4 | Phoenix property | New Apollo property |
| GSC | Phoenix verification | New Apollo property |
| ECCC Weather | Alberta city IDs | Ontario city IDs |
| Vercel Blob | Phoenix store | New Apollo store (empty) |

---

## Portal

Phoenix portal CRM adapter is **DEFERRED** (`connected: false`).

| Decision | Status |
|----------|--------|
| Does Apollo need customer portal at launch? | **APOLLO GAP — DESIGN DECISION REQUIRED** |
| Portal host routing pattern | Reuse if portal needed |
| WizField portal read integration | Not implemented in Phoenix |

---

## Services Catalog

Phoenix uses 6 canonical service slugs across 3 families (gas-fireplace, chimney, wett).

| Action | Detail |
|--------|--------|
| Validate | Does Apollo offer the same service families? |
| Verify | Are all 6 slugs applicable in Ontario market? |
| WETT scope | **ONTARIO VERIFICATION REQUIRED** — confirm Ontario market positioning |
| Gas services | Confirm Ontario TSSA/licensing context in copy |
| Landing page content | Full rewrite — do not copy Alberta FAQs |

---

## Weather Module

| Item | Action |
|------|--------|
| ECCC provider pattern | Keep (GLOBAL) |
| Ontario citypage IDs | Replace Alberta IDs |
| Weather context copy | Ontario climate research |
| Feature flags | Keep; validate thresholds for Ontario |
| Article strip matching | Rebuild with Ontario articles |

---

## Security Checklist for Apollo

| Item | Action |
|------|--------|
| New `ADMIN_SESSION_SECRET` | Required |
| New admin/office credentials | Required |
| New `BLOB_READ_WRITE_TOKEN` | Required — empty store |
| New `CRON_SECRET` | Required |
| New reCAPTCHA key pair | Required — Apollo domain |
| New cookie name | Required |
| Rename rate-limit store key | Required |
| Update maps key referrers | Required |
| No Phoenix secrets in Apollo env | Verify |

---

## Verification Markers Summary

Use these markers during Apollo implementation:

| Marker | When to use |
|--------|-------------|
| **ONTARIO VERIFICATION REQUIRED** | Any regulatory, legal, insurance, or technical market claim |
| **APOLLO GAP — DESIGN DECISION REQUIRED** | Phoenix lacks it or Apollo requirements unknown |
| **DO NOT COPY** | Alberta content, Phoenix branding, Phoenix secrets |

---

## Pre-Implementation Unknowns

These require owner decisions before Apollo coding begins:

1. **Ontario city hub selection** — which cities get full launch stage?
2. **Apollo service catalog** — same 6 slugs or different?
3. **WizField integration endpoint** — Apollo-specific path and credentials
4. **Portal at launch** — needed or deferred?
5. **Apollo repo current state** — inventory against GLOBAL SOT (Phase 1 of runbook)
6. **Eastern timezone edge cases** — Ottawa vs broader Ontario if multi-hub
