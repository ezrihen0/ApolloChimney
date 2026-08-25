import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RevenueLandingPage } from "@/components/revenue-landing-page";
import { getRevenuePage } from "@/lib/content/revenue-pages";
import { OTTAWA_REVENUE_SLUGS } from "@/lib/services";
import { createPageMetadata } from "@/lib/seo";

type Params = { location: string; service: string };

export function generateStaticParams() {
  return OTTAWA_REVENUE_SLUGS.map((service) => ({ location: "ottawa", service }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { location, service } = await params;
  const page = getRevenuePage(location, service);
  if (!page) {
    return {};
  }

  return createPageMetadata({
    title: page.metaTitle.replace(/\s+\|\s+Apollo$/, ""),
    description: page.metaDescription,
    path: `/ottawa/${page.slug}`,
  });
}

export default async function OttawaRevenuePage({ params }: { params: Promise<Params> }) {
  const { location, service } = await params;
  const page = getRevenuePage(location, service);
  if (!page) {
    notFound();
  }

  return <RevenueLandingPage page={page} />;
}
