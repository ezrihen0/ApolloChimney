# 09 — Apollo Implementation Runbook

Future execution sequence for Apollo Ontario implementation. **Do not execute without owner approval at each phase gate.**

Reference: [07_APOLLO_ONTARIO_ADAPTER.md](./07_APOLLO_ONTARIO_ADAPTER.md), [08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md](./08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md)

---

## Phase Gate Rule

Each phase requires **owner approval** before proceeding. Do not perform one massive uncontrolled rewrite.

```
Phase N complete → Owner review → Approval → Phase N+1 begins
```

---

## Phase 1 — Repository Inventory

**Owner:** Technical lead + owner

**Objective:** Compare Apollo current codebase against GLOBAL SOT.

### Inputs

- Apollo repository (current state)
- GLOBAL SOT files 01–06
- [08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md](./08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md)

### Tasks

1. Clone/open Apollo repository
2. Document Apollo current stack version (Next.js, React, TS)
3. Map Apollo existing routes against GLOBAL routing pattern
4. Identify which GLOBAL modules already exist in Apollo
5. Identify Apollo-specific code not in GLOBAL SOT
6. List all env vars in Apollo vs `.env.example` from Phoenix
7. Check for Phoenix/Alberta leakage already in Apollo

### Outputs

- Apollo repository inventory document
- File-by-file comparison notes
- List of Apollo divergences from GLOBAL SOT

### Approval checkpoint

Owner confirms inventory is accurate and complete.

---

## Phase 2 — Architecture Gap Report

**Owner:** Technical lead

**Objective:** Classify every GLOBAL SOT component for Apollo.

### Categories

| Category | Meaning |
|----------|---------|
| **Already compatible** | Apollo matches GLOBAL pattern — no change |
| **Needs adaptation** | Pattern exists but requires Ontario/Apollo config |
| **Missing** | Not in Apollo — must add from GLOBAL SOT |
| **Conflicting** | Apollo has different approach — resolve before proceeding |
| **Must not migrate** | Alberta content, Phoenix branding, secrets |

### Tasks

1. Walk through change matrix (file 08) row by row
2. Assign each row to a category
3. Flag all **APOLLO GAP — DESIGN DECISION REQUIRED** items
4. Flag all **ONTARIO VERIFICATION REQUIRED** items
5. Estimate effort per category (S/M/L)
6. Identify critical path dependencies

### Outputs

- Gap report with categorized items
- Design decision list for owner
- Ontario verification backlog
- Recommended phase ordering adjustments

### Approval checkpoint

Owner approves gap report and resolves design decisions.

---

## Phase 3 — Core Platform

**Owner:** Developer

**Objective:** Align Apollo platform foundation with GLOBAL SOT — **only if gaps found in Phase 2.**

Skip this phase if Apollo already matches GLOBAL platform patterns.

### Tasks (conditional)

1. Align Next.js/React/TS versions if diverged
2. Implement or align `src/proxy.ts` edge pattern
3. Implement or align `src/lib/` module structure
4. Implement or align CMS storage layer (Blob + encryption)
5. Implement or align auth module (HMAC cookie + roles)
6. Verify build passes

### Outputs

- Core platform aligned with GLOBAL SOT
- Build green

### Approval checkpoint

Owner confirms platform foundation matches GLOBAL SOT.

---

## Phase 4 — Apollo Identity

**Owner:** Developer + owner (brand approval)

**Objective:** Replace all Phoenix brand identity with Apollo.

### Tasks

1. Set Apollo business name, legal name, phone, email in CMS defaults
2. Configure `NEXT_PUBLIC_SITE_URL` to Apollo domain
3. Rename session cookie and rate-limit store key
4. Generate new auth credentials (admin + office)
5. Generate new `ADMIN_SESSION_SECRET`
6. Update health endpoint service id
7. Replace logo, favicon, manifest, brand images
8. Update email sender names and templates
9. Rewrite AI system prompt for Apollo/Ontario
10. Update OG/Twitter default branding

### Outputs

- No Phoenix branding in code or config
- New security credentials (not committed)
- Apollo `.env.example` updated

### Approval checkpoint

Owner verifies brand identity is correct. Grep confirms no "phoenix" in public-facing code.

---

## Phase 5 — Ontario Geography

**Owner:** Developer + owner (city selection)

**Objective:** Replace Alberta city registry with Ontario hubs.

### Tasks

1. **Owner decision:** Select Ontario hub cities and launch stages
2. Rewrite `lib/cities.ts` with Ontario definitions
3. Set Apollo default city slug
4. Configure ECCC weather IDs for Ontario cities
5. Update map embed URLs
6. Build Ontario serviceAreas lists per hub
7. Rewrite weatherContext and regulationContext (mark unverified claims)
8. Update legacy redirects to Apollo default city
9. Update maps referrer allowlist
10. Replace `America/Edmonton` with Eastern Ontario timezone

### Outputs

- Ontario city registry live
- No Alberta city slugs in codebase
- Timezone configured for Eastern Ontario

### Approval checkpoint

Owner confirms city selection and timezone. Grep confirms no Alberta cities.

---

## Phase 6 — Services

**Owner:** Developer + owner (catalog validation)

**Objective:** Validate and configure Apollo service catalog.

### Tasks

1. **Owner decision:** Confirm Apollo service families and slugs
2. Update `service-taxonomy.ts` if catalog differs
3. Rewrite `serviceLandingPages` content for Ontario
4. Update service catalog titles for request-service form
5. Mark all regulatory FAQ claims **ONTARIO VERIFICATION REQUIRED**
6. Update internal link sets for Ontario URL graph
7. Verify province and city service routes render

### Outputs

- Apollo service catalog configured
- Service landing content drafted (unverified claims marked)

### Approval checkpoint

Owner validates service catalog and approves landing page copy for verified claims only.

---

## Phase 7 — Leads / Admin

**Owner:** Developer

**Objective:** Configure lead pipeline and admin for Apollo.

### Tasks

1. Configure new Vercel Blob store (empty leads/settings)
2. Set Apollo notification email addresses
3. Configure Brevo or Gmail for Apollo sender domain
4. Register reCAPTCHA for Apollo domain
5. Configure WizField endpoint (if applicable — **APOLLO GAP**)
6. Verify request-service form with Ontario cities/services
7. Test save-before-email pipeline end-to-end
8. Verify admin/office login and ACL
9. Verify leads inbox and disposition
10. Verify office daily dashboard
11. Verify storage health banner

### Outputs

- Lead submission works on staging
- Admin inbox receives and dispositions leads
- Office role access verified

### Approval checkpoint

Owner tests lead submission and admin workflow on staging.

---

## Phase 8 — SEO

**Owner:** Developer

**Objective:** Configure SEO engine for Apollo Ontario.

### Tasks

1. Verify canonical URLs use Apollo domain
2. Verify sitemap generates Ontario routes only
3. Verify robots.txt with Apollo domain
4. Configure LocalBusiness schema with Apollo address
5. Set GSC verification tag
6. Configure GA4 property
7. Verify OG/Twitter images with Apollo branding
8. Verify RSS feed
9. Verify noindex on request-service and thank-you
10. Verify internal links resolve correctly
11. Run sitemap audit for broken URLs

### Outputs

- SEO infrastructure verified on staging
- GSC and GA4 configured

### Approval checkpoint

Owner reviews sitemap and sample page metadata/schema.

---

## Phase 9 — Content

**Owner:** Owner + editorial team

**Objective:** Begin Ontario content program — **not Alberta clone.**

### Tasks

1. Set up Ontario article source directory in Apollo repo
2. Define initial Ontario article priority list (owner)
3. Research first articles against Ontario authoritative sources
4. Owner approval workflow (STATUS: APPROVED gate)
5. Import approved articles into CMS
6. Run quality gates and overlap checker
7. Publish first articles when instructed
8. Begin service landing content verification (remove ONTARIO VERIFICATION REQUIRED markers as verified)

### Outputs

- Ontario article research program active
- First approved articles published (when ready)
- No Alberta content in CMS

### Approval checkpoint

Owner approves each article before publish. No bulk publishing.

---

## Phase 10 — Analytics

**Owner:** Developer + owner

**Objective:** Configure analytics and conversion tracking.

### Tasks

1. Configure GA4 measurement ID
2. Configure GA gateway path (if using Cloudflare)
3. Verify page view tracking on route change
4. Verify conversion events: form_start, lead_submitted, thank_you_view
5. Verify CTA and phone click events
6. Verify Vercel Analytics excludes admin
7. Set up GA4 conversion goals for lead_submitted
8. Verify admin paths do not pollute analytics

### Outputs

- Analytics firing on staging
- Conversion funnel visible in GA4

### Approval checkpoint

Owner verifies events in GA4 real-time view.

---

## Phase 11 — Production QA

**Owner:** Developer + owner

**Objective:** Full validation before production deploy.

### Tasks

1. Run [10_APOLLO_ACCEPTANCE_CHECKLIST.md](./10_APOLLO_ACCEPTANCE_CHECKLIST.md) completely
2. Grep for Phoenix/Alberta leakage
3. Test all admin roles on staging
4. Test lead pipeline on staging
5. Test mobile admin publish flow
6. Verify Blob storage healthy (not local-fallback)
7. Verify all crons configured in Vercel
8. Verify health endpoint on staging
9. Check for broken links
10. Review all pages with regulatory content for verification status

### Outputs

- Completed acceptance checklist
- All critical items pass

### Approval checkpoint

Owner signs off on acceptance checklist.

---

## Phase 12 — Deployment

**Owner:** Developer + owner

**Objective:** Production launch.

### Tasks

1. Configure all production env vars in Vercel (never commit secrets)
2. Connect Apollo production domain
3. Configure DNS and HTTPS
4. Deploy to production
5. Verify health endpoint on production
6. Verify Blob storage mode is `blob` (healthy)
7. Submit sitemap to GSC
8. Verify crons running (check after first scheduled run)
9. Monitor first 24 hours: leads, errors, analytics
10. Document rollback procedure

### Rollback plan

1. Vercel instant rollback to prior deployment for code issues
2. Blob data persists — CMS not rolled back with code
3. DNS revert if domain misconfigured
4. Session secret rotation plan documented before deploy

### Outputs

- Apollo live on production domain
- Health endpoint green
- GSC sitemap submitted

### Approval checkpoint

Owner confirms production launch successful.

---

## Dependency Graph

```mermaid
flowchart TD
  P1[Phase 1 Inventory]
  P2[Phase 2 Gap Report]
  P3[Phase 3 Core Platform]
  P4[Phase 4 Identity]
  P5[Phase 5 Geography]
  P6[Phase 6 Services]
  P7[Phase 7 Leads Admin]
  P8[Phase 8 SEO]
  P9[Phase 9 Content]
  P10[Phase 10 Analytics]
  P11[Phase 11 QA]
  P12[Phase 12 Deploy]

  P1 --> P2
  P2 --> P3
  P2 --> P4
  P3 --> P4
  P4 --> P5
  P5 --> P6
  P6 --> P7
  P4 --> P7
  P5 --> P8
  P6 --> P8
  P7 --> P11
  P8 --> P11
  P9 --> P11
  P10 --> P11
  P7 --> P10
  P8 --> P10
  P11 --> P12
```

Phases 3 may be skipped if Apollo already compatible. Phase 9 (content) runs in parallel with phases 7–10 after Phase 6.

---

## What This Runbook Does NOT Do

- Does not implement anything (documentation only)
- Does not modify Phoenix production code
- Does not assume Apollo repository state
- Does not auto-approve any phase
- Does not clone Alberta content
