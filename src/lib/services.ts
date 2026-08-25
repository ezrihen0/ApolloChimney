export const SERVICE_FAMILIES = [
  "gas-fireplace",
  "chimney",
  "wett",
  "wood-burning",
  "electric",
] as const;

export type ServiceFamily = (typeof SERVICE_FAMILIES)[number];

export const CANONICAL_SERVICE_SLUGS = [
  "gas-fireplace-repair",
  "chimney-repair",
  "chimney-cleaning",
  "wett-inspection",
  "chimney-leak-repair",
  "wood-burning-fireplace-repair",
  "electric-fireplace-repair",
] as const;

export type CanonicalServiceSlug = (typeof CANONICAL_SERVICE_SLUGS)[number];

export const OTTAWA_REVENUE_SLUGS = [
  "gas-fireplace-repair",
  "chimney-repair",
  "chimney-cleaning",
  "wett-inspection",
  "chimney-leak-repair",
] as const;

export type OttawaRevenueSlug = (typeof OTTAWA_REVENUE_SLUGS)[number];

export const FEATURED_SERVICE_SLUGS = [
  "gas-fireplace-repair",
  "chimney-repair",
  "chimney-cleaning",
  "wett-inspection",
] as const;

export type ServicePublishMode = "corePage" | "ottawaRevenue";

export type Service = {
  slug: CanonicalServiceSlug;
  family: ServiceFamily;
  title: string;
  navLabel: string;
  tagline: string;
  summary: string;
  problems: readonly string[];
  status: "active";
  publishMode: ServicePublishMode;
  priority: "alpha4" | "alpha3" | "future";
};

export const services: readonly Service[] = [
  {
    slug: "gas-fireplace-repair",
    family: "gas-fireplace",
    title: "Gas Fireplace Repair",
    navLabel: "Gas Fireplace Repair",
    tagline: "Pilot, ignition, burner, and control diagnosis for gas fireplaces.",
    summary:
      "Repair and maintenance for gas fireplaces that will not ignite, shut down, or run poorly.",
    problems: [
      "Pilot light will not stay lit",
      "Ignition clicking with no flame",
      "Weak or uneven flame",
      "Blower or remote not working",
    ],
    status: "active",
    publishMode: "ottawaRevenue",
    priority: "alpha4",
  },
  {
    slug: "chimney-repair",
    family: "chimney",
    title: "Chimney Repair",
    navLabel: "Chimney Repair",
    tagline: "Masonry, crown, cap, flashing, liner, and rebuild work.",
    summary: "Chimney repair, masonry, leak-related masonry, liner, and rebuild scope.",
    problems: [
      "Spalling or missing brick",
      "Damaged crown or cap",
      "Failed flashing",
      "Unstable masonry",
    ],
    status: "active",
    publishMode: "ottawaRevenue",
    priority: "alpha4",
  },
  {
    slug: "chimney-cleaning",
    family: "chimney",
    title: "Chimney Cleaning",
    navLabel: "Chimney Cleaning",
    tagline: "Sweeping and inspection of the flue path.",
    summary: "Chimney cleaning and sweeping for wood-burning and related venting systems.",
    problems: [
      "Smoke entering the room",
      "Visible creosote",
      "Restricted draft",
      "Overdue seasonal sweep",
    ],
    status: "active",
    publishMode: "ottawaRevenue",
    priority: "alpha4",
  },
  {
    slug: "wett-inspection",
    family: "wett",
    title: "WETT Inspection",
    navLabel: "WETT Inspection",
    tagline: "WETT-certified inspection capability, Levels 1, 2, and 3.",
    summary: "WETT inspections for real estate, insurance, and solid-fuel system documentation.",
    problems: [
      "Home sale or insurance request",
      "Need a written inspection report",
      "Clearance or liner questions",
      "Level 2 or 3 inspection requested",
    ],
    status: "active",
    publishMode: "ottawaRevenue",
    priority: "alpha4",
  },
  {
    slug: "chimney-leak-repair",
    family: "chimney",
    title: "Chimney Leak Repair",
    navLabel: "Chimney Leak Repair",
    tagline: "Crown, cap, flashing, and water-entry diagnosis.",
    summary: "Find and repair chimney water entry at crowns, caps, flashing, and masonry.",
    problems: [
      "Water stains near the fireplace",
      "Wet masonry after rain",
      "Rusted damper or cap",
      "Interior ceiling leaks around the chimney",
    ],
    status: "active",
    publishMode: "ottawaRevenue",
    priority: "alpha4",
  },
  {
    slug: "wood-burning-fireplace-repair",
    family: "wood-burning",
    title: "Wood-Burning Fireplace Repair",
    navLabel: "Wood-Burning Repair",
    tagline: "Firebox, damper, smoke chamber, and draft repair.",
    summary: "Wood-burning fireplace, firebox, smoke chamber, damper, and draft repair.",
    problems: [
      "Cracked firebrick",
      "Damper stuck or missing",
      "Smoke spillage",
      "Poor draft",
    ],
    status: "active",
    publishMode: "corePage",
    priority: "alpha3",
  },
  {
    slug: "electric-fireplace-repair",
    family: "electric",
    title: "Electric Fireplace Repair",
    navLabel: "Electric Fireplace",
    tagline: "Heater, blower, flame-effect, and control diagnosis.",
    summary: "Electric fireplace diagnostics for heaters, blowers, flame effects, and controls.",
    problems: [
      "No heat",
      "Fan noise or failure",
      "Flame effect not working",
      "Control or remote failure",
    ],
    status: "active",
    publishMode: "corePage",
    priority: "future",
  },
];

export const publicServices = services.filter((service) => service.status === "active");

export function isCanonicalServiceSlug(value: string): value is CanonicalServiceSlug {
  return (CANONICAL_SERVICE_SLUGS as readonly string[]).includes(value);
}

export function isOttawaRevenueSlug(value: string): value is OttawaRevenueSlug {
  return (OTTAWA_REVENUE_SLUGS as readonly string[]).includes(value);
}

export function resolveCanonicalServiceSlug(slug: string): CanonicalServiceSlug | undefined {
  if (isCanonicalServiceSlug(slug)) {
    return slug;
  }

  const aliases: Record<string, CanonicalServiceSlug> = {
    "gas-fireplace-repairs": "gas-fireplace-repair",
    "wood-burning-fireplace-repairs": "wood-burning-fireplace-repair",
    "electric-fireplace-repairs": "electric-fireplace-repair",
    "venting-chimney-repairs": "chimney-repair",
    "chimney-sweeping-inspection": "chimney-cleaning",
    "chimney-repair-masonry": "chimney-repair",
    "wett-inspections": "wett-inspection",
    wett: "wett-inspection",
  };

  return aliases[slug];
}

export function getPublicService(slug: string) {
  const canonical = resolveCanonicalServiceSlug(slug);
  return publicServices.find((service) => service.slug === canonical);
}

export function getServicePath(slug: string) {
  const canonical = resolveCanonicalServiceSlug(slug);
  return canonical ? `/services/${canonical}` : "/services";
}

export function getOttawaRevenuePath(slug: string) {
  const canonical = resolveCanonicalServiceSlug(slug);
  if (canonical && isOttawaRevenueSlug(canonical)) {
    return `/ottawa/${canonical}`;
  }
  return getServicePath(slug);
}

export function getServiceHref(slug: string, city?: string | null) {
  const canonical = resolveCanonicalServiceSlug(slug);
  if (!canonical) {
    return "/services";
  }

  if (city === "ottawa" && isOttawaRevenueSlug(canonical)) {
    return `/ottawa/${canonical}`;
  }

  return `/services/${canonical}`;
}

export function getCanonicalService(slug: string) {
  return getPublicService(slug);
}

export function getOttawaRevenueSlugs() {
  return [...OTTAWA_REVENUE_SLUGS];
}

export const SERVICE_FAMILY_LABELS: Record<ServiceFamily, string> = {
  "gas-fireplace": "Gas fireplace",
  chimney: "Chimney",
  wett: "WETT",
  "wood-burning": "Wood-burning",
  electric: "Electric",
};

export const canonicalServices = services;
