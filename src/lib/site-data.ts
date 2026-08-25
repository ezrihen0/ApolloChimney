import { cities, defaultCitySlug, type CitySlug } from "@/lib/cities";
import { siteConfig as apolloSite } from "@/lib/site";
import {
  getServiceHref,
  publicServices,
  type CanonicalServiceSlug,
} from "@/lib/services";

export const siteConfig = {
  name: apolloSite.name,
  shortName: apolloSite.shortName,
  legalName: apolloSite.legalName,
  description: apolloSite.description,
  url: apolloSite.url,
  phoneDisplay: apolloSite.phoneDisplay,
  phoneHref: apolloSite.phoneHref,
  email: apolloSite.email,
  serviceRadius: apolloSite.serviceRadius,
  hoursLabel: apolloSite.hoursLabel,
  hoursDetail: apolloSite.hoursDetail,
  mapEmbedUrl: apolloSite.mapEmbedUrl,
  serviceAreas: cities.find((city) => city.slug === defaultCitySlug)?.serviceAreas ?? [],
  socialPreview: "/opengraph-image",
} as const;

export const services = publicServices.map((service) => ({
  slug: service.slug,
  title: service.title,
  navLabel: service.navLabel,
  tagline: service.tagline,
  description: service.summary,
  bullets: service.problems,
  image: "",
  icon: "",
  formLabel: service.title,
  family: service.family,
}));

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceLandingFaq = {
  question: string;
  answer: string;
};

export type ServiceLandingPage = {
  slug: CanonicalServiceSlug;
  title: string;
  navLabel: string;
  menuDescription: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  cityMetaTitle: (cityName: string) => string;
  cityMetaDescription: (cityName: string) => string;
  cityKeywords: (cityName: string) => readonly string[];
  keywords: readonly string[];
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  cityHeroTitle: (cityName: string) => string;
  directAnswer: {
    province: readonly string[];
    city: (cityName: string) => readonly string[];
  };
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  included: readonly string[];
  relatedServices: readonly string[];
  faqs: readonly ServiceLandingFaq[];
};

export const serviceLandingPages: readonly ServiceLandingPage[] = publicServices.map((service) => ({
  slug: service.slug,
  title: service.title,
  navLabel: service.navLabel,
  menuDescription: service.tagline,
  cardDescription: service.summary,
  metaTitle: `${service.title} in Ottawa | Apollo Chimney & Fireplace`,
  metaDescription: service.summary,
  cityMetaTitle: (cityName) => `${service.title} in ${cityName} | Apollo Chimney & Fireplace`,
  cityMetaDescription: (cityName) => `${service.summary} Serving ${cityName} and the Ottawa area.`,
  cityKeywords: (cityName) => [service.title, cityName, "Ottawa", "Ontario"],
  keywords: [service.title, "Ottawa", "Ontario"],
  eyebrow: service.navLabel,
  heroTitle: service.title,
  heroDescription: service.summary,
  cityHeroTitle: (cityName) => `${service.title} in ${cityName}`,
  directAnswer: {
    province: [service.summary],
    city: (cityName) => [`${service.summary} Apollo serves ${cityName} as an Ottawa-area service hub.`],
  },
  image: "",
  imageAlt: service.title,
  secondaryImage: "",
  secondaryImageAlt: service.title,
  included: service.problems,
  relatedServices: [],
  faqs: [],
}));

export function getServiceLandingPage(slug: string) {
  return serviceLandingPages.find((page) => page.slug === slug);
}

export function getServiceLandingHref(slug: string, city?: CitySlug | null) {
  return getServiceHref(slug, city ?? undefined);
}

export function getServiceDetailPath(serviceSlug: string) {
  return getServiceHref(serviceSlug);
}

export function getCityServiceMetadata(servicePage: ServiceLandingPage, cityName: string) {
  return {
    title: servicePage.cityMetaTitle(cityName),
    description: servicePage.cityMetaDescription(cityName),
  };
}

export function getCityServiceKeywords(slug: string, cityName: string) {
  const page = getServiceLandingPage(slug);
  return page ? [...page.cityKeywords(cityName)] : [cityName];
}

export function getCityServiceCardDescription(slug: string, cityName: string) {
  const page = getServiceLandingPage(slug);
  return page?.cityMetaDescription(cityName) ?? `${slug} in ${cityName}`;
}
