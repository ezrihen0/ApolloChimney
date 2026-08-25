# Apollo Legacy URL Migration

Alpha phase: 0 - Discovery  
Legacy site: https://fireplacerepairottawa.ca/  
Sitemap status: `robots.txt` points to `/sitemap_index.xml`, but that endpoint currently returns HTTP 500.

## Migration Principles

- Preserve meaningful existing search equity with direct, intent-matched destinations.
- Do not mass redirect unrelated legacy pages to the homepage.
- Do not create redirect chains.
- Prefer one permanent 301 from each legacy URL to its final canonical URL.
- Do not preserve weak legacy copy just because a URL existed.
- Do not keep unsupported services, claims, or Quebec/Gatineau targeting for SEO reasons.
- If electric fireplace repair is not approved by the owner, remove that URL cleanly rather than pretending Apollo offers it.
- Treat this redirect map as approved architecture. Alpha 2 and Alpha 3 may scaffold the app, but redirect destinations should not be changed without a new migration review.

## Discovered URL Source

The following published pages were returned by the WordPress REST API endpoint:

`https://fireplacerepairottawa.ca/wp-json/wp/v2/pages?per_page=100&_fields=link,slug,title,modified,status`

No published posts were returned by:

`https://fireplacerepairottawa.ca/wp-json/wp/v2/posts?per_page=100&_fields=link,slug,title,modified,status`

## Primary Migration Map

| Current URL | Page purpose | Action | New destination | Canonical strategy | Redirect requirement |
| --- | --- | --- | --- | --- | --- |
| `https://fireplacerepairottawa.ca/` | Homepage for chimney and fireplace repair in Ottawa. | Replace in place. | `/` | Canonical to `/`. | No redirect unless domain or trailing URL normalization requires it. |
| `https://fireplacerepairottawa.ca/about/` | About/business overview. | Replace. | `/about` | Canonical to `/about`. | 301 `/about/` to `/about` if the new app uses no trailing slash. |
| `https://fireplacerepairottawa.ca/contact/` | Contact form, phone, email, address, hours. | Replace. | `/contact` | Canonical to `/contact`. | 301 `/contact/` to `/contact` if the new app uses no trailing slash. |
| `https://fireplacerepairottawa.ca/gas-fireplace-repairs/` | Gas fireplace repair commercial service page. | Redirect to new high-intent landing. | `/ottawa/gas-fireplace-repair` | Canonical to `/ottawa/gas-fireplace-repair`. | 301 required. |
| `https://fireplacerepairottawa.ca/wood-burning-fireplace-repairs/` | Wood-burning fireplace repair service page. | Replace with cleaner service-family page. | `/services/wood-burning-fireplace-repair` | Canonical to `/services/wood-burning-fireplace-repair`. | 301 required. |
| `https://fireplacerepairottawa.ca/electric-fireplace-repairs/` | Electric fireplace repair service page. | Owner decision required. | If approved: `/services/electric-fireplace-repair`. If rejected: no replacement page. | If approved, canonical to the approved service page. If rejected, no canonical because page is removed. | If approved, 301 required. If rejected, return 410 Gone rather than redirecting to an unrelated page. |
| `https://fireplacerepairottawa.ca/venting-chimney-repairs/` | Venting, chimney repair, cap, flashing, blockage, draft, leak content. | Redirect to new chimney repair landing. | `/ottawa/chimney-repair` | Canonical to `/ottawa/chimney-repair`. | 301 required. |
| `https://fireplacerepairottawa.ca/wett-inspection/` | WETT inspection commercial service page. | Redirect to new WETT landing. | `/ottawa/wett-inspection` | Canonical to `/ottawa/wett-inspection`. | 301 required. |

## URL-Specific Notes

### `/`

The legacy homepage has the most brand and service breadth but weak content quality. The new homepage should replace it with an Ottawa-region commercial homepage that immediately answers who Apollo is, what services are offered, where service is available, and how to request service.

Do not copy:

- General housekeeping comparisons
- Carpet, oven, upholstery, fridge, tenant cleaning references
- Unsupported trust claims
- Discount claims
- Generic filler

### `/about/`

The legacy about page contains useful positioning themes: warmth, safety, local service, craftsmanship, and chimney/fireplace specialization. It also contains unsupported claims and unrelated hardscaping language.

The new `/about` should be concise and proof-led. Publish address, licensing, insurance, reviews, and experience claims only after owner verification.

### `/contact/`

The legacy contact page contains phone, email, address, and hours. All are owner-verification items.

The new `/contact` should:

- Provide simple contact form.
- Include a call CTA.
- Capture attribution/source URL where possible.
- Avoid unverified address/hours in public content and schema.
- Route successful submissions to `/thank-you`.

### `/gas-fireplace-repairs/`

This is the strongest legacy commercial page and should transfer search intent to `/ottawa/gas-fireplace-repair`.

Useful legacy topics to rewrite:

- Pilot light failure
- Thermocouple / thermopile replacement
- Ignition system repair
- Gas valve issues
- Burner cleaning
- Flame height or color problems
- Glass/gasket issues
- Blower/fan repair
- Remote/wall switch repair
- Venting and combustion concerns

Do not copy unsupported claims such as certified technicians, 24-hour emergency service, all models, or free estimates.

### `/wood-burning-fireplace-repairs/`

This URL has meaningful solid-fuel intent but is not listed as a Tier 1 Alpha revenue page. It should not be thrown away.

Recommended destination: `/services/wood-burning-fireplace-repair`, a service-family page that can support future location combinations if search and lead data justify expansion.

Useful legacy topics to rewrite:

- Firebox cracks
- Refractory / firebrick repair
- Damper repair
- Smoke and draft problems
- Smoke chamber repair
- Chimney liner repair
- Ash dump repair
- Creosote and sweep relevance
- Crown and leak connections

### `/electric-fireplace-repairs/`

This URL is a business decision, not an automatic migration.

If the owner confirms electric fireplace repair is an active service:

- Create `/services/electric-fireplace-repair`.
- Rewrite the page narrowly around electric fireplace diagnostics, heaters, blowers, flame effect, controls, wiring, and safety.
- 301 the legacy URL to the new URL.

If the owner rejects electric fireplace repair:

- Do not publish an electric fireplace page.
- Do not include electric fireplace repair in navigation, forms, schema, sitemap, or internal links.
- Return 410 Gone for `/electric-fireplace-repairs/`.

### `/venting-chimney-repairs/`

This URL blends chimney repair, venting, masonry, leaks, caps, flashing, blockages, and safety. The best Alpha destination is `/ottawa/chimney-repair`, with internal links to `/ottawa/chimney-leak-repair`, `/ottawa/chimney-cleaning`, and future venting-specific sections as needed.

Useful legacy topics to rewrite:

- Flue repair
- Cap replacement
- Flashing repair
- Vent pipe repair
- Blockage removal
- Draft correction
- Backdraft / carbon monoxide risk
- Smoke leakage
- Water leak repair
- Firestop or fire barrier restoration

### `/wett-inspection/`

This URL maps cleanly to `/ottawa/wett-inspection`.

Useful legacy topics to rewrite:

- Real estate and insurance contexts
- Level 1 visual inspection
- Level 2 technical inspection
- Level 3 invasive inspection
- Clearance to combustibles
- Floor protection
- Flue/liner integrity
- Report expectations

Do not publish WETT credential claims until owner provides certification proof and approved wording.

## Secondary URL Handling

If the old WordPress site generated these variants, handle them directly:

- Trailing slash and non-trailing slash variants.
- HTTP to HTTPS.
- `www` to non-`www`, or the owner-approved canonical host.
- Uppercase/lowercase accidental variants if server logs show traffic.
- WordPress attachment/media URLs only if they have search traffic or backlinks; otherwise allow 404/410.

Do not redirect:

- Admin URLs.
- WordPress API URLs.
- Feed URLs unless the new site intentionally replaces them.
- Search result pages.
- Tag/category archives with no meaningful replacement.
- Irrelevant service terms into chimney/fireplace pages.

## Redirect Implementation Requirements

When the new Next.js app is approved:

1. Choose final canonical host and set `NEXT_PUBLIC_SITE_URL`.
2. Configure `next.config.ts` permanent redirects for the legacy URLs.
3. Keep redirects one hop only.
4. Test each legacy URL with a crawler or redirect checker.
5. Verify final canonical tags on destination pages.
6. Verify sitemap contains destination URLs only, not redirected URLs.
7. Verify `/thank-you`, `/admin`, `/api`, and non-public pages are excluded from sitemap.
8. Submit new sitemap in Search Console after launch.

Alpha 2/3 note: preserve these mappings in architecture. Full production redirect activation belongs to Alpha 7 after page approval, canonical verification, and domain readiness.

## Proposed Alpha Redirect Rules

Recommended conceptual redirect rules:

```txt
/about/ -> /about
/contact/ -> /contact
/gas-fireplace-repairs/ -> /ottawa/gas-fireplace-repair
/wood-burning-fireplace-repairs/ -> /services/wood-burning-fireplace-repair
/venting-chimney-repairs/ -> /ottawa/chimney-repair
/wett-inspection/ -> /ottawa/wett-inspection
```

Conditional electric fireplace rule:

```txt
If approved:
/electric-fireplace-repairs/ -> /services/electric-fireplace-repair

If rejected:
/electric-fireplace-repairs/ -> 410 Gone
```

## Open Items For Launch

- Confirm final production domain: keep `fireplacerepairottawa.ca` or use another Apollo domain.
- Confirm trailing-slash policy.
- Confirm whether electric fireplace repair remains a service.
- Pull Search Console and analytics data, if available, before final launch redirects.
- Review server logs/backlinks for hidden WordPress URLs not visible through the REST API.
