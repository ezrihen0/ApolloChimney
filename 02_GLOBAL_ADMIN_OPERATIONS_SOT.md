# 02 — Global Admin Operations SOT

Reusable admin operating system. Phoenix-specific business copy and city names are omitted or generalized.

## Classification Key

| Label | Meaning in this document |
|-------|--------------------------|
| **GLOBAL SYSTEM** | Reusable engine — keep pattern |
| **MARKET-SPECIFIC CONFIGURATION** | City registry, timezone labels, geographic copy |
| **BRAND-SPECIFIC CONFIGURATION** | Business name, email, cookie name, nav branding |

---

## Admin Routes

| Route | Access | Guard function | Classification |
|-------|--------|----------------|----------------|
| `/admin/login` | Public | Redirect if session exists | GLOBAL SYSTEM |
| `/admin/login/submit` (POST) | Public | Rate-limited login | GLOBAL SYSTEM |
| `/admin` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/settings` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/evidence` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/evidence/new` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/evidence/[id]` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/articles/migrate` | admin only | `requireAdmin()` | GLOBAL SYSTEM |
| `/admin/office` | office only | `requireOfficeDashboardAccess()` | GLOBAL SYSTEM |
| `/admin/articles` | admin + office | `requireArticlesAccess()` | GLOBAL SYSTEM |
| `/admin/articles/new` | admin + office | `requireArticlesAccess()` | GLOBAL SYSTEM |
| `/admin/articles/[slug]` | admin + office | `requireArticlesAccess()` | GLOBAL SYSTEM |
| `/admin/publish` | admin + office | `requireArticlesAccess()` | GLOBAL SYSTEM |
| `/admin/leads` | admin + office | `requireLeadsAccess()` | GLOBAL SYSTEM |

No `admin/layout.tsx`; each page wraps `AdminShell`.

---

## Roles

### Types

```typescript
type UserRole = "admin" | "office";
type SessionUser = { username: string; role: UserRole };
```

### Credentials (env)

| Role | Env vars | Classification |
|------|----------|----------------|
| **admin** | `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` or `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | SECURITY |
| **office** | `OFFICE_USERNAME`, `OFFICE_PASSWORD_HASH` or `OFFICE_PASSWORD` | SECURITY |

Office auth is optional — checked via `officeAuthIsConfigured()`.

### Session

| Property | Value | Classification |
|----------|-------|----------------|
| Cookie name | Brand-specific (e.g. `{brand}_admin_session`) | BRAND/SECURITY |
| Format | HMAC-SHA256 signed JSON: `{ username, expiresAt, role? }` | GLOBAL SYSTEM |
| Default max age | 14 days | GLOBAL SYSTEM |
| Remember me max age | 90 days | GLOBAL SYSTEM |
| Cookie flags | httpOnly, sameSite=lax, secure in production, path=/ | GLOBAL SYSTEM |

---

## Access Control Model

### Enforcement layers

1. **Edge proxy** (`src/proxy.ts`) — cookie validation + `canAccessAdminPath()` on all `/admin/*` except login
2. **Page guards** — `requireAdmin`, `requireOfficeDashboardAccess`, `requireArticlesAccess`, `requireLeadsAccess`
3. **Server actions** — re-check inside `actions.ts`, `office/actions.ts`, `lead-actions.ts`

### Route ACL matrix

| Role | Allowed | Denied |
|------|---------|--------|
| **admin** | All `/admin/*` | `/admin/office` |
| **office** | `/admin/office`, `/admin/articles`, `/admin/publish`, `/admin/leads` | `/admin`, `/admin/settings`, `/admin/evidence`, `/admin/articles/migrate` |

### Default landing

| Role | Path |
|------|------|
| admin | `/admin` |
| office | `/admin/office` |

### Navigation links (`getNavLinksForRole`)

**Admin:** Overview, Articles, Migration, Evidence, Leads, Settings

**Office:** Today, Articles, Publish, Leads

---

## Login / Auth Boundaries

### Login flow

1. `AdminLoginForm` → POST `/admin/login/submit`
2. `verifyAdminLoginAttempt()` — checks admin credentials first, then office
3. On success: `createAdminSession()` sets signed cookie
4. Redirect to role default path

### Rate limiting

| Parameter | Value |
|-----------|-------|
| Max attempts | 5 per IP |
| Window | 15 minutes |
| Lockout | 15 minutes |
| Artificial delay | 700 ms per attempt |
| Store key | Brand-specific in-memory global (e.g. `__{brand}AdminLoginRateLimit`) |

### Error reasons

`invalid`, `locked`, `not-configured`

### Logout

`logoutAdminAction` clears cookie → `/admin/login?loggedOut=1`

---

## Leads Workspace

**Classification:** GLOBAL SYSTEM (UI/workflow); MARKET-SPECIFIC (city filter values)

| Component | Purpose |
|-----------|---------|
| `/admin/leads` page | City filter, pagination (20/page), summary cards |
| `LeadInboxList` | Scrollable lead list |
| `LeadCard` | Expand/collapse, disposition buttons |
| `LeadDispositionDialog` | Not-added reason + office note |
| `LeadInboxSummary` | Total, pending, added, not-added, median handling time |
| `lead-actions.ts` | `updateLeadDispositionAction`, calendar mark actions |

### Disposition actions

- **Added to Calendar:** sets disposition, `handledAt`, `handledBy`
- **Not Added:** requires `dispositionReason` + optional `officeNote` (max 500 chars)
- **Guard:** cannot re-handle leads with `handledAt` or non-pending disposition

### Permissions

Both admin and office roles have leads access via `requireLeadsAccess()` (= articles access).

---

## Article Workspace

**Classification:** GLOBAL SYSTEM (CMS lifecycle); MARKET-SPECIFIC (city scope, seed content)

| Area | Routes / components |
|------|---------------------|
| List + AI generate | `/admin/articles`, `GenerateAiArticleForm` |
| Edit | `/admin/articles/[slug]`, guided wizard components |
| Mobile publish | `/admin/publish`, `PublishWorkspace`, `MobilePublisherShell` |
| Migration | `/admin/articles/migrate` (admin only) |

### Article statuses

`draft` | `scheduled` | `published`

### Article scopes

`general` | `city` — general articles at `/articles/[slug]`, city at `/[city]/articles/[slug]`

**Note:** Standard admin save form hardcodes `scope: "city"`. General articles come from seeds/migration.

### Scheduled publishing

- `parseScheduleDateTime()` stores UTC ISO from site timezone input
- Cron `/api/cron/publish-scheduled` calls `publishDueScheduledArticles()`
- `revalidatePath` for sitemap, feed, affected routes

### AI generation

- Runtime: DeepSeek API (`ensureDeepSeekConfigured()`)
- CMS UI may show OpenAI model picker — **doc/code mismatch; runtime is DeepSeek**
- Guided wizard: multi-step research/publish flow in admin components
- Auto-generate cron: **HTTP 410 disabled**

---

## Office Daily Workflow

**Classification:** GLOBAL SYSTEM (checklist pattern); MARKET-SPECIFIC (task copy)

| Component | Purpose |
|-----------|---------|
| `/admin/office` | Office dashboard page |
| `OfficeDailyDashboard` | Daily summary + checklist + article task |
| `OfficeChecklistCard` | Manual checklist completions |
| `TodaysArticleCard` | Article task status tracking |
| `office/actions.ts` | Toggle checklist tasks, update article task |

### Checklist task IDs

| ID | Purpose |
|----|---------|
| `review-new-overnight-leads` | Review new/overnight Request Service leads |
| `review-todays-calendar` | Review technician calendar |
| `check-office-inbox` | Review customer/operational email |
| `review-yesterdays-unresolved-leads` | Review prior-day pending leads |
| `complete-todays-article` | Finish article task (auto-completed, not manual) |
| `morning-review-completed` | Morning review gate |

### Article task statuses

`pending` | `in-progress` | `waiting-for-manager-image` | `done`

### State storage

`OfficeDailyStateRecord` persisted to encrypted Blob key `cms/office-daily-state.json`.

Retention: `OFFICE_DAILY_STATE_RETENTION_DAYS` (pruned on save).

### Admin overview

`/admin` (admin role) shows `OfficeUsersStatusPanel` — reads configured office username from env.

---

## Settings

**Classification:** GLOBAL SYSTEM (settings shape); BRAND-SPECIFIC (all business fields)

| Field group | Fields |
|-------------|--------|
| Business identity | businessName, legalName, siteUrl, phoneDisplay, phoneHref, email |
| Operations | hoursLabel, hoursDetail, serviceRadius, mapEmbedUrl |
| Content | socialPreview, defaultAuthorName, blogIndexTitle, blogIndexDescription |
| AI | aiProvider, aiModel, aiSystemPrompt |
| Notifications | sendLeadEmails, notificationEmail, sendingEmail, googleAppPassword |
| Reviews | googleRating, googleReviewCount, googleReviewsUrl |

**Save:** `saveSettingsAction` — admin only, requires healthy storage.

**Public subset:** `getPublicSiteSettings()` — exposed to marketing layout (no secrets).

---

## Evidence

**Classification:** GLOBAL SYSTEM (CRUD pattern); BRAND-SPECIFIC (field photo content)

- Admin-only routes under `/admin/evidence/*`
- Types/helpers in `lib/evidence.ts`
- Encrypted Blob: `cms/evidence.json`
- Image uploads: `evidence/images/{uuid}.ext` (public, max 8 MB)
- Actions: `saveEvidenceAction`, `uploadEvidenceImageAction`

---

## Publishing

| Mode | Access | Components |
|------|--------|------------|
| Desktop admin | admin + office | Article edit pages, quality gates |
| Mobile publish | admin + office | `PublishWorkspace`, scheduled publish UI |
| Cron | server | `/api/cron/publish-scheduled` with `CRON_SECRET` |

**Quality gate:** `assertPublishableArticle()` runs on publish/schedule — see [04_GLOBAL_CONTENT_SEO_SOT.md](./04_GLOBAL_CONTENT_SEO_SOT.md).

---

## Admin Storage Health Handling

### Status detection (`getCmsStorageStatus()`)

| Mode | UI tone | Write behavior |
|------|---------|----------------|
| `blob` | success | Normal writes |
| `local` | success | Normal writes (dev) |
| `local-fallback` | warning | Writes may not persist on Vercel |
| `misconfigured` | error | Writes blocked |

### UI component

`AdminStorageStatus` — banner when unhealthy; admin panels block writes on dashboard, leads, settings, office, evidence, publish.

### Health endpoint

`GET /api/health` reports: `cmsStorage`, `blobConfigured`, `adminAuthConfigured`, `officeAuthConfigured`, `brevoConfigured`, `wizfieldConfigured`, `leadEmailConfigured`, `deploymentVersion`.

---

## Navigation Patterns

- Role-based nav from `getNavLinksForRole()` in admin shell
- Active link highlighting by pathname prefix
- Sign-out button in shell header
- Storage status banner above content when unhealthy
- Mobile-friendly publish shell for office article workflow

---

## Summary: Global vs Configurable

| Area | GLOBAL SYSTEM | MARKET-SPECIFIC | BRAND-SPECIFIC |
|------|---------------|-----------------|----------------|
| Route ACL | ✓ | | |
| Role model | ✓ | | |
| Leads inbox UI | ✓ | city filter | |
| Article CMS lifecycle | ✓ | city scope, seeds | |
| Office checklist | ✓ | task descriptions | |
| Settings shape | ✓ | | all business fields |
| Evidence CRUD | ✓ | city tagging | photo content |
| Storage health | ✓ | | |
| Cookie/session | pattern ✓ | | name, secret |
| Login throttle | pattern ✓ | | store key prefix |
