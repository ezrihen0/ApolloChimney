import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";

import { AnalyticsEvents } from "@/components/analytics-events";
import { GoogleAnalyticsHead } from "@/components/google-analytics";
import { GoogleAnalyticsTracker } from "@/components/google-analytics-tracker";
import { SiteChrome } from "@/components/site-chrome";
import { StructuredData } from "@/components/structured-data";
import { VercelAnalytics } from "@/components/vercel-analytics";
import { cities } from "@/lib/cities";
import { siteConfig } from "@/lib/site";

import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-next",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-next",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Apollo Chimney & Fireplace | Chimney, Fireplace & WETT Service in Ottawa",
    template: "%s | Apollo Chimney & Fireplace",
  },
  description: siteConfig.description,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  icons: {
    icon: [
      { url: "/images/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/images/brand/apple-touch-icon.png",
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

function publicJsonLd() {
  const logoUrl = new URL(siteConfig.logo, siteConfig.url).toString();
  const areaServed = cities.map((city) => ({
    "@type": "Place",
    name: city.name,
  }));

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: logoUrl,
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}#organization` },
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}#localbusiness`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    image: new URL("/opengraph-image", siteConfig.url).toString(),
    logo: logoUrl,
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    areaServed,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "07:00",
        closes: "20:00",
      },
    ],
  };

  return [website, organization, localBusiness];
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        <GoogleAnalyticsHead />
      </head>
      <body className={`${display.variable} ${body.variable}`}>
        <StructuredData data={publicJsonLd()} />
        <SiteChrome>{children}</SiteChrome>
        <GoogleAnalyticsTracker />
        <AnalyticsEvents />
        <VercelAnalytics />
      </body>
    </html>
  );
}
