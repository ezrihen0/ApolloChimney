import { cities, type CitySlug } from "@/lib/cities";

export const coverageCommunities = [
  "Nepean",
  "Kemptville",
  "Rockland",
  "Carleton Place",
  "Almonte",
  "Russell",
  "Embrun",
  "Winchester",
  "Arnprior",
  "Smiths Falls",
] as const;

export const locations = cities.map((city) => ({
  slug: city.slug,
  name: city.name,
  role: city.slug === "ottawa" ? ("primaryMarket" as const) : ("primaryHub" as const),
  publishHub: true,
  noPhysicalOffice: true as const,
  localContext: city.chooserBlurb,
}));

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}

export function isLocationSlug(value: string): value is CitySlug {
  return locations.some((location) => location.slug === value);
}
