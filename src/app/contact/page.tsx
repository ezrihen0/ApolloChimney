import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { CtaBar } from "@/components/cta-bar";
import { createPageMetadata } from "@/lib/seo";
import { businessContactBlock, siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Call, email, or send a message to Apollo in Ottawa. Monday–Sunday, 7:00 AM–8:00 PM.",
  path: "/contact",
});

export default function ContactPage() {
  const contact = businessContactBlock();

  return (
    <section className="section">
      <div className="page-frame grid-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="display-title">Talk to Apollo</h1>
          <p>
            {contact.addressLine}
            <br />
            {contact.hours}
            <br />
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            <br />
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <CtaBar />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
