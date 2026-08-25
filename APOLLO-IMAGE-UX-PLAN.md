# Apollo Image UX Plan

Planning status: owner approval required before implementation.

This document is a planning artifact only. It does not approve new image generation, code changes, deployment, DNS changes, or publication changes.

## Planning Principles

Every visual must perform one clear job:

- ATTRACT: high-impact presentation, usually hero imagery.
- EXPLAIN: educational diagrams that clarify service problems.
- PROVE: authentic Apollo field photography.
- CONVERT: visual support beside a CTA, never a substitute for copy.

Do not use real photos merely because they exist. Do not use AI where a visitor could mistake the image for Apollo job evidence. Do not repeat full proof modules across multiple pages.

## Current Problems

- Oversized imagery: homepage currently combines a full two-column before/after block with a five-image gallery, making Real Work feel like an undirected gallery instead of a compact proof preview.
- Incorrect aspect ratios: the current system has source metadata, but the layout does not consistently apply usage-based aspect ratios.
- Poor cropping risk: proof images generally inherit `object-fit: cover`, which can crop technical evidence such as chimney damage, caps, flashing, tools, and workmanship.
- Excessive vertical space: side-by-side before/after photos consume two large visual frames instead of one comparison frame.
- Weak page relevance: several chimney/crown images are scattered into general proof galleries rather than being assigned to the one page where they provide the strongest evidence.
- Mobile problems: wide diagrams shrink labels; tall real photos can become awkward in grids; side-by-side before/after stacks vertically and loses the comparison effect.
- Duplication: the crown before/after pair appears on the homepage and chimney leak pages as full static blocks.
- AI presentation issues: current AI hero assets contain visible fake brands, generic UI text, logos, or certification-style content. These must be cropped away, replaced later, or withheld from hero use until owner approval.
- Missing inspection affordance: technical photos and diagrams are compact or cropped without a planned click/tap-to-enlarge path.
- Width and position are not intentional enough: technical images can appear as arbitrary centered blocks instead of being assigned to hero, split-content, evidence card, educational visual, or slider roles.

## A. Image To Page Matrix

### Real Apollo Photos

#### `broken-chimney`

- Asset ID: `broken-chimney`
- Original filename: `photos/broken chimney.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Broken chimney / severe masonry damage
- Stage: Before
- Relevant service: Chimney repair
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; compact homepage `Chimney Repair` job card only
- Recommended component: `ProofGallery` evidence card or `JobCard`, not hero and not before/after slider
- Recommended aspect ratio: natural portrait or controlled 4:5 evidence crop
- Desktop dimensions: contained evidence visual, 360-520 px rendered width
- Mobile dimensions: full content width, max visual height about 520 px, tap-to-enlarge recommended
- `object-fit` / crop behavior: prefer `contain` or hand-authored crop; do not generic-cover crop the broken upper masonry or roof debris
- Full image visibility technically important: Yes, because the missing brick, exposed flue, and debris are the evidence
- Caption requirement: Required; identify as documented damage, not Apollo completed work
- Alt-text strategy: factual description of visible damage, no sales language
- Reason to exist: Shows a real problem Apollo repairs and anchors the chimney repair page's symptoms/evidence story

#### `crown-repair-before`

- Asset ID: `crown-repair-before`
- Original filename: `photos/crown repair before.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Crown repair before/after
- Stage: Before / During
- Relevant service: Chimney leak repair, chimney crown repair
- Primary page: `/ottawa/chimney-leak-repair`
- Secondary allowed pages: `/services/chimney-leak-repair`; compact homepage featured preview linking to primary page
- Recommended component: `BeforeAfterSlider` only when paired with `crown-repair-after`
- Recommended aspect ratio: matched slider crop, likely 3:4 portrait
- Desktop dimensions: slider around 720-860 px wide, 540-660 px high depending on final crop
- Mobile dimensions: full content width, fixed matched aspect ratio, about 360-430 px high on common phones
- `object-fit` / crop behavior: no runtime stretching; use pre-cropped matched derivative with same output dimensions as after image
- Full image visibility technically important: Partially; cap, crown surface, sealant boundary, and basket must remain visible
- Caption requirement: Required; label as before/in-progress crown repair
- Alt-text strategy: describe crown condition and in-progress sealant, do not imply final state
- Reason to exist: Provides the before layer for the site's strongest real transformation proof

#### `crown-repair-after`

- Asset ID: `crown-repair-after`
- Original filename: `photos/crown repair after.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Crown repair before/after
- Stage: After
- Relevant service: Chimney leak repair, chimney crown repair
- Primary page: `/ottawa/chimney-leak-repair`
- Secondary allowed pages: `/services/chimney-leak-repair`; compact homepage featured preview linking to primary page
- Recommended component: `BeforeAfterSlider` only when paired with `crown-repair-before`
- Recommended aspect ratio: matched slider crop, likely 3:4 portrait
- Desktop dimensions: slider around 720-860 px wide, 540-660 px high depending on final crop
- Mobile dimensions: full content width, fixed matched aspect ratio, about 360-430 px high on common phones
- `object-fit` / crop behavior: no runtime stretching; use pre-cropped matched derivative with same output dimensions as before image
- Full image visibility technically important: Partially; finished crown, cap, sealant edge, and chimney top must remain visible
- Caption requirement: Required; label as completed crown repair
- Alt-text strategy: describe completed crown/cap state and same-job relationship
- Reason to exist: Completes the site's strongest real before/after proof

#### `gas-fireplace`

- Asset ID: `gas-fireplace`
- Original filename: `photos/gas fireplace.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Gas fireplace service
- Stage: Standalone
- Relevant service: Gas fireplace repair
- Primary page: `/ottawa/gas-fireplace-repair`
- Secondary allowed pages: `/services/gas-fireplace-repair`; compact homepage `Gas Fireplace` job card
- Recommended component: `ProofGallery` card, `JobCard`, or split content proof visual
- Recommended aspect ratio: 4:3 or tighter 16:10 crop focused on firebox
- Desktop dimensions: 420-620 px rendered width in split-content layout
- Mobile dimensions: full content width, 4:3 card or 16:10 crop
- `object-fit` / crop behavior: use controlled crop above the demo bag; do not crop flames or burner/log visibility
- Full image visibility technically important: No; lower clutter can be removed
- Caption requirement: Required; identifies real service verification
- Alt-text strategy: describe active flame and service verification without overclaiming repair outcome
- Reason to exist: Only current real gas service proof and therefore belongs to the gas repair page

#### `chimney-exterior-complete`

- Asset ID: `chimney-exterior-complete`
- Original filename: `photos/IMG_0354.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Completed chimney exterior / parging
- Stage: After
- Relevant service: Chimney repair, masonry/parging
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; compact homepage `Chimney Repair` or `Masonry / Crown Work` card
- Recommended component: `ProofGallery` featured proof card or split content image
- Recommended aspect ratio: 4:3 proof card; optional 16:9 controlled crop only for a supporting banner, not full hero unless approved
- Desktop dimensions: 520-700 px rendered width in split layout, or 360-420 px proof card
- Mobile dimensions: full content width, 4:3 or natural landscape crop
- `object-fit` / crop behavior: preserve chimney, pots, roofline, and finished exterior; avoid cropping to only sky/trees
- Full image visibility technically important: Moderate; the finished chimney and roof context matter
- Caption requirement: Required; state completed chimney exterior work
- Alt-text strategy: factual completed exterior description
- Reason to exist: Best completed-work proof for chimney repair

#### `liner-crown-complete`

- Asset ID: `liner-crown-complete`
- Original filename: `photos/liner repair with crown.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Crown/cap/liner completion
- Stage: After
- Relevant service: Chimney repair, liner/cap/crown work
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; not homepage unless replacing another crown card
- Recommended component: `ProofGallery` detail card or `JobCard`
- Recommended aspect ratio: portrait 3:4 or 4:5 card
- Desktop dimensions: 320-420 px proof card or 420-520 px contained detail visual
- Mobile dimensions: full content width, max height about 560 px, lightbox recommended
- `object-fit` / crop behavior: crop out excess sky/yard if needed, but keep cap, crown, ladder/tools context
- Full image visibility technically important: Moderate; cap/crown work and access context matter
- Caption requirement: Required; identify completed crown and cap documentation
- Alt-text strategy: describe completed cap/crown from roof level
- Reason to exist: Supports chimney repair proof after the primary completed-exterior image

#### `masonry-parging-progress`

- Asset ID: `masonry-parging-progress`
- Original filename: `photos/STUCCO.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Masonry / parging progress
- Stage: During
- Relevant service: Chimney repair, masonry/parging
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; compact homepage `Masonry / Crown Work` card
- Recommended component: `ProofGallery` process card or split content process visual
- Recommended aspect ratio: 16:9 original for process story; 4:3 card crop if used in a grid
- Desktop dimensions: 520-760 px rendered width for process explanation, or 360-420 px card
- Mobile dimensions: full content width; preserve labels/caption near image
- `object-fit` / crop behavior: keep tarp, chimney, roof protection, and work-in-progress context; avoid decorative crop
- Full image visibility technically important: Yes for process context
- Caption requirement: Required; call out roof protection and in-progress parging
- Alt-text strategy: describe parging in progress with roof protection
- Reason to exist: Explains Apollo's work process and site protection, not just the final result

#### `crown-tuckpoint-complete`

- Asset ID: `crown-tuckpoint-complete`
- Original filename: `photos/top tuckpoint.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Crown/tuckpoint completion
- Stage: After
- Relevant service: Chimney repair, crown/tuckpoint
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; homepage only as compact `Masonry / Crown Work` card if cropped
- Recommended component: `ProofGallery` card
- Recommended aspect ratio: 4:3 or 3:4 controlled crop
- Desktop dimensions: 320-420 px proof card
- Mobile dimensions: full content width, lightbox optional
- `object-fit` / crop behavior: crop to chimney/crown and exclude person in yard when possible; avoid tilted-feeling full-width placement
- Full image visibility technically important: No; background yard/person can be omitted
- Caption requirement: Required; completed tuckpointing/crown result
- Alt-text strategy: describe finished crown/tuckpointing, omit person detail unless visible
- Reason to exist: Adds crown/tuckpoint proof to chimney repair without duplicating the leak-repair before/after

#### `crown-tuckpoint-progress`

- Asset ID: `crown-tuckpoint-progress`
- Original filename: `photos/top crown repair with tuck point.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Crown/tuckpoint progress
- Stage: During
- Relevant service: Chimney repair, crown/tuckpoint
- Primary page: `/ottawa/chimney-repair` only if owner approves crop
- Secondary allowed pages: `/services/chimney-repair`
- Recommended component: process card, not slider
- Recommended aspect ratio: 3:4 controlled crop
- Desktop dimensions: 320-420 px process card
- Mobile dimensions: full content width, max height about 560 px
- `object-fit` / crop behavior: crop out partial person at lower edge; keep ladder and active crown/tuckpoint work
- Full image visibility technically important: No; person/background can be removed
- Caption requirement: Required; label as in-progress crown/tuckpoint work
- Alt-text strategy: describe in-progress crown/tuckpointing with ladder access
- Reason to exist: Useful only as process evidence; currently optimized but not registered in app metadata

#### `chimney-access-ladder`

- Asset ID: `chimney-access-ladder`
- Original filename: `photos/working with every chimney.jpeg`
- Real / AI: Real Apollo field photo
- Job group: Access / equipment
- Stage: During / Standalone
- Relevant service: Chimney repair, inspections, cleaning access
- Primary page: no money-page placement until cropped and owner-approved; possible future "How we work" section
- Secondary allowed pages: `/about` or a compact process note, not service proof
- Recommended component: process card only
- Recommended aspect ratio: 4:5 or tall 3:4 crop focused on ladder and chimney
- Desktop dimensions: 300-380 px contained card
- Mobile dimensions: full content width with max height, lightbox not necessary
- `object-fit` / crop behavior: crop out backyard clutter, grill, AC units, and foreground items; if that crop weakens the image, skip public use
- Full image visibility technically important: No
- Caption requirement: Required if used; explain access/equipment, not repair result
- Alt-text strategy: describe ladder access to a tall chimney
- Reason to exist: Only supports access/process messaging; it is not strong proof of completed work

### AI / Generated Assets

#### `ai-hero-homepage-winter-fireplace`

- Asset ID: `ai-hero-homepage-winter-fireplace`
- Original filename: `assets/ai-hero-homepage-winter-fireplace.png`
- Real / AI: AI
- Job group: Presentation atmosphere
- Stage: Standalone
- Relevant service: General chimney/fireplace service
- Primary page: `/`
- Secondary allowed pages: none
- Recommended component: `ResponsiveHero`
- Recommended aspect ratio: desktop 16:9 or 1.8:1; mobile dedicated 4:5 crop around fireplace
- Desktop dimensions: full-width hero, 420-720 px tall depending viewport
- Mobile dimensions: 420-560 px tall, fireplace-centered crop
- `object-fit` / crop behavior: crop away visible fake brand/navigation/text; if not possible, replace later rather than publish unchanged
- Full image visibility technically important: No
- Caption requirement: Required as atmosphere/illustration if visible near content
- Alt-text strategy: decorative hero can use empty alt if adjacent copy provides meaning; metadata must still mark AI presentation
- Reason to exist: Attracts homepage visitors because no real Apollo photo currently has premium winter/homepage hero composition

#### `ai-hero-chimney-cleaning`

- Asset ID: `ai-hero-chimney-cleaning`
- Original filename: `assets/ai-hero-chimney-cleaning.png`
- Real / AI: AI
- Job group: Chimney cleaning presentation
- Stage: Standalone
- Relevant service: Chimney cleaning
- Primary page: `/ottawa/chimney-cleaning`
- Secondary allowed pages: `/services/chimney-cleaning`
- Recommended component: withhold from hero unless cropped/replaced; future `ResponsiveHero`
- Recommended aspect ratio: desktop 16:9; mobile 4:5 around chimney/firebox only
- Desktop dimensions: if used, full-width hero only after fake branding/text is removed from crop
- Mobile dimensions: controlled crop, no fake brand, phone number, website, or technician-branding visible
- `object-fit` / crop behavior: current image contains fake company logo, phone, website, and technician portrayal; generic cover crop is not acceptable
- Full image visibility technically important: No
- Caption requirement: Required as illustration, never as Apollo service evidence
- Alt-text strategy: describe illustrative chimney-cleaning concept, not a real Apollo technician
- Reason to exist: Only because there is no real chimney-cleaning photo; should be treated as temporary/unapproved presentation

#### `ai-hero-wett-educational`

- Asset ID: `ai-hero-wett-educational`
- Original filename: `assets/ai-hero-wett-educational.png`
- Real / AI: AI
- Job group: WETT / solid-fuel education
- Stage: Standalone
- Relevant service: WETT inspection
- Primary page: `/ottawa/wett-inspection`
- Secondary allowed pages: `/services/wett-inspection`
- Recommended component: `ResponsiveHero` only with approved crop, or `EducationalVisual` if reframed as concept
- Recommended aspect ratio: desktop 16:9; mobile 4:5 around stove/clearance area
- Desktop dimensions: full hero only if fake signage/certification-style content is not misleading
- Mobile dimensions: crop to stove and safe-clearance context, not wall of pseudo-certification text
- `object-fit` / crop behavior: avoid visible fake WETT authority/certificate implication; crop or replace later
- Full image visibility technically important: No
- Caption requirement: Required as illustration, not inspection proof
- Alt-text strategy: describe wood stove and clearance context
- Reason to exist: Provides educational atmosphere where no real WETT inspection photo exists

#### `ai-diagram-chimney-leak-paths`

- Asset ID: `ai-diagram-chimney-leak-paths`
- Original filename: `assets/ai-diagram-chimney-leak-paths.png`
- Real / AI: AI
- Job group: Educational diagram
- Stage: Standalone
- Relevant service: Chimney leak repair
- Primary page: `/ottawa/chimney-leak-repair`
- Secondary allowed pages: `/services/chimney-leak-repair`; future leak education article
- Recommended component: `EducationalVisual`
- Recommended aspect ratio: 4:3
- Desktop dimensions: max 720-860 px, contained in educational content
- Mobile dimensions: full content width with optional tap-to-enlarge because labels are dense
- `object-fit` / crop behavior: `contain`; never crop labels
- Full image visibility technically important: Yes
- Caption requirement: Required; label as illustration/common leak paths
- Alt-text strategy: summarize the main leak paths, not every tiny label
- Reason to exist: Explains problem causes before the real crown repair proof

#### `ai-diagram-chimney-anatomy`

- Asset ID: `ai-diagram-chimney-anatomy`
- Original filename: `assets/ai-diagram-chimney-anatomy.png`
- Real / AI: AI
- Job group: Educational diagram
- Stage: Standalone
- Relevant service: Chimney repair
- Primary page: `/ottawa/chimney-repair`
- Secondary allowed pages: `/services/chimney-repair`; future education content
- Recommended component: `EducationalVisual`
- Recommended aspect ratio: 4:3
- Desktop dimensions: max 720-860 px
- Mobile dimensions: full content width with optional tap-to-enlarge
- `object-fit` / crop behavior: `contain`; never crop labels
- Full image visibility technically important: Yes
- Caption requirement: Required; label as illustration/anatomy overview
- Alt-text strategy: summarize major components and purpose
- Reason to exist: Helps homeowners understand chimney components before repair proof

#### `ai-diagram-gas-fireplace-components`

- Asset ID: `ai-diagram-gas-fireplace-components`
- Original filename: `assets/ai-diagram-gas-fireplace-components.png`
- Real / AI: AI
- Job group: Educational diagram
- Stage: Standalone
- Relevant service: Gas fireplace repair
- Primary page: `/ottawa/gas-fireplace-repair`
- Secondary allowed pages: `/services/gas-fireplace-repair`
- Recommended component: `EducationalVisual`
- Recommended aspect ratio: 4:3
- Desktop dimensions: max 720-860 px
- Mobile dimensions: full content width with optional tap-to-enlarge
- `object-fit` / crop behavior: `contain`; never crop labels
- Full image visibility technically important: Yes
- Caption requirement: Required; label as illustration/component overview
- Alt-text strategy: summarize pilot, valve, burner, thermocouple, and venting
- Reason to exist: Explains diagnostic terminology before the real gas fireplace proof

## B. Page To Image Matrix

### `/`

- Hero: `ai-hero-homepage-winter-fireplace` only if cropped to remove fake brand/UI text; otherwise hold until replacement is approved.
- Real Work by Apollo:
  - One featured `BeforeAfterSlider`: `crown-repair-before` / `crown-repair-after`, compact, linking to `/ottawa/chimney-leak-repair`.
  - Three compact `JobCard` items:
    - Chimney Repair: `chimney-exterior-complete` or `broken-chimney`, linking to `/ottawa/chimney-repair`.
    - Gas Fireplace: `gas-fireplace`, linking to `/ottawa/gas-fireplace-repair`.
    - Masonry / Crown Work: `masonry-parging-progress` or `crown-tuckpoint-complete`, linking to `/ottawa/chimney-repair`.
  - CTA: `Explore Our Services`.
- Do not show the complete field-photo gallery on the homepage.

### `/ottawa/chimney-leak-repair`

- Hero / introduction: text-first or restrained `ResponsiveHero` only if a suitable approved crop exists.
- Symptoms: copy-led, no real proof needed.
- Education: `ai-diagram-chimney-leak-paths` in `EducationalVisual`.
- Solution/proof: primary `BeforeAfterSlider` using the crown pair.
- CTA: conversion block after proof.
- Do not also show a large crown gallery on this page.

### `/services/chimney-leak-repair`

- Secondary service-family page may use the same leak diagram and a compact instance/link to the crown slider.
- Do not duplicate the full homepage feature if `/ottawa/chimney-leak-repair` is the primary SEO money page.

### `/ottawa/chimney-repair`

- Hero / introduction: text-first or restrained support visual; avoid full-width technical roof photo unless owner approves a specific hero crop.
- Symptoms / problem evidence: `broken-chimney`.
- Education: `ai-diagram-chimney-anatomy` in `EducationalVisual`.
- Process / workmanship: `masonry-parging-progress`, `liner-crown-complete`, optional `crown-tuckpoint-progress` if registered and cropped.
- Completed proof: `chimney-exterior-complete`, `crown-tuckpoint-complete`.
- Do not use the crown before/after slider as the main proof here; leak repair owns that pair.

### `/services/chimney-repair`

- Secondary service-family page may receive a smaller proof gallery: `chimney-exterior-complete`, `broken-chimney`, and optionally `masonry-parging-progress`.
- Link revenue intent toward `/ottawa/chimney-repair` where appropriate.

### `/ottawa/gas-fireplace-repair`

- Hero / introduction: text-first or future approved gas hero.
- Education: `ai-diagram-gas-fireplace-components` in `EducationalVisual`.
- Proof: `gas-fireplace` as a contained split-content or proof card image with controlled crop.
- CTA: conversion block.
- Do not reuse chimney/masonry photos.

### `/services/gas-fireplace-repair`

- Secondary service-family page may use `gas-fireplace` and `ai-diagram-gas-fireplace-components` in compact form.

### `/ottawa/chimney-cleaning` and `/services/chimney-cleaning`

- Current AI hero `ai-hero-chimney-cleaning` is not approved in its current form because it contains fake company branding, phone, website, and technician imagery.
- Use no real work proof until Apollo has actual chimney-cleaning field photos.
- If retained temporarily, it must be cropped/reworked into non-documentary atmosphere and clearly treated as illustration.

### `/ottawa/wett-inspection` and `/services/wett-inspection`

- Current AI hero `ai-hero-wett-educational` is not approved as documentary or inspection proof.
- If used, crop around stove/clearance context and avoid fake authority/certificate implication.
- No real work proof until Apollo has approved WETT inspection photos.

### `/services/wood-burning-fireplace-repair`

- No current real or AI asset is assigned.
- Do not borrow gas fireplace or chimney repair photos.
- Future approved AI presentation asset or real wood-burning repair proof required before adding imagery.

### `/services/electric-fireplace-repair`

- No current real or AI asset is assigned.
- Do not add unrelated fireplace imagery.
- Future approved AI presentation asset or real electric service proof required before adding imagery.

### `/about`, `/contact`, `/request-service`, `/thank-you`, `/service-areas`, location hubs, admin

- No current image assignment required.
- `chimney-access-ladder` may be considered for a future "How we work" process section only after crop/owner approval.
- Do not add generic galleries to conversion/form pages.

## C. Before / After Pair Analysis

### Suitable With Matched Crops

- Pair: `crown-repair-before` + `crown-repair-after`
- Verdict: suitable, with conditions.
- Similarity: same chimney/crown/cap subject, same repair story, same overall top-down roof context.
- Problem: viewpoint and framing are not identical. The before frame is more diagonal and includes bucket/spray bottle; the after frame is more centered on the cap/crown.
- Required action before implementation: create matched slider derivatives with identical output dimensions, identical aspect ratio, and aligned chimney/cap position. Likely output ratio is 3:4 portrait.
- Use: primary proof on `/ottawa/chimney-leak-repair`, compact preview on homepage.

### Not Suitable For Slider Without More Work

- Pair: `masonry-parging-progress` + `chimney-exterior-complete`
- Verdict: process evidence, not approved slider.
- Reason: likely related completed/in-progress masonry story, but the visual transformation is not as direct as the crown pair. It needs owner confirmation that it is the same job and careful crop alignment before considering a slider.

- Pair: `crown-tuckpoint-progress` + `crown-tuckpoint-complete`
- Verdict: not a slider candidate.
- Reason: different framing, visible people/background issues, tilted/variable viewpoint, and no clearly aligned same-frame transformation.

- Pair: `broken-chimney` + any completed chimney photo
- Verdict: do not force into slider.
- Reason: the broken chimney is problem evidence, not a matched before layer for a known after photo.

### Slider Integrity Rules

- Never stretch one photo to match another.
- Never crop out the repair evidence to force a decorative comparison.
- Slider layers must have identical output dimensions and aspect ratio.
- If the subject cannot be aligned honestly, use two separate proof/process cards instead.

## D. Responsive Image Specification

### Preset: `HERO`

- Purpose: ATTRACT.
- Desktop aspect ratio: 16:9 or about 1.8:1.
- Mobile aspect ratio: dedicated 4:5 or controlled crop around subject.
- Desktop rendered dimensions: full viewport width, 420-720 px tall.
- Mobile rendered dimensions: full width, 420-560 px tall.
- `sizes`: `100vw`.
- Loading: priority/eager only for the page's LCP hero.
- Crop: art-directed; do not assume desktop crop works on mobile.
- Current priority candidate: homepage hero only.

### Preset: `BEFORE_AFTER`

- Purpose: PROVE.
- Aspect ratio: determined per verified pair; crown pair likely 3:4 portrait.
- Desktop rendered dimensions: 720-860 px wide, one visual frame.
- Tablet rendered dimensions: 640-760 px wide.
- Mobile rendered dimensions: full content width, fixed ratio.
- `sizes`: `(max-width: 768px) 100vw, (max-width: 1100px) 85vw, 860px`.
- Loading: lazy below fold; no preload.
- Crop: matched derivatives only; no runtime `object-fit: cover` alignment.

### Preset: `PROOF_CARD`

- Purpose: PROVE.
- Aspect ratio: 4:3 default; 4:5 or 3:4 for portrait evidence.
- Desktop rendered dimensions: 320-420 px card, or 520-700 px split visual.
- Mobile rendered dimensions: full content width.
- `sizes`: grid cards `(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 380px`; split images `(max-width: 768px) 100vw, 45vw`.
- Loading: lazy.
- Crop: controlled per asset; use `contain` when full technical evidence matters.

### Preset: `JOB_DETAIL`

- Purpose: PROVE or EXPLAIN.
- Aspect ratio: natural, 4:3, 3:4, or 4:5 depending source.
- Desktop rendered dimensions: 520-760 px max.
- Mobile rendered dimensions: full content width with optional lightbox.
- Loading: lazy unless above fold and essential.
- Crop: preserve technical visibility over visual uniformity.

### Preset: `EDUCATIONAL_DIAGRAM`

- Purpose: EXPLAIN.
- Aspect ratio: 4:3.
- Desktop rendered dimensions: max 720-860 px.
- Mobile rendered dimensions: full content width, optional fullscreen/enlarge.
- `sizes`: `(max-width: 900px) 100vw, 860px`.
- Loading: lazy unless placed above fold.
- Crop: always `contain`; labels must remain readable.

### Preset: `SMALL_PREVIEW`

- Purpose: ATTRACT or route users.
- Aspect ratio: 4:3 or 1:1 depending card.
- Desktop rendered dimensions: 240-340 px.
- Mobile rendered dimensions: full card width.
- Loading: lazy.
- Crop: pre-cropped thumbnail derivative; do not reuse giant images scaled down only by CSS.

## E. Component Plan

### `BeforeAfterSlider`

- Reusable client component for approved real-only pairs.
- Inputs: before asset, after asset, pair ID, labels, caption, aspect ratio, sizes, optional link CTA.
- Interaction: mouse drag, touch drag, keyboard left/right, Home/End, clear handle, visible `BEFORE` and `AFTER` labels.
- Accessibility: focusable separator control with `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and descriptive label.
- Layout: one fixed-ratio viewport with both images layered; no layout shift.
- Fallback: if JavaScript fails, render static before/after figures or a non-interactive centered split using CSS.
- Performance: no large library; use pointer events and React state or a small client script.

### `ProofGallery`

- Reusable real-photo evidence gallery.
- Must accept only registered real Apollo assets.
- Must support per-asset aspect preset and crop behavior.
- Should prefer compact proof cards over large arbitrary images.
- Should not be used as a homepage dumping ground.

### `JobCard`

- Compact homepage/service preview card.
- Inputs: image, heading, 1-2 sentence proof summary, target route.
- Use for homepage "Real Work by Apollo" previews.
- Must be route-oriented, not a random gallery tile.

### `EducationalVisual`

- Replacement/extension for current `EducationalDiagram`.
- Supports diagram, short heading, 1-2 sentence explanation, caption, optional mobile enlarge/fullscreen.
- Uses contained max-width and `object-fit: contain`.
- Should appear inside the educational narrative, not as a giant decorative block.

### `ResponsiveHero`

- Extension of current hero image pattern.
- Supports desktop and mobile art direction, `<picture>`, responsive sizes, and AI/source labeling.
- Hero images should be used sparingly and only when they improve first-screen comprehension or emotional appeal.

### Optional `ImageLightbox`

- Use for technical proof photos and dense diagrams.
- Requirements: accessible close button, ESC support, focus return, backdrop click handling, touch-friendly controls.
- Avoid a heavy dependency unless keyboard/focus/touch requirements cannot be met simply.

## F. Performance Plan

- Generate derivatives by usage preset, not only by width.
- Keep existing 640/960/1280 width system as a baseline, but add crop/preset outputs where needed.
- Add AVIF if the pipeline can do so without blocking launch; keep WebP fallback.
- Preload only the actual LCP hero image, likely homepage hero.
- Lazy-load all below-fold proof photos, diagrams, galleries, and lightbox sources.
- Do not preload galleries.
- Use `sizes` values that match actual rendered width, not generic full-screen values.
- For lightbox, load the larger image only on interaction where possible.
- For mobile hero art direction, generate mobile-specific crops rather than shrinking a wide scene until the subject becomes unreadable.

## G. Proposed Homepage Wireframe

```text
Homepage

[ResponsiveHero]
- AI atmosphere only after approved crop
- Main H1, service promise, trust strip, primary CTA

[Core Service / Trust Content]
- Text and cards remain primary

[REAL WORK BY APOLLO]
- Short intro: authentic Apollo field photography, compact proof preview

  [Featured BeforeAfterSlider]
  Crown repair before <-> after
  Small caption
  Link: See chimney leak repair proof

  [Three Compact JobCards]
  Chimney Repair        -> /ottawa/chimney-repair
  Gas Fireplace         -> /ottawa/gas-fireplace-repair
  Masonry / Crown Work  -> /ottawa/chimney-repair

  CTA: Explore Our Services

[Remaining conversion content]
- Areas served, request service CTA
```

Homepage rules:

- One featured slider maximum.
- About three compact job cards.
- No large multi-row proof gallery.
- No repeated full before/after block elsewhere on homepage.
- Every card must link to the page that owns the proof.

## Service Page Visual Story Rules

### Chimney Leak Repair

```text
Hero / introduction
-> Symptoms
-> EducationalVisual: leak paths
-> Repair explanation
-> BeforeAfterSlider: crown repair
-> CTA
```

### Chimney Repair

```text
Hero / introduction
-> Problem evidence: broken chimney
-> EducationalVisual: chimney anatomy
-> Process evidence: parging / crown / access where approved
-> Completed proof: exterior chimney
-> CTA
```

### Gas Fireplace Repair

```text
Hero / introduction
-> EducationalVisual: gas components
-> Proof visual: real gas fireplace service
-> Common repair issues
-> CTA
```

### Chimney Cleaning / WETT

```text
Hero / introduction
-> Text-led service explanation
-> AI illustration only if clearly labeled and approved
-> No fake proof
-> CTA
```

## Approval Checklist Before Implementation

- Owner approves primary page ownership for every image.
- Owner approves use of current AI assets or rejects them pending replacement.
- Crown before/after matched crops are created and reviewed before slider build-out.
- Any image with visible people, clutter, fake branding, or certification implication receives explicit approval or is withheld.
- Component implementation preserves real-vs-AI separation.
- No full proof module is duplicated across homepage and service pages without a compact/secondary treatment.
