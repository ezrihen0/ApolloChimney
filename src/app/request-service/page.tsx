import type { Metadata } from "next";

import { RequestServiceForm } from "@/components/forms/request-service-form";
import { parseRequestServiceSearchParams } from "@/lib/request-service";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Service",
  description: "Request chimney or fireplace service from Apollo in the Ottawa area.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/request-service" },
};

export default async function RequestServicePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value);
  const context = parseRequestServiceSearchParams({
    city: first(raw.city),
    service: first(raw.service),
    problem: first(raw.problem),
    urgency: first(raw.urgency),
    cta: first(raw.cta),
    from: first(raw.from) || first(raw.source),
    source: first(raw.source),
    utm_source: first(raw.utm_source),
    utm_medium: first(raw.utm_medium),
    utm_campaign: first(raw.utm_campaign),
  });

  return (
    <section className="section">
      <div className="page-frame" style={{ maxWidth: 840 }}>
        <p className="eyebrow">Request service</p>
        <h1 className="display-title">Tell Apollo what you need</h1>
        <RequestServiceForm
          settings={{ phoneDisplay: siteConfig.phoneDisplay, phoneHref: siteConfig.phoneHref }}
          city={context.city}
          initialService={context.serviceSlug || context.serviceTitle}
          initialProblem={context.problem}
          initialUrgency={context.urgency}
          ctaLocation={context.ctaLocation}
          attribution={{
            utmSource: context.utmSource,
            utmMedium: context.utmMedium,
            utmCampaign: context.utmCampaign,
          }}
        />
      </div>
    </section>
  );
}
