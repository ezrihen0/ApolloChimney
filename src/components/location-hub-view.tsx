import Link from "next/link";

import { CtaBar } from "@/components/cta-bar";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { StructuredData } from "@/components/structured-data";
import { getCityBySlug } from "@/lib/cities";
import { getLocationHub, hubServiceLinks, type LocationHubCopy } from "@/lib/content/location-hubs";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

type LocationHubViewProps = {
  hub: LocationHubCopy;
};

export function LocationHubView({ hub }: LocationHubViewProps) {
  const city = getCityBySlug(hub.slug);
  const services = hubServiceLinks(hub.slug);
  const resolved = getLocationHub(hub.slug) ?? hub;

  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
            { name: resolved.headline, path: `/${resolved.slug}` },
          ]),
          buildFaqSchema(resolved.faqs),
        ]}
      />

      <section className="section-pad">
        <div className="page-frame">
          <Reveal>
            <p className="eyebrow">{resolved.slug === "ottawa" ? "Primary market" : "Service-area hub"}</p>
            <h1 style={{ marginTop: "0.85rem" }}>{resolved.heroTitle}</h1>
            <p className="lede" style={{ marginTop: "1rem" }}>
              {resolved.heroDescription}
            </p>
          </Reveal>
          <p className="eyebrow" style={{ marginTop: "1.5rem" }}>
            No local office
          </p>
          <div className="prose-block" style={{ marginTop: "1.25rem" }}>
            {resolved.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="page-frame">
          <SectionHeading eyebrow="Local context" title={`${resolved.eyebrow} neighbourhoods and housing`} />
          <p style={{ marginTop: "0.75rem", color: "var(--muted)" }}>
            {resolved.neighbourhoods.join(" · ")}
            {city ? ` · ${city.weatherContext}` : null}
          </p>
          <div className="problem-grid" style={{ marginTop: "2rem" }}>
            {resolved.localNotes.map((note) => (
              <article key={note.title} className="problem-item">
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--cream-2)" }}>
        <div className="page-frame">
          <SectionHeading eyebrow="Common calls" title="What we are usually asked to look at" />
          <div className="problem-grid" style={{ marginTop: "2rem" }}>
            {resolved.problems.map((problem) => (
              <article key={problem.title} className="problem-item">
                <h3>{problem.title}</h3>
                <p>{problem.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-frame">
          <SectionHeading eyebrow="Services" title={`Work we dispatch to ${resolved.eyebrow}`} />
          <div className="service-grid" style={{ marginTop: "2rem" }}>
            {services.map((item) => (
              <ServiceCard key={item.slug} service={item.service} href={item.href} />
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/services">All published services</Link>
          </p>
          <CtaBar
            city={resolved.slug}
            label={`hub-${resolved.slug}`}
            title={`Request service in ${resolved.eyebrow}`}
            description="The request form is pre-tagged with this hub so dispatch sees the right community."
          />
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="page-frame">
          <SectionHeading eyebrow="Questions" title={`${resolved.eyebrow} FAQ`} />
          <div className="faq-list" style={{ marginTop: "1.5rem" }}>
            {resolved.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
