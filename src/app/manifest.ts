import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FDFBF7",
    theme_color: "#1A1A1A",
    icons: [
      {
        src: "/images/brand/apollo-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/images/brand/favicon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/brand/favicon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}