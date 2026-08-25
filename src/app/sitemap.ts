import type { MetadataRoute } from "next";

import { listArticles } from "@/lib/cms/storage";
import { getArticleHref } from "@/lib/cms/helpers";
import { cities } from "@/lib/cities";
import { OTTAWA_REVENUE_SLUGS, publicServices } from "@/lib/services";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await listArticles();
  const now = new Date();

  const staticPaths = [
    "/",
    "/services",
    "/service-areas",
    "/about",
    "/contact",
    "/articles",
    ...publicServices.map((service) => `/services/${service.slug}`),
    ...cities.map((city) => `/${city.slug}`),
    ...OTTAWA_REVENUE_SLUGS.map((slug) => `/ottawa/${slug}`),
  ];

  const articlePaths = articles
    .filter((article) => article.status === "published")
    .map((article) => getArticleHref(article));

  return [...staticPaths, ...articlePaths.filter((path, index, list) => list.indexOf(path) === index)].map(
    (path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority:
        path === "/"
          ? 1
          : path.startsWith("/ottawa/")
            ? 0.9
            : path.startsWith("/services/")
              ? 0.75
              : 0.65,
    }),
  );
}
