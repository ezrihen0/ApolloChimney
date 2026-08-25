import Link from "next/link";

import { SiteLogo } from "@/components/site-logo";
import { cities } from "@/lib/cities";
import { coverageCommunities, locations } from "@/lib/locations";
import { publicServices } from "@/lib/services";
import { businessContactBlock, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const contact = businessContactBlock();
  const hubs = locations.filter((location) => location.publishHub);

  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <SiteLogo size="footer" />
          <p style={{ marginTop: "0.85rem", maxWidth: "22rem" }}>{siteConfig.description}</p>
          <p style={{ marginTop: "1.25rem" }}>
            {contact.addressLine}
            <br />
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            {contact.hours}
          </p>
          <p style={{ marginTop: "1rem", fontSize: "0.92rem" }}>
            Appointments are scheduled from the Ottawa business address. Apollo does not operate separate offices in{" "}
            {cities
              .filter((city) => city.slug !== "ottawa")
              .map((city) => city.name)
              .join(", ")}
            .
          </p>
        </div>

        <div>
          <h2>Services</h2>
          <ul>
            {publicServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.navLabel}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Service hubs</h2>
          <ul>
            {hubs.map((hub) => (
              <li key={hub.slug}>
                <Link href={`/${hub.slug}`}>{hub.name}</Link>
              </li>
            ))}
          </ul>
          <h3 style={{ marginTop: "1.75rem" }}>Also covering</h3>
          <div className="coverage-list">
            {coverageCommunities.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.legalName}
        </span>
      </div>
    </footer>
  );
}
