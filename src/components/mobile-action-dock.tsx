"use client";

import Link from "next/link";

import { getRequestServiceHref } from "@/lib/cities";
import { siteConfig } from "@/lib/site";

export function MobileActionDock() {
  const href = getRequestServiceHref({ cta: "mobile-dock" });

  return (
    <nav className="mobile-action-dock" aria-label="Quick actions">
      <a href={siteConfig.phoneHref} data-cta="mobile-dock-call">
        Call
      </a>
      <Link href={href} data-cta="mobile-dock">
        Request Service
      </Link>
    </nav>
  );
}
