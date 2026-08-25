import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/portal",
          "/portal/",
          "/request-service",
          "/thank-you",
          "/feed.xml?*",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}