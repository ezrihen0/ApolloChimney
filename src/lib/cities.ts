import type { PublicSiteSettings } from "@/lib/cms/types";

export const CITY_SLUGS = [
  "ottawa",
  "kanata",
  "barrhaven",
  "orleans",
  "stittsville",
  "manotick",
] as const;

export type CitySlug = (typeof CITY_SLUGS)[number];

export type CityStatus = "full" | "placeholder";

export type CityDefinition = {
  slug: CitySlug;
  name: string;
  province: string;
  latitude: number;
  longitude: number;
  ecccCitypageId: string;
  dispatchLabel: string;
  chooserBlurb: string;
  serviceRadius: string;
  serviceAreas: string[];
  phoneDisplay: string;
  phoneHref: string;
  mapEmbedUrl: string;
  launchStage: CityStatus;
  contactFormEnabled: boolean;
  articlesEnabled: boolean;
  weatherContext: string;
  regulationContext: string;
  articleAudience: string;
  noPhysicalOffice: true;
};

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_APOLLO_PHONE?.trim() || "613.519.1344";
const PHONE_HREF = (process.env.NEXT_PUBLIC_APOLLO_PHONE_HREF?.trim() || "tel:+16135191344").replace(
  /^tel:/,
  "",
);

const OTTAWA_METRO_WEATHER_ID = "on-118";

const cityDefinitions: Record<CitySlug, CityDefinition> = {
  ottawa: {
    slug: "ottawa",
    name: "Ottawa",
    province: "Ontario",
    latitude: 45.3994,
    longitude: -75.7353,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Primary service hub",
    chooserBlurb:
      "Ottawa is Apollo’s primary service hub for gas fireplace repair, chimney work, cleaning, and WETT inspections.",
    serviceRadius: "Serving Ottawa and surrounding Ontario communities.",
    serviceAreas: ["The Glebe", "Westboro", "Hintonburg", "Centretown", "Nepean"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl:
      "https://maps.google.com/maps?q=1338%20Wellington%20St.%20W%20Unit%2010%20Ottawa%20ON&t=m&z=14&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Ottawa freeze-thaw cycles, cold winters, and spring thaw put stress on masonry, crowns, flashing, and seasonal gas fireplace demand.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: municipal, insurance, TSSA, and building-code claims must be researched from Ontario sources before publication.",
    articleAudience: "Ottawa homeowners, buyers, sellers, and property managers",
    noPhysicalOffice: true,
  },
  kanata: {
    slug: "kanata",
    name: "Kanata",
    province: "Ontario",
    latitude: 45.3276,
    longitude: -75.919,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Service-area hub",
    chooserBlurb: "Kanata is an Ottawa-area service hub. Apollo does not operate a separate Kanata office.",
    serviceRadius: "Serving Kanata as part of Apollo’s Ottawa-area coverage.",
    serviceAreas: ["Kanata Lakes", "Bridlewood", "Katimavik", "Morgan's Grant"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl: "https://maps.google.com/maps?q=Kanata%20ON&t=m&z=12&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Kanata shares Ottawa’s freeze-thaw masonry stress and winter heating demand.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: do not publish city-specific code or permit claims without Ontario verification.",
    articleAudience: "Kanata homeowners and property managers",
    noPhysicalOffice: true,
  },
  barrhaven: {
    slug: "barrhaven",
    name: "Barrhaven",
    province: "Ontario",
    latitude: 45.2726,
    longitude: -75.7363,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Service-area hub",
    chooserBlurb: "Barrhaven is an Ottawa-area service hub, not a separate Apollo office.",
    serviceRadius: "Serving Barrhaven as part of Apollo’s Ottawa-area coverage.",
    serviceAreas: ["Barrhaven", "Stonebridge", "Chapman Mills"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl: "https://maps.google.com/maps?q=Barrhaven%20Ottawa%20ON&t=m&z=12&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Barrhaven shares Ottawa’s winter heating load and freeze-thaw effects on chimney masonry.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: do not publish city-specific code or permit claims without Ontario verification.",
    articleAudience: "Barrhaven homeowners and property managers",
    noPhysicalOffice: true,
  },
  orleans: {
    slug: "orleans",
    name: "Orleans",
    province: "Ontario",
    latitude: 45.456,
    longitude: -75.512,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Service-area hub",
    chooserBlurb: "Orleans is an Ottawa-area service hub, not a separate Apollo office.",
    serviceRadius: "Serving Orleans as part of Apollo’s Ottawa-area coverage.",
    serviceAreas: ["Orleans", "Fallingbrook", "Chatelaine Village"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl: "https://maps.google.com/maps?q=Orleans%20Ottawa%20ON&t=m&z=12&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Orleans shares Ottawa metro winter conditions that affect chimneys, flashing, and gas fireplace use.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: do not publish city-specific code or permit claims without Ontario verification.",
    articleAudience: "Orleans homeowners and property managers",
    noPhysicalOffice: true,
  },
  stittsville: {
    slug: "stittsville",
    name: "Stittsville",
    province: "Ontario",
    latitude: 45.2603,
    longitude: -75.9213,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Service-area hub",
    chooserBlurb: "Stittsville is an Ottawa-area service hub, not a separate Apollo office.",
    serviceRadius: "Serving Stittsville as part of Apollo’s Ottawa-area coverage.",
    serviceAreas: ["Stittsville", "Jackson Trails"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl: "https://maps.google.com/maps?q=Stittsville%20ON&t=m&z=12&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Stittsville shares Ottawa’s freeze-thaw masonry stress and seasonal fireplace demand.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: do not publish city-specific code or permit claims without Ontario verification.",
    articleAudience: "Stittsville homeowners and property managers",
    noPhysicalOffice: true,
  },
  manotick: {
    slug: "manotick",
    name: "Manotick",
    province: "Ontario",
    latitude: 45.227,
    longitude: -75.681,
    ecccCitypageId: OTTAWA_METRO_WEATHER_ID,
    dispatchLabel: "Service-area hub",
    chooserBlurb: "Manotick is an Ottawa-area service hub, not a separate Apollo office.",
    serviceRadius: "Serving Manotick as part of Apollo’s Ottawa-area coverage.",
    serviceAreas: ["Manotick", "Rideau Forest"],
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    mapEmbedUrl: "https://maps.google.com/maps?q=Manotick%20ON&t=m&z=12&output=embed&iwloc=near",
    launchStage: "full",
    contactFormEnabled: true,
    articlesEnabled: true,
    weatherContext:
      "Manotick shares Ottawa-area winter conditions that affect chimneys, crowns, and heating appliances.",
    regulationContext:
      "ONTARIO VERIFICATION REQUIRED: do not publish city-specific code or permit claims without Ontario verification.",
    articleAudience: "Manotick homeowners and property managers",
    noPhysicalOffice: true,
  },
};

export const SERVICE_RADIUS_KM = 80;

export const defaultCitySlug: CitySlug = "ottawa";

export const cities = CITY_SLUGS.map((slug) => cityDefinitions[slug]);

export function isCitySlug(value: string): value is CitySlug {
  return (CITY_SLUGS as readonly string[]).includes(value);
}

export function getCityBySlug(value: string) {
  if (!isCitySlug(value)) {
    return undefined;
  }

  return cityDefinitions[value];
}

export function getCityHref(city: CitySlug, path = "/") {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${city}${normalizedPath}`;
}

export function isGeneralPublicPath(pathname?: string | null) {
  if (!pathname) {
    return false;
  }

  const path = pathname.split("?")[0];

  return (
    path === "/" ||
    path === "/services" ||
    path.startsWith("/services/") ||
    path === "/articles" ||
    path.startsWith("/articles/") ||
    path === "/service-areas" ||
    path === "/about" ||
    path === "/contact" ||
    path === "/request-service" ||
    path === "/thank-you"
  );
}

export function isPortalPath(pathname?: string | null) {
  if (!pathname) {
    return false;
  }

  return pathname.split("?")[0].startsWith("/portal");
}

const REQUEST_SERVICE_QUERY_SLUGS = new Set([
  "gas-fireplace-repair",
  "chimney-repair",
  "chimney-cleaning",
  "wett-inspection",
  "chimney-leak-repair",
  "wood-burning-fireplace-repair",
  "electric-fireplace-repair",
]);

export type RequestServiceHrefOptions = {
  city?: CitySlug | null;
  service?: string | null;
  problem?: string | null;
  urgency?: string | null;
  cta?: string | null;
  from?: string | null;
  source?: string | null;
};

function sanitizeRequestServiceFromPath(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const path = value.trim().split("?")[0];
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("://")) {
    return undefined;
  }

  if (/^\/(admin|api|portal)(\/|$)/.test(path)) {
    return undefined;
  }

  if (path.length > 200) {
    return undefined;
  }

  return path;
}

export function getRequestServiceHref(input?: CitySlug | null | RequestServiceHrefOptions) {
  const options: RequestServiceHrefOptions =
    input == null || typeof input === "string" ? { city: input || undefined } : input;

  const params = new URLSearchParams();

  if (options.city && isCitySlug(options.city)) {
    params.set("city", options.city);
  }

  if (options.service && REQUEST_SERVICE_QUERY_SLUGS.has(options.service)) {
    params.set("service", options.service);
  }

  const problem = options.problem?.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 500);
  if (problem) {
    params.set("problem", problem);
  }

  if (options.urgency?.trim()) {
    params.set("urgency", options.urgency.trim());
  }

  if (options.cta?.trim()) {
    params.set("cta", options.cta.trim());
  }

  const from = sanitizeRequestServiceFromPath(options.from);
  if (from) {
    params.set("from", from);
  }

  if (options.source?.trim()) {
    params.set("source", options.source.trim().slice(0, 120));
  }

  const query = params.toString();
  return query ? `/request-service?${query}` : "/request-service";
}

export function getCityFromPathname(pathname?: string | null) {
  if (!pathname) {
    return null;
  }

  const pathWithoutQuery = pathname.split("?")[0];
  const firstSegment = pathWithoutQuery.split("/").filter(Boolean)[0];

  return firstSegment && isCitySlug(firstSegment) ? firstSegment : null;
}

export function getScopedPath(path: string, city?: CitySlug | null) {
  if (!city) {
    return path;
  }

  const firstSegment = path.split("?")[0].split("/").filter(Boolean)[0];

  if (firstSegment && isCitySlug(firstSegment)) {
    return path;
  }

  return getCityHref(city, path);
}

export function getCitySettings(
  settings: PublicSiteSettings,
  city?: CitySlug | null,
): PublicSiteSettings {
  if (!city) {
    return settings;
  }

  const config = cityDefinitions[city];
  const blogIndexTitle = `Fireplace & Chimney Advice for ${config.name} Homes`;
  const blogIndexDescription = `Local fireplace, chimney, WETT, and masonry guidance for ${config.name} homeowners.`;

  return {
    ...settings,
    phoneDisplay: config.phoneDisplay,
    phoneHref: config.phoneHref.startsWith("tel:") ? config.phoneHref : `tel:${config.phoneHref}`,
    serviceRadius: config.serviceRadius,
    mapEmbedUrl: config.mapEmbedUrl,
    blogIndexTitle,
    blogIndexDescription,
  };
}

export function cityHasFullContent(city: CitySlug) {
  return cityDefinitions[city].launchStage === "full";
}

export function citySupportsContactForm(city?: CitySlug | null) {
  return city ? cityDefinitions[city].contactFormEnabled : false;
}

export function citySupportsArticles(city?: CitySlug | null) {
  return city ? cityDefinitions[city].articlesEnabled : false;
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function getDistanceInKilometers(
  fromLatitude: number,
  fromLongitude: number,
  toLatitude: number,
  toLongitude: number,
) {
  const earthRadiusKm = 6371;
  const deltaLatitude = toRadians(toLatitude - fromLatitude);
  const deltaLongitude = toRadians(toLongitude - fromLongitude);
  const fromLatitudeRadians = toRadians(fromLatitude);
  const toLatitudeRadians = toRadians(toLatitude);

  const a =
    Math.sin(deltaLatitude / 2) * Math.sin(deltaLatitude / 2) +
    Math.cos(fromLatitudeRadians) *
      Math.cos(toLatitudeRadians) *
      Math.sin(deltaLongitude / 2) *
      Math.sin(deltaLongitude / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

export function getNearestCityByCoordinates(latitude: number, longitude: number) {
  return cities.reduce((nearestCity, city) => {
    const currentDistance = getDistanceInKilometers(
      latitude,
      longitude,
      city.latitude,
      city.longitude,
    );
    const nearestDistance = getDistanceInKilometers(
      latitude,
      longitude,
      nearestCity.latitude,
      nearestCity.longitude,
    );

    return currentDistance < nearestDistance ? city : nearestCity;
  }, cities[0]);
}

export function evaluateServiceArea(latitude: number, longitude: number) {
  const nearest = getNearestCityByCoordinates(latitude, longitude);
  const distanceKm = Math.round(
    getDistanceInKilometers(latitude, longitude, nearest.latitude, nearest.longitude),
  );

  return {
    nearestCity: nearest.slug,
    nearestCityName: nearest.name,
    distanceKm,
    inCoverage: distanceKm <= SERVICE_RADIUS_KM,
  };
}
