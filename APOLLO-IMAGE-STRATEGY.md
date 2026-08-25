# Apollo Image Strategy

Alpha phase: Pre-launch visual planning  
Last updated: 2026-08-19  
Purpose: Define how real Apollo job photography and AI-generated imagery work together — real work remains primary proof; AI supplements presentation and education only.

---

## Core Rules (Non-Negotiable)

| Role | Source | Purpose |
| --- | --- | --- |
| **Proof** | Real Apollo job photography only | Completed work, damage documented on site, before/after, evidence records |
| **Presentation** | AI or curated atmospheric imagery | Hero backgrounds, service mood, winter/Ottawa atmosphere |
| **Education** | AI illustrations preferred when no real photo exists | Anatomy diagrams, leak paths, component overviews, article headers |
| **Conversion** | Copy + CTA (images support, never replace) | Request Service, Call |

**Never present AI imagery as:**

- A completed Apollo project
- Before/after evidence
- A customer property
- A technician performing an actual Apollo job
- A real inspection or repair

**Never place AI imagery inside** Real Work, Recent Projects, Our Work, Evidence, or before/after components in any way that could imply authentic field work.

**When both a suitable real photo and AI could work:** prefer the real photo for proof contexts. Do not force poor-quality real photos into premium hero slots — use AI/curated atmosphere for attention, real work for proof, CTA for conversion.

---

## Current Site State

The live site (Alpha 4–6) uses **no photography** — heroes rely on CSS gradients only (`globals.css`). The `/photos` library is **not yet wired** into the app. All recommendations below assume a future `RealWork` / evidence component (architecture referenced in `APOLLO-WEBSITE-ARCHITECTURE.md`) plus selective hero and educational assets.

---

## Real Photo Inventory (`/photos`)

Ten JPEG files (~3–5 MB each, high resolution, mostly vertical or roof-level field shots). All appear to be authentic Apollo job-site photography taken in bright daylight (primarily warm-season; no winter/snow scenes).

| File | Subject | Quality / Notes | Best Use |
| --- | --- | --- | --- |
| `broken chimney.jpeg` | Severe chimney collapse — missing brick, exposed flue, debris on roof | Strong **damage/before** evidence; dramatic but not “premium hero” | Evidence gallery, chimney repair “symptoms,” before state in paired before/after |
| `crown repair before.jpeg` | Crown mid-repair — sealant half applied, bucket on cap | Clear **in-progress** documentation | Process section, crown repair evidence, paired before/after |
| `crown repair after.jpeg` | Completed crown sealant + cap | Clear **after** state; pairs with before | Evidence gallery, chimney repair / leak repair proof |
| `gas fireplace.jpeg` | Lit gas fireplace; demo bag visible in foreground | Authentic **gas service** proof; cluttered lower frame | Gas fireplace service page proof strip; crop tightly on firebox |
| `IMG_0354.jpeg` | Parged/stucco chimney with decorative pots; summer sky | Best **completed exterior** polish in library; not winter; functional roof angle | Chimney repair hero support (cropped), Real Work featured card |
| `liner repair with crown.jpeg` | Completed crown + cap; ladder, tools; vertical wide angle | Strong **completed job** proof; vertical works on mobile | Real Work gallery, chimney repair / liner context |
| `STUCCO.jpeg` | Parging/stucco in progress; tarps, pots, tools | **In-progress masonry**; wide, shows site protection | Process / masonry repair evidence |
| `top crown repair with tuck point.jpeg` | Crown + tuckpoint in progress; ladder; partial person | Informal in-progress; person at edge | Evidence with crop to remove partial figure, or process only |
| `top tuckpoint.jpeg` | Completed white crown; ladder; person in yard below | Completed crown proof; composition tilted; person in frame | Evidence gallery with crop; not hero |
| `working with every chimney.jpeg` | Tall stone chimney; multi-section ladder; cluttered backyard | Shows **access/equipment** story; low presentation quality (AC unit, grill, clutter) | “How we work” / equipment section only; heavy crop or skip for heroes |

### Real Photo Strengths

- Strong **chimney crown repair** documentation (before, during, after across multiple files)
- Clear **masonry / parging / stucco** in-progress and completed exterior work
- One usable **gas fireplace** interior proof shot
- One strong **damage / failure** photo for educational contrast
- High resolution — supports cropping for web without quality loss

### Real Photo Gaps

| Need | Status |
| --- | --- |
| WETT inspection on site | **No photos** |
| Chimney cleaning / sweeping | **No photos** |
| Wood-burning fireplace / firebox | **No photos** |
| Electric fireplace | **No photos** |
| Flashing / roofline leak repair (close-up) | **No dedicated photos** |
| Before/after pairs (beyond crown) | **Only crown pair is clear** |
| Ottawa / Canadian winter atmosphere | **All library shots appear warm-season** |
| Premium horizontal hero composition | **None ideal without crop + possible AI supplement** |
| Professional technician / team portraits | **None** (partial figures only) |
| Customer homes without identifying clutter | **Several shots include backyard clutter, ladders, demo bags** |

### Presentation Notes (Real Photos Needing Crop / Treatment)

| File | Recommendation |
| --- | --- |
| `gas fireplace.jpeg` | Crop above demo bag; focus on flame/logs; optional subtle color grade |
| `top crown repair with tuck point.jpeg` | Crop out partial person bottom-right |
| `top tuckpoint.jpeg` | Crop to chimney + crown; exclude yard figure |
| `working with every chimney.jpeg` | Crop to ladder + chimney against sky; exclude foreground clutter — or reserve for internal/process only |
| `broken chimney.jpeg` | Use as evidence with caption “Documented chimney damage — Ottawa area” |
| All roof shots | Consistent aspect-ratio crops (16:9 hero strips, 4:5 cards, 1:1 thumbs) |

---

## Page / Section Classification Matrix

Legend: **REAL_REQUIRED** · **REAL_PREFERRED** · **AI_APPROPRIATE** · **NO_IMAGE_NEEDED**

### Global / Layout

| Section | Classification | Notes |
| --- | --- | --- |
| Site header / logo | NO_IMAGE_NEEDED | Text mark sufficient for now; real logo asset optional later |
| Mobile action dock | NO_IMAGE_NEEDED | CTA-only |
| Footer | NO_IMAGE_NEEDED | NAP + links |
| Trust strip | NO_IMAGE_NEEDED | Text badges |

### `/` — Regional Homepage

| Section | Classification | Notes |
| --- | --- | --- |
| Hero (primary) | **AI_APPROPRIATE** | No real photo has premium hero composition; use atmospheric Ottawa/winter fireplace AI. Optional: small real-work thumbnail strip below fold. |
| Trust panel (contact NAP) | NO_IMAGE_NEEDED | |
| Core services card grid | REAL_PREFERRED | Service-specific real thumb where match exists; AI fallback for cleaning/WETT |
| Problems we solve (icon cards) | NO_IMAGE_NEEDED | Lucide icons sufficient |
| Ottawa service links | NO_IMAGE_NEEDED | |
| Areas served | NO_IMAGE_NEEDED | |
| Final CTA | NO_IMAGE_NEEDED | |
| Future: Real Work preview | **REAL_REQUIRED** | 3–6 curated real photos only |

### `/about`

| Section | Classification | Notes |
| --- | --- | --- |
| Hero | AI_APPROPRIATE | Brand/team atmosphere — not fake team photo |
| Service scope list | NO_IMAGE_NEEDED | |
| Business information | NO_IMAGE_NEEDED | |
| Future: company story | REAL_PREFERRED | Real workshop/van/office if available later; otherwise NO_IMAGE |

### `/services` — Service Index

| Section | Classification | Notes |
| --- | --- | --- |
| Hero | AI_APPROPRIATE | Broad “chimney & fireplace services” atmosphere |
| Service cards (×7) | REAL_PREFERRED | Per-service real thumb where library matches |

### `/services/[slug]` — Service Family Pages (×7)

| Service | Hero | Mid-page proof | Educational |
| --- | --- | --- | --- |
| Gas fireplace repair | REAL_PREFERRED (`gas fireplace.jpeg` cropped) or AI fallback | REAL_PREFERRED | AI_APPROPRIATE (component diagram) |
| Chimney repair | REAL_PREFERRED (`IMG_0354` or crown after) | **REAL_REQUIRED** (crown pair, masonry) | AI_APPROPRIATE (anatomy) |
| Chimney cleaning | **AI_APPROPRIATE** | REAL_REQUIRED when photos exist | AI_APPROPRIATE |
| WETT inspection | **AI_APPROPRIATE** | **REAL_REQUIRED** when on-site photos added | AI_APPROPRIATE (clearance diagram) |
| Chimney leak repair | REAL_PREFERRED (crown before/after) | REAL_PREFERRED | **AI_APPROPRIATE** (leak path diagram — high value) |
| Wood-burning repair | **AI_APPROPRIATE** | REAL_REQUIRED when photos exist | AI_APPROPRIATE |
| Electric fireplace repair | **AI_APPROPRIATE** | REAL_REQUIRED when photos exist | NO_IMAGE_NEEDED initially |

### Ottawa Revenue Pages (`/ottawa/*` — ×5)

| Page | Hero | Symptoms / scope | Local context | FAQ |
| --- | --- | --- | --- | --- |
| Gas fireplace repair | REAL_PREFERRED or AI_APPROPRIATE | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED |
| Chimney repair | REAL_PREFERRED | REAL_PREFERRED (damage photo in symptoms — captioned) | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED |
| Chimney cleaning | AI_APPROPRIATE | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED |
| WETT inspection | AI_APPROPRIATE | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED |
| Chimney leak repair | REAL_PREFERRED + AI diagram | AI_APPROPRIATE (leak entry diagram) | NO_IMAGE_NEEDED | NO_IMAGE_NEEDED |

### Location Hubs (`/ottawa`, `/kanata`, … — ×6)

| Section | Classification | Notes |
| --- | --- | --- |
| Hero | AI_APPROPRIATE | Subtle regional atmosphere only if differentiated; otherwise NO_IMAGE to avoid 6 duplicate AI scenes |
| Area / homeowner context | NO_IMAGE_NEEDED | Text differentiation is primary |
| Featured service cards | REAL_PREFERRED | Reuse service thumbs — do not generate 6 unique AI cityscapes |
| Revenue links | NO_IMAGE_NEEDED | |

**Recommendation:** One shared atmospheric hero treatment for non-Ottawa hubs (or none). Ottawa hub may share homepage-adjacent winter hero. **Do not AI-generate six near-identical suburban skylines.**

### `/service-areas`, `/contact`, `/request-service`, `/thank-you`

| Page | Classification | Notes |
| --- | --- | --- |
| All heroes | NO_IMAGE_NEEDED | Form and conversion focus; gradients sufficient |
| Contact sidebar | NO_IMAGE_NEEDED | |

### `/admin/*`

| Section | Classification |
| --- | --- |
| All | NO_IMAGE_NEEDED |

### Future: Articles / Education

| Content type | Classification |
| --- | --- |
| Article hero | AI_APPROPRIATE |
| In-article diagrams | AI_APPROPRIATE |
| “What we saw on site” callouts | REAL_REQUIRED when citing real jobs |
| Before/after in articles | REAL_REQUIRED only |

### Future: Real Work / Evidence CMS

| Component | Classification |
| --- | --- |
| Public evidence gallery | **REAL_REQUIRED** |
| Before/after pairs | **REAL_REQUIRED** |
| Job record thumbnails | **REAL_REQUIRED** |
| Approved-for-public flag per image | Required (owner workflow) |

---

## Where Real Images Are Sufficient Today

Without any AI, the site could launch a credible **Real Work** module using:

1. Crown repair before + after (paired)
2. `IMG_0354` or `liner repair with crown.jpeg` (completed exterior)
3. `STUCCO.jpeg` or `top tuckpoint.jpeg` (masonry process/result)
4. `broken chimney.jpeg` (damage documentation — with careful captioning)
5. `gas fireplace.jpeg` (gas service — cropped)

That covers **chimney repair, crown work, masonry/parging, gas fireplace, and damage evidence** — the core of Apollo’s current photo library.

---

## Where AI Would Materially Improve the Site

AI is **not** recommended to fill empty cards indiscriminately. High-value AI targets:

| Priority | Why AI helps |
| --- | --- |
| **Homepage hero** | No real photo delivers premium 16:9 Ottawa winter + warmth composition |
| **Chimney cleaning / WETT heroes** | Zero real library coverage |
| **Educational diagrams** | Leak paths, anatomy, gas components — clearer as illustrations than fake photos |
| **Wood-burning / electric service heroes** | No real assets yet |
| **Article headers (future)** | Topics like freeze/thaw, winter prep — no matching real photos |

AI is **low priority** for: location hubs, contact/request-service, thank-you, admin, and any section that would become a fake “Recent Projects” grid.

---

## Recommended AI Assets (For Owner Approval — Do Not Generate Yet)

Each asset must be labeled in metadata: `source: ai-generated`, `purpose: presentation | educational`, never indexed as evidence.

### 1. Homepage Hero — Atmospheric

| Field | Value |
| --- | --- |
| **ID** | `ai-hero-homepage-winter-fireplace` |
| **Aspect ratio** | 21:9 (primary), 16:9 (fallback crop) |
| **Purpose** | Presentation / atmosphere — **not** Apollo job documentation |
| **Pages** | `/` |
| **Concept** | Ottawa-area residential evening in winter; warm gas or wood fireplace glow visible through a window or open living room; snow subtle outside; premium homeowner feel; no workers, no branded van, no readable address |
| **Avoid** | Before/after implication, technician, Apollo signage, specific customer home likeness |

### 2. Chimney Cleaning — Service Hero

| Field | Value |
| --- | --- |
| **ID** | `ai-hero-chimney-cleaning` |
| **Aspect ratio** | 16:9 |
| **Purpose** | Service category atmosphere (not documentary sweep) |
| **Pages** | `/services/chimney-cleaning`, `/ottawa/chimney-cleaning` |
| **Concept** | Clean, well-maintained fireplace opening or flue mouth with soft lighting; seasonal “ready for winter” mood; no person in frame |
| **Avoid** | Fake technician sweeping, branded uniform, implying a specific Apollo visit |

### 3. WETT Inspection — Educational Hero

| Field | Value |
| --- | --- |
| **ID** | `ai-hero-wett-educational` |
| **Aspect ratio** | 16:9 |
| **Purpose** | Educational atmosphere — **not** certification proof |
| **Pages** | `/services/wett-inspection`, `/ottawa/wett-inspection` |
| **Concept** | Wood stove in a tidy living room with visible clearance space; neutral, diagram-adjacent feel; caption required: “Illustration — not a specific inspection report” |
| **Avoid** | Fake WETT certificate, clipboard with customer data, “passed inspection” staging |

### 4. Wood-Burning Fireplace — Service Hero

| Field | Value |
| --- | --- |
| **ID** | `ai-hero-wood-burning-atmosphere` |
| **Aspect ratio** | 16:9 |
| **Purpose** | Service atmosphere |
| **Pages** | `/services/wood-burning-fireplace-repair` |
| **Concept** | Classic wood-burning fireplace with safe, maintained appearance; winter evening ambiance |
| **Avoid** | Presenting as Apollo repair result |

### 5. Electric Fireplace — Service Hero

| Field | Value |
| --- | --- |
| **ID** | `ai-hero-electric-fireplace` |
| **Aspect ratio** | 16:9 |
| **Purpose** | Service atmosphere (low SEO priority service) |
| **Pages** | `/services/electric-fireplace-repair` |
| **Concept** | Modern wall-mounted or insert electric unit; clean contemporary room |
| **Avoid** | Over-investment before lead data confirms demand |

### 6. Chimney Leak Entry Points — Educational Diagram

| Field | Value |
| --- | --- |
| **ID** | `ai-diagram-chimney-leak-paths` |
| **Aspect ratio** | 4:3 or 16:9 |
| **Purpose** | **Educational illustration** |
| **Pages** | `/services/chimney-leak-repair`, `/ottawa/chimney-leak-repair`, future leak article |
| **Concept** | Simplified cross-section: crown, cap, flashing, masonry; water arrows showing intrusion paths; clean infographic style |
| **Label** | “Illustration — common leak entry points” |

### 7. Chimney Anatomy — Educational Diagram

| Field | Value |
| --- | --- |
| **ID** | `ai-diagram-chimney-anatomy` |
| **Aspect ratio** | 4:3 |
| **Purpose** | Educational illustration |
| **Pages** | `/services/chimney-repair`, `/ottawa/chimney-repair`, `/services` (optional) |
| **Concept** | Crown, cap, flue, damper, firebox, smoke chamber — labeled schematic |

### 8. Gas Fireplace Components — Educational Diagram

| Field | Value |
| --- | --- |
| **ID** | `ai-diagram-gas-fireplace-components` |
| **Aspect ratio** | 4:3 |
| **Purpose** | Educational illustration |
| **Pages** | `/services/gas-fireplace-repair`, `/ottawa/gas-fireplace-repair` |
| **Concept** | Simplified cutaway: pilot, thermocouple, valve, burner, blower — homeowner-friendly labels |

### 9. Freeze–Thaw Masonry Damage — Article Header (Future)

| Field | Value |
| --- | --- |
| **ID** | `ai-article-freeze-thaw-chimney` |
| **Aspect ratio** | 16:9 |
| **Purpose** | Article education |
| **Pages** | Future article cluster only |
| **Concept** | Ottawa winter exterior; cracked crown/mortar **shown as illustration style**, not fake Apollo job photo |

### 10. Optional — Restrained Section Texture

| Field | Value |
| --- | --- |
| **ID** | `ai-bg-subtle-brick-warmth` |
| **Aspect ratio** | Tileable or wide 32:9 |
| **Purpose** | Very low-opacity background only |
| **Pages** | Final CTA or `surface-section` alternate (optional) |
| **Concept** | Abstract warm brick/firelight texture; ≤15% opacity overlay |
| **Note** | Skip if it competes with real work gallery — **restrained use only** |

**Total recommended AI assets for initial launch: 8 required + 2 optional/future** (not 10 hero images per page).

---

## Suggested Real Photo Assignments (When Implemented)

| Real file | Primary placement | Secondary |
| --- | --- | --- |
| `crown repair before.jpeg` + `crown repair after.jpeg` | Real Work featured pair; chimney repair; leak repair | Revenue page proof strip |
| `IMG_0354.jpeg` | Chimney repair hero (cropped 16:9); Real Work | Services index thumb |
| `liner repair with crown.jpeg` | Real Work gallery | Chimney repair |
| `STUCCO.jpeg` | Real Work — masonry process | Chimney repair scope |
| `broken chimney.jpeg` | Symptoms/evidence (captioned “documented damage”) | **Not** hero |
| `gas fireplace.jpeg` | Gas service proof (cropped) | Real Work |
| `top tuckpoint.jpeg` | Real Work — crown/tuckpoint | Crop person out |
| `working with every chimney.jpeg` | Process/equipment only | Skip if clutter cannot be cropped acceptably |

---

## Recommended Image Mix (Initial Launch)

No fixed ratio — guidance only:

| Category | Approx. share | Source |
| --- | --- | --- |
| Proof / Real Work / evidence | **Majority of visible “work” imagery** | 10 real photos (expand as owner approves new field records) |
| Service & homepage heroes | **Minority** | ~5–6 AI atmospheric heroes where real lacks composition |
| Educational diagrams | **Small, high-value set** | 2–3 AI diagrams (leak paths, anatomy, gas components) |
| Icons / no image | **Most page sections** | Current text-first layout remains valid |

**Rule of thumb:** If a visitor could mistake an image for “Apollo did this exact job at this house,” it must be real and captioned — or it must be clearly labeled illustration/atmosphere.

---

## Implementation Guardrails (When Building)

1. **Metadata schema** for every asset: `{ source: "apollo-field" | "ai-generated", approvedForPublic: boolean, caption, alt, serviceTags[] }`
2. **AI assets** stored separately from evidence blob keys (e.g. `public/images/ai/` vs CMS evidence records)
3. **Alt text** must not claim AI images as completed work
4. **Real Work component** hard-rejects `source: ai-generated` at build/CMS validation
5. **Owner approval** required per image before public publish (per `APOLLO-OWNER-VERIFICATION.md` field evidence rules)
6. **Add `/photos` to asset pipeline** — optimize WebP/AVIF, responsive sizes; do not serve 4 MB JPEGs directly
7. **Winter hero AI** must not contradict real photos’ seasonal truth in adjacent proof sections without caption context

---

## Owner Approval Checklist (Before Any Images Go Live)

- [ ] Confirm real photo captions and privacy (no customer-identifying details without consent)
- [ ] Approve crown before/after pair for public Real Work
- [ ] Approve cropped versions of cluttered shots (gas fireplace, working with every chimney)
- [ ] Approve AI hero concept briefs (especially homepage winter scene)
- [ ] Approve educational diagram style (infographic vs photoreal — **recommend infographic** to avoid fake-job risk)
- [ ] Confirm WETT and cleaning heroes use “illustration” labeling until real inspection/cleaning photos exist
- [ ] Reject any AI asset that reads as documentary field photography

---

## Summary

| Question | Answer |
| --- | --- |
| Is the real library meaningful? | **Yes** — strong crown/masonry/gas coverage for proof modules |
| Is it enough for premium heroes? | **No** — heroes need AI atmosphere or heavy crop of `IMG_0354` only |
| Biggest real gaps? | WETT, cleaning, wood-burning, electric, flashing close-ups, winter scenes |
| Highest-value AI? | Homepage hero + 2–3 educational diagrams + cleaning/WETT service heroes |
| Generate AI now? | **No** — await owner approval of this strategy and per-asset briefs |

**Hierarchy:** AI/curated visual → attention · Real Apollo work → proof · CTA → conversion.
