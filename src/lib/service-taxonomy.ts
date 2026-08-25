export {
  CANONICAL_SERVICE_SLUGS,
  SERVICE_FAMILIES,
  SERVICE_FAMILY_LABELS,
  canonicalServices,
  getCanonicalService,
  getServiceHref,
  getServicePath,
  isCanonicalServiceSlug,
  resolveCanonicalServiceSlug,
  type CanonicalServiceSlug,
  type ServiceFamily,
} from "@/lib/services";

export type CanonicalService = import("@/lib/services").Service;
