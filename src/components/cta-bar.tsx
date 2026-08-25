import Link from "next/link";

import { getRequestServiceHref, type CitySlug } from "@/lib/cities";
import { siteConfig } from "@/lib/site";

type CtaBarProps = {
  serviceSlug?: string;
  city?: CitySlug;
  label?: string;
  title?: string;
  description?: string;
};

export function CtaBar({
  serviceSlug,
  city,
  label = "cta-bar",
  title = "Book a visit",
  description = "Tell us the appliance, the symptom, and the address. Apollo will review the request and contact you with the next step.",
}: CtaBarProps) {
  const href = getRequestServiceHref({
    city,
    service: serviceSlug,
    cta: label,
  });

  return (
    <div className="cta-bar">
      <div>
        <h2>{title}</h2>
        <p className="lede" style={{ marginTop: "0.65rem" }}>
          {description}
        </p>
      </div>
      <div className="cta-bar-actions">
        <Link className="btn-primary" href={href} data-cta={label}>
          Request Service
        </Link>
        <a className="btn-secondary" href={siteConfig.phoneHref} data-cta={`${label}-call`}>
          Call {siteConfig.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
