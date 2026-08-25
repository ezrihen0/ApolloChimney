import Link from "next/link";

import { CtaBar } from "@/components/cta-bar";
import { ServiceMediaSections } from "@/components/service-media-sections";
import { StructuredData } from "@/components/structured-data";
import { ServicePageHero } from "@/components/hero-split";
import type { RevenuePageContent } from "@/lib/content/revenue-pages";
import { getImage, visualsForService } from "@/lib/images";
import { getRequestServiceHref } from "@/lib/cities";
import { publicServices } from "@/lib/services";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/seo";

type RevenueLandingPageProps = {
  page: RevenuePageContent;
};

export function RevenueLandingPage({ page }: RevenueLandingPageProps) {
  const visuals = visualsForService(page.slug);
  const hero = visuals.hero ? getImage(visuals.hero) : undefined;
  const serviceRecord = publicServices.find((item) => item.slug === page.slug);

  return (
    <>
      <StructuredData
        data={[
          buildServiceSchema(page.headline, page.directAnswer, `/ottawa/${page.slug}`, "ottawa"),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Ottawa", path: "/ottawa" },
            { name: page.headline, path: `/ottawa/${page.slug}` },
          ]),
          buildFaqSchema(page.faqs),
        ]}
      />

      <ServicePageHero
        eyebrow="Ottawa"
        title={page.headline}
        description={page.directAnswer}
        asset={hero}
        primaryHref={getRequestServiceHref({ city: "ottawa", service: page.slug, cta: "revenue-hero" })}
      />

      <section className="section-pad">
        <div className="page-frame">
          <h2>Symptoms</h2>
          <ul>
            {page.symptoms.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>What Apollo inspects and repairs</h2>
          <p>{page.scope}</p>
          <h2>What happens during service</h2>
          <p>{page.process}</p>
          <h2>Ottawa context</h2>
          <p>{page.localContext}</p>
          <CtaBar city="ottawa" serviceSlug={page.slug} label="revenue-page" />
        </div>
      </section>

      <ServiceMediaSections
        educationIds={visuals.explain}
        proofIds={visuals.prove}
        pairId={page.slug === "chimney-leak-repair" ? "crown-repair-pair" : undefined}
      />

      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="page-frame">
          <h2>Questions</h2>
          <div className="faq-list">
            {page.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <h2>Related Ottawa pages</h2>
          {page.related.map((slug) => {
            const related = publicServices.find((item) => item.slug === slug);
            return related ? (
              <p key={slug}>
                <Link href={`/ottawa/${slug}`}>{related.title} in Ottawa</Link>
              </p>
            ) : null;
          })}
          {serviceRecord ? (
            <p>
              <Link href={`/services/${serviceRecord.slug}`}>Regional {serviceRecord.title} page</Link>
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
