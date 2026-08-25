import Link from "next/link";

import type { Service } from "@/lib/services";

type ServiceCardProps = {
  service: Service;
  href?: string;
};

export function ServiceCard({ service, href = `/services/${service.slug}` }: ServiceCardProps) {
  return (
    <Link href={href} className="service-card">
      <p className="eyebrow">{service.navLabel}</p>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="service-card-link">View service</span>
    </Link>
  );
}
