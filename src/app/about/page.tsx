import type { Metadata } from "next";

import { CtaBar } from "@/components/cta-bar";
import { TrustStrip } from "@/components/trust-strip";
import { publicServices } from "@/lib/services";
import { createPageMetadata } from "@/lib/seo";
import { businessContactBlock, siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Apollo Chimney & Fireplace is a licensed and insured Ottawa company for chimney, fireplace, and WETT inspection work.",
  path: "/about",
});

export default function AboutPage() {
  const contact = businessContactBlock();

  return (
    <section className="section">
      <div className="page-frame">
        <p className="eyebrow">About</p>
        <h1 className="display-title">A serious Ottawa chimney and fireplace company</h1>
        <p className="lede">
          Apollo Chimney & Fireplace works on gas fireplaces, masonry chimneys, cleaning, wood-burning fireboxes, electric
          fireplaces, and WETT inspections. We do not operate fake city offices. Ottawa is the primary hub; nearby
          communities are service areas.
        </p>
        <TrustStrip />
        <h2>Service scope</h2>
        <ul>
          {publicServices.map((service) => (
            <li key={service.slug}>{service.title}</li>
          ))}
        </ul>
        <p>
          {contact.addressLine}
          <br />
          {contact.hours}
          <br />
          {siteConfig.phoneDisplay} · {siteConfig.email}
        </p>
        <CtaBar />
      </div>
    </section>
  );
}
