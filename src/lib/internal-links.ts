import { getCityBySlug, getCityHref, isCitySlug, type CitySlug } from "@/lib/cities";
import { getServiceHref, resolveCanonicalServiceSlug } from "@/lib/services";
import { getServiceLandingPage } from "@/lib/site-data";

export type ContextualLink = {
  title: string;
  description: string;
  path: string;
};

export function resolvePublicServiceHref(serviceSlug: string, city?: CitySlug) {
  return getServiceHref(serviceSlug, city);
}

export function resolveRelatedServiceLink(
  slug: string,
  city: CitySlug,
): { href: string; title: string; description: string } | null {
  const canonical = resolveCanonicalServiceSlug(slug === "wett-inspections" ? "wett-inspection" : slug);

  if (!canonical) {
    return null;
  }

  const landing = getServiceLandingPage(canonical);
  const cityConfig = getCityBySlug(city);
  const cityName = cityConfig?.name ?? city;

  if (canonical === "wett-inspection") {
    return {
      href: getServiceHref("wett-inspection", city),
      title: landing?.title ?? "WETT Inspection",
      description:
        landing?.directAnswer.city(cityName)[0] ??
        "Book inspection documentation when insurance, a sale, or appliance verification requires a report.",
    };
  }

  if (!landing) {
    return null;
  }

  return {
    href: getServiceHref(canonical, city),
    title: landing.title,
    description: landing.directAnswer.city(cityName)[0],
  };
}

export function getWettContextualLinks(city?: CitySlug): ContextualLink[] {
  return [
    {
      title: "Chimney cleaning",
      description:
        "When draft, creosote buildup, or venting concerns appear during or after an inspection review—not every WETT file requires sweeping, but many homeowners use this page to plan the next visit.",
      path: getServiceHref("chimney-cleaning", city),
    },
    {
      title: "Chimney repair",
      description:
        "If visible crown, cap, brick, or liner issues show up in inspection findings, this page covers structural repair scope separate from the inspection appointment itself.",
      path: getServiceHref("chimney-repair", city),
    },
    {
      title: "WETT inspection guidance",
      description:
        "Read when to book, what to prepare, and how inspection timing differs from repair or sweeping visits.",
      path: "/articles/when-to-book-a-wett-inspection",
    },
  ];
}

export function getGasRepairContextualLinks(city: CitySlug): ContextualLink[] {
  return [
    {
      title: "Chimney leak repair",
      description:
        "When water stains, wet masonry, or flashing issues show up alongside gas fireplace symptoms, leak diagnosis is a separate visit from appliance repair.",
      path: getServiceHref("chimney-leak-repair", city),
    },
    {
      title: "WETT Inspection",
      description:
        "Inspection documentation for insurance, real-estate, and wood-burning system reviews when a report is required.",
      path: getServiceHref("wett-inspection", city),
    },
    {
      title: "Gas fireplace troubleshooting guide",
      description:
        "Informational checks for ignition and shutdown symptoms before you book a repair visit.",
      path: `/articles/gas-fireplace-not-turning-on`,
    },
  ];
}

export function getCityHubLinks(city: CitySlug): ContextualLink[] {
  return [
    {
      title: "Service directory",
      description: "Compare repair, WETT, cleaning, leak, and fireplace options in one place.",
      path: "/services",
    },
    {
      title: "Gas fireplace repair",
      description: "Book diagnostics when the unit will not ignite, shuts off, or shows weak flame performance.",
      path: getServiceHref("gas-fireplace-repair", city),
    },
    {
      title: "WETT Inspection",
      description: "Inspection documentation for insurance, real-estate, and wood-burning system reviews.",
      path: getServiceHref("wett-inspection", city),
    },
    {
      title: "Articles",
      description: "Homeowner guidance on maintenance timing, WETT requests, and common fireplace symptoms.",
      path: "/articles",
    },
    {
      title: "About Apollo",
      description: "Who publishes this site, which markets we serve, and how service categories fit together.",
      path: "/about",
    },
  ];
}

export function resolveContextualLinkHref(path: string, city?: CitySlug) {
  if (!city) {
    return path;
  }

  if (path === "/articles" || path.startsWith("/articles/")) {
    return path;
  }

  if (path === "/services" || path.startsWith("/services/") || path === "/about" || path === "/contact") {
    return path;
  }

  const firstSegment = path.split("?")[0].split("/").filter(Boolean)[0];

  if (firstSegment && isCitySlug(firstSegment)) {
    return path;
  }

  return getCityHref(city, path);
}

export function getGasTroubleshootingArticleSlug(_city: CitySlug) {
  return "gas-fireplace-not-turning-on";
}
