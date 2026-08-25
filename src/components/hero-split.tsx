import Link from "next/link";
import type { ReactNode } from "react";

import { ResponsiveImage } from "@/components/media/responsive-image";
import { getRequestServiceHref } from "@/lib/cities";
import { AI_IMAGES } from "@/lib/images";
import type { ImageAsset } from "@/lib/images";
import { siteConfig } from "@/lib/site";

type HeroSplitProps = {
  eyebrow: string;
  title: string;
  description: string;
  asset?: ImageAsset;
  primaryHref?: string;
  primaryLabel?: string;
  layout?: "split" | "full";
  children?: ReactNode;
};

export function HeroSplit({
  eyebrow,
  title,
  description,
  asset = AI_IMAGES.heroHomepage,
  primaryHref = getRequestServiceHref({ cta: "hero" }),
  primaryLabel = "Request Service",
  layout = "split",
  children,
}: HeroSplitProps) {
  const isFull = layout === "full";

  return (
    <section className={isFull ? "hero-full" : "hero-split"}>
      <div className={`hero-split-media${asset ? "" : " is-fallback"}${isFull ? " is-full" : ""}`}>
        {asset ? (
          <ResponsiveImage
            asset={asset}
            allowedRoles={["ATTRACT", "CONVERT", "EXPLAIN"]}
            priority
            sizes={isFull ? "100vw" : "(min-width: 960px) 54vw, 100vw"}
          />
        ) : null}
      </div>
      <div className="hero-split-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
        {children}
        <div className="hero-split-actions">
          <Link className="btn-primary" href={primaryHref} data-cta="hero">
            {primaryLabel}
          </Link>
          <a className="btn-secondary" href={siteConfig.phoneHref} data-cta="hero-call">
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

type ServicePageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  asset?: ImageAsset;
  primaryHref?: string;
};

export function ServicePageHero(props: ServicePageHeroProps) {
  return <HeroSplit {...props} />;
}
