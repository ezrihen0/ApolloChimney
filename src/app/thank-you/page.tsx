import type { Metadata } from "next";

import { CtaBar } from "@/components/cta-bar";
import { ThankYouAnalytics } from "@/components/thank-you-analytics";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request received",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="section">
      <ThankYouAnalytics />
      <div className="page-frame">
        <p className="eyebrow">Thank you</p>
        <h1 className="display-title">Apollo received your request</h1>
        <p className="lede">
          We will review it during {siteConfig.hoursLabel}, {siteConfig.hoursDetail}. For urgent chimney or fireplace
          service, call {siteConfig.phoneDisplay}.
        </p>
        <CtaBar />
      </div>
    </section>
  );
}
