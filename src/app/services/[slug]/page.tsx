import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBar } from "@/components/cta-bar";
import { ServicePageHero } from "@/components/hero-split";
import { ServiceMediaSections } from "@/components/service-media-sections";
import { StructuredData } from "@/components/structured-data";
import { getRequestServiceHref } from "@/lib/cities";
import { getServiceFamilyContent } from "@/lib/content/service-families";
import { getImage, visualsForService } from "@/lib/images";
import { getOttawaRevenuePath, getPublicService, publicServices } from "@/lib/services";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema, createPageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return publicServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getPublicService(slug);
  if (!service) {
    return {};
  }

  return createPageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceFamilyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getPublicService(slug);
  if (!service) {
    notFound();
  }

  const content = getServiceFamilyContent(service.slug);
  const visuals = visualsForService(service.slug);
  const hero = visuals.hero ? getImage(visuals.hero) : undefined;

  return (
    <>
      <StructuredData
        data={[
          buildServiceSchema(service.title, service.summary, `/services/${service.slug}`),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          ...(content.faqs.length ? [buildFaqSchema(content.faqs)] : []),
        ]}
      />

      <ServicePageHero
        eyebrow={service.navLabel}
        title={content.headline}
        description={content.directAnswer}
        asset={hero}
        primaryHref={getRequestServiceHref({ service: service.slug, cta: "service-family" })}
      />

      <section className="section-pad">
        <div className="page-frame">
          <h2>Symptoms</h2>
          <ul>
            {service.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
          <h2>What Apollo inspects and repairs</h2>
          <p className="lede">{content.scope}</p>
          <h2>What happens during service</h2>
          <p className="lede">{content.process}</p>
          {content.ottawaHref ? (
            <p>
              <Link href={getOttawaRevenuePath(service.slug)}>Ottawa page: {service.title}</Link>
            </p>
          ) : null}
          <CtaBar serviceSlug={service.slug} label="service-family" />
        </div>
      </section>

      <ServiceMediaSections
        educationIds={visuals.explain}
        proofIds={visuals.prove}
        pairId={undefined}
      />

      {content.faqs.length ? (
        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="page-frame">
            <h2>Questions</h2>
            <div className="faq-list">
              {content.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
