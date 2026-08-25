import type { Metadata } from "next";
import Link from "next/link";

import { CtaBar } from "@/components/cta-bar";
import { HeroSplit } from "@/components/hero-split";
import { RealWorkSection } from "@/components/real-work-section";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TrustStrip } from "@/components/trust-strip";
import { getRequestServiceHref } from "@/lib/cities";
import { APOLLO_HERO } from "@/lib/images";
import { locations } from "@/lib/locations";
import { FEATURED_SERVICE_SLUGS, OTTAWA_REVENUE_SLUGS, getServiceHref, publicServices } from "@/lib/services";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Ottawa Chimney & Fireplace Service",
  description:
    "Licensed and insured chimney repair, gas fireplace service, cleaning, and WETT inspections for Ottawa, Kanata, Barrhaven, Orleans, Stittsville, and Manotick.",
  path: "/",
});

const PROBLEMS = [
  {
    title: "Gas fireplace will not ignite",
    text: "Pilot, ignition, valve, and control faults that leave the room cold on the first hard night.",
  },
  {
    title: "Water around the chimney",
    text: "Crowns, caps, and flashing that let rain into masonry and living space.",
  },
  {
    title: "Smoke or poor draft",
    text: "A dirty flue, stuck damper, or restricted cap that makes a wood fire unusable.",
  },
  {
    title: "Inspection documentation",
    text: "A WETT report for a sale, an insurer, or a written record of the solid-fuel system.",
  },
] as const;

export default function HomePage() {
  const featured = FEATURED_SERVICE_SLUGS.map((slug) => publicServices.find((service) => service.slug === slug)!);

  return (
    <>
      <HeroSplit
        eyebrow="Ottawa · Ontario"
        title="Chimney and fireplace work with architectural seriousness."
        description="Apollo Chimney & Fireplace serves Ottawa-area homes with gas fireplace repair, chimney masonry, cleaning, and WETT-certified inspections. Licensed and insured. Urgent service available within published hours."
        asset={APOLLO_HERO}
        layout="full"
        primaryHref={getRequestServiceHref({ cta: "hero" })}
      />

      <TrustStrip />

      <section className="section-pad">
        <div className="page-frame">
          <Reveal>
            <SectionHeading
              eyebrow="Core services"
              title="What homeowners call Apollo for"
              description="Four published services carry most of the work. Electric fireplace repair is listed with the full family set."
            />
          </Reveal>
          <div className="service-grid" style={{ marginTop: "2rem" }}>
            {featured.map((service) => (
              <ServiceCard key={service.slug} service={service} href={getServiceHref(service.slug, "ottawa")} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--cream-2)" }}>
        <div className="page-frame">
          <SectionHeading eyebrow="Problems" title="Clear symptoms. Direct next steps." />
          <div className="problem-grid" style={{ marginTop: "2rem" }}>
            {PROBLEMS.map((item) => (
              <article key={item.title} className="problem-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-frame">
          <SectionHeading eyebrow="Why Apollo" title="Verified claims only" />
          <ul className="prose-block" style={{ marginTop: "1.5rem", paddingLeft: "1.1rem" }}>
            <li>Licensed & Insured</li>
            <li>WETT-certified inspections (Levels 1–3)</li>
            <li>Warranty on workmanship</li>
            <li>Urgent service available — Monday–Sunday, 7:00 AM–8:00 PM</li>
          </ul>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            We do not advertise free estimates or 24-hour emergency coverage. {siteConfig.hoursLabel},{" "}
            {siteConfig.hoursDetail}.
          </p>
        </div>
      </section>

      <RealWorkSection />

      <section className="section-pad" style={{ background: "var(--cream-2)" }}>
        <div className="page-frame">
          <SectionHeading eyebrow="Ottawa" title="High-intent service pages" />
          <div className="service-grid" style={{ marginTop: "2rem" }}>
            {OTTAWA_REVENUE_SLUGS.map((slug) => {
              const service = publicServices.find((item) => item.slug === slug)!;
              return (
                <Link key={slug} className="service-card" href={`/ottawa/${slug}`}>
                  <h3>{service.title} in Ottawa</h3>
                  <p>{service.tagline}</p>
                  <span className="service-card-link">Open Ottawa page</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-frame">
          <SectionHeading
            eyebrow="Coverage"
            title="Six Ottawa-area hubs"
            description="These are service-area hubs, not separate offices. The business address is in Ottawa."
          />
          <div className="hub-grid" style={{ marginTop: "2rem" }}>
            {locations.map((location) => (
              <Link key={location.slug} className="hub-card" href={`/${location.slug}`}>
                <h3>{location.name}</h3>
                <p>{location.localContext}</p>
                <span className="service-card-link">Hub page</span>
              </Link>
            ))}
          </div>
          <CtaBar />
        </div>
      </section>
    </>
  );
}
