# 08 — Phoenix to Apollo Change Matrix

Exhaustive migration matrix. Phoenix values are reference only.

| Area | Phoenix current | Reuse? | Apollo change | Risk |
|------|-----------------|--------|---------------|------|
| **Framework** | | | | |
| Next.js App Router | 16.2.x | Yes | None | Low |
| React | 19.2.x | Yes | None | Low |
| TypeScript | 5.9.x | Yes | None | Low |
| Tailwind CSS v4 | v4 | Yes | None | Low |
| Zod validation | v4 | Yes | None | Low |
| Node engine | >=20.9.0 | Yes | None | Low |
| **Routing** | | | | |
| City-first URL pattern | `/[city]/*` | Yes | Ontario city slugs | Medium |
| Province hub routes | `/services`, `/articles` | Yes | Ontario copy | Medium |
| Global request-service | `/request-service` | Yes | Ontario city enum | Medium |
| Thank-you page | `/thank-you` | Yes | Apollo copy | Low |
| Legacy redirects | Calgary default | Pattern yes | Apollo default city | Medium |
| Portal host isolation | portal.phoenixfireplace.ca | Yes | Apollo portal host | Medium |
| Edge proxy | src/proxy.ts | Yes | None | Low |
| **CMS** | | | | |
| Blob JSON CMS | cms/*.json | Yes | New empty Blob store | Medium |
| Article type/lifecycle | draft/scheduled/published | Yes | None | Low |
| Article scopes | general + city | Yes | None | Low |
| Encrypted records | settings/leads/evidence/office | Yes | New encryption keys | Medium |
| Article snapshots | cms/articles.snapshot.* | Yes | None | Low |
| Seed articles | Alberta content | No | New Ontario content | Medium |
| CMS defaults | Phoenix business settings | No | Apollo settings | Medium |
| saveArticleAction scope | Hardcodes city | Yes | None (awareness) | Low |
| **Auth** | | | | |
| HMAC signed cookie | phoenix_admin_session | Pattern yes | Rename cookie | High |
| scrypt password hashes | env-based | Yes | New credentials | High |
| Admin role | Full CMS minus office | Yes | None | Low |
| Office role | Limited CMS | Yes | None | Low |
| Login throttle | 5/15min/700ms | Yes | Rename store key | Medium |
| Session secret | ADMIN_SESSION_SECRET | No | New secret | High |
| **Admin** | | | | |
| Admin routes/ACL | permissions.ts matrix | Yes | None | Low |
| Admin shell/nav | Role-based nav | Yes | Apollo branding | Low |
| Settings page | SiteSettings form | Yes | Apollo values | Medium |
| Evidence module | Admin CRUD + images | Yes | Empty store | Low |
| Storage health banner | getCmsStorageStatus | Yes | None | Low |
| Office daily dashboard | Checklist + article task | Yes | Copy refresh | Low |
| Office checklist tasks | 6 task IDs | Yes | None | Low |
| AI article wizard | DeepSeek guided wizard | Yes | Ontario prompt | Medium |
| Article migration tool | Admin migrate page | Yes | None | Low |
| Mobile publish shell | PublishWorkspace | Yes | None | Low |
| **Leads** | | | | |
| Lead pipeline | save-before-email | Yes | None | Low |
| Lead data shape | Lead type | Yes | None | Low |
| Request service form | 5-step wizard | Yes | Ontario cities/services | Medium |
| Legacy contact API | POST /api/contact | Yes | Keep inactive | Low |
| Honeypot | honey field | Yes | None | Low |
| reCAPTCHA v3 | contact_form_submit | Yes | New domain keys | Medium |
| Disposition model | pending/added/not-added | Yes | None | Low |
| SLA tiers | Defined, UI unwired | Yes | Optional: wire UI | Low |
| UTM/CTA attribution | Full tracking | Yes | None | Low |
| Service area evaluation | Coords + radius | Yes | Ontario coords | Medium |
| **CRM/Email** | | | | |
| WizField sync | phoenix endpoint | Pattern yes | Apollo endpoint | High |
| Brevo notifications | Primary | Yes | Apollo sender | Medium |
| Gmail SMTP fallback | googleAppPassword in CMS | Yes | Apollo credentials | Medium |
| Email templates | Phoenix branding | No | Apollo copy | Low |
| **AI** | | | | |
| Runtime AI provider | DeepSeek | Yes | None | Low |
| CMS AI default | openai/gpt-4.1 (stale) | No | Align or remove | Low |
| AI system prompt | Alberta editorial | No | Ontario editorial | Medium |
| Auto-generate cron | HTTP 410 disabled | Yes | Keep disabled | Low |
| **SEO** | | | | |
| Metadata helper | createPageMetadata | Yes | None | Low |
| Canonical architecture | absoluteUrl | Yes | Apollo domain | Medium |
| Dynamic sitemap | City + article routes | Yes | Ontario geography | Medium |
| Robots.txt | Standard rules | Yes | Apollo domain | Low |
| JSON-LD builders | 7 schema types | Yes | Apollo data | Medium |
| OG/Twitter images | Generated 1200×630 | Yes | Apollo branding | Low |
| RSS feed | feed.xml | Yes | None | Low |
| Internal linking | Contextual link sets | Pattern yes | Ontario graph | Medium |
| Article quality gates | 8 rules | Yes | None | Low |
| Cross-city originality | 85%/72% thresholds | Yes | Ontario city names | Low |
| GSC verification | HTML tag env | No | New property | Low |
| **Content** | | | | |
| Article research program | Two-layer model | Yes | Ontario program | Medium |
| Article source files | 30 Alberta drafts | No | New Ontario sources | Medium |
| Service landing content | site-data.ts objects | No | Full rewrite | High |
| FAQ content | Alberta-specific | No | Ontario research | High |
| WETT pages/copy | Alberta WETT context | No | ONTARIO VERIFICATION REQUIRED | High |
| Blog index metadata | Alberta-focused | No | Ontario copy | Medium |
| **Geography** | | | | |
| City registry | calgary/edmonton/red-deer | No | Ontario hubs | High |
| Default city | calgary | No | Apollo primary | High |
| Service radius | 100 km | Verify | Apollo radius | Medium |
| ECCC weather IDs | ab-52/50/29 | No | Ontario IDs | Medium |
| Map embeds | Alberta cities | No | Ontario cities | Low |
| Service areas lists | Alberta communities | No | Ontario communities | Medium |
| Province code | AB | No | ON | High |
| **Timezone** | | | | |
| IANA timezone | America/Edmonton | No | America/Toronto | High |
| Timezone UI label | Calgary | No | Apollo city | Medium |
| Hours copy | Calgary time | No | Apollo timezone | Low |
| **Services** | | | | |
| Service taxonomy | 6 canonical slugs | Verify | Validate Apollo | Medium |
| Service families | gas/chimney/wett | Verify | Validate Apollo | Medium |
| Service catalog (form) | Phoenix titles | No | Apollo catalog | Medium |
| Legacy slug aliases | Alias map | Yes | Update aliases | Low |
| **Regulatory** | | | | |
| Building code content | Alberta | No | ONTARIO VERIFICATION REQUIRED | High |
| Fire code content | Alberta | No | ONTARIO VERIFICATION REQUIRED | High |
| Gas regulatory copy | Alberta | No | ONTARIO VERIFICATION REQUIRED | High |
| Permit/inspection claims | Alberta | No | ONTARIO VERIFICATION REQUIRED | High |
| Insurance wording | Alberta | No | ONTARIO VERIFICATION REQUIRED | High |
| WETT market claims | Alberta practice | No | ONTARIO VERIFICATION REQUIRED | High |
| **Brand/Assets** | | | | |
| Business name | Phoenix | No | Apollo | Low |
| Domain | phoenixfireplace.ca | No | Apollo domain | Medium |
| Phone/email | Phoenix | No | Apollo | Low |
| Logo/images | Phoenix assets | No | Apollo assets | Low |
| Favicon/manifest | Phoenix | No | Apollo | Low |
| **Security** | | | | |
| All env secrets | Phoenix production | No | New Apollo secrets | High |
| Cookie name | phoenix_admin_session | No | apollo_admin_session | High |
| Rate limit key | __phoenixAdmin... | No | __apolloAdmin... | Medium |
| Maps referrer allowlist | Phoenix domains | No | Apollo domains | Medium |
| Security headers | next.config.ts | Yes | None | Low |
| **Storage** | | | | |
| Blob encryption | AES-256-GCM | Yes | New keys | Medium |
| Public image uploads | articles/evidence paths | Yes | None | Low |
| Local dev storage | data/cms/ | Yes | None | Low |
| Health service id | papoon_fireplacerepair | No | Apollo id | Low |
| **Deployment** | | | | |
| Vercel hosting | Production | Yes | Apollo project | Medium |
| Cron: publish-scheduled | Daily 15:05 UTC | Yes | None | Low |
| Cron: refresh-weather | Hourly :10 | Yes | None | Low |
| Cron: generate-article | 410 disabled | Yes | Keep disabled | Low |
| Health endpoint | /api/health | Yes | Apollo service id | Low |
| Standalone mode | Non-Vercel | Yes | None | Low |
| **Analytics** | | | | |
| GA4 events | 10+ event types | Yes | New property | Low |
| GA gateway | Cloudflare path | Verify | Configure if used | Low |
| Vercel Analytics | Admin excluded | Yes | None | Low |
| **Weather** | | | | |
| ECCC provider | No API key | Yes | None | Low |
| Weather cache | cms/weather.json | Yes | Ontario data | Medium |
| Weather rules flag | WEATHER_RULES_ENABLED | Yes | Validate thresholds | Low |
| Article strip flag | WEATHER_ARTICLE_STRIP_ENABLED | Yes | None | Low |
| **Portal** | | | | |
| Portal UI shell | Preview only | Verify | APOLLO GAP | Medium |
| Portal CRM adapter | DEFERRED | N/A | Design decision | Medium |
| Portal finance PDF | Preview PDF route | Yes | Apollo branding | Low |
| **Environment** | | | | |
| .env.example | Phoenix template | Partial | Apollo template | High |
| All production env vars | Phoenix values | No | Apollo values | High |
| NEXT_PUBLIC_SITE_URL | phoenixfireplace.ca | No | Apollo domain | High |
| PORTAL_URL | Phoenix portal | No | Apollo portal | Medium |

---

## Risk Summary

| Risk level | Count | Key areas |
|------------|-------|-----------|
| **High** | 18 | Auth, geography, regulatory, WizField, env, province |
| **Medium** | 35 | SEO, content, services, CRM, timezone, deployment |
| **Low** | 30+ | Framework, patterns, assets, analytics events |

## Must Not Migrate

- Alberta article source files
- Alberta seed articles
- Phoenix branding and assets
- Phoenix production secrets
- Alberta regulatory claims (even with province rename)
- Phoenix Blob data (leads, settings, evidence)
