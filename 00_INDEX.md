# Global SOT Export Package — Apollo Ontario

## Purpose

This package extracts the **reusable technical and operational architecture** from the Phoenix production website into a brand-neutral **GLOBAL Source of Truth (SOT)**. It is intended to be manually copied into the Apollo repository before Ontario implementation begins.

This is **documentation extraction only**. It does not modify Phoenix production code and does not implement Apollo.

## Source Repository

- **Repository:** Phoenix fireplace repair Next.js monolith (`papoon_fireplacerepair`)
- **Export date:** 2026-08-25
- **Authority:** Production code in `src/` wins over all other documentation

## Authoritative Files

| Priority | Source | Use |
|----------|--------|-----|
| 1 | `src/` production code | Primary authority for all GLOBAL SOT content |
| 2 | This package (`docs/sot-export/apollo-ontario/`) | Brand-neutral architecture export |
| 3 | `docs/features/*.md` | Secondary implementation notes — verify against code |
| 4 | `docs/sot/Phoenix_Project_SOT_V1.md` | Market-specific Phoenix SOT — patterns only, not copy |
| 5 | `docs/content/article-source/*` | **DO NOT COPY** — Alberta research results |

## Package Contents

| File | Description |
|------|-------------|
| [00_INDEX.md](./00_INDEX.md) | This file — master index |
| [01_GLOBAL_PLATFORM_SOT.md](./01_GLOBAL_PLATFORM_SOT.md) | Reusable technical engine |
| [02_GLOBAL_ADMIN_OPERATIONS_SOT.md](./02_GLOBAL_ADMIN_OPERATIONS_SOT.md) | Admin operating system |
| [03_GLOBAL_LEADS_AND_CONVERSION_SOT.md](./03_GLOBAL_LEADS_AND_CONVERSION_SOT.md) | Lead engine |
| [04_GLOBAL_CONTENT_SEO_SOT.md](./04_GLOBAL_CONTENT_SEO_SOT.md) | SEO and content architecture |
| [05_GLOBAL_SECURITY_STORAGE_DEPLOYMENT_SOT.md](./05_GLOBAL_SECURITY_STORAGE_DEPLOYMENT_SOT.md) | Auth, storage, deployment |
| [06_GLOBAL_CONFIG_MATRIX.md](./06_GLOBAL_CONFIG_MATRIX.md) | Classified configuration matrix |
| [07_APOLLO_ONTARIO_ADAPTER.md](./07_APOLLO_ONTARIO_ADAPTER.md) | Ontario adaptation guide |
| [08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md](./08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md) | Full migration matrix |
| [09_APOLLO_IMPLEMENTATION_RUNBOOK.md](./09_APOLLO_IMPLEMENTATION_RUNBOOK.md) | Future execution sequence |
| [10_APOLLO_ACCEPTANCE_CHECKLIST.md](./10_APOLLO_ACCEPTANCE_CHECKLIST.md) | Production validation checklist |

## Recommended Reading Order

1. **00_INDEX.md** — orientation
2. **01_GLOBAL_PLATFORM_SOT.md** — understand the engine
3. **05_GLOBAL_SECURITY_STORAGE_DEPLOYMENT_SOT.md** — auth and storage boundaries
4. **02_GLOBAL_ADMIN_OPERATIONS_SOT.md** — admin workflows
5. **03_GLOBAL_LEADS_AND_CONVERSION_SOT.md** — lead pipeline
6. **04_GLOBAL_CONTENT_SEO_SOT.md** — SEO and CMS
7. **06_GLOBAL_CONFIG_MATRIX.md** — what to keep vs replace
8. **07_APOLLO_ONTARIO_ADAPTER.md** — Ontario-specific adaptation rules
9. **08_PHOENIX_TO_APOLLO_CHANGE_MATRIX.md** — migration scope
10. **09_APOLLO_IMPLEMENTATION_RUNBOOK.md** — phased execution plan
11. **10_APOLLO_ACCEPTANCE_CHECKLIST.md** — production QA

## Apollo Migration Sequence

```
Phoenix production code
        ↓
Extract reusable engine (this package)
        ↓
GLOBAL SOT (files 01–06)
        ↓
Apollo Ontario Adapter (file 07)
        ↓
Manual copy into Apollo repository
        ↓
Phased implementation (file 09)
        ↓
Production validation (file 10)
```

**Never:**

```
Phoenix Alberta → copy everything → rename Phoenix → Apollo → rename Alberta → Ontario
```

That approach is technically unsound and dangerous for SEO and regulatory accuracy.

## Classification Legend

Used throughout this package:

| Classification | Meaning |
|----------------|---------|
| **GLOBAL** | Reusable engine — keep as-is |
| **BRAND** | Business identity — replace for Apollo |
| **MARKET** | Geography/regulatory market — replace for Ontario |
| **BUSINESS** | Service catalog and operational content — validate for Apollo |
| **SECURITY** | Auth, cookies, secrets — reconfigure per deploy |
| **VERIFY** | Confirm against Apollo requirements before copying |
| **DO NOT COPY** | Market-specific content that must not migrate |

## Special Markers

- **ONTARIO VERIFICATION REQUIRED** — regulatory or geographic claim that needs separate Ontario research before publishing
- **APOLLO GAP — DESIGN DECISION REQUIRED** — Phoenix lacks this or Apollo state is unknown

---

> **WARNING**
>
> This package contains **architecture and operating patterns only**.
>
> It must **not** be treated as market-specific legal, regulatory, geographic, or business content for Ontario.
>
> All building code, fire code, municipal, gas, chimney, permit, inspection, WETT, and insurance claims require separate Ontario verification before Apollo publishing.
