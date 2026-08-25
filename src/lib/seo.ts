import type { Metadata } from "next";

import { countWords } from "@/lib/cms/helpers";
import type { Article } from "@/lib/cms/types";
import { getCityBySlug, getCityHref, type CitySlug } from "@/lib/cities";
import { siteConfig } from "@/lib/site";

type MetadataOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  imagePath?: string;
  imageAlt?: string;
  openGraphType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

function buildShareImages(imagePath?: string, imageAlt?: string) {
  if (imagePath) {
    return [
      {
        url: absoluteUrl(imagePath),
        alt: imageAlt || `${siteConfig.name} image`,
      },
    ];
  }

  return [
    {
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
      alt:
        imageAlt ||
        "Apollo Chimney & Fireplace brand and service overview",
    },
  ];
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  imagePath,
  imageAlt,
  openGraphType = "website",
  publishedTime,
  modifiedTime,
  authors = [],
}: MetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const shareImages = buildShareImages(imagePath, imageAlt || title);
  const twitterImage = absoluteUrl(imagePath || "/twitter-image");

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: openGraphType,
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_CA",
      images: shareImages,
      ...(openGraphType === "article"
        ? {
          publishedTime,
          modifiedTime,
          authors,
        }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [twitterImage],
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function getVerifiedSameAsUrls() {
  const urls: string[] = [];
  const googleBusinessProfileUrl = process.env.GOOGLE_BUSINESS_PROFILE_URL?.trim();

  if (googleBusinessProfileUrl) {
    urls.push(googleBusinessProfileUrl);
  }

  const extraUrls = process.env.BUSINESS_SAME_AS_URLS?.trim();

  if (extraUrls) {
    urls.push(
      ...extraUrls
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean),
    );
  }

  return urls;
}

function getVerifiedPostalAddress() {
  const streetAddress = process.env.BUSINESS_STREET_ADDRESS?.trim() || siteConfig.address.street;
  const addressLocality = process.env.BUSINESS_ADDRESS_LOCALITY?.trim() || siteConfig.address.locality;
  const addressRegion = process.env.BUSINESS_ADDRESS_REGION?.trim() || siteConfig.address.region;
  const postalCode = process.env.BUSINESS_ADDRESS_POSTAL_CODE?.trim() || siteConfig.address.postalCode;
  const addressCountry = process.env.BUSINESS_ADDRESS_COUNTRY?.trim() || siteConfig.address.country;

  return {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry,
  };
}

function getVerifiedGeoCoordinates() {
  const latitude = process.env.BUSINESS_GEO_LATITUDE?.trim() || String(siteConfig.geo.latitude);
  const longitude = process.env.BUSINESS_GEO_LONGITUDE?.trim() || String(siteConfig.geo.longitude);
  const lat = Number(latitude);
  const lng = Number(longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return undefined;
  }

  return {
    "@type": "GeoCoordinates",
    latitude: lat,
    longitude: lng,
  };
}

export function buildLocalBusinessSchema(city?: CitySlug) {
  const logoUrl = absoluteUrl(siteConfig.logo);
  const cityConfig = city ? getCityBySlug(city) : undefined;
  const areaServed = (
    cityConfig
      ? [cityConfig.name]
      : ["Ottawa", "Kanata", "Barrhaven", "Orleans", "Stittsville", "Manotick"]
  ).map((area) => ({
    "@type": "Place",
    name: area,
  }));
  const address = getVerifiedPostalAddress();
  const geo = address ? getVerifiedGeoCoordinates() : undefined;
  const sameAs = getVerifiedSameAsUrls();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}#localbusiness`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    image: absoluteUrl("/opengraph-image"),
    logo: logoUrl,
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    areaServed,
    description: cityConfig
      ? `${siteConfig.legalName} provides chimney, fireplace, and WETT inspection service in ${cityConfig.name}. ${cityConfig.name} is a service-area hub, not a separate office.`
      : siteConfig.description,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "07:00",
        closes: "20:00",
      },
    ],
    ...(address ? { address } : {}),
    ...(geo ? { geo } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildServiceSchema(
  name: string,
  description: string,
  path: string,
  city?: CitySlug,
) {
  const cityConfig = city ? getCityBySlug(city) : undefined;
  const serviceUrl = absoluteUrl(path);
  const areaServed = (cityConfig
    ? [cityConfig.name, ...cityConfig.serviceAreas]
    : ["Ottawa", "Kanata", "Barrhaven", "Orleans", "Stittsville", "Manotick"]
  ).map((area) => ({
    "@type": "Place",
    name: area,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    serviceType: name,
    name,
    description,
    areaServed,
    provider: {
      "@type": "LocalBusiness",
      "@id": cityConfig ? absoluteUrl(getCityHref(cityConfig.slug)) : siteConfig.url,
      name: siteConfig.legalName,
      telephone: cityConfig?.phoneHref || siteConfig.phoneHref,
      url: cityConfig ? absoluteUrl(getCityHref(cityConfig.slug)) : siteConfig.url,
    },
    url: serviceUrl,
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": siteConfig.url,
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
  };
}

export function buildArticleSchema(article: Article, _city?: CitySlug) {
  const path = `/articles/${article.slug}`;
  const articleUrl = absoluteUrl(path);
  const imageUrl = article.coverImage ? absoluteUrl(article.coverImage) : absoluteUrl("/opengraph-image");
  const authorSchema =
    article.authorType === "person"
      ? {
          "@type": "Person",
          name: article.authorName,
        }
      : {
          "@type": "Organization",
          name: article.authorName,
        };

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": articleUrl,
    mainEntityOfPage: articleUrl,
    headline: article.title,
    description: article.excerpt,
    articleBody: article.body,
    keywords: article.keywords.join(", "),
    wordCount: countWords(article.body),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: authorSchema,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.logo),
      },
    },
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
  };
}

export function buildWebsiteSchema() {
  const logoUrl = absoluteUrl(siteConfig.logo);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
  };
}