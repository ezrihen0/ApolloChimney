"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { sendGAEvent, trackCtaClick, trackPhoneClick } from "@/lib/analytics/events";

export function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) {
      return;
    }

    sendGAEvent("page_view", { page_path: pathname });
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const phoneLink = target.closest("a[href^='tel:']");
      if (phoneLink instanceof HTMLAnchorElement) {
        trackPhoneClick(phoneLink.getAttribute("href") || "tel:");
        return;
      }

      const ctaLink = target.closest("a[data-cta], button[data-cta]");
      if (ctaLink instanceof HTMLElement) {
        trackCtaClick(ctaLink.getAttribute("data-cta") || "unknown", ctaLink.textContent?.trim());
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
