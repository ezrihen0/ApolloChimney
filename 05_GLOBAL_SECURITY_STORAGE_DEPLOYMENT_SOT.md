# 05 — Global Security, Storage, and Deployment SOT

Authentication, storage, security controls, and deployment patterns. **Secret values are never documented — env var names only.**

---

## Authentication

### Session model

| Property | Implementation |
|----------|----------------|
| Mechanism | Custom HMAC-SHA256 signed cookie (not NextAuth) |
| Cookie name | Brand-specific constant (e.g. `{brand}_admin_session`) |
| Payload | `{ username: string, expiresAt: number, role?: "admin" \| "office" }` |
| Signing | Web Crypto HMAC-SHA256 with `ADMIN_SESSION_SECRET` or fallback `NEXTAUTH_SECRET` |
| Token format | `{urlEncodedPayload}.{hexSignature}` |

### Cookie options

| Flag | Value |
|------|-------|
| httpOnly | true |
| sameSite | lax |
| secure | true in production (`NODE_ENV === "production"`) |
| path | `/` |
| priority | high |
| maxAge | 14 days default; 90 days with remember-me |

### Password storage

| Method | Format |
|--------|--------|
| Preferred | scrypt hash: `scrypt:{salt}:{hash}` via `createPasswordHash()` |
| Fallback | Plain env password (timing-safe compare) — dev/emergency only |

### Credentials (env var names only)

**Admin:**
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD_HASH` or `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET` (required for auth to be "configured")

**Office (optional):**
- `OFFICE_USERNAME`
- `OFFICE_PASSWORD_HASH` or `OFFICE_PASSWORD`

**Fallback secret:**
- `NEXTAUTH_SECRET` — used if `ADMIN_SESSION_SECRET` unset (session + encryption)

### Auth configured check

`authIsConfigured()` requires: admin username + (password hash or plain password) + session secret.

---

## Roles

| Role | Purpose |
|------|---------|
| `admin` | Full CMS access except office dashboard |
| `office` | Daily workflow, articles, publish, leads only |

Role stored in session token payload. Resolved via `resolveSessionRole()`.

Legacy tokens without role default to admin behavior in proxy.

---

## Session Behavior

- Created on successful login via `createAdminSession()`
- Read on every admin request via proxy + page guards
- Expired tokens rejected (`expiresAt <= Date.now()`)
- Cleared on logout via `clearAdminSession()`
- Invalid/tampered signatures rejected silently (return null session)

---

## Login Throttle

| Parameter | Value |
|-----------|-------|
| Max attempts | 5 |
| Window | 15 minutes |
| Lockout duration | 15 minutes |
| Artificial delay | 700 ms per attempt |
| Storage | In-memory Map keyed by client IP |
| Global store key | Brand-specific (e.g. `__{brand}AdminLoginRateLimit`) |
| IP source | `x-forwarded-for` / `x-real-ip` |

### Error responses

| Reason | Meaning |
|--------|---------|
| `invalid` | Wrong credentials; includes `remainingAttempts` |
| `locked` | Too many attempts; includes `retryAfterSeconds` |
| `not-configured` | Auth env vars missing |

---

## Route ACL

### Edge enforcement (`src/proxy.ts`)

For all `/admin/*` except `/admin/login`:

1. If auth not configured → redirect `?error=config`
2. If no valid session → redirect `/admin/login`
3. If role cannot access path → redirect to role default path

### Server-side guards (`lib/auth/permissions.ts`)

| Function | Requirement |
|----------|-------------|
| `requireSession()` | Any valid session |
| `requireAdmin()` | role === admin |
| `requireArticlesAccess()` | admin or office |
| `requireLeadsAccess()` | admin or office (= articles access) |
| `requireOfficeDashboardAccess()` | role === office |

### Office allowed prefixes

`/admin/office`, `/admin/articles`, `/admin/publish`, `/admin/leads`

### Office denied

Exact: `/admin`, `/admin/settings`
Prefix: `/admin/evidence`, `/admin/articles/migrate`

### Admin denied

Exact: `/admin/office`

---

## Portal Host Isolation

| Config | Env |
|--------|-----|
| Portal origin | `PORTAL_URL` |
| Host detection | `isPortalHost(hostname)` |

On portal host:

- `/` → `/portal`, `/login` → `/portal/login`
- Custom `robots.txt`: `Disallow: /`
- Only `/portal/*` and `/api/portal/*` allowed
- All other paths → 404
- All responses: `X-Robots-Tag: noindex, nofollow, noarchive`

---

## Storage — Vercel Blob

### Blob keys

| Key | Content | Encrypted |
|-----|---------|-----------|
| `cms/articles.json` | Articles | No |
| `cms/articles.snapshot.{timestamp}.json` | Point-in-time snapshots | No |
| `cms/settings.json` | Site settings | **Yes** |
| `cms/leads.json` | Lead inbox | **Yes** |
| `cms/evidence.json` | Evidence records | **Yes** |
| `cms/office-daily-state.json` | Office checklist | **Yes** |
| `cms/weather.json` | Weather cache | No |
| `articles/images/{uuid}.{ext}` | Article cover images | No (public upload) |
| `evidence/images/{uuid}.{ext}` | Evidence photos | No (public upload) |

### Access mode

- Default: private store (`BLOB_STORE_ACCESS !== "public"`)
- Image uploads: always `access: "public"` per upload call
- CMS JSON reads: `useCache: false` (overwritten in place)

### Env vars

- `BLOB_READ_WRITE_TOKEN` — required for production Blob
- `BLOB_STORE_ACCESS` — optional; `"public"` for public store mode

---

## Encrypted CMS Records

**File:** `lib/cms/secure-json.ts`

| Property | Value |
|----------|-------|
| Algorithm | AES-256-GCM |
| Envelope | `{ version: 1, iv, tag, ciphertext }` |
| Preferred key | SHA-256 of `BLOB_READ_WRITE_TOKEN` with prefix `cms-protect:v2:` |
| Fallback key | SHA-256 of `ADMIN_SESSION_SECRET` or `NEXTAUTH_SECRET` |
| Auto-rewrap | `shouldRewrapProtectedJson()` migrates when key changes |

Encrypted records: settings, leads, evidence, office-daily-state.

Plain records: articles, weather, snapshots.

---

## Public / Private Blob Distinction

| Data type | Blob access | Public URL |
|-----------|-------------|------------|
| CMS JSON | Private store | No public URL |
| Article images | Public per upload | Yes — served via Blob CDN |
| Evidence images | Public per upload | Yes — admin-managed |

---

## Local Development Storage

| Condition | Storage path |
|-----------|-------------|
| Not on Vercel | `data/cms/*.json` on filesystem |
| Vercel without token | Blocked unless `ALLOW_LOCAL_CMS_STORAGE=1` |
| Vercel with token | Blob |

Local fallback on Vercel uses ephemeral `/tmp/{project}/cms/` — flagged unhealthy.

---

## Production Failure Behavior

| Failure | Behavior |
|---------|----------|
| Blob misconfigured on Vercel | `misconfigured` mode; writes throw; admin UI blocks writes |
| Blob read failure | Falls back to defaults for settings; empty arrays for lists |
| Email delivery failure | Lead saved; `emailDeliveryStatus: "failed"` with note |
| CRM sync failure | Lead saved; `wizfieldSyncStatus: "failed"` with error |
| CRM timeout (4s) | Treated as failure; customer still gets success |
| reCAPTCHA failure in prod | Submission rejected with user-facing message |
| Auth not configured | Admin login shows config error; proxy redirects `?error=config` |

---

## Security Controls

### Protected admin routes

All `/admin/*` except login require valid signed session + role ACL.

### Honeypot

Form field `honey` — must be empty. If filled: silent bot success, no lead created.

### reCAPTCHA

| Property | Value |
|----------|-------|
| Version | v3 |
| Action | `contact_form_submit` |
| Min score | `RECAPTCHA_MIN_SCORE` (default 0.5) |
| Required | When `VERCEL_ENV === "production"` and keys configured |
| Env vars | `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY` |

### Validation

- Zod schemas on all API inputs and admin server actions
- Maps host allowlist: production hosts hardcoded + `NEXT_PUBLIC_GOOGLE_MAPS_ALLOWED_HOSTS`
- Request service `from` param blocks `/admin`, `/api`, `/portal` paths

### Secrets management

| Rule | Detail |
|------|--------|
| Server-only | All credentials except `NEXT_PUBLIC_*` |
| Never in CMS JSON | Passwords, API keys stay in env |
| CMS encrypted fields | Settings may contain Gmail app password (stored encrypted) |
| No secrets in health endpoint | Only boolean configured flags |

### Security headers (`next.config.ts`)

| Header | Value |
|--------|-------|
| Referrer-Policy | strict-origin-when-cross-origin |
| X-Content-Type-Options | nosniff |
| X-Frame-Options | DENY |
| X-Accel-Buffering | no (streaming) |
| X-Robots-Tag | noindex on request-service, portal routes |
| poweredByHeader | false |

---

## Deployment — Vercel

### Platform detection

`process.env.VERCEL` — toggles Blob requirement, standalone output, storage paths.

### Environment variables

See [06_GLOBAL_CONFIG_MATRIX.md](./06_GLOBAL_CONFIG_MATRIX.md) for complete classified list.

### Build requirements

- Node `>=20.9.0`
- `next build` — standard Next.js build
- TypeScript strict compilation
- No special pre-build scripts required

### Crons (`vercel.json`)

| Path | Schedule (UTC) | Auth |
|------|----------------|------|
| `/api/cron/publish-scheduled` | `5 15 * * *` (daily 15:05) | `Authorization: Bearer ${CRON_SECRET}` |
| `/api/cron/refresh-weather` | `10 * * * *` (hourly :10) | Same |

Disabled cron:

| Path | Status |
|------|--------|
| `/api/cron/generate-article` | HTTP 410 |

### Health endpoint

**Route:** `GET /api/health`

**Response fields (no secrets):**

```json
{
  "ok": true,
  "service": "{project_service_id}",
  "environment": "production",
  "cmsStorage": "blob",
  "blobConfigured": true,
  "adminAuthConfigured": true,
  "officeAuthConfigured": true,
  "brevoConfigured": true,
  "wizfieldConfigured": true,
  "leadEmailConfigured": true,
  "deploymentVersion": "...",
  "timestamp": "..."
}
```

### Deployment version

`VERCEL_DEPLOYMENT_ID` or `DEPLOYMENT_VERSION` — exposed in health response and Next config `deploymentId`.

### Rollback principles

1. Vercel instant rollback to prior deployment
2. Blob data persists across deploys — CMS state is not rolled back with code
3. Article snapshots available for manual recovery (`cms/articles.snapshot.*.json`)
4. Env var changes require redeploy to take effect
5. Cookie secret rotation invalidates all existing sessions
6. Encryption key change triggers auto-rewrap on next read/write

### Standalone (non-Vercel)

`output: "standalone"` when not on Vercel. Start via `node .next/standalone/server.js`.

---

## Integration Secrets (names only)

| Integration | Env vars |
|-------------|----------|
| WizField CRM | `WIZFIELD_API_BASE_URL`, `WIZFIELD_INTEGRATION_SECRET` |
| Brevo email | `BREVO_API_KEY` |
| DeepSeek AI | `DEEPSEEK_API_KEY`, `DEEPSEEK_MODEL` |
| Google Maps | `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_ALLOWED_HOSTS` |
| GA4 | `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GA_GATEWAY_PATH` |
| GSC | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
| Cron | `CRON_SECRET` |

---

## What Is NOT Stored

| Data | Location |
|------|----------|
| Admin session | Signed httpOnly cookie only |
| reCAPTCHA tokens | Transient — verified then discarded |
| Portal preview data | In-memory view-model |
| Login rate limit state | In-memory (resets on cold start) |

---

## Apollo Security Adaptation Notes

| Item | Classification | Apollo action |
|------|----------------|---------------|
| Cookie name | BRAND/SECURITY | Rename |
| Rate limit global key | BRAND/SECURITY | Rename prefix |
| Health service id | BRAND | Replace |
| Session secret | SECURITY | New secret per deploy |
| reCAPTCHA keys | SECURITY | Register Apollo domain |
| Blob token | SECURITY | New store for Apollo |
| Portal host | BRAND/MARKET | New subdomain |
| Maps referrer allowlist | BRAND/SECURITY | Apollo domains |
