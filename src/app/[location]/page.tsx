import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocationHubView } from "@/components/location-hub-view";
import { getLocationHubContent } from "@/lib/content/location-hubs";
import { cities } from "@/lib/cities";
import { createPageMetadata } from "@/lib/seo";

type Params = { location: string };

export function generateStaticParams() {
  return cities.map((city) => ({ location: city.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { location } = await params;
  const hub = getLocationHubContent(location);
  if (!hub) {
    return {};
  }

  return createPageMetadata({
    title: hub.metaTitle,
    description: hub.metaDescription,
    path: `/${hub.slug}`,
  });
}

export default async function LocationHubPage({ params }: { params: Promise<Params> }) {
  const { location } = await params;
  const hub = getLocationHubContent(location);
  if (!hub) {
    notFound();
  }

  return <LocationHubView hub={hub} />;
}
