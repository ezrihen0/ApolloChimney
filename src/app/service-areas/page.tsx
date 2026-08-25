import type { Metadata } from "next";
import Link from "next/link";

import { CtaBar } from "@/components/cta-bar";
import { coverageCommunities, locations } from "@/lib/locations";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Ottawa Service Areas",
  description:
    "Apollo serves Ottawa, Kanata, Barrhaven, Orleans, Stittsville, and Manotick as service-area hubs, plus surrounding Ontario communities.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <section className="section">
      <div className="page-frame">
        <p className="eyebrow">Service areas</p>
        <h1 className="display-title">Ottawa-area coverage</h1>
        <p className="lede">
          These are service-area hubs, not separate Apollo offices. The business address is 1338 Wellington St. W Unit
          10, Ottawa.
        </p>
        <div className="grid-3" style={{ marginTop: 28 }}>
          {locations.map((location) => (
            <Link key={location.slug} className="service-card" href={`/${location.slug}`}>
              <strong>{location.name}</strong>
              <p className="lede">{location.localContext}</p>
            </Link>
          ))}
        </div>
        <h2>Extended coverage</h2>
        <p className="lede">{coverageCommunities.join(", ")}. These names are coverage mentions only — not indexed town pages.</p>
        <CtaBar />
      </div>
    </section>
  );
}
