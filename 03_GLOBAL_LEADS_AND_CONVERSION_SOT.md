# 03 — Global Leads and Conversion SOT

Complete reusable lead engine as implemented in production. This document describes what exists — it does not propose changes.

---

## End-to-End Flow

```
Public Form
  → validation (Zod)
  → anti-spam (honeypot + reCAPTCHA v3)
  → lead creation (saveLead FIRST)
  → storage (encrypted Blob)
  → CRM sync (best-effort, optional)
  → notification (Brevo or Gmail SMTP)
  → admin inbox
  → disposition (office/admin)
  → analytics (GA events)
```

### Sequence (Request Service — primary pipeline)

1. UI: `RequestServiceForm` → `POST /api/request-service`
2. API: parse JSON, extract `remoteIp` from `x-forwarded-for` / `x-real-ip`
3. `routeServiceRequestSubmission()` in `lib/contact.ts`
4. Zod validation against `serviceRequestSchema`
5. Honeypot check — if `honey` filled: fake success, no lead saved
6. reCAPTCHA verify — action must match `contact_form_submit`, score ≥ min
7. **`saveLead()`** with `disposition: "pending"`, `emailDeliveryStatus: "skipped"`
8. `revalidatePath("/admin/leads")`
9. WizField sync (4s timeout, best-effort)
10. Second `saveLead()` with WizField metadata
11. Send notification email
12. Third `saveLead()` with email delivery status
13. Return `{ ok: true }` to customer (even if email/CRM fail after step 7)
14. Client redirects to `/thank-you`; fires GA `lead_submitted`, `thank_you_view`

**Save-before-email principle:** Customer response succeeds after step 7. Email and CRM failures are recorded on the lead record but do not block the customer.

---

## Public Entry Points

| Path | Component | Active |
|------|-----------|--------|
| `/request-service` | `RequestServiceForm` | **Yes — primary** |
| `/[city]/contact` | Links to request-service | Yes (redirect, no inline form) |
| `/thank-you` | Confirmation page | Yes |
| `POST /api/request-service` | Route handler | Yes |
| `POST /api/contact` | Route handler | **Legacy — no frontend caller** |

City-specific `/[city]/request-service` URLs 301 to `/request-service?city=...`.

---

## Request Service Form

### Wizard steps

1. **City** — select from city registry
2. **Service** — select from service catalog titles
3. **Problem** — message + urgency + urgency detail
4. **Timing** — preferred day/time windows
5. **Contact** — name, phone, email, address (map-assisted), contact method

### Client-side features

- Google Maps address selection (`AddressMapField`)
- UTM/attribution capture from URL + props (`getAttributionFromWindow`)
- reCAPTCHA v3 token acquisition
- Hidden honeypot field (`honey`)
- GA `form_start` on first interaction

---

## Validation

### Request Service schema (`serviceRequestSchema`)

| Field | Rule |
|-------|------|
| city | enum of registered city slugs |
| firstName, lastName | min 2 chars |
| phone | min 10 chars |
| email | valid email |
| service | enum of catalog service titles |
| message | min 10 chars |
| urgency | enum: "As soon as possible", "This week", "Flexible" |
| urgencyDetail | min 2 chars |
| addressStreet | min 3 chars |
| addressCity | min 2 chars |
| addressProvince | enum of Canadian province codes |
| addressPostalCode | min 6 chars |
| preferredContactMethod | enum: Phone, Email, Either (default Phone) |
| latitude, longitude | optional numbers |
| ctaLocation, sourceUrl, utmSource/Medium/Campaign | optional strings |
| honey | max 0 (must be empty) |
| recaptchaToken | optional string (required in prod when keys set) |

### Legacy contact schema (`contactRequestSchema`)

Simpler: names, phone, email, service, message, optional preferredDay/Time. No address/urgency/UTM. City optional with default.

---

## Anti-Spam

| Mechanism | Field / action | Behavior |
|-----------|----------------|----------|
| Honeypot | `honey` | If filled → return fake success, skip all processing |
| reCAPTCHA v3 | action `contact_form_submit` | Verify via Google siteverify API |
| Min score | `RECAPTCHA_MIN_SCORE` env (default 0.5) | Reject below threshold |
| Production requirement | `VERCEL_ENV === "production"` | Keys required when configured |
| IP forwarding | `remoteip` param | From `x-forwarded-for` / `x-real-ip` |

---

## Lead Data Shape

### Enums

```typescript
type LeadSource = "contact-form" | "website";
type LeadDisposition = "pending" | "added-to-calendar" | "not-added";
type LeadDispositionReason =
  | "customer-no-response"
  | "customer-declined"
  | "service-not-accepted";
type LeadDeliveryStatus = "sent" | "skipped" | "failed";
type WizfieldSyncStatus = "not_attempted" | "synced" | "failed";
type WizfieldPortalAccessStatus =
  | "sent" | "already_sent" | "pending_email" | "email_failed" | "not_requested";
```

### Lead fields

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | Generated at creation |
| city | CitySlug | From form or default |
| source | LeadSource | `"website"` for request-service, `"contact-form"` for legacy API |
| firstName, lastName, phone, email | string | Required |
| service | string | Catalog title |
| message | string | Required |
| preferredDay, preferredTime | string? | Optional |
| address, addressStreet, addressCity, addressProvince, addressPostalCode | string? | Request-service only |
| urgency, urgencyDetail | string? | Request-service only |
| preferredContactMethod | string? | Default "Phone" |
| ctaLocation | string? | CTA attribution |
| sourceUrl | string? | Page URL |
| utmSource, utmMedium, utmCampaign | string? | UTM params (max 120 chars sanitized) |
| createdAt | ISO string | Set at creation |
| latitude, longitude | number? | From map selection |
| nearestHub | CitySlug? | Computed from service area evaluation |
| serviceAreaDistanceKm | number? | Distance to nearest hub |
| inServiceArea | boolean? | Within configured radius |
| emailDeliveryStatus | LeadDeliveryStatus | Updated after notification attempt |
| emailDeliveryNote | string? | Delivery result note |
| wizfieldSyncStatus | WizfieldSyncStatus? | CRM sync result |
| wizfieldCustomerId, wizfieldLeadId | string? | CRM IDs |
| wizfieldPortalAccessStatus | WizfieldPortalAccessStatus? | Portal invite status |
| wizfieldPortalAccessExpiresAt | string? | Portal access expiry |
| wizfieldLastSyncAt | string? | Last sync timestamp |
| wizfieldSyncError | string? | Sync error message |
| disposition | LeadDisposition? | Default pending |
| dispositionReason | LeadDispositionReason? | Required for not-added |
| officeNote | string? | Max 500 chars |
| handledAt, handledBy | string? | Set on disposition |
| bookingDeliveryStatus, bookingDeliveryNote | LeadDeliveryStatus?, string? | **Legacy — not set by current submission code** |

### Storage

- `listLeads()` / `saveLead()` in `lib/cms/storage.ts`
- Encrypted Blob key: `cms/leads.json`
- Sorted newest first by `createdAt`
- Optional city filter on list

---

## Lead Source Handling

| Entry point | `source` value |
|-------------|----------------|
| `POST /api/request-service` | `"website"` |
| `POST /api/contact` | `"contact-form"` |

Display labels: `"Request Service"` for website, `"Contact form"` for contact-form.

---

## UTM and Attribution

### URL parsing

`parseRequestServiceSearchParams()` reads: `utm_source`, `utm_medium`, `utm_campaign`, `cta`, `from` — sanitized to max 120 chars.

### Link builder

`getRequestServiceHref()` sets: `city`, `service`, `problem`, `urgency`, `cta`, `from` (not UTM — UTM comes from page query or client).

### CTA locations (`REQUEST_SERVICE_CTA_LOCATIONS`)

Examples: `header`, `footer`, `city-home`, `city-service-landing`, `service-landing`, `article`, `weather-module`, `mobile-dock`, etc.

### Client capture

`getAttributionFromWindow()` merges props with `window.location.search` UTM params. `sourceUrl` = page href or constructed from `from` path.

---

## CRM Sync (WizField)

**Classification:** GLOBAL SYSTEM (sync pattern); BRAND-SPECIFIC (endpoint path)

| Property | Value |
|----------|-------|
| Config | `WIZFIELD_API_BASE_URL`, `WIZFIELD_INTEGRATION_SECRET` |
| Endpoint | `{baseUrl}/api/integrations/{brand}/request-service` |
| Timeout | 4 seconds |
| Idempotency | `requestId = lead.id` (lead UUID) |
| Failure behavior | Recorded on lead; customer still gets success |
| Not configured | `wizfieldSyncStatus: "not_attempted"` |

**APOLLO GAP — DESIGN DECISION REQUIRED:** Apollo needs its own WizField integration endpoint path.

---

## Notification Behavior

### Configuration (`SiteSettings`)

| Setting | Effect |
|---------|--------|
| `sendLeadEmails === false` | Status: `"skipped"` |
| `BREVO_API_KEY` set | Send via Brevo SMTP API |
| Else | Gmail SMTP via `googleAppPassword` |

### Recipient resolution

`notificationEmail` → fallback `sendingEmail` → `email`

### Reply-To

Customer email address

### Email content differences

| Pipeline | Subject/body |
|----------|-------------|
| Contact form (legacy) | Simpler — no CRM lines, no admin inbox link |
| Request service (website) | Richer — lead ID, CRM sync lines, admin inbox URL, CTA, urgency, address, UTM, attribution |

### Sender name

Uses `settings.businessName` in Brevo payload; SMTP from line uses brand-specific label.

---

## Admin Inbox

### Page features

- City filter dropdown
- Pagination: 20 leads per page
- Summary cards: total, pending, added-to-calendar, not-added, median handling minutes

### Disposition flow

| Action | Result |
|--------|--------|
| Added to Calendar | `disposition: "added-to-calendar"`, sets `handledAt`, `handledBy` |
| Not Added | Requires reason + optional note; sets `disposition: "not-added"` |
| Re-handle guard | Blocked if `handledAt` set OR disposition ≠ pending |

### Disposition reasons

| Value | Label |
|-------|-------|
| `customer-no-response` | Customer did not respond |
| `customer-declined` | Customer declined / did not proceed |
| `service-not-accepted` | Service not accepted / not a job we can take |

### Summary metrics (`summarizeLeads`)

total, pending, addedToCalendar, notAdded, medianHandlingMinutes

---

## SLA Display Logic

### Defined tiers (`getLeadSlaTier`)

| Tier | Threshold (minutes since createdAt) |
|------|-------------------------------------|
| `normal` | ≤ 30 |
| `attention` | ≤ 60 |
| `slow` | ≤ 120 |
| `overdue` | > 120 |

### CSS classes

`getLeadSlaClasses()` returns Tailwind color classes per tier.

### Implementation status

**SLA tier helpers exist in `lib/leads/handling.ts` but are NOT rendered in the lead inbox UI.** Median handling time IS shown in summary. Document as implemented-but-unwired.

---

## Office Checklist ↔ Leads

Office daily checklist includes manual tasks (not auto-linked to lead records):

- `review-new-overnight-leads`
- `review-yesterdays-unresolved-leads`
- `check-office-inbox`

These are checkbox completions stored in office daily state.

---

## Admin Lead Permissions

| Role | Leads access |
|------|-------------|
| admin | Full via `requireLeadsAccess()` |
| office | Full via `requireLeadsAccess()` |

Both roles can view inbox and update disposition.

---

## Analytics Events

| Event | Trigger |
|-------|---------|
| `form_start` | First form interaction |
| `lead_submitted` | Successful submission |
| `thank_you_view` | Thank-you page load |
| `cta_click` | CTA with location param |
| `phone_click` | Phone link click |

GA loads with `send_page_view: false`; manual page views via tracker on route change.

---

## Service Area Evaluation

On request-service submission:

- `evaluateServiceArea()` computes nearest hub, distance, in-service-area flag
- Uses city registry coordinates and configured service radius
- Results stored on lead record

**Classification:** GLOBAL SYSTEM (evaluation logic); MARKET-SPECIFIC (city coordinates, radius)

---

## Known Gaps / Legacy

1. **`POST /api/contact`** fully implemented but no React component posts to it
2. **`citySupportsContactForm()`** in cities.ts unused in UI
3. **SLA tiers** defined but not shown in inbox UI
4. **`bookingDeliveryStatus`** legacy field not set by current code
5. **Double-submit** creates two leads (no client-side dedup beyond reCAPTCHA)
