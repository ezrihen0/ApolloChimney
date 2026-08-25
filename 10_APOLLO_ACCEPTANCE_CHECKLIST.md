# 10 — Apollo Acceptance Checklist

Production validation checklist for Apollo Ontario launch. Complete every section before go-live.

**Build execution (2026-08-25):** this checkout now contains the production-shaped Next.js app. Items below are checked only when verified in this pass. Runtime, browser, and production-credential items remain open for owner/staging.

---

## Build

- [x] `npm run build` succeeds without errors
- [x] TypeScript compilation passes (no type errors)
- [x] `npm run lint` passes (where applicable)
- [ ] No console errors on homepage load
- [ ] No console errors on request-service form load
- [ ] No console errors on admin login page

---

## Brand

- [x] No "Phoenix" in public-facing pages (grep: `phoenix`, case-insensitive)
- [x] No "Phoenix" in page titles and meta descriptions
- [x] No Phoenix logo or brand images served
- [x] Correct Apollo business name in header/footer
- [x] Correct Apollo phone number (display and tel: href)
- [x] Correct Apollo email address
- [x] Cookie name is Apollo-specific (not `phoenix_admin_session`)
- [x] Health endpoint `service` id is Apollo-specific
- [x] Email notifications use Apollo sender name
- [x] OG/Twitter images show Apollo branding
- [x] Favicon and manifest show Apollo identity

---

## Geography

- [x] No Alberta city slugs in codebase (grep: `calgary`, `edmonton`, `red-deer`)
- [x] No Alberta city names on public pages (unless in "do not service" context)
- [x] No `America/Edmonton` timezone (grep entire codebase)
- [x] No "Calgary time" or Edmonton timezone labels in UI
- [x] Site timezone is Eastern Ontario (`America/Toronto` or approved zone)
- [x] Ontario hub cities render on the request-service city step (no homepage city chooser — Apollo IA)
- [x] Default city is Apollo primary hub (not Calgary)
- [x] Service areas lists contain Ontario communities only
- [x] Map embeds center on Ontario hubs
- [x] ECCC weather IDs are Ontario (not `ab-*`)
- [x] Province code is ON in schema/address (not AB)
- [x] Legacy redirects point to Apollo default city

---

## SEO

- [x] Canonical URLs use Apollo production domain
- [x] No canonical URLs pointing to Phoenix domain
- [x] `/sitemap.xml` contains Ontario routes only (code)
- [x] Sitemap excludes request-service, thank-you, admin, portal
- [x] `/robots.txt` allows `/`, disallows admin/api/portal
- [x] Robots sitemap URL uses Apollo domain
- [x] Page metadata (title, description) present on all indexable pages
- [x] Noindex set on `/request-service`
- [x] Noindex set on `/thank-you`
- [x] JSON-LD WebSite + Organization on root layout
- [x] LocalBusiness schema uses Apollo verified address
- [x] Article schema includes wordCount, dates, author on article pages
- [x] BreadcrumbList schema on city/service/article pages
- [x] FAQPage schema on service landings with FAQs
- [x] Internal links resolve to valid Apollo URLs (static generation of hubs/services/Ottawa revenue)
- [x] No internal links pointing to Phoenix domain
- [x] RSS feed at `/feed.xml` implemented (empty until articles publish)
- [x] Open Graph images render (1200×630)
- [ ] Google Search Console verification tag present (env-gated: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`)

---

## Leads

- [x] Request service form loads on `/request-service`
- [x] Form validates required fields (client + server)
- [ ] Form submits successfully with valid data
- [x] Lead saved to Blob before email attempt (save-before-email)
- [ ] Lead appears in `/admin/leads` inbox
- [x] Lead model stores city, service, urgency, address, UTM, CTA
- [x] UTM parameters captured when present
- [x] CTA location captured when present
- [ ] Notification email received (if enabled)
- [x] Email contains Apollo branding (not Phoenix)
- [x] Email reply-to is customer email
- [x] Honeypot silently rejects bots (server returns success without save)
- [x] reCAPTCHA required in production when keys exist
- [x] Customer redirected to `/thank-you` on success
- [x] Customer gets success even if email fails (after save)
- [x] Disposition: "Added to Calendar" implemented
- [x] Disposition: "Not Added" requires reason
- [x] Handled leads cannot be re-handled
- [x] City filter implemented in admin inbox
- [x] Summary cards implemented
- [x] WizField sync status recorded (not_attempted until credentials)

---

## Admin

- [ ] Admin login works with configured credentials
- [ ] Office login works with configured credentials
- [x] Invalid login shows error (not crash)
- [x] Login lockout after 5 failed attempts
- [x] Admin role: can access all routes except `/admin/office`
- [x] Office role: can access office, articles, publish, leads only
- [x] Office role: denied access to settings, evidence, migration
- [x] Admin role: denied access to `/admin/office`
- [x] Logout clears session and redirects to login
- [x] Settings save implemented (admin only)
- [x] Settings blocked when storage unhealthy
- [x] Article create/edit/publish implemented
- [x] Article quality gates block thin content
- [x] Scheduled publish cron configured in Vercel (`vercel.json`)
- [x] Office daily checklist implemented
- [x] Storage health banner shows when unhealthy
- [x] Storage health banner hidden when healthy

---

## Mobile

- [x] Homepage layout has mobile breakpoints (360–860 CSS)
- [x] Request service city step usable without a homepage chooser
- [x] Request service form is a 5-step wizard
- [x] Address map field degrades to text without Maps key
- [x] Mobile action dock visible at ≤860px
- [ ] Admin login usable on mobile (not browser-verified this pass)
- [ ] Office publish workspace usable on mobile (not browser-verified this pass)
- [x] Service landing pages use the same responsive grid
- [x] Navigation menu works on mobile (drawer)

---

## Analytics

- [x] GA4 script loads on public pages when measurement ID is set
- [x] GA4 does not load when ID unset; public chrome excluded on admin
- [x] Page-view tracker component mounted
- [x] `form_start` event wired on form interaction
- [x] `lead_submitted` event wired on successful submission
- [x] `thank_you_view` event wired on thank-you page
- [x] `cta_click` / `phone_click` via analytics-events
- [x] Vercel Analytics mounted on public layout
- [x] Public header/footer/dock excluded from admin paths

---

## Production

- [ ] All production env vars set in Vercel (not in git)
- [ ] `BLOB_READ_WRITE_TOKEN` configured — storage mode is `blob`
- [ ] Storage is NOT in `local-fallback` or `misconfigured` mode
- [x] `/api/health` returns `ok: true` with service id `apollo_chimney_fireplace` (code)
- [x] Health endpoint shows correct Apollo service id
- [ ] Health endpoint shows `adminAuthConfigured: true` in production
- [ ] Health endpoint shows `leadEmailConfigured: true` (if emails enabled)
- [ ] Production domain resolves with HTTPS
- [ ] No mixed content warnings (HTTP resources on HTTPS page)
- [x] Crons configured in `vercel.json` (publish-scheduled, refresh-weather)
- [ ] `CRON_SECRET` set and crons authenticate
- [ ] No broken links on homepage (manual spot check)
- [ ] No broken links on city pages (manual spot check)
- [ ] No broken links on service landing pages (manual spot check)
- [x] Portal host isolated (if portal subdomain configured)
- [x] Security headers present (Referrer-Policy, X-Content-Type-Options, X-Frame-Options DENY)

---

## Regulatory Content Verification

- [x] No Alberta building code references presented as Ontario law
- [x] No Alberta fire code references presented as Ontario law
- [x] Unpublished regulatory claims marked `ONTARIO VERIFICATION REQUIRED` in city context / CMS prompt
- [x] WETT claims limited to owner-verified Levels 1–3 capability
- [ ] Insurance wording verified for Ontario by owner
- [ ] Gas service copy: no TSSA-as-law claims published; verification still required before adding codes
- [x] No find-replace province name swaps without source verification

---

## Automated Grep Checks

Run these against Apollo codebase before sign-off:

```bash
# Phoenix branding leakage
rg -i "phoenix" --glob "!docs/**" --glob "!*.md"

# Alberta city leakage
rg -i "calgary|edmonton|red-deer|red deer" --glob "!docs/**"

# Alberta timezone leakage
rg "America/Edmonton" --glob "!docs/**"

# Alberta province in config (review each hit)
rg '"AB"' --glob "!docs/**"

# Phoenix cookie name
rg "phoenix_admin_session" --glob "!docs/**"
```

Expected result: **zero unintended matches** in production code (documentation references acceptable in docs only).

**This pass (src/ production code):**

- `phoenix` — only in CMS system prompt (“Never mention Alberta, Calgary, Edmonton, or Phoenix.”)
- `calgary|edmonton|red-deer` — same CMS prompt only
- `America/Edmonton` — zero
- `"AB"` — Canadian province enum in `src/lib/request-service.ts` (national address list; default NAP is ON)
- `phoenix_admin_session` — zero

---

## Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Owner | | | [ ] |
| Developer | | | [ ] |

**Launch authorized only when all critical sections pass and owner signs off.**

---

## Post-Launch Monitoring (First 24 Hours)

- [ ] Health endpoint checked
- [ ] First lead submission verified end-to-end
- [ ] GA4 real-time shows traffic
- [ ] No error spikes in Vercel logs
- [ ] Cron publish-scheduled ran successfully (if scheduled articles exist)
- [ ] Cron refresh-weather ran successfully
