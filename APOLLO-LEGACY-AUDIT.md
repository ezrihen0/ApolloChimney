# Apollo Legacy Audit

Alpha phase: 0 - Discovery  
Legacy site: https://fireplacerepairottawa.ca/  
Technical source: `PHOENIX-WEBSITE-TECHNICAL-SOT.md`  
Prepared for: Apollo Chimney & Fireplace

## Executive Summary

The current Apollo site is a small WordPress site with eight published pages and no published blog posts detected through the WordPress REST API. It contains useful business signals around chimney, fireplace, gas fireplace, wood-burning fireplace, venting, masonry, leak, and WETT work, but the public copy is weak, repetitive, and frequently drifts into unrelated home-service topics.

Alpha should not reuse the legacy prose. The legacy site should be treated as a factual/business inventory only. All new public content should be rewritten around Apollo as a specialist Ottawa-area chimney, fireplace, gas fireplace, wood-burning, WETT, masonry, leak, and venting company.

The Yoast sitemap advertised in `robots.txt` currently returns HTTP 500, so the URL inventory below is based on the WordPress REST API, direct page fetches, and indexed search results.

## Repository Inspection

The current workspace `c:\Users\edenz\Projects\Apollofireplace` contains the Phoenix technical SOT only. It is not an initialized Apollo application repository.

The target GitHub repository `ezrihen0/ApolloChimney` exists but appears empty: no application code, no commits, and no inspectable route/component structure. Alpha 1 architecture is therefore a planned architecture based on the Phoenix engine and Apollo business audit, not a refactor of existing Apollo code.

## Legacy URL Inventory

Published WordPress pages detected:

| Legacy URL | Page purpose | Notes |
| --- | --- | --- |
| `/` | Homepage | Broad service overview, service-area list, trust claims, CTA sections. |
| `/about/` | About page | Business positioning, broad service list, trust claims. |
| `/contact/` | Contact page | Contact form, phone, email, address, hours. |
| `/gas-fireplace-repairs/` | Gas fireplace repair service page | Strongest useful problem list. |
| `/wood-burning-fireplace-repairs/` | Wood-burning fireplace repair service page | Useful solid-fuel/firebox/draft terminology. |
| `/electric-fireplace-repairs/` | Electric fireplace repair service page | Owner decision required; not a default Alpha primary service. |
| `/venting-chimney-repairs/` | Venting and chimney repair service page | Useful chimney, venting, cap, flashing, draft, leak terminology. |
| `/wett-inspection/` | WETT inspection service page | Useful WETT topic structure, but certification claims require confirmation. |

No published posts were returned by `wp-json/wp/v2/posts`.

## Business Identity Signals

Observed brand names:

- `Apolo Chimney & Fireplace`
- `Apollo Chimney & Fireplace Services`
- `Apollo Chimney & Fireplace`

Alpha should standardize the brand as `Apollo Chimney & Fireplace` unless the owner confirms a different legal or trade name.

Observed contact information:

- Phone: `613.519.1344`
- Email: `contact@fireplacerepairottawa.ca`
- Address: `1338 Wellington St. W Unit 10, Ottawa, ON K1Y 3B7`
- Hours: `Monday - Sunday | 7am - 8pm`

These are legacy claims and must be owner-verified before publication or schema use.

## Existing Service Inventory

Useful services and service language to carry forward as business reference:

- Gas fireplace repair
- Gas fireplace maintenance / annual servicing
- Pilot light repair or replacement
- Thermocouple and thermopile replacement
- Ignition system repair
- Gas valve replacement
- Burner cleaning and repair
- Flame height or flame color issues
- Gas log repositioning / replacement
- Glass panel repair or replacement
- Gasket and seal replacement
- Fan or blower repair
- Remote control or wall switch repair
- Wood-burning fireplace repair
- Firebox crack repair
- Masonry repair: brick, mortar, refractory panels
- Damper repair or replacement
- Smoke chamber repair
- Chimney liner repair or replacement
- Ash dump repair
- Smoke spill / draft issue diagnosis
- Chimney crown repair or sealing
- Chimney flue repair
- Chimney cap replacement
- Chimney flashing repair
- Vent pipe repair or replacement
- Blockage removal
- Draft correction
- Carbon monoxide backdraft diagnosis
- Water leak repair around chimney
- Firestop or fire barrier restoration
- Chimney sweeping / cleaning
- Chimney inspection
- Waterproofing
- WETT inspection

Services requiring owner decision or exclusion:

- Electric fireplace repair: mark as owner decision required before making it a primary service.
- Fireplace installation / gas conversions / pellet units / showroom language: verify scope before publishing.
- Roofing, gutters, shingles, concrete driveways, patios, walkways, HVAC, air conditioning, humidifiers, duct cleaning, carpet cleaning, oven cleaning, general housekeeping, moving appliances: exclude from Alpha unless owner explicitly approves a future service expansion.

## Existing Service Areas

Legacy service-area list:

- Kanata
- Nepean
- Orleans
- Barrhaven
- Carleton Place
- Arnprior
- Smiths Falls
- Kemptville
- Rockland
- Almonte
- Stittsville
- Russell
- Embrun
- Winchester

Alpha primary hubs from directive:

- Ottawa
- Kanata
- Barrhaven
- Orleans
- Stittsville
- Manotick

Notes:

- Manotick is an Alpha hub even though it was not observed in the legacy list.
- Nepean and other surrounding communities can be service coverage but should not automatically receive indexed Alpha landing pages.
- The legacy site uses broad language such as `National Capital Region`; Alpha must avoid Quebec/Gatineau SEO and should phrase coverage as Ottawa and surrounding Ontario communities.

## Useful Problem Lists

Gas fireplace problems:

- Pilot light will not stay lit
- Unresponsive switch or remote
- Weak, ghosting, or incorrect flame
- Soot buildup on glass or logs
- Poor combustion
- Venting or airflow concerns
- Gas leak diagnosis
- Worn thermocouple / thermopile
- Ignition system failure
- Gas valve failure
- Blower or fan failure

Wood-burning fireplace and solid-fuel problems:

- Cracked firebox or refractory panels
- Loose firebrick or failing mortar
- Stuck or failed damper
- Smoke entering the room
- Draft issues
- Creosote buildup
- Foul odors
- Moisture intrusion
- Chimney liner damage
- Smoke chamber deterioration
- Crown damage

Chimney, masonry, leak, and venting problems:

- Cracked brick or mortar
- Loose cement joints
- Damaged crown
- Missing or failed cap
- Failed flashing
- Water around the chimney
- Damp patches near the fireplace or ceiling
- White staining / moisture penetration
- Blocked flue
- Animal nests or debris
- Backdraft and carbon monoxide risk
- Damaged vent pipe
- Firestop or barrier damage

WETT inspection topics:

- Insurance requests
- Real estate transactions
- New appliance installation
- Modified chimney or appliance
- Older solid-fuel systems
- Chimney fire or visible damage
- Clearance to combustibles
- Floor protection
- Flue integrity
- Cracked clay liners or unlined chimneys
- Stovepipe installation issues
- Creosote concerns

## Existing CTAs

Observed calls to action:

- `Call Or Text`
- `Restore Your Fireplace Today`
- `Book online and get 10% off`
- `Contact Us`
- `Send`
- `Call Us`
- `Request a quote`
- `Free Estimates`
- `Call anytime`
- `Urgent repairs`

Alpha CTA direction:

- Use safe CTAs: `Call Apollo`, `Request Service`, `Request a Chimney or Fireplace Visit`, `Talk to Apollo`.
- Do not publish discounts, free estimates, emergency availability, or 24-hour language until verified.
- Route successful form submissions to `/thank-you`.

## Existing Trust Claims

Observed trust and credibility claims:

- Licensed and insured
- Free estimates
- 24-hour emergency service
- Satisfaction guaranteed
- Certified technicians
- WETT-certified / certified professional language
- Decades of combined experience
- Positive Google reviews / customer reviews
- Strict safety standards / code compliance
- Current training
- Transparent pricing
- No upselling
- Family values / small business
- Full insurance
- Warranties / manufacturer warranty maintenance language
- Showroom language
- All types and models

All trust claims must be moved to `APOLLO-OWNER-VERIFICATION.md` and hidden or omitted until confirmed.

## Questionable Or Contradictory Legacy Content

Items that should not be reused without correction:

- Brand spelling inconsistency: `Apolo` vs `Apollo`.
- 24-hour emergency service conflicts with published hours of `7am - 8pm`.
- `Book online and get 10% off` appears without supporting booking flow confirmation.
- WETT language sometimes implies certification rather than inspection/reporting; exact credentials must be verified.
- `Certified technicians`, `licensed team`, and `licensed and insured` are unsupported in available public evidence.
- `Decades of combined experience` and review claims are unsupported.
- `National Capital Region` may imply Quebec/Gatineau; Alpha is Ontario only.
- Electric fireplace service exists on legacy but is specifically an owner decision for Alpha.
- General HVAC, roofing, hardscaping, cleaning, and housekeeping references weaken specialist positioning.
- Some page text contains irrelevant wording, grammar issues, and AI-like filler.
- Some headings are wrong, such as the electric page section `Signs Your Gas Fireplace Needs Repair`.

## Alpha Content Carry-Forward

Carry forward:

- The broad business category: chimney and fireplace specialist in Ottawa.
- Service terminology around gas fireplaces, wood-burning systems, chimneys, venting, masonry, leaks, waterproofing, and WETT inspections.
- The legacy URL set for migration planning.
- The legacy service-area list as coverage reference, not as automatic indexed landing pages.
- The contact details only as unverified claims until owner confirmation.

Do not carry forward:

- Legacy prose.
- Generic filler.
- Unsupported trust claims.
- Non-specialist service expansion.
- Quebec/Gatineau targeting.
- Fake or unconfirmed location, certification, review, or emergency claims.
