import type { Article, SiteSettings } from "@/lib/cms/types";
import { siteConfig } from "@/lib/site";

export const defaultSiteSettings: SiteSettings = {
  businessName: siteConfig.name,
  legalName: siteConfig.legalName,
  siteUrl: siteConfig.url,
  phoneDisplay: siteConfig.phoneDisplay,
  phoneHref: siteConfig.phoneHref,
  email: siteConfig.email,
  sendingEmail: siteConfig.email,
  hoursLabel: siteConfig.hoursLabel,
  hoursDetail: `${siteConfig.hoursDetail} Ottawa time`,
  serviceRadius: siteConfig.serviceRadius,
  mapEmbedUrl: siteConfig.mapEmbedUrl,
  socialPreview: "/opengraph-image",
  defaultAuthorName: "Apollo Editorial Team",
  blogIndexTitle: "Fireplace & Chimney Advice for Ottawa-Area Homes",
  blogIndexDescription:
    "Practical fireplace, chimney, WETT, and masonry guidance for Ontario homeowners. Unpublished regulatory claims stay marked for Ontario verification.",
  aiProvider: "openai",
  aiModel: process.env.OPENAI_MODEL || "gpt-4.1",
  aiSystemPrompt:
    "Write practical, trustworthy articles for Ontario homeowners about fireplaces, chimneys, gas appliances, WETT inspections, and masonry repair. Default to general Ontario authority content. Use a city only when supplied context shows geography changes the answer. Separate code, official guidance, manufacturer rules, best practice, and Apollo field notes. Mark unverified regulatory statements as ONTARIO VERIFICATION REQUIRED and do not present them as published law. Do not invent jobs, photos, ratings, or legal requirements. Avoid fluff, unsafe DIY, and keyword stuffing. Open with a direct answer, then evidence and a relevant Apollo service link. Never mention Alberta, Calgary, Edmonton, or Phoenix.",
  sendLeadEmails: true,
  notificationEmail: siteConfig.email,
  googleAppPassword: "",
};

export const defaultArticles: Article[] = [];
