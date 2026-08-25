import type { Metadata } from "next";

import { CtaBar } from "@/components/cta-bar";
import { ServiceCard } from "@/components/service-card";
import { publicServices } from "@/lib/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Chimney & Fireplace Services",
  description:
    "Gas fireplace repair, chimney repair, cleaning, WETT inspections, leak repair, wood-burning, and electric fireplace service.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <section className="section">
      <div className="page-frame">
        <p className="eyebrow">Services</p>
        <h1 className="display-title">The work Apollo performs</h1>
        <div className="grid-2" style={{ marginTop: 32 }}>
          {publicServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <CtaBar />
      </div>
    </section>
  );
}
